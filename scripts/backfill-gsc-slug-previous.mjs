/**
 * Backfill slug_previous da slug GSC 404 (pattern *-città-città e varianti).
 *
 *   node scripts/backfill-gsc-slug-previous.mjs --file audit.csv [--apply]
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function parseArgs(argv) {
  const args = { file: null, apply: false };
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === "--file") args.file = argv[++i];
    else if (argv[i] === "--apply") args.apply = true;
  }
  return args;
}

function loadNotInDbSlugs(file) {
  const text = fs.readFileSync(path.resolve(file), "utf8");
  const lines = text.split(/\r?\n/).filter(Boolean);
  const slugs = new Set();
  for (let i = 0; i < lines.length; i += 1) {
    const cols = lines[i].split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    const header = i === 0 && /slug|action/i.test(cols.join(" "));
    if (header) continue;
    const row = {};
    if (cols[0]?.startsWith("http")) {
      const m = cols[0].match(/\/hotel\/([^/?#]+)/i);
      const action = cols[2] ?? cols[1];
      if (m && String(action).includes("NOT_IN_DB")) slugs.add(m[1].toLowerCase());
    }
  }
  return [...slugs];
}

/** es. heart-hotel-milano-milano → heart-hotel-milano */
function dedupeTrailingCitySlug(slug) {
  const m = slug.match(/^(.+)-([a-z0-9]+(?:-[a-z0-9]+)*)-\2$/);
  if (m) return `${m[1]}-${m[2]}`;
  return null;
}

function slugCandidates(slug) {
  const out = new Set();
  const deduped = dedupeTrailingCitySlug(slug);
  if (deduped) out.add(deduped);
  return [...out];
}

async function findIndexable(admin, slug) {
  for (const table of ["onboarding_hotels", "hotel_accounts"]) {
    const { data } = await admin
      .from(table)
      .select("id, slug, slug_previous, seo_indexable")
      .eq("slug", slug)
      .eq("seo_indexable", true)
      .maybeSingle();
    if (data?.slug) return { table, row: data };
  }
  return null;
}

async function appendSlugPrevious(admin, table, id, legacySlug, currentPrevious) {
  const prev = Array.isArray(currentPrevious) ? currentPrevious : [];
  if (prev.includes(legacySlug)) return false;
  const next = [...new Set([...prev, legacySlug])];
  const { error } = await admin.from(table).update({ slug_previous: next }).eq("id", id);
  if (error) throw error;
  return true;
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.file) {
    console.error("Uso: node scripts/backfill-gsc-slug-previous.mjs --file gsc-404-full-audit.csv [--apply]");
    process.exit(1);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Servono secret Supabase");
    process.exit(1);
  }

  const admin = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const legacySlugs = loadNotInDbSlugs(args.file);
  console.error(`Slug NOT_IN_DB unici: ${legacySlugs.length}`);

  const planned = [];
  for (const legacy of legacySlugs) {
    for (const canonical of slugCandidates(legacy)) {
      const hit = await findIndexable(admin, canonical);
      if (hit) {
        planned.push({ legacy, canonical, table: hit.table, id: hit.row.id });
        break;
      }
    }
  }

  console.error(`Match canonici: ${planned.length}`);
  for (const p of planned) {
    console.log(`${p.legacy} → ${p.canonical} (${p.table})`);
  }

  if (!args.apply) {
    console.error("Dry-run. Passa --apply per scrivere su Supabase.");
    return;
  }

  let updated = 0;
  for (const p of planned) {
    const { data } = await admin
      .from(p.table)
      .select("slug_previous")
      .eq("id", p.id)
      .maybeSingle();
    const did = await appendSlugPrevious(admin, p.table, p.id, p.legacy, data?.slug_previous);
    if (did) updated += 1;
  }
  console.error(`Aggiornati slug_previous: ${updated}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});