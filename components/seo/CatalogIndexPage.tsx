import Link from "next/link";
import { DestinationStructureCard } from "@/components/seo/DestinationStructureCard";
import { BookingPromoHomeBanner } from "@/components/partners/BookingPromoHomeBanner";
import { SeoBreadcrumb } from "@/components/seo/SeoBreadcrumb";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { catalogPublicPath, homePath } from "@/lib/i18n/routing";
import {
  buildCatalogListFilterSearchParams,
  type CatalogListFilter,
} from "@/lib/seo/catalog-filter";
import type { CatalogStructureListItem } from "@/lib/seo/catalog-queries";
import type { Locale } from "@/lib/i18n/translations";

type Props = {
  items: CatalogStructureListItem[];
  total: number;
  page: number;
  totalPages: number;
  filterCityName?: string | null;
  filter?: CatalogListFilter;
};

function pageHref(locale: Locale, pageNumber: number, filter?: CatalogListFilter) {
  const city = filter?.cityName?.trim();
  if (!city && pageNumber <= 1) return catalogPublicPath(locale);
  const params = city ? buildCatalogListFilterSearchParams(filter ?? {}) : new URLSearchParams();
  if (pageNumber > 1) params.set("page", String(pageNumber));
  const q = params.toString();
  return q ? `${catalogPublicPath(locale)}?${q}` : catalogPublicPath(locale);
}

export async function CatalogIndexPage({
  items,
  total,
  page,
  totalPages,
  filterCityName,
  filter,
}: Props) {
  const locale = await getServerLocale();
  const ui = locale === "en" ? "en" : "it";
  const activeFilter = filter?.cityName?.trim() ? filter : filterCityName ? { cityName: filterCityName } : undefined;
  const title = filterCityName
    ? ui === "en"
      ? `Properties in ${filterCityName} (${total.toLocaleString("en-GB")})`
      : `Strutture a ${filterCityName} (${total.toLocaleString("it-IT")})`
    : ui === "en"
      ? `All properties in the catalog (${total.toLocaleString("en-GB")})`
      : `Tutte le strutture in catalogo (${total.toLocaleString("it-IT")})`;
  const subtitle =
    ui === "en"
      ? filterCityName
        ? `Indexable hotels and lodging in ${filterCityName}. Open a profile to negotiate directly or book via partner links where available.`
        : "Browse every indexable hotel and lodging on HotelsDrop. Open a profile to negotiate directly or book via our partner links where available."
      : filterCityName
        ? `Hotel e strutture indicizzabili a ${filterCityName}. Apri il profilo per trattare direttamente o prenotare con i link partner dove disponibili.`
        : "Sfoglia tutte le strutture indicizzabili su HotelsDrop. Apri il profilo per trattare direttamente o prenotare con i link partner dove disponibili.";
  const emptyLabel =
    ui === "en"
      ? filterCityName
        ? `No indexable properties found for ${filterCityName} in the catalog.`
        : "No properties in the catalog yet."
      : filterCityName
        ? `Nessuna struttura indicizzabile trovata per ${filterCityName} nel catalogo.`
        : "Nessuna struttura nel catalogo.";
  const viewLabel = ui === "en" ? "View property" : "Vedi struttura";
  const paginationLabel = ui === "en" ? "Catalog pagination" : "Paginazione catalogo";
  const prevLabel = ui === "en" ? "Previous page" : "Pagina precedente";
  const nextLabel = ui === "en" ? "Next page" : "Pagina successiva";
  const pageOf = ui === "en" ? `Page ${page} of ${totalPages}` : `Pagina ${page} di ${totalPages}`;

  return (
    <div className="space-y-6">
      <SeoBreadcrumb
        items={[
          { label: "Home", href: homePath(locale) },
          { label: ui === "en" ? "Catalog" : "Catalogo" },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">{subtitle}</p>
      </header>

      <BookingPromoHomeBanner />

      <section aria-label={title}>
        {total === 0 ? (
          <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600">
            {emptyLabel}
          </p>
        ) : null}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <DestinationStructureCard
                item={item}
                locale={locale}
                viewPropertyLabel={viewLabel}
                attractionHint={item.cityName}
                className="h-full transition hover:border-[#0f4c81]/30 hover:shadow-sm"
              />
            </li>
          ))}
        </ul>
      </section>

      {totalPages > 1 ? (
        <nav className="flex flex-wrap items-center justify-center gap-3" aria-label={paginationLabel}>
          {page > 1 ? (
            <Link
              href={pageHref(locale, page - 1, activeFilter)}
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200"
            >
              {prevLabel}
            </Link>
          ) : null}
          <span className="text-sm font-medium text-zinc-600">{pageOf}</span>
          {page < totalPages ? (
            <Link
              href={pageHref(locale, page + 1, activeFilter)}
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200"
            >
              {nextLabel}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}