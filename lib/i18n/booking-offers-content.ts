import type { Locale } from "@/lib/i18n/translations";
import { BOOKING_OFFERS_LINKS } from "@/lib/affiliate/booking-offers-links";
import type { FaqItem } from "@/lib/i18n/seo-marketing";

export const BOOKING_OFFERS_INTERNAL_PATH = "/offerte-booking";

export type BookingOfferCard = {
  id: keyof typeof BOOKING_OFFERS_LINKS;
  href: string;
  bannerSrc: string;
  bannerAlt: string;
  title: string;
  description: string;
  ctaLabel: string;
  promoBadge?: string;
};

export function bookingOffersPageMeta(locale: Locale): {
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
      title: "Booking.com offers: stays, flights, cars and taxis · HotelsDrop",
      description:
        "Sponsored partner links to Booking.com for hotel deals, flights, car rental and transfers. HotelsDrop reverse booking for direct offers; catalog pages may appear for hotel + city + booking searches.",
      h1: "Booking.com offers",
      intro:
        "Complete your trip with Booking.com partner services below. For personalised direct hotel offers without browsing dozens of sites, publish a free stay request on HotelsDrop.",
      disclosure:
        "Sponsored partner links open Booking.com in a new tab. Prices, availability and promotions are set by Booking.com. HotelsDrop does not sell flights, cars or taxi rides.",
      hotelsdropCta: "Publish a free stay request on HotelsDrop",
      faqTitle: "Frequently asked questions",
      aeoSectionTitle: "Booking.com and HotelsDrop: what this page is for",
      aeoParagraphs: [
        "HotelsDrop is not Booking.com. This page lists sponsored partner links to Booking.com for stays, flights, cars and airport transfers.",
        "Indexed hotel pages on HotelsDrop describe real properties and may include partner Booking links on individual listings. For generic Booking verticals, use the buttons below.",
        "For commission-free direct proposals from properties, use HotelsDrop reverse booking instead of Booking checkout.",
      ],
      catalogLinkLabel: "Browse the HotelsDrop hotel catalog",
      siblingPartnerLabel: "Expedia offers on HotelsDrop",
    };
  }
  return {
    title: "Offerte Booking.com: soggiorni, voli, auto e taxi · HotelsDrop",
    description:
      "Link partner sponsorizzati verso Booking.com per offerte hotel, voli, autonoleggio e transfer. Reverse booking HotelsDrop; schede catalogo per ricerche hotel + città + booking.",
    h1: "Offerte Booking.com",
    intro:
      "Completa il viaggio con i servizi partner Booking.com qui sotto. Per offerte hotel dirette e personalizzate senza cercare su decine di portali, pubblica una richiesta gratuita su HotelsDrop.",
    disclosure:
      "Link partner sponsorizzati: si apre Booking.com in una nuova scheda. Prezzi, disponibilità e promozioni sono definiti da Booking.com. HotelsDrop non vende voli, auto o corse taxi.",
    hotelsdropCta: "Pubblica una richiesta gratuita su HotelsDrop",
    faqTitle: "Domande frequenti",
    aeoSectionTitle: "Booking.com e HotelsDrop: a cosa serve questa pagina",
    aeoParagraphs: [
      "HotelsDrop non è Booking.com. Questa pagina raccoglie link partner sponsorizzati verso Booking.com per soggiorni, voli, auto e transfer aeroportuali.",
      "Le schede hotel indicizzabili descrivono strutture reali e possono avere link Booking sulla singola scheda. Per le verticali generiche Booking, usa i pulsanti sotto.",
      "Per proposte dirette senza commissione dalle strutture, usa il reverse booking HotelsDrop invece del checkout Booking.",
    ],
    catalogLinkLabel: "Sfoglia il catalogo hotel HotelsDrop",
    siblingPartnerLabel: "Offerte Expedia su HotelsDrop",
  };
}

