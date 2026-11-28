import { googleIndexingDailyLimit, isGoogleIndexingConfigured } from "@/lib/seo/google-indexing";
import {
  countOkLast24h,
  countPending,
  listRecentLogs,
  tierBreakdown7d,
  usesDedicatedTables,
} from "@/lib/seo/google-indexing-store";
import { createServiceRoleClient } from "@/lib/supabase/admin";

export type GoogleIndexingDashboard = {
  configured: boolean;
  dailyLimit: number;
  schemaReady: boolean;
  storageMode: "dedicated" | "audit_log";
  ok24h: number;
  pendingCount: number;
  tier7d: { tier: number; count: number }[];
  recent: {
    id: string;
    url: string;
    ok: boolean;
    http_status: number | null;
    tier: number | null;
    notified_at: string;
    error_message: string | null;
  }[];
};

export async function getGoogleIndexingDashboard(): Promise<GoogleIndexingDashboard> {
  const admin = createServiceRoleClient();
  const empty: GoogleIndexingDashboard = {
    configured: isGoogleIndexingConfigured(),
    dailyLimit: googleIndexingDailyLimit(),
    schemaReady: false,
    storageMode: "audit_log",
    ok24h: 0,
    pendingCount: 0,
    tier7d: [],
    recent: [],
  };
  if (!admin) return empty;

  const dedicated = await usesDedicatedTables(admin);
  empty.schemaReady = true;
  empty.storageMode = dedicated ? "dedicated" : "audit_log";

  const [{ rows }, ok24h, pendingCount, tier7d] = await Promise.all([
    listRecentLogs(40),
    countOkLast24h(admin, dedicated),
    countPending(admin, dedicated),
    tierBreakdown7d(),
  ]);

  empty.ok24h = ok24h;
  empty.pendingCount = pendingCount;
  empty.tier7d = tier7d;
  empty.recent = rows;

  return empty;
}

export function googleIndexingTierLabel(tier: number | null): string {
  switch (tier) {
    case 0:
      return "Entity";
    case 1:
      return "Priorità";
    case 2:
      return "Hub";
    case 3:
      return "Hotel";
    default:
      return "—";
  }
}