import type { SupabaseClient } from "@supabase/supabase-js";
import { createServiceRoleClient } from "@/lib/supabase/admin";

export type GoogleIndexingLogRow = {
  id: string;
  url: string;
  ok: boolean;
  http_status: number | null;
  tier: number | null;
  notified_at: string;
  error_message: string | null;
};

const LOG_ACTION = "google_indexing_notify";
const PENDING_ACTION = "google_indexing_pending";

function client(): SupabaseClient | null {
  return createServiceRoleClient();
}

export async function usesDedicatedTables(admin: SupabaseClient): Promise<boolean> {
  const { error } = await admin.from("seo_google_indexing_log").select("id").limit(1);
  return !error;
}

export async function countOkLast24h(admin: SupabaseClient, dedicated: boolean): Promise<number> {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  if (dedicated) {
    const { count } = await admin
      .from("seo_google_indexing_log")
      .select("id", { count: "exact", head: true })
      .eq("ok", true)
      .gte("notified_at", since);
    return count ?? 0;
  }
  const { data } = await admin
    .from("admin_audit_log")
    .select("id, details")
    .eq("action", LOG_ACTION)
    .gte("created_at", since);
  return (data ?? []).filter((r) => (r.details as { ok?: boolean } | null)?.ok === true).length;
}

export async function wasRecentlyNotified(
  admin: SupabaseClient,
  url: string,
  cooldownBeforeIso: string,
  dedicated: boolean,
): Promise<boolean> {
  if (dedicated) {
    const { data } = await admin
      .from("seo_google_indexing_log")
      .select("notified_at")
      .eq("url", url)
      .eq("ok", true)
      .gte("notified_at", cooldownBeforeIso)
      .limit(1)
      .maybeSingle();
    return Boolean(data);
  }
  const { data } = await admin
    .from("admin_audit_log")
    .select("details")
    .eq("action", LOG_ACTION)
    .eq("target_id", url)
    .gte("created_at", cooldownBeforeIso)
    .limit(20);
  return (data ?? []).some((r) => (r.details as { ok?: boolean } | null)?.ok === true);
}

export async function countPending(admin: SupabaseClient, dedicated: boolean): Promise<number> {
  if (dedicated) {
    const { count } = await admin.from("seo_google_indexing_pending").select("url", { count: "exact", head: true });
    return count ?? 0;
  }
  const { count } = await admin
    .from("admin_audit_log")
    .select("id", { count: "exact", head: true })
    .eq("action", PENDING_ACTION);
  return count ?? 0;
}

export async function pickPendingUrl(
  admin: SupabaseClient,
  dedicated: boolean,
): Promise<{ url: string; priority: number } | null> {
  if (dedicated) {
    const { data } = await admin
      .from("seo_google_indexing_pending")
      .select("url, priority")
      .order("priority", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!data?.url) return null;
    return { url: data.url, priority: data.priority ?? 1 };
  }
  const { data } = await admin
    .from("admin_audit_log")
    .select("id, target_id, details, created_at")
    .eq("action", PENDING_ACTION)
    .order("created_at", { ascending: true })
    .limit(30);
  for (const row of data ?? []) {
    const url = row.target_id?.trim();
    if (!url) continue;
    const priority = Number((row.details as { priority?: number } | null)?.priority ?? 1);
    return { url, priority };
  }
  return null;
}

export async function enqueueUrls(urls: string[], priority: number): Promise<void> {
  const admin = client();
  if (!admin) return;
  const dedicated = await usesDedicatedTables(admin);
  const unique = [...new Set(urls.map((u) => u.trim()).filter(Boolean))];
  if (!unique.length) return;

  if (dedicated) {
    await admin.from("seo_google_indexing_pending").upsert(
      unique.map((url) => ({ url, priority })),
      { onConflict: "url" },
    );
    return;
  }

  const rows = unique.map((url) => ({
    action: PENDING_ACTION,
    target_type: "url",
    target_id: url,
    details: { priority },
    actor_email: "system",
  }));
  await admin.from("admin_audit_log").insert(rows);
}

