# Source Review Candidates

Generated: 2026-12-26T20:14:21.427Z

This PR is an operating queue, not public site content. Do not merge draft text into `data/events.json` until an editor verifies the official page, fixes titles, confirms dates and venue, writes original multilingual copy, and passes `publish:reviewed`.

## Counts

| Metric | Value |
| --- | ---: |
| Audited sources | 56 |
| Audit OK | 49 |
| Audit failed | 7 |
| Candidate checks OK | 41 |
| Candidate checks failed | 12 |
| Discovered official links | 514 |
| Draft candidates | 58 |
| Skipped leads | 509 |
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

1. NOL World Seoul Pop-ups: LONGTAKE POP-UP STORE OLIVE YOUNG BEAUTY MANSION Seongsu 10.01 – 12.31 Likes ( 53 )
   - beauty / Seoul / 2026-10-01 to 2026-12-31 / priority 96
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1a97d-d09c-7dd6-9d35-a8adb9d0e3f4
   - Cleanup needed: no
2. NOL World Seoul Pop-ups: 2026 Olive Young Awards Pop-up Olive Young N Seongsu Seongsu 12.06 – 12.28 Likes ( 8 )
   - beauty / Seoul / 2026-12-06 to 2026-12-28 / priority 96
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a25860-fa91-7427-9539-8c539750719f
   - Cleanup needed: no
3. Melon Ticket: 2026 ByeonWooSeok Asia Fanmeeting Tour 〈The Secret Library〉 Encore in Seoul 2026.12.30 - 2026.12.30 고려대학교...
   - kpop / Seoul / 2026-12-30 to 2026-12-30 / priority 94
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/index.htm?prodId=214374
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
6. NOL World Ticket: ForceBook Fanmeeting in Seoul ［Entry Ticket］ Jan 09, 2027 GABIN ART HALL
   - kpop / Seoul / 2027-01-09 to 2027-01-09 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017737
   - Cleanup needed: no
7. NOL World Seoul Pop-ups: 𝟮𝟬𝟮𝟲 𝗦𝗛𝗜𝗡𝗦𝗘𝗚𝗔𝗘 𝗛𝗢𝗟𝗜𝗗𝗔𝗬 𝗠𝗔𝗥𝗞𝗘𝗧 🎅🏻 Shinsegae Department Store Gangnam Branch...
   - department-store / Seoul / 2026-10-30 to 2026-12-28 / priority 91
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a16-ce57-7468-a987-17cbb2aca2c0
   - Cleanup needed: no
8. NOL World Seoul Pop-ups: Christmas in Myeongdong Lotte Department Store Main Branch Myeongdong 10.30 – 12.31 Likes ( 109 )
   - department-store / Seoul / 2026-10-30 to 2026-12-31 / priority 91
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a18a05-fa78-7256-8413-c30226033bf4
   - Cleanup needed: no
9. Melon Ticket: IDOLiSH7 VISIBLIVE TOUR “4WARD JOURNEY” in SEOUL 2027.02.13 - 2027.02.13 고려대학교 화정체육관
   - kpop / Seoul / 2027-02-13 to 2027-02-13 / priority 91
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/index.htm?prodId=214447
   - Cleanup needed: no
10. Melon Ticket: 우마무스메 프리티 더비 7th EVENT WORLD TOUR “THE STAGE” in SEOUL 2027.03.13 - 2027.03.14 고려대학교 화정체육관
   - festival / Seoul / 2027-03-13 to 2027-03-14 / priority 91
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/index.htm?prodId=214503
   - Cleanup needed: no
11. Visit Seoul: Full of Colors : Regions Shaping K 2026.06.04 ~ 2026.12.31 1st Floor Exhibition Room and Lobby,...
   - festival / Seoul / 2026-06-04 to 2026-12-31 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Full-of-Colors/ENPij99b4
   - Cleanup needed: no
12. Visit Seoul: Equinox: Autumnal Equinox_Vernal Equinox 2026.09.22 ~ 2027.03.07 Special Exhibition Gallery, 3F,...
   - festival / Seoul / 2026-09-22 to 2027-03-07 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EQUINOX/ENPq79in8
   - Cleanup needed: no
13. Visit Seoul: BEAUTY IN LAYERS 2026.10.01 ~ 2027.02.09 B the B UPTOWN, DDP Market B2, 281, Eulji-ro, Jung-gu, Seoul...
   - beauty / Seoul / 2026-10-01 to 2027-02-09 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/BEAUTY-IN-LAYERS/ENPk8e0mk
   - Cleanup needed: no
