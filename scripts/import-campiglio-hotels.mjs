/**
 * Import batch 10 hotel Madonna di Campiglio:
 * onboarding + foto sito ufficiale + copy SEO + seo_indexable + IndexNow.
 *
 *   node scripts/import-campiglio-hotels.mjs
 *   node scripts/import-campiglio-hotels.mjs --dry-run
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { downloadResizeJpeg, storagePathForHotel } from "./lib/wikimedia-photos.mjs";
import { isOnboardingSeoIndexable, resolveUniqueSlug, buildStructureSlugBase } from "./lib/seo-slug.mjs";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return process.argv[idx + 1];
  }
  return null;
}

const dataArg = argValue("--file");
const DATA_FILE = dataArg
  ? resolve(process.cwd(), dataArg)
  : resolve(__dirname, "../data/madonna-di-campiglio-hotels.json");
const OUT_FILE = dataArg
  ? DATA_FILE.replace(/\.json$/i, "-imported.json")
  : resolve(__dirname, "../data/madonna-di-campiglio-hotels-imported.json");
const MAP_PATH = resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts");
const BUCKET = "hotel-photos";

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
    if (/^data:|logo|icon|sprite|flag|facebook\.com\/tr|dummy\.png/i.test(src)) continue;
    const buf = await downloadResizeJpeg(src);
    if (!buf) {
      console.warn(`  Foto skip (download): ${src.slice(0, 90)}`);
      continue;
    }
    const publicUrl = await uploadPhoto(sb, hotel.city, hotel.name, buf);
    if (!mainPhoto) {
      mainPhoto = publicUrl;
      console.log("  Foto main");
    } else {
      gallery.push(publicUrl);
      console.log(`  Galleria ${gallery.length}/${galleryCap}`);
    }
    await sleep(200);
  }

  return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
}

async function loadUsedSlugs(sb) {
  const { data: slugRows } = await sb.from("onboarding_hotels").select("slug").not("slug", "is", null);
  const { data: hotelSlugRows } = await sb.from("hotel_accounts").select("slug").not("slug", "is", null);
  return new Set([
    ...(slugRows ?? []).map((r) => r.slug).filter(Boolean),
    ...(hotelSlugRows ?? []).map((r) => r.slug).filter(Boolean),
  ]);
}

function pickSlug(hotel, used) {
  const preferred = hotel.slug?.trim() || null;
  if (preferred && !used.has(preferred)) {
    used.add(preferred);
    return preferred;
  }
  const base = buildStructureSlugBase(hotel.name, hotel.city);
  const slug = resolveUniqueSlug(base, used, null);
  used.add(slug);
  return slug;
}

async function submitIndexNow(slugs) {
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
  const urls = slugs.flatMap((slug) => [`${origin}/it/hotel/${slug}`, `${origin}/en/hotel/${slug}`]);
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
  console.log(`IndexNow ${res.status} (${urls.length} URL)`);
  return { status: res.status, urls };
}

function patchBookingMap(entries) {
  let source = readFileSync(MAP_PATH, "utf8");
  const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const cleanStart = source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS");
  const mapEnd = source.indexOf("\n};", mapStart);
  const setStart = source.indexOf("new Set([", cleanStart);
  const setEnd = source.indexOf("]);", setStart);
  if (mapStart < 0 || cleanStart < 0 || mapEnd < 0 || setStart < 0 || setEnd < 0) {
    throw new Error("Non trovo BOOKING_HOTEL_URL_BY_SLUG / BOOKING_CLEAN_IT_AFFILIATE_SLUGS");
  }

  const existing = new Set();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
  let m;
  while ((m = re.exec(source.slice(mapStart, mapEnd)))) existing.add(m[1]);
  const existingClean = new Set(
    [...source.slice(setStart, setEnd).matchAll(/"([^"]+)"/g)].map((x) => x[1]),
  );

  const added = [];
  const mapLines = [];
  const cleanLines = [];
  for (const row of entries) {
    const canonical = canonicalBookingHotelUrl(row.booking_com_url);
    if (!canonical || !row.slug) continue;
    if (!existing.has(row.slug)) {
      existing.add(row.slug);
      mapLines.push(`  "${row.slug}":\n    "${canonical}",`);
      added.push(row.slug);
    }
    if (!existingClean.has(row.slug)) {
      existingClean.add(row.slug);
      cleanLines.push(`  "${row.slug}",`);
    }
  }

  if (!mapLines.length && !cleanLines.length) return added;

  if (mapLines.length) {
    source = `${source.slice(0, mapEnd)}\n${mapLines.join("\n")}${source.slice(mapEnd)}`;
  }
  if (cleanLines.length) {
    const nextSetEnd = source.indexOf("]);", source.indexOf("new Set([", source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS")));
    source = `${source.slice(0, nextSetEnd)}${cleanLines.join("\n")}\n${source.slice(nextSetEnd)}`;
  }
  const batchNote = dataArg?.includes("batch2")
    ? " * Madonna di Campiglio batch 2: data/madonna-di-campiglio-hotels-batch2.json."
    : " * Madonna di Campiglio (10 hotel): data/madonna-di-campiglio-hotels.json.";
  if (!source.includes(batchNote.trim().slice(2))) {
    const anchor = " * Alpen Suite Hotel: data/alpen-suite-hotel.json (URL Booking fornito).";
    if (source.includes(anchor) && !source.includes(batchNote.trim().slice(2))) {
      source = source.replace(anchor, `${anchor}\n${batchNote}`);
    }
  }

  writeFileSync(MAP_PATH, source);
  return added;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const raw = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  const hotels = raw.hotels;
  console.log(`Batch Campiglio: ${hotels.length} hotel`);
  if (dryRun) {
    for (const [i, hotel] of hotels.entries()) {
      console.log(`${i + 1}. ${hotel.name} — ${hotel.slug} — ${hotel.booking_com_url}`);
    }
    return;
  }
  if (!url || !serviceKey) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });
  const usedSlugs = await loadUsedSlugs(sb);
  const imported = [];

  for (const [i, hotel] of hotels.entries()) {
    console.log(`\n[${i + 1}/${hotels.length}] ${hotel.name}`);
    const place_id = placeId(hotel.name, hotel.city);
    const baseRow = {
      place_id,
      nome: hotel.name,
      indirizzo: hotel.address,
      city_name: hotel.city,
      city_istat: hotel.city_istat ?? raw.defaults.city_istat,
      lat: hotel.latitude,
      lng: hotel.longitude,
      google_maps_url: mapsUrl(hotel.name, hotel.latitude, hotel.longitude),
      website: hotel.website,
      phone: hotel.phone,
      email: hotel.email,
      description: hotel.description,
      description_en: hotel.description_en,
      status: "unclaimed",
    };

    const { data: existing } = await sb
      .from("onboarding_hotels")
      .select("id, slug, main_photo_url, gallery_photo_urls")
      .eq("place_id", place_id)
      .maybeSingle();

    let upserted;
    if (existing?.id) {
      const { data, error } = await sb
        .from("onboarding_hotels")
        .update(baseRow)
        .eq("id", existing.id)
        .select("id, nome, city_name, indirizzo, slug, main_photo_url, gallery_photo_urls, status")
        .single();
      if (error) throw error;
      upserted = data;
    } else {
      const { data, error } = await sb
        .from("onboarding_hotels")
        .upsert(
          { ...baseRow, main_photo_url: null, gallery_photo_urls: [] },
          { onConflict: "place_id" },
        )
        .select("id, nome, city_name, indirizzo, slug, main_photo_url, gallery_photo_urls, status")
        .single();
      if (error) throw error;
      upserted = data;
    }
    console.log(`  id ${upserted.id}`);

    const photos = await attachOfficialPhotos(sb, hotel, upserted);
    const slug = upserted.slug?.trim() || pickSlug(hotel, usedSlugs);
    const seo_indexable = isOnboardingSeoIndexable({
      ...upserted,
      ...photos,
      nome: hotel.name,
      city_name: hotel.city,
      indirizzo: hotel.address,
      description: hotel.description,
      description_en: hotel.description_en,
      status: "unclaimed",
    });

    const { data: finalRow, error: updErr } = await sb
      .from("onboarding_hotels")
      .update({
        ...photos,
        slug,
        description: hotel.description,
        description_en: hotel.description_en,
        seo_indexable,
        city_istat: hotel.city_istat ?? raw.defaults.city_istat,
        email: hotel.email,
        phone: hotel.phone,
        website: hotel.website,
        lat: hotel.latitude,
        lng: hotel.longitude,
        indirizzo: hotel.address,
      })
      .eq("id", upserted.id)
      .select(
        "id, slug, nome, city_name, indirizzo, seo_indexable, main_photo_url, gallery_photo_urls, email, website",
      )
      .single();
    if (updErr) throw updErr;

    imported.push({
      id: finalRow.id,
      slug: finalRow.slug,
      nome: finalRow.nome,
      booking_com_url: hotel.booking_com_url,
      seo_indexable: finalRow.seo_indexable,
      photos: 1 + (finalRow.gallery_photo_urls?.length ?? 0),
      hotelsdrop_url_it: `https://www.hotelsdrop.com/it/hotel/${finalRow.slug}`,
      hotelsdrop_url_en: `https://www.hotelsdrop.com/en/hotel/${finalRow.slug}`,
    });
    console.log(`  slug ${finalRow.slug} | indexable ${finalRow.seo_indexable} | foto ${imported.at(-1).photos}`);
    await sleep(250);
  }

  const indexnow = await submitIndexNow(imported.map((r) => r.slug));
  const addedSlugs = patchBookingMap(imported);
  console.log(`Mappa Booking +${addedSlugs.length}: ${addedSlugs.join(", ") || "(nessuna nuova)"}`);

  const out = { imported, indexnow };
  writeFileSync(OUT_FILE, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`\n→ ${OUT_FILE}`);
  console.log(JSON.stringify(imported, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
