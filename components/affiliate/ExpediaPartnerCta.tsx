import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/translations";

type Props = {
  href: string | null;
  locale: Locale;
  priceLabel?: string;
  className?: string;
};

const copy = {
  it: { line1: "Totale stimato", line2: "prenota su", brand: "Expedia" },
  en: { line1: "Estimated total", line2: "book on", brand: "Expedia" },
} as const;

const buttonBase =
  "group relative flex w-full flex-col items-center justify-center gap-1 rounded-xl bg-[#1668e3] px-3 py-2.5 text-white shadow-sm ring-1 ring-[#0d2e5c]/25 transition hover:bg-[#1456c4] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1668e3]";

export function ExpediaPartnerCta({ href, locale, priceLabel, className = "" }: Props) {
  if (!href?.trim()) return null;

  const c = copy[locale === "en" ? "en" : "it"];
  const aria =
    locale === "en"
      ? "Book on Expedia (opens in a new tab)"
      : "Prenota su Expedia (si apre in una nuova scheda)";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`${buttonBase} ${className}`}
      aria-label={aria}
    >
      {priceLabel ? (
        <span className="text-[11px] font-medium text-white/95">
          {c.line1}: <span className="font-bold text-white">{priceLabel}</span>
        </span>
      ) : null}
      <span className="inline-flex items-center gap-1.5 text-xs font-bold sm:text-sm">
        <span>{c.line2}</span>
        <span className="rounded bg-white/15 px-1.5 py-0.5">{c.brand}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/90" aria-hidden />
      </span>
    </a>
  );
}