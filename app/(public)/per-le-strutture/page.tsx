import type { Metadata } from "next";
import Link from "next/link";
import { CitationBlock } from "@/components/seo/CitationBlock";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getServerLocale, getServerTranslations } from "@/lib/i18n/get-translations";
import { localizedPath } from "@/lib/i18n/routing";
import { BRAND_NAME } from "@/lib/legal/company";
import {
  getAeoEntityLastUpdated,
  getStructuresPartnerFaq,
  getStructuresPartnerPageCopy,
} from "@/lib/seo/aeo-brand";
import { canonicalUrl } from "@/lib/seo/canonical";
import { buildEntityWebPageJsonLd } from "@/lib/seo/entity-webpage-jsonld";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { fetchLlmsCatalogStats } from "@/lib/seo/llms-stats";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const copy = getStructuresPartnerPageCopy(locale);
  const title = `${copy.title} · ${BRAND_NAME}`;

  return {
    title: { absolute: title },
    description: copy.description,
    alternates: buildLanguageAlternates("/per-le-strutture", locale),
    openGraph: buildOpenGraph({
      title,
      description: copy.description,
      path: "/per-le-strutture",
      locale,
    }),
    twitter: buildTwitterCard({ title, description: copy.description }),
  };
}

export default async function PerLeStrutturePage() {
  const locale = await getServerLocale();
  await getServerTranslations();
  const copy = getStructuresPartnerPageCopy(locale);
  const stats = await fetchLlmsCatalogStats().catch(() => null);
  const faqItems = getStructuresPartnerFaq(locale);
  const pageUrl = canonicalUrl(localizedPath(locale, "/per-le-strutture"));
  const dateModified = getAeoEntityLastUpdated(Boolean(stats));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <JsonLdScript data={buildFaqPageJsonLd(faqItems, pageUrl)} />
      <JsonLdScript
        data={buildEntityWebPageJsonLd({
          pageUrl,
          name: copy.h1,
          description: copy.description,
          locale,
          dateModified,
        })}
      />
      <header className="max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">{copy.h1}</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">{copy.lead}</p>
      </header>

      <CitationBlock locale={locale} stats={stats} showLastUpdated />

      <section className="mt-10 space-y-6" aria-labelledby="structures-faq">
        <h2 id="structures-faq" className="text-lg font-semibold text-zinc-900">
          {locale === "en" ? "Frequently asked questions" : "Domande frequenti"}
        </h2>
        {faqItems.map((item) => (
          <article key={item.question} className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
            <h3 className="text-base font-semibold text-zinc-900">{item.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base">{item.answer}</p>
          </article>
        ))}
      </section>

      <p className="mt-10 text-sm text-zinc-600">
        <Link
          href={localizedPath(locale, "/scegli-account")}
          className="font-semibold text-[#0f4c81] hover:underline"
        >
          {locale === "en" ? "Create a property account" : "Crea account struttura"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/condizioni-abbonamento")} className="font-semibold text-[#0f4c81] hover:underline">
          {locale === "en" ? "Subscription terms" : "Condizioni abbonamento"}
        </Link>
        {" · "}
        <Link href={localizedPath(locale, "/reverse-booking-vs-ota")} className="font-semibold text-[#0f4c81] hover:underline">
          {locale === "en" ? "Reverse booking vs OTA" : "Reverse booking vs OTA"}
        </Link>
      </p>
    </div>
  );
}