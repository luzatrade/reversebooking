/**
 * Per slug importati nel dataset senza seo_indexable, prova foto Google Places.
 *   GOOGLE_PLACES_API_KEY=... node scripts/booking-first-places-backfill.mjs --file data/.../manual.json
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";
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

const dataFile = argValue("--file");
if (!dataFile) {
  console.error("Serve --file");
  process.exit(1);
}

const j = JSON.parse(readFileSync(resolve(process.cwd(), dataFile), "utf8"));
const slugs = (j.hotels ?? []).filter((h) => h.imported && h.slug).map((h) => h.slug);

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const enrichScript = resolve(__dirname, "enrich-onboarding-slug-from-places.mjs");

for (const slug of slugs) {
  const { data } = await sb
    .from("onboarding_hotels")
    .select("seo_indexable,main_photo_url")
    .eq("slug", slug)
    .maybeSingle();
  const isPlaceholder = !data?.main_photo_url || data.main_photo_url.includes("-placeholder-");
  if (!isPlaceholder) continue;
  console.log(`Places: ${slug}`);
  const r = spawnSync(process.execPath, [enrichScript, "--slug", slug, "--replace-placeholder"], {
    cwd: resolve(__dirname, ".."),
    stdio: "inherit",
    env: process.env,
  });
  if (r.status !== 0) console.warn(`  skip ${slug}`);
}