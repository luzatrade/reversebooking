/**
 * Accorcia slug US duplicati (-new-york-new-york, -miami-beach-miami-beach, -2) e aggiorna slug_previous.
 *
 * Usage:
 *   node scripts/shorten-us-structure-slugs.mjs --dry-run
 *   node scripts/shorten-us-structure-slugs.mjs
 */

import dotenv from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";
import {
  buildStructureSlugBase,
  isOnboardingSeoIndexable,
  resolveUniqueSlug,
} from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const dryRun = process.argv.includes("--dry-run");
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const US_CITIES = new Set(["New York", "Miami Beach", "Miami", "Brooklyn", "Los Angeles", "Chicago", "Houston", "Phoenix"]);

async function loadUsedSlugs(excludeId) {
  const used = new Set();
  for (const table of ["onboarding_hotels", "hotel_accounts"]) {
    const { data } = await sb.from(table).select("id, slug").not("slug", "is", null);
    for (const row of data ?? []) {
      if (table === "onboarding_hotels" && row.id === excludeId) continue;
      if (row.slug) used.add(row.slug);
    }
  }
  return used;
}

function looksRedundant(slug) {
  return (
    /-(new-york|miami-beach|brooklyn|miami)-\1$/.test(slug) ||
    /-new-york-\d+$/.test(slug) ||
    /-miami-beach-\d+$/.test(slug) ||
    /--/.test(slug) ||
    slug.length > 64
  );
}

async function main() {
  const { data: rows, error } = await sb
    .from("onboarding_hotels")
    .select("id, nome, city_name, slug, slug_previous, seo_indexable, indirizzo, main_photo_url, description, description_en, status")
    .in("city_name", [...US_CITIES])
    .not("place_id", "like", "manual:%");

  if (error) throw error;

  const targets = (rows ?? []).filter((r) => r.slug && looksRedundant(r.slug));
  console.log(`Candidati slug da accorciare: ${targets.length}\n`);

  for (const row of targets) {
    const used = await loadUsedSlugs(row.id);
    for (const s of rows ?? []) {
      if (s.id !== row.id && s.slug) used.add(s.slug);
    }
    const base = buildStructureSlugBase(row.nome, row.city_name);
    const newSlug = resolveUniqueSlug(base, used, row.slug);
    if (newSlug === row.slug) {
      console.log(`· ${row.nome}: già ottimale (${row.slug})`);
      continue;
    }
    const prev = Array.isArray(row.slug_previous) ? row.slug_previous : [];
    const slugPrevious = [...new Set([...prev, row.slug])];
    const seo_indexable = isOnboardingSeoIndexable(row);

    console.log(`✓ ${row.nome}`);
    console.log(`    ${row.slug} → ${newSlug}`);

    if (!dryRun) {
      const { error: upErr } = await sb
        .from("onboarding_hotels")
        .update({ slug: newSlug, slug_previous: slugPrevious, seo_indexable })
        .eq("id", row.id);
      if (upErr) throw upErr;
    }
  }

  console.log(dryRun ? "\n(dry-run, nessuna scrittura)" : "\nAggiornamento completato.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});