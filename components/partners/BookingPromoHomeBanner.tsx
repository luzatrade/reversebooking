"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  BOOKING_PROMO_AFFILIATE_URL,
  BOOKING_PROMO_HERO_IMAGE_SRC,
} from "@/lib/partners/booking-promo-affiliate";

const BOOKING_LOGO_SRC = "/images/partners/booking-com-logo.png";

/** Promozione Booking.com CJ −15% (home, hub destinazione, catalogo, sopra griglia strutture). */
export function BookingPromoHomeBanner() {
  const { t } = useLanguage();
  const copy = t.showcase.bookingPromoBanner;

  return (
    <aside
      className="hd-bento-card overflow-hidden p-0"
      aria-label={copy.asideLabel}
      data-nosnippet
    >
      <a
        href={BOOKING_PROMO_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="group relative block min-h-[9.5rem] sm:min-h-[10.5rem]"
      >
        <Image
          src={BOOKING_PROMO_HERO_IMAGE_SRC}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw,  min(80rem, 100vw)"
          className="object-cover object-[65%_center] sm:object-center"
          priority={false}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/88 via-[#0a1628]/55 to-[#0a1628]/25 sm:from-[#0a1628]/80 sm:via-[#0a1628]/45 sm:to-transparent"
          aria-hidden
        />

        <div className="relative flex min-h-[9.5rem] flex-col justify-between p-3.5 sm:min-h-[10.5rem] sm:p-5">
          <div className="max-w-[min(100%,20rem)] sm:max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80 sm:text-xs">
              {copy.partnerBadge}
            </p>
            <p className="mt-1 text-base font-bold leading-snug text-white sm:text-xl sm:leading-tight">
              {copy.promoHeadline}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-semibold leading-tight text-white sm:mt-2.5 sm:text-base">
              <span>{copy.line1}</span>
              <span className="inline-flex flex-wrap items-center gap-x-1.5">
                <span>{copy.line2}</span>
                <span className="inline-flex rounded bg-white/95 px-1.5 py-0.5">
                  <Image
                    src={BOOKING_LOGO_SRC}
                    alt={copy.logoAlt}
                    width={302}
                    height={50}
                    className="h-[0.85em] min-h-[0.7rem] w-auto max-w-[5.5rem] object-contain object-left sm:min-h-[0.8rem] sm:max-w-[6.5rem]"
                  />
                </span>
              </span>
            </p>
          </div>

          <span className="mt-3 inline-flex w-max items-center gap-1 rounded-md bg-[#0071c2] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition group-hover:bg-[#0062a8] sm:mt-0 sm:text-sm">
            {copy.cta}
            <ArrowUpRight className="h-3.5 w-3.5 opacity-90" aria-hidden />
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-2.5 right-2.5 hidden rounded bg-white/90 px-1.5 py-0.5 sm:block">
          <Image
            src={BOOKING_LOGO_SRC}
            alt=""
            width={302}
            height={50}
            className="h-3.5 w-auto max-w-[5rem] object-contain opacity-90"
            aria-hidden
          />
        </div>
      </a>
      <p className="sr-only">{copy.partnerDisclaimer}</p>
    </aside>
  );
}