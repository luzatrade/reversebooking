/**
 * Importa booking_url_guess dai block export (senza Serper).
 * Stesse regole IT + overlap nome↔slug path di import-serper-booking-urls.mjs.
 *
 *   node scripts/import-block-booking-guesses.mjs --dry-run
 *   node scripts/import-block-booking-guesses.mjs --from 12 --to 21
 */
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const BLOCKS_DIR = resolve(ROOT, "data/booking-affiliate-links/blocks");
const MAP_PATH = resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts");

const GENERIC_NAME_TOKENS = new Set([
  "hotel", "terme", "spa", "resort", "agriturismo", "locanda", "albergo", "bed", "breakfast",
  "bb", "b", "the", "and", "casa", "vacanze", "alloggio", "turistico", "camere", "rooms",
  "suite", "palace", "grand", "western", "best",
]);

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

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
  if (mapStart < 0 || cleanStart < 0) throw new Error("Mappa Booking non trovata");
  const mapBlock = source.slice(mapStart, cleanStart);
  const entries = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
  let m;
  while ((m = re.exec(mapBlock))) entries.set(m[1], m[2]);
  const mapEnd = source.indexOf("\n};", mapStart);
  return { source, mapStart, mapEnd, entries };
}

function blockIdsFromArgs() {
  const from = argValue("--from");
  const to = argValue("--to");
  if (from != null) {
    const fromN = Number.parseInt(from, 10);
    const toN = Number.parseInt(to ?? from, 10);
    const ids = [];
    for (let n = fromN; n <= toN; n++) ids.push(String(n).padStart(3, "0"));
    return ids;
  }
  return readdirSync(BLOCKS_DIR)
    .filter((f) => /^block-\d+\.json$/.test(f))
    .map((f) => f.match(/^block-(\d+)\.json$/)[1])
    .sort((a, b) => Number(a) - Number(b));
}

function loadCandidates(blockIds) {
  const rows = [];
  for (const blockId of blockIds) {
    const block = JSON.parse(readFileSync(resolve(BLOCKS_DIR, `block-${blockId}.json`), "utf8"));
    for (const structure of block.structures ?? []) {
      if (!structure.slug) continue;
      const url = isItalyHotelUrl(structure.booking_url_guess, structure.name);
      rows.push({
        blockId,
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
  return { added, skippedExisting, skippedCollision };
}

function main() {
  const dryRun = process.argv.includes("--dry-run");
  const blockIds = blockIdsFromArgs();
  const source = readFileSync(MAP_PATH, "utf8");
  const parsed = parseExistingMap(source);
  const before = parsed.entries.size;
  const candidates = loadCandidates(blockIds);
  const { added, skippedExisting, skippedCollision } = mergeEntries(parsed.entries, candidates);

  const summary = {
    blocks: blockIds.length,
    blockRange: blockIds.length ? `${blockIds[0]}-${blockIds[blockIds.length - 1]}` : null,
    existing: before,
    candidates: candidates.length,
    added: added.length,
    skippedAlreadyMapped: skippedExisting.length,
    skippedCollision: skippedCollision.length,
    skippedNoUrl: candidates.filter((r) => !r.url).length,
    totalAfter: parsed.entries.size,
  };
  console.log(JSON.stringify(summary, null, 2));
  if (dryRun || !added.length) return;

  const insert = added
    .slice()
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((row) => `  "${row.slug}":\n    "${row.url}",`)
    .join("\n");
  const next = `${source.slice(0, parsed.mapEnd)}\n${insert}${source.slice(parsed.mapEnd)}`;
  writeFileSync(MAP_PATH, next);
  writeFileSync(
    resolve(ROOT, `data/booking-first/block-guess-import-${summary.blockRange}.json`),
    `${JSON.stringify({ imported_at: new Date().toISOString(), added: added.map((r) => ({ slug: r.slug, url: r.url, blockId: r.blockId })) }, null, 2)}\n`,
  );
  console.log(`Aggiornato ${MAP_PATH} (+${added.length})`);
}

main();