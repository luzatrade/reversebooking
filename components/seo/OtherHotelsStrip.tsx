import { DestinationStructureCard } from "@/components/seo/DestinationStructureCard";
import { getStructureCardAttractionHint } from "@/lib/seo/structure-card-hint";
import type { DestinationStructureItem } from "@/lib/seo/destination-queries";
import type { Locale } from "@/lib/i18n/translations";

type Props = {
  title: string;
  items: DestinationStructureItem[];
  cityName: string;
  excludeSlug?: string;
  locale: Locale;
};

export function OtherHotelsStrip({ title, items, cityName, excludeSlug, locale }: Props) {
  const visible = items.filter((item) => item.slug !== excludeSlug).slice(0, 6);
  if (!visible.length) return null;

  const viewPropertyLabel = locale === "en" ? "View property" : "Vedi struttura";
  const attractionHint = getStructureCardAttractionHint(cityName, locale);

  return (
    <section aria-label={title} className="rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-xl">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.slug}>
            <DestinationStructureCard
              item={item}
              locale={locale}
              viewPropertyLabel={viewPropertyLabel}
              attractionHint={attractionHint}
              className="bg-zinc-50 transition hover:border-[#0f4c81]/30 hover:shadow-sm dark:bg-zinc-950"
              imageClassName="h-32 w-full object-cover sm:h-36"
              bodyClassName="p-3 sm:p-4"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}