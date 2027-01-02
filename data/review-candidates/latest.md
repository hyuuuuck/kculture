# Source Review Candidates

Generated: 2027-01-02T15:33:18.120Z

This PR is an operating queue, not public site content. Do not merge draft text into `data/events.json` until an editor verifies the official page, fixes titles, confirms dates and venue, writes original multilingual copy, and passes `publish:reviewed`.

## Counts

| Metric | Value |
| --- | ---: |
| Audited sources | 56 |
| Audit OK | 43 |
| Audit failed | 13 |
| Candidate checks OK | 35 |
| Candidate checks failed | 18 |
| Discovered official links | 429 |
| Draft candidates | 38 |
| Skipped leads | 444 |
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

1. NOL World Ticket: 2027 SUPER JUNIOR D&ESTIVAL: The 15/15 15th Anniversary Incheon 1.09 – 1.10
   - festival / Incheon / 2027-01-09 to 2027-01-10 / priority 93
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a1f74a-ef0b-70c7-8940-7c74ce41494b
   - Cleanup needed: no
2. NOL World Ticket: ForceBook Fanmeeting in Seoul ［Fan Benefit Add-On］ Jan 09, 2027 GABIN ART HALL
   - kpop / Seoul / 2027-01-09 to 2027-01-09 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017738
   - Cleanup needed: no
3. NOL World Ticket: SUMMERTIME FANMEETING ［NEVER-ENDING SUMMER］ Jan 30, 2027 NOL THEATER HAPJEONG TONGYANG LIFE INSURANCE HALL
   - kpop / Seoul / 2027-01-30 to 2027-01-30 / priority 92
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26018025
   - Cleanup needed: no
4. NOL World Seoul Pop-ups: Disney Starlight Village POP-UP STORE Seongsu 12.08 – 1.31 Likes ( 61 )
   - department-store / Seoul / 2027-01-31 to 2027-12-08 / priority 91
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a22efc-a544-7bc5-b25e-35e53c329804
   - Cleanup needed: no
5. Visit Seoul: Equinox: Autumnal Equinox_Vernal Equinox 2026.09.22 ~ 2027.03.07 Special Exhibition Gallery, 3F,...
   - festival / Seoul / 2026-09-22 to 2027-03-07 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/EQUINOX/ENPq79in8
   - Cleanup needed: no
