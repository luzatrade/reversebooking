import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/translations";

type Variant = "card" | "hero";

type Props = {
  href: string | null;
  locale: Locale;
  variant?: Variant;
  /** Totale da ricerca soggiorno (Confronta prezzi); omesso su catalogo senza date. */
  priceLabel?: string;
  className?: string;
};

const copy = {
  it: {
    estimatedTotal: "Totale stimato",
    line1: "Viaggia sereno,",
    line2: "prenota su",
    logoAlt: "Booking.com",
  },
  en: {
    estimatedTotal: "Estimated total",
    line1: "Travel worry-free,",
    line2: "book on",
    logoAlt: "Booking.com",
  },
} as const;

const BOOKING_LOGO = "/images/partners/booking-com-logo.png";

const buttonBase =
  "group relative flex w-full rounded-xl bg-[#0071c2] text-white shadow-sm ring-1 ring-[#003580]/25 transition hover:bg-[#0062a8] hover:shadow-md active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071c2]";

const logoWrapClass =
  "inline-flex shrink-0 items-center rounded-md bg-white px-1.5 py-0.5 shadow-sm";

const logoImgCard = "h-[0.75rem] min-h-[0.7rem] w-auto max-w-[4.75rem] object-contain sm:min-h-[0.8rem] sm:max-w-[5.25rem]";
const logoImgHero = "h-[0.9rem] min-h-[0.8rem] w-auto max-w-[5.5rem] object-contain sm:min-h-[0.95rem] sm:max-w-[6.25rem]";

export function BookingPartnerCta({
  href,
  locale,
  variant = "card",
  priceLabel,
  className = "",
}: Props) {
  if (!href?.trim()) return null;

  const c = copy[locale === "en" ? "en" : "it"];
  const aria =
    locale === "en"
      ? priceLabel
        ? `Book on Booking.com — estimated total ${priceLabel} (opens in a new tab)`
        : "Book on Booking.com — travel worry-free (opens in a new tab)"
      : priceLabel
        ? `Prenota su Booking.com — totale stimato ${priceLabel} (si apre in una nuova scheda)`
        : "Prenota su Booking.com — viaggia sereno (si apre in una nuova scheda)";

  const layoutClass = priceLabel
    ? "flex-col items-center justify-center gap-1 py-2.5"
    : "items-center justify-center gap-2 px-3 py-2.5 sm:px-4";

  const label = (
  <>
      {priceLabel ? (
        <span className="text-[11px] font-medium text-white/95">
          {c.estimatedTotal}: <span className="font-bold text-white">{priceLabel}</span>
        </span>
      ) : null}
      <span className="flex w-full items-center justify-center gap-2">
        <span className="flex min-w-0 flex-col items-center gap-0.5 text-center leading-tight sm:flex-row sm:gap-2">
          <span className="text-[11px] font-medium text-white/95 sm:text-xs">{c.line1}</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs font-bold sm:text-sm">
            <span>{c.line2}</span>
            <span className={logoWrapClass}>
              <Image
                src={BOOKING_LOGO}
                alt={c.logoAlt}
                width={302}
                height={50}
                className={variant === "hero" ? logoImgHero : logoImgCard}
              />
            </span>
          </span>
        </span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-white/90 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-[1.1rem] sm:w-[1.1rem]"
          aria-hidden
        />
      </span>
    </>
  );

  if (variant === "hero") {
    return (
      <div className={`border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/50 sm:px-6 ${className}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={aria}
          className={`${buttonBase} ${layoutClass} mx-auto min-h-[3.25rem] max-w-3xl px-4 sm:min-h-[3.5rem] sm:px-6`}
        >
          {label}
        </a>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={aria}
      className={`${buttonBase} ${layoutClass} mt-2 min-h-[2.75rem] sm:min-h-[3rem] ${className}`}
    >
      {label}
    </a>
  );
}