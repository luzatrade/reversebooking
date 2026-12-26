import type { Locale } from "@/lib/i18n/translations";
import { BOOKING_OFFERS_LINKS } from "@/lib/affiliate/booking-offers-links";
import { EXPEDIA_OFFERS_LINKS } from "@/lib/affiliate/expedia-offers-links";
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

export type ExpediaOfferCard = {
  id: keyof typeof EXPEDIA_OFFERS_LINKS;
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
  bannerHeading: string;
};

export function bookingOffersPageMeta(locale: Locale): {
  title: string;
  description: string;
  h1: string;
  intro: string;
  disclosure: string;
  hotelsdropCta: string;
  faqTitle: string;
  bookingSectionLabel: string;
  expediaSectionLabel: string;
  expediaSectionIntro: string;
  expediaDisclosure: string;
} {
  if (locale === "en") {
    return {
      title: "Travel partner offers: Booking.com and Expedia · HotelsDrop",
      description:
        "Sponsored partner links to Booking.com and Expedia for stays, flights, cars and packages. HotelsDrop reverse booking for direct hotel offers with no traveller commission.",
      h1: "Travel partner offers",
      intro:
        "Complete your trip with Booking.com and Expedia partner services below. For personalised direct hotel offers without browsing dozens of sites, publish a free stay request on HotelsDrop.",
      disclosure:
        "Sponsored partner links open Booking.com in a new tab. Prices, availability and promotions are set by Booking.com. HotelsDrop does not sell flights, cars or taxi rides.",
      hotelsdropCta: "Publish a free stay request on HotelsDrop",
      faqTitle: "Frequently asked questions",
      bookingSectionLabel: "Booking.com offers",
      expediaSectionLabel: "Expedia offers",
      expediaSectionIntro:
        "Compare hotels, flights, cars and packages on Expedia via the generic partner links below.",
      expediaDisclosure:
        "Sponsored Expedia partner links open Expedia in a new tab. Prices and availability are set by Expedia. HotelsDrop is not the merchant of record for Expedia bookings.",
    };
  }
  return {
    title: "Offerte partner viaggio: Booking.com ed Expedia · HotelsDrop",
    description:
      "Link partner sponsorizzati verso Booking.com ed Expedia per soggiorni, voli, auto e pacchetti. Su HotelsDrop anche reverse booking con offerte dirette senza commissioni per chi viaggia.",
    h1: "Offerte partner viaggio",
    intro:
      "Completa il viaggio con i servizi partner Booking.com ed Expedia qui sotto. Per offerte hotel dirette e personalizzate senza cercare su decine di portali, pubblica una richiesta gratuita su HotelsDrop.",
    disclosure:
      "Link partner sponsorizzati: si apre Booking.com in una nuova scheda. Prezzi, disponibilità e promozioni sono definiti da Booking.com. HotelsDrop non vende voli, auto o corse taxi.",
    hotelsdropCta: "Pubblica una richiesta gratuita su HotelsDrop",
    faqTitle: "Domande frequenti",
    bookingSectionLabel: "Offerte Booking.com",
    expediaSectionLabel: "Offerte Expedia",
    expediaSectionIntro:
      "Confronta hotel, voli, auto e pacchetti su Expedia tramite i link partner generici qui sotto.",
    expediaDisclosure:
      "Link partner sponsorizzati Expedia: si apre Expedia in una nuova scheda. Prezzi e disponibilità sono definiti da Expedia. HotelsDrop non è il venditore delle prenotazioni Expedia.",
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

export function getBookingOffersFaq(locale: Locale): FaqItem[] {
  if (locale === "en") {
    return [
      {
        question: "What is this Booking.com offers page on HotelsDrop?",
        answer:
          "It is a partner hub with sponsored links to Booking.com for stays, flights, car rental and taxi transfers. HotelsDrop itself is a reverse booking marketplace: you publish one stay request and properties reply with direct offers.",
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
        question: "What are the Expedia links on this page?",
        answer:
          "They are generic sponsored partner entry points to Expedia for stays, flights, cars and packages. You complete the booking on Expedia; HotelsDrop may earn affiliate commission at no extra cost to you.",
      },
    ];
  }

  return [
    {
      question: "Cos'è questa pagina Offerte Booking.com su HotelsDrop?",
      answer:
        "È un hub partner con link sponsorizzati verso Booking.com per soggiorni, voli, autonoleggio e transfer. HotelsDrop resta un marketplace di reverse booking: pubblichi una richiesta di soggiorno e le strutture rispondono con offerte dirette.",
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
      question: "Cosa sono i link Expedia su questa pagina?",
      answer:
        "Sono link partner sponsorizzati generici verso Expedia per soggiorni, voli, auto e pacchetti. La prenotazione si completa su Expedia; HotelsDrop può ricevere commissione affiliata senza costi aggiuntivi per te.",
    },
  ];
}