import { majorWorldCities } from "@/lib/constants/world-cities";
import { buildDestinationSlug, resolveDestinationHubSlug } from "@/lib/seo/city-canonical";
import { fetchDestinationHubBySlug } from "@/lib/seo/destination-queries";

const KNOWN_HUB_SLUGS = new Set(
  majorWorldCities.map((city) => buildDestinationSlug(city.city_name)).filter(Boolean),
);

/**
 * URL hotel sconosciuti (GSC 404): reindirizza all'hub destinazione se lo slug termina con una città nota.
 * Evita 404 su vecchi slug rimossi mantenendo segnale SEO verso la città.
 */
export async function resolveHubSlugForOrphanStructureSlug(slug: string): Promise<string | null> {
  const parts = slug.trim().toLowerCase().split("-").filter(Boolean);
  if (parts.length < 2) return null;

  const maxSuffixLen = Math.min(4, parts.length - 1);
  for (let len = maxSuffixLen; len >= 1; len -= 1) {
    const suffixSlug = parts.slice(-len).join("-");
    const hubSlug = resolveDestinationHubSlug(suffixSlug);
    if (!hubSlug) continue;

    const hub = await fetchDestinationHubBySlug(hubSlug);
    if (hub) return hub.slug;

    if (KNOWN_HUB_SLUGS.has(hubSlug)) {
      return hubSlug;
    }
  }

  return null;
}