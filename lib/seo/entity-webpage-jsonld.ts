import { localizedPath } from "@/lib/i18n/routing";
import { AEO_ENTITY_LAST_UPDATED } from "@/lib/seo/aeo-brand";
import { canonicalUrl } from "@/lib/seo/canonical";
import type { Locale } from "@/lib/i18n/translations";

type EntityWebPageInput = {
  pageUrl: string;
  name: string;
  description: string;
  locale: Locale;
  dateModified?: string;
};

export function buildEntityWebPageJsonLd(input: EntityWebPageInput) {
  const dateModified = input.dateModified ?? AEO_ENTITY_LAST_UPDATED;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${input.pageUrl}#webpage`,
    url: input.pageUrl,
    name: input.name,
    description: input.description,
    dateModified,
    inLanguage: input.locale === "en" ? "en-GB" : "it-IT",
    isPartOf: { "@id": `${canonicalUrl(localizedPath(input.locale, "/"))}#website` },
  };
}