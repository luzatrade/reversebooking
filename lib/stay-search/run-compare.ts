import { createCjDeepLinkForCleanBookingPropertyUrl } from "@/lib/affiliate/cj-booking";
import { createCjDeepLinkForCleanExpediaPropertyUrl } from "@/lib/affiliate/cj-expedia";
import { hotelNamesMatch, normalizeHotelNameForMatch } from "@/lib/stay-search/normalize-hotel-name";
import { fetchStaySearchApifyProperties } from "@/lib/stay-search/apify";
import {
  expediaPropertyMatchesSearchCity,
  expediaPropertyUrlWithStay,
} from "@/lib/stay-search/expedia-property-url";
import {
  validateBookingPropertyUrlForMint,
  validateExpediaPropertyUrlForMint,
} from "@/lib/stay-search/validate-property-url-for-mint";
import type {
  StaySearchCompareItem,
  StaySearchCompareResponse,
  StaySearchQuery,
} from "@/lib/stay-search/types";
import { majorWorldCities } from "@/lib/constants/world-cities";

function sidForHotel(name: string): string {
  const base = normalizeHotelNameForMatch(name).replace(/\s+/g, "-").slice(0, 48);
  return `stay-${base || "hotel"}`;
}

function countryHintFromCityId(cityId: string | undefined): string | null {
  if (!cityId) return null;
  const city = majorWorldCities.find((c) => c.city_id === cityId);
  return city?.country_name ?? null;
}

type MergeSlot = {
  matchKey: string;
  name: string;
  stars: number | null;
  photoUrl: string | null;
  booking: { priceEur: number; propertyUrl: string } | null;
  expedia: { priceEur: number; propertyUrl: string } | null;
};

function cheapestSide(
  booking: { priceEur: number } | null,
  expedia: { priceEur: number } | null,
): "booking" | "expedia" | "tie" | null {
  if (!booking && !expedia) return null;
  if (booking && !expedia) return "booking";
  if (!booking && expedia) return "expedia";
  const d = booking!.priceEur - expedia!.priceEur;
  if (Math.abs(d) < 0.01) return "tie";
  return d < 0 ? "booking" : "expedia";
}

export async function runStaySearchCompare(
  query: StaySearchQuery,
): Promise<StaySearchCompareResponse> {
  const apify = await fetchStaySearchApifyProperties({
    city: query.city,
    countryHint: countryHintFromCityId(query.cityId),
    checkIn: query.checkIn,
    checkOut: query.checkOut,
    adults: query.adults,
    rooms: query.rooms,
    childrenAges: query.childrenAges,
  });
  const { booking, expedia: expediaRaw, runIds } = apify;

  const expedia = expediaRaw.filter((row) =>
    expediaPropertyMatchesSearchCity(row.url, query.city, row.distanceFromSearchKm),
  );

  const slots: MergeSlot[] = [];

  function findSlotForName(name: string): MergeSlot | undefined {
    return slots.find((s) => hotelNamesMatch(s.name, name));
  }

  for (const b of booking) {
    const existing = findSlotForName(b.name);
    if (existing) {
      existing.booking = { priceEur: b.priceEur, propertyUrl: b.url };
      if (existing.stars == null && b.stars != null) existing.stars = b.stars;
      if (!existing.photoUrl && b.photoUrl) existing.photoUrl = b.photoUrl;
      continue;
    }
    slots.push({
      matchKey: normalizeHotelNameForMatch(b.name) || b.url,
      name: b.name,
      stars: b.stars,
      photoUrl: b.photoUrl,
      booking: { priceEur: b.priceEur, propertyUrl: b.url },
      expedia: null,
    });
  }

  for (const e of expedia) {
    const existing = findSlotForName(e.name);
    if (existing) {
      existing.expedia = { priceEur: e.priceEur, propertyUrl: e.url };
      if (existing.stars == null && e.stars != null) existing.stars = e.stars;
      if (!existing.photoUrl && e.photoUrl) existing.photoUrl = e.photoUrl;
      continue;
    }
    slots.push({
      matchKey: normalizeHotelNameForMatch(e.name) || e.url,
      name: e.name,
      stars: e.stars,
      photoUrl: e.photoUrl,
      booking: null,
      expedia: { priceEur: e.priceEur, propertyUrl: e.url },
    });
  }

  slots.sort((a, b) => {
    const pa = a.booking?.priceEur ?? a.expedia?.priceEur ?? Number.POSITIVE_INFINITY;
    const pb = b.booking?.priceEur ?? b.expedia?.priceEur ?? Number.POSITIVE_INFINITY;
    return pa - pb;
  });

  const items: StaySearchCompareItem[] = [];
  let mintRejectedBooking = 0;
  let mintRejectedExpedia = 0;
  for (const slot of slots) {
    const sid = sidForHotel(slot.name);
    let bookingOffer: StaySearchCompareItem["booking"] = null;
    let expediaOffer: StaySearchCompareItem["expedia"] = null;

    if (slot.booking) {
      const bookingMint = validateBookingPropertyUrlForMint(slot.booking.propertyUrl);
      let affiliateHref: string | null = null;
      if (bookingMint.ok) {
        affiliateHref = await createCjDeepLinkForCleanBookingPropertyUrl(bookingMint.cleanUrl, {
          sid,
        });
      } else {
        mintRejectedBooking += 1;
      }
      bookingOffer = {
        priceEur: slot.booking.priceEur,
        propertyUrl: slot.booking.propertyUrl,
        affiliateHref,
      };
    }
    if (slot.expedia) {
      const expediaMint = validateExpediaPropertyUrlForMint(slot.expedia.propertyUrl);
      let affiliateHref: string | null = null;
      if (expediaMint.ok) {
        const destinationUrl = expediaPropertyUrlWithStay(expediaMint.cleanUrl, query);
        affiliateHref = await createCjDeepLinkForCleanExpediaPropertyUrl(destinationUrl, {
          sid,
        });
      } else {
        mintRejectedExpedia += 1;
      }
      expediaOffer = {
        priceEur: slot.expedia.priceEur,
        propertyUrl: slot.expedia.propertyUrl,
        affiliateHref,
      };
    }

    items.push({
      matchKey: slot.matchKey,
      name: slot.name,
      stars: slot.stars,
      photoUrl: slot.photoUrl,
      booking: bookingOffer,
      expedia: expediaOffer,
      cheapestOn: cheapestSide(slot.booking, slot.expedia),
    });
  }

  return {
    ok: true,
    query,
    items,
    meta: {
      bookingCount: booking.length,
      expediaCount: expedia.length,
      expediaRowsBeforeCityFilter: expediaRaw.length,
      mergedCount: items.length,
      apifyBookingRunId: runIds.booking,
      apifyExpediaRunId: runIds.expedia,
      mintRejectedBooking,
      mintRejectedExpedia,
      apifyFromServerCache: apify.fromServerCache,
      apifyCacheRevalidateSeconds: apify.cacheRevalidateSeconds,
    },
  };
}