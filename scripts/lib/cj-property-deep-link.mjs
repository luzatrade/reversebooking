/**
 * Deep link CJ property: clickUrl da CJ Link Search API + url= Booking pulita.
 * Allineato a lib/affiliate/cj-booking.ts → createCjDeepLinkForCleanBookingPropertyUrl.
 */
import { canonicalBookingHotelUrl } from "./booking-com-url.mjs";

const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const DEFAULT_LINK_ID = "15734767";
const DEFAULT_SID = "bookinghotelsdrop";

function parseClickUrl(xml) {
  const m = xml.match(/<clickUrl>([^<]+)<\/clickUrl>/i);
  if (!m) return null;
  return m[1].trim().replace(/&amp;/g, "&").replace(/\?$/, "");
}

/**
 * @returns {Promise<string|null>} clickUrl evergreen Booking da Link Search API
 */
export async function fetchCjBookingClickBaseFromApi() {
  const token =
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim();
  const websiteId =
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const linkId =
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    DEFAULT_LINK_ID;
  if (!token) return null;

  const q = new URLSearchParams({
    "website-id": websiteId,
    "link-id": linkId,
    "advertiser-ids": "4347401",
    "records-per-page": "1",
  });
  const res = await fetch(`${LINK_SEARCH}?${q}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`CJ Link Search HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  return parseClickUrl(await res.text());
}

export function clickBaseFromEnv() {
  const fromEnv =
    process.env.CJ_BOOKING_CLICK_URL?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE?.trim();
  return fromEnv ? fromEnv.replace(/\?$/, "") : null;
}

export function buildCjPropertyDeepLink(bookingHotelUrl, options = {}) {
  const clickBase = options.clickBase;
  if (!clickBase) throw new Error("clickBase mancante");
  const clean = canonicalBookingHotelUrl(bookingHotelUrl)?.split("?")[0].split("#")[0];
  if (!clean) throw new Error("URL Booking non valida");
  const u = new URL(clickBase);
  u.searchParams.set("url", clean);
  u.searchParams.set("sid", options.sid?.trim() || DEFAULT_SID);
  return u.toString();
}

/**
 * clickUrl CJ (API obbligatoria se requireApi) + url= property.
 * @param {{ requireApi?: boolean, sid?: string }} [options]
 */
export async function createCjDeepLinkForBookingPropertyUrl(bookingHotelUrl, options = {}) {
  let clickBase = await fetchCjBookingClickBaseFromApi();
  let clickBaseSource = clickBase ? "cj_api" : null;
  if (!clickBase) {
    clickBase = clickBaseFromEnv();
    if (clickBase) clickBaseSource = "env";
  }
  if (!clickBase && options.requireApi) {
    throw new Error(
      "CJ Link Search API richiesta: imposta CJ_PERSONAL_ACCESS_TOKEN (e CJ_WEBSITE_PID) nei secrets.",
    );
  }
  if (!clickBase) {
    const pid =
      process.env.CJ_WEBSITE_PID?.trim() ||
      process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
      "101940249";
    const linkId =
      process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
      process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
      DEFAULT_LINK_ID;
    clickBase = `https://www.dpbolvw.net/click-${pid}-${linkId}`;
    clickBaseSource = "fallback";
  }
  return {
    deepLink: buildCjPropertyDeepLink(bookingHotelUrl, {
      clickBase,
      sid: options.sid,
    }),
    clickBase,
    clickBaseSource,
  };
}