6. Visit Seoul: Lynn Hershman Leeson: First Person Plural 2026.10.21 ~ 2027.02.21 2F-3F, Seoul Museum of Art (Seosomun...
   - festival / Seoul / 2026-10-21 to 2027-02-21 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/First-Person-Plural/ENPay5o6v
   - Cleanup needed: no
7. Visit Seoul: 2026 Dilkusha 5th Anniversary Small Exhibition 'Dilkusha at Home' 2026.12.01 ~ 2027.06.27 Special...
   - festival / Seoul / 2026-12-01 to 2027-06-27 / priority 90
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Dilkusha-at-Home/ENPsfav0r
   - Cleanup needed: no
8. NOL World Ticket: ForceBook Fanmeeting in Seoul ［Entry Ticket］ Jan 09, 2027 GABIN ART HALL
   - kpop / Seoul / 2027-01-09 to 2027-01-09 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017737
   - Cleanup needed: no
9. NOL World Ticket: 2027 Lee Changsub Solo Concert Onknown 1.30 – 1.31
   - festival / Seoul / 2027-01-30 to 2027-01-31 / priority 90
   - Source: NOL World Ticket
   - https://world.nol.com/en/content/festas/01a25d41-1990-7779-afef-887cb2c798b5
   - Cleanup needed: no
10. Visit Seoul: BEAUTY IN LAYERS 2026.10.01 ~ 2027.02.09 B the B UPTOWN, DDP Market B2, 281, Eulji-ro, Jung-gu, Seoul...
   - beauty / Seoul / 2026-10-01 to 2027-02-09 / priority 88
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/BEAUTY-IN-LAYERS/ENPk8e0mk
   - Cleanup needed: no
11. Visit Seoul: GIORGIO MORANDI 2026.11.21 ~ 2027.03.01 ALT.1, 6F, The Hyundai Seoul Korea’s largest-ever special...
   - festival / Seoul / 2026-11-21 to 2027-03-01 / priority 88
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/GIORGIO-MORANDI/ENP307eid
   - Cleanup needed: no
12. NOL World Ticket: 2027 LAPOEM CONCERT 〈LA POEM SYMPHONY〉 Jan 02, 2027 - Jan 03, 2027 Sejong Center for the Performing Arts
   - festival / Seoul / 2027-01-02 to 2027-01-03 / priority 88
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/P0004954
   - Cleanup needed: no
13. NOL World Ticket: THORNAPPLE Concert &#x27;DIORAMA&#x27; Jan 09, 2027 - Jan 10, 2027 KINTEX 2 Exhibition Hall 9
   - festival / Goyang / 2027-01-09 to 2027-01-10 / priority 88
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016745
   - Cleanup needed: no
14. NOL World Ticket: 2027 can’t be blue concert ［BLUE REEL］ Jan 23, 2027 - Jan 24, 2027 NOL THEATER HAPJEONG TONGYANG LIFE...
   - festival / Seoul / 2027-01-23 to 2027-01-24 / priority 88
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26017348
   - Cleanup needed: no
15. NOL World Ticket: KIMCHIKURA x ANISAMA SEOUL 2027 Jan 23, 2027 - Jan 24, 2027 BLUESQUARE WOORI WON BANKING HALL
   - festival / Seoul / 2027-01-23 to 2027-01-24 / priority 88
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016535
   - Cleanup needed: no
16. NOL World Ticket: Grand Sultan Night Jan 30, 2027 - Jan 31, 2027 BLUESQUARE WOORI WON BANKING HALL
   - festival / Seoul / 2027-01-30 to 2027-01-31 / priority 88
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016837
   - Cleanup needed: no
17. Visit Seoul: 2026 ARKO LEAP 2026.12.18 ~ 2027.02.14 Gallery 1 & 2, ARKO Art Center An exhibition of works by four...
   - festival / Seoul / 2026-12-18 to 2027-02-14 / priority 87
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/2026-ARKO-LEAP/ENPt8uggu
   - Cleanup needed: no
18. Visit Seoul: SEOUL ON ICE 2026–2027 (Seoul Plaza Ice Skating Rink) 2026.12.18 ~ 2027.02.09 Seoul Plaza A winter...
   - festival / Seoul / 2026-12-18 to 2027-02-09 / priority 87
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/SEOUL-ON-ICE2026%E2%80%932027/ENPgq7ezz
   - Cleanup needed: no
19. NOL World Ticket: Tiffany Day - HALO WORLD TOUR in Seoul Feb 03, 2027 Musinsa Garage
   - festival / Seoul / 2027-02-03 to 2027-02-03 / priority 87
   - Source: NOL World Ticket
   - https://world.nol.com/en/ticket/products/26016602
   - Cleanup needed: no
20. Korea Grand Sale / Visit Korea Committee: Korea Grand Sale \| 코리아그랜드세일
   - travel-benefits / Nationwide / 2026-02-22 to 2027-02-13 / priority 86
   - Source: Korea Grand Sale / Visit Korea Committee
   - https://www.koreagrandsale.co.kr/kgs
   - Cleanup needed: no
21. NOL World Seoul Pop-ups: ongredients Strawberry House POP-UP LECT Seongsu Seongsu 11.13 – 2.10 Likes ( 107 )
   - shopping / Seoul / 2027-02-10 to 2027-11-13 / priority 86
   - Source: NOL World Seoul Pop-ups
   - https://world.nol.com/en/content/festas/01a1e7c6-d3b2-7a51-af14-29d28bceddd5
   - Cleanup needed: no
22. Visit Seoul: Somatic Ground - Small Studio Semi 2026.04.02 ~ 2027.05.30 Lounge 1, 1st Floor, Seoul Museum of Art...
   - festival / Seoul / 2026-04-02 to 2027-05-30 / priority 85
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/Somatic-Ground/ENPgmiqls
   - Cleanup needed: no
23. Visit Seoul: Kwon Byungjun: I Embrace You 2026.06.11 ~ 2027.05.16 Exhibition Halls 5 and 6, B1 Floor, Seoul Museum of...
   - festival / Seoul / 2026-06-11 to 2027-05-16 / priority 85
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/IEmbraceYou/ENPm8j6gm
   - Cleanup needed: no
24. Visit Seoul: YOMOJOMO Seulgi Lee 2026.11.26 ~ 2027.02.28 1F, Seoul Museum of Art (Seosomun Main Building) A solo...
   - festival / Seoul / 2026-11-26 to 2027-02-28 / priority 85
   - Source: Visit Seoul
   - https://english.visitseoul.net/exhibition/YOMOJOMOSeulgiLee/ENP1dyge8
   - Cleanup needed: no
25. Visit Seoul: 2026 Gwanghwamun Market 2026.12.11 ~ 2027.01.10 Gwanghwamun Square and Sejongno Park area A market village...
   - shopping / Seoul / 2026-12-11 to 2027-01-10 / priority 85
   - Source: Visit Seoul
   - https://english.visitseoul.net/events/2026GwanghwamunMarket/ENP0rc1ic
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

1. Seoul Grand Park - 24 links, 18 date signals, 4 keywords
   - https://grandpark.seoul.go.kr/main.do
2. Visit Seoul - 24 links, 18 date signals, 4 keywords
   - https://english.visitseoul.net/
3. SMTOWN andSTORE Notices - 24 links, 18 date signals, 3 keywords
   - https://www.smtownandstore.com/board/index.html
4. COEX Event Calendar - 24 links, 18 date signals, 2 keywords
   - https://www.coex.co.kr/en/
5. YES24 Ticket English - 24 links, 18 date signals, 3 keywords
   - https://ticket.yes24.com/english
6. NOL World Seoul Pop-ups - 23 links, 18 date signals, 6 keywords
   - https://world.nol.com/en/regions/seoul/festas
7. NOL World Ticket - 24 links, 12 date signals, 6 keywords
   - https://world.nol.com/
8. Korea Grand Sale / Visit Korea Committee - 23 links, 9 date signals, 9 keywords
   - https://www.koreagrandsale.co.kr/kgs
