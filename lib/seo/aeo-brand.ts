import { canonicalUrl } from "@/lib/seo/canonical";
import type { LlmsCatalogStats } from "@/lib/seo/llms-content";
import type { Locale } from "@/lib/i18n/translations";

/** ISO date for AEO entity pages (visible + schema dateModified). Bump when copy/facts change. */
export const AEO_ENTITY_LAST_UPDATED = "2026-12-21";

const BRAND_SAME_AS = [
  "https://www.linkedin.com/company/hotelsdrop",
  "https://www.facebook.com/hotelsdrop",
] as const;

/** External profiles only — see schema.org sameAs. */
export function listBrandSameAs(): string[] {
  return [...BRAND_SAME_AS];
}

/** ≤ 40 words, citation-ready (Ahrefs / AEO). */
export function getAeoOneLineAnswer(locale: Locale): string {
  return locale === "en"
    ? "HotelsDrop is an Italian reverse booking marketplace: travellers publish one free stay request and hotels, B&Bs and apartments reply with direct personalised offers — no booking commission for travellers."
    : "HotelsDrop è un marketplace italiano di reverse booking: il viaggiatore pubblica una richiesta di soggiorno gratuita e hotel, B&B e appartamenti rispondono con offerte dirette personalizzate — zero commissione di prenotazione per chi viaggia.";
}

export function getAboutPageQuestionH1(locale: Locale): string {
  return locale === "en" ? "What is HotelsDrop? (reverse booking)" : "Cos'è HotelsDrop? (reverse booking)";
}

export function getOtaComparisonPageCopy(locale: Locale): {
  title: string;
  description: string;
  h1: string;
  lead: string;
} {
  if (locale === "en") {
    return {
      title: "Reverse booking vs OTA — HotelsDrop",
      description:
        "Compare reverse booking (request-first) with traditional OTAs (search-first): traveller commission, direct offers, and how HotelsDrop works.",
      h1: "Reverse booking vs traditional OTAs",
      lead: getAeoOneLineAnswer("en"),
    };
  }
  return {
    title: "Reverse booking vs OTA — HotelsDrop",
    description:
      "Confronto tra reverse booking (prima la richiesta) e portali OTA tradizionali (prima la ricerca): commissioni, offerte dirette e modello HotelsDrop.",
    h1: "Reverse booking vs portali OTA tradizionali",
    lead: getAeoOneLineAnswer("it"),
  };
}

export function formatAeoCatalogMetrics(stats: LlmsCatalogStats, locale: Locale): string[] {
  const loc = locale === "en" ? "en-US" : "it-IT";
  if (locale === "en") {
    return [
      `${stats.structureCount.toLocaleString(loc)} indexed properties in the catalog`,
      `${stats.activeRequestCount.toLocaleString(loc)} active stay requests (Italy showcase)`,
      `${stats.destinationHubCount.toLocaleString(loc)} destination hubs with 3+ properties`,
    ];
  }
  return [
    `${stats.structureCount.toLocaleString(loc)} strutture indicizzate nel catalogo`,
    `${stats.activeRequestCount.toLocaleString(loc)} richieste di soggiorno attive (vetrina Italia)`,
    `${stats.destinationHubCount.toLocaleString(loc)} hub destinazione con ≥3 strutture`,
  ];
}

export function aeoEntityCanonicalAboutUrl(): string {
  return canonicalUrl("/cos-e-hotelsdrop");
}