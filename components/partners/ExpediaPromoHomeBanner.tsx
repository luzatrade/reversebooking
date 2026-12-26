"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  EXPEDIA_PROMO_AFFILIATE_URL,
  EXPEDIA_PROMO_HERO_IMAGE_SRC,
} from "@/lib/partners/expedia-promo-affiliate";

/** Promozione Expedia CJ −25% (home, sotto Daytrip). */
export function ExpediaPromoHomeBanner() {
  const { t } = useLanguage();
  const copy = t.showcase.expediaPromoBanner;

  return (
    <aside
      className="hd-bento-card overflow-hidden p-0"
      aria-label={copy.asideLabel}
      data-nosnippet
    >
      <a
        href={EXPEDIA_PROMO_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="group relative block min-h-[9.5rem] sm:min-h-[10.5rem]"
      >
        <Image
          src={EXPEDIA_PROMO_HERO_IMAGE_SRC}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, min(80rem, 100vw)"
          className="object-cover object-left"
          priority={false}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/55 to-black/85 sm:via-black/45 sm:to-black/75"
          aria-hidden
        />

        <div className="relative flex min-h-[9.5rem] flex-col justify-center p-3.5 pl-[4.75rem] sm:min-h-[10.5rem] sm:pl-[7.5rem] sm:p-5">
          <div className="max-w-[min(100%,22rem)] sm:max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80 sm:text-xs">
              {copy.partnerBadge}
            </p>
            <p className="mt-1 text-base font-bold leading-snug text-white sm:text-xl sm:leading-tight">
              {copy.promoHeadline}
            </p>
          </div>

          <span className="mt-3 inline-flex w-max items-center gap-1 rounded-md bg-[#1668e3] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition group-hover:bg-[#1456c4] sm:mt-4 sm:text-sm">
            {copy.cta}
            <ArrowUpRight className="h-3.5 w-3.5 opacity-90" aria-hidden />
          </span>
        </div>
      </a>
      <p className="sr-only">{copy.partnerDisclaimer}</p>
    </aside>
  );
}