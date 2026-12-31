import Link from "next/link";
import { CitationBlock } from "@/components/seo/CitationBlock";
import { localizedPath } from "@/lib/i18n/routing";
import type { LlmsCatalogStats } from "@/lib/seo/llms-content";
import type { Locale } from "@/lib/i18n/translations";
import { formatAeoCatalogMetrics } from "@/lib/seo/aeo-brand";
import { uiLocale } from "@/lib/i18n/ui-locale";

type Props = {
  locale: Locale;
  stats: LlmsCatalogStats | null;
};

/** Blocco citabile AEO sulla home: chiuso di default, CTA «SU HOTELSDROP» nel summary. */
export function HomeHotelsDropCitationAccordion({ locale, stats }: Props) {
  const ui = uiLocale(locale);
  const summaryCta = ui === "en" ? "About HotelsDrop" : "SU HOTELSDROP";
  const metricHint =
    stats && stats.structureCount > 0
      ? formatAeoCatalogMetrics(stats, locale)[0]
      : ui === "en"
        ? "Reverse booking and partner offers"
        : "Reverse booking e offerte partner";

  const entityHref = localizedPath(locale, "/cos-e-hotelsdrop");
  const entityCta = ui === "en" ? "What is HotelsDrop" : "Cos'è HotelsDrop";

  return (
    <details className="group overflow-hidden rounded-2xl border border-[#0f4c81]/25 bg-[#e8f0f8]/40">
      <summary className="cursor-pointer list-none px-3 py-2.5 marker:content-none sm:px-4 sm:py-3 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center justify-between gap-3">
          <span className="min-w-0">
            <span className="inline-flex w-full items-center justify-center rounded-full border-2 border-[#0f4c81] bg-white px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-[#0f4c81] transition group-open:bg-[#0f4c81]/5 sm:text-sm">
              {summaryCta}
            </span>
            <span className="mt-1.5 block text-center text-[10px] leading-snug text-zinc-600 sm:text-[11px]">
              {metricHint}
            </span>
          </span>
          <span
            className="shrink-0 text-lg text-[#0f4c81]/70 transition group-open:rotate-180"
            aria-hidden="true"
          >
            ▾
          </span>
        </span>
      </summary>

      <div className="border-t border-[#0f4c81]/15 px-2 pb-3 pt-1 sm:px-3 sm:pb-4">
        <CitationBlock locale={locale} compact stats={stats} hideLabel />
        <div className="mt-2 flex justify-center px-1">
          <Link
            href={entityHref}
            className="w-full rounded-full bg-[#0f4c81] px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-[#0d3d66]"
          >
            {entityCta}
          </Link>
        </div>
      </div>
    </details>
  );
}