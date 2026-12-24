/**
 * Booking-First — arricchisce JSON manuale (URL Booking → geo, sito, copy).
 *   node scripts/enrich-booking-first-manual.mjs --file data/booking-first/manual-user-list-5.json
 */

import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import { serperSearch } from "./lib/serper-search.mjs";
import { applyBookingFirstCopy } from "./lib/booking-first-seo-copy.mjs";
import { BOOKING_URL_HINTS } from "./lib/booking-url-catalog-hints.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const UA = "HotelsDrop-BookingFirst/1.0 (+https://www.hotelsdrop.com)";

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
if (!dataFile) {
  console.error("Serve --file data/booking-first/....json");
  process.exit(1);
}
const DATA_PATH = resolve(process.cwd(), dataFile);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function geoFromHotelJsonLd(html) {
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of scripts) {
    try {
      const raw = m[1].trim();
      const parsed = JSON.parse(raw);
      const nodes = Array.isArray(parsed) ? parsed : parsed["@graph"] ? parsed["@graph"] : [parsed];
      for (const node of nodes) {
        const t = node["@type"];
        const types = Array.isArray(t) ? t : t ? [t] : [];
        if (!types.some((x) => /hotel|lodging|hostel|motel/i.test(String(x)))) continue;
        const geo = node.geo ?? node.address?.geo;
        const street = node.address?.streetAddress ?? node.streetAddress;
        if (geo?.latitude != null && geo?.longitude != null) {
          return {
            lat: Number(geo.latitude),
            lng: Number(geo.longitude),
            street: street ?? null,
          };
        }
      }
    } catch {
      /* next script */
    }
  }
  return null;
}

