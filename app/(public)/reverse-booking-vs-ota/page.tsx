import type { Metadata } from "next";
import Link from "next/link";
import { CitationBlock } from "@/components/seo/CitationBlock";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { OtaComparisonTable } from "@/components/seo/OtaComparisonTable";
import { getServerLocale, getServerTranslations } from "@/lib/i18n/get-translations";
import { getHomeFaq } from "@/lib/i18n/seo-marketing";
import { localizedPath } from "@/lib/i18n/routing";
import { BRAND_NAME } from "@/lib/legal/company";
import { getAeoEntityLastUpdated, getOtaComparisonPageCopy } from "@/lib/seo/aeo-brand";
import { canonicalUrl } from "@/lib/seo/canonical";
import { buildEntityWebPageJsonLd } from "@/lib/seo/entity-webpage-jsonld";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { fetchLlmsCatalogStats } from "@/lib/seo/llms-stats";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const copy = getOtaComparisonPageCopy(locale);
  const title = `${copy.title} · ${BRAND_NAME}`;

  return {
    title: { absolute: title },
    description: copy.description,
    alternates: buildLanguageAlternates("/reverse-booking-vs-ota", locale),
    openGraph: buildOpenGraph({
      title,
      description: copy.description,
      path: "/reverse-booking-vs-ota",
      locale,
    }),
    twitter: buildTwitterCard({ title, description: copy.description }),
  };
}

export default async function ReverseBookingVsOtaPage() {
  const locale = await getServerLocale();
  await getServerTranslations();
  const copy = getOtaComparisonPageCopy(locale);
  const stats = await fetchLlmsCatalogStats().catch(() => null);
  const faqItems = getHomeFaq(locale).slice(0, 4);
  const pageUrl = canonicalUrl(localizedPath(locale, "/reverse-booking-vs-ota"));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <JsonLdScript data={buildFaqPageJsonLd(faqItems, pageUrl)} />
      <JsonLdScript
        data={buildEntityWebPageJsonLd({
          pageUrl,
          name: copy.h1,
          description: copy.description,
          locale,
          dateModified: getAeoEntityLastUpdated(Boolean(stats)),
        })}
      />
      <header className="max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">{copy.h1}</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">{copy.lead}</p>
      </header>

      <CitationBlock locale={locale} stats={stats} showLastUpdated />

      <OtaComparisonTable locale={locale} />

      <p className="mt-8 text-sm text-zinc-600">
        <Link href={localizedPath(locale, "/cos-e-hotelsdrop")} className="font-semibold text-[#0f4c81] hover:underline">
          {locale === "en" ? "What is HotelsDrop" : "Cos'è HotelsDrop"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/glossario")} className="font-semibold text-[#0f4c81] hover:underline">
          {locale === "en" ? "Glossary" : "Glossario"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/guide/reverse-booking")} className="font-semibold text-[#0f4c81] hover:underline">
          {locale === "en" ? "Reverse booking guide" : "Guida reverse booking"}
        </Link>
      </p>
    </div>
  );
}