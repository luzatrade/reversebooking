/**
 * Smoke redirect CJ (campione manuale / post-deploy).
 *
 *   npx tsx scripts/stay-search-probe-cj-deep-link-sample.ts \
 *     --booking "https://www.booking.com/hotel/it/foo.it.html"
 */

import assert from "node:assert/strict";
import { createCjDeepLinkForCleanBookingPropertyUrl } from "@/lib/affiliate/cj-booking";
import { createCjDeepLinkForCleanExpediaPropertyUrl } from "@/lib/affiliate/cj-expedia";
import {
  validateBookingPropertyUrlForMint,
  validateExpediaPropertyUrlForMint,
} from "@/lib/stay-search/validate-property-url-for-mint";

function parseArgs(argv: string[]) {
  const out: { booking?: string; expedia?: string } = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--booking") out.booking = argv[++i];
    else if (argv[i] === "--expedia") out.expedia = argv[++i];
  }
  return out;
}

async function probeFinalUrl(href: string, expectHostRe: RegExp) {
  const res = await fetch(href, {
    method: "GET",
    redirect: "follow",
    headers: { "user-agent": "HotelsDropCjProbe/1.0" },
    signal: AbortSignal.timeout(25_000),
  });
  const host = new URL(res.url).hostname.replace(/^www\./, "");
  assert.match(host, expectHostRe);
  return { status: res.status, finalUrl: res.url };
}

const args = parseArgs(process.argv);
if (!args.booking && !args.expedia) {
  console.error("Specificare --booking e/o --expedia");
  process.exit(1);
}

if (args.booking) {
  const v = validateBookingPropertyUrlForMint(args.booking);
  assert.equal(v.ok, true, `booking gate: ${!v.ok ? v.reason : ""}`);
  const deep = await createCjDeepLinkForCleanBookingPropertyUrl(
    v.ok ? v.cleanUrl : args.booking,
    { sid: "probe-booking" },
  );
  console.log("booking:", await probeFinalUrl(deep, /booking\.com/i));
}

if (args.expedia) {
  const v = validateExpediaPropertyUrlForMint(args.expedia);
  assert.equal(v.ok, true, `expedia gate: ${!v.ok ? v.reason : ""}`);
  const deep = await createCjDeepLinkForCleanExpediaPropertyUrl(v.ok ? v.cleanUrl : args.expedia, {
    sid: "probe-expedia",
  });
  console.log("expedia:", await probeFinalUrl(deep, /expedia\.it/i));
}