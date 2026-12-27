import { unstable_cache } from "next/cache";
import { createServiceRoleClient, withSupabaseFallback } from "@/lib/supabase/admin";
import type { DestinationStructureItem } from "@/lib/seo/destination-queries";
import { filterCatalogStructureItems, type CatalogListFilter } from "@/lib/seo/catalog-filter";
import {
  compareStructuresNewestFirst,
  hasCompleteMainPhoto,
  structureCreatedAtMs,
} from "@/lib/showcase/structure-display-order";

export const CATALOG_PAGE_SIZE = 48;

export type CatalogStructureListItem = DestinationStructureItem & {
  cityName: string;
  createdAtMs: number;
};

type CatalogIndex = {
  items: CatalogStructureListItem[];
  expiresAt: number;
};

let cachedIndex: CatalogIndex | null = null;
const INDEX_TTL_MS = 60 * 60 * 1000;
const CATALOG_INDEX_REVALIDATE_SECONDS = 3600;

function upsertCatalogItem(
  bySlug: Map<string, CatalogStructureListItem>,
  candidate: CatalogStructureListItem,
) {
  const existing = bySlug.get(candidate.slug);
  if (!existing || candidate.createdAtMs > existing.createdAtMs) {
    bySlug.set(candidate.slug, candidate);
  }
}

async function rebuildCatalogIndexFromDatabase(): Promise<CatalogStructureListItem[]> {
  const admin = createServiceRoleClient();
  if (!admin) return [];

  const bySlug = new Map<string, CatalogStructureListItem>();

  async function ingestOnboarding() {
    let from = 0;
    while (true) {
      const { data, error } = await admin!
        .from("onboarding_hotels")
        .select("slug, seo_indexable, city_name, nome, indirizzo, main_photo_url, created_at")
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .order("created_at", { ascending: false })
        .range(from, from + 999);
      if (error) throw error;

      for (const row of data ?? []) {
        const slug = String(row.slug ?? "").trim();
        if (!slug) continue;
        const name = String(row.nome ?? "").trim();
        if (!name) continue;
        if (!hasCompleteMainPhoto(row.main_photo_url)) continue;
        upsertCatalogItem(bySlug, {
          slug,
          name,
          address: row.indirizzo ?? null,
          mainPhotoUrl: row.main_photo_url ?? null,
          cityName: String(row.city_name ?? "").trim() || "—",
          createdAtMs: structureCreatedAtMs(row.created_at as string),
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
        .select(
          "slug, seo_indexable, city_name, property_name, full_address, main_photo_url, provider_kind, created_at",
        )
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .neq("provider_kind", "agency")
        .order("created_at", { ascending: false })
        .range(from, from + 999);
      if (error) throw error;

      for (const row of data ?? []) {
        const slug = String(row.slug ?? "").trim();
        if (!slug) continue;
        const name = String(row.property_name ?? "").trim();
        if (!name) continue;
        if (!hasCompleteMainPhoto(row.main_photo_url)) continue;
        upsertCatalogItem(bySlug, {
          slug,
          name,
          address: row.full_address ?? null,
          mainPhotoUrl: row.main_photo_url ?? null,
          cityName: String(row.city_name ?? "").trim() || "—",
          createdAtMs: structureCreatedAtMs(row.created_at as string),
        });
      }

      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }

  await Promise.all([ingestOnboarding(), ingestRegistered()]);

  return [...bySlug.values()].sort(compareStructuresNewestFirst);
}

const getCachedCatalogIndexItems = unstable_cache(
  async () => rebuildCatalogIndexFromDatabase(),
  ["catalog-structure-index-v2"],
  { revalidate: CATALOG_INDEX_REVALIDATE_SECONDS },
);

async function loadCatalogIndex(): Promise<CatalogStructureListItem[]> {
  const now = Date.now();
  if (cachedIndex && cachedIndex.expiresAt > now) return cachedIndex.items;

  const items = await getCachedCatalogIndexItems();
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