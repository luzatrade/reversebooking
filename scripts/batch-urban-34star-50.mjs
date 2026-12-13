/**
 * Batch 50 hotel urbani 3–4★ (solo nuovi): Places → import → Booking (Serper) → mapping CJ.
 *
 *   node scripts/batch-urban-34star-50.mjs --discover
 *   node scripts/batch-urban-34star-50.mjs --import --limit 5
 *   node scripts/batch-urban-34star-50.mjs --booking-urls
 *   node scripts/batch-urban-34star-50.mjs --write-mapping
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import dotenv from "dotenv";
import { buildBookingSerperQuery, pickBookingHotelUrlFromOrganic } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function configPath() {
  const arg = process.argv.find((a) => a.startsWith("--config="));
  if (arg) return resolve(process.cwd(), arg.split("=")[1]);
  const idx = process.argv.indexOf("--config");
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return resolve(process.cwd(), process.argv[idx + 1]);
  }
  return resolve(__dirname, "../data/urban-per-city-50-config.json");
}

const CONFIG = JSON.parse(readFileSync(configPath(), "utf8"));
const cityFilter = (() => {
  const eq = process.argv.find((a) => a.startsWith("--city="))?.split("=")[1];
  const idx = process.argv.indexOf("--city");
  const sp = idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--") ? process.argv[idx + 1] : null;
  return eq ?? sp ?? null;
})();

function citySlug(name) {
  return name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const perCityDir = resolve(__dirname, "../data/urban-per-city");
const CANDIDATES_PATH = cityFilter
  ? resolve(perCityDir, `${citySlug(cityFilter)}-candidates.json`)
  : resolve(__dirname, "../data/urban-batch-50-candidates.json");
const RESULTS_PATH = cityFilter
  ? resolve(perCityDir, `${citySlug(cityFilter)}-results.json`)
  : resolve(__dirname, "../data/urban-batch-50-results.json");

const googleSearchKey = process.env.GOOGLE_PLACES_API_KEY_TEMP || process.env.GOOGLE_PLACES_API_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const HOTEL_TYPES = new Set(["hotel", "resort_hotel", "extended_stay_hotel", "motel"]);
const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.location",
  "places.types",
  "places.userRatingCount",
  "places.rating",
].join(",");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function slugify(value) {
  return (value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}

function excludedByName(name) {
  const n = name.toLowerCase();
  return CONFIG.exclude_name_keywords.some((k) => n.includes(k));
}

async function searchPlaces(textQuery) {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": googleSearchKey,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery,
      languageCode: "it",
      regionCode: "IT",
      maxResultCount: 20,
    }),
  });
  if (!res.ok) throw new Error(`Places ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function loadExistingPlaceIds() {
  const { createClient } = await import("@supabase/supabase-js");
  const { readdirSync, existsSync: exists } = await import("fs");
  const ids = new Set();
  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { data } = await sb.from("onboarding_hotels").select("place_id").not("place_id", "is", null);
  for (const r of data ?? []) if (r.place_id) ids.add(r.place_id);
  const paths = [
    resolve(__dirname, "../data/urban-batch-50-results.json"),
    ...((exists(perCityDir) ? readdirSync(perCityDir) : [])
      .filter((f) => f.endsWith("-results.json"))
      .map((f) => resolve(perCityDir, f))),
  ];
  for (const p of paths) {
    if (!exists(p)) continue;
    try {
      const hotels = JSON.parse(readFileSync(p, "utf8")).hotels ?? [];
      for (const h of hotels) if (h.place_id) ids.add(h.place_id);
    } catch {
      /* ignore */
    }
  }
  return ids;
}

