/**
 * Booking-First (codice booking-first) — batch urbano 3★ centro.
 * Serper discover → enrich → copy SEO → import. Vedi docs/booking-first-pipeline.md
 *
 *   node scripts/batch-urban-3star-30.mjs --discover [--city Roma]
 *   node scripts/batch-urban-3star-30.mjs --enrich [--city Roma]
 *   node scripts/batch-urban-3star-30.mjs --describe [--city Roma]
 *   node scripts/batch-urban-3star-30.mjs --import [--city Roma] [--limit N]
 *
 * Senza Google Places: solo Serper + sito ufficiale + Nominatim + Serper Booking (foto placeholder OK).
 * Opzionale GOOGLE_PLACES_API_KEY: discover/import aggiuntivo via Places API.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import dotenv from "dotenv";
import { serperSearch } from "./lib/serper-search.mjs";
import {
  buildBookingSerperQuery,
  canonicalBookingHotelUrl,
  pickBookingHotelUrlFromOrganic,
} from "./lib/booking-com-url.mjs";
import { applyUrban3StarCopy } from "./lib/urban-3star-seo-copy.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const CONFIG = JSON.parse(readFileSync(resolve(__dirname, "../data/urban-3star-centro-30-config.json"), "utf8"));
const DATA_DIR = resolve(__dirname, "../data/urban-3star-30");
mkdirSync(DATA_DIR, { recursive: true });

const googleSearchKey = process.env.GOOGLE_PLACES_API_KEY_TEMP || process.env.GOOGLE_PLACES_API_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const UA = "HotelsDropCatalogBot/1.0 (onboarding; https://www.hotelsdrop.com)";

const cityFilter = (() => {
  const eq = process.argv.find((a) => a.startsWith("--city="))?.split("=")[1];
  const idx = process.argv.indexOf("--city");
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return eq ?? null;
})();

const limitArg = Number(process.argv.find((a, i) => process.argv[i - 1] === "--limit") ?? "0");

function citySlug(name) {
  return name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function datasetPath(cityName) {
  return resolve(DATA_DIR, `${citySlug(cityName)}-dataset.json`);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function excludedLink(link) {
  const re = new RegExp(CONFIG.exclude_link_patterns.join("|"), "i");
  return re.test(link ?? "");
}

function excludedName(name) {
  const n = (name ?? "").toLowerCase();
  return CONFIG.exclude_name_keywords.some((k) => n.includes(k));
}

function looksThreeStar(text, query) {
  const t = (text ?? "").toLowerCase();
  const q = (query ?? "").toLowerCase();
  if (/[45]\s*stelle|quattro stelle|cinque stelle|four star|five star/.test(t)) return false;
  if (/3\s*stelle|tre stelle/.test(q)) return true;
  return /3\s*stelle|tre stelle|three star|3-star|a 3 stelle/.test(t);
}

function normalizeHotelTitle(title) {
  let t = (title ?? "").split("|")[0].split("–")[0].trim();
  t = t.replace(/\s*-\s*Sito Ufficiale.*$/i, "").trim();
  t = t.replace(/\s*:\s*Hotel 3 Stelle.*$/i, "").trim();
  if (/\.{3}|offerte econom|prezzi|recensioni|confronta|combined|di lusso/i.test(t)) return null;
  if (t.length < 6 || t.length > 90) return null;
  if (!/hotel|albergo|b\s*&\s*b|b&b|residence|guest house/i.test(t)) return null;
  return t;
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      blocks.push(JSON.parse(m[1].replace(/[\u0000-\u001f]/g, " ")));
    } catch {
      /* ignore */
    }
  }
  return blocks.flatMap((b) => (Array.isArray(b) ? b : [b, ...(b?.["@graph"] ?? [])]));
}

function streetFromLdAddress(addr) {
  if (!addr) return null;
  if (typeof addr === "string") return addr.trim();
  const parts = [addr.streetAddress, addr.postalCode, addr.addressLocality].filter(Boolean);
  return parts.length ? parts.join(", ") : null;
}

