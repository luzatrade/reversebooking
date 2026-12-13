/**
 * CJ site tag (am.js) — impression / link automation su pagine pubbliche.
 * @see CJ dashboard → tag prima di </body>
 */

export const CJ_AFFILIATE_SITE_SID = "bookinghotelsdrop";

export function cjWebsitePid(): string {
  return (
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    process.env.CJ_WEBSITE_PID?.trim() ||
    "101940249"
  );
}

export function buildCjSiteTagScriptSrc(options?: {
  websiteId?: string;
  sid?: string;
}): string {
  const websiteId = options?.websiteId ?? cjWebsitePid();
  const sid = (options?.sid ?? CJ_AFFILIATE_SITE_SID).trim();
  return `https://www.anrdoezrs.net/am/${websiteId}/include/allCj/sid/${encodeURIComponent(sid)}/impressions/page/am.js`;
}

/** Route prefix where we do not load third-party affiliate tags. */
const CJ_SITE_TAG_SKIP_PREFIXES = [
  "/console",
  "/struttura",
  "/agenzia",
  "/inserzionista",
  "/account",
  "/admin",
  "/chat",
  "/scegli-account",
  "/auth",
  "/api",
] as const;

function normalizePathForCj(pathname: string | null | undefined): string {
  const raw = pathname?.trim() || "/";
  const withoutLocale = raw.replace(/^\/(it|en|de|zh)(?=\/|$)/, "") || "/";
  return withoutLocale.startsWith("/") ? withoutLocale : `/${withoutLocale}`;
}

export function shouldLoadCjSiteTag(pathname: string | null | undefined): boolean {
  if (process.env.NEXT_PUBLIC_CJ_SITE_TAG_DISABLED === "1") return false;
  const internal = normalizePathForCj(pathname);
  return !CJ_SITE_TAG_SKIP_PREFIXES.some(
    (prefix) => internal === prefix || internal.startsWith(`${prefix}/`),
  );
}