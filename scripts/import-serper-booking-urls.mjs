/**
 * Importa URL Booking da responses/block-*-serper.json in
 * lib/affiliate/booking-hotel-url-by-slug.ts (non sovrascrive slug già mappati).
 *
 *   node scripts/import-serper-booking-urls.mjs
 *   node scripts/import-serper-booking-urls.mjs --dry-run
 */

import { readdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const BLOCKS_DIR = resolve(ROOT, "data/booking-affiliate-links/blocks");
const RESPONSES_DIR = resolve(ROOT, "data/booking-affiliate-links/responses");
const MAP_PATH = resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts");

const GENERIC_NAME_TOKENS = new Set([
  "hotel",
  "terme",
  "spa",
  "resort",
  "agriturismo",
  "locanda",
  "albergo",
  "bed",
  "breakfast",
  "bb",
  "b",
  "the",
  "and",
  "casa",
  "vacanze",
  "alloggio",
  "turistico",
  "camere",
  "rooms",
  "suite",
  "palace",
  "grand",
  "western",
  "best",
]);

function bookingPathSlug(canonicalUrl) {
  try {
    return new URL(canonicalUrl).pathname.toLowerCase().match(/\/hotel\/it\/(.+)\.html$/)?.[1] ?? "";
  } catch {
    return "";
  }
}

function isSuspiciousItalySlug(hotelSlug) {
  if (!hotelSlug) return true;
  if (hotelSlug.startsWith("-") || hotelSlug.includes("nessun-nome")) return true;
  if (/\.[a-z]{2}-[a-z]{2}$/i.test(hotelSlug)) return true;
  return /\.[a-z]{2}$/i.test(hotelSlug) && !/\.it$/i.test(hotelSlug);
}

function nameTokens(name) {
  return (name || "")
    .toLowerCase()
    .split(/[^a-z0-9àèéìòù']+/i)
    .filter((t) => t.length > 2 && !GENERIC_NAME_TOKENS.has(t));
}

function nameOverlapsBookingSlug(name, hotelSlug) {
  const tokens = nameTokens(name);
  if (!tokens.length) return true;
  const hay = hotelSlug.replace(/-/g, " ");
  return tokens.some((t) => hotelSlug.includes(t.replace(/'/g, "")) || hay.includes(t));
}

function isItalyHotelUrl(url, name) {
  const canonical = canonicalBookingHotelUrl(url);
  if (!canonical) return null;
  try {
    const path = new URL(canonical).pathname.toLowerCase();
    if (!path.startsWith("/hotel/it/")) return null;
    const slug = bookingPathSlug(canonical);
    if (isSuspiciousItalySlug(slug)) return null;
    if (name && !nameOverlapsBookingSlug(name, slug)) return null;
    return canonical;
  } catch {
    return null;
  }
}

function parseExistingMap(source) {
  const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const cleanStart = source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS");
  if (mapStart < 0 || cleanStart < 0) {
    throw new Error("Non trovo BOOKING_HOTEL_URL_BY_SLUG / BOOKING_CLEAN_IT_AFFILIATE_SLUGS");
  }
  const mapBlock = source.slice(mapStart, cleanStart);
  const entries = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
  let m;
  while ((m = re.exec(mapBlock))) {
    entries.set(m[1], m[2]);
  }
  if (!entries.size) throw new Error("Nessuna entry esistente parsata dalla mappa slug");
  const mapEnd = source.indexOf("\n};", mapStart);
  if (mapEnd < 0) throw new Error("Chiusura BOOKING_HOTEL_URL_BY_SLUG non trovata");
  return {
    source,
    mapStart,
    mapEnd,
    entries,
  };
}

function loadSerperCandidates() {
  const files = readdirSync(RESPONSES_DIR)
    .filter((f) => /^block-\d+-serper\.json$/.test(f))
    .sort();
  const rows = [];
  for (const file of files) {
    const blockId = file.match(/^block-(\d+)-serper\.json$/)[1];
    const blockPath = resolve(BLOCKS_DIR, `block-${blockId}.json`);
    const block = JSON.parse(readFileSync(blockPath, "utf8"));
    const byId = new Map((block.structures ?? []).map((s) => [s.id, s]));
    const responses = JSON.parse(readFileSync(resolve(RESPONSES_DIR, file), "utf8"));
    for (const row of responses) {
      const structure = byId.get(row.id);
      if (!structure?.slug) continue;
      const url = isItalyHotelUrl(row.booking_com_url, structure.name);
      rows.push({
        blockId,
        id: row.id,
        slug: structure.slug,
        name: structure.name,
        url,
        skipped: !url,
      });
    }
  }
  return rows;
}

function mergeEntries(existing, candidates) {
  const urlOwners = new Map();
  for (const row of candidates) {
    if (!row.url) continue;
    const list = urlOwners.get(row.url) ?? [];
    list.push(row);
    urlOwners.set(row.url, list);
  }
  const existingUrlToSlug = new Map();
  for (const [slug, url] of existing) existingUrlToSlug.set(url, slug);

  const added = [];
  const skippedExisting = [];
  const skippedCollision = [];
  const skippedNull = candidates.filter((r) => !r.url);

  for (const row of candidates) {
    if (!row.url) continue;
    if (existing.has(row.slug)) {
      skippedExisting.push(row);
      continue;
    }
    const mappedSlug = existingUrlToSlug.get(row.url);
    const owners = urlOwners.get(row.url) ?? [];
    const uniqueSlugs = new Set(owners.map((o) => o.slug));
    if ((mappedSlug && mappedSlug !== row.slug) || uniqueSlugs.size > 1) {
      skippedCollision.push(row);
      continue;
    }
    existing.set(row.slug, row.url);
    existingUrlToSlug.set(row.url, row.slug);
    added.push(row);
  }

  return { added, skippedExisting, skippedCollision, skippedNull };
}

function formatNewEntries(added) {
  return added
    .slice()
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((row) => `  "${row.slug}":\n    "${row.url}",`)
    .join("\n");
}

function main() {
  const dryRun = process.argv.includes("--dry-run");
  const source = readFileSync(MAP_PATH, "utf8");
  const parsed = parseExistingMap(source);
  const before = parsed.entries.size;
  const candidates = loadSerperCandidates();
  const { added, skippedExisting, skippedCollision, skippedNull } = mergeEntries(
    parsed.entries,
    candidates,
  );

  const summary = {
    existing: before,
    serperRows: candidates.length,
    added: added.length,
    skippedAlreadyMapped: skippedExisting.length,
    skippedCollision: skippedCollision.length,
    skippedNoUrl: skippedNull.length,
    totalAfter: parsed.entries.size,
    collisions: [...new Set(skippedCollision.map((r) => r.url))],
  };

  console.log(JSON.stringify(summary, null, 2));

  if (dryRun) return;
  if (!added.length) {
    console.log("Nessuna nuova entry — mappa invariata.");
    return;
  }

  const insert = formatNewEntries(added);
  const next = `${source.slice(0, parsed.mapEnd)}\n${insert}${source.slice(parsed.mapEnd)}`;
  writeFileSync(MAP_PATH, next);
  console.log(`Aggiornato ${MAP_PATH} (+${added.length} slug)`);
}

main();
