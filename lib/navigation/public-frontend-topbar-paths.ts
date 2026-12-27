import { stripLocalePrefix } from "@/lib/i18n/routing";

/** Pagine catalogo/marketing con topbar stile home (logo + pillole partner). */
export function usesPublicFrontendTopbar(pathname: string): boolean {
  const path = stripLocalePrefix(pathname).pathname;
  if (path === "/offerte-booking" || path === "/offerte-expedia") return true;
  if (path === "/catalogo") return true;
  if (path === "/destinazioni" || path.startsWith("/destinazioni/")) return true;
  return false;
}