import type { StaySearchQuery } from "@/lib/stay-search/types";

const CITY_PATH_ALIASES: Record<string, string[]> = {
  "reggio-calabria": ["reggio-calabria", "reggio-di-calabria"],
  "reggio-di-calabria": ["reggio-calabria", "reggio-di-calabria"],
  rome: ["rome", "roma"],
  roma: ["rome", "roma"],
  florence: ["florence", "firenze"],
  firenze: ["florence", "firenze"],
  milan: ["milan", "milano"],
  milano: ["milan", "milano"],
  naples: ["naples", "napoli"],
  napoli: ["naples", "napoli"],
  venice: ["venice", "venezia"],
  venezia: ["venice", "venezia"],
};

function slugifyCity(city: string): string {
  return city
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Slug attesi nel path Expedia (`/Reggio-Calabria-Hotel-…`). */
export function expediaPathCitySlugs(city: string): string[] {
  const base = slugifyCity(city);
  if (!base) return [];
  const aliases = CITY_PATH_ALIASES[base] ?? [base];
  return [...new Set(aliases)];
}

/**
 * Tieni solo property Expedia coerenti con la città cercata (path o distanza dal centro).
 */
export function expediaPropertyMatchesSearchCity(
  propertyUrl: string,
  city: string,
  distanceFromSearchKm?: number | null,
): boolean {
  if (distanceFromSearchKm != null && Number.isFinite(distanceFromSearchKm)) {
    if (distanceFromSearchKm <= 20) return true;
    if (distanceFromSearchKm > 35) return false;
  }
  let path = "";
  try {
    path = new URL(propertyUrl).pathname.toLowerCase();
  } catch {
    return false;
  }
  const slugs = expediaPathCitySlugs(city);
  return slugs.some((slug) => path.includes(slug));
}

/** Aggiunge date e ospiti all’URL property (deep link CJ più affidabile sul soggiorno richiesto). */
export function expediaPropertyUrlWithStay(
  cleanPropertyUrl: string,
  query: Pick<StaySearchQuery, "checkIn" | "checkOut" | "adults" | "rooms" | "childrenAges">,
): string {
  const u = new URL(cleanPropertyUrl.trim());
  u.searchParams.set("chkin", query.checkIn);
  u.searchParams.set("chkout", query.checkOut);
  u.searchParams.set("adults", String(query.adults));
  if (query.rooms > 1) u.searchParams.set("rooms", String(query.rooms));
  if (query.childrenAges.length > 0) {
    u.searchParams.set("children", String(query.childrenAges.length));
  }
  return u.toString();
}