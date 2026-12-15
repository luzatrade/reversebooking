/**
 * Costruisce dataset booking-first per slug con URL Booking in mappa ma senza mint CJ.
 *   node scripts/build-unminted-mint-dataset.mjs
 *   node scripts/build-unminted-mint-dataset.mjs --audit /opt/cursor/artifacts/catalog-cj-audit-generic.csv
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DEFAULT_OUT = resolve(ROOT, "data/booking-first/unminted-catalog-hop-batch.json");

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

function loadMintedSlugs() {
  const src = readFileSync(resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts"), "utf8");
  const set = new Set();
  const re = /"([^"]+)":\s*\n\s*"https:/g;
  let m;
  while ((m = re.exec(src))) set.add(m[1]);
  return set;
}

function loadBookingMap() {
  const src = readFileSync(resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"), "utf8");
  const anchor = "export const BOOKING_HOTEL_URL_BY_SLUG";
  const slice = src.slice(src.indexOf(anchor), src.indexOf(anchor) + 2_000_000);
  const map = new Map();
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(slice))) map.set(m[1], m[2]);
  return map;
}

function parseAuditCsv(path) {
  const lines = readFileSync(path, "utf8").trim().split("\n");
  const header = lines[0].split(",");
  const idx = Object.fromEntries(header.map((h, i) => [h, i]));
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.includes("unminted_catalog_hop")) continue;
    const parts = [];
    let cur = "";
    let inQ = false;
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch === '"' && line[c + 1] === '"') {
        cur += '"';
        c++;
        continue;
      }
      if (ch === '"') {
        inQ = !inQ;
        continue;
      }
      if (ch === "," && !inQ) {
        parts.push(cur);
        cur = "";
        continue;
      }
      cur += ch;
    }
    parts.push(cur);
    rows.push({
      slug: parts[idx.slug],
      name: parts[idx.name],
      city: parts[idx.city_name],
      booking_com_url: parts[idx.booking_property_url],
    });
  }
  return rows;
}

function main() {
  const auditPath = argValue("--audit");
  const minted = loadMintedSlugs();
  const bookingMap = loadBookingMap();

  let candidates;
  if (auditPath) {
    candidates = parseAuditCsv(resolve(auditPath));
  } else {
    candidates = [...bookingMap.entries()].map(([slug, url]) => ({
      slug,
      name: slug,
      city: "",
      booking_com_url: url,
    }));
  }

  const hotels = [];
  for (const row of candidates) {
    const slug = row.slug?.trim();
    if (!slug || minted.has(slug)) continue;
    const booking = canonicalBookingHotelUrl(row.booking_com_url)?.split("?")[0].split("#")[0];
    if (!booking) continue;
    hotels.push({
      slug,
      name: row.name || slug,
      city: row.city || "",
      booking_com_url: booking,
      imported: true,
      source: "unminted_catalog_hop_batch",
    });
  }

  const out = {
    label: "unminted-catalog-hop",
    generated_at: new Date().toISOString(),
    hotels,
  };

  const outPath = resolve(argValue("--out") || DEFAULT_OUT);
  writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`Scritti ${hotels.length} hotel in ${outPath}`);
}

main();