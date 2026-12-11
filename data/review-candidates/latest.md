# Source Review Candidates

Generated: 2026-12-11T06:00:43.024Z

This PR is an operating queue, not public site content. Do not merge draft text into `data/events.json` until an editor verifies the official page, fixes titles, confirms dates and venue, writes original multilingual copy, and passes `publish:reviewed`.

## Counts

| Metric | Value |
| --- | ---: |
| Audited sources | 56 |
| Audit OK | 52 |
| Audit failed | 4 |
| Candidate checks OK | 44 |
| Candidate checks failed | 9 |
| Discovered official links | 506 |
| Draft candidates | 66 |
| Skipped leads | 493 |
| Public-data imports passed | 0 |
| Public-data imports failed | 0 |
| KTO TourAPI review rows | 0 |
| KMA approved-event observations | 0 |
| Seoul review rows | 0 |
| Seoul potential matches | 0 |

## Review Gate

KTO and Seoul API rows are discovery evidence only. They must never be copied or published automatically. The KMA count refers only to numeric same-period observations already bound to approved events.

1. Open the official source URL.
2. Confirm event identity, date range, time zone, venue, visitor eligibility, ticket/reservation rules, and whether the offer can close early.
3. Fix mojibake or generic titles.
4. Rewrite title, summary, why-go, and travel tips in original visitor-focused words.
5. Translate required public fields before publishing.
6. Save approved items to `data/feeds/reviewed-events.json`, then run:

```powershell
npm.cmd run publish:reviewed -- --file data/feeds/reviewed-events.json
npm.cmd run publish:reviewed -- --file data/feeds/reviewed-events.json --write
npm.cmd run preflight:launch
```

## Title Cleanup Required

No top candidates need title cleanup.

## Top Draft Candidates

1. NOL World Seoul Pop-ups: LONGTAKE POP-UP STORE OLIVE YOUNG BEAUTY MANSION Seongsu · 10.01 – 12.31 Likes ( 47 )
   - beauty / Seoul / 2026-10-01 to 2026-12-31 / priority 97
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1a97d-d09c-7dd6-9d35-a8adb9d0e3f4
   - Cleanup needed: no
2. Visit Seoul: 1159X FUTURE BEAUTY LAB 2026.11.16 ~ 2026.12.20 B the B DOWNTOWN, DDP Market B2, 281, Eulji-ro, Jung-gu,...
   - beauty / Seoul / 2026-11-16 to 2026-12-20 / priority 96
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/1159X-FUTURE-BEAUTY-LAB/ENPwlsimm
   - Cleanup needed: no
3. Weverse Shop BTS Notices: BTS official merch and pop-up notice list
   - kpop / Nationwide / 2026-12-15 to 2026-12-15 / priority 94
   - Source: Weverse Shop BTS Notices
   - https://shop.weverse.io/en/shop/USD/artists/2/notices
   - Cleanup needed: no
4. Weverse Shop BTS Notices: BTS Notice of Amendments to the Weverse Membership Service Terms of Use and Changes to the Refund Policy...
   - kpop / Nationwide / 2026-12-15 to 2026-12-15 / priority 94
   - Source: Weverse Shop BTS Notices
   - https://shop.weverse.io/en/shop/USD/artists/2/notices/15324
   - Cleanup needed: no
5. Visit Seoul: Most of Beauty: Enduring Time, What Remains 2026.11.05 ~ 2026.12.12 Samseyoung Gallery A solo exhibition...
   - beauty / Seoul / 2026-11-05 to 2026-12-12 / priority 93
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Most-of-Beauty/ENPlixex1
   - Cleanup needed: no
6. NOL World Ticket: 2026 BOYFRIEND FAN-CONCERT IN SEOUL ENCORE Dec 31, 2026 Cube Convention Center
   - kpop / Seoul / 2026-12-31 to 2026-12-31 / priority 93
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016723
   - Cleanup needed: no
