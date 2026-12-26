"use client";

import Link from "next/link";
import { Percent } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  BOOKING_OFFERS_BOOKING_SECTION_ID,
  BOOKING_OFFERS_EXPEDIA_SECTION_ID,
  BOOKING_OFFERS_INTERNAL_PATH,
} from "@/lib/i18n/booking-offers-content";
import { localizedPath } from "@/lib/i18n/routing";

/** Scorciatoie hub partner in alto sulla home (Booking + Expedia). */
export function TravelPartnerHomeCtas() {
  const { t, locale } = useLanguage();
  const copy = t.showcase.travelPartnerHomeCtas;
  const hub = localizedPath(locale, BOOKING_OFFERS_INTERNAL_PATH);

  return (
    <div
      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
      role="navigation"
      aria-label={copy.groupLabel}
    >
      <Link
        href={`${hub}#${BOOKING_OFFERS_BOOKING_SECTION_ID}`}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#003580]/30 bg-[#0071c2]/10 px-3 py-2.5 text-center text-xs font-bold text-[#003580] transition hover:bg-[#0071c2]/15 sm:text-sm"
      >
        <Percent className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>{copy.booking}</span>
      </Link>
      <Link
        href={`${hub}#${BOOKING_OFFERS_EXPEDIA_SECTION_ID}`}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1668e3]/35 bg-[#1668e3]/10 px-3 py-2.5 text-center text-xs font-bold text-[#0d2e5c] transition hover:bg-[#1668e3]/15 sm:text-sm"
      >
        <Percent className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>{copy.expedia}</span>
      </Link>
    </div>
  );
}