import { createServiceRoleClient, withSupabaseFallback } from "@/lib/supabase/admin";
import type { DestinationStructureItem } from "@/lib/seo/destination-queries";
import { filterCatalogStructureItems, type CatalogListFilter } from "@/lib/seo/catalog-filter";

export const CATALOG_PAGE_SIZE = 48;

export type CatalogStructureListItem = DestinationStructureItem & {
  cityName: string;
};

type CatalogIndex = {
  items: CatalogStructureListItem[];
  expiresAt: number;
};

let cachedIndex: CatalogIndex | null = null;
const INDEX_TTL_MS = 60 * 60 * 1000;

function compareByName(a: CatalogStructureListItem, b: CatalogStructureListItem) {
  return a.name.localeCompare(b.name, "it", { sensitivity: "base" });
}

async function loadCatalogIndex(): Promise<CatalogStructureListItem[]> {
  const now = Date.now();
  if (cachedIndex && cachedIndex.expiresAt > now) return cachedIndex.items;

  const admin = createServiceRoleClient();
  if (!admin) return [];

  const bySlug = new Map<string, CatalogStructureListItem>();

  async function ingestOnboarding() {
    let from = 0;
    while (true) {
      const { data, error } = await admin!
        .from("onboarding_hotels")
        .select("slug, seo_indexable, city_name, nome, indirizzo, main_photo_url")
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .order("nome", { ascending: true })
        .range(from, from + 999);
      if (error) throw error;

      for (const row of data ?? []) {
        const slug = String(row.slug ?? "").trim();
        if (!slug) continue;
        const name = String(row.nome ?? "").trim();
        if (!name) continue;
        bySlug.set(slug, {
          slug,
          name,
          address: row.indirizzo ?? null,
          mainPhotoUrl: row.main_photo_url ?? null,
          cityName: String(row.city_name ?? "").trim() || "—",
        });
      }

      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }

  async function ingestRegistered() {
    let from = 0;
    while (true) {
      const { data, error } = await admin!
        .from("hotel_accounts")
        .select("slug, seo_indexable, city_name, property_name, full_address, main_photo_url, provider_kind")
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .neq("provider_kind", "agency")
        .order("property_name", { ascending: true })
        .range(from, from + 999);
      if (error) throw error;

      for (const row of data ?? []) {
        const slug = String(row.slug ?? "").trim();
        if (!slug) continue;
        const name = String(row.property_name ?? "").trim();
        if (!name) continue;
        bySlug.set(slug, {
          slug,
          name,
          address: row.full_address ?? null,
          mainPhotoUrl: row.main_photo_url ?? null,
          cityName: String(row.city_name ?? "").trim() || "—",
        });
      }

      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }

  await ingestOnboarding();
  await ingestRegistered();

  const items = [...bySlug.values()].sort(compareByName);
  cachedIndex = { items, expiresAt: now + INDEX_TTL_MS };
  return items;
}

export async function fetchCatalogStructureListPage(
  page: number,
  filter?: CatalogListFilter,
): Promise<{
  items: CatalogStructureListItem[];
  total: number;
  totalPages: number;
  page: number;
} | null> {
  const safePage = Math.max(1, page);

  const all = await withSupabaseFallback("catalog index", [] as CatalogStructureListItem[], () =>
    loadCatalogIndex(),
  );

  if (!all.length) return null;

  const filtered = filterCatalogStructureItems(all, filter);
  if (!filtered.length) {
    return { items: [], total: 0, totalPages: 1, page: 1 };
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / CATALOG_PAGE_SIZE));
  const clampedPage = Math.min(safePage, totalPages);
  const start = (clampedPage - 1) * CATALOG_PAGE_SIZE;
  const items = filtered.slice(start, start + CATALOG_PAGE_SIZE);

  return { items, total, totalPages, page: clampedPage };
}