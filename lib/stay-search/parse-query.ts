import type { StaySearchQuery } from "@/lib/stay-search/types";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Data locale Italia (YYYY-MM-DD) per validare check-in non nel passato. */
function todayIsoInRome(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());
}

function parsePositiveInt(value: string | null, fallback: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(Math.floor(n), max);
}

export function parseStaySearchQueryFromSearchParams(
  params: URLSearchParams,
): StaySearchQuery | null {
  const city = params.get("city")?.trim() ?? "";
  const checkIn = params.get("checkIn")?.trim() ?? "";
  const checkOut = params.get("checkOut")?.trim() ?? "";
  if (!city || !ISO_DATE.test(checkIn) || !ISO_DATE.test(checkOut)) return null;
  if (checkIn < todayIsoInRome()) return null;
  if (new Date(checkOut) <= new Date(checkIn)) return null;

  const childrenAges = [...params.entries()]
    .filter(([key]) => key.startsWith("childAge"))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, age]) => Math.min(17, Math.max(0, Number(age))))
    .filter((age) => Number.isFinite(age));

  return {
    city,
    cityId: params.get("city_id")?.trim() || undefined,
    checkIn,
    checkOut,
    adults: parsePositiveInt(params.get("adults"), 2, 30),
    rooms: parsePositiveInt(params.get("rooms"), 1, 8),
    childrenAges,
  };
}