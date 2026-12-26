/**
 * CJ / partner URLs for Expedia on the travel-partner offers hub.
 * Generic evergreen link — use as-is on outbound links (rel="sponsored").
 */
export const EXPEDIA_OFFERS_GENERIC_HREF =
  "https://www.kqzyfj.com/6266efolfn2434C7357C248939CB6?sid=25%25expediahotelsdrop";

/** Vertical CTAs currently share the same generic Expedia affiliate entry point. */
export const EXPEDIA_OFFERS_LINKS = {
  stays: EXPEDIA_OFFERS_GENERIC_HREF,
  flights: EXPEDIA_OFFERS_GENERIC_HREF,
  carRental: EXPEDIA_OFFERS_GENERIC_HREF,
  packages: EXPEDIA_OFFERS_GENERIC_HREF,
} as const;