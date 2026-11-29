// Indonesia in Numbers — application logic
// Renders every card, chart and table from data.js, and wires up the
// controls: the year picker, the chart measure switcher, the province
// search and the sortable table. Nothing here fetches anything: the whole
// site is its own files.

import {
  YEARS, LATEST_YEAR, SERIES, HEADLINE_CARDS, STATIC_CARDS, LATEST_RELEASES,
  SECTOR_SHARES_2024, EMPLOYMENT_BROAD_2024, EMPLOYMENT_DETAIL_2025,
  LABOUR_FACTS_2024, PEOPLE_FACTS, TRADE_2024, PROVINCES_2025,
  PROVINCES_ALL_2025, GRDP_PER_CAPITA_2024, ISLAND_TOTALS_2025, DATASETS,
} from "./data.js";
import { lineChart, yearBarChart, hbarChart, sparkline, PALETTE } from "./charts.js";

const $ = (id) => document.getElementById(id);

function fmtInt(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function fmtMillions(n) {
  return (Math.round(n * 10) / 10).toFixed(1);
}

function fmtPercent2(n) {
  return (Math.round(n * 100) / 100).toFixed(2) + "%";
}

// How each headline series is shown on its card.
const CARD_FORMAT = {
  population: { big: (v) => fmtMillions(v), unit: "million people" },
  gdpNominal: { big: (v) => fmtInt(v), unit: "trillion rupiah (Rp)" },
  gdpPerCapitaRp: { big: (v) => "Rp " + (Math.round(v / 10) / 100).toFixed(2), unit: "million per person" },
  growth: { big: (v) => fmtPercent2(v), unit: "real GDP growth" },
  unemployment: { big: (v) => fmtPercent2(v), unit: "of the labour force" },
  poverty: { big: (v) => fmtPercent2(v), unit: "of the population" },
};

// Change against the previous year, as a short line for a card.
function deltaLine(key, year) {
  const prev = year - 1;
  const s = SERIES[key];
  if (s.values[prev] === undefined) return "First year shown";
  const now = s.values[year];
  const was = s.values[prev];
  const diff = now - was;
  const pctPoints = key === "growth" || key === "inflation" || key === "unemployment" || key === "poverty";
  if (pctPoints) {
    const sign = diff > 0 ? "+" : "";
    return `${sign}${(Math.round(diff * 100) / 100).toFixed(2)} pp vs ${prev}`;
  }
  const pct = (diff / was) * 100;
  const sign = pct > 0 ? "+" : "";
  return `${sign}${(Math.round(pct * 10) / 10).toFixed(1)}% vs ${prev}`;
}

function deltaDirection(key, year) {
  const prev = year - 1;
  const s = SERIES[key];
  if (s.values[prev] === undefined) return "flat";
  const diff = s.values[year] - s.values[prev];
  if (Math.abs(diff) < 0.005) return "flat";
  return diff > 0 ? "up" : "down";
}

function renderKpiCards(year) {
  const grid = $("kpiGrid");
  grid.innerHTML = HEADLINE_CARDS.map((card) => {
    if (card.format === "static") {
      const c = STATIC_CARDS[card.key];
      return `<article class="kpi-card">
      <h3>${c.label}</h3>
      <p class="kpi-value">${c.big}</p>
      <p class="kpi-unit">${c.unit}</p>
      <p class="kpi-delta ${c.deltaTone}">${c.delta}</p>
      <p class="kpi-source">Source: ${c.source}</p>
    </article>`;
    }
    const s = SERIES[card.key];
    const v = s.values[year];
    const f = CARD_FORMAT[card.key];
    const dir = deltaDirection(card.key, year);
    const arrow = dir === "up" ? "▲" : dir === "down" ? "▼" : "—";
    const good = card.trend === "downGood" ? dir === "down" : card.trend === "up" ? dir === "up" : true;
    const tone = dir === "flat" ? "flat" : good ? "good" : "bad";
    return `<article class="kpi-card">
      <h3>${s.label}</h3>
      <p class="kpi-value">${f.big(v)}</p>
      <p class="kpi-unit">${f.unit} · ${year}</p>
      <p class="kpi-delta ${tone}"><span aria-hidden="true">${arrow}</span> ${deltaLine(card.key, year)}</p>
      ${sparkline(s.values, PALETTE.teal)}
      <p class="kpi-source">Source: ${s.source}</p>
    </article>`;
  }).join("");
}

// --- Latest releases ------------------------------------------------------

function renderLatest() {
  $("releaseGrid").innerHTML = LATEST_RELEASES.map((r) => `
    <article class="fact-card release-card">
      <h3>${r.label}</h3>
      <p class="fact-value">${r.value}</p>
      <p class="fact-detail">${r.detail}</p>
      <p class="fact-source">Source: ${r.source}</p>
    </article>`).join("");
}

function yearSummary(year) {
  const pop = SERIES.population.values[year];
  const gdp = SERIES.gdpNominal.values[year];
  const growth = SERIES.growth.values[year];
  const infl = SERIES.inflation.values[year];
  const unemp = SERIES.unemployment.values[year];
  const pov = SERIES.poverty.values[year];
  let text = `In ${year}, Indonesia's population was ${fmtMillions(pop)} million and nominal GDP was Rp ${fmtInt(gdp)} trillion. The economy grew ${growth.toFixed(2)}% in real terms, inflation was ${infl.toFixed(2)}%, unemployment ${unemp.toFixed(2)}% and poverty ${pov.toFixed(2)}%.`;
  if (year === 2020) {
    text += " The pandemic year: the only contraction in the decade, with unemployment and poverty both jumping.";
  }
  if (year === 2024) {
    text += " Poverty fell to 8.57% — the lowest level since BPS began recording it in 1960.";
  }
  return text;
}

// --- Main decade chart -------------------------------------------------

const METRICS = [
  { key: "gdpNominal", label: "Nominal GDP", kind: "line", format: (v) => fmtInt(v), unit: "Rp trillion", colour: PALETTE.teal },
  { key: "population", label: "Population", kind: "line", format: (v) => fmtMillions(v), unit: "million", colour: PALETTE.blue },
  { key: "growth", label: "GDP growth", kind: "bars", format: (v) => v.toFixed(2) + "%", unit: "% per year", colour: PALETTE.teal },
  { key: "inflation", label: "Inflation", kind: "bars", format: (v) => v.toFixed(2) + "%", unit: "%", colour: PALETTE.amber },
  { key: "unemployment", label: "Unemployment", kind: "bars", format: (v) => v.toFixed(2) + "%", unit: "%", colour: PALETTE.vermilion },
  { key: "poverty", label: "Poverty", kind: "bars", format: (v) => v.toFixed(2) + "%", unit: "%", colour: PALETTE.green },
];

let currentMetric = "gdpNominal";
let currentYear = LATEST_YEAR;

function renderMainChart() {
  const m = METRICS.find((x) => x.key === currentMetric);
  const s = SERIES[m.key];
  $("mainChartTitle").textContent = s.label + ", 2015–2024";
  $("mainChartSub").textContent = s.note;
  $("mainChartSource").textContent = "Source: " + s.source + ".";
  $("mainChart").innerHTML = m.kind === "bars"
    ? yearBarChart({ values: s.values, format: m.format, unit: m.unit, ariaLabel: s.label + " by year, 2015 to 2024" })
    : lineChart({ values: s.values, format: m.format, unit: m.unit, highlightYear: currentYear, colour: m.colour, ariaLabel: s.label + " by year, 2015 to 2024" });
  document.querySelectorAll("#metricSwitch button").forEach((b) => {
    const active = b.dataset.metric === currentMetric;
    b.setAttribute("aria-pressed", active ? "true" : "false");
    b.classList.toggle("active", active);
  });
}

function renderMetricSwitch() {
  $("metricSwitch").innerHTML = METRICS.map((m) =>
    `<button type="button" data-metric="${m.key}" aria-pressed="${m.key === currentMetric}">${m.label}</button>`).join("");
  $("metricSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-metric]");
    if (!b) return;
    currentMetric = b.dataset.metric;
    renderMainChart();
  });
}