7. NOL World Seoul Pop-ups: 𝟮𝟬𝟮𝟲 𝗦𝗛𝗜𝗡𝗦𝗘𝗚𝗔𝗘 𝗛𝗢𝗟𝗜𝗗𝗔𝗬 𝗠𝗔𝗥𝗞𝗘𝗧 🎅🏻 Shinsegae Department Store Gangnam Branch...
   - department-store / Seoul / 2026-10-30 to 2026-12-28 / priority 92
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a16-ce57-7468-a987-17cbb2aca2c0
   - Cleanup needed: no
8. NOL World Seoul Pop-ups: Christmas in Myeongdong Lotte Department Store Main Branch Myeongdong · 10.30 – 12.31 Likes ( 101 )
   - department-store / Seoul / 2026-10-30 to 2026-12-31 / priority 92
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a05-fa78-7256-8413-c30226033bf4
   - Cleanup needed: no
9. NOL World Ticket: NEXZ 2ND FAN MEETING MERRY MERRY NEX2Y! 12.19 – 12.20
   - kpop / Seoul / 2026-12-19 to 2026-12-20 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a1d236-8540-761c-98a7-3036e8f3f312
   - Cleanup needed: no
10. Visit Seoul: Full of Colors : Regions Shaping K 2026.06.04 ~ 2026.12.31 1st Floor Exhibition Room and Lobby,...
   - festival / Seoul / 2026-06-04 to 2026-12-31 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Full-of-Colors/ENPij99b4
   - Cleanup needed: no
11. Visit Seoul: Equinox: Autumnal Equinox_Vernal Equinox 2026.09.22 ~ 2027.03.07 Special Exhibition Gallery, 3F,...
   - festival / Seoul / 2026-09-22 to 2027-03-07 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EQUINOX/ENPq79in8
   - Cleanup needed: no
12. Visit Seoul: BEAUTY IN LAYERS 2026.10.01 ~ 2027.02.09 B the B UPTOWN, DDP Market B2, 281, Eulji-ro, Jung-gu, Seoul...
   - beauty / Seoul / 2026-10-01 to 2027-02-09 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/BEAUTY-IN-LAYERS/ENPk8e0mk
   - Cleanup needed: no
