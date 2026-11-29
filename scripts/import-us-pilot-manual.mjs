/**
 * Import pilota USA senza Google Places: dati verificati in JSON + foto placeholder.
 *
 * Usage:
 *   node scripts/import-us-pilot-manual.mjs
 *   node scripts/import-us-pilot-manual.mjs --dry-run
 */

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import {
  buildStructureSlugBase,
  isOnboardingSeoIndexable,
  resolveUniqueSlug,
} from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const FILE = resolve(__dirname, "../data/us-top5-pilot-hotels-manual.json");
const dryRun = process.argv.includes("--dry-run");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const { createClient } = await import("@supabase/supabase-js");
const { setPlaceholderPhotoForHotel } = await import("./lib/onboarding-placeholder-photo.mjs");

const sb = createClient(url, serviceKey, { auth: { persistSession: false } });

function loadHotels() {
  const raw = JSON.parse(readFileSync(FILE, "utf8"));
  return raw.hotels;
}

function googleMapsUrl(name, lat, lng) {
  const q = encodeURIComponent(`${name}@${lat},${lng}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

async function assignSlug(record) {
  const { data: slugRows } = await sb.from("onboarding_hotels").select("slug").not("slug", "is", null);
  const { data: hotelSlugRows } = await sb.from("hotel_accounts").select("slug").not("slug", "is", null);
  const used = new Set([
    ...(slugRows ?? []).map((r) => r.slug).filter(Boolean),
    ...(hotelSlugRows ?? []).map((r) => r.slug).filter(Boolean),
  ]);
  const base = buildStructureSlugBase(record.nome, record.city_name);
  const slug = resolveUniqueSlug(base, used);
  const seo_indexable = isOnboardingSeoIndexable(record);
  await sb.from("onboarding_hotels").update({ slug, seo_indexable }).eq("id", record.id);
  return { slug, seo_indexable };
}

async function main() {
  const hotels = loadHotels();
  const results = [];

  for (const [i, hotel] of hotels.entries()) {
    const row = {
      place_id: hotel.place_id,
      nome: hotel.name,
      indirizzo: hotel.address,
      city_name: hotel.city,
      city_istat: null,
      lat: hotel.lat,
      lng: hotel.lng,
      google_maps_url: googleMapsUrl(hotel.name, hotel.lat, hotel.lng),
      website: hotel.website,
      phone: hotel.phone,
      email: hotel.email ?? null,
      description: null,
      description_en: hotel.description_en,
      main_photo_url: null,
      gallery_photo_urls: [],
      status: "unclaimed",
    };

    if (dryRun) {
      console.log(`[${i + 1}/${hotels.length}] DRY-RUN ${hotel.name} — ${hotel.city}`);
      results.push({ name: hotel.name, city: hotel.city, place_id: hotel.place_id, dryRun: true });
      continue;
    }

    const { data: upserted, error } = await sb
      .from("onboarding_hotels")
      .upsert(row, { onConflict: "place_id" })
      .select("id, nome, city_name, indirizzo, phone, website, description_en, main_photo_url, status")
      .single();

    if (error) {
      console.error(`ERRORE ${hotel.name}: ${error.message}`);
      results.push({ name: hotel.name, ok: false, error: error.message });
      continue;
    }

    const photo = await setPlaceholderPhotoForHotel(sb, upserted, { force: true });
    const { data: withPhoto } = await sb
      .from("onboarding_hotels")
      .select("id, nome, city_name, indirizzo, phone, website, description_en, main_photo_url, gallery_photo_urls, status")
      .eq("id", upserted.id)
      .single();

    const final = withPhoto ?? upserted;
    const { slug, seo_indexable } = await assignSlug(final);

    console.log(
      `[${i + 1}/${hotels.length}] OK ${final.nome} | slug=${slug} | seo_indexable=${seo_indexable} | photo=${photo.updated ? "placeholder" : "existing"}`,
    );
    results.push({
      name: final.nome,
      city: final.city_name,
      slug,
      seo_indexable,
      id: final.id,
      url: slug ? `https://www.hotelsdrop.com/hotel/${slug}` : null,
    });
  }

  console.log("\n=== Riepilogo ===");
  console.log(JSON.stringify(results, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});