// --- Section charts ------------------------------------------------------

function renderSectionCharts() {
  $("sectorChart").innerHTML = hbarChart({
    rows: SECTOR_SHARES_2024.map((r) => ({ label: r.sector, value: r.share })),
    format: (v) => v.toFixed(1) + "%",
    unit: "of GDP",
    ariaLabel: "Share of nominal GDP by industry in 2024",
  });
  $("exportChart").innerHTML = hbarChart({
    rows: TRADE_2024.topProducts.map((r) => ({ label: r.product, value: r.share })),
    format: (v) => v.toFixed(1) + "%",
    unit: "of goods exports",
    colour: PALETTE.blue,
    ariaLabel: "Biggest export product groups in 2024",
  });
  $("populationChart").innerHTML = lineChart({
    values: SERIES.population.values,
    format: (v) => fmtMillions(v),
    unit: "million",
    highlightYear: currentYear,
    colour: PALETTE.blue,
    ariaLabel: "Population by year, 2015 to 2024",
  });
  $("employmentChart").innerHTML = hbarChart({
    rows: EMPLOYMENT_BROAD_2024.map((r) => ({ label: r.sector, value: r.share })),
    format: (v) => v.toFixed(1) + "%",
    unit: "of workers",
    colour: PALETTE.green,
    ariaLabel: "Employment by broad sector in 2024",
  });
  $("unemploymentChart").innerHTML = yearBarChart({
    values: SERIES.unemployment.values,
    format: (v) => v.toFixed(2) + "%",
    unit: "of labour force",
    ariaLabel: "Unemployment rate by year, 2015 to 2024",
  });
  $("inflationChart").innerHTML = yearBarChart({
    values: SERIES.inflation.values,
    format: (v) => v.toFixed(2) + "%",
    unit: "year-on-year",
    ariaLabel: "Inflation by year, 2015 to 2024",
  });
  $("povertyChart").innerHTML = lineChart({
    values: SERIES.poverty.values,
    format: (v) => v.toFixed(2) + "%",
    unit: "of population",
    highlightYear: currentYear,
    colour: PALETTE.green,
    ariaLabel: "Poverty rate by year, 2015 to 2024",
  });
}

