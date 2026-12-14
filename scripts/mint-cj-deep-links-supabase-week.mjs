/**
 * Mint deep link CJ (1× Link Search API per slug) per onboarding creati nell'ultima settimana.
 * Accoda a lib/affiliate/cj-minted-deep-link-by-slug.ts senza rifare slug già mintati.
 *
 *   node scripts/mint-cj-deep-links-supabase-week.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_TS = resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts");
const OUT_JSON = resolve(ROOT, "data/booking-first/cj-minted-deep-links-week-batch.json");
const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const SID = "bookinghotelsdrop";
const GAP_MS = 2600;
const SINCE = "2026-12-07T23:00:00.000Z";

const SLUG_ALIASES = {
  "armani-hotel-milano": "armani-hotel-milan",
  "bvlgari-hotel-milano": "bulgari-hotel-milano-milano",
  "belmond-hotel-cipriani-venezia": "belmond-hotel-cipriani-venice",
};

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function token() {
  return (
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim() ||
    ""
  );
}

function loadMapFromTs(path, exportName) {
  const src = readFileSync(path, "utf8");
  const anchor = `export const ${exportName}`;
  const start = src.indexOf(anchor);
  const slice = src.slice(start, start + 12000);
  const map = new Map();
  const re = new RegExp(
    `"([^"]+)":\\s*\\n\\s*"(https://www\\.booking\\.com/hotel/[^"]+)"`,
    "g",
  );
  let m;
  while ((m = re.exec(slice))) map.set(m[1], m[2]);
  return map;
}

function loadMinted() {
  const src = readFileSync(OUT_TS, "utf8");
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return map;
}

function structureSlugBase(slug) {
  return slug.replace(/-(\d+)$/, "");
}

function resolveBookingUrl(slug, maps) {
  const key = SLUG_ALIASES[slug] ?? slug;
  const { booking, iconic, italian } = maps;
  if (booking.has(key)) return booking.get(key);
  if (italian.has(key)) return italian.get(key);
  if (iconic.has(key)) return iconic.get(key);
  const base = structureSlugBase(key);
  if (booking.has(base)) return booking.get(base);
  if (italian.has(base)) return italian.get(base);
  if (iconic.has(base)) return iconic.get(base);
  return null;
}

async function fetchWeekRows() {
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } },
  );
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb
      .from("onboarding_hotels")
      .select("nome,city_name,slug,created_at")
      .gte("created_at", SINCE)
      .order("created_at", { ascending: true })
      .range(from, from + 999);
    if (error) throw error;
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return rows;
}

async function linkSearchOnce() {
  const access = token();
  const websiteId = process.env.CJ_WEBSITE_PID?.trim() || "101940249";
  const advertiser = process.env.CJ_BOOKING_PARTNER_IDS?.trim() || "4347401";
  if (!access) throw new Error("Manca CJ_ACCESS_TOKEN");

  const q = new URLSearchParams({
    "website-id": websiteId,
    "advertiser-ids": advertiser,
    "link-id": "15734767",
    "records-per-page": "1",
  });

  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`${LINK_SEARCH}?${q}`, {
      headers: { Authorization: `Bearer ${access}` },
    });
    const xml = await res.text();
    if (res.status === 429) {
      await sleep(60000);
      continue;
    }
    if (!res.ok) throw new Error(`CJ HTTP ${res.status}: ${xml.slice(0, 160)}`);
    const allow = xml.match(/<allow-deep-linking>([^<]+)<\/allow-deep-linking>/i)?.[1]?.trim();
    const click = xml
      .match(/<clickUrl>([^<]+)<\/clickUrl>/i)?.[1]
      ?.trim()
      .replace(/&amp;/g, "&")
      .replace(/\?$/, "");
    if (allow !== "true" || !click?.startsWith("https://")) {
      throw new Error("Risposta CJ senza clickUrl deep-linkable");
    }
    return click;
  }
  throw new Error("CJ rate limit");
}

function deepLink(clickUrl, bookingUrl) {
  const clean = canonicalBookingHotelUrl(bookingUrl)?.split("?")[0].split("#")[0];
  const u = new URL(clickUrl);
  u.searchParams.set("url", clean);
  u.searchParams.set("sid", SID);
  return u.toString();
}

function writeTsFile(mintedMap) {
  const lines = [...mintedMap.entries()].map(
    ([slug, href]) => `  ${JSON.stringify(slug)}:\n    ${JSON.stringify(href)},`,
  );
  const ts = `/**
 * Deep link CJ mintati uno per slug.
 * Ogni voce è il clickUrl restituito da CJ Link Search API
 * (advertiser Booking.com Italy, link 15734767, allow-deep-linking)
 * con url= della property e sid=${SID}.
 * Il CTA legge questa mappa e usa l'href così com'è.
 */
export const CJ_MINTED_DEEP_LINK_BY_SLUG: Readonly<Record<string, string>> = {
${lines.join("\n")}
};
`;
  writeFileSync(OUT_TS, ts);
}

async function main() {
  const maps = {
    booking: loadMapFromTs(
      resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"),
      "BOOKING_HOTEL_URL_BY_SLUG",
    ),
    iconic: loadMapFromTs(
      resolve(ROOT, "lib/affiliate/iconic-luxury-booking.ts"),
      "ICONIC_LUXURY_BOOKING_URL_BY_SLUG",
    ),
    italian: new Map(
      JSON.parse(
        readFileSync(resolve(ROOT, "data/italian-luxury-hotels-imported.json"), "utf8"),
      ).map((r) => [r.slug, r.booking_com_url]),
    ),
  };

  const minted = loadMinted();
  const week = await fetchWeekRows();
  const todo = [];
  const skipped = [];

  for (const row of week) {
    const slug = row.slug?.trim();
    if (!slug) {
      skipped.push({ ...row, reason: "no_slug" });
      continue;
    }
    if (minted.has(slug)) continue;
    const booking = resolveBookingUrl(slug, maps);
    if (!booking) {
      skipped.push({ ...row, reason: "no_booking_url" });
      continue;
    }
    todo.push({ slug, name: row.nome, city: row.city_name, booking_com_url: booking });
  }

  console.log(
    `Settimana: ${week.length} | già mintati: ${minted.size} | da mintare: ${todo.length} | skip: ${skipped.length}`,
  );

  const batch = [];
  for (let i = 0; i < todo.length; i++) {
    const h = todo[i];
    const clickUrl = await linkSearchOnce();
    const cj_deep_link = deepLink(clickUrl, h.booking_com_url);
    minted.set(h.slug, cj_deep_link);
    batch.push({ ...h, api_click_url: clickUrl, cj_deep_link });
    console.log(`${i + 1}/${todo.length} ${h.slug}`);
    if (i < todo.length - 1) await sleep(GAP_MS);
  }

  writeTsFile(minted);
  writeFileSync(
    OUT_JSON,
    `${JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        minted_this_run: batch.length,
        total_minted: minted.size,
        batch,
        skipped,
      },
      null,
      2,
    )}\n`,
  );
  console.log(`Totale mintati: ${minted.size} → ${OUT_TS}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});