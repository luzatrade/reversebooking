/**
 * Importa URL Booking da JSON Gemini → booking-hotel-url-by-slug + dataset mint.
 * Righe con booking_com_url null vengono ignorate (CTA resta generico).
 *
 *   node scripts/import-gemini-booking-responses.mjs --file data/booking-first/gemini-block-01-responses.json
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const MAP_PATH = resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts");

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
if (!dataFile) {
  console.error("Serve --file");
  process.exit(1);
}

function parseExistingMap(source) {
  const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const cleanStart = source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS");
  const mapBlock = source.slice(mapStart, cleanStart);
  const entries = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
  let m;
  while ((m = re.exec(mapBlock))) entries.set(m[1], m[2]);
  const mapEnd = source.indexOf("\n};", mapStart);
  return { source, mapStart, mapEnd, entries };
}

function main() {
  const dryRun = process.argv.includes("--dry-run");
  const rows = JSON.parse(readFileSync(resolve(ROOT, dataFile), "utf8"));
  if (!Array.isArray(rows)) throw new Error("JSON deve essere un array");

  const source = readFileSync(MAP_PATH, "utf8");
  const parsed = parseExistingMap(source);
  const added = [];
  const skippedNull = [];
  const skippedExists = [];
  const skippedInvalid = [];
  const skippedMismatch = [];

  for (const row of rows) {
    const slug = String(row.slug ?? "").trim();
    if (!slug) continue;
    const raw = row.booking_com_url;
    if (!raw || raw === "null") {
      skippedNull.push(slug);
      continue;
    }
    const booking = canonicalBookingHotelUrl(raw)?.split("?")[0].split("#")[0];
    if (!booking || !booking.includes("booking.com/hotel/")) {
      skippedInvalid.push({ slug, raw });
      continue;
    }
    if (parsed.entries.has(slug)) {
      const existing = parsed.entries.get(slug);
      if (existing === booking) {
        skippedExists.push({ slug, reason: "same" });
      } else {
        skippedMismatch.push({ slug, existing, booking });
      }
      continue;
    }
    parsed.entries.set(slug, booking);
    added.push({ slug, booking, name: row.name, city: row.city });
  }

  const summary = {
    file: dataFile,
    total: rows.length,
    added: added.length,
    skippedNull: skippedNull.length,
    skippedExists: skippedExists.length,
    skippedMismatch: skippedMismatch.length,
    skippedInvalid: skippedInvalid.length,
    totalAfter: parsed.entries.size,
  };
  console.log(JSON.stringify(summary, null, 2));
  if (skippedMismatch.length) console.log("mismatch", skippedMismatch);

  const mintHotels = added.map((r) => ({
    slug: r.slug,
    name: r.name,
    city: r.city,
    booking_com_url: r.booking,
    imported: true,
    source: "gemini_manual_batch",
  }));

  const outLabel = dataFile.replace(/^.*\//, "").replace(/\.json$/, "");
  const mintPath = resolve(ROOT, `data/booking-first/mint-${outLabel}.json`);
  writeFileSync(mintPath, `${JSON.stringify({ label: outLabel, hotels: mintHotels }, null, 2)}\n`);

  if (dryRun || !added.length) return;

  const insert = added
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((r) => `  "${r.slug}":\n    "${r.booking}",`)
    .join("\n");
  const next = `${source.slice(0, parsed.mapEnd)}\n${insert}${source.slice(parsed.mapEnd)}`;
  writeFileSync(MAP_PATH, next);
  console.log(`Aggiornato ${MAP_PATH} (+${added.length}), mint dataset: ${mintPath}`);
}

main();