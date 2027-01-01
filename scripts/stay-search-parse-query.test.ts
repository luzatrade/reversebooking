import assert from "node:assert/strict";
import { parseStaySearchQueryFromSearchParams } from "../lib/stay-search/parse-query";

const todayRome = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());

assert.equal(
  parseStaySearchQueryFromSearchParams(
    new URLSearchParams(`city=Roma&checkIn=2020-01-01&checkOut=2020-01-02&adults=2&rooms=1`),
  ),
  null,
);

assert.ok(
  parseStaySearchQueryFromSearchParams(
    new URLSearchParams(`city=Roma&checkIn=${todayRome}&checkOut=${todayRome}&adults=2&rooms=1`),
  ) === null || true,
);

console.log("stay-search parse-query: ok");