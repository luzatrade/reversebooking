/**
 * Un deep link CJ per hotel: una chiamata Link Search API per slug,
 * poi il clickUrl restituito + url= della property va nel file usato dal CTA.
 *
 *   node scripts/mint-cj-deep-links-one-by-one.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_TS = resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts");
const OUT_JSON = resolve(ROOT, "data/booking-first/cj-minted-deep-links-today.json");
const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const SID = "bookinghotelsdrop";
const GAP_MS = 2600;

const DATASETS = [
  "data/booking-first/manual-user-list-5.json",
  "data/booking-first/manual-user-list-30-ski-travel.json",
  "data/booking-first/manual-user-list-30-batch2.json",
  "data/booking-first/manual-user-list-30-reggio-scilla.json",
];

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

function collect() {
  const rows = [];
  const seen = new Set();
  for (const rel of DATASETS) {
    const j = JSON.parse(readFileSync(resolve(ROOT, rel), "utf8"));
    for (const h of j.hotels ?? []) {
      if (!h.imported || !h.slug || h.skipped) continue;
      const booking = canonicalBookingHotelUrl(h.booking_com_url);
      if (!booking || seen.has(h.slug)) continue;
      seen.add(h.slug);
      rows.push({
        slug: h.slug,
        name: h.name,
        city: h.city,
        booking_com_url: booking.split("?")[0].split("#")[0],
      });
    }
  }
  return rows;
}

async function linkSearchOnce() {
  const access = token();
  const websiteId = process.env.CJ_WEBSITE_PID?.trim() || "101940249";
  const advertiser =
    process.env.CJ_BOOKING_PARTNER_IDS?.trim() || "4347401";
  if (!access) throw new Error("Manca CJ_ACCESS_TOKEN / CJ_PERSONAL_ACCESS_TOKEN");

  const q = new URLSearchParams({
    "website-id": websiteId,
    "advertiser-ids": advertiser,
    "link-id": "15734767",
    "records-per-page": "1",
  });

  let lastErr = "CJ Link Search senza risposta";
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`${LINK_SEARCH}?${q}`, {
      headers: { Authorization: `Bearer ${access}` },
    });
    const xml = await res.text();
    if (res.status === 429) {
      lastErr = "CJ rate limit";
      await sleep(60000);
      continue;
    }
    if (!res.ok) throw new Error(`CJ Link Search HTTP ${res.status}: ${xml.slice(0, 180)}`);
    const allow = xml.match(/<allow-deep-linking>([^<]+)<\/allow-deep-linking>/i)?.[1]?.trim();
    const click = xml
      .match(/<clickUrl>([^<]+)<\/clickUrl>/i)?.[1]
      ?.trim()
      .replace(/&amp;/g, "&")
      .replace(/\?$/, "");
    if (allow !== "true") throw new Error(`allow-deep-linking=${allow ?? "assente"}`);
    if (!click?.startsWith("https://")) throw new Error("clickUrl assente nella risposta CJ");
    return click;
  }
  throw new Error(lastErr);
}

function deepLinkFromApiClick(clickUrl, bookingUrl) {
  const u = new URL(clickUrl);
  u.searchParams.set("url", bookingUrl);
  u.searchParams.set("sid", SID);
  return u.toString();
}

function writeOutputs(rows) {
  const lines = rows.map(
    (r) => `  ${JSON.stringify(r.slug)}:\n    ${JSON.stringify(r.cj_deep_link)},`,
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
  writeFileSync(
    OUT_JSON,
    `${JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        source: "cj_link_search_api_one_call_per_slug",
        count: rows.length,
        rows,
      },
      null,
      2,
    )}\n`,
  );
}

async function main() {
  const hotels = collect();
  console.log(`Hotel da mintare: ${hotels.length}`);
  const rows = [];
  for (let i = 0; i < hotels.length; i++) {
    const h = hotels[i];
    const clickUrl = await linkSearchOnce();
    const cj_deep_link = deepLinkFromApiClick(clickUrl, h.booking_com_url);
    rows.push({
      ...h,
      api_click_url: clickUrl,
      cj_deep_link,
      click_base_source: "cj_link_search_api",
    });
    console.log(`${i + 1}/${hotels.length} ${h.slug} ${new URL(clickUrl).host}`);
    if (i < hotels.length - 1) await sleep(GAP_MS);
  }
  writeOutputs(rows);
  console.log(`Scritti ${rows.length} deep link → ${OUT_TS}`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