function geoFromHotelJsonLd(html) {
  for (const node of extractJsonLdBlocks(html)) {
    const type = node?.["@type"];
    const types = Array.isArray(type) ? type : [type];
    if (!types.some((x) => /hotel|lodging/i.test(String(x ?? "")))) continue;
    const street = streetFromLdAddress(node.address);
    const geo = node.geo;
    const lat = geo?.latitude != null ? Number(geo.latitude) : null;
    const lng = geo?.longitude != null ? Number(geo.longitude) : null;
    if (lat != null && lng != null) return { lat, lng, street };
    if (street) return { lat: null, lng: null, street };
  }
  return null;
}

async function geocode(query, bbox) {
  const u = new URL("https://nominatim.openstreetmap.org/search");
  u.searchParams.set("q", query);
  u.searchParams.set("format", "json");
  u.searchParams.set("limit", "1");
  u.searchParams.set("countrycodes", "it");
  const res = await fetch(u, {
    headers: { Accept: "application/json", "User-Agent": UA },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  const first = rows[0];
  if (!first?.lat || !first?.lon) return null;
  const lat = Number(Number(first.lat).toFixed(7));
  const lng = Number(Number(first.lon).toFixed(7));
  if (bbox) {
    const km = haversineKm(bbox.lat, bbox.lng, lat, lng);
    return { lat, lng, display: first.display_name, km_from_center: km };
  }
  return { lat, lng, display: first.display_name, km_from_center: null };
}

async function fetchHtml(pageUrl) {
  const res = await fetch(pageUrl, {
    headers: { "User-Agent": UA, Accept: "text/html" },
    redirect: "follow",
    signal: AbortSignal.timeout(22000),
  });
  if (!res.ok) return { url: res.url, status: res.status, html: "" };
  return { url: res.url, status: res.status, html: await res.text() };
}

function extractImages(html, base) {
  const images = [];
  for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi)) {
    try {
      images.push(new URL(m[1], base).href);
    } catch {
      /* ignore */
    }
  }
  return [...new Set(images)].slice(0, 8);
}

function extractAddressGuess(html) {
  const m =
    html.match(
      /(?:Via|Viale|Piazza|Corso|Largo|V\.)\s+[A-ZÀ-Ú][^<,"]{3,55},\s*\d{1,5}[^<]{0,40}\d{5}/i,
    ) || html.match(/\d{5}\s+[A-ZÀ-Ú][A-Za-zÀ-ú\s']{2,28}\s*\([A-Z]{2}\)/);
  return m ? m[0].replace(/\s+/g, " ").slice(0, 130) : null;
}

async function loadExistingKeys() {
  const names = new Set();
  const bookingUrls = new Set();
  const placeIds = new Set();
  if (url && serviceKey) {
    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data } = await sb.from("onboarding_hotels").select("nome, city_name, place_id");
    for (const r of data ?? []) {
      names.add(`${(r.nome ?? "").toLowerCase()}|${(r.city_name ?? "").toLowerCase()}`);
      if (r.place_id) placeIds.add(r.place_id);
    }
  }
  const mapPath = resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts");
  if (existsSync(mapPath)) {
    const src = readFileSync(mapPath, "utf8");
    for (const m of src.matchAll(/"(https:\/\/www\.booking\.com\/hotel\/[^"]+)"/g)) {
      bookingUrls.add(canonicalBookingHotelUrl(m[1]));
    }
  }
  const urbanDirs = [resolve(__dirname, "../data/urban-per-city"), DATA_DIR];
  for (const dir of urbanDirs) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".json")) continue;
      try {
        const j = JSON.parse(readFileSync(resolve(dir, f), "utf8"));
        const rows = j.hotels ?? j.candidates ?? j.imported ?? [];
        for (const h of rows) {
          const n = (h.name ?? h.nome ?? "").toLowerCase();
          const c = (h.city ?? h.city_name ?? "").toLowerCase();
          if (n) names.add(`${n}|${c}`);
          if (h.place_id) placeIds.add(h.place_id);
          if (h.booking_com_url && h.imported) {
            bookingUrls.add(canonicalBookingHotelUrl(h.booking_com_url));
          }
        }
      } catch {
        /* ignore */
      }
    }
  }
  return { names, bookingUrls, placeIds };
}

