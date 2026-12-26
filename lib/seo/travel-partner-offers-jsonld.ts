import type { Locale } from "@/lib/i18n/translations";
import type { FaqItem } from "@/lib/i18n/seo-marketing";
import { BRAND_DISPLAY, BRAND_NAME } from "@/lib/legal/company";
import { homePath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";

type PartnerListCard = {
  href: string;
  title: string;
};

type BuildTravelPartnerOffersJsonLdInput = {
  locale: Locale;
  pageUrl: string;
  pageName: string;
  pageDescription: string;
  partnerOrganization: "Booking.com" | "Expedia";
  cards: PartnerListCard[];
  faq: FaqItem[];
};

export function buildTravelPartnerOffersPageJsonLd({
  locale,
  pageUrl,
  pageName,
  pageDescription,
  partnerOrganization,
  cards,
  faq,
}: BuildTravelPartnerOffersJsonLdInput) {
  const home = canonicalUrl(homePath(locale));
  const itemListElement = cards.map((card, index) => ({
    "@type": "ListItem" as const,
    position: index + 1,
    name: `${partnerOrganization} — ${card.title}`,
    url: card.href,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageName,
        description: pageDescription,
        inLanguage: locale === "en" ? "en-GB" : "it-IT",
        about: [
          { "@type": "Organization", name: partnerOrganization },
          { "@type": "Organization", name: BRAND_NAME, alternateName: BRAND_DISPLAY },
        ],
        mainEntity: { "@id": `${pageUrl}#collection` },
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: pageName,
        url: pageUrl,
        description: pageDescription,
        numberOfItems: itemListElement.length,
        publisher: { "@type": "Organization", name: BRAND_NAME },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#partner-offers`,
        numberOfItems: itemListElement.length,
        itemListElement,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "en" ? "Home" : "Home", item: home },
          { "@type": "ListItem", position: 2, name: pageName, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export function bookingPartnerOffersMetadataKeywords(locale: Locale): string[] {
  if (locale === "en") {
    return [
      "Booking.com offers",
      "hotel booking partner",
      "HotelsDrop",
      "reverse booking",
      "Booking flights",
      "hotel deals",
    ];
  }
  return [
    "offerte Booking.com",
    "prenotazione hotel booking",
    "HotelsDrop",
    "reverse booking",
    "voli Booking",
    "offerte hotel",
  ];
}

export function expediaPartnerOffersMetadataKeywords(locale: Locale): string[] {
  if (locale === "en") {
    return [
      "Expedia offers",
      "hotel Expedia partner",
      "HotelsDrop",
      "reverse booking",
      "Expedia flights",
      "travel deals",
    ];
  }
  return [
    "offerte Expedia",
    "hotel expedia",
    "HotelsDrop",
    "reverse booking",
    "voli Expedia",
    "pacchetti viaggio",
  ];
}