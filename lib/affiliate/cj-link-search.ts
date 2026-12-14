/**
 * CJ Link Search API → clickUrl ufficiale (deep linking Booking.com).
 * @see https://developers.cj.com/docs/rest-apis/link-search
 *
 * Richiede server-side: CJ_PERSONAL_ACCESS_TOKEN + CJ_WEBSITE_PID (o NEXT_PUBLIC_CJ_WEBSITE_PID).
 */

const LINK_SEARCH_ENDPOINT = "https://link-search.api.cj.com/v2/link-search";

function websitePid(): string | null {
  return (
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    null
  );
}

function personalAccessToken(): string | null {
  return (
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim() ||
    null
  );
}

function defaultBookingLinkId(): string {
  return (
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    "15734767"
  );
}

/** Estrae il primo `<clickUrl>` dalla risposta XML Link Search. */
export function parseLinkSearchClickUrl(xml: string): string | null {
  const match = xml.match(/<clickUrl>([^<]+)<\/clickUrl>/i);
  const raw = match?.[1]?.trim();
  if (!raw) return null;
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"');
}

export type FetchCjBookingClickBaseOptions = {
  linkId?: string;
  websiteId?: string;
};

/**
 * Ottiene il clickUrl CJ per il link evergreen Booking (o link-id specifico).
 * Ritorna null se token mancante o API senza risultati.
 */
export async function fetchCjBookingClickBase(
  options?: FetchCjBookingClickBaseOptions,
): Promise<string | null> {
  const token = personalAccessToken();
  const websiteId = options?.websiteId ?? websitePid();
  const linkId = options?.linkId ?? defaultBookingLinkId();
  if (!token || !websiteId) return null;

  const params = new URLSearchParams({
    "website-id": websiteId,
    "link-id": linkId,
    "advertiser-ids": "4347401",
    "records-per-page": "1",
  });

  const res = await fetch(`${LINK_SEARCH_ENDPOINT}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 86400 },
  });

  const text = await res.text();
  if (!res.ok) {
    console.error("[cj-link-search] HTTP", res.status, text.slice(0, 300));
    return null;
  }

  const clickUrl = parseLinkSearchClickUrl(text);
  if (!clickUrl) {
    console.error("[cj-link-search] Nessun clickUrl nel payload");
    return null;
  }

  return clickUrl.replace(/\?$/, "");
}