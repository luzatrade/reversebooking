import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogIndexPage } from "@/components/seo/CatalogIndexPage";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { catalogPublicPath, localizedPath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";
import {
  catalogFilterLabelCityName,
  hasActiveCatalogListFilter,
  type CatalogListFilter,
} from "@/lib/seo/catalog-filter";
import { fetchCatalogStructureListPage } from "@/lib/seo/catalog-queries";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";

export const revalidate = 3600;

type PageProps = {
  searchParams: Promise<{
    page?: string;
    city?: string;
    city_id?: string;
    country_code?: string;
  }>;
};

function parseCatalogFilter(params: {
  city?: string;
  city_id?: string;
  country_code?: string;
}): CatalogListFilter | undefined {
  const cityName = params.city?.trim();
  if (!cityName) return undefined;
  return {
    cityName,
    cityId: params.city_id?.trim() || null,
    countryCode: params.country_code?.trim() || null,
  };
}

function catalogQueryPath(page: number, filter: CatalogListFilter | undefined) {
  const query = new URLSearchParams();
  if (page > 1) query.set("page", String(page));
  const city = filter?.cityName?.trim();
  if (city) query.set("city", city);
  const cityId = filter?.cityId?.trim();
  if (cityId) query.set("city_id", cityId);
  const country = filter?.countryCode?.trim();
  if (country) query.set("country_code", country);
  const q = query.toString();
  return q ? `/catalogo?${q}` : "/catalogo";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const locale = await getServerLocale();
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const filter = parseCatalogFilter(params);
  const cityLabel = catalogFilterLabelCityName(filter);
  const ui = locale === "en" ? "en" : "it";
  const baseTitle =
    ui === "en" ? "All hotels and properties in catalog | HotelsDrop" : "Tutte le strutture in catalogo | HotelsDrop";
  const filteredTitle =
    cityLabel && ui === "en"
      ? `Properties in ${cityLabel} | HotelsDrop catalog`
      : cityLabel
        ? `Strutture a ${cityLabel} | Catalogo HotelsDrop`
        : baseTitle;
  const title =
    page > 1 ? `${filteredTitle} — ${ui === "en" ? "Page" : "Pagina"} ${page}` : filteredTitle;
  const description =
    ui === "en"
      ? cityLabel
        ? `Browse indexable hotels and lodging in ${cityLabel} on HotelsDrop.`
        : "Browse the full HotelsDrop catalog of indexable hotels and lodging. Direct negotiation, zero traveler commission on reverse booking."
      : cityLabel
        ? `Sfoglia le strutture indicizzabili a ${cityLabel} su HotelsDrop.`
        : "Sfoglia l’intero catalogo HotelsDrop di hotel e strutture indicizzabili. Trattativa diretta, zero commissioni viaggiatore sul reverse booking.";

  const internalPath = catalogQueryPath(page, filter);
  const filtered = hasActiveCatalogListFilter(filter);

  return {
    title: { absolute: title },
    description,
    alternates: {
      ...buildLanguageAlternates("/catalogo", locale),
      canonical: filtered
        ? canonicalUrl(localizedPath(locale, catalogPublicPath(locale)))
        : canonicalUrl(localizedPath(locale, internalPath)),
    },
    robots: filtered ? { index: false, follow: true } : undefined,
    openGraph: buildOpenGraph({ title, description, path: "/catalogo", locale }),
    twitter: buildTwitterCard({ title, description }),
  };
}

export default async function CatalogoPage({ searchParams }: PageProps) {
  const locale = await getServerLocale();
  const params = await searchParams;
  const filter = parseCatalogFilter(params);
  const requestedPage = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const result = await fetchCatalogStructureListPage(requestedPage, filter);

  if (!result) {
    redirect(localizedPath(locale, "/"));
  }

  if (result.total > 0 && requestedPage > result.totalPages) {
    redirect(
      localizedPath(
        locale,
        catalogQueryPath(result.totalPages === 1 ? 1 : result.totalPages, filter),
      ),
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <CatalogIndexPage
        items={result.items}
        total={result.total}
        page={result.page}
        totalPages={result.totalPages}
        filterCityName={catalogFilterLabelCityName(filter)}
        filter={filter}
      />
    </main>
  );
}