/**
 * Checklist post-batch: slug in mappa Booking, minted CJ, deep link property in href minted.
 *   node scripts/verify-booking-first-dataset.mjs --file data/booking-first/manual-....json
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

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
if (!dataFile) {
  console.error("Serve --file");
  process.exit(1);
}

function loadMap(tsPath, exportName) {
  const src = readFileSync(tsPath, "utf8");
  const anchor = `export const ${exportName}`;
  const start = src.indexOf(anchor);
  const close = src.indexOf("\n};", start);
  const slice = close === -1 ? src.slice(start) : src.slice(start, close + 3);
  const map = new Map();
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(slice))) map.set(m[1], m[2]);
  return map;
}

const bookingMap = loadMap(
  resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"),
  "BOOKING_HOTEL_URL_BY_SLUG",
);
const minted = loadMap(resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts"), "CJ_MINTED_DEEP_LINK_BY_SLUG");

const j = JSON.parse(readFileSync(resolve(ROOT, dataFile), "utf8"));
const failures = [];

for (const h of j.hotels ?? []) {
  if (!h.imported || !h.slug) continue;
  const booking = canonicalBookingHotelUrl(h.booking_com_url)?.split("?")[0].split("#")[0];
  const slug = h.slug;

  if (bookingMap.get(slug) !== booking) {
    failures.push({ slug, check: "booking_map", detail: bookingMap.get(slug) ?? "missing" });
  }
  const mint = minted.get(slug);
  if (!mint) {
    failures.push({ slug, check: "minted", detail: "missing" });
    continue;
  }
  if (!mint.includes("click-101940249-15734767") && !/click-\d+-15734767/.test(mint)) {
    failures.push({ slug, check: "minted_click", detail: mint.slice(0, 80) });
  }
  const encoded = encodeURIComponent(booking ?? "");
  if (booking && !mint.includes(encoded) && !mint.includes(booking)) {
    failures.push({ slug, check: "minted_url_param", detail: booking });
  }
  const expectedSid = (h.cj_sid?.trim() || slug).toLowerCase().replace(/[^a-z0-9_-]/g, "-");
  if (!mint.includes(`sid=${expectedSid}`) && !mint.includes(`sid=${encodeURIComponent(expectedSid)}`)) {
    failures.push({ slug, check: "minted_sid", detail: `expected sid=${expectedSid}` });
  }
}

if (failures.length) {
  console.error("VERIFICA FALLITA:", failures.length);
  for (const f of failures) console.error(JSON.stringify(f));
  process.exit(1);
}

const ok = (j.hotels ?? []).filter((h) => h.imported && h.slug).length;
console.log(`OK: ${ok} hotel con mappa Booking + deep link CJ mintato (file dataset + TS)`);