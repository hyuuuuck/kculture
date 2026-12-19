# Source Review Candidates

Generated: 2026-12-19T19:56:17.521Z

This PR is an operating queue, not public site content. Do not merge draft text into `data/events.json` until an editor verifies the official page, fixes titles, confirms dates and venue, writes original multilingual copy, and passes `publish:reviewed`.

## Counts

| Metric | Value |
| --- | ---: |
| Audited sources | 56 |
| Audit OK | 43 |
| Audit failed | 13 |
| Candidate checks OK | 35 |
| Candidate checks failed | 18 |
| Discovered official links | 468 |
| Draft candidates | 40 |
| Skipped leads | 481 |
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

1. NOL World Seoul Pop-ups: LONGTAKE POP-UP STORE OLIVE YOUNG BEAUTY MANSION Seongsu · 10.01 – 12.31 Likes ( 50 )
   - beauty / Seoul / 2026-10-01 to 2026-12-31 / priority 97
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1a97d-d09c-7dd6-9d35-a8adb9d0e3f4
   - Cleanup needed: no
2. Visit Seoul: 1159X FUTURE BEAUTY LAB 2026.11.16 ~ 2026.12.20 B the B DOWNTOWN, DDP Market B2, 281, Eulji-ro, Jung-gu,...
   - beauty / Seoul / 2026-11-16 to 2026-12-20 / priority 97
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/1159X-FUTURE-BEAUTY-LAB/ENPwlsimm
   - Cleanup needed: no
3. NOL World Seoul Pop-ups: 2026 Olive Young Awards Pop-up Olive Young N Seongsu Seongsu · 12.06 – 12.28 Likes ( 5 )
   - beauty / Seoul / 2026-12-06 to 2026-12-28 / priority 97
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a25860-fa91-7427-9539-8c539750719f
   - Cleanup needed: no
4. NOL World Ticket: 2026 BOYFRIEND FAN-CONCERT IN SEOUL ENCORE Dec 31, 2026 Cube Convention Center
   - kpop / Seoul / 2026-12-31 to 2026-12-31 / priority 94
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016723
   - Cleanup needed: no
5. NOL World Ticket: ForceBook Fanmeeting in Seoul ［Fan Benefit Add-On］ Jan 09, 2027 GABIN ART HALL
   - kpop / Seoul / 2027-01-09 to 2027-01-09 / priority 94
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017738
   - Cleanup needed: no
6. Visit Seoul: Full of Colors : Regions Shaping K 2026.06.04 ~ 2026.12.31 1st Floor Exhibition Room and Lobby,...
   - festival / Seoul / 2026-06-04 to 2026-12-31 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Full-of-Colors/ENPij99b4
   - Cleanup needed: no
7. Visit Seoul: Equinox: Autumnal Equinox_Vernal Equinox 2026.09.22 ~ 2027.03.07 Special Exhibition Gallery, 3F,...
   - festival / Seoul / 2026-09-22 to 2027-03-07 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EQUINOX/ENPq79in8
   - Cleanup needed: no
