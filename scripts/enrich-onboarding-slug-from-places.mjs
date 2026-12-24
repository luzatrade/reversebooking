/**
 * Arricchisce un onboarding_hotels esistente (foto Places + seo_indexable).
 *   GOOGLE_PLACES_API_KEY=... node scripts/enrich-onboarding-slug-from-places.mjs --slug hotel-colosseum-roma-2
 */
import { randomUUID } from "crypto";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import sharp from "sharp";
import { createClient } from "@supabase/supabase-js";
import { isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const googleKey =
  process.env.GOOGLE_PLACES_API_KEY?.trim() ||
  process.env.GOOGLE_PLACES_API_KEY_TEMP?.trim() ||
  process.env.googlenew?.trim() ||
  process.env.google?.trim();

const slugArg = process.argv.find((a, i) => process.argv[i - 1] === "--slug");
const replacePlaceholder = process.argv.includes("--replace-placeholder");
if (!slugArg || !googleKey) {
  console.error(
    "Uso: GOOGLE_PLACES_API_KEY=... node scripts/enrich-onboarding-slug-from-places.mjs --slug <slug> [--replace-placeholder]",
  );
  process.exit(1);
}

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const BUCKET = "hotel-photos";
const UA = "HotelsDrop-BookingFirst/1.0 (+https://www.hotelsdrop.com)";

function slugify(v) {
  return (v ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}

async function downloadPhoto(photoName) {
  const mediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=900&maxWidthPx=1200`;
  const res = await fetch(mediaUrl, { headers: { "X-Goog-Api-Key": googleKey } });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  return sharp(buf).rotate().jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

function extractImagesFromHtml(html, baseUrl) {
  const images = [];
  for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi)) {
    images.push(m[1]);
  }
  try {
    const u = new URL(baseUrl);
    for (const m of html.matchAll(/src=["']([^"']+\.(?:jpg|jpeg|webp|png))["']/gi)) {
      const href = new URL(m[1], u).href;
      if (!/logo|icon|favicon|sprite|badge|pixel/i.test(href)) images.push(href);
    }
  } catch {
    /* ignore */
  }
  return [...new Set(images)];
}

async function downloadImageUrl(imageUrl) {
  const res = await fetch(imageUrl, {
    headers: { "User-Agent": UA, Accept: "image/*" },
    redirect: "follow",
    signal: AbortSignal.timeout(22000),
  });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  return sharp(buf).rotate().jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

/** Fallback quando Places/Booking non hanno foto (es. Places senza photo[], Booking 202 da cloud). */
async function photoFromHotelWebsite(websiteUrl) {
  if (!websiteUrl?.trim()) return null;
  const pageRes = await fetch(websiteUrl.trim(), {
    headers: { "User-Agent": UA, Accept: "text/html" },
    redirect: "follow",
    signal: AbortSignal.timeout(22000),
  });
  if (!pageRes.ok || pageRes.status === 202) return null;
  const html = await pageRes.text();
  if (html.length < 200) return null;
  const candidates = extractImagesFromHtml(html, pageRes.url);
  for (const imgUrl of candidates) {
    try {
      const buf = await downloadImageUrl(imgUrl);
      if (buf && buf.length > 8_000) return { buf, source: imgUrl };
    } catch {
      /* next */
    }
  }
  return null;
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

function regionForCity(cityName) {
  const c = (cityName ?? "").toLowerCase();
  if (/phuket|patong|thailand/.test(c)) return { regionCode: "TH", suffix: "" };
  if (/dubai|abu dhabi/.test(c)) return { regionCode: "AE", suffix: "" };
  if (/new york|manhattan|brooklyn/.test(c)) return { regionCode: "US", suffix: "" };
  if (/^london$/.test(c.trim()) || /london/.test(c)) return { regionCode: "GB", suffix: "" };
  if (/^paris$/.test(c.trim()) || /paris/.test(c)) return { regionCode: "FR", suffix: "" };
  if (/monaco|monte carlo/.test(c)) return { regionCode: "MC", suffix: "" };
  if (/maldives|dhiffushi/.test(c)) return { regionCode: "MV", suffix: "" };
  if (/madrid/.test(c)) return { regionCode: "ES", suffix: " Spain" };
  if (/narita|tokyo/.test(c)) return { regionCode: "JP", suffix: " Japan" };
  if (/makkah|mecca/.test(c)) return { regionCode: "SA", suffix: " Saudi Arabia" };
  if (/hong kong/.test(c)) return { regionCode: "HK", suffix: " Hong Kong" };
  if (/warsaw|warszawa/.test(c)) return { regionCode: "PL", suffix: " Poland" };
  if (/las vegas/.test(c)) return { regionCode: "US", suffix: " United States" };
  if (/dresden/.test(c)) return { regionCode: "DE", suffix: " Germany" };
  return { regionCode: "IT", suffix: " Italy" };
}

async function findPlace(nome, city) {
  const { regionCode, suffix } = regionForCity(city);
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": googleKey,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.location,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.photos",
    },
    body: JSON.stringify({
      textQuery: `${nome} ${city}${suffix}`.trim(),
      languageCode: regionCode === "IT" ? "it" : "en",
      regionCode,
      maxResultCount: 5,
    }),
  });
  if (!res.ok) throw new Error(`Places ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).places?.[0] ?? null;
}

async function submitIndexNow(slug) {
  const key = process.env.INDEXNOW_KEY || process.env.NEXT_PUBLIC_INDEXNOW_KEY;
  if (!key) return;
  const urls = [`https://www.hotelsdrop.com/it/hotel/${slug}`, `https://www.hotelsdrop.com/en/hotel/${slug}`];
  await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: "www.hotelsdrop.com",
      key,
      keyLocation: `https://www.hotelsdrop.com/${key}.txt`,
      urlList: urls,
    }),
  }).catch(() => {});
}

