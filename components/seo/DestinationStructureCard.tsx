import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { BookingPartnerCta } from "@/components/affiliate/BookingPartnerCta";
import { structurePublicPath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";
import { getCjBookingAffiliateHrefForStructureSlugAsync } from "@/lib/affiliate/cj-booking";
import type { DestinationStructureItem } from "@/lib/seo/destination-queries";
import { SeoImage } from "@/components/seo/SeoImage";

type Props = {
  item: DestinationStructureItem;
  locale: Locale;
  viewPropertyLabel: string;
  attractionHint?: string | null;
  className?: string;
  imageClassName?: string;
  bodyClassName?: string;
};

export async function DestinationStructureCard({
  item,
  locale,
  viewPropertyLabel,
  attractionHint,
  className = "",
  imageClassName = "h-36 w-full object-cover",
  bodyClassName = "p-4",
}: Props) {
  const profileHref = structurePublicPath(item.slug, locale);
  const bookingHref = await getCjBookingAffiliateHrefForStructureSlugAsync(item.slug);

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      <Link href={profileHref} className="block shrink-0">
        {item.mainPhotoUrl ? (
          <SeoImage src={item.mainPhotoUrl} alt={item.name} className={imageClassName} />
        ) : (
          <div className={`flex items-center justify-center bg-zinc-100 text-zinc-400 dark:bg-zinc-950 ${imageClassName}`}>
            <Building2 className="h-8 w-8" aria-hidden="true" />
          </div>
        )}
      </Link>
      <div className={`flex min-h-0 flex-1 flex-col ${bodyClassName}`}>
        <Link href={profileHref} className="font-semibold text-zinc-950 hover:text-[#0f4c81] dark:text-white">
          {item.name}
        </Link>
        {item.address ? (
          <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
            <MapPin className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
            {item.address}
          </p>
        ) : null}
        {attractionHint ? (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">{attractionHint}</p>
        ) : null}
        <div className="mt-auto space-y-2 pt-3">
          <Link href={profileHref} className="inline-block text-sm font-semibold text-[#0f4c81]">
            {viewPropertyLabel}
          </Link>
          {bookingHref ? <BookingPartnerCta href={bookingHref} locale={locale} variant="card" className="!mt-0" /> : null}
        </div>
      </div>
    </article>
  );
}