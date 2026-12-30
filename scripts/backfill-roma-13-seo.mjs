/**
 * Ripristina formula SEO su 13 hotel Roma (descrizioni IT/EN + foto Places/Serper/sito).
 *   node scripts/backfill-roma-13-seo.mjs [--dry-run] [--slug one-slug]
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";
import dotenv from "dotenv";
import sharp from "sharp";
import { createClient } from "@supabase/supabase-js";
import { geminiGenerateContent, getGeminiConfig } from "./lib/gemini-client.mjs";
import {
  buildItalianSeoPrompt,
  buildEnglishSeoPrompt,
  buildRetryPrompt,
  parseJsonField,
  validateItalianDescription,
} from "./lib/seo-description-prompt.mjs";
import { isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";
import { serperSearch } from "./lib/serper-search.mjs";
import { applyBookingFirstCopy } from "./lib/booking-first-seo-copy.mjs";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const SLUGS = [
  "hotel-luce-roma",
  "hotel-romantica-roma",
  "hotel-balilla-roma",
  "best-western-premier-hotel-royal-santina-roma",
  "residenza-roma-centro-roma",
  "hotel-igea-roma",
  "hotel-giolitti-rome-roma",
  "hotel-caracciolo-roma",
  "best-western-plus-hotel-universo-roma",
  "moderno-hotel-roma-adults-only-bzar-hotels-roma",
  "hotel-morgana-roma",
  "hotel-aphrodite-roma",
  "hotel-montreal-roma",
];

const googleKey =
  process.env.GOOGLE_PLACES_API_KEY?.trim() || process.env.GOOGLE_PLACES_API_KEY_TEMP?.trim();
const BUCKET = "hotel-photos";
const UA = "HotelsDrop-BookingFirst/1.0 (+https://www.hotelsdrop.com)";
const DELAY = Number(process.env.GEMINI_DELAY_MS ?? 600);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

const dryRun = process.argv.includes("--dry-run");
const oneSlug = process.argv.find((a, i) => process.argv[i - 1] === "--slug");
const targets = oneSlug ? [oneSlug] : SLUGS;

function loadBookingUrlBySlug() {
  const src = readFileSync(resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts"), "utf8");
  const map = new Map();
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return map;
}

const bookingBySlug = loadBookingUrlBySlug();

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

function slugify(v) {
  return (v ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}

async function discoverWebsite(nome, city) {
  const q = `${nome} ${city} hotel sito ufficiale`;
  try {
    const data = await serperSearch(q, { num: 8 });
    for (const o of data.organic ?? []) {
      const link = o.link ?? "";
      if (!/^https?:\/\//.test(link)) continue;
      if (/booking\.com|tripadvisor|trivago|expedia|facebook\.com/i.test(link)) continue;
      return link;
    }
  } catch (e) {
    console.warn("  Serper:", e.message);
  }
  return null;
}

async function findPlace(nome, city) {
  if (!googleKey) return null;
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": googleKey,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.location,places.websiteUri,places.googleMapsUri,places.photos",
    },
    body: JSON.stringify({
      textQuery: `${nome} ${city} Italy`,
      languageCode: "it",
      regionCode: "IT",
      maxResultCount: 3,
    }),
  });
  if (!res.ok) return null;
  return (await res.json()).places?.[0] ?? null;
}

async function downloadPhoto(photoName) {
  const mediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=900&maxWidthPx=1200`;
  const res = await fetch(mediaUrl, { headers: { "X-Goog-Api-Key": googleKey } });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  return sharp(buf).rotate().jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

async function uploadPhoto(cityName, placeName, buffer) {
  const path = `${slugify(cityName)}/${slugify(placeName)}-${randomUUID().slice(0, 8)}.jpg`;
  const { error } = await sb.storage.from(BUCKET).upload(path, buffer, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

function needsDescriptions(row) {
  const it = (row.description ?? "").trim();
  const en = (row.description_en ?? "").trim();
  return it.length < 80 || en.length < 80;
}

async function geminiItalian(hotel) {
  let prompt = buildItalianSeoPrompt(hotel);
  let text = await geminiGenerateContent({ system: prompt.system, user: prompt.user });
  let description = parseJsonField(text, "description");
  let issues = validateItalianDescription(description, hotel);
  if (issues.length) {
    prompt = buildRetryPrompt(hotel, issues, description);
    text = await geminiGenerateContent({ system: prompt.system, user: prompt.user });
    description = parseJsonField(text, "description");
    issues = validateItalianDescription(description, hotel);
    if (issues.length) throw new Error(`IT: ${issues.join("; ")}`);
  }
  return description;
}

async function scrapeBookingHints(slug) {
  const raw = bookingBySlug.get(slug);
  const url = canonicalBookingHotelUrl(raw);
  if (!url) return { amenities: [], blurb: "" };
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "text/html", "Accept-Language": "it" },
      redirect: "follow",
      signal: AbortSignal.timeout(22000),
    });
    if (!res.ok) return { amenities: [], blurb: "" };
    const html = await res.text();
    const og = html.match(/property=["']og:description["'][^>]+content=["']([^"']+)["']/i);
    const blurb = og?.[1]?.replace(/&quot;/g, '"').slice(0, 400) ?? "";
    const amenities = [];
    if (/aria condizionata|air conditioning/i.test(html)) amenities.push("aria condizionata");
    if (/wi-?fi|wifi/i.test(html)) amenities.push("Wi-Fi");
    if (/colazione|breakfast/i.test(html)) amenities.push("colazione");
    if (/parcheggio|parking/i.test(html)) amenities.push("parcheggio");
    return { amenities: [...new Set(amenities)], blurb };
  } catch {
    return { amenities: [], blurb: "" };
  }
}

function templateCopy(row, hints) {
  const hotel = {
    name: row.nome,
    city: row.city_name,
    address: row.indirizzo,
    latitude: row.lat,
    longitude: row.lng,
    confirmed_amenities: hints.amenities.length ? hints.amenities : ["Wi-Fi", "aria condizionata"],
  };
  const applied = applyBookingFirstCopy(hotel);
  if (!applied.ok) {
    throw new Error(`template copy: ${applied.issues?.join("; ")}`);
  }
  return { description: hotel.description, description_en: hotel.description_en };
}

async function geminiEnglish(hotel, italianDescription) {
  const prompt = buildEnglishSeoPrompt(hotel, italianDescription);
  const text = await geminiGenerateContent({ system: prompt.system, user: prompt.user });
  const description_en = parseJsonField(text, "description_en");
  if ((description_en ?? "").trim().split(/\s+/).length < 80) {
    throw new Error("EN troppo corta");
  }
  return description_en;
}

async function processSlug(slug) {
  const { data: row, error } = await sb.from("onboarding_hotels").select("*").eq("slug", slug).maybeSingle();
  if (error || !row) throw error ?? new Error(`slug ${slug} missing`);

  console.log(`\n=== ${slug} ===`);
  const patch = {};
  let working = { ...row };

  if (!working.website?.trim()) {
    const site = await discoverWebsite(working.nome, working.city_name);
    if (site) {
      patch.website = site;
      working.website = site;
      console.log("  website (Serper):", site);
    }
    await sleep(400);
  }

  const place = await findPlace(working.nome, working.city_name);
  if (place) {
    if (place.formattedAddress) {
      patch.indirizzo = place.formattedAddress;
      working.indirizzo = place.formattedAddress;
    }
    if (place.location?.latitude != null) {
      patch.lat = place.location.latitude;
      patch.lng = place.location.longitude;
      working.lat = patch.lat;
      working.lng = patch.lng;
    }
    if (place.googleMapsUri) patch.google_maps_url = place.googleMapsUri;
    if (place.websiteUri && !working.website) {
      patch.website = place.websiteUri;
      working.website = place.websiteUri;
    }
    if (place.id && place.id !== row.place_id) {
      const { data: clash } = await sb
        .from("onboarding_hotels")
        .select("id")
        .eq("place_id", place.id)
        .neq("id", row.id)
        .maybeSingle();
      if (!clash?.id) patch.place_id = place.id;
    }
  }

  if (!working.main_photo_url?.trim() && place?.photos?.[0]?.name && googleKey) {
    const buf = await downloadPhoto(place.photos[0].name);
    if (buf) {
      patch.main_photo_url = await uploadPhoto(working.city_name, working.nome, buf);
      working.main_photo_url = patch.main_photo_url;
      console.log("  foto Places OK");
    }
  }

  async function flushPatch() {
    if (dryRun || !Object.keys(patch).length) return;
    const { error: upErr } = await sb.from("onboarding_hotels").update({ ...patch }).eq("id", row.id);
    if (upErr) throw upErr;
    Object.assign(row, patch);
    Object.assign(working, patch);
    for (const k of Object.keys(patch)) delete patch[k];
  }

  if (!working.main_photo_url?.trim() && patch.main_photo_url) {
    await flushPatch();
  }

  if (needsDescriptions(working)) {
    if (working.lat == null || !working.indirizzo?.trim()) {
      throw new Error("geo mancante per copy SEO");
    }
    const hints = await scrapeBookingHints(slug);
    await sleep(300);
    let description;
    let description_en;
    try {
      getGeminiConfig();
      description = await geminiItalian(working);
      await sleep(DELAY);
      description_en = await geminiEnglish({ ...working, description }, description);
      console.log(`  Gemini IT/EN OK`);
    } catch (gemErr) {
      const msg = String(gemErr.message || gemErr);
      if (!/402|429|RESOURCE_EXHAUSTED|credits/i.test(msg)) throw gemErr;
      console.warn("  Gemini non disponibile, fallback template + scrape Booking");
      ({ description, description_en } = templateCopy(working, hints));
      console.log(`  Template IT ${description.length} / EN ${description_en.length} chars`);
    }
    patch.description = description;
    patch.description_en = description_en;
    working.description = description;
    working.description_en = description_en;
  } else {
    console.log("  descrizioni già OK, skip copy");
  }

  patch.seo_indexable = isOnboardingSeoIndexable({ ...row, ...working, ...patch });

  if (dryRun) {
    console.log("  [dry-run]", { seo_indexable: patch.seo_indexable, pending: { ...patch, ...working } });
    return;
  }

  await flushPatch();
  if (Object.keys(patch).length) {
    const { error: upErr } = await sb
      .from("onboarding_hotels")
      .update(patch)
      .eq("id", row.id);
    if (upErr) throw upErr;
  }
  console.log(`  Supabase OK seo_indexable=${patch.seo_indexable ?? row.seo_indexable}`);
}

async function main() {
  if (!dryRun && !googleKey) console.warn("GOOGLE_PLACES_API_KEY assente — solo Serper/Gemini");
  getGeminiConfig();
  for (const slug of targets) {
    try {
      await processSlug(slug);
    } catch (e) {
      console.error(`  ERRORE ${slug}:`, e.message || e);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});