13. Visit Seoul: Lynn Hershman Leeson: First Person Plural 2026.10.21 ~ 2027.02.21 2F-3F, Seoul Museum of Art (Seosomun...
   - festival / Seoul / 2026-10-21 to 2027-02-21 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/First-Person-Plural/ENPay5o6v
   - Cleanup needed: no
14. Visit Seoul: Seoul ASEAN Hall Permanent Exhibition 「Gyeotda: Modern Heritage Canvas」 2026.11.13 ~ 2026.12.31 1F, Korea...
   - festival / Seoul / 2026-11-13 to 2026-12-31 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Modern-Heritage-Canvas/ENPyoz69m
   - Cleanup needed: no
15. Visit Seoul: Insa Historic Sites Museum Special Exhibition 2026.11.17 ~ 2027.03.28 Special Exhibition Hall, Insa...
   - festival / Seoul / 2026-11-17 to 2027-03-28 / priority 91
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Gathering-THE-Fragments/ENP77po3t
   - Cleanup needed: no
16. NOL World Ticket: 2026 DAY6 Special Concert The Present 12.18 – 12.20
   - kpop / Seoul / 2026-12-18 to 2026-12-20 / priority 91
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a1d207-1d4c-7c98-9bdc-56fefdf89f9a
   - Cleanup needed: no
17. NOL World Ticket: 2026 Romantic Hangang Christmas Market 🎄 12.24 – 12.27
   - festival / Seoul / 2026-12-24 to 2026-12-27 / priority 91
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a1a913-f375-7d54-b3e4-8667dd0645d2
   - Cleanup needed: no
18. Melon Ticket: 2026 JINSOL FAN MEETING 〈LEE - Member〉 2026.12.20 - 2026.12.20 H-스테이지
   - kpop / Nationwide / 2026-12-20 to 2026-12-20 / priority 90
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/index.htm?prodId=214346
   - Cleanup needed: no
19. Visit Seoul: Somatic Ground - Small Studio Semi 2026.04.02 ~ 2027.05.30 Lounge 1, 1st Floor, Seoul Museum of Art...
   - festival / Seoul / 2026-04-02 to 2027-05-30 / priority 89
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Somatic-Ground/ENPgmiqls
   - Cleanup needed: no
20. Visit Seoul: 3rd Poem: Es Devlin, Come Home Again 2026.08.20 ~ 2027.01.17 FUTURA SEOUL An exhibition on the theme of...
   - festival / Seoul / 2026-08-20 to 2027-01-17 / priority 89
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EsDevlin-ComeHomeAgain/ENPczx5lv
   - Cleanup needed: no
21. Visit Seoul: Machine Vision: A Tactile Way of Seeing 2026.10.28 ~ 2026.12.20 Seoul Museum of Photography, 1F Lobby An...
   - festival / Seoul / 2026-10-28 to 2026-12-20 / priority 89
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Machine-Vision/ENP7flq4g
   - Cleanup needed: no
22. Visit Seoul: The Dance of Karma : Weaving a New We 2026.11.06 ~ 2026.12.12 Art Center Nabi An exhibition that explores,...
   - festival / Seoul / 2026-11-06 to 2026-12-12 / priority 89
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/The-Dance-of-Karma/ENPpul9yj
   - Cleanup needed: no
23. Visit Seoul: Seong TaeJin, MeMe, Jin HwanMin Group Exhibition 《FAMILIAR, UNFAMILIAR》 2026.11.12 ~ 2026.12.31 ARTCUBE...
   - festival / Seoul / 2026-11-12 to 2026-12-31 / priority 89
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/FAMILIAR-UNFAMILIAR/ENP0kiboy
   - Cleanup needed: no
24. NOL World Seoul Pop-ups: HYBE 2027 Season’s Greetings POP-UP 🎄✨ Holiday House 12.03 – 12.13 Likes ( 12 )
   - shopping / Seoul / 2026-12-03 to 2026-12-13 / priority 89
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a22ef6-23f9-7d78-86e0-0ddb22bf70e9
   - Cleanup needed: no
25. NOL World Ticket: 2026 LEE SEUNG YOON CONCERT［0］ Dec 11, 2026 - Dec 13, 2026 Kintex 2 Exhibition Hall 10
   - festival / Goyang / 2026-12-11 to 2026-12-13 / priority 89
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26015138
   - Cleanup needed: no

## Failed Or Blocked Sources

- Seoul Metropolitan Government Monthly Event Calendar: ROBOTS (blocked by robots.txt)
- Dongdaemun Design Plaza: ERR (fetch failed)
- CJ Olive Young Newsroom: ROBOTS (blocked by robots.txt)
- Lotte Duty Free: ROBOTS (blocked by robots.txt)
- Lotte Duty Free Online Sale: ROBOTS (blocked by robots.txt)
- Shinsegae Department Store Events: ERR (fetch failed)
- Galleria Department Store: ERR (fetch failed)
- AK Plaza Events: 400

## High-Signal Source Pages

1. Visit Seoul - 24 links, 18 date signals, 5 keywords
   - https://english.visitseoul.net/
2. NOL World Seoul Pop-ups - 24 links, 18 date signals, 8 keywords
   - https://world.nol.com/en/regions/seoul/festas
3. NOL World Ticket - 24 links, 18 date signals, 7 keywords
   - https://world.nol.com/
4. Seoul Grand Park - 24 links, 18 date signals, 4 keywords
   - https://grandpark.seoul.go.kr/main.do
5. COEX Event Calendar - 24 links, 18 date signals, 3 keywords
   - https://www.coex.co.kr/en/
6. Melon Ticket - 24 links, 18 date signals, 4 keywords
   - https://ticket.melon.com/main/index.htm
7. YES24 Ticket English - 24 links, 18 date signals, 2 keywords
   - https://ticket.yes24.com/english
8. YG SELECT Notices - 23 links, 10 date signals, 3 keywords
   - https://www.ygselect.com/board/index.html
