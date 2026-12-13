/**
 * Resolve Booking.com canonical URLs for urban 3–4★ batch (Serper + pick logic).
 *   node scripts/resolve-urban-batch-50-booking.mjs
 *   node scripts/resolve-urban-batch-50-booking.mjs --dry-run --limit 3
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { serperSearch } from "./lib/serper-search.mjs";
import {
  buildBookingSerperQuery,
  canonicalBookingHotelUrl,
  pickBookingHotelUrlFromOrganic,
} from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const RESULTS_PATH = resolve(__dirname, "../data/urban-batch-50-results.json");
const SLUGS_LOG = "/cursor/stores/parent/artifacts/urban-50-booking.log";

const FALLBACK_SLUGS = `bettoja-hotel-mediterraneo-roma
hotel-archimede-roma
bettoja-hotel-massimo-d-azeglio-roma
bettoja-hotel-atlantico-roma
moderno-hotel-roma-adults-only-bzar-hotels-roma
hotel-brunelleschi-milano
hotel-the-square-milano-duomo-milano
duomo-hotel-apartments-milano
ih-hotels-milano-ambasciatori-milano
the-corner-duomo-hotel-milano
hotel-royal-continental-napoli
holiday-inn-napoli
best-western-hotel-plaza-napoli
gold-tower-lifestyle-hotel-napoli
hotel-san-pietro-napoli
grand-hotel-cavour-firenze
hotel-orto-de-medici-firenze
hotel-berchielli-firenze
hotel-degli-orafi-firenze
hotel-duomo-firenze
hotel-plaza-venice-venezia
leonardo-royal-hotel-venice-mestre-venezia
park-hotel-ai-pini-venezia
best-western-plus-hotel-bologna-venezia
best-western-hotel-tritone-venezia
hotel-san-donato-bologna-centro-bologna
phi-hotel-bologna
art-hotel-commercianti-bologna
hotel-porta-san-mamolo-bologna
art-hotel-orologio-bologna
turin-palace-hotel-true-stay-collection-torino
hotel-nh-torino-centro-torino
starhotels-majestic-torino
hotel-victoria-torino
hotel-dei-pittori-torino
starhotels-president-genova
hotel-nh-genova-centro-genova
hotel-continental-genova
hotel-astoria-genova
hotel-palazzo-grillo-genova
hotel-accademia-verona
hotel-firenze-verona
hotel-san-pietro-verona
oriana-homel-verona
hotel-colomba-d-oro-verona
hotel-nh-palermo
eurostars-centrale-palace-palermo
grand-hotel-piazza-borsa-palermo
porta-di-castro-hotel-spa-palermo
palazzo-brunaccini-boutique-hotel-palermo`;

function parseArgs() {
  return {
    dryRun: process.argv.includes("--dry-run"),
    delayMs: Number.parseInt(
      process.argv.find((a) => a.startsWith("--delay-ms="))?.split("=")[1] ?? "400",
      10,
    ),
    limit: Number.parseInt(
      process.argv.find((a) => a.startsWith("--limit="))?.split("=")[1] ?? "0",
      10,
    ),
    skipSerper: process.argv.includes("--skip-serper"),
  };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadSlugs() {
  if (existsSync(SLUGS_LOG)) {
    const txt = readFileSync(SLUGS_LOG, "utf8");
    const slugs = [...txt.matchAll(/skip ([a-z0-9-]+):/g)].map((m) => m[1]);
    if (slugs.length >= 50) return slugs.slice(0, 50);
  }
  return FALLBACK_SLUGS.trim().split("\n");
}

async function loadHotelsFromSupabase(slugs) {
  const { createClient } = await import("@supabase/supabase-js");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env mancante");
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await sb
    .from("onboarding_hotels")
    .select("slug,nome,city_name,seo_indexable")
    .in("slug", slugs);
  if (error) throw error;
  const bySlug = new Map((data ?? []).map((r) => [r.slug, r]));
  return slugs.map((slug) => {
    const row = bySlug.get(slug);
    return {
      slug,
      name: row?.nome ?? slug.replace(/-/g, " "),
      city: row?.city_name ?? "",
      import_ok: Boolean(row),
    };
  });
}

async function probeOne(hotel, dryRun) {
  const structure = {
    name: hotel.name,
    city_name: hotel.city,
    slug: hotel.slug,
    booking_url_guess: hotel.booking_url_guess ?? null,
  };
  const query = buildBookingSerperQuery(structure);
  if (dryRun) {
    return { query, booking_com_url: null, booking_match_note: "dry-run" };
  }
  const data = await serperSearch(query, { num: 10 });
  const picked = pickBookingHotelUrlFromOrganic(data.organic, structure, {
    preferCountry: "it",
  });
  return {
    booking_com_url: picked,
    booking_match_note: picked
      ? `Serper pick; query=${query}`
      : `Serper: no /hotel/it match; query=${query}`,
    serper_query: query,
    serper_top_links: (data.organic ?? [])
      .map((o) => canonicalBookingHotelUrl(o?.link))
      .filter(Boolean)
      .slice(0, 6),
  };
}

async function main() {
  const args = parseArgs();
  const slugs = loadSlugs();
  let hotels = [];
  if (existsSync(RESULTS_PATH)) {
    const prev = JSON.parse(readFileSync(RESULTS_PATH, "utf8"));
    hotels = prev.hotels ?? prev;
  } else {
    hotels = await loadHotelsFromSupabase(slugs);
  }

  const toProbe = args.limit > 0 ? hotels.slice(0, args.limit) : hotels;
  let updated = 0;

  for (let i = 0; i < toProbe.length; i++) {
    const h = toProbe[i];
    if (h.booking_com_url) continue;
    if (args.skipSerper) continue;

    process.stderr.write(`[${i + 1}/${toProbe.length}] ${h.slug}\n`);
    try {
      const row = await probeOne(h, args.dryRun);
      h.booking_com_url = row.booking_com_url;
      h.booking_match_note = row.booking_match_note;
      if (row.serper_top_links) h.serper_top_links = row.serper_top_links;
      if (row.booking_com_url) updated++;
    } catch (e) {
      h.booking_match_note = `Serper error: ${e?.message ?? e}`;
    }
    if (i < toProbe.length - 1) await sleep(args.delayMs);
  }

  if (!args.dryRun && !args.skipSerper) {
    const out = {
      batch: "urban-3-4star-50",
      resolved_at: new Date().toISOString(),
      serper: "scripts/resolve-urban-batch-50-booking.mjs",
      hotels,
    };
    writeFileSync(RESULTS_PATH, JSON.stringify(out, null, 2) + "\n");
  }

  const mapped = hotels.filter((h) => h.booking_com_url).length;
  const failed = hotels.filter((h) => !h.booking_com_url).map((h) => h.slug);
  console.log(JSON.stringify({ total: hotels.length, mapped, failed, updated }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});