import type { Metadata } from "next";
import { ExpediaOffersPage } from "@/components/seo/ExpediaOffersPage";
import {
  EXPEDIA_OFFERS_INTERNAL_PATH,
  expediaOffersPageMeta,
} from "@/lib/i18n/expedia-offers-content";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";
import { expediaPartnerOffersMetadataKeywords } from "@/lib/seo/travel-partner-offers-jsonld";
import { BRAND_NAME } from "@/lib/legal/company";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const meta = expediaOffersPageMeta(locale);
  const absolute = meta.title.endsWith(BRAND_NAME) ? meta.title : `${meta.title}`;

  return {
    title: { absolute },
    description: meta.description,
    keywords: expediaPartnerOffersMetadataKeywords(locale),
    alternates: buildLanguageAlternates(EXPEDIA_OFFERS_INTERNAL_PATH, locale),
    robots: { index: true, follow: true },
    openGraph: buildOpenGraph({
      title: meta.title,
      description: meta.description,
      path: EXPEDIA_OFFERS_INTERNAL_PATH,
      locale,
    }),
    twitter: buildTwitterCard({ title: meta.title, description: meta.description }),
  };
}

export default async function OfferteExpediaRoute() {
  return (
    <main>
      <ExpediaOffersPage />
    </main>
  );
}