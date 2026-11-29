# Build report — Indonesia in Numbers v2

Date: 29 November 2026 (built ~09:00–10:40 WIB; competition closes 29 Nov 12:39 WIB).
Verdict: **v2 BUILT** — concrete levers found, all verified, fits before the close.
Not pushed, not submitted (parent pushes; submitter submits).

## 1. What the top of the board does that v1 did not

The board is blind (scores and ranks hidden until results), so the evidence is the
official public round-3 sample: 8 entries ranked 51–100, fetched from
`GET /api/competitions/best-national-statistics-site-20261126-0539/rounds/sample`
(round 3, field 6,501 entries; our v1 only counts from round 4, so no neighbour
board exists for it yet). All 32 of their screenshots were read. Reference only —
no code, credentials or accounts were copied; all v2 code is our own.

| Entry (rank 51–100) | Country | What it shows that v1 lacked |
| --- | --- | --- |
| TALVERK — omid-torkan | Norway | Year slider + year pills; every figure carries its table code (SSB 01222…) |
| Nordmark Figures — eurekaa | Norway | 6 KPI cards with sparklines; global search; release calendar; data through 2025 |
| FaktaNorge v3 — mevlanayalcin | Norway | 8 KPI cards; choropleth county map; county scorecard + head-to-head compare; CPI calculator; multi-series chart (CPI + core + policy rate) |
| Nordstat Civic v3 — tyrionoprpg-dot | Norway | CPI calculator; county map; next-release calendar; data to Q3/Q4 2026 |
| KUNI STAT — lively-tapir-59-7685 | Japan | 47-prefecture tile cartogram with measure switcher + head-to-head inspector; population pyramid 2025 vs 2000; purchasing-power calculator |
| Sumbit: Korea in Numbers — tidy-harbor-52-6555 | Korea | 38 indicators; global indicator search; fertility-by-region ranking |
| Angka Indonesia — ramdhani | Indonesia | **33 indicators; tile map of all 38 provinces; data to 2026** (poverty Mar 2026 8.07%, GDP Q3 2026 5.47%); global search; indicator catalogue |
| Native Glyph / ATLAS — ardhyan-maysa | Indonesia | Sidebar with 12 sections (incl. Education, Health, Environment, Technology); reporting period 1990–2025; latest-releases strip |

Concrete, measurable gaps in v1 (all visible to the pairwise AI judge, which
compares screenshots):

1. **No map at all.** v1's Regions section was a top-10 bar chart. Every sampled
   top entry has a map: tile cartogram (Japan, Angka Indonesia) or choropleth
   (Norway entries).
2. **Data ends 2024.** Every sampled entry shows 2025, most show 2026
   (quarterly/monthly). v1's hero said "Data to 2024".
3. **No search.** v1 had only a province-table filter. Every sampled entry has
   a global indicator search in the header.
4. **No tool.** Top entries have a CPI / purchasing-power calculator and a
   head-to-head region comparator. v1 had none.
5. **Narrower breadth.** v1: 7 annual indicators, top-10 provinces only.
   Sampled entries: 26–38 indicators, all regions listed.
6. **Mobile nav truncates.** v1's phone screenshot cut the nav at "Peop"
   (horizontal scroll). Top entries wrap or collapse cleanly.

## 2. What v2 adds (all figures verified, nothing invented)

- **Tile map of all 38 provinces** — mid-2025 population from BPS,
  *Indonesia Population Projection 2020–2050* (2020 Census base). Switchable
  measure (Population / Share of Indonesia / Density), island filter, tap a
  square to inspect it. The 38 populations sum to 284,438,600 against the
  published national total of 284,438,800 (0.2 thousand rounding); shares sum
  to exactly 100.0. Cross-checked: all 10 v1 top-10 values match this table.
- **Latest releases strip** — six BPS figures newer than the annual series,
  each with its release date, verified against BPS releases and reporting:
  GDP growth Q3 2026 5.47% yoy (released 5 Nov 2026); poverty Mar 2026 8.07%,
  22.93m people (released 5 Aug 2026); unemployment Aug 2026 4.75%
  (7.38m of 155.37m labour force); HDI 2026 76.59 (up from 75.90 in 2025,
  75.02 in 2024); Gini ratio Sep 2025 0.363 (down from 0.375 in Mar 2025);
  population mid-2025 284.4m. Kept in a separate section so survey rounds
  are never mixed into the 2015–2024 annual series.
