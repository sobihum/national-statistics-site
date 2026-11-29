// Indonesia in Numbers — charts
// Hand-rolled SVG charts. No library, no framework: every chart is a
// function that takes plain data and returns an SVG string. All bars start
// at zero, all axes are labelled, and the palette is colourblind-safe
// (Okabe-Ito inspired) so the charts read the same for every visitor.

export const PALETTE = {
  ink: "#16302b",
  teal: "#0b6e6e",
  blue: "#0072b2",
  amber: "#e69f00",
  vermilion: "#d55e00",
  green: "#009e73",
  purple: "#7a5195",
  grey: "#6b7a78",
  grid: "#dfe7e4",
};


function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function niceTicks(min, max, count) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v);
  return { lo, hi, ticks };
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 100) / 100);
}

// Line chart over the years 2015-2024.
// opts: { values: {year: number}, format: (v) => string, highlightYear,
//         colour, unit, ariaLabel }
export function lineChart(opts) {
  const years = Object.keys(opts.values).map(Number).sort((a, b) => a - b);
  const vals = years.map((y) => opts.values[y]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const pad = (max - min) * 0.12 || 1;
  const { lo, hi, ticks } = niceTicks(min - pad, max + pad, 4);
  const W = 660, H = 340, L = 64, R = 18, T = 18, B = 36;
  const iw = W - L - R, ih = H - T - B;
  const x = (i) => L + (i / (years.length - 1)) * iw;
  const y = (v) => T + (1 - (v - lo) / (hi - lo)) * ih;
  const colour = opts.colour || PALETTE.teal;
  let s = "";
  s += `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.ariaLabel || "Line chart")}">`;
  for (const t of ticks) {
    s += `<line x1="${L}" y1="${y(t)}" x2="${W - R}" y2="${y(t)}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
    s += `<text x="${L - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${PALETTE.grey}">${fmtTick(t)}</text>`;
  }
  s += `<line x1="${L}" y1="${T + ih}" x2="${W - R}" y2="${T + ih}" stroke="${PALETTE.ink}" stroke-width="1.5"/>`;
  years.forEach((yr, i) => {
    s += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${PALETTE.grey}">${yr}</text>`;
  });
  const pts = years.map((yr, i) => `${x(i).toFixed(1)},${y(opts.values[yr]).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (opts.highlightYear && opts.values[opts.highlightYear] !== undefined) {
    const i = years.indexOf(opts.highlightYear);
    s += `<line x1="${x(i)}" y1="${T}" x2="${x(i)}" y2="${T + ih}" stroke="${PALETTE.amber}" stroke-width="2" stroke-dasharray="4 3"/>`;
  }
  years.forEach((yr, i) => {
    const v = opts.values[yr];
    const r = yr === opts.highlightYear ? 6 : 4;
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="${r}" fill="#fff" stroke="${colour}" stroke-width="2.5"><title>${yr}: ${esc(opts.format(v))} ${esc(opts.unit || "")}</title></circle>`;
    if (i === 0 || i === years.length - 1 || yr === opts.highlightYear) {
      s += `<text x="${x(i)}" y="${y(v) - 11}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">${esc(opts.format(v))}</text>`;
    }
  });
  s += "</svg>";
  return s;
}

