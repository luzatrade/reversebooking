/**
 * Pagina hotel Booking.com (URL pulito) per slug HotelsDrop → deep link CJ.
 * Origine: data/booking-affiliate-links/responses/block-001.json + blocks/block-001.json
 * Aggiornare quando approvi nuovi blocchi (o rigenera da script import).
 */
export const BOOKING_HOTEL_URL_BY_SLUG: Readonly<Record<string, string>> = {
  "abano-grand-hotel-abano-terme":
    "https://www.booking.com/hotel/it/abano-grand.it.html",
  "agriturismo-corte-d-acqua-padova":
    "https://www.booking.com/hotel/it/corte-d-39-acqua.html",
  "atlantic-terme-natural-spa-hotel-abano-terme":
    "https://www.booking.com/hotel/it/atlantic-terme-natural-spa.html",
  "hotel-ariston-molino-buja-abano-terme":
    "https://www.booking.com/hotel/it/ariston-molno-terme.html",
  "hotel-bristol-buja-buja":
    "https://www.booking.com/hotel/it/bristolbujaabanorerme.html",
  "hotel-columbia-terme-abano-terme":
    "https://www.booking.com/hotel/it/columbia-terme.html",
  "hotel-lanterna-abano-terme":
    "https://www.booking.com/hotel/it/lanterna.html",
  "hotel-mioni-pezzato-abano-terme":
    "https://www.booking.com/hotel/it/terme-mioni-pezzato-spa.it.html",
  "hotel-plaza-abano-terme-abano-terme":
    "https://www.booking.com/hotel/it/panoramic-plaza.html",
  "hotel-principe-terme-abano-terme":
    "https://www.booking.com/hotel/it/terme-principe-abano-terme.it.html",
  "hotel-savoia-therm-spa-abano-terme":
    "https://www.booking.com/hotel/it/terme-savoia.html",
  "hotel-smeraldo-terme-abano-terme":
    "https://www.booking.com/hotel/it/smeraldo-abano-terme.it.html",
  "hotel-terme-belvedere-abano-terme":
    "https://www.booking.com/hotel/it/belvedere-abano-terme.html",
  "hotel-terme-firenze-abano-terme":
    "https://www.booking.com/hotel/it/firenze-abano-terme.html",
  "hotel-terme-formentin-abano-terme":
    "https://www.booking.com/hotel/it/terme-formentin.html",
  "hotel-terme-internazionale-abano-terme":
    "https://www.booking.com/hotel/it/internazionale-terme.html",
  "hotel-terme-metropole-abano-terme":
    "https://www.booking.com/hotel/it/terme-metropole-abano.html",
  "hotel-terme-milano-abano-terme":
    "https://www.booking.com/hotel/it/hoteltermemilanoabanoterme.html",
  "hotel-terme-patria-abano-terme":
    "https://www.booking.com/hotel/it/terme-patria.it.html",
  "hotel-terme-salus-abano-terme":
    "https://www.booking.com/hotel/it/terme-salus.html",
  "hotel-terme-venezia-abano-terme":
    "https://www.booking.com/hotel/it/venezia-abano-terme.html",
  "il-filo-rosso-b-b-padova":
    "https://www.booking.com/hotel/it/il-filo-rosso-b-amp-b.it.html",
  "sbirziola-hotels-terme-roma-abano-terme":
    "https://www.booking.com/hotel/it/terme-roma.html",
  "termeterna-longevity-spring-resort-abano-terme":
    "https://www.booking.com/hotel/it/terme-orvieto.html",
  "b-b-le-colombine-abbadia-lariana":
    "https://www.booking.com/hotel/it/b-amp-b-le-colombine.html",
  "b-b-reccia-luxury-rooms-frattamaggiore":
    "https://www.booking.com/hotel/it/luxury-suite-terrace.it.html",
};

/** Slug con CTA Booking diretta (aid/label, senza date) — property IT verificate. */
export const BOOKING_CLEAN_IT_AFFILIATE_SLUGS: ReadonlySet<string> = new Set([
  "b-b-reccia-luxury-rooms-frattamaggiore",
]);