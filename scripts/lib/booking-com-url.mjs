/**
 * Normalizza URL Booking.com in pagina hotel canonica (senza aid/checkin/query).
 */

const HOTEL_PATH_RE = /\/hotel\/[a-z]{2}\/[^/]+\.html/i;

/**
 * @param {string | null | undefined} raw
 * @returns {string | null}
 */
export function canonicalBookingHotelUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  let u;
  try {
    u = new URL(raw.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, "");
  if (host !== "booking.com") return null;
  const path = u.pathname;
  if (!HOTEL_PATH_RE.test(path)) return null;
  return `https://www.booking.com${path}`;
}

/** @param {string} path e.g. /hotel/it/foo.html */
function bookingCountryFromPath(path) {
  const m = path.match(/\/hotel\/([a-z]{2})\//i);
  return m ? m[1].toLowerCase() : null;
}

/** Slug Booking con suffisso lingua/paese spurio (.no, .zh-tw) o path degenere. */
function isSuspiciousBookingSlug(hotelSlug) {
  if (!hotelSlug) return true;
  if (hotelSlug.startsWith("-") || hotelSlug.includes("nessun-nome")) return true;
  if (/\.[a-z]{2}-[a-z]{2}$/i.test(hotelSlug)) return true;
  return /\.[a-z]{2}$/i.test(hotelSlug) && !/\.it$/i.test(hotelSlug);
}

function bookingHotelSlug(canonicalUrl) {
  try {
    const path = new URL(canonicalUrl).pathname;
    const m = path.match(/\/hotel\/[a-z]{2}\/(.+)\.html$/i);
    return m ? m[1].toLowerCase() : null;
  } catch {
    return null;
  }
}

function nameTokens(name) {
  if (!name) return [];
  const stop = new Set([
    "hotel",
    "terme",
    "spa",
    "resort",
    "agriturismo",
    "bed",
    "breakfast",
    "bb",
    "b",
    "the",
    "and",
  ]);
  return name
    .toLowerCase()
    .split(/[^a-z0-9àèéìòù']+/i)
    .filter((t) => t.length > 2 && !stop.has(t));
}

/**
 * @param {Array<{ title?: string; link?: string; snippet?: string; position?: number }>} organic
 * @param {{ name?: string; city_name?: string | null; address?: string | null; slug?: string; booking_url_guess?: string | null }} [structure]
 * @param {{ preferCountry?: string }} [options]
 * @returns {string | null}
 */
export function pickBookingHotelUrlFromOrganic(organic, structure, options = {}) {
  if (!Array.isArray(organic)) return null;
  const preferCountry = (options.preferCountry ?? "it").toLowerCase();
  const city = structure?.city_name?.trim().toLowerCase() ?? "";
  const tokens = nameTokens(structure?.name ?? "");
  const hdSlug = structure?.slug?.toLowerCase() ?? "";
  const guessSlug = structure?.booking_url_guess
    ? bookingHotelSlug(canonicalBookingHotelUrl(structure.booking_url_guess) ?? "")
    : null;

  let bestUrl = null;
  let bestScore = -1;

  for (const row of organic) {
    const canonical = canonicalBookingHotelUrl(row?.link);
    if (!canonical) continue;

    const country = bookingCountryFromPath(new URL(canonical).pathname);
    if (preferCountry && country && country !== preferCountry) continue;

    const title = (row.title ?? "").toLowerCase();
    const snippet = (row.snippet ?? "").toLowerCase();
    let score = Math.max(0, 12 - (row.position ?? 12));

    const hotelSlug = bookingHotelSlug(canonical) ?? "";
    if (isSuspiciousBookingSlug(hotelSlug)) continue;

    const tokenHits = tokens.filter(
      (t) =>
        title.includes(t) ||
        snippet.includes(t) ||
        hotelSlug.includes(t.replace(/'/g, "")),
    );
    const cityHit = city && (title.includes(city) || snippet.includes(city));

    if (tokenHits.length === 0) continue;
    if (!cityHit && tokenHits.length < 2) continue;

    if (cityHit) score += 2;
    score += tokenHits.length * 3;

    if (hdSlug) {
      for (const t of tokens) {
        if (hdSlug.includes(t) && hotelSlug.includes(t)) score += 2;
      }
    }
    if (guessSlug && hotelSlug === guessSlug) score += 8;
    if (guessSlug && hotelSlug.replace(/\.it$/, "") === guessSlug.replace(/\.it$/, ""))
      score += 6;

    if (score > bestScore) {
      bestScore = score;
      bestUrl = canonical;
    }
  }

  return bestUrl;
}

/**
 * @param {{ name: string; city_name?: string | null; address?: string | null }} structure
 */
export function buildBookingSerperQuery(structure) {
  const name = structure.name?.trim() ?? "";
  const city = structure.city_name?.trim() ?? "";
  const parts = [`site:booking.com/hotel`, `"${name}"`];
  if (city) parts.push(city);
  return parts.join(" ");
}