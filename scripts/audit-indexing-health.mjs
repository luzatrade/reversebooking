/**
 * Audit read-only: automazione indicizzazione (Google queue + IndexNow + path crawler).
 * Non invoca cron prod autenticati. Non fa batch IndexNow massivi.
 *
 * Usage:
 *   npm run audit:indexing-health
 *   npm run audit:indexing-health -- --days 14
 *   npm run audit:indexing-health -- --smoke-indexnow
 *   npm run audit:indexing-health -- --count-urls        # dry-run completo (~40k URL, lento)
 *   npm run audit:indexing-health -- --json /path/report.json
 */

import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { execSync } from "child_process";
import dotenv from "dotenv";

dotenv.config({ path: resolve(process.cwd(), ".env.local"), override: true });

const ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.hotelsdrop.com").replace(/\/$/, "");
const KEY_FILE = "6cfc69986d924392bf34861a5187da1d.txt";
const GOOGLE_ACTION = "google_indexing_notify";
const PENDING_ACTION = "google_indexing_pending";

function parseArgs() {
  const daysIdx = process.argv.indexOf("--days");
  const days = daysIdx >= 0 ? Number(process.argv[daysIdx + 1]) : 8;
  const jsonIdx = process.argv.indexOf("--json");
  const jsonOut =
    jsonIdx >= 0
      ? process.argv[jsonIdx + 1]
      : "/opt/cursor/artifacts/indexing-health-report.json";
  return {
    days: Number.isFinite(days) && days > 0 ? Math.min(days, 90) : 8,
    smokeIndexNow: process.argv.includes("--smoke-indexnow"),
    countUrls: process.argv.includes("--count-urls"),
    jsonOut,
  };
}

async function fetchStatus(url, options = {}) {
  const started = Date.now();
  try {
    const res = await fetch(url, { redirect: "follow", ...options });
    const ms = Date.now() - started;
    return { url, status: res.status, ok: res.ok, ms };
  } catch (err) {
    return {
      url,
      status: 0,
      ok: false,
      ms: Date.now() - started,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

function readLocalKey() {
  const path = resolve(process.cwd(), "public", KEY_FILE);
  return readFileSync(path, "utf8").trim();
}

async function smokeIndexNow(key, keyLocation) {
  const host = new URL(ORIGIN).host;
  const body = {
    host,
    key,
    keyLocation,
    urlList: [`${ORIGIN}/it`],
  };
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  return { status: res.status, ok: res.status === 200 || res.status === 202 };
}

function isoDaysAgo(days) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString();
}

async function supabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key);
}

async function queryGoogleIndexing(admin, days) {
  const since = isoDaysAgo(days);
  const { data, error } = await admin
    .from("admin_audit_log")
    .select("created_at,target_id,details")
    .eq("action", GOOGLE_ACTION)
    .gte("created_at", since)
    .order("created_at", { ascending: true });

  if (error) return { error: error.message };

  const rows = data ?? [];
  const byDay = {};
  let ok = 0;
  let fail = 0;
  const tierCounts = {};
  const failures = [];

  for (const row of rows) {
    const day = row.created_at.slice(0, 10);
    byDay[day] = (byDay[day] ?? 0) + 1;
    const details = row.details ?? {};
    if (details.ok === true) {
      ok += 1;
      const t = details.tier ?? "?";
      tierCounts[t] = (tierCounts[t] ?? 0) + 1;
    } else {
      fail += 1;
      failures.push({
        at: row.created_at,
        url: row.target_id,
        details,
      });
    }
  }

  const last = rows.length ? rows[rows.length - 1] : null;
  const todayUtc = new Date().toISOString().slice(0, 10);
  const todayCount = byDay[todayUtc] ?? 0;

  const { count: pendingCount } = await admin
    .from("admin_audit_log")
    .select("id", { count: "exact", head: true })
    .eq("action", PENDING_ACTION);

  const dedicatedLog = await admin.from("seo_google_indexing_log").select("id").limit(1);
  const dedicatedPending = await admin.from("seo_google_indexing_pending").select("url").limit(1);

  return {
    windowDays: days,
    total: rows.length,
    ok,
    fail,
    byDay,
    tierCounts,
    todayUtc,
    todayCount,
    lastNotification: last
      ? {
          at: last.created_at,
          url: last.target_id,
          ok: last.details?.ok,
          http_status: last.details?.http_status,
          tier: last.details?.tier,
        }
      : null,
    pendingAuditRows: pendingCount ?? 0,
    dedicatedTables: {
      seo_google_indexing_log: dedicatedLog.error ? false : true,
      seo_google_indexing_pending: dedicatedPending.error ? false : true,
    },
    sampleFailures: failures.slice(0, 5),
  };
}

