/**
 * Import end-to-end Alpen Suite Hotel (Madonna di Campiglio):
 * onboarding + foto sito ufficiale + Gemini IT/EN + seo_indexable.
 *
 *   node scripts/import-alpen-suite-hotel.mjs
 *   node scripts/import-alpen-suite-hotel.mjs --dry-run
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { geminiGenerateContent } from "./lib/gemini-client.mjs";
import {
  buildEnglishSeoPrompt,
  buildItalianSeoPrompt,
  buildRetryPrompt,
  parseJsonField,
  validateItalianDescription,
} from "./lib/seo-description-prompt.mjs";
import {
  buildStructureSlugBase,
  isOnboardingSeoIndexable,
  resolveUniqueSlug,
} from "./lib/seo-slug.mjs";
import { downloadResizeJpeg, storagePathForHotel } from "./lib/wikimedia-photos.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const DATA_FILE = resolve(__dirname, "../data/alpen-suite-hotel.json");
const OUT_FILE = resolve(__dirname, "../data/alpen-suite-hotel-imported.json");
const BUCKET = "hotel-photos";
const DELAY_MS = 500;

const { createClient } = await import("@supabase/supabase-js");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function mapsUrl(name, lat, lng) {
  const q = encodeURIComponent(`${name} ${lat},${lng}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function placeId(name, city) {
  return `manual:${(name + "-" + city).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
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

async function attachOfficialPhotos(sb, hotel, row) {
  const cap = 5;
  const galleryCap = cap - 1;
  let mainPhoto = row.main_photo_url;
  const gallery = Array.isArray(row.gallery_photo_urls) ? [...row.gallery_photo_urls] : [];
  if (mainPhoto && gallery.length >= galleryCap) {
    console.log("  Foto già presenti, skip download");
    return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
  }

  for (const src of hotel.photo_urls ?? []) {
    if (mainPhoto && gallery.length >= galleryCap) break;
    const buf = await downloadResizeJpeg(src);
    if (!buf) {
      console.warn(`  Foto skip (download): ${src.slice(0, 80)}`);
      continue;
    }
    const publicUrl = await uploadPhoto(sb, hotel.city, hotel.name, buf);
    if (!mainPhoto) {
      mainPhoto = publicUrl;
      console.log("  Foto main (sito ufficiale)");
    } else {
      gallery.push(publicUrl);
      console.log(`  Galleria ${gallery.length}/${galleryCap}`);
    }
    await sleep(200);
  }

  return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
}

async function generateDescriptions(hotel, slug) {
  const record = {
    nome: hotel.name,
    slug,
    city_name: hotel.city,
    indirizzo: hotel.address,
    lat: hotel.latitude,
    lng: hotel.longitude,
    website: hotel.website,
  };
  const itPrompt = buildItalianSeoPrompt(record);
  itPrompt.user += `\nServizi confermati dal sito ufficiale: ${(hotel.confirmed_amenities ?? []).join(", ")}.`;
  itPrompt.user += "\nPuoi citare solo questi servizi confermati (piscina, spa, ristorante, shuttle, parcheggio).";

  let description = null;
  let lastText = "";
  for (let attempt = 0; attempt <= 2; attempt++) {
    const prompt =
      attempt === 0
        ? itPrompt
        : buildRetryPrompt(record, validateItalianDescription(lastText, record), lastText);
    const raw = await geminiGenerateContent({ system: prompt.system, user: prompt.user });
    lastText = parseJsonField(raw, "description") ?? "";
    const issues = validateItalianDescription(lastText, record);
    if (!issues.length) {
      description = lastText.trim();
      break;
    }
    console.warn(`  Gemini IT retry ${attempt + 1}: ${issues.join("; ")}`);
    description = lastText.trim();
    await sleep(DELAY_MS);
  }
  if (!description) throw new Error("Descrizione IT non generata");

  await sleep(DELAY_MS);
  const enPrompt = buildEnglishSeoPrompt(record, description);
  const enRaw = await geminiGenerateContent({ system: enPrompt.system, user: enPrompt.user });
  const description_en = parseJsonField(enRaw, "description_en");
  if (!description_en) throw new Error("Descrizione EN non generata");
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
  const slug = resolveUniqueSlug(base, used, record.slug ?? null);
  return slug;
}

async function submitIndexNow(slug) {
  const origin = "https://www.hotelsdrop.com";
  let key = process.env.INDEXNOW_API_KEY?.trim();
  if (!key) {
    try {
      key = readFileSync(resolve(__dirname, "../public/6cfc69986d924392bf34861a5187da1d.txt"), "utf8").trim();
    } catch {
      key = null;
    }
  }
  if (!key) {
    console.warn("IndexNow skip: chiave assente");
    return { skipped: true };
  }
  const urls = [`${origin}/it/hotel/${slug}`, `${origin}/en/hotel/${slug}`];
  const body = JSON.stringify({
    host: "www.hotelsdrop.com",
    key,
    keyLocation: `${origin}/${key}.txt`,
    urlList: urls,
  });
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body,
  });
  console.log(`  IndexNow ${res.status} → ${urls.join(", ")}`);
  return { status: res.status, urls };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const hotel = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  console.log(`${hotel.name} — ${hotel.city}`);
  console.log(`Booking: ${hotel.booking_com_url}`);
  if (dryRun) return;

  if (!url || !serviceKey) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }
  if (!process.env.GEMINI_API_KEY?.trim()) {
    console.error("Serve GEMINI_API_KEY");
    process.exit(1);
  }

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });
  const place_id = placeId(hotel.name, hotel.city);

  const baseRow = {
    place_id,
    nome: hotel.name,
    indirizzo: hotel.address,
    city_name: hotel.city,
    city_istat: hotel.city_istat,
    lat: hotel.latitude,
    lng: hotel.longitude,
    google_maps_url: mapsUrl(hotel.name, hotel.latitude, hotel.longitude),
    website: hotel.website,
    phone: hotel.phone,
    email: hotel.email,
    description: null,
    description_en: null,
    main_photo_url: null,
    gallery_photo_urls: [],
    status: "unclaimed",
  };

  const { data: upserted, error } = await sb
    .from("onboarding_hotels")
    .upsert(baseRow, { onConflict: "place_id" })
    .select("id, nome, city_name, indirizzo, slug, main_photo_url, gallery_photo_urls, status")
    .single();
  if (error) throw error;
  console.log(`  id ${upserted.id}`);

  const photos = await attachOfficialPhotos(sb, hotel, upserted);
  const slug = await assignSlug(sb, { ...upserted, ...photos });
  const { error: persistErr } = await sb
    .from("onboarding_hotels")
    .update({
      ...photos,
      slug,
      city_istat: hotel.city_istat,
      email: hotel.email,
      phone: hotel.phone,
      website: hotel.website,
    })
    .eq("id", upserted.id);
  if (persistErr) throw persistErr;
  console.log(`  slug ${slug} (foto salvate)`);
  console.log("  Descrizioni Gemini IT/EN…");
  const { description, description_en } = await generateDescriptions(hotel, slug);

  const seoRecord = {
    ...upserted,
    ...photos,
    nome: hotel.name,
    city_name: hotel.city,
    indirizzo: hotel.address,
    description,
    description_en,
    status: "unclaimed",
  };
  const seo_indexable = isOnboardingSeoIndexable(seoRecord);

  const { data: finalRow, error: updErr } = await sb
    .from("onboarding_hotels")
    .update({
      ...photos,
      slug,
      description,
      description_en,
      seo_indexable,
      city_istat: hotel.city_istat,
      email: hotel.email,
      phone: hotel.phone,
      website: hotel.website,
    })
    .eq("id", upserted.id)
    .select(
      "id, slug, nome, city_name, indirizzo, seo_indexable, main_photo_url, gallery_photo_urls, email, website",
    )
    .single();
  if (updErr) throw updErr;

  const indexnow = await submitIndexNow(slug);
  const out = {
    id: finalRow.id,
    slug: finalRow.slug,
    booking_com_url: hotel.booking_com_url,
    seo_indexable: finalRow.seo_indexable,
    photos: 1 + (finalRow.gallery_photo_urls?.length ?? 0),
    hotelsdrop_url_it: `https://www.hotelsdrop.com/it/hotel/${finalRow.slug}`,
    hotelsdrop_url_en: `https://www.hotelsdrop.com/en/hotel/${finalRow.slug}`,
    indexnow,
  };
  writeFileSync(OUT_FILE, `${JSON.stringify(out, null, 2)}\n`);
  console.log(JSON.stringify(out, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
