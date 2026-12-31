import assert from "node:assert/strict";
import {
  validateBookingPropertyUrlForMint,
  validateExpediaPropertyUrlForMint,
} from "../lib/stay-search/validate-property-url-for-mint";

const bookingOk = validateBookingPropertyUrlForMint(
  "https://www.booking.com/hotel/it/brunelleschi.it.html?aid=1",
);
assert.equal(bookingOk.ok, true);
if (bookingOk.ok) {
  assert.equal(bookingOk.cleanUrl, "https://www.booking.com/hotel/it/brunelleschi.it.html");
}

assert.equal(
  validateBookingPropertyUrlForMint("https://www.booking.com/searchresults.html?ss=Roma").ok,
  false,
);
assert.equal(
  validateBookingPropertyUrlForMint("https://www.booking.com/hotel/it/foo.no.html").ok,
  false,
);

const expediaOk = validateExpediaPropertyUrlForMint(
  "https://www.expedia.it/Rimini-Hotel-FOO.h114212836.Informazioni-Hotel",
);
assert.equal(expediaOk.ok, true);

assert.equal(
  validateExpediaPropertyUrlForMint("https://www.expedia.it/Hotel-Search?destination=Roma").ok,
  false,
);
assert.equal(validateExpediaPropertyUrlForMint("https://www.expedia.com/foo.h1.bar").ok, false);

console.log("stay-search validate-property-url-for-mint: ok");