function runIndexNowUrlCount() {
  try {
    const out = execSync("npm run indexnow:dry-run --silent", {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 20 * 1024 * 1024,
    });
    const match = out.match(/"totalUrls":\s*(\d+)/);
    return { ok: true, totalUrls: match ? Number(match[1]) : null, logExcerpt: out.split("\n").slice(-8).join("\n") };
  } catch (err) {
    const stdout = err.stdout?.toString?.() ?? "";
    const stderr = err.stderr?.toString?.() ?? "";
    return {
      ok: false,
      error: err.message ?? String(err),
      logExcerpt: (stdout + stderr).slice(-500),
    };
  }
}

function printSummary(report) {
  console.log("\n[indexing-health] Riepilogo\n");

  console.log("HTTP crawler / API");
  for (const h of report.http) {
    const flag = h.ok ? "OK" : "FAIL";
    console.log(`  ${flag} ${h.status} ${h.url}${h.error ? ` (${h.error})` : ""} ${h.ms}ms`);
  }
  console.log(`  Cron senza auth (atteso 401): google=${report.cron.googleIndexing.status} indexnow=${report.cron.indexNow.status}`);

  if (report.indexNowSmoke) {
    console.log(`  IndexNow smoke POST: ${report.indexNowSmoke.ok ? "OK" : "FAIL"} HTTP ${report.indexNowSmoke.status}`);
  }

  if (report.googleIndexing) {
    if (report.googleIndexing.error) {
      console.log(`\nGoogle indexing (Supabase): ERR ${report.googleIndexing.error}`);
    } else {
      const g = report.googleIndexing;
      console.log(`\nGoogle indexing (admin_audit_log, ${g.windowDays}d)`);
      console.log(`  totale: ${g.total} | ok: ${g.ok} | fail: ${g.fail}`);
      console.log(`  oggi UTC (${g.todayUtc}): ${g.todayCount} notifiche`);
      if (g.lastNotification) {
        console.log(
          `  ultima: ${g.lastNotification.at} tier=${g.lastNotification.tier} http=${g.lastNotification.http_status}`,
        );
        console.log(`    ${g.lastNotification.url?.slice(0, 90)}`);
      }
      console.log("  per giorno:", JSON.stringify(g.byDay));
      if (g.todayCount < 10 && g.total > 50) {
        console.log("\n  ⚠ Oggi poche notifiche vs giorni precedenti — controlla Vercel Cron (google-indexing).");
      }
    }
  } else {
    console.log("\nGoogle indexing: skip (mancano NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
  }

  if (report.indexNowUrlCount) {
    console.log(`\nIndexNow batch (dry-run): totalUrls=${report.indexNowUrlCount.totalUrls ?? "?"}`);
  }

  console.log(`\nReport JSON: ${report.jsonOut}`);
  console.log(
    "\nNote: cron IndexNow settimanale non scrive su DB — verifica ultima run su Vercel → Crons → /api/cron/indexnow.",
  );
}

async function main() {
  const opts = parseArgs();
  const key = readLocalKey();
  const keyLocation = `${ORIGIN}/${KEY_FILE}`;

  const http = await Promise.all([
    fetchStatus(`${ORIGIN}/${KEY_FILE}`),
    fetchStatus(`${ORIGIN}/sitemap.xml`),
    fetchStatus(`${ORIGIN}/robots.txt`),
    fetchStatus(`${ORIGIN}/llms.txt`),
    fetchStatus(`https://hotelsdrop.com/sitemap.xml`),
  ]);

  const cron = {
    googleIndexing: await fetchStatus(`${ORIGIN}/api/cron/google-indexing`),
    indexNow: await fetchStatus(`${ORIGIN}/api/cron/indexnow`),
  };

  let indexNowSmoke = null;
  if (opts.smokeIndexNow) {
    indexNowSmoke = await smokeIndexNow(key, keyLocation);
  }

  const admin = await supabaseClient();
  const googleIndexing = admin ? await queryGoogleIndexing(admin, opts.days) : null;

  let indexNowUrlCount = null;
  if (opts.countUrls) {
    console.log("[indexing-health] Conteggio URL IndexNow (dry-run completo, può richiedere ~15s)…");
    indexNowUrlCount = runIndexNowUrlCount();
  }

  const keyRemote = await fetch(`${ORIGIN}/${KEY_FILE}`).then((r) => r.text()).catch(() => "");
  const keyMatch = keyRemote.trim() === key;

  const report = {
    generatedAt: new Date().toISOString(),
    origin: ORIGIN,
    keyLocation,
    keyFileMatchesProd: keyMatch,
    http,
    cron: {
      googleIndexing: cron.googleIndexing,
      indexNow: cron.indexNow,
      expectedUnauthenticatedStatus: 401,
    },
    indexNowSmoke,
    googleIndexing,
    indexNowUrlCount,
    vercelCronHints: {
      googleIndexing: "*/15 * * * * on main → /api/cron/google-indexing",
      indexNow: "0 4 * * 0 → /api/cron/indexnow",
    },
    jsonOut: opts.jsonOut,
  };

  mkdirSync(dirname(opts.jsonOut), { recursive: true });
  writeFileSync(opts.jsonOut, JSON.stringify(report, null, 2) + "\n");
  printSummary(report);
}

main().catch((err) => {
  console.error("[indexing-health]", err);
  process.exit(1);
});