/**
 * Import 10 luxury IT: Places (foto/coord) + Gemini IT/EN + booking URL pulita.
 *
 *   GOOGLE_PLACES_API_KEY o GOOGLE_PLACES_API_KEY_TEMP=... node scripts/import-italian-luxury-hotels.mjs
 */

import { randomUUID } from "crypto";
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import sharp from "sharp";
import { geminiGenerateContent } from "./lib/gemini-client.mjs";
import {
  buildEnglishSeoPromptStandalone,
  buildItalianSeoPrompt,
  parseJsonField,
} from "./lib/seo-description-prompt.mjs";
import {
  buildStructureSlugBase,
  isOnboardingSeoIndexable,
  resolveUniqueSlug,
} from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const DATA_FILE = resolve(__dirname, "../data/italian-luxury-hotels-booking.json");
const OUT_FILE = resolve(__dirname, "../data/italian-luxury-hotels-imported.json");
const BUCKET = "hotel-photos";
const DELAY_MS = 650;
const PHOTO_DELAY_MS = 120;

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleSearchKey =
  process.env.GOOGLE_PLACES_API_KEY_TEMP?.trim() || process.env.GOOGLE_PLACES_API_KEY?.trim();
const googlePhotosKey =
  process.env.GOOGLE_PLACES_PHOTOS_KEY?.trim() ||
  process.env.GOOGLE_PLACES_API_KEY_TEMP?.trim() ||
  process.env.GOOGLE_PLACES_API_KEY?.trim();

const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.location",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.googleMapsUri",
  "places.photos",
  "places.types",
].join(",");

const HOTEL_TYPES = new Set(["hotel", "resort_hotel", "extended_stay_hotel", "motel"]);

const { createClient } = await import("@supabase/supabase-js");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isHotelPlace(place) {
  return (place.types ?? []).some((t) => HOTEL_TYPES.has(t));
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
      maxResultCount: 8,
    }),
  });
  if (!res.ok) throw new Error(`Places search ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function downloadPhoto(photoName) {
  const mediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=900&maxWidthPx=1200`;
  const res = await fetch(mediaUrl, { headers: { "X-Goog-Api-Key": googlePhotosKey } });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) return null;
  return sharp(buf).rotate().jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

