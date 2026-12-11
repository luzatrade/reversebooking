"use client";

import Link from "next/link";
import { Building2, Euro, MapPin } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { pickLocalizedDescription } from "@/lib/i18n/localized-description";
import { getStructureTypeLabels } from "@/lib/i18n/labels";
import { getStructureCardSecondaryLine } from "@/lib/seo/structure-card-hint";
import {
  structureMapsHref,
  structureProfileHref,
  structureRequestHref,
} from "@/lib/showcase/structureExploreLinks";
import type { StructureType } from "@/types/app";
import { BookingPartnerCta } from "@/components/affiliate/BookingPartnerCta";
import { getCjBookingAffiliateHrefForStructureSlug } from "@/lib/affiliate/cj-booking";

export type StructureExploreHotel = {
  id: string;
  property_name: string;
  structure_type: StructureType;
  country_code: string | null;
  city_name: string;
  city_id: string | null;
  specific_area: string | null;
  description: string | null;
  description_en?: string | null;
  main_photo_url: string | null;
  latitude?: number | null;
  longitude?: number | null;
  isOnboarding?: boolean;
  slug?: string | null;
  seoIndexable?: boolean;
};

const ctaMaps =
  "inline-flex items-center justify-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 shadow-sm transition hover:bg-blue-100";
const ctaProfile =
  "inline-flex items-center justify-center gap-1.5 rounded-full bg-[#e8f0f8] px-3.5 py-2 text-xs font-bold text-[#0f4c81] shadow-sm transition hover:bg-[#d4e4f2]";
const ctaRequest =
  "inline-flex items-center justify-center gap-1.5 rounded-full bg-[#fff7ed] px-3.5 py-2 text-xs font-bold text-[#c2410c] shadow-sm transition hover:bg-[#ffedd5]";

function countryLabel(code: string | null | undefined, locale: string) {
  const c = (code ?? "").trim().toUpperCase();
  if (!c) return null;
  try {
    return new Intl.DisplayNames([locale === "en" ? "en" : "it"], { type: "region" }).of(c) ?? c;
  } catch {
    return c;
  }
}

function publicHotelDescription(description: string | null) {
  const value = description?.trim() ?? "";
  if (!value) return null;
  const lower = value.toLowerCase();
  if (
    lower.includes("profilo struttura creato") ||
    lower.includes("da completare nel pannello struttura") ||
    lower.includes("accesso social")
  ) {
    return null;
  }
  return value;
}

type StructureExploreCardProps = {
  hotel: StructureExploreHotel;
  hideRequestButton?: boolean;
  className?: string;
};

export function StructureExploreCard({ hotel, hideRequestButton = false, className = "" }: StructureExploreCardProps) {
  const { locale, t } = useLanguage();
  const structureTypeLabels = getStructureTypeLabels(locale);
  const country = countryLabel(hotel.country_code, locale);
  const locationLine = `${structureTypeLabels[hotel.structure_type]} · ${hotel.city_name}${country ? `, ${country}` : ""}`;
  const description = getStructureCardSecondaryLine(
    hotel.city_name,
    locale,
    publicHotelDescription(pickLocalizedDescription(hotel.description, hotel.description_en, locale)),
  );
  const bookingAffiliateHref = getCjBookingAffiliateHrefForStructureSlug(hotel.slug);

  return (
    <article
      data-hotel-id={hotel.id}
      className={`flex w-[min(85vw,18.5rem)] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 sm:w-[20rem] ${className}`}
    >
      {hotel.main_photo_url ? (
        <img src={hotel.main_photo_url} alt={hotel.property_name} className="h-36 w-full object-cover" />
      ) : (
        <div className="flex h-36 w-full items-center justify-center bg-zinc-100 text-zinc-400">
          <Building2 className="h-8 w-8" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className="font-semibold">{hotel.property_name}</p>
        <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{locationLine}</p>
        {description ? <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">{description}</p> : null}
        <div className="mt-4 flex-1" />
        <div className="flex flex-wrap items-center gap-2">
          <a href={structureMapsHref(hotel)} target="_blank" rel="noreferrer" className={ctaMaps}>
            <MapPin className="h-3.5 w-3.5 shrink-0" /> {t.showcase.cardMap}
          </a>
          <Link href={structureProfileHref(hotel)} className={ctaProfile}>
            {t.showcase.cardProfile}
          </Link>
          {!hideRequestButton ? (
            <Link href={structureRequestHref(hotel)} className={ctaRequest}>
              <Euro className="h-3.5 w-3.5 shrink-0" /> {t.showcase.cardRequest}
            </Link>
          ) : null}
        </div>
        {bookingAffiliateHref ? (
          <BookingPartnerCta href={bookingAffiliateHref} locale={locale} variant="card" />
        ) : null}
      </div>
    </article>
  );
}
