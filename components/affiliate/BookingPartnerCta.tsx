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

export function BookingPartnerCta({ href, locale, variant = "card", className = "" }: Props) {
  const c = copy[locale === "en" ? "en" : "it"];

  if (variant === "hero") {
    return (
      <div className={`border-b border-zinc-200 bg-[#003580]/[0.06] px-4 py-3 dark:border-zinc-800 dark:bg-[#003580]/20 sm:px-6 ${className}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm font-semibold text-zinc-800 transition hover:text-[#003580] dark:text-zinc-100 dark:hover:text-blue-200 sm:text-base"
        >
          <span>{c.line1}</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <span>{c.line2}</span>
            <Image
              src="/images/partners/booking-com-logo.png"
              alt={c.logoAlt}
              width={120}
              height={24}
              className="h-5 w-auto max-w-[7.5rem] object-contain object-left sm:h-6 sm:max-w-[8.5rem]"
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
      className={`mt-2 flex w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 rounded-xl border border-[#003580]/15 bg-[#003580]/[0.05] px-2.5 py-2 text-center text-[10px] font-semibold leading-snug text-zinc-800 transition hover:border-[#003580]/35 hover:bg-[#003580]/10 dark:text-zinc-100 sm:text-[11px] ${className}`}
    >
      <span>{c.line1}</span>
      <span>{c.line2}</span>
      <Image
        src="/images/partners/booking-com-logo.png"
        alt={c.logoAlt}
        width={96}
        height={20}
        className="h-4 w-auto max-w-[5.5rem] object-contain sm:h-[18px] sm:max-w-[6.25rem]"
      />
    </a>
  );
}