const { data: row, error } = await sb
  .from("onboarding_hotels")
  .select("*")
  .eq("slug", slugArg)
  .maybeSingle();
if (error || !row) throw error ?? new Error("Slug non trovato");

const place = await findPlace(row.nome, row.city_name);

let main_photo_url = row.main_photo_url;
const shouldReplacePhoto =
  replacePlaceholder || !main_photo_url || String(main_photo_url).includes("-placeholder-");
const photoName = place?.photos?.[0]?.name;
if (shouldReplacePhoto && photoName) {
  const buf = await downloadPhoto(photoName);
  if (buf) {
    main_photo_url = await uploadPhoto(row.city_name, place.displayName?.text ?? row.nome, buf);
    console.log("Foto Places caricata");
  }
}
if (
  shouldReplacePhoto &&
  (!main_photo_url || String(main_photo_url).includes("-placeholder-"))
) {
  const site = row.website?.trim() || place?.websiteUri?.trim();
  const scraped = await photoFromHotelWebsite(site);
  if (scraped?.buf) {
    main_photo_url = await uploadPhoto(row.city_name, row.nome, scraped.buf);
    console.log("Foto da sito ufficiale:", scraped.source.slice(0, 80));
  }
}

if (!place && !main_photo_url) {
  throw new Error("Nessun risultato Places e nessuna foto da sito");
}

const patch = {
  indirizzo: place?.formattedAddress ?? row.indirizzo,
  lat: place?.location?.latitude ?? row.lat,
  lng: place?.location?.longitude ?? row.lng,
  google_maps_url: place?.googleMapsUri ?? row.google_maps_url,
  website: place?.websiteUri ?? row.website,
  phone: place?.nationalPhoneNumber ?? row.phone,
  main_photo_url,
  gallery_photo_urls: row.gallery_photo_urls?.length ? row.gallery_photo_urls : [],
};

const seo_indexable = isOnboardingSeoIndexable({ ...row, ...patch });
patch.seo_indexable = seo_indexable;

if (place?.id) {
  const existingPlace = await sb
    .from("onboarding_hotels")
    .select("id")
    .eq("place_id", place.id)
    .neq("id", row.id)
    .maybeSingle();
  if (!existingPlace.data?.id) patch.place_id = place.id;
}

const { data: updated, error: upErr } = await sb
  .from("onboarding_hotels")
  .update(patch)
  .eq("id", row.id)
  .select("slug,seo_indexable,main_photo_url,indirizzo")
  .single();
if (upErr) throw upErr;

console.log(JSON.stringify(updated, null, 2));
if (seo_indexable) await submitIndexNow(slugArg);
console.log(`https://www.hotelsdrop.com/it/hotel/${slugArg}`);