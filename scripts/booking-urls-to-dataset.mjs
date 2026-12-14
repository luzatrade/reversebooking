/**
 * Converte una lista di URL Booking in dataset Booking-First (pronto per enrich).
 *
 *   printf '%s\n' 'https://www.booking.com/hotel/it/foo.it.html' | \\
 *     node scripts/booking-urls-to-dataset.mjs --label user-dec14 --out data/booking-first/manual-user-dec14.json
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const outPath = argValue("--out");
const label = argValue("--label") ?? `user-batch-${new Date().toISOString().slice(0, 10)}`;
const urlsFile = argValue("--urls");

if (!outPath) {
  console.error("Uso: ... --out data/booking-first/manual-....json [--label nome] [--urls file.txt]");
  process.exit(1);
}

let lines = [];
if (urlsFile) {
  lines = readFileSync(resolve(process.cwd(), urlsFile), "utf8").split(/\r?\n/);
} else {
  lines = readFileSync(0, "utf8").split(/\r?\n/);
}

const hotels = [];
const seen = new Set();
for (const line of lines) {
  const raw = line.trim();
  if (!raw || raw.startsWith("#")) continue;
  const booking = canonicalBookingHotelUrl(raw);
  if (!booking || seen.has(booking)) continue;
  seen.add(booking);
  hotels.push({
    booking_com_url: booking,
    photo_urls: [],
  });
}

const doc = {
  label,
  city: "mixed",
  target: hotels.length,
  source: "user_booking_urls",
  generated_at: new Date().toISOString(),
  hotels,
};

const abs = resolve(process.cwd(), outPath);
writeFileSync(abs, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`Scritti ${hotels.length} URL → ${abs}`);
console.log("Prossimo: npm run booking-first:batch -- --file", outPath);