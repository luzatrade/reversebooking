import Link from "next/link";
import {
  formatAeoCatalogMetrics,
  getAeoBookingPartnerText,
  getAeoEntityLastUpdated,
  getAeoOneLineAnswer,
} from "@/lib/seo/aeo-brand";
import type { LlmsCatalogStats } from "@/lib/seo/llms-content";
import { localizedPath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";
import { uiLocale } from "@/lib/i18n/ui-locale";

type Props = {
  locale: Locale;
  /** Variante compatta per home (sotto la ricerca). */
  compact?: boolean;
  /** Metriche catalogo (Princeton-style statistics). */
  stats?: LlmsCatalogStats | null;
  /** Mostra data ultimo aggiornamento entity copy. */
  showLastUpdated?: boolean;
  /** Nasconde l’intestazione «Su HotelsDrop» (es. accordion con CTA nel summary). */
  hideLabel?: boolean;
};

export function CitationBlock({
  locale,
  compact = false,
  stats = null,
  showLastUpdated = false,
  hideLabel = false,
}: Props) {
  const ui = uiLocale(locale);
  const text = getAeoOneLineAnswer(locale);
  const booking = getAeoBookingPartnerText(locale);
  const metricLines = stats ? formatAeoCatalogMetrics(stats, locale) : [];
  const lastUpdated = getAeoEntityLastUpdated(Boolean(stats));
  const updatedLabel =
    ui === "en" ? `Last updated: ${lastUpdated}` : `Ultimo aggiornamento: ${lastUpdated}`;
  const linkClass = "font-semibold text-[#0f4c81] hover:underline";

  return (
    <blockquote
      className={
        compact
          ? "mt-0 rounded-xl border border-[#0f4c81]/15 bg-[#e8f0f8]/50 px-3 py-2.5 sm:px-3.5 sm:py-3"
          : "mt-8 rounded-2xl border border-[#0f4c81]/20 bg-[#e8f0f8]/60 p-5 sm:p-6"
      }
    >
      {hideLabel ? null : (
        <p
          className={
            compact
              ? "text-[10px] font-semibold uppercase tracking-wide text-[#0f4c81] sm:text-[11px]"
              : "text-sm font-medium uppercase tracking-wide text-[#0f4c81] sm:text-xs"
          }
        >
          {ui === "en" ? "About HotelsDrop" : "Su HotelsDrop"}
        </p>
      )}
      <p
        className={
          compact
            ? hideLabel
              ? "text-xs leading-snug text-zinc-700 sm:text-[13px] sm:leading-5"
              : "mt-1.5 text-xs leading-snug text-zinc-700 sm:text-[13px] sm:leading-5"
            : hideLabel
              ? "text-base leading-relaxed text-zinc-800 sm:text-lg sm:leading-8"
              : "mt-3 text-base leading-relaxed text-zinc-800 sm:text-lg sm:leading-8"
        }
      >
        {text}
      </p>
      <p
        className={
          compact
            ? "mt-2 text-[11px] leading-snug text-zinc-600 sm:text-xs sm:leading-5"
            : "mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base sm:leading-7"
        }
      >
        {booking}
      </p>
      {metricLines.length > 0 ? (
        <ul
          className={
            compact
              ? "mt-2 list-inside list-disc text-[11px] leading-snug text-zinc-600 sm:text-xs"
              : "mt-4 list-inside list-disc text-sm leading-relaxed text-zinc-700"
          }
        >
          {metricLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}
      <p className={compact ? "mt-2 text-[11px] leading-snug sm:text-xs" : "mt-4 text-sm"}>
        <Link href={localizedPath(locale, "/cos-e-hotelsdrop")} className={linkClass}>
          {ui === "en" ? "What is HotelsDrop" : "Cos'è HotelsDrop"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/offerte-booking")} className={linkClass}>
          {ui === "en" ? "Booking.com offers" : "Offerte Booking.com"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/offerte-expedia")} className={linkClass}>
          {ui === "en" ? "Expedia offers" : "Offerte Expedia"}
        </Link>
        {!compact ? (
          <>
            {" · "}
            <Link href={localizedPath(locale, "/reverse-booking-vs-ota")} className={linkClass}>
              {ui === "en" ? "vs OTA" : "vs OTA"}
            </Link>
            {" · "}
            <Link href={localizedPath(locale, "/per-le-strutture")} className={linkClass}>
              {ui === "en" ? "For properties" : "Per le strutture"}
            </Link>
          </>
        ) : null}
      </p>
      {showLastUpdated ? (
        <p className={compact ? "mt-2 text-[10px] text-zinc-500 sm:text-[11px]" : "mt-4 text-xs text-zinc-500"}>
          <time dateTime={lastUpdated}>{updatedLabel}</time>
        </p>
      ) : null}
    </blockquote>
  );
}