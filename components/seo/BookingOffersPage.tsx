import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { SeoBreadcrumb } from "@/components/seo/SeoBreadcrumb";
import { getServerLocale } from "@/lib/i18n/get-translations";
import {
  BOOKING_OFFERS_INTERNAL_PATH,
  bookingOffersPageMeta,
  getBookingOfferCards,
  getBookingOffersFaq,
} from "@/lib/i18n/booking-offers-content";
import { homePath, localizedPath } from "@/lib/i18n/routing";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { canonicalUrl } from "@/lib/seo/canonical";

const ctaButtonClass =
  "group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0071c2] px-4 py-3 text-sm font-bold text-white shadow-sm ring-1 ring-[#003580]/25 transition hover:bg-[#0062a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071c2] sm:text-base";

export async function BookingOffersPage() {
  const locale = await getServerLocale();
  const meta = bookingOffersPageMeta(locale);
  const cards = getBookingOfferCards(locale);
  const faq = getBookingOffersFaq(locale);
  const pageUrl = canonicalUrl(localizedPath(locale, BOOKING_OFFERS_INTERNAL_PATH));
  const faqJsonLd = buildFaqPageJsonLd(faq, pageUrl);

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <JsonLdScript data={faqJsonLd} />
      <SeoBreadcrumb
        items={[
          { label: locale === "en" ? "Home" : "Home", href: homePath(locale) },
          { label: meta.h1 },
        ]}
      />

      <header className="space-y-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[#0f4c81]">Booking.com · partner</p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">{meta.h1}</h1>
        <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{meta.intro}</p>
        <Link
          href={localizedPath(locale, "/")}
          className="inline-flex text-sm font-semibold text-[#0f4c81] underline-offset-2 hover:underline"
        >
          {meta.hotelsdropCta}
        </Link>
      </header>

      <div className="space-y-6" role="list">
        {cards.map((card) => (
          <article
            key={card.id}
            role="listitem"
            className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            aria-labelledby={`booking-offer-${card.id}-title`}
          >
            <PlatformBannerLink href={card.href} ariaLabel={card.bannerAlt}>
              <Image
                src={card.bannerSrc}
                alt={card.bannerAlt}
                width={1200}
                height={400}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </PlatformBannerLink>
            <div className="space-y-3 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id={`booking-offer-${card.id}-title`} className="text-lg font-semibold text-zinc-950">
                  {card.title}
                </h2>
                {card.promoBadge ? (
                  <span className="rounded-full bg-[#003580] px-2.5 py-0.5 text-xs font-bold text-white">
                    {card.promoBadge}
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-relaxed text-zinc-600">{card.description}</p>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className={ctaButtonClass}
              >
                {card.ctaLabel}
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">{meta.disclosure}</p>

      <FaqSection items={faq} title={meta.faqTitle} id="booking-offers-faq" />
    </div>
  );
}

function PlatformBannerLink({
  href,
  ariaLabel,
  children,
}: {
  href: string;
  ariaLabel: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer sponsored" aria-label={ariaLabel} className="block">
      {children}
    </a>
  );
}