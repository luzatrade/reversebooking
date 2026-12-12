/**
 * CJ → Booking.com affiliate href per card struttura.
 *
 * - Slug con URL in `booking-hotel-url-by-slug.ts` (+ Garibaldi): deep link CJ
 *   (Evergreen + url= pagina hotel Booking).
 * - Altre strutture: link CJ generico fino a mapping per property.
 */

import { BOOKING_HOTEL_URL_BY_SLUG } from "@/lib/affiliate/booking-hotel-url-by-slug";
import {
  ICONIC_LUXURY_BOOKING_DEST_ID_BY_SLUG,
  ICONIC_LUXURY_BOOKING_SID,
  ICONIC_LUXURY_BOOKING_URL_BY_SLUG,
} from "@/lib/affiliate/iconic-luxury-booking";

const DEFAULT_EVERGREEN_LINK_ID = "15734767";

const GARIBALDI_BOOKING_HOTEL_URL =
  "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html";

const GARIBALDI_SLUG_BASE = "garibaldi-rooms-reggio-calabria";

/** Link CJ generico Booking.com Italy (dashboard / link-search). */
const DEFAULT_GENERIC_BOOKING_AFFILIATE_URL =
  "https://www.kqzyfj.com/is75vpyvpxCEDEMHDFHMCEKGKDDLI";

export function normalizeStructureSlug(slug: string | null | undefined): string | null {
  const s = slug?.trim().toLowerCase();
  return s || null;
}

function structureSlugBase(slug: string): string {
  return slug.replace(/-(\d+)$/, "");
}

function isGaribaldiRoomsSlug(slug: string): boolean {
  return structureSlugBase(slug) === GARIBALDI_SLUG_BASE;
}

function bookingHotelUrlForStructureSlug(slug: string): string | null {
  const iconic = ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug];
  if (iconic) return iconic;
  const direct = BOOKING_HOTEL_URL_BY_SLUG[slug];
  if (direct) return direct;
  const base = structureSlugBase(slug);
  if (base !== slug) {
    const fromIconic = ICONIC_LUXURY_BOOKING_URL_BY_SLUG[base];
    if (fromIconic) return fromIconic;
    const fromBase = BOOKING_HOTEL_URL_BY_SLUG[base];
    if (fromBase) return fromBase;
  }
  return null;
}

function affiliateSidForStructureSlug(slug: string): string {
  if (ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug]) return ICONIC_LUXURY_BOOKING_SID;
  const base = structureSlugBase(slug);
  if (ICONIC_LUXURY_BOOKING_URL_BY_SLUG[base]) return ICONIC_LUXURY_BOOKING_SID;
  return `hotelsdrop-${slug}`;
}

function genericBookingAffiliateUrl(): string {
  return (
    process.env.NEXT_PUBLIC_CJ_BOOKING_FALLBACK_URL?.trim() ||
    DEFAULT_GENERIC_BOOKING_AFFILIATE_URL
  );
}

function evergreenClickBase(): string {
  const fromEnv = process.env.NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE?.trim();
  if (fromEnv) return fromEnv;
  const pid =
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    process.env.CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const linkId =
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    DEFAULT_EVERGREEN_LINK_ID;
  return `https://www.dpbolvw.net/click-${pid}-${linkId}`;
}

export function buildCjBookingDeepLink(
  bookingHotelUrl: string,
  options?: { sid?: string },
): string {
  const url = new URL(evergreenClickBase());
  url.searchParams.set("url", bookingHotelUrl);
  const sid = options?.sid?.trim();
  if (sid) url.searchParams.set("sid", sid);
  return url.toString();
}

function defaultIconicStayDates(): { checkin: string; checkout: string } {
  const checkin = new Date();
  checkin.setUTCDate(checkin.getUTCDate() + 7);
  const checkout = new Date(checkin);
  checkout.setUTCDate(checkout.getUTCDate() + 7);
  return {
    checkin: checkin.toISOString().slice(0, 10),
    checkout: checkout.toISOString().slice(0, 10),
  };
}

/**
 * Scheda hotel Booking con date/occupazione + tag CJ (aid/label).
 * Solo aid/label senza stay → spesso atterra su searchresults città (lista hotel).
 */
export function buildBookingPropertyAffiliateUrl(
  bookingHotelUrl: string,
  options?: {
    sid?: string;
    destId?: string | null;
    checkin?: string;
    checkout?: string;
  },
): string {
  const parsed = new URL(bookingHotelUrl.trim());
  const out = new URL(`${parsed.origin}${parsed.pathname}`);
  const stay = defaultIconicStayDates();
  const checkin = options?.checkin ?? stay.checkin;
  const checkout = options?.checkout ?? stay.checkout;

  out.searchParams.set("checkin", checkin);
  out.searchParams.set("checkout", checkout);
  out.searchParams.set("group_adults", "2");
  out.searchParams.set("group_children", "0");
  out.searchParams.set("no_rooms", "1");
  out.searchParams.set("req_adults", "2");
  out.searchParams.set("req_children", "0");
  out.searchParams.set("room1", "A,A");

  const destId = options?.destId?.trim();
  if (destId) {
    out.searchParams.set("dest_id", destId);
    out.searchParams.set("dest_type", "city");
  }

  const aid =
    process.env.NEXT_PUBLIC_BOOKING_AFFILIATE_AID?.trim() || "818291";
  const linkId =
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    DEFAULT_EVERGREEN_LINK_ID;
  const pub =
    process.env.NEXT_PUBLIC_CJ_BOOKING_PUBLISHER_ID?.trim() || "8137621";
  const site =
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    process.env.CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const sid = options?.sid?.trim() || "hotelsdrop";
  const label = `affnetcj-${linkId}_pub-${pub}_site-${site}_pname-FINE HOST_clkid-${sid}`;

  out.searchParams.set("aid", aid);
  out.searchParams.set("label", label);
  return `${out.toString()}#hotelTmpl`;
}

function isIconicLuxurySlug(slug: string): boolean {
  return Boolean(ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug]);
}

/**
 * Href per CTA «prenota su Booking» su card / scheda.
 * Sempre definito (generico se slug assente o non Garibaldi).
 */
export function getCjBookingAffiliateHrefForStructureSlug(
  slug: string | null | undefined,
  sid?: string,
): string {
  const key = normalizeStructureSlug(slug);
  if (!key) return genericBookingAffiliateUrl();

  if (isGaribaldiRoomsSlug(key)) {
    return buildCjBookingDeepLink(GARIBALDI_BOOKING_HOTEL_URL, {
      sid: sid ?? `hotelsdrop-${key}`,
    });
  }

  const bookingHotelUrl = bookingHotelUrlForStructureSlug(key);
  if (bookingHotelUrl) {
    const affiliateSid = sid ?? affiliateSidForStructureSlug(key);
    const baseSlug = structureSlugBase(key);
    if (isIconicLuxurySlug(key) || isIconicLuxurySlug(baseSlug)) {
      const destId =
        ICONIC_LUXURY_BOOKING_DEST_ID_BY_SLUG[key] ??
        ICONIC_LUXURY_BOOKING_DEST_ID_BY_SLUG[baseSlug] ??
        null;
      return buildBookingPropertyAffiliateUrl(bookingHotelUrl, {
        sid: affiliateSid,
        destId,
      });
    }
    return buildCjBookingDeepLink(bookingHotelUrl, {
      sid: affiliateSid,
    });
  }

  return genericBookingAffiliateUrl();
}