# Indonesia in Numbers

[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sobihum/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sobihum/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the [make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

One page of the figures people actually look up: population, GDP, prices, jobs, poverty and the provinces — every number with its source and its year.

## What it shows

- **Overview** — six headline indicators (population, nominal GDP, GDP per capita, real growth, unemployment, poverty) for a year you pick, 2015–2024, each with a sparkline and the change on the year before.
- **A decade in one chart** — switch between GDP, population, growth, inflation, unemployment and poverty; the year in focus is highlighted.
- **Economy** — where GDP comes from by industry (2024) and merchandise trade with the world.
- **People** — population 2015–2024, life expectancy, fertility, median age, urban share, literacy, internet use and the Human Development Index.
- **Regions** — the ten largest provinces by population (mid-2025), island totals, GRDP per capita, and a sortable, searchable province table.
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

## Sources

BPS-Statistics Indonesia · World Bank, World Development Indicators · United Nations World Population Prospects 2024 · CIA World Factbook · IZA World of Labour · CEPII BACI. Last updated 28 November 2026. Figures are as published by their sources and may be revised. This site is an independent presentation of public official statistics and is not affiliated with any of its sources.
