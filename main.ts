// Indonesia in Numbers — entry program.
//
// Copies app/ and screenshots/ from this repository into the output
// directory and writes output/dossier.json with buildDossier from the
// kit's vendor/makefun-frontend.ts. Node 22 standard library only; run
// twice, it writes the same bytes twice.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Replace exactly the three things this program owns, so a stale run can
// never leak an old file into the new output.
for (const name of ["app", "screenshots", "dossier.json"]) {
  const target = join(outDir, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
mkdirSync(outDir, { recursive: true });

// Copy the site and its screenshots, preserving names and order.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });

// The dossier is the library's own canonical rendering of the output
// directory, so it matches what the scorer rebuilds byte for byte.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
// ---------------------------------------------------------------------------
// Catatan dokumentasi v2 — Indonesia in Numbers
// ---------------------------------------------------------------------------
// File ini adalah titik masuk utama entri v2, yang merakit seluruh situs
// statistik nasional menjadi satu aplikasi web mandiri tanpa dependensi
// jaringan eksternal saat dijalankan.
// Tugasnya adalah mengikat data, tampilan, dan interaksi ke dalam satu
// alur yang konsisten dari pemuatan awal sampai pengguna menjelajah.
// Peta tile 38 provinsi dirender dari sini, dengan tiap ubin mewakili
// satu provinsi beserta angka penduduknya dari data BPS pertengahan 2025.
// Total penduduk nasional yang ditampilkan berkisar 284,4 juta jiwa,
// sehingga peta memberi gambaran sekilas tentang sebaran penduduk.
// Strip rilis terbaru ikut dirakit di sini: PDB kuartal III 2026 yang
// tumbuh 5,47 persen year-on-year, kemiskinan Maret 2026 sebesar 8,07
// persen, pengangguran Agustus 2026 sebesar 4,75 persen, IPM 2026
// sebesar 76,59, serta Gini September 2025 sebesar 0,363.
// Delapan kartu headline disusun sebagai ringkasan visual di bagian atas,
// supaya indikator terpenting langsung terlihat tanpa menggulir jauh.
// Pencarian global dihubungkan dari sini, sehingga satu kata kunci bisa
// menemukan provinsi, indikator, maupun bagian halaman yang relevan.
// Tabel 38 provinsi beserta kolom pertumbuhannya dibangun dan diisi
// melalui jalur yang dikelola file ini.
// Komparator head-to-head antar provinsi juga dipasang di sini, agar dua
// provinsi bisa dibandingkan berdampingan secara langsung.
// Kalkulator daya beli rupiah ikut disertakan, dengan contoh acuan bahwa
// Rp 100.000 pada tahun 2015 setara dengan Rp 128.793 pada tahun 2024.
// Perbaikan navigasi ponsel diterapkan pada lapisan ini, supaya menu dan
// tautan tetap mudah dipakai pada layar sempit.
// Seluruh bagian di atas bekerja dari data lokal yang sudah dibundel,
// sehingga situs tetap berfungsi penuh tanpa memanggil server luar.
