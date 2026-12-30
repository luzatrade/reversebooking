/**
 * Filtra righe Apify Booking (search città) vs catalogo HotelsDrop:
 * - URL Booking in lib/affiliate/booking-hotel-url-by-slug.ts
 * - slug Supabase (onboarding_hotels) per città
 *
 *   node scripts/apify-booking-discovery-dedupe.mjs --dataset-id pXtcWpqRYtCblpBjS
 *   node scripts/apify-booking-discovery-dedupe.mjs --file /tmp/apify-roma-raw.json --city Roma
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
dotenv.config({ path: resolve(ROOT, ".env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const city = argValue("--city") ?? "Roma";
const datasetId = argValue("--dataset-id");
const file = argValue("--file");
const runId = argValue("--run-id");
const outFile =
  argValue("--out") ??
  resolve(ROOT, `data/booking-first/apify-${citySlug(city)}-discovery-${today()}.json`);

function citySlug(name) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function bookingPathKey(canonical) {
  try {
    return new URL(canonical).pathname.toLowerCase();
  } catch {
    return null;
  }
}

/** Alias Booking: /hotel/it/foo.html ↔ /hotel/it/foo.it.html */
function bookingDedupeKeys(canonical) {
  const keys = new Set();
  if (!canonical) return keys;
  keys.add(canonical);
  try {
    const path = new URL(canonical).pathname.toLowerCase();
    const m = path.match(/^(\/hotel\/[a-z]{2}\/)(.+)\.html$/);
    if (!m) return keys;
    const base = m[1];
    const slug = m[2];
    keys.add(`https://www.booking.com${base}${slug}.html`);
    if (slug.endsWith(".it")) {
      keys.add(`https://www.booking.com${base}${slug.slice(0, -3)}.html`);
    } else {
      keys.add(`https://www.booking.com${base}${slug}.it.html`);
    }
  } catch {
    /* ignore */
  }
  return keys;
}

function loadMappedBookingUrls() {
  const keyToSlug = new Map();
  const src = readFileSync(resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"), "utf8");
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) {
    const slug = m[1];
    const canonical = canonicalBookingHotelUrl(m[2]);
    if (!canonical) continue;
    for (const key of bookingDedupeKeys(canonical)) {
      keyToSlug.set(key, slug);
    }
  }
  return keyToSlug;
}

async function loadSupabaseRomaSlugs(cityName) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const slugs = new Set();
  if (!url || !key) return slugs;
  const { createClient } = await import("@supabase/supabase-js");
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const cityLower = cityName.toLowerCase();
  let from = 0;
  const page = 1000;
  while (true) {
    const { data, error } = await sb
      .from("onboarding_hotels")
      .select("slug, city_name")
      .range(from, from + page - 1);
    if (error) throw error;
    if (!data?.length) break;
    for (const r of data) {
      const cn = (r.city_name ?? "").toLowerCase();
      if (cn === cityLower || cn === "rome") {
        if (r.slug) slugs.add(r.slug);
      }
    }
    if (data.length < page) break;
    from += page;
  }
  return slugs;
}

function apifyPropertyUrl(row) {
  const raw = row.url ?? row.link ?? null;
  if (!raw) return null;
  return canonicalBookingHotelUrl(raw);
}

function mapApifyRow(row) {
  const booking = apifyPropertyUrl(row);
  if (!booking) return null;
  if (row.type && row.type !== "property") return null;
  const cc = row.countryCode ?? "it";
  if (String(cc).toLowerCase() !== "it") return null;
  const cityName = row.city ?? row.displayLocation ?? "";
  if (cityName && !/roma|rome/i.test(String(cityName)) && row.outsideDestination !== true) {
    const addr = row.address ?? "";
    if (!/roma|rome|001\d{2}/i.test(String(addr))) return null;
  }
  return {
    apify_id: row.id ?? null,
    name: row.name ?? row.pageName ?? null,
    city: cityName || city,
    stars_apify: row.stars != null ? Number(row.stars) : null,
    booking_com_url: booking,
    booking_path: bookingPathKey(booking),
    address: row.address ?? null,
    latitude: row.latitude != null ? Number(row.latitude) : null,
    longitude: row.longitude != null ? Number(row.longitude) : null,
    review_score: row.reviewScore != null ? Number(row.reviewScore) : null,
    review_count: row.reviewCount != null ? Number(row.reviewCount) : null,
    property_type: row.propertyType ?? null,
    photo_url: row.photo ?? row.photoSmall ?? null,
    sold_out: row.soldOut === true,
  };
}

