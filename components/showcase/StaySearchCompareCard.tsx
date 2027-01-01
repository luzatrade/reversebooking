"use client";

import { Building2, Star } from "lucide-react";
import { BookingPartnerCta } from "@/components/affiliate/BookingPartnerCta";
import { ExpediaPartnerCta } from "@/components/affiliate/ExpediaPartnerCta";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { formatMessage } from "@/lib/i18n/format";
import type { StaySearchCompareItem } from "@/lib/stay-search/types";

type Props = {
  item: StaySearchCompareItem;
};

function formatPrice(value: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-GB" : "it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(value);
}

export function StaySearchCompareCard({ item }: Props) {
  const { locale, t } = useLanguage();
  const copy = t.showcase.homeStaySearch;
  const bookingPrice = item.booking ? formatPrice(item.booking.priceEur, locale) : null;
  const expediaPrice = item.expedia ? formatPrice(item.expedia.priceEur, locale) : null;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="relative h-40 w-full bg-zinc-100">
        {item.photoUrl ? (
          <img src={item.photoUrl} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            <Building2 className="h-10 w-10" aria-hidden />
          </div>
        )}
        {item.cheapestOn && item.cheapestOn !== "tie" ? (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {item.cheapestOn === "booking" ? copy.bestPriceBookingBadge : copy.bestPriceExpediaBadge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h2 className="text-base font-bold leading-snug text-[#0f4c81]">{item.name}</h2>
          {item.stars != null && item.stars > 0 ? (
            <p className="mt-1 inline-flex items-center gap-0.5 text-xs text-amber-600" aria-label={`${item.stars} stelle`}>
              {Array.from({ length: Math.min(5, item.stars) }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
              ))}
            </p>
          ) : null}
        </div>
        <div className="mt-auto space-y-2">
          {item.booking ? (
            <div className="space-y-1">
              {item.booking.affiliateHref ? (
                <BookingPartnerCta
                  href={item.booking.affiliateHref}
                  locale={locale}
                  variant="card"
                  priceLabel={bookingPrice ?? undefined}
                />
              ) : (
                <>
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center text-[11px] leading-snug text-amber-900">
                    {copy.affiliateLinkUnavailable}
                  </p>
                  {bookingPrice ? (
                    <p className="text-center text-[11px] font-semibold text-zinc-600">
                      {formatMessage(copy.channelTotalLine, { price: bookingPrice })}
                    </p>
                  ) : null}
                </>
              )}
            </div>
          ) : null}
          {item.expedia ? (
            <div className="space-y-1">
              {item.expedia.affiliateHref ? (
                <ExpediaPartnerCta
                  href={item.expedia.affiliateHref}
                  locale={locale}
                  priceLabel={expediaPrice ?? undefined}
                />
              ) : (
                <>
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center text-[11px] leading-snug text-amber-900">
                    {copy.affiliateLinkUnavailable}
                  </p>
                  {expediaPrice ? (
                    <p className="text-center text-[11px] font-semibold text-zinc-600">
                      {formatMessage(copy.channelTotalLine, { price: expediaPrice })}
                    </p>
                  ) : null}
                </>
              )}
            </div>
          ) : item.booking ? (
            <p className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-center text-[11px] leading-snug text-zinc-600">
              {copy.expediaUnavailableForProperty}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}