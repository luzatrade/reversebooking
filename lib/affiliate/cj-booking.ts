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
  ICONIC_LUXURY_VERIFIED_BOOKING_QUERY_BY_SLUG,
} from "@/lib/affiliate/iconic-luxury-booking";
import {
  ITALIAN_LUXURY_BOOKING_SID,
  ITALIAN_LUXURY_BOOKING_URL_BY_SLUG,
} from "@/lib/affiliate/italian-luxury-booking";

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
  const italian = ITALIAN_LUXURY_BOOKING_URL_BY_SLUG[slug];
  if (italian) return italian;
  const iconic = ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug];
  if (iconic) return iconic;
  const direct = BOOKING_HOTEL_URL_BY_SLUG[slug];
  if (direct) return direct;
  const base = structureSlugBase(slug);
  if (base !== slug) {
    const fromItalian = ITALIAN_LUXURY_BOOKING_URL_BY_SLUG[base];
    if (fromItalian) return fromItalian;
    const fromIconic = ICONIC_LUXURY_BOOKING_URL_BY_SLUG[base];
    if (fromIconic) return fromIconic;
    const fromBase = BOOKING_HOTEL_URL_BY_SLUG[base];
    if (fromBase) return fromBase;
  }
  return null;
}

function affiliateSidForStructureSlug(slug: string): string {
  if (ITALIAN_LUXURY_BOOKING_URL_BY_SLUG[slug]) return ITALIAN_LUXURY_BOOKING_SID;
  if (ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug]) return ICONIC_LUXURY_BOOKING_SID;
  const base = structureSlugBase(slug);
  if (ITALIAN_LUXURY_BOOKING_URL_BY_SLUG[base]) return ITALIAN_LUXURY_BOOKING_SID;
  if (ICONIC_LUXURY_BOOKING_URL_BY_SLUG[base]) return ICONIC_LUXURY_BOOKING_SID;
  return `hotelsdrop-${slug}`;
}

function isItalianLuxurySlug(slug: string): boolean {
  return Boolean(ITALIAN_LUXURY_BOOKING_URL_BY_SLUG[slug]);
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

/** Passa dal redirect CJ (dpbolvw) così i click compaiono nel report publisher. */
function cjTrackBookingLandingUrl(
  bookingLandingUrl: string,
  sid: string,
): string {
  return buildCjBookingDeepLink(bookingLandingUrl, { sid });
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

function encodeBookingQuery(pairs: ReadonlyArray<readonly [string, string]>): string {
  return pairs
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
}

function bookingAffiliateAidAndLabel(clkSid: string): { aid: string; label: string } {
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
  const label = `affnetcj-${linkId}_pub-${pub}_site-${site}_pname-FINE HOST_clkid-${clkSid}`;
  return { aid, label };
}

/**
 * URL iconici: replica il link Booking verificato dall'utente (SR blocks + dest_id + …).
 * Solo checkin/checkout e clkid nel label cambiano.
 */
export function buildVerifiedIconicBookingAffiliateUrl(
  slug: string,
  options?: { sid?: string; checkin?: string; checkout?: string },
): string | null {
  const bookingHotelUrl = ICONIC_LUXURY_BOOKING_URL_BY_SLUG[slug];
  const verified = ICONIC_LUXURY_VERIFIED_BOOKING_QUERY_BY_SLUG[slug];
  if (!bookingHotelUrl || !verified?.length) return null;

  const parsed = new URL(bookingHotelUrl.trim());
  const stay = defaultIconicStayDates();
  const checkin = options?.checkin ?? stay.checkin;
  const checkout = options?.checkout ?? stay.checkout;
  const clkSid = options?.sid?.trim() || ICONIC_LUXURY_BOOKING_SID;
  const { aid, label } = bookingAffiliateAidAndLabel(clkSid);

  const queryPairs: Array<[string, string]> = [["aid", aid], ["label", label]];
  const hasSrBlocks = verified.some(([key]) => key === "all_sr_blocks");
  if (!hasSrBlocks) {
    queryPairs.push(["checkin", checkin], ["checkout", checkout]);
  }

  for (const [key, value] of verified) {
    queryPairs.push([key, value]);
    if (key === "all_sr_blocks") {
      queryPairs.push(["checkin", checkin], ["checkout", checkout]);
    }
  }

  return `${parsed.origin}${parsed.pathname}?${encodeBookingQuery(queryPairs)}#hotelTmpl`;
}

/** Fallback iconici senza set query verificato (da estendere con URL utente). */
export function buildBookingPropertyAffiliateUrl(
  bookingHotelUrl: string,
  options?: { sid?: string; checkin?: string; checkout?: string },
): string {
  const parsed = new URL(bookingHotelUrl.trim());
  const stay = defaultIconicStayDates();
  const checkin = options?.checkin ?? stay.checkin;
  const checkout = options?.checkout ?? stay.checkout;
  const clkSid = options?.sid?.trim() || "hotelsdrop";
  const { aid, label } = bookingAffiliateAidAndLabel(clkSid);

  const queryPairs: Array<[string, string]> = [
    ["aid", aid],
    ["label", label],
    ["checkin", checkin],
    ["checkout", checkout],
    ["group_adults", "2"],
    ["group_children", "0"],
    ["no_rooms", "1"],
    ["req_adults", "2"],
    ["req_children", "0"],
    ["room1", "A,A"],
    ["ucfs", "1"],
    ["type", "total"],
  ];

  return `${parsed.origin}${parsed.pathname}?${encodeBookingQuery(queryPairs)}#hotelTmpl`;
}

/**
 * Luxury IT: URL pulita + solo tag CJ (no date — evita pagine vuote su alcune property).
 */
export function buildCleanItalianLuxuryBookingAffiliateUrl(
  bookingHotelUrl: string,
  options?: { sid?: string },
): string {
  const parsed = new URL(bookingHotelUrl.trim());
  const clkSid = options?.sid?.trim() || ITALIAN_LUXURY_BOOKING_SID;
  const { aid, label } = bookingAffiliateAidAndLabel(clkSid);
  return `${parsed.origin}${parsed.pathname}?${encodeBookingQuery([
    ["aid", aid],
    ["label", label],
  ])}`;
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
    if (isItalianLuxurySlug(key) || isItalianLuxurySlug(baseSlug)) {
      const landing = buildCleanItalianLuxuryBookingAffiliateUrl(bookingHotelUrl, {
        sid: affiliateSid,
      });
      return cjTrackBookingLandingUrl(landing, affiliateSid);
    }
    if (isIconicLuxurySlug(key) || isIconicLuxurySlug(baseSlug)) {
      const iconicSlug =
        ICONIC_LUXURY_VERIFIED_BOOKING_QUERY_BY_SLUG[key]
          ? key
          : ICONIC_LUXURY_VERIFIED_BOOKING_QUERY_BY_SLUG[baseSlug]
            ? baseSlug
            : null;
      if (iconicSlug) {
        const verified = buildVerifiedIconicBookingAffiliateUrl(iconicSlug, {
          sid: affiliateSid,
        });
        if (verified) {
          return cjTrackBookingLandingUrl(verified, affiliateSid);
        }
      }
      const landing = buildBookingPropertyAffiliateUrl(bookingHotelUrl, {
        sid: affiliateSid,
      });
      return cjTrackBookingLandingUrl(landing, affiliateSid);
    }
    return buildCjBookingDeepLink(bookingHotelUrl, {
      sid: affiliateSid,
    });
  }

  return genericBookingAffiliateUrl();
}