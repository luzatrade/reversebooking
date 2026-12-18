import type { Locale } from "@/lib/i18n/translations";
import { uiLocale } from "@/lib/i18n/ui-locale";
import type { StructureSeoRecord } from "@/lib/seo/structure-queries";

type LocalizedPair = { it: string; en: string };

type StructureSerpOverride = {
  title?: LocalizedPair;
  metaDescription?: LocalizedPair;
};

/** High-impression pages: tailor SERP without layout changes. */
const STRUCTURE_SERP_OVERRIDES: Record<string, StructureSerpOverride> = {
  "low-cost-room-appartamenti-bolzano-bolzano": {
    title: {
      it: "Low cost room e appartamenti Bolzano — prenotazione diretta",
      en: "Low cost rooms & apartments Bolzano — book direct",
    },
    metaDescription: {
      it: "Low cost room e appartamenti a Bolzano in Viale Druso: soluzione economica vicino al centro e alle Dolomiti. Prenotazione diretta su HotelsDrop, zero commissioni per chi viaggia.",
      en: "Low cost rooms and apartments in Bolzano on Viale Druso: budget stays near the centre and the Dolomites. Book direct on HotelsDrop with no traveller commission.",
    },
  },
};

function pick(pair: LocalizedPair | undefined, locale: Locale): string | null {
  if (!pair) return null;
  return uiLocale(locale) === "en" ? pair.en : pair.it;
}

export function getStructureSerpTitleOverride(
  slug: string,
  locale: Locale,
): string | null {
  return pick(STRUCTURE_SERP_OVERRIDES[slug]?.title, locale);
}

export function getStructureSerpDescriptionOverride(
  record: StructureSeoRecord,
  locale: Locale,
): string | null {
  return pick(STRUCTURE_SERP_OVERRIDES[record.slug]?.metaDescription, locale);
}