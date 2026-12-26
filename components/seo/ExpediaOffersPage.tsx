import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { SeoBreadcrumb } from "@/components/seo/SeoBreadcrumb";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { BOOKING_OFFERS_INTERNAL_PATH } from "@/lib/i18n/booking-offers-content";
import {
  EXPEDIA_OFFERS_INTERNAL_PATH,
  expediaOffersPageMeta,
  getExpediaOfferCards,
  getExpediaOffersFaq,
} from "@/lib/i18n/expedia-offers-content";
import { homePath, localizedPath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";
import { buildTravelPartnerOffersPageJsonLd } from "@/lib/seo/travel-partner-offers-jsonld";

const expediaCtaButtonClass =
  "group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1668e3] px-4 py-3 text-sm font-bold text-white shadow-sm ring-1 ring-[#0d2e5c]/25 transition hover:bg-[#1456c4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1668e3] sm:text-base";

export async function ExpediaOffersPage() {
  const locale = await getServerLocale();
  const meta = expediaOffersPageMeta(locale);
  const cards = getExpediaOfferCards(locale);
  const faq = getExpediaOffersFaq(locale);
  const pageUrl = canonicalUrl(localizedPath(locale, EXPEDIA_OFFERS_INTERNAL_PATH));
  const structuredData = buildTravelPartnerOffersPageJsonLd({
    locale,
    pageUrl,
    pageName: meta.h1,
    pageDescription: meta.description,
    partnerOrganization: "Expedia",
    cards: cards.map((c) => ({ href: c.href, title: c.title })),
    faq,
  });

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <JsonLdScript data={structuredData} />
      <SeoBreadcrumb
        items={[
          { label: locale === "en" ? "Home" : "Home", href: homePath(locale) },
          { label: meta.h1 },
        ]}
      />

      <header className="space-y-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[#0f4c81]">Expedia · partner</p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">{meta.h1}</h1>
        <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{meta.intro}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link
            href={localizedPath(locale, "/")}
            className="font-semibold text-[#0f4c81] underline-offset-2 hover:underline"
          >
            {meta.hotelsdropCta}
          </Link>
          <Link
            href={localizedPath(locale, BOOKING_OFFERS_INTERNAL_PATH)}
            className="font-semibold text-[#0071c2] underline-offset-2 hover:underline"
          >
            {meta.siblingPartnerLabel}
          </Link>
        </div>
      </header>

      <section
        className="space-y-4 rounded-2xl border border-[#1668e3]/20 bg-[#e8f0fa]/50 p-5 sm:p-6"
        aria-labelledby="expedia-partner-aeo-title"
      >
        <h2 id="expedia-partner-aeo-title" className="text-lg font-semibold text-zinc-950 sm:text-xl">
          {meta.aeoSectionTitle}
        </h2>
        {meta.aeoParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="text-sm leading-relaxed text-zinc-700 sm:text-base">
            {paragraph}
          </p>
        ))}
        <Link
          href={localizedPath(locale, "/catalogo")}
          className="inline-flex text-sm font-semibold text-[#0f4c81] underline-offset-2 hover:underline"
        >
          {meta.catalogLinkLabel}
        </Link>
      </section>

      <div className="space-y-6" role="list">
        {cards.map((card) => (
          <article
            key={card.id}
            role="listitem"
            className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            aria-labelledby={`expedia-offer-${card.id}-title`}
          >
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              aria-label={`${card.bannerHeading} — Expedia`}
              className="block"
            >
              <div className="flex min-h-[120px] items-end bg-gradient-to-br from-[#0d1f4a] via-[#1668e3] to-[#191e3b] px-5 py-6 sm:min-h-[140px] sm:px-6">
                <p className="text-lg font-bold tracking-tight text-white sm:text-xl">{card.bannerHeading}</p>
              </div>
            </a>
            <div className="space-y-3 p-5 sm:p-6">
              <h2 id={`expedia-offer-${card.id}-title`} className="text-lg font-semibold text-zinc-950">
                {card.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600">{card.description}</p>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className={expediaCtaButtonClass}
              >
                {card.ctaLabel}
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">{meta.disclosure}</p>

      <FaqSection items={faq} title={meta.faqTitle} id="expedia-offers-faq" />
    </div>
  );
}