function extractImages(html, base) {
  const images = [];
  for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi)) {
    images.push(m[1]);
  }
  for (const m of html.matchAll(/https:\/\/[^"'\s]+\.bstatic\.com\/xdata\/images\/hotel\/[^"'\s]+/gi)) {
    if (!images.includes(m[0])) images.push(m[0]);
  }
  try {
    const u = new URL(base);
    for (const m of html.matchAll(/src=["']([^"']+\.(?:jpg|jpeg|webp))["']/gi)) {
      const href = new URL(m[1], u).href;
      if (!/logo|icon|sprite/i.test(href)) images.push(href);
    }
  } catch {
    /* ignore */
  }
  return [...new Set(images)].slice(0, 6);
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

function bookingPathKey(canonical) {
  try {
    return new URL(canonical).pathname.toLowerCase();
  } catch {
    return null;
  }
}

function countryCodeFromBookingUrl(canonical) {
  const m = canonical?.match(/\/hotel\/([a-z]{2})\//i);
  return m ? m[1].toLowerCase() : "it";
}

function countryLabelForGeocode(cc) {
  const map = {
    es: "Spain",
    jp: "Japan",
    gb: "United Kingdom",
    sa: "Saudi Arabia",
    us: "United States",
    fr: "France",
    it: "Italy",
    ch: "Switzerland",
    ae: "United Arab Emirates",
    mc: "Monaco",
    mv: "Maldives",
    at: "Austria",
    de: "Germany",
    pt: "Portugal",
    th: "Thailand",
    hk: "Hong Kong",
    pl: "Poland",
  };
  return map[cc] ?? cc.toUpperCase();
}

function loadMappedBookingUrls() {
  const mapped = new Set();
  try {
    const src = readFileSync(resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts"), "utf8");
    for (const m of src.matchAll(/"(https:\/\/www\.booking\.com\/hotel\/[^"]+)"/g)) {
      mapped.add(canonicalBookingHotelUrl(m[1]));
    }
  } catch {
    /* ignore */
  }
  return mapped;
}

function bootstrapFromHints(hotel) {
  if (!hotel.booking_com_url) return;
  const canonical = canonicalBookingHotelUrl(hotel.booking_com_url);
  if (!canonical) return;
  const key = bookingPathKey(canonical);
  const hint = key ? BOOKING_URL_HINTS[key] : null;
  if (hint?.skip === "already_catalog") {
    hotel.skipped = "already_catalog";
    hotel.skip_reason = hint.skip;
    return;
  }
  if (!hotel.name && hint?.name) hotel.name = hint.name;
  if (!hotel.city && hint?.city) hotel.city = hint.city;
  if (hotel.latitude == null && hint?.latitude != null) hotel.latitude = hint.latitude;
  if (hotel.longitude == null && hint?.longitude != null) hotel.longitude = hint.longitude;
  if (!hotel.address && hint?.address) hotel.address = hint.address;
  if (hotel.skipped === "geo_mancante" && hotel.latitude != null && hotel.address) delete hotel.skipped;
  if (!hotel.name) {
    const slug = key?.match(/\/([^/]+)\.html$/)?.[1] ?? "";
    hotel.name = slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/^/, "Hotel ");
  }
}

async function geocode(query, countryCode = "it") {
  const u = new URL("https://nominatim.openstreetmap.org/search");
  u.searchParams.set("q", query);
  u.searchParams.set("format", "json");
  u.searchParams.set("limit", "1");
  u.searchParams.set("countrycodes", countryCode);
  const res = await fetch(u, {
    headers: { Accept: "application/json", "User-Agent": UA },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  const first = rows[0];
  if (!first?.lat || !first?.lon) return null;
  return {
    lat: Number(Number(first.lat).toFixed(7)),
    lng: Number(Number(first.lon).toFixed(7)),
    display: first.display_name,
  };
}

async function discoverWebsite(hotel) {
  if (hotel.website) return hotel.website;
  const queries = [
    `${hotel.name} ${hotel.city} sito ufficiale hotel`,
    `${hotel.name} ${hotel.city} hotel`,
  ];
  for (const q of queries) {
    try {
      const data = await serperSearch(q, { num: 10 });
      for (const o of data.organic ?? []) {
        const link = o.link ?? "";
        if (!link.startsWith("http")) continue;
        if (/booking\.com|tripadvisor|trivago|kayak|expedia|facebook\.com\/(pages|pg)/i.test(link)) continue;
        if (/\.(pdf|doc)/i.test(link)) continue;
        return link;
      }
    } catch (e) {
      console.warn("  Serper sito:", e.message);
    }
    await sleep(400);
  }
  return null;
}

async function enrichOne(hotel, mappedUrls) {
  bootstrapFromHints(hotel);
  if (hotel.skipped === "already_catalog") return hotel;

  const booking = canonicalBookingHotelUrl(hotel.booking_com_url);
  if (!booking) {
    hotel.skipped = "invalid_booking_url";
    return hotel;
  }
  hotel.booking_com_url = booking;
  if (mappedUrls.has(booking)) {
    hotel.skipped = "booking_url_mapped";
    return hotel;
  }
  const cc = countryCodeFromBookingUrl(booking);

  let address = hotel.address ?? null;
  let latitude = hotel.latitude ?? null;
  let longitude = hotel.longitude ?? null;
  const photo_urls = [...(hotel.photo_urls ?? [])];

  const bookingGet = await fetchHtml(booking);
  console.log(`  Booking GET ${bookingGet.status}`);
  if (bookingGet.html) {
    for (const img of extractImages(bookingGet.html, booking)) {
      if (!photo_urls.includes(img)) photo_urls.push(img);
    }
    await sleep(300);
  }

  if (!hotel.website) {
    hotel.website = await discoverWebsite(hotel);
    if (hotel.website) console.log(`  Sito: ${hotel.website}`);
  }

  if (hotel.website) {
    const { url: pageUrl, html, status } = await fetchHtml(hotel.website);
    console.log(`  Sito GET ${status} ${pageUrl}`);
    if (html) {
      const ld = geoFromHotelJsonLd(html);
      if (ld?.street && !address) address = ld.street;
      if (ld?.lat != null && latitude == null) {
        latitude = ld.lat;
        longitude = ld.lng;
      }
      for (const img of extractImages(html, pageUrl)) {
        if (!photo_urls.includes(img)) photo_urls.push(img);
      }
    }
    await sleep(250);
  }

  if (latitude == null || longitude == null) {
    const countryLabel = countryLabelForGeocode(cc);
    const attempts = [
      address ? `${address}, ${hotel.city}, ${countryLabel}` : null,
      `${hotel.name}, ${hotel.city}, ${countryLabel}`,
      `${hotel.name} ${hotel.city}, ${countryLabel}`,
    ].filter(Boolean);
    for (const q of attempts) {
      const geo = await geocode(q, cc);
      await sleep(1100);
      if (geo) {
        latitude = geo.lat;
        longitude = geo.lng;
        if (!address) address = geo.display.split(",").slice(0, 4).join(", ");
        break;
      }
    }
  }

  if (!latitude || !longitude || !address) {
    hotel.skipped = "geo_mancante";
    return { ...hotel, address, latitude, longitude, photo_urls };
  }

  const draft = {
    ...hotel,
    address,
    latitude,
    longitude,
    photo_urls,
    confirmed_amenities: hotel.confirmed_amenities ?? ["Wi-Fi", "riscaldamento"],
  };
  const copyResult = applyBookingFirstCopy(draft);
  if (!copyResult.ok) {
    console.warn("  Copy issues:", copyResult.issues?.join("; "));
    if (copyResult.copy) {
      draft.description = copyResult.copy.description;
      draft.description_en = copyResult.copy.description_en;
    }
    draft.skipped = "copy_invalid";
  } else {
    delete draft.skipped;
  }

  return draft;
}

async function main() {
  const raw = JSON.parse(readFileSync(DATA_PATH, "utf8"));
  const hotels = raw.hotels ?? [];
  const mappedUrls = loadMappedBookingUrls();
  console.log(`Enrich ${hotels.length} hotel`);

  for (const hotel of hotels) {
    if (hotel.imported) continue;
    bootstrapFromHints(hotel);
    const label = `${hotel.name ?? "?"} (${hotel.city ?? "?"})`;
    console.log(`\n=== ${label} ===`);
    if (hotel.skipped === "already_catalog") {
      console.log("  Skip: già in catalogo (hint)");
      continue;
    }
    const enriched = await enrichOne(hotel, mappedUrls);
    Object.assign(hotel, enriched);
  }

  raw.generated_at = new Date().toISOString();
  writeFileSync(DATA_PATH, `${JSON.stringify(raw, null, 2)}\n`);
  console.log(`\n→ ${DATA_PATH}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});