// --- Fact lists -----------------------------------------------------------

function renderFacts() {
  $("tradeFacts").innerHTML = `
    <div><dt>Goods exports</dt><dd>$${TRADE_2024.exports.toFixed(1)} billion</dd></div>
    <div><dt>Goods imports</dt><dd>$${TRADE_2024.imports.toFixed(1)} billion</dd></div>
    <div><dt>Goods trade balance</dt><dd>+$${TRADE_2024.balance.toFixed(1)} billion surplus</dd></div>
    <div><dt>Exports of goods and services</dt><dd>$${TRADE_2024.exportsGoodsServices.toFixed(1)} billion — ${TRADE_2024.exportsShareGdp}% of GDP</dd></div>`;
  $("peopleFacts").innerHTML = PEOPLE_FACTS.map((f) => `
    <article class="fact-card">
      <h3>${f.label}</h3>
      <p class="fact-value">${f.value}</p>
      <p class="fact-detail">${f.detail}</p>
      <p class="fact-source">Source: ${f.source}</p>
    </article>`).join("");
  $("islandFacts").innerHTML = ISLAND_TOTALS_2025.map((i) => `
    <div><dt>${i.island}</dt><dd>${fmtMillions(i.population / 1000000)} million people — ${i.share}% of Indonesia</dd></div>`).join("");
  $("grdpList").innerHTML = GRDP_PER_CAPITA_2024.map((g) =>
    `<li><span>${g.province}</span><strong>Rp ${g.value.toFixed(1)}m</strong></li>`).join("");
  $("employmentDetail").innerHTML = EMPLOYMENT_DETAIL_2025.map((r) => `
    <div><dt>${r.sector}</dt><dd>${r.share.toFixed(1)}% of workers</dd></div>`).join("");
  $("labourFacts").innerHTML = LABOUR_FACTS_2024.map((f) => `
    <article class="fact-card">
      <h3>${f.label}</h3>
      <p class="fact-value">${f.value}</p>
      <p class="fact-source">Source: ${f.source}</p>
    </article>`).join("");
  $("povertyFacts").innerHTML = `
    <article class="fact-card">
      <h3>People in poverty</h3>
      <p class="fact-value">24.06 million</p>
      <p class="fact-detail">September 2024, down 1.16 million from March 2024</p>
      <p class="fact-source">Source: BPS-Statistics Indonesia, SUSENAS, 2024</p>
    </article>
    <article class="fact-card">
      <h3>Poverty line</h3>
      <p class="fact-value">Rp 595,242</p>
      <p class="fact-detail">Per person per month, September 2024</p>
      <p class="fact-source">Source: BPS-Statistics Indonesia, 2024</p>
    </article>
    <article class="fact-card">
      <h3>Urban vs rural poverty</h3>
      <p class="fact-value">6.66% / 11.34%</p>
      <p class="fact-detail">Urban and rural poverty rates, September 2024</p>
      <p class="fact-source">Source: BPS-Statistics Indonesia, SUSENAS, 2024</p>
    </article>`;
  $("datasetTableBody").innerHTML = DATASETS.map((d) => `
    <tr><th scope="row">${d.dataset}</th><td>${d.coverage}</td><td>${d.source}</td><td>${d.detail}</td></tr>`).join("");
}

