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
  affiliateHref: string;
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
  };
};

export type StaySearchCompareError = {
  ok: false;
  error: string;
  code?: "MISSING_TOKEN" | "INVALID_QUERY" | "APIFY_FAILED";
};