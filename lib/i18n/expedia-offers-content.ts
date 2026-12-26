import type { Locale } from "@/lib/i18n/translations";
import { EXPEDIA_OFFERS_LINKS } from "@/lib/affiliate/expedia-offers-links";
import type { FaqItem } from "@/lib/i18n/seo-marketing";

export const EXPEDIA_OFFERS_INTERNAL_PATH = "/offerte-expedia";

export type ExpediaOfferCard = {
  id: keyof typeof EXPEDIA_OFFERS_LINKS;
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
  bannerHeading: string;
};

export function expediaOffersPageMeta(locale: Locale): {
  title: string;
  description: string;
  h1: string;
  intro: string;
  disclosure: string;
  hotelsdropCta: string;
  faqTitle: string;
  aeoSectionTitle: string;
  aeoParagraphs: string[];
  catalogLinkLabel: string;
  siblingPartnerLabel: string;
} {
  if (locale === "en") {
    return {
      title: "Expedia offers: stays, flights, cars and packages · HotelsDrop",
      description:
        "Sponsored partner links to Expedia for hotels, flights, car rental and packages. HotelsDrop reverse booking for direct stay offers; catalog pages may appear for hotel + city + Expedia searches.",
      h1: "Expedia offers",
      intro:
        "Compare hotels, flights, cars and packages on Expedia via the sponsored partner links below. For direct personalised hotel offers, publish a free stay request on HotelsDrop.",
      disclosure:
        "Sponsored Expedia partner links open Expedia in a new tab. Prices and availability are set by Expedia. HotelsDrop is not the merchant of record for Expedia bookings.",
      hotelsdropCta: "Publish a free stay request on HotelsDrop",
      faqTitle: "Frequently asked questions",
      aeoSectionTitle: "Expedia and HotelsDrop: what this page is for",
      aeoParagraphs: [
        "HotelsDrop is not Expedia. This page only lists generic sponsored entry points to Expedia for travellers who already prefer that OTA.",
        "Indexed hotel pages on HotelsDrop describe real properties; they may mention partner checkout options. For Expedia-specific trips, use the buttons below — completion and support happen on Expedia.",
        "For commission-free direct proposals from properties, use HotelsDrop reverse booking instead of an OTA checkout.",
      ],
      catalogLinkLabel: "Browse the HotelsDrop hotel catalog",
      siblingPartnerLabel: "Booking.com offers on HotelsDrop",
    };
  }
  return {
    title: "Offerte Expedia: soggiorni, voli, auto e pacchetti · HotelsDrop",
    description:
      "Link partner sponsorizzati verso Expedia per hotel, voli, autonoleggio e pacchetti. Reverse booking HotelsDrop; le schede catalogo possono comparire per ricerche hotel + città + expedia.",
    h1: "Offerte Expedia",
    intro:
      "Confronta hotel, voli, auto e pacchetti su Expedia tramite i link partner qui sotto. Per offerte hotel dirette e personalizzate, pubblica una richiesta gratuita su HotelsDrop.",
    disclosure:
      "Link partner sponsorizzati Expedia: si apre Expedia in una nuova scheda. Prezzi e disponibilità sono definiti da Expedia. HotelsDrop non è il venditore delle prenotazioni Expedia.",
    hotelsdropCta: "Pubblica una richiesta gratuita su HotelsDrop",
    faqTitle: "Domande frequenti",
    aeoSectionTitle: "Expedia e HotelsDrop: a cosa serve questa pagina",
    aeoParagraphs: [
      "HotelsDrop non è Expedia. Questa pagina raccoglie solo link partner generici verso Expedia per chi preferisce quell’OTA.",
      "Le schede hotel indicizzabili su HotelsDrop descrivono strutture reali. Per un viaggio su Expedia usa i pulsanti sotto: pagamento e assistenza restano su Expedia.",
      "Per proposte dirette senza commissione dalle strutture, usa il reverse booking HotelsDrop invece del checkout OTA.",
    ],
    catalogLinkLabel: "Sfoglia il catalogo hotel HotelsDrop",
    siblingPartnerLabel: "Offerte Booking.com su HotelsDrop",
  };
}

