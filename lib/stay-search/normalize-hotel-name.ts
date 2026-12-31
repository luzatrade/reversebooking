/** Normalizza nome hotel per abbinare righe Booking ↔ Expedia. */
export function normalizeHotelNameForMatch(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/'/g, "")
    .replace(/^hotel\s+/i, "")
    .replace(/^townhouse\s+/i, "town house ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function hotelNamesMatch(a: string, b: string): boolean {
  const na = normalizeHotelNameForMatch(a);
  const nb = normalizeHotelNameForMatch(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (na.includes(nb) || nb.includes(na)) return true;
  const ta = na.replace(/\s+/g, "");
  const tb = nb.replace(/\s+/g, "");
  return ta === tb || ta.includes(tb) || tb.includes(ta);
}