import assert from "node:assert/strict";
import {
  canonicalBookingHotelUrl,
  pickBookingHotelUrlFromOrganic,
} from "./booking-com-url.mjs";

assert.equal(
  canonicalBookingHotelUrl(
    "https://www.booking.com/hotel/it/brunelleschi.it.html?aid=123&checkin=2026-01-01",
  ),
  "https://www.booking.com/hotel/it/brunelleschi.it.html",
);
assert.equal(canonicalBookingHotelUrl("https://example.com/hotel/it/foo.html"), null);
assert.equal(
  pickBookingHotelUrlFromOrganic(
    [
      {
        position: 1,
        title: "Hotel Bristol Buja, Abano Terme",
        link: "https://www.booking.com/hotel/it/la-corte-dei-ciliegi-fornace-laterizi.no.html",
      },
    ],
    { name: "Hotel Bristol Buja", city_name: "Abano Terme" },
    { preferCountry: "it" },
  ),
  null,
);
assert.equal(
  pickBookingHotelUrlFromOrganic(
    [
      {
        position: 1,
        title: "Grand Hotel Cavour, Firenze",
        link: "https://www.booking.com/hotel/it/grandhotelcavour.it.html",
      },
    ],
    { name: "Grand Hotel Cavour", city_name: "Firenze" },
    { preferCountry: "it" },
  ),
  "https://www.booking.com/hotel/it/grandhotelcavour.it.html",
);
assert.equal(
  pickBookingHotelUrlFromOrganic(
    [
      {
        position: 1,
        title: "L'Antico Monastero, Accadia",
        link: "https://www.booking.com/hotel/it/giusy-home-accadia.zh-tw.html",
      },
    ],
    { name: "L'Antico Monastero", city_name: "Accadia" },
    { preferCountry: "it" },
  ),
  null,
);
assert.equal(
  pickBookingHotelUrlFromOrganic(
    [
      {
        position: 1,
        title: "Il rifugio di Vaaz, Acquaviva delle Fonti",
        link: "https://www.booking.com/hotel/it/nessun-nome-sammichele-di-bari.it.html",
      },
    ],
    { name: "Il rifugio di Vaaz", city_name: "Acquaviva delle Fonti" },
    { preferCountry: "it" },
  ),
  null,
);

console.log("booking-com-url.test.mjs ok");