8. Visit Seoul: Lynn Hershman Leeson: First Person Plural 2026.10.21 ~ 2027.02.21 2F-3F, Seoul Museum of Art (Seosomun...
   - festival / Seoul / 2026-10-21 to 2027-02-21 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/First-Person-Plural/ENPay5o6v
   - Cleanup needed: no
9. NOL World Seoul Pop-ups: 𝟮𝟬𝟮𝟲 𝗦𝗛𝗜𝗡𝗦𝗘𝗚𝗔𝗘 𝗛𝗢𝗟𝗜𝗗𝗔𝗬 𝗠𝗔𝗥𝗞𝗘𝗧 🎅🏻 Shinsegae Department Store Gangnam Branch...
   - department-store / Seoul / 2026-10-30 to 2026-12-28 / priority 92
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a16-ce57-7468-a987-17cbb2aca2c0
   - Cleanup needed: no
10. NOL World Seoul Pop-ups: Christmas in Myeongdong Lotte Department Store Main Branch Myeongdong · 10.30 – 12.31 Likes ( 104 )
   - department-store / Seoul / 2026-10-30 to 2026-12-31 / priority 92
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a05-fa78-7256-8413-c30226033bf4
   - Cleanup needed: no
11. Visit Seoul: Seoul ASEAN Hall Permanent Exhibition 「Gyeotda: Modern Heritage Canvas」 2026.11.13 ~ 2026.12.31 1F, Korea...
   - festival / Seoul / 2026-11-13 to 2026-12-31 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Modern-Heritage-Canvas/ENPyoz69m
   - Cleanup needed: no
12. Visit Seoul: KOREA ART GROUP 2026.12.09 ~ 2026.12.21 Art Korea Lab, B1 & 6F ART, UNBOUND, an exhibition presenting fine...
   - festival / Seoul / 2026-12-09 to 2026-12-21 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/KOREA-ART-GROUP/ENPm48imi
   - Cleanup needed: no
13. Visit Seoul: Seoul Light DDP 2026 Winter 2026.12.17 ~ 2026.12.31 DDP (Dongdaemun Design Plaza) The world's largest...
   - festival / Seoul / 2026-12-17 to 2026-12-31 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/SeoulLightDDP2026Winter/ENP4vpsb4
   - Cleanup needed: no
14. Visit Seoul: SEOUL ON ICE 2026–2027 (Seoul Plaza Ice Skating Rink) 2026.12.18 ~ 2027.02.09 Seoul Plaza A winter...
   - festival / Seoul / 2026-12-18 to 2027-02-09 / priority 92
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/SEOUL-ON-ICE2026%E2%80%932027/ENPgq7ezz
   - Cleanup needed: no
15. NOL World Seoul Pop-ups: 2026 DAY6 Special Concert The Present 12.18 – 12.20 Likes ( 105 )
   - kpop / Seoul / 2026-12-18 to 2026-12-20 / priority 92
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1d207-1d4c-7c98-9bdc-56fefdf89f9a
   - Cleanup needed: no
16. NOL World Ticket: 2026 Romantic Hangang Christmas Market 🎄 12.24 – 12.27
   - festival / Seoul / 2026-12-24 to 2026-12-27 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a1a913-f375-7d54-b3e4-8667dd0645d2
   - Cleanup needed: no
17. NOL World Ticket: ForceBook Fanmeeting in Seoul ［Entry Ticket］ Jan 09, 2027 GABIN ART HALL
   - kpop / Seoul / 2027-01-09 to 2027-01-09 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017737
   - Cleanup needed: no
18. Visit Seoul: Somatic Ground - Small Studio Semi 2026.04.02 ~ 2027.05.30 Lounge 1, 1st Floor, Seoul Museum of Art...
   - festival / Seoul / 2026-04-02 to 2027-05-30 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Somatic-Ground/ENPgmiqls
   - Cleanup needed: no
19. Visit Seoul: 3rd Poem: Es Devlin, Come Home Again 2026.08.20 ~ 2027.01.17 FUTURA SEOUL An exhibition on the theme of...
   - festival / Seoul / 2026-08-20 to 2027-01-17 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EsDevlin-ComeHomeAgain/ENPczx5lv
   - Cleanup needed: no
20. Visit Seoul: Seong TaeJin, MeMe, Jin HwanMin Group Exhibition 《FAMILIAR, UNFAMILIAR》 2026.11.12 ~ 2026.12.31 ARTCUBE...
   - festival / Seoul / 2026-11-12 to 2026-12-31 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/FAMILIAR-UNFAMILIAR/ENP0kiboy
   - Cleanup needed: no
21. Visit Seoul: 2026 The Sool Gallery K-Food Pop-up 2026.12.11 ~ 2026.12.25 Bukchon \| The Sool Gallery, 1F, Korean Food...
   - festival / Seoul / 2026-12-11 to 2026-12-25 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/2026TheSoolGallery/ENPcjbcdl
   - Cleanup needed: no
22. Visit Seoul: EXPRESS TO XIAN 2026.12.16 ~ 2026.12.27 Daehangno Theater QUAD, Seoul Foundation for Arts and Culture How...
   - festival / Seoul / 2026-12-16 to 2026-12-27 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/TheTraintoXian/ENPwo0icq
   - Cleanup needed: no
23. Visit Seoul: 2026 Universal Ballet 'The Nutcracker' 2026.12.17 ~ 2026.12.30 Sejong Center for the Performing Arts,...
   - festival / Seoul / 2026-12-17 to 2026-12-30 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/2026UniversalBallet/ENPmmmuu3
   - Cleanup needed: no
24. NOL World Seoul Pop-ups: NEXZ 2ND FAN MEETING MERRY MERRY NEX2Y! 12.19 – 12.20 Likes ( 286 )
   - kpop / Seoul / 2026-12-19 to 2026-12-20 / priority 90
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1d236-8540-761c-98a7-3036e8f3f312
   - Cleanup needed: no
25. NOL World Ticket: 2027 LAPOEM CONCERT 〈LA POEM SYMPHONY〉 Jan 02, 2027 - Jan 03, 2027 Sejong Center for the Performing Arts
   - festival / Seoul / 2027-01-02 to 2027-01-03 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/P0004954
   - Cleanup needed: no

## Failed Or Blocked Sources

- Korea Sale FESTA: ERR (fetch failed)
- Ministry of Culture, Sports and Tourism: ERR (fetch failed)
- Korea Policy Briefing: ERR (fetch failed)
- Seoul Metropolitan Government Monthly Event Calendar: ROBOTS (blocked by robots.txt)
- Daegu Tourist Information Festival Schedule: ERR (fetch failed)
- Dongdaemun Design Plaza: ERR (fetch failed)
- CJ Olive Young Newsroom: ROBOTS (blocked by robots.txt)
- Lotte Duty Free: ROBOTS (blocked by robots.txt)
- Lotte Duty Free Online Sale: ROBOTS (blocked by robots.txt)
- Lotte Department Store Global: 403
- Shinsegae Duty Free: ERR (fetch failed)
- Shinsegae Duty Free English Events: ERR (fetch failed)
- Shinsegae Department Store Events: ERR (fetch failed)
- Galleria Department Store: ERR (fetch failed)
- AK Plaza Events: 400
- Melon Ticket: ERR (fetch failed)
- Korea Tourism Organization TourAPI: ERR (fetch failed)
- KMA ASOS Daily Weather API: ERR (fetch failed)

## High-Signal Source Pages

1. Visit Seoul - 24 links, 18 date signals, 6 keywords
   - https://english.visitseoul.net/
2. NOL World Seoul Pop-ups - 24 links, 18 date signals, 8 keywords
   - https://world.nol.com/en/regions/seoul/festas
3. NOL World Ticket - 24 links, 18 date signals, 8 keywords
   - https://world.nol.com/
4. Seoul Grand Park - 24 links, 18 date signals, 4 keywords
   - https://grandpark.seoul.go.kr/main.do
5. SMTOWN andSTORE Notices - 24 links, 18 date signals, 3 keywords
   - https://www.smtownandstore.com/board/index.html
6. COEX Event Calendar - 24 links, 18 date signals, 2 keywords
   - https://www.coex.co.kr/en/
7. YES24 Ticket English - 24 links, 18 date signals, 2 keywords
   - https://ticket.yes24.com/english
8. YG SELECT Notices - 24 links, 10 date signals, 3 keywords
   - https://www.ygselect.com/board/index.html
