/**
 * Confronta nome HotelsDrop + URL Booking mappata con Google Places (displayName).
 * Scrive candidati a revisione (senza Serper).
 *
 *   node scripts/detect-booking-url-mismatch-places.mjs --days 7 --out data/booking-first/week-booking-url-corrections.json
 */
import { writeFileSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { loadBookingUrlMap } from "./lib/patch-booking-affiliate-maps.mjs";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const googleKey =
  process.env.GOOGLE_PLACES_API_KEY?.trim() ||
  process.env.googlenew?.trim() ||
  process.env.google?.trim();

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const days = Number(argValue("--days") || 7);
const outPath = resolve(argValue("--out") || resolve(__dirname, "../data/booking-first/week-places-mismatch-candidates.json"));

function tokens(s) {
  const stop = new Set(["hotel", "resort", "spa", "collection", "boutique", "roma", "milano", "the", "and"]);
  return (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3 && !stop.has(t));
}

function overlap(a, b) {
  const ta = tokens(a);
  const tb = tokens(b);
  if (!ta.length || !tb.length) return 0;
  let hit = 0;
  for (const t of ta) if (tb.some((u) => u.includes(t) || t.includes(u))) hit++;
  return hit / Math.max(ta.length, tb.length);
}

function regionForCity(cityName) {
  if (/phuket|patong|thailand/i.test(cityName ?? "")) return { regionCode: "TH", suffix: "" };
  return { regionCode: "IT", suffix: " Italy" };
}

async function findPlace(nome, city) {
  const { regionCode, suffix } = regionForCity(city);
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": googleKey,
      "X-Goog-FieldMask": "places.displayName,places.websiteUri,places.formattedAddress",
    },
    body: JSON.stringify({
      textQuery: `${nome} ${city}${suffix}`.trim(),
      languageCode: regionCode === "IT" ? "it" : "en",
      regionCode,
      maxResultCount: 1,
    }),
  });
  if (!res.ok) return null;
  return (await res.json()).places?.[0] ?? null;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function bookingSlugFromUrl(url) {
  const c = canonicalBookingHotelUrl(url);
  if (!c) return "";
  const m = c.match(/\/hotel\/[^/]+\/(.+)\.html/i);
  return m ? m[1].replace(/\.it$/i, "") : "";
}

async function main() {
  if (!googleKey) throw new Error("Manca chiave Google Places");

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
  const { map: bookingMap } = loadBookingUrlMap();
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const { data: rows } = await sb
    .from("onboarding_hotels")
    .select("slug,nome,city_name,website")
    .gte("created_at", since)
    .eq("seo_indexable", true);

  const candidates = [];
  const batchPaths = [
    "data/booking-first/courmayeur-user-dec16.json",
    "data/booking-first/capri-user-dec16.json",
    "data/booking-first/portofino-rapallo-dec16.json",
    "data/booking-first/phuket-patong-dec16.json",
  ];
  const batchSlugs = new Set();
  for (const p of batchPaths) {
    try {
      for (const h of JSON.parse(readFileSync(resolve(__dirname, "..", p), "utf8")).hotels ?? []) {
        if (h.slug) batchSlugs.add(h.slug);
      }
    } catch {
      /* ignore */
    }
  }

  for (let i = 0; i < (rows ?? []).length; i++) {
    const r = rows[i];
    if (batchSlugs.has(r.slug) || !bookingMap.has(r.slug)) continue;

    const bookingUrl = bookingMap.get(r.slug);
    const bSlug = bookingSlugFromUrl(bookingUrl);
    const nomeVsBookingSlug = overlap(r.nome, bSlug.replace(/-/g, " "));

    const place = await findPlace(r.nome, r.city_name);
    const placeName = place?.displayName?.text ?? "";
    const nomeVsPlace = overlap(r.nome, placeName);
    const bookingVsPlace = overlap(bSlug, placeName);

    const suspicious =
      nomeVsBookingSlug < 0.2 ||
      (placeName && nomeVsPlace > 0.35 && bookingVsPlace < 0.15) ||
      (r.website && place?.websiteUri && !r.website.includes(new URL(place.websiteUri).hostname.replace(/^www\./, "")));

    if (suspicious) {
      candidates.push({
        slug: r.slug,
        nome: r.nome,
        city_name: r.city_name,
        booking_com_url: bookingUrl,
        booking_slug: bSlug,
        nome_vs_booking_slug_score: nomeVsBookingSlug,
        places_name: placeName,
        places_website: place?.websiteUri ?? null,
        nome_vs_places_score: nomeVsPlace,
        booking_vs_places_score: bookingVsPlace,
      });
    }
    if ((i + 1) % 20 === 0) console.log(`… ${i + 1}/${rows.length}`);
    await sleep(220);
  }

  writeFileSync(outPath, JSON.stringify({ generated_at: new Date().toISOString(), since, candidates }, null, 2));
  console.log(`Candidati: ${candidates.length} → ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});