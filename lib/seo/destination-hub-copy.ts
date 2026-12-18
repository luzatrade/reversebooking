import type { Locale } from "@/lib/i18n/translations";
import { uiLocale } from "@/lib/i18n/ui-locale";
import type { FaqItem } from "@/lib/i18n/seo-marketing";

type LocalizedPair = { it: string; en: string };

type HubSerpCopy = {
  title?: LocalizedPair;
  metaDescription?: LocalizedPair;
  editorial?: LocalizedPair;
};

type HubFaqCopy = { it: FaqItem[]; en: FaqItem[] };

/** P0 hubs: SERP + second editorial paragraph (same DOM slot as today). */
const HUB_SERP_COPY: Record<string, HubSerpCopy> = {
  "lido-di-jesolo": {
    title: {
      it: "Hotel Lido di Jesolo — offerte dirette sul mare Adriatico",
      en: "Lido di Jesolo hotels — direct offers on the Adriatic",
    },
    metaDescription: {
      it: "Confronta hotel, residence e appartamenti al Lido di Jesolo. Pubblica una richiesta gratuita su HotelsDrop: strutture verificate rispondono con offerte dirette, senza commissioni per chi viaggia.",
      en: "Compare hotels, residences and apartments in Lido di Jesolo. Publish a free stay request on HotelsDrop — verified properties reply with direct offers and no traveller booking commission.",
    },
    editorial: {
      it: "Il Lido di Jesolo è una delle spiagge più lunghe del Veneto: Via Bafile, Piazza Mazzini e gli accessi al mare sono i riferimenti per famiglie e vacanze estive. Su HotelsDrop puoi inviare una richiesta con date, budget e camere e ricevere proposte dirette da hotel e residence del litorale, utile anche per gruppi e soggiorni di più notti verso Venezia e l’entroterra.",
      en: "Lido di Jesolo offers one of the longest beaches on the Veneto coast, with Via Bafile and Piazza Mazzini as practical references for summer stays. Send one HotelsDrop request with dates, budget and room needs and receive direct proposals from beach hotels and residences — handy for families and multi-night trips toward Venice.",
    },
  },
  jesolo: {
    editorial: {
      it: "Jesolo e il Lido attirano famiglie, sport acquatici ed escursioni verso Venezia e il Veneto. Con HotelsDrop confronti strutture del catalogo e ottieni offerte personalizzate senza cercare su decine di portali.",
      en: "Jesolo and the Lido attract families, water sports and Venice day trips. On HotelsDrop you compare catalog properties and receive tailored direct offers without browsing dozens of booking sites.",
    },
  },
  courmayeur: {
    title: {
      it: "Hotel Courmayeur — offerte dirette ai piedi del Monte Bianco",
      en: "Courmayeur hotels — direct offers at Mont Blanc",
    },
    metaDescription: {
      it: "Hotel e lodge a Courmayeur per sci, trekking e weekend in montagna. Richiesta gratuita su HotelsDrop: offerte dirette dalle strutture, zero commissioni per il viaggiatore.",
      en: "Courmayeur hotels and lodges for skiing, hiking and alpine weekends. Free HotelsDrop request — direct property offers, no traveller commission.",
    },
    editorial: {
      it: "Courmayeur è porta d’accesso alle Dolomiti graie e alle piste del Monte Bianco. Su HotelsDrop una richiesta con date e ospiti raggiunge hotel e appartamenti della valle con risposte personalizzate per skipass, parcheggio e mezza pensione.",
      en: "Courmayeur is the gateway to Mont Blanc skiing and summer alpine trails. One HotelsDrop request reaches valley hotels and apartments with replies tailored to lift access, parking and half-board needs.",
    },
  },
  "madonna-di-campiglio": {
    title: {
      it: "Hotel Madonna di Campiglio — offerte dirette in quota",
      en: "Madonna di Campiglio hotels — direct alpine offers",
    },
    metaDescription: {
      it: "Scegli dove dormire a Madonna di Campiglio per sci e vacanze in Dolomiti. Richiesta gratuita su HotelsDrop e offerte dirette senza commissioni per chi viaggia.",
      en: "Find where to stay in Madonna di Campiglio for skiing and Dolomites holidays. Free HotelsDrop request and direct offers with no traveller commission.",
    },
    editorial: {
      it: "Madonna di Campiglio unisce piste del Dolomiti Superski, passeggiate in quota e vita après-ski. HotelsDrop collega la tua richiesta con hotel e residence del comprensorio per date, camere family e soggiorni lunghi.",
      en: "Madonna di Campiglio combines Dolomiti Superski slopes, high-altitude walks and après-ski. HotelsDrop forwards your request to resort hotels and residences for family rooms and longer stays.",
    },
  },
  taormina: {
    metaDescription: {
      it: "Hotel e B&B a Taormina tra Teatro Greco, Corso Umberto e mare. Pubblica una richiesta su HotelsDrop e ricevi offerte dirette dalle strutture siciliane.",
      en: "Taormina hotels and B&Bs near the Greek Theatre and Corso Umberto. Publish a HotelsDrop request and receive direct offers from Sicilian properties.",
    },
  },
  cortina: {
    metaDescription: {
      it: "Hotel a Cortina d’Ampezzo per Dolomiti, sci e eventi. Offerte dirette con HotelsDrop — richiesta gratuita, senza commissioni viaggiatore.",
      en: "Cortina d'Ampezzo hotels for Dolomites skiing and events. Direct offers via free HotelsDrop request — no traveller commission.",
    },
  },
};

