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

/**
 * Parametri query Booking **verificati** (stesso set del link utente su /hotel/…).
 * Esclusi: checkin/checkout (rolling), sid/srepoch/srpvid (sessione Booking).
 */
export const ICONIC_LUXURY_VERIFIED_BOOKING_QUERY_BY_SLUG: Readonly<
  Record<string, ReadonlyArray<readonly [string, string]>>
> = {
  "atlantis-the-royal-dubai": [
    ["all_sr_blocks", "524808733_446287086_2_1_0"],
    ["dest_id", "-782831"],
    ["dest_type", "city"],
    ["dist", "0"],
    ["group_adults", "2"],
    ["group_children", "0"],
    ["hapos", "1"],
    ["highlighted_blocks", "524808733_446287086_2_1_0"],
    ["hpos", "1"],
    ["matching_block_id", "524808733_446287086_2_1_0"],
    ["no_rooms", "1"],
    ["req_adults", "2"],
    ["req_children", "0"],
    ["room1", "A,A"],
    ["sb_price_type", "total"],
    ["sr_order", "popularity"],
    ["sr_pri_blocks", "524808733_446287086_2_1_0__3190303"],
    ["type", "total"],
    ["ucfs", "1"],
  ],
};