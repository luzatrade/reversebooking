import { EXPEDIA_OFFERS_GENERIC_HREF } from "@/lib/affiliate/expedia-offers-links";
import { getStructurePartnerOffersCopy } from "@/lib/i18n/structure-partner-offers";
import { localizedPath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";

type Props = {
  locale: Locale;
  propertyName: string;
  cityName: string;
  /** Property CJ deep link when minted; otherwise hub `/offerte-booking`. */
  bookingHref: string | null;
};

const linkClass =
  "font-semibold text-[#0f4c81] underline-offset-2 hover:underline dark:text-sky-400";

export function StructureTravelPartnerOffersBlurb({
  locale,
  propertyName,
  cityName,
  bookingHref,
}: Props) {
  const copy = getStructurePartnerOffersCopy(locale);
  const bookingTarget =
    bookingHref?.trim() || localizedPath(locale, "/offerte-booking");
  const bookingExternal = Boolean(bookingHref?.trim());
  const expediaHref = EXPEDIA_OFFERS_GENERIC_HREF;
  const place =
    locale === "en"
      ? ` (${propertyName} in ${cityName})`
      : ` (${propertyName} a ${cityName})`;

  return (
    <section
      aria-label={copy.ariaLabel}
      className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/80 px-3 py-3 text-sm leading-relaxed text-zinc-700 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-zinc-300 sm:px-4"
    >
      <p>
        {copy.leadBeforeBooking}
        <a
          href={bookingTarget}
          className={linkClass}
          {...(bookingExternal
            ? { target: "_blank", rel: "noopener noreferrer sponsored" }
            : {})}
        >
          {copy.bookingLabel}
        </a>
        {copy.leadBetween}
        <a
          href={expediaHref}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={linkClass}
        >
          {copy.expediaLabel}
        </a>
        {copy.leadAfterExpedia}
        {place}
        {copy.leadTail}
      </p>
    </section>
  );
}