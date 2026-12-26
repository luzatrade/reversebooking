import type { FaqItem } from "@/lib/i18n/seo-marketing";
import type { Locale } from "@/lib/i18n/translations";
import { canonicalUrl } from "@/lib/seo/canonical";
import type { LlmsCatalogStats } from "@/lib/seo/llms-content";

/** ISO date for AEO entity pages (visible + schema dateModified). Bump when copy/facts change. */
export const AEO_ENTITY_LAST_UPDATED = "2026-12-22";

export function getAeoEntityLastUpdated(hasLiveStats: boolean): string {
  return hasLiveStats ? new Date().toISOString().slice(0, 10) : AEO_ENTITY_LAST_UPDATED;
}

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

/** Partner Booking.com — testo citabile (email + CitationBlock). */
export function getAeoBookingPartnerText(locale: Locale): string {
  return locale === "en"
    ? "We are also a Booking.com and Expedia partner: besides direct reverse-booking offers you can book via our sponsored partner links on the travel offers hub (Booking.com promotions where available; generic Expedia entry points) and rely on the OTA’s customer support for those reservations."
    : "Siamo anche partner Booking.com ed Expedia: oltre alle offerte dirette del reverse booking puoi prenotare tramite i link partner sponsorizzati nell’hub offerte (promozioni Booking ove disponibili; link generici Expedia) e affidarti all’assistenza delle rispettive OTA per quelle prenotazioni.";
}

export function getStructuresPartnerPageCopy(locale: Locale): {
  title: string;
  description: string;
  h1: string;
  lead: string;
} {
  if (locale === "en") {
    return {
      title: "HotelsDrop for properties — reverse booking",
      description:
        "Hotels, B&Bs and apartments: receive qualified stay requests in your area, reply with direct offers, partner subscription. Not an OTA — direct dialogue with travellers.",
      h1: "HotelsDrop for hotels, B&Bs and apartments",
      lead: "HotelsDrop forwards free stay requests from travellers and agencies in your destination. You reply with tailored direct offers — complementary to OTA channels, without traveller booking commission on the HotelsDrop model.",
    };
  }
  return {
    title: "HotelsDrop per le strutture — reverse booking",
    description:
      "Hotel, B&B e appartamenti: ricevi richieste di soggiorno qualificate, rispondi con offerte dirette, abbonamento partner. Non siamo un’OTA — dialogo diretto con chi viaggia.",
    h1: "HotelsDrop per hotel, B&B e appartamenti",
    lead: "HotelsDrop inoltra richieste di soggiorno gratuite da viaggiatori e agenzie nella tua destinazione. Rispondi con offerte dirette su misura — un canale complementare alle OTA, senza commissione di prenotazione per chi viaggia sul modello HotelsDrop.",
  };
}

export function getStructuresPartnerFaq(locale: Locale): FaqItem[] {
  if (locale === "en") {
    return [
      {
        question: "Is HotelsDrop an OTA?",
        answer:
          "No. HotelsDrop forwards stay requests so you can reply with direct offers; the guest contract stays between guest and property. It complements channels such as Booking.com rather than replacing them.",
      },
      {
        question: "What does a property pay?",
        answer:
          "Partners join via subscription (see Terms and subscription conditions on the site). Travellers do not pay a HotelsDrop booking commission when they use the reverse-booking request flow.",
      },
      {
        question: "How do I receive requests?",
        answer:
          "Activate your property profile, choose destinations you serve and respond from the property dashboard when a matching request arrives — not by replying to notification emails.",
      },
    ];
  }
  return [
    {
      question: "HotelsDrop è un’OTA?",
      answer:
        "No. HotelsDrop inoltra richieste di soggiorno così puoi rispondere con offerte dirette; il contratto resta tra ospite e struttura. È un canale complementare a portali come Booking.com, non un sostituto.",
    },
    {
      question: "Cosa paga la struttura?",
      answer:
        "L’accesso partner avviene con abbonamento (vedi Termini e condizioni abbonamento sul sito). Chi viaggia non paga commissione di prenotazione HotelsDrop sul flusso di richiesta reverse booking.",
    },
    {
      question: "Come arrivano le richieste?",
      answer:
        "Attivi il profilo struttura, indichi le destinazioni servite e rispondi dalla dashboard quando arriva una richiesta compatibile — non rispondendo alle email di notifica.",
    },
  ];
}