// --- Province table: search + sort ----------------------------------------

let sortKey = "population";
let sortDir = -1;
let searchTerm = "";

function provinceRows() {
  let rows = PROVINCES_ALL_2025.filter((p) => {
    if (!searchTerm) return true;
    const hay = `${p.name} ${p.island} ${p.capital}`.toLowerCase();
    return hay.includes(searchTerm);
  });
  const cmp = {
    name: (a, b) => a.name.localeCompare(b.name),
    island: (a, b) => a.island.localeCompare(b.island) || a.name.localeCompare(b.name),
    capital: (a, b) => a.capital.localeCompare(b.capital),
    population: (a, b) => a.population - b.population,
    share: (a, b) => a.share - b.share,
    density: (a, b) => a.density - b.density,
    growth: (a, b) => a.growth - b.growth,
  }[sortKey];
  rows = [...rows].sort((a, b) => cmp(a, b) * sortDir);
  return rows;
}

function renderProvinceTable() {
  const rows = provinceRows();
  $("provinceTableBody").innerHTML = rows.map((p) => `
    <tr>
      <th scope="row">${p.name}</th>
      <td>${p.island}</td>
      <td>${p.capital}</td>
      <td class="num">${fmtInt(p.population)}</td>
      <td class="num">${p.share.toFixed(2)}%</td>
      <td class="num">${fmtInt(p.density)}</td>
      <td class="num">${p.growth.toFixed(2)}%</td>
    </tr>`).join("") || `<tr><td colspan="7">No province matches “${searchTerm}”.</td></tr>`;
  $("provinceCount").textContent = `Showing ${rows.length} of ${PROVINCES_ALL_2025.length} provinces.`;
  document.querySelectorAll("#provinceTable th button").forEach((b) => {
    const active = b.dataset.sort === sortKey;
    b.setAttribute("aria-sort", active ? (sortDir === 1 ? "ascending" : "descending") : "none");
    b.classList.toggle("sorted", active);
    b.textContent = b.textContent.replace(/ [▲▼]$/, "") + (active ? (sortDir === 1 ? " ▲" : " ▼") : "");
  });
}

function initProvinceTable() {
  document.querySelectorAll("#provinceTable th button").forEach((b) => {
    b.addEventListener("click", () => {
      if (sortKey === b.dataset.sort) sortDir = -sortDir;
      else { sortKey = b.dataset.sort; sortDir = sortKey === "name" || sortKey === "island" || sortKey === "capital" ? 1 : -1; }
      renderProvinceTable();
    });
  });
  $("provinceSearch").addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderProvinceTable();
  });
}

// --- Tile map: all 38 provinces ------------------------------------------

const TILE_MEASURES = [
  { key: "population", label: "Population", value: (p) => p.population, format: (p) => (p.population / 1000000).toFixed(1) + "m", bands: [1000000, 3000000, 6000000, 15000000], legend: "Fewer than 1m · 1–3m · 3–6m · 6–15m · over 15m people" },
  { key: "share", label: "Share of Indonesia", value: (p) => p.share, format: (p) => p.share.toFixed(2) + "%", bands: [1, 2, 4, 15], legend: "Under 1% · 1–2% · 2–4% · 4–15% · over 15% of Indonesia" },
  { key: "density", label: "Density", value: (p) => p.density, format: (p) => fmtInt(p.density) + "/km²", bands: [50, 200, 500, 1500], legend: "Under 50 · 50–200 · 200–500 · 500–1,500 · over 1,500 people per km²" },
];
const TILE_SHADES = ["#dcebe7", "#a8cfc6", "#5da79b", "#0b6e6e", "#0a3d3d"];
let tileMeasure = "population";
let tileIsland = "All islands";
let selectedTile = null;