async function discoverPlacesForCity(cityCfg, seenNames, bucket) {
  if (!googleSearchKey) return;
  const HOTEL_TYPES = new Set(["hotel", "resort_hotel", "extended_stay_hotel", "motel"]);
  const FIELD_MASK = "places.id,places.displayName,places.formattedAddress,places.types,places.userRatingCount";
  for (const query of cityCfg.queries) {
    if (bucket.length >= CONFIG.per_city) break;
    if (!/3\s*stelle/i.test(query)) continue;
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googleSearchKey,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      body: JSON.stringify({
        textQuery: query,
        languageCode: "it",
        regionCode: "IT",
        maxResultCount: 20,
      }),
    });
    if (!res.ok) {
      console.warn(`Places ${cityCfg.name} skip: ${res.status}`);
      break;
    }
    const data = await res.json();
    for (const place of data.places ?? []) {
      if (bucket.length >= CONFIG.per_city) break;
      const types = place.types ?? [];
      if (!types.some((t) => HOTEL_TYPES.has(t))) continue;
      const name = place.displayName?.text ?? "";
      if (!name || excludedName(name) || !looksThreeStar(`${name} ${query}`, query)) continue;
      const key = `${name.toLowerCase()}|${cityCfg.name.toLowerCase()}`;
      if (seenNames.has(key)) continue;
      seenNames.add(key);
      bucket.push({
        name,
        city: cityCfg.name,
        address: place.formattedAddress ?? null,
        place_id: place.id?.replace(/^places\//, ""),
        website: null,
        discovery_source: "places",
        discovery_query: query,
      });
    }
    await sleep(300);
  }
}

function discoverLegacyFromPerCity(cityCfg, seenNames, placeIds, bucket) {
  const legacyPath = resolve(
    __dirname,
    `../data/urban-per-city/${citySlug(cityCfg.name)}-candidates.json`,
  );
  if (!existsSync(legacyPath)) return;
  let file;
  try {
    file = JSON.parse(readFileSync(legacyPath, "utf8"));
  } catch {
    return;
  }
  for (const c of file.candidates ?? []) {
    if (bucket.length >= CONFIG.per_city * 2) break;
    if (!c.place_id || placeIds.has(c.place_id)) continue;
    if (!(c.discovery_query ?? "").includes("3 stelle")) continue;
    if (excludedName(c.name ?? "")) continue;
    const key = `${(c.name ?? "").toLowerCase()}|${cityCfg.name.toLowerCase()}`;
    if (seenNames.has(key)) continue;
    seenNames.add(key);
    bucket.push({
      name: c.name,
      city: cityCfg.name,
      address: c.address ?? null,
      place_id: c.place_id,
      website: null,
      discovery_source: "urban-per-city-candidates",
      discovery_query: c.discovery_query,
    });
  }
}

async function discoverSerperForCity(cityCfg, seenNames, bucket) {
  for (const query of cityCfg.queries) {
    if (bucket.length >= CONFIG.per_city * 2) break;
    let data;
    try {
      data = await serperSearch(query, { num: 18 });
    } catch (e) {
      console.warn(`Serper skip (${query}):`, e.message);
      await sleep(800);
      continue;
    }
    for (const o of data.organic ?? []) {
      const link = o.link ?? "";
      if (!link || excludedLink(link)) continue;
      const title = normalizeHotelTitle(o.title);
      if (!title || excludedName(title)) continue;
      const blob = `${title} ${o.snippet ?? ""} ${query}`;
      if (!looksThreeStar(blob, query)) continue;
      const key = `${title.toLowerCase()}|${cityCfg.name.toLowerCase()}`;
      if (seenNames.has(key)) continue;
      seenNames.add(key);
      bucket.push({
        name: title,
        city: cityCfg.name,
        website: link.startsWith("http") ? link : null,
        address: null,
        place_id: null,
        discovery_source: "serper",
        discovery_query: query,
        serper_title: o.title,
      });
    }
    await sleep(380);
  }
}

async function resolveBooking(hotel) {
  if (hotel.booking_com_url) return hotel.booking_com_url;
  const structure = { name: hotel.name, city_name: hotel.city };
  const queries = [
    buildBookingSerperQuery(structure),
    `${hotel.name} ${hotel.city} prenota booking hotel`,
    `${hotel.name.replace(/hotel\s*/i, "").trim()} ${hotel.city} booking`,
  ];
  for (const q of queries) {
    try {
      const data = await serperSearch(q, { num: 12 });
      const picked = pickBookingHotelUrlFromOrganic(data.organic, { ...structure, slug: "probe" });
      if (picked) return picked;
    } catch {
      /* next query */
    }
    await sleep(350);
  }
  return null;
}

