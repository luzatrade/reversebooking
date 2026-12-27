import { unstable_cache } from "next/cache";
import { cache } from "react";
import { resolveOnboardingLocationMeta } from "@/lib/onboarding/resolve-onboarding-location";
import { createServiceRoleClient, withSupabaseFallback } from "@/lib/supabase/admin";

const STRUCTURE_RECORD_REVALIDATE_SECONDS = 3600;

export type StructureSeoRecord = {
  source: "onboarding" | "hotel";
  id: string;
  slug: string;
  name: string;
  descriptionIt: string | null;
  descriptionEn: string | null;
  structureType: string | null;
  address: string | null;
  cityName: string;
  countryCode: string;
  countryName: string;
  email: string | null;
  phone: string | null;
  website: string | null;
  googleMapsUrl: string | null;
  mainPhotoUrl: string | null;
  galleryPhotoUrls: string[];
  latitude: number | null;
  longitude: number | null;
  onboardingId: string | null;
  hotelAccountId: string | null;
  status: string | null;
  seoIndexable: boolean;
};

const ONBOARDING_SELECT =
  "id, slug, seo_indexable, nome, description, description_en, indirizzo, city_name, email, phone, website, google_maps_url, main_photo_url, gallery_photo_urls, lat, lng, status";

const HOTEL_SELECT =
  "id, slug, seo_indexable, onboarding_hotel_id, property_name, description, description_en, structure_type, full_address, country_name, city_name, public_email, public_phone, google_maps_url, main_photo_url, gallery_photo_urls, latitude, longitude, account_status, subscription_active, provider_kind";

function mapOnboarding(row: Record<string, unknown>): StructureSeoRecord {
  const location = resolveOnboardingLocationMeta(
    String(row.city_name),
    (row.indirizzo as string | null) ?? null,
  );
  return {
    source: "onboarding",
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.nome),
    descriptionIt: (row.description as string | null) ?? null,
    descriptionEn: (row.description_en as string | null) ?? null,
    structureType: null,
    address: (row.indirizzo as string | null) ?? null,
    cityName: String(row.city_name),
    countryCode: location.countryCode,
    countryName: location.countryName,
    email: (row.email as string | null) ?? null,
    phone: (row.phone as string | null) ?? null,
    website: (row.website as string | null) ?? null,
    googleMapsUrl: (row.google_maps_url as string | null) ?? null,
    mainPhotoUrl: (row.main_photo_url as string | null) ?? null,
    galleryPhotoUrls: Array.isArray(row.gallery_photo_urls) ? (row.gallery_photo_urls as string[]) : [],
    latitude: row.lat != null ? Number(row.lat) : null,
    longitude: row.lng != null ? Number(row.lng) : null,
    onboardingId: String(row.id),
    hotelAccountId: null,
    status: (row.status as string | null) ?? null,
    seoIndexable: Boolean(row.seo_indexable),
  };
}

function mapHotel(row: Record<string, unknown>): StructureSeoRecord {
  return {
    source: "hotel",
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.property_name),
    descriptionIt: (row.description as string | null) ?? null,
    descriptionEn: (row.description_en as string | null) ?? null,
    structureType: (row.structure_type as string | null) ?? null,
    address: (row.full_address as string | null) ?? null,
    cityName: String(row.city_name),
    countryCode: String((row.country_code as string | null) ?? "IT"),
    countryName: (row.country_name as string | null) ?? "Italia",
    email: (row.public_email as string | null) ?? null,
    phone: (row.public_phone as string | null) ?? null,
    website: null,
    googleMapsUrl: (row.google_maps_url as string | null) ?? null,
    mainPhotoUrl: (row.main_photo_url as string | null) ?? null,
    galleryPhotoUrls: Array.isArray(row.gallery_photo_urls) ? (row.gallery_photo_urls as string[]) : [],
    latitude: row.latitude != null ? Number(row.latitude) : null,
    longitude: row.longitude != null ? Number(row.longitude) : null,
    onboardingId: (row.onboarding_hotel_id as string | null) ?? null,
    hotelAccountId: String(row.id),
    status: null,
    seoIndexable: Boolean(row.seo_indexable),
  };
}

async function fetchStructureRowBySlugUncached(
  slug: string,
  options?: { indexableOnly?: boolean },
): Promise<StructureSeoRecord | null> {
  const admin = createServiceRoleClient();
  if (!admin) return null;
  const indexableOnly = options?.indexableOnly ?? false;

  return withSupabaseFallback(`structure slug ${slug}`, null, async () => {
    let hotelQuery = admin.from("hotel_accounts").select(HOTEL_SELECT).eq("slug", slug);
    if (indexableOnly) hotelQuery = hotelQuery.eq("seo_indexable", true);
    let onboardingQuery = admin.from("onboarding_hotels").select(ONBOARDING_SELECT).eq("slug", slug);
    if (indexableOnly) onboardingQuery = onboardingQuery.eq("seo_indexable", true);

    const [{ data: hotel }, { data: onboarding }] = await Promise.all([
      hotelQuery.maybeSingle(),
      onboardingQuery.maybeSingle(),
    ]);

    if (hotel?.slug) return mapHotel(hotel as Record<string, unknown>);
    if (onboarding?.slug) return mapOnboarding(onboarding as Record<string, unknown>);

    return null;
  });
}

