export type StaySearchQuery = {
  city: string;
  cityId?: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  childrenAges: number[];
};

export type StaySearchChannelOffer = {
  priceEur: number;
  propertyUrl: string;
  /** Null se l’URL property non supera il gate mint (nessun CTA affiliate). */
  affiliateHref: string | null;
};

export type StaySearchCompareItem = {
  matchKey: string;
  name: string;
  stars: number | null;
  photoUrl: string | null;
  booking: StaySearchChannelOffer | null;
  expedia: StaySearchChannelOffer | null;
  cheapestOn: "booking" | "expedia" | "tie" | null;
};

export type StaySearchCompareResponse = {
  ok: true;
  query: StaySearchQuery;
  items: StaySearchCompareItem[];
  meta: {
    bookingCount: number;
    expediaCount: number;
    expediaRowsBeforeCityFilter?: number;
    mergedCount: number;
    apifyBookingRunId?: string;
    apifyExpediaRunId?: string;
    mintRejectedBooking?: number;
    mintRejectedExpedia?: number;
  };
};

export type StaySearchCompareError = {
  ok: false;
  error: string;
  code?: "MISSING_TOKEN" | "INVALID_QUERY" | "APIFY_FAILED";
};