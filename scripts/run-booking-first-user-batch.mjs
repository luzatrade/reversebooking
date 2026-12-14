/**
 * Runbook Booking-First per batch link utente (ordine obbligatorio).
 *
 *   npm run booking-first:batch -- --file data/booking-first/manual-user-dec14.json
 *   npm run booking-first:batch -- --file ... --places   # foto Google Places se mancano
 */
import { spawnSync } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
const withPlaces = process.argv.includes("--places");
if (!dataFile) {
  console.error("Uso: npm run booking-first:batch -- --file data/booking-first/manual-....json [--places]");
  process.exit(1);
}

function run(nodeArgs, label) {
  console.log(`\n=== ${label} ===\n`);
  const r = spawnSync(process.execPath, nodeArgs, { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

const fileArg = ["--file", dataFile];

run(
  [resolve(__dirname, "enrich-booking-first-manual.mjs"), ...fileArg],
  "1/4 Enrich (Booking → geo, copy, foto)",
);
run(
  [resolve(__dirname, "import-urban-hotels.mjs"), ...fileArg],
  "2/4 Import Supabase + BOOKING_HOTEL_URL_BY_SLUG (no --skip-cj-deep-link)",
);
run(
  [resolve(__dirname, "mint-cj-deep-links-from-dataset.mjs"), ...fileArg],
  "3/4 Mint CJ uno-a-uno → cj-minted-deep-link-by-slug.ts",
);
run(
  [resolve(__dirname, "verify-booking-first-dataset.mjs"), ...fileArg],
  "4/4 Verifica minted + CTA",
);

if (withPlaces) {
  console.log("\n=== Opzionale: Places per slug senza foto ===\n");
  run(
    [resolve(__dirname, "booking-first-places-backfill.mjs"), ...fileArg],
    "Places backfill",
  );
}

console.log("\n✓ Batch completato. Commit: dataset + booking-hotel-url-by-slug.ts + cj-minted-deep-link-by-slug.ts → merge.");