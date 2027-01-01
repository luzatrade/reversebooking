/**
 * Avvio sincrono actor Apify (Booking + Expedia) per ricerca soggiorno.
 * Richiede APIFY_API_TOKEN server-side (Vercel / Cloud Agent secrets).
 *
 * Cost control: `STAY_SEARCH_APIFY_CACHE_SECONDS` (default 6h), `STAY_SEARCH_APIFY_MAX_ITEMS` (default 28).
 */

import { unstable_cache } from "next/cache";

const BOOKING_ACTOR = "automation_craft/booking-scraper";
const EXPEDIA_ACTOR = "automation_craft/expedia-scraper";

type ApifyRunEnvelope = {
  data?: {
    id?: string;
    status?: string;
    defaultDatasetId?: string;
    statusMessage?: string;
  };
};

function actorPath(fullName: string): string {
  return fullName.replace("/", "~");
}

async function apifyToken(): Promise<string> {
  const token = process.env.APIFY_API_TOKEN?.trim();
  if (!token) throw new Error("APIFY_API_TOKEN mancante");
  return token;
}

export async function runApifyActorWait(
  actorFullName: string,
  input: Record<string, unknown>,
  waitSecs = 120,
): Promise<{ runId: string; datasetId: string }> {
  const token = await apifyToken();
  const capped = Math.min(Math.max(waitSecs, 5), 120);
  const url = `https://api.apify.com/v2/acts/${actorPath(actorFullName)}/runs?waitForFinish=${capped}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout((capped + 15) * 1000),
  });
  const body = (await res.json()) as ApifyRunEnvelope;
  if (!res.ok) {
    throw new Error(`Apify run HTTP ${res.status}: ${JSON.stringify(body).slice(0, 400)}`);
  }
  const data = body.data;
  const status = data?.status ?? "UNKNOWN";
  const datasetId = data?.defaultDatasetId;
  const runId = data?.id;
  if (!datasetId || !runId) {
    throw new Error(`Apify run senza dataset: ${data?.statusMessage ?? status}`);
  }
  if (status !== "SUCCEEDED" && status !== "READY") {
    throw new Error(`Apify run ${runId} status ${status}: ${data?.statusMessage ?? ""}`);
  }
  return { runId, datasetId };
}

export async function fetchApifyDatasetItems(datasetId: string): Promise<unknown[]> {
  const token = await apifyToken();
  const all: unknown[] = [];
  let offset = 0;
  const limit = 500;
  while (true) {
    const u = `https://api.apify.com/v2/datasets/${datasetId}/items?clean=true&format=json&limit=${limit}&offset=${offset}`;
    const res = await fetch(u, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(120000),
    });
    if (!res.ok) {
      throw new Error(`Apify dataset HTTP ${res.status}`);
    }
    const chunk = (await res.json()) as unknown[];
    if (!Array.isArray(chunk) || !chunk.length) break;
    all.push(...chunk);
    if (chunk.length < limit) break;
    offset += limit;
  }
  return all;
}

export type BookingApifyProperty = {
  name: string;
  url: string;
  priceEur: number;
  stars: number | null;
  photoUrl: string | null;
};

export type ExpediaApifyProperty = BookingApifyProperty & {
  distanceFromSearchKm: number | null;
};

function cleanBookingUrl(raw: string): string {
  const u = new URL(raw);
  u.search = "";
  u.hash = "";
  return u.toString();
}

function cleanExpediaUrl(raw: string): string {
  const u = new URL(raw);
  u.search = "";
  u.hash = "";
  return u.toString();
}