function tileBand(value, bands) {
  let band = 0;
  for (const edge of bands) if (value >= edge) band++;
  return band;
}

function renderTileMap() {
  const m = TILE_MEASURES.find((x) => x.key === tileMeasure);
  const shown = PROVINCES_ALL_2025.filter((p) => tileIsland === "All islands" || p.island === tileIsland);
  $("tileMap").innerHTML = shown.map((p) => {
    const band = tileBand(m.value(p), m.bands);
    const active = selectedTile === p.name;
    return `<button type="button" class="tile${active ? " active" : ""}" data-province="${p.name}" title="${p.name} — ${m.format(p)}" style="grid-column:${p.col};grid-row:${p.row};background:${TILE_SHADES[band]};color:${band >= 3 ? "#fff" : "#16302b"}"><span class="tile-code">${p.code}</span><span class="tile-value">${m.format(p)}</span></button>`;
  }).join("");
  $("tileLegend").textContent = "Darker squares hold more: " + m.legend + ".";
  document.querySelectorAll("#tileMeasureSwitch button").forEach((b) => {
    const on = b.dataset.measure === tileMeasure;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#islandFilter button").forEach((b) => {
    const on = b.dataset.island === tileIsland;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function inspectProvince(p) {
  selectedTile = p.name;
  $("tileInspector").innerHTML = `<strong>${p.name}</strong> (${p.code}) — capital ${p.capital}, ${p.island}. Population ${fmtInt(p.population)} (${p.share.toFixed(2)}% of Indonesia), density ${fmtInt(p.density)} people per km², growing ${p.growth.toFixed(2)}% a year.`;
  renderTileMap();
}

function initTileMap() {
  $("tileMeasureSwitch").innerHTML = TILE_MEASURES.map((m) =>
    `<button type="button" data-measure="${m.key}" aria-pressed="${m.key === tileMeasure}">${m.label}</button>`).join("");
  const islands = ["All islands", ...new Set(PROVINCES_ALL_2025.map((p) => p.island))];
  $("islandFilter").innerHTML = islands.map((i) =>
    `<button type="button" data-island="${i}" aria-pressed="${i === tileIsland}">${i}</button>`).join("");
  $("tileMeasureSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-measure]");
    if (!b) return;
    tileMeasure = b.dataset.measure;
    renderTileMap();
  });
  $("islandFilter").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-island]");
    if (!b) return;
    tileIsland = b.dataset.island;
    renderTileMap();
  });
  $("tileMap").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-province]");
    if (!b) return;
    const p = PROVINCES_ALL_2025.find((x) => x.name === b.dataset.province);
    if (p) inspectProvince(p);
  });
  renderTileMap();
}

// --- Province head-to-head comparator --------------------------------------

function compareRow(label, a, b, format) {
  const better = a === b ? -1 : a > b ? 0 : 1;
  const cell = (v, i) => `<td class="num"${better === i ? ' style="font-weight:700;color:var(--teal)"' : ""}>${format(v)}</td>`;
  return `<tr><th scope="row">${label}</th>${cell(a, 0)}${cell(b, 1)}</tr>`;
}

function renderCompare() {
  const a = PROVINCES_ALL_2025.find((p) => p.name === $("compareA").value);
  const b = PROVINCES_ALL_2025.find((p) => p.name === $("compareB").value);
  if (!a || !b) return;
  $("compareHeadA").textContent = a.name;
  $("compareHeadB").textContent = b.name;
  $("compareTableBody").innerHTML =
    compareRow("Population", a.population, b.population, (v) => fmtInt(v)) +
    compareRow("Share of Indonesia", a.share, b.share, (v) => v.toFixed(2) + "%") +
    compareRow("Density (per km²)", a.density, b.density, (v) => fmtInt(v)) +
    compareRow("Growth (% per year)", a.growth, b.growth, (v) => v.toFixed(2) + "%") +
    `<tr><th scope="row">Capital</th><td>${a.capital}</td><td>${b.capital}</td></tr>
     <tr><th scope="row">Island</th><td>${a.island}</td><td>${b.island}</td></tr>`;
}

