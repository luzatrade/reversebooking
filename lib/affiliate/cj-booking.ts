/**
 * CJ → Booking.com affiliate href per card struttura.
 *
 * - Slug con URL in `booking-hotel-url-by-slug.ts` (+ Garibaldi): deep link CJ
 *   (Evergreen + url= pagina hotel Booking).
 * - Altre strutture: link CJ generico fino a mapping per property.
 */

import { BOOKING_HOTEL_URL_BY_SLUG } from "@/lib/affiliate/booking-hotel-url-by-slug";
import {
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
    return buildCjBookingDeepLink(bookingHotelUrl, {
      sid: sid ?? affiliateSidForStructureSlug(key),
    });
  }

  return genericBookingAffiliateUrl();
}