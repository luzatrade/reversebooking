/**
 * CJ → Booking.com deep links (Evergreen creative + destination URL).
 * Explicit overrides in BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG; otherwise
 * `https://www.booking.com/hotel/it/{slug}.it.html` (HotelsDrop slug convention).
 */

const DEFAULT_EVERGREEN_LINK_ID = "15734767";

/** Booking.com hotel path slug → clean destination (no third-party aid in url=). */
const BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG: Record<string, string> = {
  "garibaldi-rooms-reggio-calabria":
    "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html",
};

export function normalizeStructureSlug(slug: string | null | undefined): string | null {
  const s = slug?.trim().toLowerCase();
  return s || null;
}

function resolvePilotSlugKey(slug: string): string | null {
  if (BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG[slug]) return slug;
  const deduped = slug.replace(/-(\d+)$/, "");
  if (deduped !== slug && BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG[deduped]) return deduped;
  return null;
}

export function getBookingHotelUrlForStructureSlug(slug: string | null | undefined): string | null {
  const key = normalizeStructureSlug(slug);
  if (!key) return null;
  const pilotKey = resolvePilotSlugKey(key);
  if (pilotKey && BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG[pilotKey]) {
    return BOOKING_HOTEL_URL_BY_STRUCTURE_SLUG[pilotKey];
  }
  return `https://www.booking.com/hotel/it/${key}.it.html`;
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
  const base = evergreenClickBase();

  const url = new URL(base);
  url.searchParams.set("url", bookingHotelUrl);
  const sid = options?.sid?.trim();
  if (sid) url.searchParams.set("sid", sid);
  return url.toString();
}

export function getCjBookingAffiliateHrefForStructureSlug(
  slug: string | null | undefined,
  sid?: string,
): string | null {
  const bookingUrl = getBookingHotelUrlForStructureSlug(slug);
  if (!bookingUrl) return null;
  return buildCjBookingDeepLink(bookingUrl, { sid: sid ?? `hotelsdrop-${normalizeStructureSlug(slug)}` });
}