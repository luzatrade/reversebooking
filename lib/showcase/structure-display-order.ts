/** Ordine vetrina/catalogo: più recenti prima; tie-break alfabetico stabile. */

export function hasCompleteMainPhoto(url: string | null | undefined): boolean {
  const u = url?.trim();
  if (!u) return false;
  return !u.includes("-placeholder-");
}

export function structureCreatedAtMs(iso: string | null | undefined): number {
  if (!iso) return 0;
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : 0;
}

export function compareStructuresNewestFirst(
  a: { createdAtMs: number; name: string },
  b: { createdAtMs: number; name: string },
): number {
  const byDate = b.createdAtMs - a.createdAtMs;
  if (byDate !== 0) return byDate;
  return a.name.localeCompare(b.name, "it", { sensitivity: "base" });
}