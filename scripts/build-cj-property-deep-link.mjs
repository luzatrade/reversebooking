/**
 * Deep link CJ property (Booking pulito → clickUrl + url= + sid).
 * Uso pipeline import / verifica manuale.
 *
 *   node scripts/build-cj-property-deep-link.mjs --url "https://www.booking.com/hotel/it/foo.it.html"
 *   node scripts/build-cj-property-deep-link.mjs --slug four-seasons-hotel-milano
 */

import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";

function parseClickUrl(xml) {
  const m = xml.match(/<clickUrl>([^<]+)<\/clickUrl>/i);
  if (!m) return null;
  return m[1].trim().replace(/&amp;/g, "&").replace(/\?$/, "");
}

function clickBaseLocal() {
  const fromEnv =
    process.env.CJ_BOOKING_CLICK_URL?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE?.trim();
  if (fromEnv) return fromEnv.replace(/\?$/, "");
  const pid =
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const linkId =
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    "15734767";
  return `https://www.dpbolvw.net/click-${pid}-${linkId}`;
}

async function fetchClickBaseFromApi() {
  const token = process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim();
  const websiteId =
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const linkId =
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    "15734767";
  if (!token) return null;

  const q = new URLSearchParams({
    "website-id": websiteId,
    "link-id": linkId,
    "records-per-page": "1",
  });
  const res = await fetch(`${LINK_SEARCH}?${q}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return parseClickUrl(await res.text());
}

function buildDeepLink(clickBase, bookingUrl, sid = "bookinghotelsdrop") {
  const clean = bookingUrl.trim().split("?")[0].split("#")[0];
  const u = new URL(clickBase);
  u.searchParams.set("url", clean);
  u.searchParams.set("sid", sid);
  return u.toString();
}

async function main() {
  const urlArg = process.argv.find((a, i) => process.argv[i - 1] === "--url");
  const slugArg = process.argv.find((a, i) => process.argv[i - 1] === "--slug");

  let bookingUrl = urlArg;
  if (slugArg) {
    const { BOOKING_HOTEL_URL_BY_SLUG } = await import(
      "../lib/affiliate/booking-hotel-url-by-slug.ts"
    );
    bookingUrl = BOOKING_HOTEL_URL_BY_SLUG[slugArg];
    if (!bookingUrl) {
      console.error("Slug senza mapping Booking:", slugArg);
      process.exit(1);
    }
  }

  if (!bookingUrl) {
    console.error("Uso: --url <booking> oppure --slug <hotelsdrop-slug>");
    process.exit(1);
  }

  const fromApi = await fetchClickBaseFromApi();
  const clickBase = fromApi ?? clickBaseLocal();
  const deep = buildDeepLink(clickBase, bookingUrl);

  console.log("clickBase:", clickBase, fromApi ? "(CJ API)" : "(env/fallback)");
  console.log("property:", bookingUrl.split("?")[0]);
  console.log("deep link CTA:", deep);
}

main();