async function enrichHotel(hotel, cityCfg) {
  const maxKm =
    CONFIG.max_centro_km_by_city?.[hotel.city] ?? CONFIG.max_centro_km ?? 3.2;
  const center = cityCfg.center;

  let address = hotel.address;
  let latitude = hotel.latitude ?? null;
  let longitude = hotel.longitude ?? null;
  const photo_urls = [...(hotel.photo_urls ?? [])];

  if (hotel.website) {
    const { url: pageUrl, html, status } = await fetchHtml(hotel.website);
    console.log(`  GET ${status} ${pageUrl}`);
    if (html) {
      const ld = geoFromHotelJsonLd(html);
      if (ld?.street && !address) address = ld.street;
      if (ld?.lat != null && latitude == null) {
        latitude = ld.lat;
        longitude = ld.lng;
      }
      if (!address) address = extractAddressGuess(html);
      for (const img of extractImages(html, pageUrl)) {
        if (!photo_urls.includes(img)) photo_urls.push(img);
      }
    }
    await sleep(200);
  }

  const geocodeAttempts = [
    address ? `${address}, ${hotel.city}, Italia` : null,
    `${hotel.name}, ${hotel.city}, Italia`,
    `${hotel.name} ${hotel.city}`,
  ].filter(Boolean);

  if (latitude == null || longitude == null) {
    for (const q of geocodeAttempts) {
      const geo = await geocode(q, center);
      await sleep(1100);
      if (geo) {
        latitude = geo.lat;
        longitude = geo.lng;
        hotel.km_from_center = geo.km_from_center;
        if (!address && geo.display) address = geo.display.split(",").slice(0, 4).join(", ");
        break;
      }
    }
  } else if (center) {
    hotel.km_from_center = haversineKm(center.lat, center.lng, latitude, longitude);
  }

  if (hotel.km_from_center != null && hotel.km_from_center > maxKm) {
    return { ...hotel, skipped: "fuori_centro", address, latitude, longitude, photo_urls };
  }

  try {
    const booking = await resolveBooking({ ...hotel, address });
    hotel.booking_com_url = booking;
    await sleep(400);
  } catch (e) {
    hotel.booking_error = String(e.message ?? e);
  }

  if (!hotel.booking_com_url) {
    return { ...hotel, skipped: "no_booking", address, latitude, longitude, photo_urls };
  }

  return {
    ...hotel,
    address,
    latitude,
    longitude,
    photo_urls,
    confirmed_amenities: hotel.confirmed_amenities ?? ["Wi-Fi", "aria condizionata"],
  };
}

async function discover() {
  const existing = await loadExistingKeys();
  const cities = cityFilter
    ? CONFIG.cities.filter((c) => c.name.toLowerCase() === cityFilter.toLowerCase())
    : CONFIG.cities;
  if (cityFilter && !cities.length) {
    console.error(`Città non in config: ${cityFilter}`);
    process.exit(1);
  }

  for (const cityCfg of cities) {
    const seenNames = new Set(existing.names);
    const bucket = [];
    console.log(`\n=== Discover ${cityCfg.name} ===`);
    await discoverSerperForCity(cityCfg, seenNames, bucket);
    discoverLegacyFromPerCity(cityCfg, seenNames, existing.placeIds, bucket);
    await discoverPlacesForCity(cityCfg, seenNames, bucket);
    console.log(`  Candidati grezzi: ${bucket.length}`);

    const path = datasetPath(cityCfg.name);
    const prior = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : { city: cityCfg.name, hotels: [] };
    const priorNames = new Set(prior.hotels.map((h) => `${h.name.toLowerCase()}|${h.city.toLowerCase()}`));
    for (const row of bucket) {
      const key = `${row.name.toLowerCase()}|${row.city.toLowerCase()}`;
      if (priorNames.has(key)) continue;
      prior.hotels.push(row);
      priorNames.add(key);
    }
    prior.generated_at = new Date().toISOString();
    prior.target = CONFIG.per_city;
    writeFileSync(path, `${JSON.stringify(prior, null, 2)}\n`);
    console.log(`→ ${path} (${prior.hotels.length} totali in file)`);
  }
}

