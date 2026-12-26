import type { Metadata } from "next";
import { BookingOffersPage } from "@/components/seo/BookingOffersPage";
import {
  BOOKING_OFFERS_INTERNAL_PATH,
  bookingOffersPageMeta,
} from "@/lib/i18n/booking-offers-content";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";
import { bookingPartnerOffersMetadataKeywords } from "@/lib/seo/travel-partner-offers-jsonld";
import { BRAND_NAME } from "@/lib/legal/company";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const meta = bookingOffersPageMeta(locale);
  const absolute = meta.title.endsWith(BRAND_NAME) ? meta.title : `${meta.title}`;

  return {
    title: { absolute },
    description: meta.description,
    keywords: bookingPartnerOffersMetadataKeywords(locale),
    alternates: buildLanguageAlternates(BOOKING_OFFERS_INTERNAL_PATH, locale),
    robots: { index: true, follow: true },
    openGraph: buildOpenGraph({
      title: meta.title,
      description: meta.description,
      path: BOOKING_OFFERS_INTERNAL_PATH,
      locale,
    }),
    twitter: buildTwitterCard({ title: meta.title, description: meta.description }),
  };
}

export default async function OfferteBookingRoute() {
  return (
    <main>
      <BookingOffersPage />
    </main>
  );
}