import Image from "next/image";
import type { Locale } from "@/lib/i18n/translations";

type Variant = "card" | "hero";

type Props = {
  href: string;
  locale: Locale;
  variant?: Variant;
  className?: string;
};

const copy = {
  it: { line1: "Viaggia sereno,", line2: "prenota su", logoAlt: "Booking.com" },
  en: { line1: "Travel worry-free,", line2: "book on", logoAlt: "Booking.com" },
} as const;

/** Logo height tracks the adjacent copy cap height (Booking wordmark is very wide). */
const heroLogoClass =
  "h-[1em] min-h-[1.1rem] w-auto max-w-[min(11rem,calc(100vw-3rem))] shrink-0 object-contain object-left sm:min-h-[1.25rem]";
const cardLogoClass =
  "h-[1em] min-h-[0.75rem] w-auto max-w-[min(7.5rem,calc(100vw-5rem))] shrink-0 object-contain object-left sm:min-h-[0.85rem]";

export function BookingPartnerCta({ href, locale, variant = "card", className = "" }: Props) {
  const c = copy[locale === "en" ? "en" : "it"];

  if (variant === "hero") {
    return (
      <div className={`border-b border-zinc-200 bg-[#003580]/[0.06] px-4 py-3.5 dark:border-zinc-800 dark:bg-[#003580]/20 sm:px-6 ${className}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-center text-lg font-semibold leading-tight text-zinc-800 transition hover:text-[#003580] dark:text-zinc-100 dark:hover:text-blue-200 sm:text-xl"
        >
          <span>{c.line1}</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>{c.line2}</span>
            <Image
              src="/images/partners/booking-com-logo.png"
              alt={c.logoAlt}
              width={302}
              height={50}
              className={heroLogoClass}
              priority={false}
            />
          </span>
        </a>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`mt-2 inline-flex w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 rounded-xl border border-[#003580]/15 bg-[#003580]/[0.05] px-2.5 py-2.5 text-center text-[11px] font-semibold leading-tight text-zinc-800 transition hover:border-[#003580]/35 hover:bg-[#003580]/10 dark:text-zinc-100 sm:text-xs ${className}`}
    >
      <span>{c.line1}</span>
      <span>{c.line2}</span>
      <Image
        src="/images/partners/booking-com-logo.png"
        alt={c.logoAlt}
        width={240}
        height={40}
        className={cardLogoClass}
      />
    </a>
  );
}