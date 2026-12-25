const text = value => typeof value === "string" && value.trim().length > 0;
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value || "") && !Number.isNaN(Date.parse(value));
const firsthand = /\b(?:i|we)\s+(?:visited|attended|bought|tested|tried|stayed|experienced)\b/i;
function sources(items, errors) {
  if (!Array.isArray(items) || !items.length) { errors.push("missing source record"); return; }
  for (const item of items) {
    // Some official Korean sites (Seoul Metro, market and festival committees) still serve only http.
    try { if (!["https:", "http:"].includes(new URL(item.url).protocol)) throw Error(); }
    catch { errors.push("invalid source URL"); }
    if (!text(item.supports || item.note)) errors.push("source claim scope is missing");
  }
}
// A guide may describe a visit only when it carries a visit record: who went, when,
// and the original post that documents it (data/guides.json "visit").
// scope "part" marks a desk-researched guide where only the named section rests on a visit.
function visitRecordIssues(visit, sections) {
  const errors = [];
  if (!visit) return errors;
  if (!text(visit.by) || !/^https:\/\//.test(visit.url || "")) errors.push("visit record needs a named visitor and an https profile link");
  if (!Array.isArray(visit.visits) || !visit.visits.length) errors.push("visit record needs at least one dated visit");
  for (const item of visit.visits || []) {
    if (!text(item?.place) || !/^\d{4}-\d{2}$/.test(item?.month || "") || !/^https:\/\//.test(item?.post || "")) errors.push("each visit needs a place, a YYYY-MM month and the original post URL");
  }
  if (visit.scope !== undefined && visit.scope !== "part") errors.push("visit scope must be \"part\" or left out");
  if (visit.scope === "part") {
    if (!(sections || []).some(section => section.heading === visit.section)) errors.push("a part visit must name the section it covers");
    if ((visit.visits || []).some(item => !date(item?.posted))) errors.push("a part visit needs the date of each original post");
  }
  return errors;
}
function narrative(sections, errors, { recordedVisit = false } = {}) {
  if (!Array.isArray(sections) || !sections.length) { errors.push("missing narrative"); return; }
  for (const section of sections) {
    if (!text(section.heading) || !Array.isArray(section.paragraphs) || !section.paragraphs.length
        || !section.paragraphs.every(text)) errors.push("empty narrative section");
  }
  const paragraphs = sections.flatMap(s => s.paragraphs || []);
  if (new Set(paragraphs).size !== paragraphs.length) errors.push("exact duplicate paragraph");
  if (!recordedVisit && firsthand.test(paragraphs.join(" "))) errors.push("unverified firsthand claim");
}
// These are data-integrity checks, NOT an originality or AdSense approval score.
export function briefIssues(brief, today) {
  const errors = [];
  if (!brief) return ["missing visitor article"];
  if (!text(brief.question) || !text(brief.answer)) errors.push("missing visitor question or answer");
  if (!date(brief.updatedAt) || brief.updatedAt > today) errors.push("invalid editorial revision date");
  narrative(brief.sections, errors);
  if (!Array.isArray(brief.participation) || !brief.participation.length
      || brief.participation.some(p => !text(p.label) || !text(p.value))) errors.push("missing participation explanation");
  if (!Array.isArray(brief.unresolved) || !brief.unresolved.length || !brief.unresolved.every(text)) errors.push("verification limits are missing");
  sources(brief.sources, errors);
  const registeredSources = new Set((brief.sources || []).map(source => source.url));
  if (brief.decisionUpdate) {
    const update = brief.decisionUpdate;
    if (!date(update.date) || update.date > today || update.date !== brief.updatedAt) errors.push("decision update must match the substantive revision date");
    if (!text(update.change) || !text(update.readerAction)) errors.push("decision update must explain the change and visitor action");
    if (!Array.isArray(update.sourceUrls) || !update.sourceUrls.length || update.sourceUrls.some(url => !registeredSources.has(url))) errors.push("decision update needs registered evidence");
  }
  for (const section of brief.sections || []) {
    if (section.sourceUrls !== undefined && (!Array.isArray(section.sourceUrls)
      || section.sourceUrls.some(url => !registeredSources.has(url)))) {
      errors.push("section cites an unregistered source");
    }
  }
  for (const source of brief.sources || []) {
    if (!date(source.checkedAt) || source.checkedAt > today) errors.push("invalid source date");
  }
  if (firsthand.test([brief.answer, ...(brief.unresolved || [])].join(" "))) errors.push("unverified firsthand claim");
  return errors;
}
export function guideIssues(guide, today) {
  const errors = [];
  if (!guide) return ["missing guide"];
  if (!text(guide.quickAnswer) || !text(guide.audience) || !text(guide.method) || !text(guide.reviewedBy)) errors.push("missing answer, audience or method disclosure");
  const visitErrors = visitRecordIssues(guide.visit, guide.sections?.en);
  errors.push(...visitErrors);
  narrative(guide.sections?.en, errors, { recordedVisit: Boolean(guide.visit) && !visitErrors.length });
  if (!date(guide.publishedAt) || !date(guide.updatedAt) || guide.publishedAt > guide.updatedAt || guide.updatedAt > today) errors.push("invalid publication history");
  sources(guide.sources, errors);
  // Library guides carry their original analysis in the narrative and tables, so
  // they are checked for dated, sourced key facts instead of an evidence ledger.
  if (!guide.originalEvidence && Array.isArray(guide.keyFacts)) {
    if (guide.keyFacts.length < 4 || guide.keyFacts.some(fact => !text(fact?.label) || !text(fact?.value))) errors.push("library guide needs labeled key facts");
    if (!Array.isArray(guide.sources) || guide.sources.length < 4) errors.push("library guide needs at least four dated sources");
    if (!Array.isArray(guide.faq) || guide.faq.some(item => !text(item?.q) || !text(item?.a))) errors.push("library guide FAQ entries need a question and an answer");
    return errors;
  }
  const evidence = guide.originalEvidence || {};
  if (!text(evidence.kind) || !text(evidence.method) || !text(evidence.limitations)) errors.push("missing evidence scope or limitations");
  if (!date(evidence.checkedAt) || evidence.checkedAt > today) errors.push("invalid evidence date");
  if (!Array.isArray(evidence.headers) || !evidence.headers.length || !evidence.headers.every(text)
      || !Array.isArray(evidence.rows) || !evidence.rows.length
      || evidence.rows.some(row => !Array.isArray(row) || row.length !== evidence.headers.length || !row.every(text))) errors.push("misaligned or empty evidence table");
  return errors;
}