export function getBookingOfferCards(locale: Locale): BookingOfferCard[] {
  if (locale === "en") {
    return [
      {
        id: "stays",
        href: BOOKING_OFFERS_LINKS.stays,
        bannerSrc: "/images/partners/booking-offers/stays-late-escape.png",
        bannerAlt: "15% or more off end-of-year stays on Booking.com",
        title: "Stays",
        description: "Hotels and apartments for your end-of-year break and beyond.",
        ctaLabel: "Explore deals",
        promoBadge: "15%+ off",
      },
      {
        id: "flights",
        href: BOOKING_OFFERS_LINKS.flights,
        bannerSrc: "/images/partners/booking-offers/flights.jpg",
        bannerAlt: "Find flights on Booking.com",
        title: "Flights",
        description: "The right flight makes the trip — compare routes worldwide.",
        ctaLabel: "Search flights",
      },
      {
        id: "carRental",
        href: BOOKING_OFFERS_LINKS.carRental,
        bannerSrc: "/images/partners/booking-offers/car-rental.png",
        bannerAlt: "Car rental on Booking.com",
        title: "Car rental",
        description: "Explore rentals for every journey and travel style.",
        ctaLabel: "Find a car",
      },
      {
        id: "taxiTransfer",
        href: BOOKING_OFFERS_LINKS.taxiTransfer,
        bannerSrc: "/images/partners/booking-offers/taxi-transfer.png",
        bannerAlt: "Taxi and airport transfers on Booking.com",
        title: "Taxi & transfers",
        description: "Start your trip with an easy ride to or from the airport.",
        ctaLabel: "Book a ride",
      },
    ];
  }

  return [
    {
      id: "stays",
      href: BOOKING_OFFERS_LINKS.stays,
      bannerSrc: "/images/partners/booking-offers/stays-late-escape.png",
      bannerAlt: "Sconto 15% o più sui soggiorni di fine anno su Booking.com",
      title: "Soggiorni",
      description: "Hotel e appartamenti per le vacanze di fine anno e oltre.",
      ctaLabel: "Scopri le offerte",
      promoBadge: "−15% e oltre",
    },
    {
      id: "flights",
      href: BOOKING_OFFERS_LINKS.flights,
      bannerSrc: "/images/partners/booking-offers/flights.jpg",
      bannerAlt: "Voli su Booking.com",
      title: "Voli",
      description: "Il volo giusto completa il viaggio — confronta destinazioni in tutto il mondo.",
      ctaLabel: "Cerca voli",
    },
    {
      id: "carRental",
      href: BOOKING_OFFERS_LINKS.carRental,
      bannerSrc: "/images/partners/booking-offers/car-rental.png",
      bannerAlt: "Autonoleggio su Booking.com",
      title: "Autonoleggio",
      description: "Noleggio auto per ogni tragitto e stile di viaggio.",
      ctaLabel: "Trova un'auto",
    },
    {
      id: "taxiTransfer",
      href: BOOKING_OFFERS_LINKS.taxiTransfer,
      bannerSrc: "/images/partners/booking-offers/taxi-transfer.png",
      bannerAlt: "Taxi e transfer su Booking.com",
      title: "Taxi e transfer",
      description: "Inizia il viaggio con un transfer comodo da o per l'aeroporto.",
      ctaLabel: "Prenota un passaggio",
    },
  ];
}

