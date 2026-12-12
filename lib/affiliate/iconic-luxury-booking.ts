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

/** dest_id Booking (città/hub) per landare sulla scheda hotel con ricerca, non su searchresults. */
export const ICONIC_LUXURY_BOOKING_DEST_ID_BY_SLUG: Readonly<Record<string, string>> = {
  "atlantis-the-royal-dubai": "-782831",
  "the-mark-new-york": "20088325",
  "four-seasons-hotel-george-v-paris": "-1456928",
  "shangri-la-paris": "-1456928",
  "mandarin-oriental-ritz-madrid": "-390625",
  "mandarin-oriental-hyde-park-london": "-2601889",
  "badrutt-s-palace-hotel-st-moritz": "-2554009",
  "four-seasons-astir-palace-hotel-athens": "-814876",
  "park-hyatt-sydney": "-1603135",
  "the-oberoi-marrakech-marrakesh": "-38833",
};