const HUB_FAQ_COPY: Record<string, HubFaqCopy> = {
  "lido-di-jesolo": {
    it: [
      {
        question: "Quale zona scegliere per dormire al Lido di Jesolo?",
        answer:
          "Via Bafile e gli accessi al mare sono centrali per spiaggia e servizi; Piazza Mazzini e il lungomare sono adatti a chi vuole vita serale e locali. Per più tranquillità conviene valutare tratti verso est o ovest del lido, sempre in base a come vi spostate in auto o in bici.",
      },
      {
        question: "Come funziona una richiesta di soggiorno a Jesolo su HotelsDrop?",
        answer:
          "Compili destinazione, date, budget e camere in una sola richiesta gratuita. Le strutture del catalogo in zona compatibile possono rispondere con proposte dirette; confronti prezzi e servizi senza commissione di prenotazione per chi viaggia sul modello HotelsDrop.",
      },
      {
        question: "Posso usare Jesolo come base per Venezia?",
        answer:
          "Sì. Molti viaggiatori soggiornano al Lido e raggiungono Venezia in giornata. Nella richiesta puoi indicare parcheggio, orari di check-in e preferenza per vicinanza agli accessi al mare o ai collegamenti verso il centro di Jesolo.",
      },
      {
        question: "HotelsDrop è un’alternativa a cercare hotel su Booking?",
        answer:
          "Il catalogo include schede verificate con collegamento alle prenotazioni ufficiali, ma il vantaggio HotelsDrop è il reverse booking: una richiesta, offerte personalizzate dalle strutture, senza commissione per il viaggiatore sul modello piattaforma.",
      },
    ],
    en: [
      {
        question: "Which area should I choose in Lido di Jesolo?",
        answer:
          "Via Bafile and the beach accesses are practical for sand and services; Piazza Mazzini suits evening walks and dining. Quieter stretches toward the east or west work well if you travel by car or bike — mention this in your request.",
      },
      {
        question: "How does a stay request for Jesolo work on HotelsDrop?",
        answer:
          "You publish one free request with dates, budget and rooms. Compatible properties in the area can reply with direct offers. You compare services with no traveller booking commission on the HotelsDrop model.",
      },
      {
        question: "Can I use Jesolo as a base for Venice?",
        answer:
          "Yes. Many guests stay on the Lido and visit Venice on day trips. Include parking, check-in times and whether you prefer beach access or quick links to Jesolo centre in your request.",
      },
      {
        question: "Is HotelsDrop an alternative to searching hotels on Booking?",
        answer:
          "The catalog lists verified properties with links to official booking channels, but HotelsDrop’s strength is reverse booking: one request, tailored direct offers, and no traveller commission on the platform model.",
      },
    ],
  },
  courmayeur: {
    it: [
      {
        question: "Quando conviene inviare una richiesta per Courmayeur?",
        answer:
          "Per sci invernale e ponti conviene anticipare date e numero di ospiti; in estate indicare interesse a trekking o Skyway. Le strutture rispondono con disponibilità e servizi (parcheggio, mezza pensione, deposito sci).",
      },
      {
        question: "Posso chiedere più camere o un gruppo?",
        answer:
          "Sì. Specifica camere comunicanti, letti separati e eventuali esigenze per gruppi o scuole sci nella richiesta HotelsDrop.",
      },
    ],
    en: [
      {
        question: "When should I send a request for Courmayeur?",
        answer:
          "For winter ski weeks and holidays, share dates and guest count early; in summer mention hiking or Skyway plans. Properties reply with availability and services such as parking, half board and ski storage.",
      },
      {
        question: "Can I request several rooms or a group stay?",
        answer:
          "Yes. Include connecting rooms, bed configuration and ski-school or group needs in your HotelsDrop request.",
      },
    ],
  },
};

function pickLocalized(pair: LocalizedPair | undefined, locale: Locale): string | null {
  if (!pair) return null;
  return uiLocale(locale) === "en" ? pair.en : pair.it;
}

export function getDestinationHubSerpTitle(slug: string, locale: Locale): string | null {
  return pickLocalized(HUB_SERP_COPY[slug]?.title, locale);
}

export function getDestinationHubMetaDescription(slug: string, locale: Locale): string | null {
  return pickLocalized(HUB_SERP_COPY[slug]?.metaDescription, locale);
}

export function getDestinationHubEditorialOverride(
  slug: string,
  locale: Locale,
): string | null {
  return pickLocalized(HUB_SERP_COPY[slug]?.editorial, locale);
}

export function getDestinationHubFaqOverride(slug: string, locale: Locale): FaqItem[] {
  const block = HUB_FAQ_COPY[slug];
  if (!block) return [];
  return uiLocale(locale) === "en" ? block.en : block.it;
}