14. Visit Seoul: Lynn Hershman Leeson: First Person Plural 2026.10.21 ~ 2027.02.21 2F-3F, Seoul Museum of Art (Seosomun...
   - festival / Seoul / 2026-10-21 to 2027-02-21 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/First-Person-Plural/ENPay5o6v
   - Cleanup needed: no
15. Visit Seoul: Seoul ASEAN Hall Permanent Exhibition 「Gyeotda: Modern Heritage Canvas」 2026.11.13 ~ 2026.12.31 1F, Korea...
   - festival / Seoul / 2026-11-13 to 2026-12-31 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Modern-Heritage-Canvas/ENPyoz69m
   - Cleanup needed: no
16. Visit Seoul: 2026 Dilkusha 5th Anniversary Small Exhibition 'Dilkusha at Home' 2026.12.01 ~ 2027.06.27 Special...
   - festival / Seoul / 2026-12-01 to 2027-06-27 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Dilkusha-at-Home/ENPsfav0r
   - Cleanup needed: no
17. Visit Seoul: SEOUL ON ICE 2026–2027 (Seoul Plaza Ice Skating Rink) 2026.12.18 ~ 2027.02.09 Seoul Plaza A winter...
   - festival / Seoul / 2026-12-18 to 2027-02-09 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/SEOUL-ON-ICE2026%E2%80%932027/ENPgq7ezz
   - Cleanup needed: no
18. NOL World Ticket: 2027 LAPOEM CONCERT 〈LA POEM SYMPHONY〉 Jan 02, 2027 - Jan 03, 2027 Sejong Center for the Performing Arts
   - festival / Busan / 2027-01-02 to 2027-01-03 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/P0004954
   - Cleanup needed: no
19. NOL World Ticket: THORNAPPLE Concert &#x27;DIORAMA&#x27; Jan 09, 2027 - Jan 10, 2027 KINTEX 2 Exhibition Hall 9
   - festival / Goyang / 2027-01-09 to 2027-01-10 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016745
   - Cleanup needed: no
20. NOL World Ticket: 2027 can’t be blue concert ［BLUE REEL］ Jan 23, 2027 - Jan 24, 2027 NOL THEATER HAPJEONG TONGYANG LIFE...
   - festival / Busan / 2027-01-23 to 2027-01-24 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017348
   - Cleanup needed: no
21. NOL World Ticket: KIMCHIKURA x ANISAMA SEOUL 2027 Jan 23, 2027 - Jan 24, 2027 BLUESQUARE WOORI WON BANKING HALL
   - festival / Seoul / 2027-01-23 to 2027-01-24 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016535
   - Cleanup needed: no
22. NOL World Ticket: Grand Sultan Night Jan 30, 2027 - Jan 31, 2027 BLUESQUARE WOORI WON BANKING HALL
   - festival / Busan / 2027-01-30 to 2027-01-31 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016837
   - Cleanup needed: no
23. Melon Ticket: 2026 청년문화예술패스 06~07년생 덕질지원금 2026 청년문화예술패스 2026-08-10 - 2026-12-31
   - festival / Seoul / 2026-08-10 to 2026-12-31 / priority 89
   - Source: Melon Ticket
   - https://ticket.melon.com/plan/index.htm?planId=100101
   - Cleanup needed: no
24. Melon Ticket: 뮤지컬 〈두 도시 이야기〉 카이・신성록・고은성 뮤지컬 〈두 도시 이야기〉 2026.11.11 - 2027.02.08
   - festival / Seoul / 2026-11-11 to 2027-02-08 / priority 89
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/index.htm?prodId=213865
   - Cleanup needed: no
25. Melon Ticket: 뮤지컬 역대급 라인업 뮤지컬 2026.11.24 - 2027.03.14
   - festival / Seoul / 2026-11-24 to 2027-03-14 / priority 89
   - Source: Melon Ticket
   - https://ticket.melon.com/performance/bridge.htm?brgId=100532
   - Cleanup needed: no

## Failed Or Blocked Sources

- Seoul Metropolitan Government Monthly Event Calendar: ROBOTS (blocked by robots.txt)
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

## High-Signal Source Pages

1. Visit Seoul - 24 links, 18 date signals, 4 keywords
   - https://english.visitseoul.net/
2. NOL World Seoul Pop-ups - 24 links, 18 date signals, 7 keywords
   - https://world.nol.com/en/regions/seoul/festas
3. NOL World Ticket - 24 links, 18 date signals, 8 keywords
   - https://world.nol.com/
4. Seoul Grand Park - 24 links, 18 date signals, 5 keywords
   - https://grandpark.seoul.go.kr/main.do
5. Melon Ticket - 24 links, 18 date signals, 5 keywords
   - https://ticket.melon.com/main/index.htm
6. SMTOWN andSTORE Notices - 24 links, 18 date signals, 3 keywords
   - https://www.smtownandstore.com/board/index.html
7. COEX Event Calendar - 24 links, 18 date signals, 2 keywords
   - https://www.coex.co.kr/en/
8. YES24 Ticket English - 24 links, 18 date signals, 2 keywords
   - https://ticket.yes24.com/english