export function parseBookingApifyRows(rows: unknown[]): BookingApifyProperty[] {
  const out: BookingApifyProperty[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const r = row as Record<string, unknown>;
    if (r.type !== "property") continue;
    if (r.soldOut === true) continue;
    const url = typeof r.url === "string" ? r.url : null;
    const name = typeof r.name === "string" ? r.name : null;
    if (!url || !name) continue;
    const price = r.price as Record<string, unknown> | undefined;
    const total =
      typeof price?.totalWithTaxesAndCharges === "number"
        ? price.totalWithTaxesAndCharges
        : typeof price?.total === "number"
          ? price.total
          : null;
    if (total == null || !Number.isFinite(total)) continue;
    const photo =
      (typeof r.photo === "string" ? r.photo : null) ||
      (typeof r.photoSmall === "string" ? r.photoSmall : null);
    const stars = typeof r.stars === "number" ? r.stars : null;
    out.push({
      name,
      url: cleanBookingUrl(url),
      priceEur: Math.round(total * 100) / 100,
      stars,
      photoUrl: photo,
    });
  }
  return out;
}

export function parseExpediaApifyRows(rows: unknown[]): ExpediaApifyProperty[] {
  const out: ExpediaApifyProperty[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const r = row as Record<string, unknown>;
    if (r.type !== "property") continue;
    if (r.available === false) continue;
    const url = typeof r.url === "string" ? r.url : null;
    const name = typeof r.name === "string" ? r.name : null;
    if (!url || !name) continue;
    const price = r.price as Record<string, unknown> | undefined;
    const total = typeof price?.total === "number" ? price.total : null;
    if (total == null || !Number.isFinite(total)) continue;
    const photo = typeof r.photo === "string" ? r.photo : null;
    const stars = typeof r.starRating === "number" ? r.starRating : null;
    const distanceFromSearchKm =
      typeof r.distanceFromSearchKm === "number" ? r.distanceFromSearchKm : null;
    out.push({
      name,
      url: cleanExpediaUrl(url),
      priceEur: Math.round(total * 100) / 100,
      stars,
      photoUrl: photo,
      distanceFromSearchKm,
    });
  }
  return out;
}

/** 6 ore — stessa ricerca non riavvia gli actor Booking+Expedia prima di questo TTL. */
export const STAY_SEARCH_APIFY_DEFAULT_CACHE_SECONDS = 6 * 60 * 60;

export function staySearchApifyCacheSeconds(): number {
  const raw = process.env.STAY_SEARCH_APIFY_CACHE_SECONDS?.trim();
  if (raw === "0") return 0;
  const n = Number(raw ?? STAY_SEARCH_APIFY_DEFAULT_CACHE_SECONDS);
  if (!Number.isFinite(n) || n < 0) return STAY_SEARCH_APIFY_DEFAULT_CACHE_SECONDS;
  return n;
}

export function staySearchApifyMaxItems(): number {
  const raw = process.env.STAY_SEARCH_APIFY_MAX_ITEMS?.trim();
  const n = Number(raw ?? 28);
  if (!Number.isFinite(n)) return 28;
  return Math.min(60, Math.max(10, Math.floor(n)));
}

export function staySearchApifyOptionsKey(
  options: {
    city: string;
    countryHint?: string | null;
    checkIn: string;
    checkOut: string;
    adults: number;
    rooms: number;
    childrenAges: number[];
    maxItems: number;
  },
): string {
  const ages = [...options.childrenAges].sort((a, b) => a - b).join(",");
  const hint = (options.countryHint ?? "").trim().toLowerCase();
  return [
    options.city.trim().toLowerCase(),
    hint,
    options.checkIn,
    options.checkOut,
    String(options.adults),
    String(options.rooms),
    ages,
    String(options.maxItems),
  ].join("|");
}

export function expediaLocationLabel(city: string, countryHint?: string | null): string {
  const c = city.trim();
  if (!c) return "Italia";
  if (/,\s*\w/.test(c)) return c;
  const hint = (countryHint ?? "").trim();
  if (hint && !/ital/i.test(hint) && hint.length <= 3) {
    return `${c}, ${hint.toUpperCase()}`;
  }
  if (/italia|italy/i.test(hint) || !hint) {
    return `${c}, Italia`;
  }
  return `${c}, ${hint}`;
}