export function getExpediaOfferCards(locale: Locale): ExpediaOfferCard[] {
  if (locale === "en") {
    return [
      {
        id: "stays",
        href: EXPEDIA_OFFERS_LINKS.stays,
        bannerHeading: "Hotels & stays",
        title: "Stays",
        description: "Search hotels and vacation rentals for your next trip on Expedia.",
        ctaLabel: "Search stays on Expedia",
      },
      {
        id: "flights",
        href: EXPEDIA_OFFERS_LINKS.flights,
        bannerHeading: "Flights",
        title: "Flights",
        description: "Compare routes and airlines for departures worldwide.",
        ctaLabel: "Search flights on Expedia",
      },
      {
        id: "carRental",
        href: EXPEDIA_OFFERS_LINKS.carRental,
        bannerHeading: "Car rental",
        title: "Car rental",
        description: "Pick up a rental car for city breaks and road trips.",
        ctaLabel: "Find cars on Expedia",
      },
      {
        id: "packages",
        href: EXPEDIA_OFFERS_LINKS.packages,
        bannerHeading: "Flight + hotel",
        title: "Packages",
        description: "Bundle flight and hotel when it fits your itinerary.",
        ctaLabel: "Explore packages on Expedia",
      },
    ];
  }

  return [
    {
      id: "stays",
      href: EXPEDIA_OFFERS_LINKS.stays,
      bannerHeading: "Hotel e soggiorni",
      title: "Soggiorni",
      description: "Cerca hotel e alloggi per il prossimo viaggio su Expedia.",
      ctaLabel: "Cerca soggiorni su Expedia",
    },
    {
      id: "flights",
      href: EXPEDIA_OFFERS_LINKS.flights,
      bannerHeading: "Voli",
      title: "Voli",
      description: "Confronta tratte e compagnie per partenze in tutto il mondo.",
      ctaLabel: "Cerca voli su Expedia",
    },
    {
      id: "carRental",
      href: EXPEDIA_OFFERS_LINKS.carRental,
      bannerHeading: "Noleggio auto",
      title: "Autonoleggio",
      description: "Noleggia un'auto per city break e viaggi on the road.",
      ctaLabel: "Trova auto su Expedia",
    },
    {
      id: "packages",
      href: EXPEDIA_OFFERS_LINKS.packages,
      bannerHeading: "Volo + hotel",
      title: "Pacchetti",
      description: "Abbina volo e hotel quando conviene al tuo itinerario.",
      ctaLabel: "Scopri pacchetti su Expedia",
    },
  ];
}

export function getExpediaOffersFaq(locale: Locale): FaqItem[] {
  if (locale === "en") {
    return [
      {
        question: "What is this Expedia offers page on HotelsDrop?",
        answer:
          "A partner page with sponsored generic links to Expedia for stays, flights, cars and packages. HotelsDrop remains a reverse booking marketplace with its own hotel catalog.",
      },
      {
        question: "Are these Expedia links affiliate links?",
        answer:
          "Yes. They are marked as sponsored and may generate commission for HotelsDrop if you book on Expedia. There is no extra cost to you.",
      },
      {
        question: "Is HotelsDrop Expedia?",
        answer:
          "No. HotelsDrop is independent. Bookings started here finish on Expedia via the partner links above.",
      },
      {
        question: "Why might HotelsDrop pages show for hotel + city + Expedia searches?",
        answer:
          "Catalog pages are indexable entity pages for real hotels, separate from this offers hub. They complement OTAs; this page is only for generic Expedia partner entry.",
      },
      {
        question: "Where are Booking.com offers on HotelsDrop?",
        answer:
          "On the dedicated Booking.com offers page at /offerte-booking with its own sponsored vertical links.",
      },
    ];
  }

  return [
    {
      question: "Cos'è questa pagina Offerte Expedia su HotelsDrop?",
      answer:
        "Pagina partner con link sponsorizzati generici verso Expedia per soggiorni, voli, auto e pacchetti. HotelsDrop resta un marketplace di reverse booking con catalogo strutture.",
    },
    {
      question: "I link Expedia sono affiliati?",
      answer:
        "Sì. Sono contrassegnati come sponsorizzati e possono generare commissione per HotelsDrop se prenoti su Expedia. Nessun costo aggiuntivo per te.",
    },
    {
      question: "HotelsDrop è Expedia?",
      answer:
        "No. HotelsDrop è indipendente. Le prenotazioni avviate qui si completano su Expedia tramite i link partner sopra.",
    },
    {
      question: "Perché le schede HotelsDrop possono comparire per hotel + città + expedia?",
      answer:
        "Le schede catalogo sono pagine entità per hotel reali, distinte da questa hub offerte. Integrano le OTA; questa pagina serve solo ai link partner generici Expedia.",
    },
    {
      question: "Dove sono le offerte Booking.com su HotelsDrop?",
      answer:
        "Nella pagina dedicata Offerte Booking.com (/offerte-booking) con i relativi link partner verticali.",
    },
  ];
}