import { resolveCanonicalCityId } from "@/lib/constants/world-city-helpers";
import { onboardingCitySearchNames } from "@/lib/onboarding/city-match";
import { resolveOnboardingLocationMeta } from "@/lib/onboarding/resolve-onboarding-location";
import type { CatalogStructureListItem } from "@/lib/seo/catalog-queries";

export type CatalogListFilter = {
  cityId?: string | null;
  cityName?: string | null;
  countryCode?: string | null;
};

function normalizeCity(value: string) {
  return value.trim().toLowerCase();
}

function catalogItemMatchesCityName(item: CatalogStructureListItem, searchNames: string[]) {
  const itemCity = normalizeCity(item.cityName);
  if (!itemCity || itemCity === "—") return false;
  const normalizedSearch = new Set(searchNames.map(normalizeCity));
  if (normalizedSearch.has(itemCity)) return true;
  for (const name of normalizedSearch) {
    if (name === itemCity) return true;
    if (itemCity.includes(name) || name.includes(itemCity)) return true;
  }
  return false;
}

export function hasActiveCatalogListFilter(filter: CatalogListFilter | undefined): boolean {
  return Boolean(filter?.cityName?.trim());
}

export function filterCatalogStructureItems(
  items: CatalogStructureListItem[],
  filter: CatalogListFilter | undefined,
): CatalogStructureListItem[] {
  const cityName = filter?.cityName?.trim();
  if (!cityName) return items;

  const searchNames = onboardingCitySearchNames({
    cityId: filter?.cityId,
    cityName,
    countryCode: filter?.countryCode,
  });

  const canonicalId =
    resolveCanonicalCityId({
      cityName,
      cityId: filter?.cityId ?? undefined,
      countryCode: filter?.countryCode ?? undefined,
    }) ?? filter?.cityId?.trim() ?? null;

  const country = filter?.countryCode?.trim().toUpperCase() ?? "";

  return items.filter((item) => {
    if (!catalogItemMatchesCityName(item, searchNames)) return false;

    if (canonicalId) {
      const meta = resolveOnboardingLocationMeta(item.cityName, item.address);
      if (meta.cityId && meta.cityId !== canonicalId) return false;
    }

    if (!country) return true;
    const meta = resolveOnboardingLocationMeta(item.cityName, item.address);
    return meta.countryCode.toUpperCase() === country;
  });
}

export function catalogFilterLabelCityName(filter: CatalogListFilter | undefined): string | null {
  const city = filter?.cityName?.trim();
  return city || null;
}

/** Parametri query per /catalogo filtrato (allineati alla città in homepage). */
export function buildCatalogListFilterSearchParams(filter: CatalogListFilter): URLSearchParams {
  const params = new URLSearchParams();
  const city = filter.cityName?.trim();
  if (city) params.set("city", city);
  const cityId = filter.cityId?.trim();
  if (cityId) params.set("city_id", cityId);
  const country = filter.countryCode?.trim();
  if (country) params.set("country_code", country);
  return params;
}