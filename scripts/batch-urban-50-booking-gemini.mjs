/**
 * Fallback Booking URL via Gemini quando Serper non è in env.
 * Output: aggiorna data/urban-batch-50-results.json (booking_com_url).
 */

import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { geminiGenerateContent } from "./lib/gemini-client.mjs";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const RESULTS_PATH = resolve(__dirname, "../data/urban-batch-50-results.json");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function resolveBooking(row) {
  const user = JSON.stringify({
    task: "Return the canonical Booking.com property page for this Italian hotel.",
    name: row.name,
    city: row.city,
    address: row.address,
    rules: [
      "URL must match https://www.booking.com/hotel/it/SOMETHING.html",
      "No query parameters (no aid, label, checkin).",
      "Must be the hotel property page, not search results.",
    ],
    output_json: { booking_com_url: "string or null" },
  });
  const text = await geminiGenerateContent({
    system:
      "You know Booking.com Italy hotel URLs. Respond only with JSON. If unsure, booking_com_url null.",
    user,
    temperature: 0.2,
    maxOutputTokens: 256,
    jsonMode: true,
  });
  const parsed = JSON.parse(text);
  return canonicalBookingHotelUrl(parsed.booking_com_url);
}

async function main() {
  const data = JSON.parse(readFileSync(RESULTS_PATH, "utf8"));
  let n = 0;
  for (const row of data.hotels) {
    if (!row.import_ok || !row.slug || row.booking_com_url) continue;
    try {
      const url = await resolveBooking(row);
      row.booking_com_url = url;
      row.booking_match_note = url ? "Gemini URL" : "Gemini: null";
      console.log(url ? `OK ${row.slug}` : `MISS ${row.slug}`);
      n++;
      writeFileSync(RESULTS_PATH, JSON.stringify(data, null, 2));
      await sleep(1200);
    } catch (e) {
      row.booking_error = String(e.message ?? e);
      console.warn("ERR", row.slug, row.booking_error);
      writeFileSync(RESULTS_PATH, JSON.stringify(data, null, 2));
      await sleep(2000);
    }
  }
  console.log(`Resolved ${n} rows`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});