function placeRow(place, cityName, query) {
  const id = place.id?.replace(/^places\//, "") ?? place.name?.replace(/^places\//, "");
  return {
    place_id: id,
    name: place.displayName?.text ?? "",
    address: place.formattedAddress ?? "",
    city: cityName,
    user_rating_count: place.userRatingCount ?? 0,
    rating: place.rating ?? null,
    types: place.types ?? [],
    discovery_query: query,
  };
}

function isHotelPlace(place) {
  return (place.types ?? []).some((t) => HOTEL_TYPES.has(t));
}

async function discover() {
  if (!googleSearchKey) {
    console.error("Manca GOOGLE_PLACES_API_KEY");
    process.exit(1);
  }
  const { mkdirSync } = await import("fs");
  mkdirSync(perCityDir, { recursive: true });

  const existing = await loadExistingPlaceIds();
  const seen = new Set();
  const picked = [];

  const cities = cityFilter
    ? CONFIG.cities.filter((c) => c.name.toLowerCase() === cityFilter.toLowerCase())
    : CONFIG.cities;
  if (cityFilter && !cities.length) {
    console.error(`Città non in config: ${cityFilter}`);
    process.exit(1);
  }

  const perCity = CONFIG.per_city ?? 50;

  for (const city of cities) {
    const cityBucket = [];
    for (const query of city.queries) {
      if (cityBucket.length >= perCity) break;
      const data = await searchPlaces(query);
      for (const place of data.places ?? []) {
        if (cityBucket.length >= perCity) break;
        if (!isHotelPlace(place)) continue;
        const row = placeRow(place, city.name, query);
        if (!row.place_id || seen.has(row.place_id) || existing.has(row.place_id)) continue;
        if (excludedByName(row.name)) continue;
        if (row.user_rating_count < CONFIG.min_user_rating_count) continue;
        seen.add(row.place_id);
        cityBucket.push(row);
      }
      await sleep(280);
    }
    cityBucket.sort((a, b) => b.user_rating_count - a.user_rating_count);
    picked.push(...cityBucket.slice(0, perCity));
    console.log(`${city.name}: ${cityBucket.length} candidati (target ${perCity})`);
  }

  const targetTotal = cities.length * perCity;
  console.log(`Totale selezionati: ${picked.length}/${targetTotal}`);
  writeFileSync(CANDIDATES_PATH, JSON.stringify({ generated_at: new Date().toISOString(), candidates: picked }, null, 2));
  console.log(`Scritto ${CANDIDATES_PATH}`);
}

function runImportHotel(candidate) {
  return new Promise((resolvePromise, reject) => {
    const args = [
      resolve(__dirname, "import-onboarding-hotel.mjs"),
      "--name",
      candidate.name,
      "--city",
      candidate.city,
      "--place-id",
      candidate.place_id,
      "--max-total-photos",
      "5",
    ];
    if (candidate.address) args.push("--address", candidate.address);
    const child = spawn(process.execPath, args, { cwd: resolve(__dirname, ".."), stdio: "pipe", env: process.env });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("close", (code) => {
      const slugMatch = out.match(/SEO slug \(Step 2\): https:\/\/www\.hotelsdrop\.com\/hotel\/([^\s]+)/);
      const slug = slugMatch?.[1] ?? null;
      resolvePromise({ code, slug, out: out.slice(-800) });
    });
    child.on("error", reject);
  });
}

async function importBatch(limit = 0) {
  if (!existsSync(CANDIDATES_PATH)) {
    console.error("Esegui prima --discover");
    process.exit(1);
  }
  const { candidates } = JSON.parse(readFileSync(CANDIDATES_PATH, "utf8"));
  const slice = limit > 0 ? candidates.slice(0, limit) : candidates;
  const results = existsSync(RESULTS_PATH)
    ? JSON.parse(readFileSync(RESULTS_PATH, "utf8"))
    : { hotels: [] };
  const doneIds = new Set(results.hotels.map((h) => h.place_id));

  for (const c of slice) {
    if (doneIds.has(c.place_id)) continue;
    console.log(`\nImport: ${c.name} (${c.city})`);
    const res = await runImportHotel(c);
    results.hotels.push({
      ...c,
      slug: res.slug,
      import_ok: res.code === 0,
      import_log_tail: res.out,
    });
    writeFileSync(RESULTS_PATH, JSON.stringify(results, null, 2));
    await sleep(500);
  }
}

async function bookingUrls() {
  const { serperSearch } = await import("./lib/serper-search.mjs");
  if (!existsSync(RESULTS_PATH)) {
    console.error("Esegui --import prima");
    process.exit(1);
  }
  const results = JSON.parse(readFileSync(RESULTS_PATH, "utf8"));
  for (const row of results.hotels) {
    if (!row.import_ok || !row.slug || row.booking_com_url) continue;
    const structure = { name: row.name, city_name: row.city };
    const query = buildBookingSerperQuery(structure);
    try {
      const data = await serperSearch(query, { num: 10 });
      const picked = pickBookingHotelUrlFromOrganic(data.organic, { ...structure, slug: row.slug });
      row.booking_com_url = picked;
      row.booking_serper_query = query;
      console.log(picked ? `OK ${row.slug}` : `MISS ${row.slug}`);
    } catch (e) {
      row.booking_error = String(e.message ?? e);
      console.warn(`Serper skip ${row.slug}:`, row.booking_error);
    }
    writeFileSync(RESULTS_PATH, JSON.stringify(results, null, 2));
    await sleep(400);
  }
}

function writeMapping() {
  if (!existsSync(RESULTS_PATH)) process.exit(1);
  const results = JSON.parse(readFileSync(RESULTS_PATH, "utf8"));
  const lines = [];
  for (const row of results.hotels) {
    if (!row.slug || !row.booking_com_url) continue;
    lines.push(`  "${row.slug}":\n    "${row.booking_com_url}",`);
  }
  console.log("Aggiungi a booking-hotel-url-by-slug.ts e BOOKING_CLEAN_IT_AFFILIATE_SLUGS:\n");
  console.log(lines.join("\n"));
}

const argv = process.argv.slice(2);
if (argv.includes("--discover")) discover().catch((e) => { console.error(e); process.exit(1); });
else if (argv.includes("--import")) {
  const limit = Number(argv.find((a, i) => argv[i - 1] === "--limit") ?? "0");
  importBatch(limit).catch((e) => { console.error(e); process.exit(1); });
} else if (argv.includes("--booking-urls")) bookingUrls().catch((e) => { console.error(e); process.exit(1); });
else if (argv.includes("--write-mapping")) writeMapping();
else {
  console.log("Usa --discover | --import [--limit N] | --booking-urls | --write-mapping");
  process.exit(1);
}