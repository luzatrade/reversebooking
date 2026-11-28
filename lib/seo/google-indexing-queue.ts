import type { SupabaseClient } from "@supabase/supabase-js";
import { localizedPath } from "@/lib/i18n/routing";
import { canonicalUrl } from "@/lib/seo/canonical";
import { listAllDestinationHubs } from "@/lib/seo/destination-queries";
import { googleIndexingDailyLimit } from "@/lib/seo/google-indexing";
import { listGoogleIndexingEntityUrls } from "@/lib/seo/google-indexing-entity-urls";
import {
  countOkLast24h,
  enqueueUrls,
  insertLog,
  pickPendingUrl,
  removePending,
  usesDedicatedTables,
  wasRecentlyNotified,
} from "@/lib/seo/google-indexing-store";
import { structureIndexNowUrls } from "@/lib/seo/indexnow";
import { createServiceRoleClient } from "@/lib/supabase/admin";

const COOLDOWN_DAYS = 14;

export type GoogleIndexingPick = {
  url: string;
  tier: number;
  source: "pending" | "entity" | "hub" | "hotel";
};

function cooldownBeforeIso(): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - COOLDOWN_DAYS);
  return date.toISOString();
}

async function checkRecentlyNotified(admin: SupabaseClient, url: string, dedicated: boolean): Promise<boolean> {
  return wasRecentlyNotified(admin, url, cooldownBeforeIso(), dedicated);
}

async function pickPending(admin: SupabaseClient, dedicated: boolean): Promise<GoogleIndexingPick | null> {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const row = await pickPendingUrl(admin, dedicated);
    if (!row) return null;
    if (await checkRecentlyNotified(admin, row.url, dedicated)) {
      await removePending(row.url);
      continue;
    }
    return { url: row.url, tier: row.priority ?? 1, source: "pending" };
  }
  return null;
}

function mixBucket(tick: number): "entity" | "hub" | "hotel" {
  const slot = tick % 20;
  if (slot < 3) return "entity";
  if (slot < 8) return "hub";
  return "hotel";
}

async function pickEntity(admin: SupabaseClient, tick: number, dedicated: boolean): Promise<GoogleIndexingPick | null> {
  const pool = listGoogleIndexingEntityUrls();
  if (!pool.length) return null;
  const start = tick % pool.length;
  for (let i = 0; i < pool.length; i += 1) {
    const url = pool[(start + i) % pool.length];
    if (!(await checkRecentlyNotified(admin, url, dedicated))) {
      return { url, tier: 0, source: "entity" };
    }
  }
  return null;
}

async function pickHub(admin: SupabaseClient, tick: number, dedicated: boolean): Promise<GoogleIndexingPick | null> {
  const hubs = await listAllDestinationHubs();
  if (!hubs.length) return null;
  const hub = hubs[(tick + hubs.length * 3) % hubs.length];
  const useEn = tick % 2 === 1;
  const internal = useEn ? `/destinations/${hub.slug}` : `/destinazioni/${hub.slug}`;
  const locale = useEn ? "en" : "it";
  const url = canonicalUrl(localizedPath(locale, internal));
  if (await checkRecentlyNotified(admin, url, dedicated)) return null;
  return { url, tier: 2, source: "hub" };
}

async function pickHotel(admin: SupabaseClient, tick: number, dedicated: boolean): Promise<GoogleIndexingPick | null> {
  const table = tick % 2 === 0 ? "onboarding_hotels" : "hotel_accounts";
  const { data, error } = await admin.from(table).select("slug").eq("seo_indexable", true).limit(400);
  if (error || !data?.length) return null;

  const slugs = [...new Set(data.map((r) => r.slug).filter(Boolean) as string[])];
  if (!slugs.length) return null;

  const start = (tick * 17 + slugs.length) % slugs.length;
  for (let i = 0; i < Math.min(slugs.length, 40); i += 1) {
    const slug = slugs[(start + i) % slugs.length];
    const locale = (tick + i) % 2 === 0 ? "it" : "en";
    const urls = structureIndexNowUrls(slug);
    const url = urls.find((u) => u.includes(`/${locale}/`)) ?? urls[0];
    if (url && !(await checkRecentlyNotified(admin, url, dedicated))) {
      return { url, tier: 3, source: "hotel" };
    }
  }
  return null;
}

async function pickMix(admin: SupabaseClient, dedicated: boolean): Promise<GoogleIndexingPick | null> {
  const tick = Math.floor(Date.now() / (15 * 60 * 1000));
  const order: Array<"entity" | "hub" | "hotel"> = [];
  const primary = mixBucket(tick);
  order.push(primary, ...(["entity", "hub", "hotel"] as const).filter((b) => b !== primary));

  for (const bucket of order) {
    const pick =
      bucket === "entity"
        ? await pickEntity(admin, tick, dedicated)
        : bucket === "hub"
          ? await pickHub(admin, tick, dedicated)
          : await pickHotel(admin, tick, dedicated);
    if (pick) return pick;
  }
  return null;
}

/** Sceglie al massimo 1 URL se sotto il tetto rolling 24h. */
export async function pickNextGoogleIndexingUrl(): Promise<GoogleIndexingPick | null> {
  const admin = createServiceRoleClient();
  if (!admin) return null;

  const dedicated = await usesDedicatedTables(admin);
  const used = await countOkLast24h(admin, dedicated);
  if (used >= googleIndexingDailyLimit()) return null;

  const pending = await pickPending(admin, dedicated);
  if (pending) return pending;

  return pickMix(admin, dedicated);
}

export async function logGoogleIndexingResult(
  pick: GoogleIndexingPick,
  result: { ok: boolean; status?: number; error?: string },
): Promise<void> {
  await insertLog({
    url: pick.url,
    ok: result.ok,
    http_status: result.status ?? null,
    tier: pick.tier,
    error_message: result.error?.slice(0, 500) ?? null,
  });

  if (pick.source === "pending" && result.ok) {
    await removePending(pick.url);
  }
}

export async function enqueueGoogleIndexingUrls(urls: string[], priority = 1): Promise<void> {
  void enqueueUrls(urls, priority);
}