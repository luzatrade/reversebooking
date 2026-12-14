/**
 * Booking-First — import dataset → Supabase, foto, IndexNow, mappa CJ.
 * Vedi docs/booking-first-pipeline.md
 *
 *   node scripts/import-urban-hotels.mjs --file data/urban-3star-30/roma-dataset.json
 *   node scripts/import-urban-hotels.mjs --file ... --limit 5
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { downloadResizeJpeg, storagePathForHotel } from "./lib/wikimedia-photos.mjs";
import { isOnboardingSeoIndexable, resolveUniqueSlug, buildStructureSlugBase } from "./lib/seo-slug.mjs";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import { createCjDeepLinkForBookingPropertyUrl } from "./lib/cj-property-deep-link.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
const limit = Number(argValue("--limit") ?? "0");
const DATA_FILE = dataFile ? resolve(process.cwd(), dataFile) : null;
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

function placeId(hotel) {
  if (hotel.place_id?.trim()) return hotel.place_id.replace(/^places\//, "");
  return `manual:${(hotel.name + "-" + hotel.city).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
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

async function attachPhotos(sb, hotel, row, cityIstat) {
  const cap = 5;
  const galleryCap = cap - 1;
  let mainPhoto = row.main_photo_url;
  const gallery = Array.isArray(row.gallery_photo_urls) ? [...row.gallery_photo_urls] : [];
  if (mainPhoto && gallery.length >= galleryCap) {
    return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
  }

  for (const src of hotel.photo_urls ?? []) {
    if (mainPhoto && gallery.length >= galleryCap) break;
    if (/^data:|logo|icon|sprite|flag|facebook\.com\/tr|dummy\.png/i.test(src)) continue;
    const buf = await downloadResizeJpeg(src);
    if (!buf) continue;
    const publicUrl = await uploadPhoto(sb, hotel.city, hotel.name, buf);
    if (!mainPhoto) mainPhoto = publicUrl;
    else gallery.push(publicUrl);
    await sleep(180);
  }

  if (!mainPhoto) {
    const { downloadPlaceholderBuffer, uploadPlaceholderPhoto } = await import("./lib/onboarding-placeholder-photo.mjs");
    const buffer = await downloadPlaceholderBuffer(hotel.city, cityIstat ?? null);
    mainPhoto = await uploadPlaceholderPhoto(sb, hotel.city, hotel.name, buffer);
    console.log("  Foto placeholder città");
  }

  return { main_photo_url: mainPhoto, gallery_photo_urls: gallery };
}

async function loadUsedSlugs(sb) {
  const used = new Set();
  for (const table of ["onboarding_hotels", "hotel_accounts"]) {
    let from = 0;
    while (true) {
      const { data, error } = await sb
        .from(table)
        .select("slug")
        .not("slug", "is", null)
        .range(from, from + 999);
      if (error) throw error;
      for (const row of data ?? []) {
        if (row.slug) used.add(row.slug);
      }
      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }
  return used;
}

function pickSlug(hotel, used) {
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
  if (!key) return { skipped: true };
  const urls = slugs.flatMap((slug) => [`${origin}/it/hotel/${slug}`, `${origin}/en/hotel/${slug}`]);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "www.hotelsdrop.com",
      key,
      keyLocation: `${origin}/${key}.txt`,
      urlList: urls,
    }),
  });
  console.log(`IndexNow ${res.status} (${urls.length} URL)`);
  return { status: res.status };
}

function patchBookingMap(entries) {
  let source = readFileSync(MAP_PATH, "utf8");
  const mapStart = source.indexOf("export const BOOKING_HOTEL_URL_BY_SLUG");
  const mapEnd = source.indexOf("\n};", mapStart);
  const setStart = source.indexOf("new Set([", source.indexOf("export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS"));
  const setEnd = source.indexOf("]);", setStart);
  if (mapStart < 0 || mapEnd < 0 || setStart < 0 || setEnd < 0) throw new Error("Mappa affiliate non trovata");

  const existing = new Set();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)",/g;
  let m;
  while ((m = re.exec(source.slice(mapStart, mapEnd)))) existing.add(m[1]);
  const existingClean = new Set([...source.slice(setStart, setEnd).matchAll(/"([^"]+)"/g)].map((x) => x[1]));

  const mapLines = [];
  const cleanLines = [];
  const added = [];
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
  const note = " * Urban 3★ centro (10×30): data/urban-3star-30/*-dataset.json.";
  if (!source.includes(note.trim().slice(2))) {
    const anchor = " * Urban per-city batch:";
    if (source.includes(anchor)) {
      source = source.replace(anchor, `${note}\n${anchor}`);
    }
  }
  writeFileSync(MAP_PATH, source);
  return added;
}

async function resolveCityIstat(sb, cityName) {
  const { data } = await sb.from("comuni_italiani").select("codice_istat").ilike("nome", cityName).maybeSingle();
  return data?.codice_istat ?? null;
}

async function main() {
  if (!DATA_FILE) {
    console.error("Serve --file data/urban-3star-30/<city>-dataset.json");
    process.exit(1);
  }
  const raw = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  const target = raw.target ?? 30;
  const candidates = (raw.hotels ?? []).filter(
    (h) =>
      !h.imported &&
      !h.skipped &&
      h.booking_com_url &&
      h.description &&
      h.latitude != null &&
      h.longitude != null &&
      h.address,
  );
  const hotels = limit > 0 ? candidates.slice(0, limit) : candidates.slice(0, target);
  console.log(`Import urban: ${hotels.length} hotel (${raw.city})`);
  if (!hotels.length) return;
  if (!url || !serviceKey) process.exit(1);

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });
  const usedSlugs = await loadUsedSlugs(sb);
  const defaultCityIstat =
    raw.city && raw.city !== "mixed" ? await resolveCityIstat(sb, raw.city) : null;
  const imported = [];

  for (const [i, hotel] of hotels.entries()) {
    console.log(`\n[${i + 1}/${hotels.length}] ${hotel.name}`);
    const cityIstat =
      (await resolveCityIstat(sb, hotel.city)) ?? defaultCityIstat;
    const pid = placeId(hotel);
    const baseRow = {
      place_id: pid,
      nome: hotel.name,
      indirizzo: hotel.address,
      city_name: hotel.city,
      city_istat: cityIstat,
      lat: hotel.latitude,
      lng: hotel.longitude,
      google_maps_url: mapsUrl(hotel.name, hotel.latitude, hotel.longitude),
      website: hotel.website ?? null,
      phone: hotel.phone ?? null,
      email: hotel.email ?? null,
      description: hotel.description,
      description_en: hotel.description_en,
      status: "unclaimed",
    };

    const { data: existing } = await sb
      .from("onboarding_hotels")
      .select("id, slug, main_photo_url, gallery_photo_urls")
      .eq("place_id", pid)
      .maybeSingle();

    let upserted;
    if (existing?.id) {
      const { data, error } = await sb
        .from("onboarding_hotels")
        .update(baseRow)
        .eq("id", existing.id)
        .select("id, slug, main_photo_url, gallery_photo_urls, nome, city_name, indirizzo, status")
        .single();
      if (error) throw error;
      upserted = data;
    } else {
      const { data, error } = await sb
        .from("onboarding_hotels")
        .upsert({ ...baseRow, main_photo_url: null, gallery_photo_urls: [] }, { onConflict: "place_id" })
        .select("id, slug, main_photo_url, gallery_photo_urls, nome, city_name, indirizzo, status")
        .single();
      if (error) throw error;
      upserted = data;
    }

    const photos = await attachPhotos(sb, hotel, upserted, cityIstat);
  const baseForSlug = buildStructureSlugBase(hotel.name, hotel.city);
    let slug =
      existing?.slug?.trim() && existing.slug.length > 3
        ? existing.slug.trim()
        : resolveUniqueSlug(baseForSlug, usedSlugs, null);
    usedSlugs.add(slug);
    const seo_indexable = isOnboardingSeoIndexable({
      ...upserted,
      ...photos,
      ...baseRow,
    });

    const { data: finalRow, error: updErr } = await sb
      .from("onboarding_hotels")
      .update({ ...photos, slug, seo_indexable })
      .eq("id", upserted.id)
      .select("id, slug, seo_indexable, main_photo_url, gallery_photo_urls")
      .single();
    if (updErr) throw updErr;

    imported.push({
      slug: finalRow.slug,
      booking_com_url: hotel.booking_com_url,
      seo_indexable: finalRow.seo_indexable,
    });
    hotel.imported = true;
    hotel.slug = finalRow.slug;
    console.log(`  slug ${finalRow.slug} indexable=${finalRow.seo_indexable}`);
    await sleep(200);
  }

  writeFileSync(DATA_FILE, `${JSON.stringify(raw, null, 2)}\n`);

  if (imported.length) {
    await submitIndexNow(imported.map((r) => r.slug));
    const added = patchBookingMap(imported);
    console.log(`Mappa +${added.length} slug`);

    const requireCjApi = !process.argv.includes("--skip-cj-deep-link");
    let clickBaseLogged = false;
    for (const row of imported) {
      try {
        const { deepLink, clickBase, clickBaseSource } =
          await createCjDeepLinkForBookingPropertyUrl(row.booking_com_url, {
            requireApi: requireCjApi && Boolean(process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim()),
          });
        row.cj_deep_link = deepLink;
        if (!clickBaseLogged) {
          console.log(`CJ clickBase (${clickBaseSource}): ${clickBase}`);
          clickBaseLogged = true;
        }
        console.log(`  CJ deep link ${row.slug}: ${deepLink.slice(0, 96)}…`);
      } catch (e) {
        console.error(`  CJ deep link FAIL ${row.slug}:`, e.message ?? e);
        if (requireCjApi) throw e;
      }
    }
    writeFileSync(DATA_FILE, `${JSON.stringify(raw, null, 2)}\n`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});