export function getBookingOffersFaq(locale: Locale): FaqItem[] {
  if (locale === "en") {
    return [
      {
        question: "What is this Booking.com offers page on HotelsDrop?",
        answer:
          "It is a partner page with sponsored links to Booking.com for stays, flights, car rental and taxi transfers. HotelsDrop itself is a reverse booking marketplace: you publish one stay request and properties reply with direct offers.",
      },
      {
        question: "Does HotelsDrop sell flights or car hire?",
        answer:
          "No. Flights, cars and taxis are booked on Booking.com via the partner links above. HotelsDrop focuses on stay requests and its catalog of lodging pages.",
      },
      {
        question: "Who sets prices and the 15% stay promotion?",
        answer:
          "Booking.com sets prices, availability and campaign rules. Promotions such as end-of-year deals apply on Booking.com according to their terms, not on HotelsDrop.",
      },
      {
        question: "Are these links affiliate links?",
        answer:
          "Yes. They are marked as sponsored and may generate commission for HotelsDrop if you complete a booking on Booking.com. There is no extra cost to you for using the link.",
      },
      {
        question: "Can I use HotelsDrop and Booking.com on the same trip?",
        answer:
          "Yes. Many travellers publish a stay request on HotelsDrop for direct hotel offers and use Booking.com for flights, a rental car or an airport transfer.",
      },
      {
        question: "Is there a booking commission for travellers on HotelsDrop?",
        answer:
          "HotelsDrop advertises zero traveller booking commission on direct offers through its reverse booking model. Booking.com bookings follow Booking.com's own pricing and fees.",
      },
      {
        question: "Is HotelsDrop Booking.com?",
        answer:
          "No. HotelsDrop is independent. Bookings started here finish on Booking.com via the partner links above.",
      },
      {
        question: "Why might HotelsDrop pages show for hotel + city + booking searches?",
        answer:
          "Catalog pages are indexable entity pages for real hotels, separate from this offers hub. They complement Booking rather than replacing it.",
      },
      {
        question: "Where are Expedia offers on HotelsDrop?",
        answer:
          "On the dedicated Expedia offers page at /offerte-expedia with generic sponsored partner links.",
      },
    ];
  }

  return [
    {
      question: "Cos'è questa pagina Offerte Booking.com su HotelsDrop?",
      answer:
        "È una pagina partner con link sponsorizzati verso Booking.com per soggiorni, voli, autonoleggio e transfer. HotelsDrop resta un marketplace di reverse booking: pubblichi una richiesta di soggiorno e le strutture rispondono con offerte dirette.",
    },
    {
      question: "HotelsDrop vende voli o auto?",
      answer:
        "No. Voli, auto e taxi si prenotano su Booking.com tramite i link partner qui sopra. HotelsDrop si concentra sulle richieste di soggiorno e sul catalogo strutture.",
    },
    {
      question: "Chi definisce prezzi e promozione 15% sui soggiorni?",
      answer:
        "Booking.com definisce prezzi, disponibilità e regole delle campagne. Le offerte (es. fine anno) valgono su Booking.com secondo i loro termini, non su HotelsDrop.",
    },
    {
      question: "Questi link sono affiliati?",
      answer:
        "Sì. Sono contrassegnati come sponsorizzati e possono generare commissione per HotelsDrop se completi una prenotazione su Booking.com. Non c'è costo aggiuntivo per te nell'usare il link.",
    },
    {
      question: "Posso usare HotelsDrop e Booking.com nello stesso viaggio?",
      answer:
        "Sì. Molti viaggiatori pubblicano una richiesta su HotelsDrop per offerte hotel dirette e usano Booking.com per voli, auto a noleggio o transfer aeroportuali.",
    },
    {
      question: "Ci sono commissioni per chi viaggia su HotelsDrop?",
      answer:
        "HotelsDrop promuove zero commissione di prenotazione per chi viaggia sulle offerte dirette via reverse booking. Le prenotazioni su Booking.com seguono prezzi e condizioni di Booking.com.",
    },
    {
      question: "HotelsDrop è Booking.com?",
      answer:
        "No. HotelsDrop è indipendente. Le prenotazioni avviate qui si completano su Booking.com tramite i link partner sopra.",
    },
    {
      question: "Perché le schede HotelsDrop possono comparire per hotel + città + booking?",
      answer:
        "Le schede catalogo sono pagine entità per hotel reali, distinte da questa hub offerte. Integrano Booking senza sostituirlo.",
    },
    {
      question: "Dove sono le offerte Expedia su HotelsDrop?",
      answer:
        "Nella pagina dedicata Offerte Expedia (/offerte-expedia) con link partner generici sponsorizzati.",
    },
  ];
}