/**
 * Import 10 hotel iconici: onboarding + max 5 foto Wikimedia + descrizioni Gemini IT/EN.
 *
 *   node scripts/import-iconic-luxury-hotels.mjs
 *   node scripts/import-iconic-luxury-hotels.mjs --dry-run
 */

import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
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
import {
  discoverWikimediaImageUrls,
  downloadResizeJpeg,
  storagePathForHotel,
} from "./lib/wikimedia-photos.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const DATA_FILE = resolve(__dirname, "../data/iconic-luxury-hotels-booking.json");
const COPY_FILE = resolve(__dirname, "../data/iconic-luxury-hotel-copy.json");
const BUCKET = "hotel-photos";
const DELAY_MS = 600;

const { createClient } = await import("@supabase/supabase-js");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function slugifyManual(name, city) {
  return `manual:${(name + "-" + city).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function mapsUrl(name, lat, lng) {
  const q = encodeURIComponent(`${name} ${lat},${lng}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

async function uploadPhoto(sb, cityName, hotelName, buffer) {
  const path = storagePathForHotel(cityName, hotelName);
  const { error } = await sb.storage.from(BUCKET).upload(path, buffer, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function attachPhotos(sb, hotel, row, maxTotal) {
  const cap = Math.max(1, Math.min(6, maxTotal));
  const galleryCap = cap - 1;
  const existingGallery = Array.isArray(row.gallery_photo_urls) ? row.gallery_photo_urls : [];
  if (row.main_photo_url && existingGallery.length >= galleryCap) {
    return { main_photo_url: row.main_photo_url, gallery_photo_urls: existingGallery };
  }
  const queries = [hotel.wikimedia_search, `${hotel.name} ${hotel.city} hotel`].filter(Boolean);
  const seen = new Set();
  const imageUrls = [];

  for (const q of queries) {
    if (imageUrls.length >= cap) break;
    const found = await discoverWikimediaImageUrls(q, cap - imageUrls.length);
    for (const u of found) {
      if (seen.has(u)) continue;
      seen.add(u);
      imageUrls.push(u);
      if (imageUrls.length >= cap) break;
    }
  }

  let mainPhoto = row.main_photo_url;
  const gallery = Array.isArray(row.gallery_photo_urls) ? [...row.gallery_photo_urls] : [];

  for (const [i, src] of imageUrls.entries()) {
    const buf = await downloadResizeJpeg(src);
    if (!buf) continue;
    const publicUrl = await uploadPhoto(sb, hotel.city, hotel.name, buf);
    if (!mainPhoto) {
      mainPhoto = publicUrl;
      console.log(`  Foto main Wikimedia`);
    } else if (gallery.length < galleryCap) {
      gallery.push(publicUrl);
      console.log(`  Galleria ${gallery.length}/${galleryCap}`);
    }
    await sleep(200);
  }

  return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
}

async function generateDescriptions(hotel, slug, staticCopy) {
  const canned = staticCopy[hotel.name];
  if (canned?.description?.trim() && canned?.description_en?.trim()) {
    return {
      description: canned.description.trim(),
      description_en: canned.description_en.trim(),
    };
  }

  const record = {
    nome: hotel.name,
    slug,
    city_name: hotel.city,
    indirizzo: hotel.address,
    lat: hotel.lat,
    lng: hotel.lng,
    website: hotel.website,
  };
  const itPrompt = buildItalianSeoPrompt(record);
  const itText = await geminiGenerateContent({ system: itPrompt.system, user: itPrompt.user });
  const description = parseJsonField(itText, "description");
  await sleep(DELAY_MS);
  const enPrompt = buildEnglishSeoPromptStandalone(record);
  const enText = await geminiGenerateContent({ system: enPrompt.system, user: enPrompt.user });
  const description_en = parseJsonField(enText, "description_en");
  return { description, description_en };
}

async function assignSlug(sb, record) {
  const { data: slugRows } = await sb.from("onboarding_hotels").select("slug").not("slug", "is", null);
  const { data: hotelSlugRows } = await sb.from("hotel_accounts").select("slug").not("slug", "is", null);
  const used = new Set([
    ...(slugRows ?? []).map((r) => r.slug).filter(Boolean),
    ...(hotelSlugRows ?? []).map((r) => r.slug).filter(Boolean),
  ]);
  const base = buildStructureSlugBase(record.nome, record.city_name);
  const slug = resolveUniqueSlug(base, used, null);
  const seo_indexable = isOnboardingSeoIndexable({ ...record, slug });
  await sb.from("onboarding_hotels").update({ slug, seo_indexable }).eq("id", record.id);
  return { slug, seo_indexable };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const raw = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  const staticCopy = JSON.parse(readFileSync(COPY_FILE, "utf8"));
  const hotels = raw.hotels;
  const maxPhotos = raw.defaults?.max_total_photos ?? 5;

  if (!dryRun && (!url || !serviceKey)) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const sb = dryRun ? null : createClient(url, serviceKey, { auth: { persistSession: false } });
  const imported = [];

  for (let i = 0; i < hotels.length; i++) {
    const hotel = hotels[i];
    console.log(`\n[${i + 1}/${hotels.length}] ${hotel.name} (${hotel.city})`);
    if (dryRun) continue;

    const place_id = slugifyManual(hotel.name, hotel.city);
    const baseRow = {
      place_id,
      nome: hotel.name,
      indirizzo: hotel.address,
      city_name: hotel.city,
      city_istat: null,
      lat: hotel.lat,
      lng: hotel.lng,
      google_maps_url: mapsUrl(hotel.name, hotel.lat, hotel.lng),
      website: hotel.website ?? null,
      phone: hotel.phone ?? null,
      email: null,
      description: null,
      description_en: null,
      main_photo_url: null,
      gallery_photo_urls: [],
      status: "unclaimed",
    };

    const { data: upserted, error } = await sb
      .from("onboarding_hotels")
      .upsert(baseRow, { onConflict: "place_id" })
      .select("id, nome, city_name, indirizzo, main_photo_url, gallery_photo_urls")
      .single();
    if (error) throw error;

    const photos = await attachPhotos(sb, hotel, upserted, maxPhotos);
    const { slug } = await assignSlug(sb, { ...upserted, ...photos, status: "unclaimed" });

    console.log("  Descrizioni IT/EN…");
    const { description, description_en } = await generateDescriptions(hotel, slug, staticCopy);

    const { data: finalRow, error: updErr } = await sb
      .from("onboarding_hotels")
      .update({
        ...photos,
        description,
        description_en,
      })
      .eq("id", upserted.id)
      .select("id, nome, slug, seo_indexable, main_photo_url, gallery_photo_urls")
      .single();
    if (updErr) throw updErr;

    const seo_indexable = isOnboardingSeoIndexable({ ...finalRow, indirizzo: hotel.address, description, description_en, status: "unclaimed" });
    await sb.from("onboarding_hotels").update({ seo_indexable }).eq("id", upserted.id);

    imported.push({
      id: finalRow.id,
      slug: finalRow.slug,
      booking_com_url: hotel.booking_com_url,
      seo_indexable,
      photos: 1 + (finalRow.gallery_photo_urls?.length ?? 0),
    });
    console.log(`  Slug: ${finalRow.slug} | SEO indexable: ${seo_indexable}`);
    console.log(`  https://www.hotelsdrop.com/it/hotel/${finalRow.slug}`);
    if (i < hotels.length - 1) await sleep(DELAY_MS);
  }

  const outPath = resolve(__dirname, "../data/iconic-luxury-hotels-imported.json");
  writeFileSync(outPath, `${JSON.stringify(imported, null, 2)}\n`);
  console.log(`\nRiepilogo → ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});