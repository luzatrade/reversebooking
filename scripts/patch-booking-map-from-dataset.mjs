/**
 * Aggiorna BOOKING_HOTEL_URL_BY_SLUG da hotel già importati in un dataset JSON.
 *   node scripts/patch-booking-map-from-dataset.mjs --file data/booking-first/manual-user-list-30-ski-travel.json
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const MAP_PATH = resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts");

function argValue(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return null;
}

const file = argValue("--file");
if (!file) {
  console.error("Serve --file dataset.json");
  process.exit(1);
}

const raw = JSON.parse(readFileSync(resolve(process.cwd(), file), "utf8"));
const entries = (raw.hotels ?? [])
  .filter((h) => h.imported && h.slug && h.booking_com_url)
  .map((h) => ({ slug: h.slug, booking_com_url: h.booking_com_url }));

let source = readFileSync(MAP_PATH, "utf8");
const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
const mapEnd = source.indexOf("\n};", mapStart);
const setStart = source.indexOf("new Set([", source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS"));
const setEnd = source.indexOf("]);", setStart);

const existing = new Set();
const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
let m;
while ((m = re.exec(source.slice(mapStart, mapEnd)))) existing.add(m[1]);
const existingClean = new Set([...source.slice(setStart, setEnd).matchAll(/"([^"]+)"/g)].map((x) => x[1]));

const mapLines = [];
const cleanLines = [];
for (const row of entries) {
  const canonical = canonicalBookingHotelUrl(row.booking_com_url);
  if (!canonical) continue;
  if (!existing.has(row.slug)) {
    existing.add(row.slug);
    mapLines.push(`  "${row.slug}":\n    "${canonical}",`);
  }
  if (!existingClean.has(row.slug)) {
    existingClean.add(row.slug);
    cleanLines.push(`  "${row.slug}",`);
  }
}

if (mapLines.length) {
  source = `${source.slice(0, mapEnd)}\n${mapLines.join("\n")}${source.slice(mapEnd)}`;
}
if (cleanLines.length) {
  const nextSetEnd = source.indexOf(
    "]);",
    source.indexOf("new Set([", source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS")),
  );
  source = `${source.slice(0, nextSetEnd)}${cleanLines.join("\n")}\n${source.slice(nextSetEnd)}`;
}
writeFileSync(MAP_PATH, source);
console.log(`Mappa +${mapLines.length} url, +${cleanLines.length} clean slugs`);