async function enrich() {
  const cities = cityFilter
    ? CONFIG.cities.filter((c) => c.name.toLowerCase() === cityFilter.toLowerCase())
    : CONFIG.cities;
  const existing = await loadExistingKeys();

  for (const cityCfg of cities) {
    const path = datasetPath(cityCfg.name);
    if (!existsSync(path)) {
      console.warn(`Manca ${path}, esegui --discover`);
      continue;
    }
    const data = JSON.parse(readFileSync(path, "utf8"));
    let readyCount = data.hotels.filter(
      (h) => !h.skipped && !h.imported && h.latitude != null && h.booking_com_url && h.address,
    ).length;
    for (const [i, hotel] of data.hotels.entries()) {
      if (hotel.imported) continue;
      if (hotel.skipped && !process.argv.includes("--retry-skipped")) continue;

      const bUrl = hotel.booking_com_url ? canonicalBookingHotelUrl(hotel.booking_com_url) : null;
      if (bUrl && existing.bookingUrls.has(bUrl)) {
        hotel.skipped = "booking_duplicato";
        continue;
      }

      console.log(`\n[${cityCfg.name} ${i + 1}/${data.hotels.length}] ${hotel.name}`);
      try {
        const enriched = await enrichHotel(hotel, cityCfg);
        if (enriched.skipped) {
          console.log(`  SKIP: ${enriched.skipped}`);
          Object.assign(hotel, enriched);
        } else if (enriched.latitude != null && enriched.address) {
          Object.assign(hotel, enriched);
          delete hotel.skipped;
          readyCount++;
          console.log(`  OK centro ~${hotel.km_from_center?.toFixed(2)} km | Booking ${!!hotel.booking_com_url}`);
        } else {
          hotel.skipped = "geo_mancante";
          console.log("  SKIP: geo_mancante");
        }
      } catch (err) {
        console.error("  ERRORE", err.message);
        hotel.enrich_error = err.message;
      }
      writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
    }

    const selected = data.hotels.filter((h) => !h.skipped && h.latitude != null && h.booking_com_url && h.address);
    data.ready_count = selected.length;
    writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
    console.log(`\n${cityCfg.name}: pronti ${selected.length}/${CONFIG.per_city}`);
  }
}

async function describe() {
  const cities = cityFilter
    ? CONFIG.cities.filter((c) => c.name.toLowerCase() === cityFilter.toLowerCase())
    : CONFIG.cities;
  let fail = 0;
  for (const cityCfg of cities) {
    const path = datasetPath(cityCfg.name);
    if (!existsSync(path)) continue;
    const data = JSON.parse(readFileSync(path, "utf8"));
    for (const hotel of data.hotels) {
      if (hotel.skipped || hotel.imported) continue;
      if (!hotel.booking_com_url || hotel.latitude == null) continue;
      const result = applyUrban3StarCopy(hotel);
      if (!result.ok) {
        console.error(hotel.name, result.issues);
        fail++;
      } else {
        console.log(`${hotel.name}: copy OK`);
      }
    }
    writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
  }
  if (fail) process.exit(1);
}

function runImportUrban(cityName, limit) {
  return new Promise((resolvePromise, reject) => {
    const args = [
      resolve(__dirname, "import-urban-hotels.mjs"),
      "--file",
      datasetPath(cityName),
    ];
    if (limit > 0) args.push("--limit", String(limit));
    const child = spawn(process.execPath, args, { cwd: resolve(__dirname, ".."), stdio: "inherit", env: process.env });
    child.on("close", (code) => (code === 0 ? resolvePromise() : reject(new Error(`import exit ${code}`))));
    child.on("error", reject);
  });
}

async function importBatch() {
  const cities = cityFilter
    ? CONFIG.cities.filter((c) => c.name.toLowerCase() === cityFilter.toLowerCase())
    : CONFIG.cities;
  for (const cityCfg of cities) {
    console.log(`\n=== Import ${cityCfg.name} ===`);
    await runImportUrban(cityCfg.name, limitArg);
  }
}

const argv = process.argv.slice(2);
if (argv.includes("--discover")) {
  discover().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else if (argv.includes("--enrich")) {
  enrich().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else if (argv.includes("--describe")) {
  describe().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else if (argv.includes("--import")) {
  importBatch().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else {
  console.log("Usa --discover | --enrich | --describe | --import [--city NAME] [--limit N]");
  process.exit(1);
}