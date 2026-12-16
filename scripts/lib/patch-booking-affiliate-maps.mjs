/**
 * Aggiorna voci esistenti in booking-hotel-url-by-slug.ts e mint CJ.
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const BOOKING_MAP_PATH = resolve(__dirname, "../../lib/affiliate/booking-hotel-url-by-slug.ts");
export const MINT_MAP_PATH = resolve(__dirname, "../../lib/affiliate/cj-minted-deep-link-by-slug.ts");

export function loadBookingUrlMap() {
  const src = readFileSync(BOOKING_MAP_PATH, "utf8");
  const start = src.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const end = src.indexOf("\n};", start);
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)"/g;
  let m;
  while ((m = re.exec(src.slice(start, end)))) map.set(m[1], m[2]);
  return { src, start, end, map };
}

export function loadMintedMap() {
  const src = readFileSync(MINT_MAP_PATH, "utf8");
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return { src, map };
}

/** Sostituisce URL Booking per slug già presenti; aggiunge slug mancanti prima di `};`. */
export function upsertBookingUrlEntries(entries) {
  let source = readFileSync(BOOKING_MAP_PATH, "utf8");
  const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const mapEnd = source.indexOf("\n};", mapStart);
  if (mapStart < 0 || mapEnd < 0) throw new Error("BOOKING_HOTEL_URL_BY_SLUG non trovato");

  const block = source.slice(mapStart, mapEnd);
  const toAdd = [];

  for (const row of entries) {
    const canonical = canonicalBookingHotelUrl(row.booking_com_url);
    if (!canonical || !row.slug) continue;
    const escSlug = row.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const entryRe = new RegExp(
      `("${escSlug}":\\s*\\n\\s*")https://www\\.booking\\.com/hotel/[^"]+(")`,
    );
    if (entryRe.test(block)) {
      source = source.replace(entryRe, `$1${canonical}$2`);
    } else {
      toAdd.push(`  "${row.slug}":\n    "${canonical}",`);
    }
  }

  if (toAdd.length) {
    const nextEnd = source.indexOf("\n};", source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG"));
    source = `${source.slice(0, nextEnd)}\n${toAdd.join("\n")}${source.slice(nextEnd)}`;
  }
  writeFileSync(BOOKING_MAP_PATH, source);
}

export function writeMintedMap(mintedMap) {
  const lines = [...mintedMap.entries()].map(
    ([slug, href]) => `  ${JSON.stringify(slug)}:\n    ${JSON.stringify(href)},`,
  );
  const ts = `/**
 * Deep link CJ mintati uno per slug.
 * Ogni voce è il clickUrl restituito da CJ Link Search API
 * (advertiser Booking.com Italy, link 15734767, allow-deep-linking)
 * con url= della property e sid=bookinghotelsdrop.
 * Il CTA legge questa mappa e usa l'href così com'è.
 */
export const CJ_MINTED_DEEP_LINK_BY_SLUG: Readonly<Record<string, string>> = {
${lines.join("\n")}
};
`;
  writeFileSync(MINT_MAP_PATH, ts);
}