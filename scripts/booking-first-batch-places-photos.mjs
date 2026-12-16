/**
 * Foto Google Places per slug dei dataset booking-first (sostituisce placeholder).
 *
 *   node scripts/booking-first-batch-places-photos.mjs --file data/booking-first/phuket-patong-dec16.json
 *   node scripts/booking-first-batch-places-photos.mjs --files courmayeur,capri,portofino,phuket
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

const FILES_PRESET = {
  courmayeur: "data/booking-first/courmayeur-user-dec16.json",
  capri: "data/booking-first/capri-user-dec16.json",
  portofino: "data/booking-first/portofino-rapallo-dec16.json",
  phuket: "data/booking-first/phuket-patong-dec16.json",
};

const filesArg = argValue("--files");
const singleFile = argValue("--file");
const paths = singleFile
  ? [singleFile]
  : filesArg
    ? filesArg.split(",").map((k) => FILES_PRESET[k.trim()]).filter(Boolean)
    : Object.values(FILES_PRESET);

if (!paths.length) {
  console.error("Serve --file o --files courmayeur,capri,portofino,phuket");
  process.exit(1);
}

const slugs = [];
for (const p of paths) {
  const j = JSON.parse(readFileSync(resolve(process.cwd(), p), "utf8"));
  for (const h of j.hotels ?? []) {
    if (h.slug) slugs.push(h.slug);
  }
}

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const enrichScript = resolve(__dirname, "enrich-onboarding-slug-from-places.mjs");
let ok = 0;
let fail = 0;

for (const slug of slugs) {
  const { data } = await sb
    .from("onboarding_hotels")
    .select("main_photo_url")
    .eq("slug", slug)
    .maybeSingle();
  const isPlaceholder = !data?.main_photo_url || data.main_photo_url.includes("-placeholder-");
  if (!isPlaceholder) {
    console.log(`skip (già foto reale): ${slug}`);
    continue;
  }
  console.log(`Places: ${slug}`);
  const r = spawnSync(
    process.execPath,
    [enrichScript, "--slug", slug, "--replace-placeholder"],
    { cwd: resolve(__dirname, ".."), stdio: "inherit", env: process.env },
  );
  if (r.status === 0) ok++;
  else fail++;
}

console.log(JSON.stringify({ slugs: slugs.length, ok, fail }, null, 2));