// Indonesia in Numbers — application logic
// Renders every card, chart and table from data.js, and wires up the
// controls: the year picker, the chart measure switcher, the province
// search and the sortable table. Nothing here fetches anything: the whole
// site is its own files.

import {
  YEARS, LATEST_YEAR, SERIES, HEADLINE_CARDS, SECTOR_SHARES_2024,
  EMPLOYMENT_BROAD_2024, EMPLOYMENT_DETAIL_2025, LABOUR_FACTS_2024,
  PEOPLE_FACTS, TRADE_2024, PROVINCES_2025, GRDP_PER_CAPITA_2024,
  ISLAND_TOTALS_2025, DATASETS,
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
  $("provinceChart").innerHTML = hbarChart({
    rows: PROVINCES_2025.map((p) => ({ label: p.name, value: p.population / 1000000 })),
    format: (v) => v.toFixed(1),
    unit: "million people",
    colour: PALETTE.teal,
    ariaLabel: "Ten largest provinces by population, mid-2025",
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
  let rows = PROVINCES_2025.filter((p) => {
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
      <td class="num">${p.share.toFixed(1)}%</td>
      <td class="num">${fmtInt(p.density)}</td>
    </tr>`).join("") || `<tr><td colspan="6">No province matches “${searchTerm}”.</td></tr>`;
  $("provinceCount").textContent = `Showing ${rows.length} of ${PROVINCES_2025.length} provinces.`;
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
  initProvinceTable();
  renderProvinceTable();
  renderYear();
}

init();
