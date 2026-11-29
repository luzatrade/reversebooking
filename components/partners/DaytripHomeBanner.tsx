"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  DAYTRIP_AFFILIATE_URL,
  DAYTRIP_BANNER_IMAGE_URL,
  DAYTRIP_LOGO_ICON_SRC,
  DAYTRIP_LOGO_WORDMARK_SRC,
} from "@/lib/partners/daytrip-affiliate";

/** Home cross-sell Daytrip: contenuto complementare, non parte del core Reverse Booking. */
export function DaytripHomeBanner() {
  const { t } = useLanguage();
  const copy = t.showcase.daytripBanner;

  return (
    <aside
      className="hd-bento-card relative p-3 sm:p-4"
      aria-label={copy.asideLabel}
      data-nosnippet
    >
      <a
        href={DAYTRIP_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="group flex items-center gap-3 sm:gap-4"
      >
        <div className="flex h-12 w-[5.25rem] shrink-0 items-center justify-center rounded-2xl border border-[#0f4c81]/10 bg-white px-2 sm:h-14 sm:w-28">
          {/* Wordmark su desktop; icona ufficiale su mobile */}
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG wordmark locale */}
          <img
            src={DAYTRIP_LOGO_WORDMARK_SRC}
            alt={copy.logoAlt}
            width={92}
            height={26}
            className="hidden h-[1.35rem] w-auto max-w-[6.5rem] object-contain sm:block sm:h-[1.55rem]"
          />
          <Image
            src={DAYTRIP_LOGO_ICON_SRC}
            alt={copy.logoAlt}
            width={40}
            height={40}
            className="h-9 w-9 rounded-lg object-contain sm:hidden"
          />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500">{copy.partnerBadge}</p>
          <h3 className="mt-1 font-brand text-[0.95rem] font-bold leading-snug text-zinc-900 sm:text-base">
            {copy.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
            {copy.subtitle}
            <span className="mt-1 inline-flex items-center gap-0.5 font-semibold text-[#0f4c81] sm:hidden">
              {copy.cta}
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </span>
          </p>
          <p className="sr-only">{copy.partnerDisclaimer}</p>
        </div>

        <span className="hidden shrink-0 items-center justify-center gap-1 rounded-full border border-[#0f4c81]/35 bg-white px-3.5 py-2 text-center text-[11px] font-bold uppercase tracking-wide text-[#0f4c81] transition group-hover:border-[#0f4c81] group-hover:bg-[#0f4c81] group-hover:text-white sm:inline-flex">
          {copy.cta}
          <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden />
        </span>
      </a>
      {/* Tracking affiliato CJ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={DAYTRIP_BANNER_IMAGE_URL}
        alt=""
        width={1}
        height={1}
        className="pointer-events-none absolute h-px w-px opacity-0"
        aria-hidden
        loading="lazy"
      />
    </aside>
  );
}