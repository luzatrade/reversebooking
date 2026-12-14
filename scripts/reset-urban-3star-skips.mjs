/**
 * Reset skip flags on urban-3star datasets for another enrich pass.
 *   node scripts/reset-urban-3star-skips.mjs --reason no_booking,geo_mancante
 */
import { readFileSync, writeFileSync, readdirSync } from "fs";
import { resolve, dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dir = resolve(__dirname, "../data/urban-3star-30");
const reasons = new Set(
  (process.argv.find((a) => a.startsWith("--reason="))?.split("=")[1] ??
    process.argv[process.argv.indexOf("--reason") + 1] ??
    "no_booking,geo_mancante,no_booking"
  ).split(",").map((s) => s.trim()),
);

for (const f of readdirSync(dir).filter((x) => x.endsWith("-dataset.json"))) {
  const p = join(dir, f);
  const data = JSON.parse(readFileSync(p, "utf8"));
  let n = 0;
  for (const h of data.hotels ?? []) {
    if (h.imported) continue;
    if (h.skipped && reasons.has(h.skipped)) {
      delete h.skipped;
      if (reasons.has("no_booking")) delete h.booking_com_url;
      n++;
    }
  }
  if (n) {
    writeFileSync(p, `${JSON.stringify(data, null, 2)}\n`);
    console.log(f, "reset", n);
  }
}