/**
 * CJ → Expedia.it affiliate deep links (Expedia Italy program).
 * @see lib/affiliate/cj-booking.ts — stesso pattern clickUrl + url= + sid=
 */

import { cache } from "react";
import { parseLinkSearchClickUrl } from "@/lib/affiliate/cj-link-search";

const LINK_SEARCH_ENDPOINT = "https://link-search.api.cj.com/v2/link-search";

const DEFAULT_EXPEDIA_IT_ADVERTISER_ID = "5289017";
const DEFAULT_EXPEDIA_IT_EVERGREEN_LINK_ID = "13852465";

function personalAccessToken(): string | null {
  return (
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim() ||
    null
  );
}

function websitePid(): string | null {
  return (
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    null
  );
}

function expediaAdvertiserId(): string {
  return (
    process.env.CJ_EXPEDIA_IT_ADVERTISER_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_EXPEDIA_IT_ADVERTISER_ID?.trim() ||
    DEFAULT_EXPEDIA_IT_ADVERTISER_ID
  );
}

function expediaEvergreenLinkId(): string {
  return (
    process.env.CJ_EXPEDIA_IT_EVERGREEN_LINK_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_EXPEDIA_IT_EVERGREEN_LINK_ID?.trim() ||
    DEFAULT_EXPEDIA_IT_EVERGREEN_LINK_ID
  );
}

function stripClickUrlTimestamp(clickUrl: string): string {
  return clickUrl.replace(/\?$/, "").replace(/-\d{13}$/, "");
}

export async function fetchCjExpediaItClickBase(): Promise<string | null> {
  const token = personalAccessToken();
  const websiteId = websitePid();
  if (!token || !websiteId) return null;

  const params = new URLSearchParams({
    "website-id": websiteId,
    "link-id": expediaEvergreenLinkId(),
    "advertiser-ids": expediaAdvertiserId(),
    "records-per-page": "1",
  });

  const res = await fetch(`${LINK_SEARCH_ENDPOINT}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 86400 },
  });

  const text = await res.text();
  if (!res.ok) {
    console.error("[cj-expedia] HTTP", res.status, text.slice(0, 300));
    return null;
  }

  const clickUrl = parseLinkSearchClickUrl(text);
  if (!clickUrl) return null;
  return stripClickUrlTimestamp(clickUrl);
}

function fallbackExpediaClickBase(): string {
  const fromEnv =
    process.env.CJ_EXPEDIA_CLICK_URL?.trim() ||
    process.env.NEXT_PUBLIC_CJ_EXPEDIA_CLICK_BASE?.trim();
  if (fromEnv) return stripClickUrlTimestamp(fromEnv);
  const pid = websitePid() || "101940249";
  const linkId = expediaEvergreenLinkId();
  return `https://www.anrdoezrs.net/click-${pid}-${linkId}`;
}

const resolveCjExpediaClickBase = cache(async (): Promise<string> => {
  const fromApi = await fetchCjExpediaItClickBase();
  if (fromApi) return fromApi;
  return fallbackExpediaClickBase();
});

export function cleanExpediaPropertyUrl(url: string): string {
  const parsed = new URL(url.trim());
  parsed.search = "";
  parsed.hash = "";
  return parsed.toString();
}

/** URL destinazione CJ: mantiene query stay (chkin/chkout) se presenti. */
function expediaDestinationForAffiliate(url: string): string {
  const parsed = new URL(url.trim());
  parsed.hash = "";
  return parsed.toString();
}

export function buildCjExpediaDeepLink(
  expediaPropertyUrl: string,
  options?: { sid?: string; clickBase?: string },
): string {
  const base = (options?.clickBase ?? fallbackExpediaClickBase()).trim();
  const u = new URL(base);
  u.searchParams.set("url", expediaDestinationForAffiliate(expediaPropertyUrl));
  const sid = options?.sid?.trim() || "expediahotelsdrop";
  u.searchParams.set("sid", sid);
  return u.toString();
}

/** Property Expedia pulita → deep link CTA (Link Search IT_HP + url=). */
export async function createCjDeepLinkForCleanExpediaPropertyUrl(
  cleanExpediaPropertyUrl: string,
  options?: { sid?: string },
): Promise<string> {
  const clickBase = await resolveCjExpediaClickBase();
  return buildCjExpediaDeepLink(cleanExpediaPropertyUrl, {
    clickBase,
    sid: options?.sid,
  });
}