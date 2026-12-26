import type { Locale } from "@/lib/i18n/translations";
import type { BookingOfferCard, ExpediaOfferCard } from "@/lib/i18n/booking-offers-content";
import type { FaqItem } from "@/lib/i18n/seo-marketing";
import { BRAND_DISPLAY, BRAND_NAME } from "@/lib/legal/company";
import { homePath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";

type BuildTravelPartnerOffersJsonLdInput = {
  locale: Locale;
  pageUrl: string;
  pageName: string;
  pageDescription: string;
  bookingCards: BookingOfferCard[];
  expediaCards: ExpediaOfferCard[];
  faq: FaqItem[];
};

export function buildTravelPartnerOffersPageJsonLd({
  locale,
  pageUrl,
  pageName,
  pageDescription,
  bookingCards,
  expediaCards,
  faq,
}: BuildTravelPartnerOffersJsonLdInput) {
  const home = canonicalUrl(homePath(locale));
  const itemListElement = [
    ...bookingCards.map((card, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: `Booking.com — ${card.title}`,
      url: card.href,
    })),
    ...expediaCards.map((card, index) => ({
      "@type": "ListItem" as const,
      position: bookingCards.length + index + 1,
      name: `Expedia — ${card.title}`,
      url: card.href,
    })),
  ];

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
          { "@type": "Organization", name: "Booking.com" },
          { "@type": "Organization", name: "Expedia" },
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

export function travelPartnerOffersMetadataKeywords(locale: Locale): string[] {
  if (locale === "en") {
    return [
      "Booking.com offers",
      "Expedia offers",
      "hotel booking partner",
      "HotelsDrop",
      "reverse booking",
      "travel affiliate",
      "hotel deals",
    ];
  }
  return [
    "offerte Booking.com",
    "offerte Expedia",
    "prenotazione hotel booking",
    "hotel expedia",
    "HotelsDrop",
    "reverse booking",
    "link partner viaggio",
    "offerte hotel",
  ];
}