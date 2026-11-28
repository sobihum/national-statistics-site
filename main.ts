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
