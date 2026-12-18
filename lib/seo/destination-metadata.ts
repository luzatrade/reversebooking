import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/legal/company";
import { localizedPath } from "@/lib/i18n/routing";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";
import { canonicalUrl } from "@/lib/seo/canonical";
import {
  getHubCityContent,
  getHubMetaDescription,
  getHubTitle,
  hubLocaleConfig,
  usesEnglishHotelCatalog,
} from "@/lib/seo/hub-locale-registry";
import { getDestinationDisplayName } from "@/lib/seo/destination-display-name";
import { getDestinationCityPhoto } from "@/lib/seo/destination-hero";
import { isDestinationHubIndexable } from "@/lib/seo/destination-quality";
import {
  getDestinationHubMetaDescription,
  getDestinationHubSerpTitle,
} from "@/lib/seo/destination-hub-copy";
import { trimSeoDescription } from "@/lib/seo/serp-copy";
import type { DestinationHub } from "@/lib/seo/destination-queries";
import type { Locale } from "@/lib/i18n/translations";

export function buildDestinationTitle(hub: DestinationHub, locale: Locale = "it"): string {
  const city = getDestinationDisplayName(hub, locale).trim();
  const count = hub.structureCount;

  const hubOverride = getDestinationHubSerpTitle(hub.slug, locale);
  if (hubOverride) return hubOverride;

  const hubConfig = hubLocaleConfig(locale);
  if (hubConfig) {
    return getHubTitle(locale, hub.slug, city, count) ?? hubConfig.labels.hubTitleFallback(city, count);
  }

  if (locale === "en") {
    return `Hotels in ${city} — Direct offers, no commission`;
  }
  return `Hotel a ${city} — Offerte dirette senza commissioni`;
}

export function buildDestinationDescription(hub: DestinationHub, locale: Locale) {
  const city = getDestinationDisplayName(hub, locale);
  const count = hub.structureCount;

  const hubOverride = getDestinationHubMetaDescription(hub.slug, locale);
  if (hubOverride) return trimSeoDescription(hubOverride);

  const hubDescription = getHubMetaDescription(locale, hub.slug, city, count);
  if (hubDescription) return trimSeoDescription(hubDescription);

  const countHint = count > 0 ? ` ${count}+ strutture in catalogo.` : "";
  if (locale === "en") {
    return trimSeoDescription(
      `Find hotels and B&Bs in ${city}.${countHint} Publish a free stay request on ${BRAND_NAME} and receive personalised direct offers. No booking commission for travellers.`,
    );
  }
  return trimSeoDescription(
    `Trova hotel e B&B a ${city}.${countHint} Pubblica una richiesta gratuita su ${BRAND_NAME} e ricevi offerte dirette dalle strutture. Zero commissioni per chi viaggia.`,
  );
}

export function buildDestinationIntro(hub: DestinationHub, locale: Locale) {
  const hubIntro = getHubCityContent(locale, hub.slug)?.intro;
  if (hubIntro) {
    return hubIntro.replaceAll("{count}", String(hub.structureCount));
  }

  if (hub.tier === "premium") {
    if (locale === "en") {
      return `Explore places to stay in ${hub.displayName}. On ${BRAND_NAME} you can compare properties and request tailored offers without browsing dozens of booking sites.`;
    }
    return `Esplora le strutture ricettive a ${hub.displayName}. Su ${BRAND_NAME} puoi confrontare hotel, B&B e appartamenti e inviare una richiesta personalizzata per ricevere offerte dirette.`;
  }

  if (locale === "en") {
    return `Find places to stay in ${hub.displayName} and request a personalized offer on ${BRAND_NAME}.`;
  }
  return `Trova una struttura a ${hub.displayName} e richiedi un'offerta personalizzata su ${BRAND_NAME}.`;
}

function absoluteTitle(title: string): string {
  return title.endsWith(BRAND_NAME) ? title : `${title} · ${BRAND_NAME}`;
}

export function buildDestinationMetadata(hub: DestinationHub, locale: Locale, page = 1): Metadata {
  const baseTitle = buildDestinationTitle(hub, locale);
  const hubLabels = hubLocaleConfig(locale)?.labels;
  const paginatedSuffix = hubLabels
    ? hubLabels.paginationSuffix(page)
    : locale === "en"
      ? ` · page ${page}`
      : ` · pag. ${page}`;
  const title = page > 1 ? `${baseTitle}${paginatedSuffix}` : baseTitle;
  const description = buildDestinationDescription(hub, locale);
  const absolute = absoluteTitle(title);
  const heroUrl = getDestinationCityPhoto(hub);
  const ogImages = heroUrl ? [{ url: heroUrl, alt: hub.displayName }] : undefined;

  const indexable = isDestinationHubIndexable(hub);

  return {
    title: { absolute },
    description,
    alternates: buildLanguageAlternates(`/destinazioni/${hub.slug}`, locale),
    robots: { index: page === 1 && indexable, follow: true },
    openGraph: buildOpenGraph({
      title: absolute,
      description,
      path: `/destinazioni/${hub.slug}`,
      locale,
      images: ogImages,
    }),
    twitter: buildTwitterCard({
      title: absolute,
      description,
      images: ogImages?.map((image) => image.url),
    }),
  };
}

export function buildDestinationJsonLd(
  hub: DestinationHub,
  items: { slug: string; name: string }[],
  pageUrl: string,
  locale: Locale = "it",
) {
  const heroUrl = getDestinationCityPhoto(hub);
  const hotelPath = (slug: string) =>
    localizedPath(usesEnglishHotelCatalog(locale) ? "en" : locale, `/hotel/${slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#destination`,
        name: buildDestinationTitle(hub, locale),
        url: pageUrl,
        description: buildDestinationDescription(hub, locale),
        numberOfItems: hub.structureCount,
        ...(heroUrl ? { image: heroUrl } : {}),
      },
      {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: canonicalUrl(hotelPath(item.slug)),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: hub.displayName, item: pageUrl },
        ],
      },
    ],
  };
}