export async function insertLog(row: {
  url: string;
  ok: boolean;
  http_status?: number | null;
  tier: number;
  error_message?: string | null;
}): Promise<void> {
  const admin = client();
  if (!admin) return;
  const dedicated = await usesDedicatedTables(admin);
  if (dedicated) {
    await admin.from("seo_google_indexing_log").insert({
      url: row.url,
      ok: row.ok,
      http_status: row.http_status ?? null,
      tier: row.tier,
      error_message: row.error_message?.slice(0, 500) ?? null,
    });
    return;
  }
  await admin.from("admin_audit_log").insert({
    action: LOG_ACTION,
    target_type: "url",
    target_id: row.url,
    actor_email: "system",
    details: {
      ok: row.ok,
      http_status: row.http_status ?? null,
      tier: row.tier,
      error_message: row.error_message?.slice(0, 500) ?? null,
    },
  });
}

export async function removePending(url: string): Promise<void> {
  const admin = client();
  if (!admin) return;
  const dedicated = await usesDedicatedTables(admin);
  if (dedicated) {
    await admin.from("seo_google_indexing_pending").delete().eq("url", url);
    return;
  }
  await admin.from("admin_audit_log").delete().eq("action", PENDING_ACTION).eq("target_id", url);
}

export async function listRecentLogs(limit = 40): Promise<{
  rows: GoogleIndexingLogRow[];
  dedicated: boolean;
}> {
  const admin = client();
  if (!admin) return { rows: [], dedicated: false };
  const dedicated = await usesDedicatedTables(admin);
  if (dedicated) {
    const { data } = await admin
      .from("seo_google_indexing_log")
      .select("id, url, ok, http_status, tier, notified_at, error_message")
      .order("notified_at", { ascending: false })
      .limit(limit);
    return {
      dedicated: true,
      rows: (data ?? []).map((r) => ({
        id: r.id,
        url: r.url,
        ok: r.ok,
        http_status: r.http_status,
        tier: r.tier,
        notified_at: r.notified_at,
        error_message: r.error_message,
      })),
    };
  }
  const { data } = await admin
    .from("admin_audit_log")
    .select("id, target_id, details, created_at")
    .eq("action", LOG_ACTION)
    .order("created_at", { ascending: false })
    .limit(limit);
  const rows = (data ?? [])
    .filter((r) => r.target_id)
    .map((r) => {
      const d = (r.details ?? {}) as {
        ok?: boolean;
        http_status?: number | null;
        tier?: number | null;
        error_message?: string | null;
      };
      return {
        id: r.id,
        url: r.target_id!,
        ok: Boolean(d.ok),
        http_status: d.http_status ?? null,
        tier: d.tier ?? null,
        notified_at: r.created_at,
        error_message: d.error_message ?? null,
      };
    });
  return { rows, dedicated: false };
}

export async function tierBreakdown7d(): Promise<{ tier: number; count: number }[]> {
  const admin = client();
  if (!admin) return [];
  const dedicated = await usesDedicatedTables(admin);
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const byTier = new Map<number, number>();

  if (dedicated) {
    const { data } = await admin.from("seo_google_indexing_log").select("tier").eq("ok", true).gte("notified_at", since);
    for (const row of data ?? []) {
      const t = Number(row.tier ?? 3);
      byTier.set(t, (byTier.get(t) ?? 0) + 1);
    }
  } else {
    const { data } = await admin
      .from("admin_audit_log")
      .select("details")
      .eq("action", LOG_ACTION)
      .gte("created_at", since);
    for (const row of data ?? []) {
      const d = row.details as { ok?: boolean; tier?: number } | null;
      if (!d?.ok) continue;
      const t = Number(d.tier ?? 3);
      byTier.set(t, (byTier.get(t) ?? 0) + 1);
    }
  }
  return [...byTier.entries()].map(([tier, count]) => ({ tier, count })).sort((a, b) => a.tier - b.tier);
}