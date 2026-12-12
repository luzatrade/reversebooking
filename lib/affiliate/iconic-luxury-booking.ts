/**
 * Hotel iconici luxury: deep link CJ con sid fissi per tracking campagna.
 * Sincronizzato con data/iconic-luxury-hotels-imported.json
 */

export const ICONIC_LUXURY_BOOKING_SID = "bookinghotelsdrop";

/** Slug HotelsDrop → URL Booking.com verificata */
export const ICONIC_LUXURY_BOOKING_URL_BY_SLUG: Readonly<Record<string, string>> = {
  "atlantis-the-royal-dubai":
    "https://www.booking.com/hotel/ae/the-royal-atlantis.it.html",
  "the-mark-new-york": "https://www.booking.com/hotel/us/the-mark.it.html",
  "four-seasons-hotel-george-v-paris":
    "https://www.booking.com/hotel/fr/four-seasons-george-v-paris.it.html",
  "shangri-la-paris": "https://www.booking.com/hotel/fr/shangri-la-paris.it.html",
  "mandarin-oriental-ritz-madrid":
    "https://www.booking.com/hotel/es/ritz-madrid.it.html",
  "mandarin-oriental-hyde-park-london":
    "https://www.booking.com/hotel/gb/mandarin-oriental-hyde-park-london.it.html",
  "badrutt-s-palace-hotel-st-moritz":
    "https://www.booking.com/hotel/ch/badrutt-s-palace-st-moritz.it.html",
  "four-seasons-astir-palace-hotel-athens":
    "https://www.booking.com/hotel/gr/four-seasons-astir-palace-athens.it.html",
  "park-hyatt-sydney": "https://www.booking.com/hotel/au/park-hyatt-sydney.it.html",
  "the-oberoi-marrakech-marrakesh":
    "https://www.booking.com/hotel/ma/the-oberoi-marrakech.it.html",
};

/** ID numerico property Booking (highlighted_hotels), da URL verificati utente. */
export const ICONIC_LUXURY_BOOKING_PROPERTY_ID_BY_SLUG: Readonly<Record<string, string>> = {
  "atlantis-the-royal-dubai": "524808733",
};