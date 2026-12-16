/**
 * Sostituisce placeholder (ultimi N giorni, seo_indexable) via Places + fallback sito.
 *   node scripts/batch-enrich-week-placeholder-photos.mjs --days 7
 */
import { spawnSync } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const days = Number(argValue("--days") || 7);
const limit = Number(argValue("--limit") || 0);
const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const enrichScript = resolve(__dirname, "enrich-onboarding-slug-from-places.mjs");

const { data, error } = await sb
  .from("onboarding_hotels")
  .select("slug,main_photo_url")
  .gte("created_at", since)
  .eq("seo_indexable", true)
  .or("main_photo_url.is.null,main_photo_url.ilike.%placeholder%")
  .order("created_at", { ascending: true });
if (error) throw error;

let slugs = (data ?? []).map((r) => r.slug);
if (limit > 0) slugs = slugs.slice(0, limit);

const results = { ok: 0, fail: 0, failed: [] };
console.log(`Da elaborare: ${slugs.length} (ultimi ${days}gg, indexable, placeholder)`);

for (let i = 0; i < slugs.length; i++) {
  const slug = slugs[i];
  process.stdout.write(`[${i + 1}/${slugs.length}] ${slug} … `);
  const r = spawnSync(process.execPath, [enrichScript, "--slug", slug, "--replace-placeholder"], {
    cwd: resolve(__dirname, ".."),
    env: process.env,
    encoding: "utf8",
    timeout: 120_000,
  });
  if (r.status === 0) {
    results.ok++;
    console.log("ok");
  } else {
    results.fail++;
    results.failed.push({ slug, err: (r.stderr || r.stdout || "").split("\n").slice(-3).join(" ") });
    console.log("fail");
  }
}

console.log(JSON.stringify(results, null, 2));