export async function fetchStaySearchApifyPropertiesRaw(options: {
  city: string;
  countryHint?: string | null;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  childrenAges: number[];
  maxItems: number;
}): Promise<{
  booking: BookingApifyProperty[];
  expedia: ExpediaApifyProperty[];
  runIds: { booking?: string; expedia?: string };
}> {
  const { maxItems } = options;
  const childrenAges = options.childrenAges;

  const bookingInput: Record<string, unknown> = {
    search: [options.city.trim()],
    checkIn: options.checkIn,
    checkOut: options.checkOut,
    adults: options.adults,
    rooms: options.rooms,
    language: "it",
    currency: "EUR",
    maxItems,
    includeDetails: false,
    includeCalendar: false,
    includeReviews: false,
  };
  if (childrenAges.length) bookingInput.childrenAges = childrenAges;

  const expediaInput: Record<string, unknown> = {
    locations: [expediaLocationLabel(options.city, options.countryHint)],
    site: "expediaIt",
    checkIn: options.checkIn,
    checkOut: options.checkOut,
    adults: options.adults,
    rooms: options.rooms,
    maxItems,
    includeDetails: false,
    includePriceCalendar: false,
    includeReviews: false,
  };
  if (childrenAges.length) expediaInput.childrenAges = childrenAges;

  const [bookingRun, expediaRun] = await Promise.all([
    runApifyActorWait(BOOKING_ACTOR, bookingInput),
    runApifyActorWait(EXPEDIA_ACTOR, expediaInput),
  ]);

  const [bookingRaw, expediaRaw] = await Promise.all([
    fetchApifyDatasetItems(bookingRun.datasetId),
    fetchApifyDatasetItems(expediaRun.datasetId),
  ]);

  return {
    booking: parseBookingApifyRows(bookingRaw),
    expedia: parseExpediaApifyRows(expediaRaw),
    runIds: { booking: bookingRun.runId, expedia: expediaRun.runId },
  };
}

/** Apify con cache server (stessa ricerca → nessun doppio run actor). */
export async function fetchStaySearchApifyProperties(options: {
  city: string;
  countryHint?: string | null;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  childrenAges: number[];
  maxItems?: number;
}): Promise<{
  booking: BookingApifyProperty[];
  expedia: ExpediaApifyProperty[];
  runIds: { booking?: string; expedia?: string };
  cacheRevalidateSeconds: number;
  fromServerCache: boolean;
}> {
  const maxItems = options.maxItems ?? staySearchApifyMaxItems();
  const normalized = { ...options, maxItems };
  const ttl = staySearchApifyCacheSeconds();
  if (ttl <= 0) {
    const data = await fetchStaySearchApifyPropertiesRaw(normalized);
    return { ...data, cacheRevalidateSeconds: 0, fromServerCache: false };
  }

  const key = staySearchApifyOptionsKey(normalized);
  const EMPTY_MARKER = "STAY_SEARCH_APIFY_EMPTY";
  let fromServerCache = true;
  const load = unstable_cache(
    async () => {
      fromServerCache = false;
      const raw = await fetchStaySearchApifyPropertiesRaw(normalized);
      if (raw.booking.length === 0 && raw.expedia.length === 0) {
        throw new Error(EMPTY_MARKER);
      }
      return raw;
    },
    ["stay-search-apify-v3", key],
    { revalidate: ttl },
  );

  try {
    const data = await load();
    return { ...data, cacheRevalidateSeconds: ttl, fromServerCache };
  } catch (err) {
    if (!(err instanceof Error) || err.message !== EMPTY_MARKER) throw err;
    const fresh = await fetchStaySearchApifyPropertiesRaw(normalized);
    return { ...fresh, cacheRevalidateSeconds: 0, fromServerCache: false };
  }
}