async function uploadPhoto(sb, cityName, hotelName, buffer) {
  const path = `${slugify(cityName)}/${slugify(hotelName)}-${randomUUID().slice(0, 8)}.jpg`;
  const { error } = await sb.storage.from(BUCKET).upload(path, buffer, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function attachPlacesPhotos(sb, hotel, place, maxTotal) {
  const cap = Math.max(1, Math.min(6, maxTotal));
  const galleryCap = cap - 1;
  const names = [...new Set((place.photos ?? []).map((p) => p.name).filter(Boolean))];
  if (!googlePhotosKey || !names.length) {
    return { main_photo_url: null, gallery_photo_urls: [] };
  }

  let mainPhoto = null;
  const gallery = [];
  for (let i = 0; i < names.length && (!mainPhoto || gallery.length < galleryCap); i++) {
    const buf = await downloadPhoto(names[i]);
    if (!buf) continue;
    const publicUrl = await uploadPhoto(sb, hotel.city, hotel.name, buf);
    if (!mainPhoto) {
      mainPhoto = publicUrl;
      console.log("  Foto main Places");
    } else if (gallery.length < galleryCap) {
      gallery.push(publicUrl);
      console.log(`  Galleria ${gallery.length}/${galleryCap}`);
    }
    await sleep(PHOTO_DELAY_MS);
  }
  return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
}

function scorePlaceForHotel(place, hotel) {
  let score = isHotelPlace(place) ? 30 : 0;
  const addr = (place.formattedAddress ?? "").toLowerCase();
  const city = (hotel.city ?? "").toLowerCase();
  const street = (hotel.address ?? "").split(",")[0].trim().toLowerCase();
  if (city && addr.includes(city)) score += 25;
  if (street.length > 4 && addr.includes(street)) score += 35;
  return score;
}

async function resolveFromPlaces(hotel) {
  const q = hotel.places_query || `${hotel.name} ${hotel.city}`;
  const data = await searchPlaces(q);
  const places = data.places ?? [];
  if (!places.length) throw new Error("Nessun risultato Places");
  const ranked = places
    .map((place) => ({ place, score: scorePlaceForHotel(place, hotel) }))
    .sort((a, b) => b.score - a.score);
  const pick = ranked[0].place;
  console.log(`  Places: ${pick.displayName?.text} (score ${ranked[0].score})`);
  return pick;
}

async function findExistingOnboardingRow(sb, hotel) {
  const { data: rows } = await sb
    .from("onboarding_hotels")
    .select("id, place_id, slug, main_photo_url, gallery_photo_urls")
    .eq("nome", hotel.name)
    .eq("city_name", hotel.city);
  if (!rows?.length) return null;
  return rows.find((r) => r.slug) ?? rows[0];
}

function fallbackDescriptions(hotel) {
  const closedIt = hotel.temporarily_closed
    ? " La struttura è temporaneamente chiusa: verifica riaperture su Booking o sul sito ufficiale."
    : "";
  const closedEn = hotel.temporarily_closed
    ? " The property is temporarily closed; check Booking or the official site for reopening."
    : "";
  const description = `${hotel.name} a ${hotel.city} (${hotel.address}) è tra le strutture di lusso su HotelsDrop.${closedIt} Prenotazione diretta su Booking.com senza commissioni per i viaggiatori.`;
  const description_en = `${hotel.name} in ${hotel.city} (${hotel.address}) is featured on HotelsDrop.${closedEn} Direct Booking.com reservation with no traveller commission.`;
  return { description, description_en };
}

async function generateDescriptions(hotel, slug) {
  const closedNote = hotel.temporarily_closed
    ? "La struttura è temporaneamente chiusa: menzionalo in modo sobrio in una frase, senza allarmismo."
    : "";
  const record = {
    nome: hotel.name,
    slug,
    city_name: hotel.city,
    indirizzo: hotel.address,
    lat: hotel.lat,
    lng: hotel.lng,
    website: hotel.website,
  };
  try {
    const itPrompt = buildItalianSeoPrompt(record);
    const itUser = `${itPrompt.user}\n\n${closedNote}`.trim();
    const itText = await geminiGenerateContent({ system: itPrompt.system, user: itUser });
    const description = parseJsonField(itText, "description");
    await sleep(DELAY_MS);
    const enPrompt = buildEnglishSeoPromptStandalone(record);
    const enUser = `${enPrompt.user}\n\n${closedNote}`.trim();
    const enText = await geminiGenerateContent({ system: enPrompt.system, user: enUser });
    const description_en = parseJsonField(enText, "description_en");
    return { description, description_en };
  } catch (err) {
    console.warn("  Gemini non disponibile, copy fallback:", err.message?.slice(0, 80));
    return fallbackDescriptions(hotel);
  }
}

async function loadUsedSlugs(sb) {
  const { data: slugRows } = await sb.from("onboarding_hotels").select("slug").not("slug", "is", null);
  const { data: hotelSlugRows } = await sb.from("hotel_accounts").select("slug").not("slug", "is", null);
  return new Set([
    ...(slugRows ?? []).map((r) => r.slug).filter(Boolean),
    ...(hotelSlugRows ?? []).map((r) => r.slug).filter(Boolean),
  ]);
}

function assignSlugFromUsed(nome, city_name, used) {
  const base = buildStructureSlugBase(nome, city_name);
  const slug = resolveUniqueSlug(base, used, null);
  used.add(slug);
  return slug;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  if (!googleSearchKey && !dryRun) {
    console.error("Serve GOOGLE_PLACES_API_KEY o GOOGLE_PLACES_API_KEY_TEMP");
    process.exit(1);
  }
  if (!dryRun && (!url || !serviceKey)) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const raw = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  const hotels = raw.hotels;
  const maxPhotos = raw.defaults?.max_total_photos ?? 5;
  const sb = dryRun ? null : createClient(url, serviceKey, { auth: { persistSession: false } });
  const imported = [];
  const usedSlugs = sb ? await loadUsedSlugs(sb) : new Set();

  for (let i = 0; i < hotels.length; i++) {
    const hotel = hotels[i];
    console.log(`\n[${i + 1}/${hotels.length}] ${hotel.name}`);
    if (dryRun) continue;

    const place = await resolveFromPlaces(hotel);
    const lat = place.location?.latitude ?? null;
    const lng = place.location?.longitude ?? null;
    const indirizzo = place.formattedAddress ?? hotel.address;
    const phone =
      place.nationalPhoneNumber ??
      place.internationalPhoneNumber ??
      hotel.phone ??
      null;
    const website = place.websiteUri ?? hotel.website ?? null;
    const google_maps_url = place.googleMapsUri ?? null;

    const existingRow = await findExistingOnboardingRow(sb, hotel);
    if (existingRow?.id) {
      const orphans = (
        await sb
          .from("onboarding_hotels")
          .select("id, slug")
          .eq("nome", hotel.name)
          .eq("city_name", hotel.city)
      ).data?.filter((r) => r.id !== existingRow.id && !r.slug);
      for (const orphan of orphans ?? []) {
        await sb.from("onboarding_hotels").delete().eq("id", orphan.id);
        console.log(`  Rimosso duplicato onboarding ${orphan.id}`);
      }
    }

    const baseRow = {
      place_id: place.id,
      nome: hotel.name,
      indirizzo,
      city_name: hotel.city,
      city_istat: null,
      lat,
      lng,
      google_maps_url,
      website,
      phone,
      email: null,
      description: null,
      description_en: null,
      status: "unclaimed",
    };

    let upserted;
    if (existingRow?.id) {
      const { data: placeOwner } = await sb
        .from("onboarding_hotels")
        .select("id")
        .eq("place_id", place.id)
        .maybeSingle();
      const patch = { ...baseRow };
      if (placeOwner && placeOwner.id !== existingRow.id) {
        delete patch.place_id;
      }
      const { data, error } = await sb
        .from("onboarding_hotels")
        .update(patch)
        .eq("id", existingRow.id)
        .select("id, nome, city_name, indirizzo, main_photo_url, gallery_photo_urls, slug")
        .single();
      if (error) throw error;
      upserted = data;
    } else {
      const { data, error } = await sb
        .from("onboarding_hotels")
        .upsert({ ...baseRow, main_photo_url: null, gallery_photo_urls: [] }, { onConflict: "place_id" })
        .select("id, nome, city_name, indirizzo, main_photo_url, gallery_photo_urls, slug")
        .single();
      if (error) throw error;
      upserted = data;
    }

    let photos = { main_photo_url: upserted.main_photo_url, gallery_photo_urls: upserted.gallery_photo_urls ?? [] };
    if (!photos.main_photo_url) {
      photos = await attachPlacesPhotos(sb, hotel, place, maxPhotos);
    } else {
      console.log("  Foto già presenti, skip upload");
    }
    if (!photos.main_photo_url) {
      console.warn("  Nessuna foto Places — scheda potrebbe non essere seo_indexable");
    }

    const slug =
      upserted.slug?.trim() || assignSlugFromUsed(hotel.name, hotel.city, usedSlugs);

    console.log("  Gemini IT/EN…");
    hotel.lat = lat;
    hotel.lng = lng;
    hotel.website = website;
    hotel.address = indirizzo;
    const { description, description_en } = await generateDescriptions(hotel, slug);

    const row = {
      ...photos,
      description,
      description_en,
      slug,
    };
    const seo_indexable = isOnboardingSeoIndexable({
      ...upserted,
      ...row,
      indirizzo,
      status: "unclaimed",
    });

    const { data: finalRow, error: updErr } = await sb
      .from("onboarding_hotels")
      .update({ ...row, seo_indexable })
      .eq("id", upserted.id)
      .select("id, slug, seo_indexable, main_photo_url, gallery_photo_urls")
      .single();
    if (updErr) throw updErr;

    imported.push({
      id: finalRow.id,
      slug: finalRow.slug,
      booking_com_url: hotel.booking_com_url,
      seo_indexable: finalRow.seo_indexable,
      photos: 1 + (finalRow.gallery_photo_urls?.length ?? 0),
    });
    console.log(`  Slug: ${finalRow.slug} | indexable: ${finalRow.seo_indexable}`);
    console.log(`  https://www.hotelsdrop.com/it/hotel/${finalRow.slug}`);
    if (i < hotels.length - 1) await sleep(DELAY_MS);
  }

  writeFileSync(OUT_FILE, `${JSON.stringify(imported, null, 2)}\n`);
  console.log(`\n→ ${OUT_FILE}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});