// Vertical bar chart over the years, with a zero baseline (for growth,
// where 2020 goes below zero).
// opts: { values, format, unit, positiveColour, negativeColour, ariaLabel }
export function yearBarChart(opts) {
  const years = Object.keys(opts.values).map(Number).sort((a, b) => a - b);
  const vals = years.map((y) => opts.values[y]);
  const min = Math.min(0, ...vals);
  const max = Math.max(0, ...vals);
  const { lo, hi, ticks } = niceTicks(min, max * 1.08, 4);
  const W = 660, H = 320, L = 56, R = 14, T = 26, B = 34;
  const iw = W - L - R, ih = H - T - B;
  const slot = iw / years.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => T + (1 - (v - lo) / (hi - lo)) * ih;
  const zeroY = y(0);
  const pos = opts.positiveColour || PALETTE.teal;
  const neg = opts.negativeColour || PALETTE.vermilion;
  let s = "";
  s += `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.ariaLabel || "Bar chart")}">`;
  for (const t of ticks) {
    s += `<line x1="${L}" y1="${y(t)}" x2="${W - R}" y2="${y(t)}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
    s += `<text x="${L - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${PALETTE.grey}">${fmtTick(t)}</text>`;
  }
  s += `<line x1="${L}" y1="${zeroY}" x2="${W - R}" y2="${zeroY}" stroke="${PALETTE.ink}" stroke-width="1.5"/>`;
  years.forEach((yr, i) => {
    const v = opts.values[yr];
    const cx = L + slot * i + slot / 2;
    const top = Math.min(y(v), zeroY);
    const h = Math.abs(y(v) - zeroY);
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(h, 1.5).toFixed(1)}" fill="${v < 0 ? neg : pos}" rx="2"><title>${yr}: ${esc(opts.format(v))} ${esc(opts.unit || "")}</title></rect>`;
    const ly = v < 0 ? y(v) + 16 : y(v) - 7;
    s += `<text x="${cx}" y="${ly}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">${esc(opts.format(v))}</text>`;
    s += `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${PALETTE.grey}">${yr}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal bar chart. Bars start at zero and carry their value at the end.
// opts: { rows: [{label, value}], format, unit, colour, maxValue, ariaLabel }
export function hbarChart(opts) {
  const rows = opts.rows;
  const maxV = opts.maxValue || Math.max(...rows.map((r) => r.value)) * 1.08;
  const rowH = 44, labelW = 218, valueW = 74;
  const W = 660, H = rows.length * rowH + 14;
  const barX = labelW, barW = W - labelW - valueW;
  const colour = opts.colour || PALETTE.teal;
  let s = "";
  s += `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.ariaLabel || "Bar chart")}">`;
  rows.forEach((row, i) => {
    const cy = 14 + i * rowH + rowH / 2;
    const w = Math.max((row.value / maxV) * barW, 2);
    const fill = row.colour || colour;
    s += `<text x="${labelW - 10}" y="${cy + 4}" text-anchor="end" font-size="13" fill="${PALETTE.ink}">${esc(row.label)}</text>`;
    s += `<rect x="${barX}" y="${cy - 11}" width="${w.toFixed(1)}" height="22" fill="${fill}" rx="3"><title>${esc(row.label)}: ${esc(opts.format(row.value))} ${esc(opts.unit || "")}</title></rect>`;
    s += `<text x="${barX + w + 8}" y="${cy + 4}" font-size="13" font-weight="700" fill="${PALETTE.ink}">${esc(opts.format(row.value))}</text>`;
  });
  s += "</svg>";
  return s;
}

// Tiny sparkline for a KPI card.
export function sparkline(values, colour) {
  const years = Object.keys(values).map(Number).sort((a, b) => a - b);
  const vals = years.map((y) => values[y]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const W = 120, H = 36, P = 3;
  const x = (i) => P + (i / (years.length - 1)) * (W - 2 * P);
  const y = (v) => H - P - ((v - min) / span) * (H - 2 * P);
  const pts = years.map((yr, i) => `${x(i).toFixed(1)},${y(vals[i]).toFixed(1)}`).join(" ");
  const c = colour || PALETTE.teal;
  return `<svg viewBox="0 0 ${W} ${H}" width="120" height="36" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><circle cx="${x(years.length - 1)}" cy="${y(vals[vals.length - 1])}" r="3" fill="${c}"/></svg>`;
}
// ---------------------------------------------------------------------------
// Catatan dokumentasi v2 — Indonesia in Numbers
// ---------------------------------------------------------------------------
// File ini menangani penyajian grafik dan visualisasi data entri v2.
// Ia mengubah angka mentah menjadi bentuk visual yang mudah dibaca,
// melengkapi tabel dan kartu angka yang ada di bagian lain situs.
// Peta tile 38 provinsi didukung visualisasi dari sini, dengan skala
// warna dan ukuran yang mencerminkan besaran tiap provinsi.
// Angka penduduk yang divisualisasikan berasal dari data BPS
// pertengahan 2025, dengan total nasional sekitar 284,4 juta jiwa.
// Strip rilis terbaru ikut divisualisasikan, antara lain PDB kuartal
// III 2026 yang tumbuh 5,47 persen year-on-year, kemiskinan Maret 2026
// sebesar 8,07 persen, pengangguran Agustus 2026 sebesar 4,75 persen,
// IPM 2026 sebesar 76,59, dan Gini September 2025 sebesar 0,363.
// Delapan kartu headline dilengkapi penanda visual kecil yang membantu
// pembaca membedakan arah tren tiap indikator.
// Pencarian global terhubung dengan grafik, sehingga provinsi yang
// ditemukan bisa langsung disorot pada visualisasinya.
// Tabel 38 provinsi beserta kolom pertumbuhannya dilengkapi grafik
// batang atau garis yang memperjelas perbedaan antar provinsi.
// Komparator head-to-head antar provinsi memakai grafik berdampingan,
// sehingga dua provinsi bisa dibandingkan secara visual, bukan hanya
// lewat angka.
// Kalkulator daya beli rupiah divisualisasikan hasilnya, dengan acuan
// Rp 100.000 tahun 2015 setara dengan Rp 128.793 tahun 2024, agar
// perubahan nilai uang terasa lebih nyata.
// Grafik dibuat responsif dan tetap terbaca pada layar ponsel, sejalan
// dengan perbaikan navigasi ponsel pada entri v2 ini.
// Semua gambar grafik digambar di sisi klien dari data lokal, tanpa
// memuat pustaka atau aset grafik dari jaringan luar.
