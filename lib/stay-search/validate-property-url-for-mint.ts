/**
 * Gate Livello 2: niente deep link CJ se l’URL non è una property canonica Booking/Expedia IT.
 */

const BOOKING_HOTEL_PATH_RE = /\/hotel\/[a-z]{2}\/[^/]+\.html$/i;
const EXPEDIA_PROPERTY_ID_RE = /\.h\d+(?:\.|$)/i;
const EXPEDIA_SEARCH_PATH_RE = /hotel-search|\/go\/|\/multi-item/i;

function normalizeHost(hostname: string): string {
  return hostname.replace(/^www\./i, "").toLowerCase();
}

function bookingHotelSlugFromPath(pathname: string): string | null {
  const m = pathname.match(/\/hotel\/[a-z]{2}\/(.+)\.html$/i);
  return m ? m[1].toLowerCase() : null;
}

/** Suffisso lingua spurio (.no, .zh-tw) o slug degenere — allineato a scripts/lib/booking-com-url.mjs */
function isSuspiciousBookingSlug(slug: string | null): boolean {
  if (!slug) return true;
  if (slug.startsWith("-") || slug.includes("nessun-nome")) return true;
  if (/\.[a-z]{2}-[a-z]{2}$/i.test(slug)) return true;
  return /\.[a-z]{2}$/i.test(slug) && !/\.it$/i.test(slug);
}

export type PropertyUrlMintValidation =
  | { ok: true; cleanUrl: string }
  | { ok: false; reason: string };

export function validateBookingPropertyUrlForMint(
  raw: string | null | undefined,
): PropertyUrlMintValidation {
  if (!raw || typeof raw !== "string") {
    return { ok: false, reason: "missing_url" };
  }
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return { ok: false, reason: "invalid_url" };
  }
  if (normalizeHost(parsed.hostname) !== "booking.com") {
    return { ok: false, reason: "wrong_host" };
  }
  if (!BOOKING_HOTEL_PATH_RE.test(parsed.pathname)) {
    return { ok: false, reason: "not_hotel_path" };
  }
  const slug = bookingHotelSlugFromPath(parsed.pathname);
  if (isSuspiciousBookingSlug(slug)) {
    return { ok: false, reason: "suspicious_slug" };
  }
  return { ok: true, cleanUrl: `https://www.booking.com${parsed.pathname}` };
}

export function validateExpediaPropertyUrlForMint(
  raw: string | null | undefined,
): PropertyUrlMintValidation {
  if (!raw || typeof raw !== "string") {
    return { ok: false, reason: "missing_url" };
  }
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return { ok: false, reason: "invalid_url" };
  }
  const host = normalizeHost(parsed.hostname);
  if (host !== "expedia.it") {
    return { ok: false, reason: "wrong_host" };
  }
  const pathLower = parsed.pathname.toLowerCase();
  if (EXPEDIA_SEARCH_PATH_RE.test(pathLower)) {
    return { ok: false, reason: "search_not_property" };
  }
  if (!EXPEDIA_PROPERTY_ID_RE.test(parsed.pathname)) {
    return { ok: false, reason: "missing_property_id" };
  }
  return { ok: true, cleanUrl: parsed.toString() };
}