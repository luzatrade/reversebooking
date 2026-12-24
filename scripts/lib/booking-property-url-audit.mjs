/**
 * Probe Booking property pages + euristiche slug (condiviso validate / remint gate).
 */

export const BOOKING_PROBE_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

export function bookingPathSlug(url) {
  const m = url.match(/\/hotel\/[a-z]{2}\/(.+)\.html$/i);
  return m ? m[1].toLowerCase().replace(/\.it$/i, "") : "";
}

export function normSlugKey(s) {
  return (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** Slug HotelsDrop = path Booking (tipico guess block → rischio 404 come Minuetto). */
export function slugEchoExact(slug, url) {
  const b = normSlugKey(bookingPathSlug(url));
  const a = normSlugKey(slug);
  return Boolean(a && b && a === b);
}

export function slugPathMismatch(slug, url) {
  const b = normSlugKey(bookingPathSlug(url));
  const a = normSlugKey(slug);
  if (!b || !a) return true;
  if (a === b || a.includes(b) || b.includes(a)) return false;
  let pref = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) pref++;
    else break;
  }
  return pref < Math.min(10, Math.min(a.length, b.length) * 0.55);
}

function detectNotFound(html, finalUrl) {
  const h = html.slice(0, 120_000).toLowerCase();
  if (/pagina non trovata|page not found|property is not available|doesn.?t exist|error404/i.test(h)) {
    return true;
  }
  if (/\"error\"[^]{0,40}404|status.?404/i.test(h)) return true;
  if (finalUrl.includes("/searchresults") || finalUrl.includes("/index.it.html")) return true;
  return false;
}

function looksLikeHotelPage(html) {
  return /"@type"\s*:\s*"Hotel"|property type="og:type"[^>]+website|b_hotel_name|hotel_address/i.test(html);
}

export async function probeBookingUrl(url) {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": BOOKING_PROBE_UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "it-IT,it;q=0.9,en;q=0.8",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(22000),
    });
    const html = await res.text();
    const finalUrl = res.url;
    if (res.status === 404) return { status: "not_found", http: 404, finalUrl };
    if (detectNotFound(html, finalUrl)) return { status: "not_found", http: res.status, finalUrl };
    if (res.status === 202 && !looksLikeHotelPage(html)) return { status: "inconclusive", http: 202, finalUrl };
    if (looksLikeHotelPage(html)) return { status: "ok", http: res.status, finalUrl };
    if (res.status >= 200 && res.status < 400) return { status: "inconclusive", http: res.status, finalUrl };
    return { status: "error", http: res.status, finalUrl };
  } catch (e) {
    return { status: "error", error: e.message };
  }
}

/** Issue per report e gate remint (booking_404 blocca il mint). */
export function classifyBookingUrlIssue({ slug, url, probe }) {
  if (!url) return "no_booking_url";
  const mismatch = slugPathMismatch(slug, url);
  if (probe.status === "not_found") return "booking_404";
  if (mismatch) return "slug_path_mismatch";
  if (probe.status === "inconclusive") return "probe_inconclusive";
  if (probe.status === "ok") return "ok";
  return "probe_error";
}

export const REMINT_SKIP_ISSUES = new Set(["booking_404", "no_booking_url"]);