- **Global search** — header search over every indicator and all 38 provinces;
  picking a province also filters the table and inspects it on the map.
- **Province head-to-head comparator** — any two of the 38, compared on
  population, share, density, growth, capital and island.
- **Rupiah purchasing-power calculator** — chained December year-on-year CPI
  inflation from the site's own verified 2015–2024 series. Check value:
  Rp 100,000 in 2015 → Rp 128,793 in 2024 (+28.8%). Method stated on the page.
- **Headline cards 6 → 8** — added goods trade surplus (+$31.0bn, 2024, World
  Bank WDI) and life expectancy (71.3 years, 2024, World Bank WDI).
- **Province table top 10 → all 38**, with a Growth column added.
- **Mobile nav fixed** — wraps to two rows; verified no horizontal overflow
  at 390 px (scrollWidth 390).

Deliberately NOT done: no 2025 annual series (full-year 2025 GDP/inflation are
not published in a form we could verify before the close — quarterly figures
are shown as releases instead); no age pyramid (no verified 5-year cohort
table in hand); no invented "2026" annual figures.

## 3. Verification (29 Nov 2026, headless Chromium via CDP, `/tmp/verify-stats.mjs`)

- **Controls: 17/17 PASS** — 8 KPI cards; 6 release cards incl. 5.47%; 38
  tiles; 38 table rows; year picker 2020 → KPI 270.2; metric switch to
  Poverty; tile measure → Density recolour; island filter Java → 6 tiles;
  tile click inspects West Java (50,759,000); comparator B=Jakarta; calculator
  Rp 100,000 2015→2024 = Rp 128,793; global search "poverty" ≥2 matches;
  province search "java" → 6 rows; sort by name → first row Aceh; 9 nav
  links; no horizontal overflow at 390 px.
- **Console errors: 0. Failed requests: 0. External requests: 0.**
  (`grep http` over app/ returns nothing; system fonts only, hand-rolled SVG.)
- **Screenshots viewed (all four, clean):** 1-overview.jpg (hero + empty
  search + year 2024), 2-regions.jpg (full tile map, West Java inspected),
  3-phone.jpg (nav wraps to two rows, nothing truncated), 4-tools.jpg
  (calculator with Rp 128,793 result). Sizes: 92,784 / 98,892 / 145,536 /
  81,652 bytes — all under the 262,144-byte dossier cap.
- **Build reproducibility:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice;
  `diff -r` identical; combined sha256 of both outputs
  `3bdeab49145470dac9b3436bbe1ede77c49f12e4233ad42d31ff8c835f2c265e` (same for
  both runs). Dossier 649,547 bytes.
- **Files:** `app/data.js` 20,343 B; `app/main.js` 25,751 B;
  `app/index.html` 17,088 B; `app/style.css` 14,135 B; `app/charts.js`
  8,053 B (unchanged); `main.ts` unchanged; `vendor/` unchanged.
  Two stale v1 screenshots (`2-economy.jpg`, `4-regions.jpg`) were deleted so
  `screenshots/` holds exactly the 4 v2 shots.

## 4. Files changed

- `app/data.js` — `PROVINCES_ALL_2025` (38 provinces + capitals + tile
  positions), `LATEST_RELEASES`, `STATIC_CARDS`, 8 headline cards, 2 new
  dataset rows.
- `app/index.html` — search bar, Latest releases section, reworked Regions
  (tile map + comparator + 38-row table), new Tools section, nav 7 → 9 links.
- `app/main.js` — tile map, comparator, calculator, global search, 38-row
  table, 8-card rendering.
- `app/style.css` — search, releases, tile map, comparator/calculator, 4-column
  KPI grid, nav wrap fix, phone tile rules.
- `screenshots/` — 4 new v2 shots (above).
- `README.md`, `BUILD-REPORT.md` (this file).

## 5. Handover

Ready for parent to push and the submitter to submit (bundle → check →
submit) before 29 Nov 12:39 WIB. v1 submission 01a22242 remains the final
entry until v2 is submitted (Force_Last). No skill was installed: the
existing 53-skill library (build-data-dashboard, web-research,
webapp-testing) covered this work.
