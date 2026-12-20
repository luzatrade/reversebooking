"use client";

import { usePathname } from "next/navigation";
import { BookingPromoHomeBanner } from "@/components/partners/BookingPromoHomeBanner";
import { isLocaleHomePath, stripLocalePrefix } from "@/lib/i18n/routing";

/** Pagine pubbliche senza banner (home ha già la card in hero; offerte ha hub dedicato). */
const EXCLUDED_EXACT = new Set([
  "/",
  "/vetrina",
  "/offerte-booking",
  "/login",
  "/registrazione",
  "/scegli-account",
  "/annunci",
]);

const EXCLUDED_PREFIXES = [
  "/struttura",
  "/inserzionista",
  "/console",
  "/admin",
  "/chat",
  "/account",
  "/agenzia",
  "/auth",
  "/offerta",
  "/api",
];

export function shouldShowGlobalBookingPromo(pathname: string): boolean {
  const path = pathname.split("?")[0]?.replace(/\/+$/, "") || "/";
  if (isLocaleHomePath(path)) return false;

  const { pathname: internal } = stripLocalePrefix(path);
  if (EXCLUDED_EXACT.has(internal)) return false;
  return !EXCLUDED_PREFIXES.some(
    (prefix) => internal === prefix || internal.startsWith(`${prefix}/`),
  );
}

/** Banner CJ Booking −15% sopra il footer su pagine pubbliche (esclusa home). */
export function GlobalBookingPromoBanner() {
  const pathname = usePathname() ?? "/";
  if (!shouldShowGlobalBookingPromo(pathname)) return null;

  return (
    <div className="mt-auto border-t border-zinc-200/80 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <BookingPromoHomeBanner />
      </div>
    </div>
  );
}