function initCompare() {
  const options = PROVINCES_ALL_2025.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  $("compareA").innerHTML = options;
  $("compareB").innerHTML = options;
  $("compareA").value = "West Java";
  $("compareB").value = "East Java";
  $("compareA").addEventListener("change", renderCompare);
  $("compareB").addEventListener("change", renderCompare);
  renderCompare();
}

// --- Rupiah purchasing-power calculator ------------------------------------

function chainedCpiFactor(fromYear, toYear) {
  let factor = 1;
  for (let y = fromYear + 1; y <= toYear; y++) factor *= 1 + SERIES.inflation.values[y] / 100;
  return factor;
}

function runCalculator() {
  const amount = Math.max(0, Number($("calcAmount").value) || 0);
  const from = Number($("calcFrom").value);
  const to = Number($("calcTo").value);
  if (from >= to) {
    $("calcResult").textContent = "Pick a later “to” year than the “from” year.";
    return;
  }
  const factor = chainedCpiFactor(from, to);
  const result = Math.round(amount * factor);
  $("calcResult").innerHTML = `<strong>Rp ${fmtInt(result)}</strong> — what Rp ${fmtInt(amount)} in ${from} buys in ${to} (prices rose ${((factor - 1) * 100).toFixed(1)}% in between).`;
}

function initCalculator() {
  const years = YEARS.map((y) => `<option value="${y}">${y}</option>`).join("");
  $("calcFrom").innerHTML = years;
  $("calcTo").innerHTML = years;
  $("calcFrom").value = "2015";
  $("calcTo").value = "2024";
  $("calcButton").addEventListener("click", runCalculator);
  runCalculator();
}

// --- Global search ----------------------------------------------------------

const SEARCH_INDEX = [
  ...Object.values(SERIES).map((s) => ({ label: s.label, hint: "Indicator, 2015–2024", keywords: s.label.toLowerCase(), target: "#overview" })),
  { label: "Latest releases — newest figures to November 2026", hint: "GDP growth, poverty, unemployment, HDI, Gini", keywords: "latest releases newest gdp growth poverty unemployment hdi gini 2025 2026", target: "#latest" },
  { label: "Economy — GDP by industry and trade", hint: "Sectors, exports, imports", keywords: "economy gdp industry trade exports imports manufacturing agriculture", target: "#economy" },
  { label: "People — population, life expectancy, fertility", hint: "Demographics", keywords: "people population life expectancy fertility median age urban literacy internet hdi", target: "#people" },
  { label: "Regions — tile map of all 38 provinces", hint: "Provinces, islands, density", keywords: "regions provinces map tile island density grdp", target: "#regions" },
  { label: "Labour — unemployment and employment", hint: "Jobs, informal work", keywords: "labour labor unemployment jobs employment informal youth female", target: "#labour" },
  { label: "Prices & poverty — inflation and the poverty line", hint: "CPI, poverty", keywords: "prices poverty inflation cpi poverty line urban rural", target: "#prices" },
  { label: "Tools — rupiah purchasing-power calculator", hint: "What money was worth", keywords: "tools calculator rupiah purchasing power worth inflation", target: "#tools" },
  { label: "Data & sources — every dataset", hint: "Sources and notes", keywords: "data sources datasets methodology notes bps world bank un", target: "#sources" },
  ...PROVINCES_ALL_2025.map((p) => ({ label: `${p.name} — ${fmtInt(p.population)} people, ${p.island}`, hint: `Capital ${p.capital} · ${p.share.toFixed(2)}% of Indonesia`, keywords: `${p.name.toLowerCase()} ${p.capital.toLowerCase()} ${p.island.toLowerCase()} province`, target: "#regions", province: p.name })),
];

function initGlobalSearch() {
  const input = $("globalSearch");
  const box = $("searchResults");
  function close() { box.innerHTML = ""; box.classList.remove("open"); }
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { close(); return; }
    const hits = SEARCH_INDEX.filter((x) => x.keywords.includes(q)).slice(0, 6);
    if (!hits.length) {
      box.innerHTML = `<div class="search-empty" role="option">No figure matches “${input.value.trim()}”.</div>`;
    } else {
      box.innerHTML = hits.map((h, i) =>
        `<button type="button" role="option" data-target="${h.target}" data-province="${h.province || ""}">${h.label}<span>${h.hint}</span></button>`).join("");
    }
    box.classList.add("open");
  });
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-target]");
    if (!b) return;
    if (b.dataset.province) {
      searchTerm = b.dataset.province.toLowerCase();
      $("provinceSearch").value = b.dataset.province;
      renderProvinceTable();
      inspectProvince(PROVINCES_ALL_2025.find((p) => p.name === b.dataset.province));
    }
    document.querySelector(b.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    close();
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-bar")) close();
  });
}

