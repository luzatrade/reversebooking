"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { DAYTRIP_AFFILIATE_URL, DAYTRIP_BANNER_IMAGE_URL } from "@/lib/partners/daytrip-affiliate";
import { uiLocale } from "@/lib/i18n/ui-locale";

export function DaytripHomeBanner() {
  const { locale, t } = useLanguage();
  const ui = uiLocale(locale);
  const copy = t.showcase.daytripBanner;

  const imageAlt = ui === "it" ? "Trasferimenti privati e taxi con Daytrip" : "Private rides and transfers with Daytrip";

  return (
    <section className="hd-bento-card overflow-hidden p-0" aria-labelledby="daytrip-home-banner-title">
      <a
        href={DAYTRIP_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="group flex flex-col sm:flex-row sm:items-stretch"
      >
        <div className="relative h-28 w-full shrink-0 overflow-hidden bg-zinc-100 sm:h-auto sm:w-[38%] sm:max-w-[220px]">
          {/* eslint-disable-next-line @next/next/no-img-element -- banner affiliato esterno */}
          <img
            src={DAYTRIP_BANNER_IMAGE_URL}
            alt={imageAlt}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
            width={440}
            height={160}
          />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5 px-4 py-3.5 sm:px-5 sm:py-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500">{copy.partnerBadge}</p>
          <h2 id="daytrip-home-banner-title" className="text-base font-bold leading-snug text-zinc-900 sm:text-lg">
            {copy.title}
          </h2>
          <p className="text-sm leading-snug text-zinc-600">{copy.subtitle}</p>
          <span className="mt-2 inline-flex w-full max-w-xs items-center justify-center rounded-full border-2 border-[#0f4c81] bg-white px-4 py-2 text-sm font-bold uppercase tracking-wide text-[#0f4c81] transition group-hover:bg-[#0f4c81] group-hover:text-white sm:w-auto">
            {copy.cta}
          </span>
        </div>
      </a>
    </section>
  );
}