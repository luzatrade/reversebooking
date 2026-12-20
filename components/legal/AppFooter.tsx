"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { GlobalBookingPromoBanner, shouldShowGlobalBookingPromo } from "@/components/partners/GlobalBookingPromoBanner";
import { LegalFooterCompact } from "@/components/legal/LegalFooterCompact";
import { SiteFooter } from "@/components/legal/SiteFooter";
import { stripLocalePrefix } from "@/lib/i18n/routing";

/** Pagine legali/login che prima montavano SiteFooter nel layout `(public)`. */
const PUBLIC_SITE_FOOTER_PATHS = new Set([
  "/login",
  "/registrazione",
  "/note-legali",
  "/privacy-policy",
  "/cookie-policy",
  "/termini-e-condizioni",
  "/condizioni-abbonamento",
  "/contatti",
  "/cos-e-hotelsdrop",
  "/annunci",
  "/struttura",
]);

const COMPACT_PREFIXES = ["/struttura/", "/inserzionista/", "/console/", "/chat/", "/admin/", "/auth/"];

function needsFullFooter(pathname: string) {
  if (pathname === "/" || pathname === "/vetrina" || pathname.startsWith("/hotel/")) return true;
  if (PUBLIC_SITE_FOOTER_PATHS.has(pathname)) return true;
  if (pathname === "/catalogo" || pathname.startsWith("/destinazioni")) return true;
  if (pathname.startsWith("/guide") || pathname.startsWith("/glossario")) return true;
  return false;
}

function needsCompactFooter(pathname: string) {
  if (COMPACT_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
  return pathname === "/account" || pathname === "/scegli-account";
}

export function AppFooter() {
  const pathname = usePathname() ?? "/";
  const internalPath = stripLocalePrefix(pathname).pathname;

  const showPromo = shouldShowGlobalBookingPromo(pathname);
  let footer: ReactNode = null;
  if (needsFullFooter(internalPath)) footer = <SiteFooter />;
  else if (needsCompactFooter(internalPath)) footer = <LegalFooterCompact />;

  if (!showPromo && !footer) return null;

  return (
    <>
      {showPromo ? <GlobalBookingPromoBanner /> : null}
      {footer}
    </>
  );
}