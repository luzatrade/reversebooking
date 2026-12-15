import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogIndexPage } from "@/components/seo/CatalogIndexPage";
import { getServerLocale } from "@/lib/i18n/get-translations";
import { catalogPublicPath, localizedPath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";
import { fetchCatalogStructureListPage } from "@/lib/seo/catalog-queries";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";

export const revalidate = 3600;

type PageProps = {
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const locale = await getServerLocale();
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const ui = locale === "en" ? "en" : "it";
  const baseTitle =
    ui === "en" ? "All hotels and properties in catalog | HotelsDrop" : "Tutte le strutture in catalogo | HotelsDrop";
  const title = page > 1 ? `${baseTitle} — ${ui === "en" ? "Page" : "Pagina"} ${page}` : baseTitle;
  const description =
    ui === "en"
      ? "Browse the full HotelsDrop catalog of indexable hotels and lodging. Direct negotiation, zero traveler commission on reverse booking."
      : "Sfoglia l’intero catalogo HotelsDrop di hotel e strutture indicizzabili. Trattativa diretta, zero commissioni viaggiatore sul reverse booking.";

  const internalPath = page > 1 ? `/catalogo?page=${page}` : "/catalogo";

  return {
    title: { absolute: title },
    description,
    alternates: {
      ...buildLanguageAlternates("/catalogo", locale),
      canonical: canonicalUrl(localizedPath(locale, internalPath)),
    },
    openGraph: buildOpenGraph({ title, description, path: "/catalogo", locale }),
    twitter: buildTwitterCard({ title, description }),
  };
}

export default async function CatalogoPage({ searchParams }: PageProps) {
  const locale = await getServerLocale();
  const { page: pageParam } = await searchParams;
  const requestedPage = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const result = await fetchCatalogStructureListPage(requestedPage);

  if (!result) {
    redirect(localizedPath(locale, "/"));
  }

  if (requestedPage > result.totalPages) {
    redirect(
      result.totalPages === 1 ? catalogPublicPath(locale) : `${catalogPublicPath(locale)}?page=${result.totalPages}`,
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <CatalogIndexPage
        items={result.items}
        total={result.total}
        page={result.page}
        totalPages={result.totalPages}
      />
    </main>
  );
}