const getCachedStructureRowBySlug = unstable_cache(
  async (slug: string, indexableOnly: boolean) =>
    fetchStructureRowBySlugUncached(slug, { indexableOnly }),
  ["structure-seo-record-v1"],
  { revalidate: STRUCTURE_RECORD_REVALIDATE_SECONDS },
);

async function fetchStructureRowBySlug(
  slug: string,
  options?: { indexableOnly?: boolean },
): Promise<StructureSeoRecord | null> {
  const indexableOnly = options?.indexableOnly ?? false;
  return getCachedStructureRowBySlug(slug, indexableOnly);
}

/** Indexable structures only — used for live SEO pages and sitemap. */
export const fetchStructureBySlug = cache(async (slug: string): Promise<StructureSeoRecord | null> =>
  fetchStructureRowBySlug(slug, { indexableOnly: true }),
);

/** Any structure with this slug, including de-indexed rows (for redirects). */
export const fetchStructureBySlugAny = cache(async (slug: string): Promise<StructureSeoRecord | null> =>
  fetchStructureRowBySlug(slug, { indexableOnly: false }),
);

export function buildStructureTravelRequestHref(
  record: Pick<StructureSeoRecord, "id" | "cityName" | "onboardingId" | "hotelAccountId">,
): string {
  const hotelId = record.hotelAccountId ?? record.onboardingId ?? record.id;
  const params = new URLSearchParams({ hotel_id: hotelId });
  if (record.cityName.trim()) params.set("city", record.cityName.trim());
  return `/inserzionista/crea-annuncio?${params.toString()}`;
}

async function resolveSlugRowByUuid(
  identifier: string,
  options?: { indexableOnly?: boolean },
): Promise<string | null> {
  const admin = createServiceRoleClient();
  if (!admin) return null;
  const indexableOnly = options?.indexableOnly ?? false;

  return withSupabaseFallback(`structure uuid ${identifier}`, null, async () => {
    const { data: hotel } = await admin
      .from("hotel_accounts")
      .select("slug, seo_indexable")
      .eq("id", identifier)
      .maybeSingle();

    if (hotel?.slug && (!indexableOnly || hotel.seo_indexable)) return hotel.slug;

    const { data: onboarding } = await admin
      .from("onboarding_hotels")
      .select("slug, seo_indexable")
      .eq("id", identifier)
      .maybeSingle();

    if (onboarding?.slug && (!indexableOnly || onboarding.seo_indexable)) return onboarding.slug;
    return null;
  });
}

export const resolveSlugByUuid = cache(async (identifier: string): Promise<string | null> =>
  resolveSlugRowByUuid(identifier, { indexableOnly: true }),
);

export async function resolveSlugByUuidAny(identifier: string): Promise<string | null> {
  return resolveSlugRowByUuid(identifier, { indexableOnly: false });
}

export async function structureIdExists(identifier: string): Promise<boolean> {
  const admin = createServiceRoleClient();
  if (!admin) return false;

  return withSupabaseFallback(`structure exists ${identifier}`, false, async () => {
    for (const table of ["hotel_accounts", "onboarding_hotels"] as const) {
      const { data } = await admin.from(table).select("id").eq("id", identifier).maybeSingle();
      if (data?.id) return true;
    }
    return false;
  });
}

export async function fetchOnboardingSlugById(id: string): Promise<string | null> {
  const admin = createServiceRoleClient();
  if (!admin) return null;

  const { data } = await admin
    .from("onboarding_hotels")
    .select("slug, seo_indexable")
    .eq("id", id)
    .maybeSingle();

  if (data?.seo_indexable && data.slug) return data.slug;
  return null;
}

export async function resolveSlugFromPrevious(slug: string): Promise<string | null> {
  const admin = createServiceRoleClient();
  if (!admin) return null;

  for (const table of ["hotel_accounts", "onboarding_hotels"] as const) {
    const { data } = await admin
      .from(table)
      .select("slug")
      .contains("slug_previous", [slug])
      .eq("seo_indexable", true)
      .maybeSingle();

    if (data?.slug) return String(data.slug);
  }

  return null;
}

export async function listIndexableStructureSlugs(limit = 50000): Promise<string[]> {
  const admin = createServiceRoleClient();
  if (!admin) return [];

  const slugs = new Set<string>();
  for (const table of ["hotel_accounts", "onboarding_hotels"] as const) {
    let from = 0;
    while (slugs.size < limit) {
      const { data, error } = await admin
        .from(table)
        .select("slug")
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .range(from, from + 999);
      if (error) {
        console.error("[seo] listIndexableStructureSlugs:", error.message);
        break;
      }
      for (const row of data ?? []) {
        if (row.slug) slugs.add(row.slug);
        if (slugs.size >= limit) break;
      }
      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }
  return [...slugs];
}
