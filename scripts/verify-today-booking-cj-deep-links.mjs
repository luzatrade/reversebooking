/**
 * Verifica / genera deep link CJ (Link Search API) per dataset Booking-First di oggi.
 *   node scripts/verify-today-booking-cj-deep-links.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import { createCjDeepLinkForBookingPropertyUrl } from "./lib/cj-property-deep-link.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const DATASETS = [
  "data/booking-first/manual-user-list-5.json",
  "data/booking-first/manual-user-list-30-ski-travel.json",
  "data/booking-first/manual-user-list-30-batch2.json",
  "data/booking-first/manual-user-list-30-reggio-scilla.json",
];

const MAP_PATH = resolve(__dirname, "../lib/affiliate/booking-hotel-url-by-slug.ts");
const OUT = resolve(__dirname, "../data/booking-first/cj-deep-links-today-report.json");

function loadSlugToBookingFromMap() {
  const src = readFileSync(MAP_PATH, "utf8");
  const map = new Map();
  const re =
    /"([^"]+)":\s*(?:\n\s*)?"(https:\/\/www\.booking\.com\/hotel\/[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) {
    map.set(m[1], canonicalBookingHotelUrl(m[2]));
  }
  return map;
}

function collectHotels() {
  const rows = [];
  for (const rel of DATASETS) {
    const p = resolve(__dirname, "..", rel);
    if (!existsSync(p)) continue;
    const j = JSON.parse(readFileSync(p, "utf8"));
    for (const h of j.hotels ?? []) {
      const booking = canonicalBookingHotelUrl(h.booking_com_url);
      if (!booking) continue;
      rows.push({
        dataset: rel,
        name: h.name,
        city: h.city,
        slug: h.slug ?? null,
        imported: Boolean(h.imported),
        skipped: h.skipped ?? null,
        booking_com_url: booking,
        existing_cj_deep_link: h.cj_deep_link ?? null,
      });
    }
  }
  return rows;
}

async function main() {
  const slugMap = loadSlugToBookingFromMap();
  const hotels = collectHotels();
  const byBooking = new Map();
  for (const h of hotels) {
    if (!byBooking.has(h.booking_com_url)) byBooking.set(h.booking_com_url, h);
  }
  const unique = [...byBooking.values()];

  console.log(`Dataset righe: ${hotels.length}, URL Booking uniche: ${unique.length}`);

  const requireApi = Boolean(process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim());
  const results = [];
  let clickBaseMeta = null;

  for (const h of unique) {
    const slug = h.slug;
    const inMap = slug && slugMap.get(slug) === h.booking_com_url;
    const entry = {
      name: h.name,
      city: h.city,
      slug,
      imported: h.imported,
      skipped: h.skipped,
      booking_com_url: h.booking_com_url,
      in_booking_map: inMap,
      cj_deep_link: null,
      click_base_source: null,
      error: null,
    };

    if (h.skipped === "already_catalog") {
      entry.note = "skip Montana — già in catalogo con altro slug";
      results.push(entry);
      continue;
    }

    if (!slug || !h.imported) {
      entry.error = "non importato o slug mancante";
      results.push(entry);
      continue;
    }

    if (!inMap) {
      entry.map_warning = "slug assente o URL diversa in BOOKING_HOTEL_URL_BY_SLUG";
    }

    try {
      const { deepLink, clickBaseSource, clickBase } =
        await createCjDeepLinkForBookingPropertyUrl(h.booking_com_url, {
          requireApi,
        });
      entry.cj_deep_link = deepLink;
      entry.click_base_source = clickBaseSource;
      if (!clickBaseMeta) clickBaseMeta = { clickBase, clickBaseSource };
    } catch (e) {
      entry.error = String(e.message ?? e);
    }

    results.push(entry);
    console.log(
      `${entry.cj_deep_link ? "OK" : "FAIL"} ${slug ?? "?"} (${entry.click_base_source ?? "-"})`,
    );
  }

  const ok = results.filter((r) => r.cj_deep_link);
  const report = {
    generated_at: new Date().toISOString(),
    require_api_token: requireApi,
    click_base: clickBaseMeta,
    totals: {
      dataset_rows: hotels.length,
      unique_booking_urls: unique.length,
      deep_link_ok: ok.length,
      failed: results.filter((r) => !r.cj_deep_link).length,
      map_warnings: results.filter((r) => r.map_warning).length,
      skipped_catalog: results.filter((r) => r.skipped === "already_catalog").length,
    },
    results,
  };

  writeFileSync(OUT, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`\n→ ${OUT}`);
  console.log(
    `OK ${report.totals.deep_link_ok}/${report.totals.unique_booking_urls} deep link | map issues: ${results.filter((r) => r.error?.includes("BOOKING")).length}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});