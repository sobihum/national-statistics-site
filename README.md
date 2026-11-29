# Indonesia in Numbers

[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sobihum/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sobihum/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the [make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

One page of the figures people actually look up: population, GDP, prices, jobs, poverty and the provinces — every number with its source and its year.

## What it shows

- **Overview** — eight headline indicators (population, nominal GDP, GDP per capita, real growth, unemployment, poverty, goods trade surplus, life expectancy) for a year you pick, 2015–2024, each with a sparkline and the change on the year before. A search box finds any indicator or province on the page.
- **Latest releases** — the newest figures BPS has published since the annual series ends: GDP growth Q3 2026 (5.47%), poverty March 2026 (8.07%), unemployment August 2026 (4.75%), HDI 2026 (76.59), Gini ratio September 2025 (0.363) and population mid-2025 (284.4 million), each with its release date.
- **A decade in one chart** — switch between GDP, population, growth, inflation, unemployment and poverty; the year in focus is highlighted.
- **Economy** — where GDP comes from by industry (2024) and merchandise trade with the world.
- **People** — population 2015–2024, life expectancy, fertility, median age, urban share, literacy, internet use and the Human Development Index.
- **Regions** — a tile map of all 38 provinces (mid-2025 population, switchable to share of Indonesia or density, filterable by island, tap a square to inspect it), a head-to-head comparison of any two provinces, island totals, GRDP per capita, and a sortable, searchable table of all 38 provinces.
- **Tools** — a rupiah purchasing-power calculator built from the inflation series on the page (Rp 100,000 in 2015 buys Rp 128,793 in 2024), with its method stated.
- **Labour** — unemployment 2015–2024, employment by sector, and the informal-work share.
- **Prices & poverty** — inflation and the poverty rate 2015–2024, the poverty line and the urban/rural split.
- **Data & sources** — every dataset on the site, its coverage, its publisher and the notes that matter (for example, where BPS and UN figures differ).

## How it is built

- Static files under `app/` — no build step, no framework, no network request at all. All charts are hand-rolled SVG drawn from the data on the page.
- `app/data.js` — every figure, with its source and year.
- `app/charts.js` — the SVG chart builders (line, yearly bars, horizontal bars, sparklines).
- `app/main.js` — rendering and the working controls (year picker, chart switcher, province search and sorting).
- `app/index.html`, `app/style.css` — page structure and styles (system fonts only).
- `main.ts` — copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Run it

```sh
# Serve the site
python3 -m http.server 8000 --directory app
# open http://localhost:8000/

# Build the entry
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What changed in v2 (29 November 2026)

Built against the public round-3 sample (rank 51–100) after v1's submission. The top of that board all had what v1 lacked: a map of every region, data past 2024, a way to search the whole site, and a tool that does something with the numbers. v2 adds exactly those, all from verified figures, no new data invented:

- Tile map of all 38 provinces (BPS 2020–2050 projection, mid-2025), with Population / Share / Density switching and island filtering.
- Latest-releases strip: six BPS figures from 2025–2026 with release dates.
- Global search over every indicator and province; province table expanded from the top 10 to all 38.
- Head-to-head province comparison and a rupiah purchasing-power calculator from the site's own CPI series.
- Headline cards 6 → 8 (trade surplus, life expectancy); the phone navigation wraps instead of truncating.

Verification (29 Nov, headless Chromium via CDP): 17/17 controls PASS, 0 console errors, 0 failed requests, 0 external requests, no horizontal overflow at 390 px; `main.ts` run twice byte-identical (combined sha256 `3bdeab49…`); dossier 649,547 bytes. See [BUILD-REPORT.md](BUILD-REPORT.md).

## Sources

BPS-Statistics Indonesia · World Bank, World Development Indicators · United Nations World Population Prospects 2024 · CIA World Factbook · IZA World of Labour · CEPII BACI. Last updated 29 November 2026. Figures are as published by their sources and may be revised. This site is an independent presentation of public official statistics and is not affiliated with any of its sources.
