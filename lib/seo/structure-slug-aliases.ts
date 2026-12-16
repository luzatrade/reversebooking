/**
 * Alias pubblici legacy (CTA CJ, link esterni) → slug canonico in catalogo.
 * Preferire `slug_previous` in DB; questa mappa copre gap noti senza round-trip DB.
 */
const STRUCTURE_SLUG_ALIASES: Record<string, string> = {
  "garibaldi-rooms-reggio-calabria": "garibaldi-rooms-reggio-calabria-2",
};

export function resolveStructureSlugAlias(slug: string): string | null {
  const key = slug.trim().toLowerCase();
  if (!key) return null;
  return STRUCTURE_SLUG_ALIASES[key] ?? null;
}