async function loadApifyRows() {
  if (file) {
    const parsed = JSON.parse(readFileSync(resolve(ROOT, file), "utf8"));
    return Array.isArray(parsed) ? parsed : parsed.items ?? parsed.hotels ?? [];
  }
  if (!datasetId) {
    console.error("Serve --dataset-id o --file");
    process.exit(1);
  }
  const token = process.env.APIFY_API_TOKEN;
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const all = [];
  let offset = 0;
  const limit = 500;
  while (true) {
    const u = `https://api.apify.com/v2/datasets/${datasetId}/items?clean=true&format=json&limit=${limit}&offset=${offset}`;
    const res = await fetch(u, { headers, signal: AbortSignal.timeout(120000) });
    if (!res.ok) {
      console.error("Dataset fetch failed:", res.status, await res.text());
      process.exit(1);
    }
    const chunk = await res.json();
    if (!chunk.length) break;
    all.push(...chunk);
    if (chunk.length < limit) break;
    offset += limit;
  }
  return all;
}

async function main() {
  const mapped = loadMappedBookingUrls();
  const romaSlugs = await loadSupabaseRomaSlugs(city);
  const raw = await loadApifyRows();

  const seenBooking = new Set();
  const properties = [];
  let skippedNonProperty = 0;
  let skippedDuplicateRun = 0;

  for (const row of raw) {
    if (row.type && row.type !== "property") {
      skippedNonProperty++;
      continue;
    }
    const mappedRow = mapApifyRow(row);
    if (!mappedRow) continue;
    if (seenBooking.has(mappedRow.booking_com_url)) {
      skippedDuplicateRun++;
      continue;
    }
    seenBooking.add(mappedRow.booking_com_url);

    let catalogSlug = mapped.get(mappedRow.booking_com_url);
    if (!catalogSlug) {
      for (const key of bookingDedupeKeys(mappedRow.booking_com_url)) {
        catalogSlug = mapped.get(key);
        if (catalogSlug) break;
      }
    }
    if (catalogSlug) {
      mappedRow.status = "already_catalog";
      mappedRow.catalog_slug = catalogSlug;
    } else {
      mappedRow.status = "new_candidate";
      mappedRow.proposed_slug = null;
    }
    properties.push(mappedRow);
  }

  const already = properties.filter((p) => p.status === "already_catalog");
  const novel = properties.filter((p) => p.status === "new_candidate");

  const output = {
    label: `apify-${citySlug(city)}-discovery`,
    city,
    apify_actor: "automation_craft/booking-scraper",
    apify_run_id: runId ?? null,
    apify_dataset_id: datasetId ?? null,
    generated_at: new Date().toISOString(),
    stats: {
      apify_rows_total: raw.length,
      properties_parsed: properties.length,
      already_on_hotelsdrop: already.length,
      new_candidates: novel.length,
      supabase_roma_slugs: romaSlugs.size,
      mapped_booking_urls: mapped.size,
      skipped_non_property_rows: skippedNonProperty,
      skipped_duplicate_booking_url: skippedDuplicateRun,
    },
    already_catalog: already.map(({ status, proposed_slug, ...rest }) => rest),
    hotels: novel,
  };

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, `${JSON.stringify(output, null, 2)}\n`);
  console.log(JSON.stringify(output.stats, null, 2));
  console.log(`Scritto: ${outFile}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});