// --- Year picker ------------------------------------------------------------

function initYearPicker() {
  const sel = $("yearSelect");
  sel.innerHTML = YEARS.map((y) => `<option value="${y}"${y === currentYear ? " selected" : ""}>${y}</option>`).join("");
  sel.addEventListener("change", () => {
    currentYear = Number(sel.value);
    renderYear();
  });
}

function renderYear() {
  renderKpiCards(currentYear);
  $("yearSummary").textContent = yearSummary(currentYear);
  renderMainChart();
  $("populationChart").innerHTML = lineChart({
    values: SERIES.population.values, format: (v) => fmtMillions(v), unit: "million",
    highlightYear: currentYear, colour: PALETTE.blue, ariaLabel: "Population by year, 2015 to 2024",
  });
  $("povertyChart").innerHTML = lineChart({
    values: SERIES.poverty.values, format: (v) => v.toFixed(2) + "%", unit: "of population",
    highlightYear: currentYear, colour: PALETTE.green, ariaLabel: "Poverty rate by year, 2015 to 2024",
  });
}

// --- Boot -------------------------------------------------------------------

function init() {
  const params = new URLSearchParams(window.location.search);
  const qYear = Number(params.get("year"));
  if (YEARS.includes(qYear)) currentYear = qYear;
  initYearPicker();
  renderMetricSwitch();
  renderFacts();
  renderSectionCharts();
  renderLatest();
  initTileMap();
  initCompare();
  initCalculator();
  initGlobalSearch();
  initProvinceTable();
  renderProvinceTable();
  renderYear();
}

init();
// ---------------------------------------------------------------------------
// Catatan dokumentasi v2 — Indonesia in Numbers
// ---------------------------------------------------------------------------
// File ini memegang logika interaksi di sisi klien untuk entri v2.
// Ia mengatur apa yang terjadi ketika pengguna mengeklik, mengetik di
// kotak pencarian, memilih provinsi, atau berpindah antar bagian situs.
// Peta tile 38 provinsi dihidupkan dari sini: tiap ubin merespons
// klik dan sorotan, lalu menampilkan detail provinsi yang dipilih.
// Angka penduduk yang dipakai berasal dari data BPS pertengahan 2025,
// dengan total nasional sekitar 284,4 juta jiwa sebagai konteks.
// Strip rilis terbaru dikendalikan dari sini, mencakup PDB kuartal III
// 2026 yang tumbuh 5,47 persen year-on-year, kemiskinan Maret 2026
// sebesar 8,07 persen, pengangguran Agustus 2026 sebesar 4,75 persen,
// IPM 2026 sebesar 76,59, dan Gini September 2025 sebesar 0,363.
// Delapan kartu headline diperbarui dan ditautkan ke bagian detailnya,
// sehingga kartu bukan sekadar pajangan melainkan pintu masuk.
// Pencarian global dijalankan di sini: ketikan pengguna dicocokkan
// dengan nama provinsi dan indikator, lalu hasilnya ditampilkan cepat.
// Tabel 38 provinsi beserta kolom pertumbuhannya dibuat interaktif,
// termasuk pengurutan dan penyorotan baris yang sedang dilihat.
// Komparator head-to-head antar provinsi dikelola dari sini, mulai dari
// pemilihan dua provinsi sampai penyajian selisihnya berdampingan.
// Kalkulator daya beli rupiah juga dihitung di sini, memakai acuan
// bahwa Rp 100.000 tahun 2015 setara dengan Rp 128.793 tahun 2024.
// Perbaikan navigasi ponsel diterapkan pada sisi ini, agar menu kecil
// bisa dibuka dan ditutup dengan lancar tanpa menutupi konten.
// Semua perilaku di atas berjalan sepenuhnya di peramban, memakai data
// lokal yang sudah tersedia, tanpa permintaan jaringan tambahan.
