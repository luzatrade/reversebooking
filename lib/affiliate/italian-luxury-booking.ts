/**
 * Luxury IT: URL Booking pulite (.it.html) — solo aid/label CJ in CTA, senza date/query SR.
 */

import importedItalianLuxury from "@/data/italian-luxury-hotels-imported.json";
import { ICONIC_LUXURY_BOOKING_SID } from "@/lib/affiliate/iconic-luxury-booking";

export { ICONIC_LUXURY_BOOKING_SID as ITALIAN_LUXURY_BOOKING_SID };

type ItalianLuxuryImportedRow = {
  slug: string;
  booking_com_url: string;
};

function buildItalianLuxuryUrlBySlug(): Readonly<Record<string, string>> {
  const rows = importedItalianLuxury as ItalianLuxuryImportedRow[];
  const map: Record<string, string> = {};
  for (const row of rows) {
    if (row.slug && row.booking_com_url) map[row.slug] = row.booking_com_url;
  }
  return map;
}

/** Slug HotelsDrop → URL Booking (da `italian-luxury-hotels-imported.json`) */
export const ITALIAN_LUXURY_BOOKING_URL_BY_SLUG: Readonly<Record<string, string>> =
  buildItalianLuxuryUrlBySlug();