/**
 * Lascia una sola foto reale per hotel: main da Google/Storage, galleria vuota.
 * Non tocca placeholder Unsplash (segnala in output).
 *
 * Usage:
 *   node scripts/enforce-google-main-photo-only.mjs --miami
 *   node scripts/enforce-google-main-photo-only.mjs --us-pilot
 *   node scripts/enforce-google-main-photo-only.mjs --all-google
 */

import dotenv from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("Mancano variabili Supabase");
  process.exit(1);
}

const args = process.argv.slice(2);
const modeMiami = args.includes("--miami");
const modePilot = args.includes("--us-pilot");
const modeAll = args.includes("--all-google");

if (!modeMiami && !modePilot && !modeAll) {
  console.error("Usa --miami, --us-pilot o --all-google");
  process.exit(1);
}

const US_PILOT_CITIES = new Set(["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"]);

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

function isRealStorageUrl(url) {
  return typeof url === "string" && url.includes("/hotel-photos/") && !/unsplash|placeholder/i.test(url);
}

async function main() {
  const select = "id, nome, city_name, main_photo_url, gallery_photo_urls, place_id";
  let data = [];

  if (modeMiami) {
    const res = await sb.from("onboarding_hotels").select(select).eq("city_name", "Miami Beach");
    if (res.error) throw res.error;
    data = res.data ?? [];
  } else if (modePilot) {
    const res = await sb
      .from("onboarding_hotels")
      .select(select)
      .in("city_name", [...US_PILOT_CITIES]);
    if (res.error) throw res.error;
    data = res.data ?? [];
  } else {
    const res = await sb.from("onboarding_hotels").select(select).not("place_id", "like", "manual:%").limit(5000);
    if (res.error) throw res.error;
    data = res.data ?? [];
  }

  const rows = data.filter((row) => row.place_id?.startsWith("ChIJ"));

  let updated = 0;
  let skipped = 0;

  for (const row of rows) {
    const gallery = Array.isArray(row.gallery_photo_urls) ? row.gallery_photo_urls.length : 0;
    if (!isRealStorageUrl(row.main_photo_url)) {
      console.warn(`⚠ ${row.nome}: main non verificata (${row.main_photo_url ? "sospetta" : "assente"}) — non modificato`);
      skipped += 1;
      continue;
    }
    if (gallery === 0) {
      console.log(`· ${row.nome}: già solo main`);
      continue;
    }
    const { error: upErr } = await sb
      .from("onboarding_hotels")
      .update({ gallery_photo_urls: [] })
      .eq("id", row.id);
    if (upErr) throw upErr;
    console.log(`✓ ${row.nome}: rimossa galleria (${gallery}), resta main Google`);
    updated += 1;
  }

  console.log(`\nFatto: ${updated} aggiornati, ${skipped} saltati, ${rows.length} controllati.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});