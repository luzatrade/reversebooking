/**
 * Audit B+C: indicizzabilità catalogo + slug_previous (GSC redirect/404).
 *
 *   node scripts/audit-seo-indexing-health.mjs
 *   node scripts/audit-seo-indexing-health.mjs --json /opt/cursor/artifacts/seo-index-audit.json
 */

import { resolve } from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { writeFileSync } from "fs";
import {
  buildStructureSlugBase,
  isOnboardingSeoIndexable,
} from "./lib/seo-slug.mjs";

dotenv.config({ path: resolve(process.cwd(), ".env.local"), override: true });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Mancano secret Supabase");
  process.exit(1);
}

const sb = createClient(url, key, { auth: { persistSession: false } });

const HUB_SLUGS = ["roma", "milano", "napoli", "firenze", "venezia", "miami", "new-york"];
const US_CITY_IDS = new Set(["US-NYC", "US-MIA", "US-LAX", "US-CHI", "US-HOU", "US-PHX"]);

const jsonOut = process.argv.find((a, i) => process.argv[i - 1] === "--json");

function whyNotIndexable(row) {
  const issues = [];
  if (!String(row.main_photo_url ?? "").trim()) issues.push("no_photo");
  if (!String(row.indirizzo ?? "").trim()) issues.push("no_address");
  const it = String(row.description ?? "").trim().length;
  const en = String(row.description_en ?? "").trim().length;
  if (it < 80 && en < 80) issues.push("short_description");
  if (!row.slug) issues.push("no_slug");
  if (issues.length === 0 && !row.seo_indexable) issues.push("flag_false");
  return issues;
}

async function fetchAllOnboarding() {
  const rows = [];
  let from = 0;
  while (true) {
    const { data, error } = await sb
      .from("onboarding_hotels")
      .select(
        "id, nome, slug, slug_previous, city_name, seo_indexable, main_photo_url, indirizzo, description, description_en, status",
      )
      .range(from, from + 999);
    if (error) throw error;
    if (!data?.length) break;
    rows.push(...data);
    if (data.length < 1000) break;
    from += 1000;
  }
  return rows;
}

async function main() {
  const rows = await fetchAllOnboarding();
  const totals = {
    total: rows.length,
    db_indexable: 0,
    db_not_indexable: 0,
    should_be_indexable: 0,
    should_not: 0,
    mismatch_needs_recompute: 0,
  };

  const issueCounts = {};
  const us = { indexable: 0, not: 0, issues: {} };
  const mismatches = [];
  const slugPreviousRows = [];
  const redundantSlugCandidates = [];

  for (const row of rows) {
    const computed = isOnboardingSeoIndexable(row);
    if (row.seo_indexable) totals.db_indexable += 1;
    else totals.db_not_indexable += 1;
    if (computed) totals.should_be_indexable += 1;
    else totals.should_not += 1;
    if (Boolean(row.seo_indexable) !== computed) {
      totals.mismatch_needs_recompute += 1;
      if (mismatches.length < 50) {
        mismatches.push({
          slug: row.slug,
          city: row.city_name,
          db: row.seo_indexable,
          computed,
          issues: whyNotIndexable(row),
        });
      }
    }

    if (!row.seo_indexable) {
      for (const issue of whyNotIndexable(row)) {
        issueCounts[issue] = (issueCounts[issue] ?? 0) + 1;
      }
    }

    const prev = Array.isArray(row.slug_previous) ? row.slug_previous : [];
    if (prev.length) {
      slugPreviousRows.push({ slug: row.slug, slug_previous: prev });
    }

    if (row.slug && row.city_name) {
      const ideal = buildStructureSlugBase(row.nome, row.city_name);
      if (ideal && ideal !== row.slug && !prev.includes(row.slug) && prev.length === 0) {
        redundantSlugCandidates.push({ slug: row.slug, ideal, nome: row.nome, city: row.city_name });
      }
    }

    const isUs =
      /miami|new york|brooklyn|los angeles|chicago|houston|phoenix/i.test(String(row.city_name)) ||
      /,\s*(NY|FL|CA|IL|TX|AZ)\s+\d{5}/i.test(String(row.indirizzo ?? ""));
    if (isUs) {
      if (row.seo_indexable) us.indexable += 1;
      else {
        us.not += 1;
        for (const issue of whyNotIndexable(row)) {
          us.issues[issue] = (us.issues[issue] ?? 0) + 1;
        }
      }
    }
  }

  console.log("=== B: Catalogo onboarding ===");
  console.log(totals);
  console.log("Motivi non indicizzabile (conteggio righe):", issueCounts);
  console.log("US onboarding:", us);
  console.log(`slug_previous popolati: ${slugPreviousRows.length}`);
  console.log(`Slug non ottimali (senza previous): ${redundantSlugCandidates.length}`);

  console.log("\n=== Campione slug_previous (redirect GSC) ===");
  for (const r of slugPreviousRows.slice(0, 15)) {
    console.log(`  ${r.slug} ← ${r.slug_previous.join(", ")}`);
  }

  if (redundantSlugCandidates.length) {
    console.log("\n=== Campione slug ridondanti (no slug_previous) ===");
    for (const r of redundantSlugCandidates.slice(0, 10)) {
      console.log(`  ${r.slug} → ideal ${r.ideal} (${r.nome}, ${r.city})`);
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    totals,
    issueCounts,
    us,
    slugPreviousCount: slugPreviousRows.length,
    slugPreviousSample: slugPreviousRows.slice(0, 30),
    redundantSlugCandidatesCount: redundantSlugCandidates.length,
    redundantSlugSample: redundantSlugCandidates.slice(0, 30),
    mismatchesSample: mismatches,
    hubSlugs: HUB_SLUGS,
    usCityIds: [...US_CITY_IDS],
  };

  if (jsonOut) {
    writeFileSync(jsonOut, JSON.stringify(report, null, 2));
    console.log(`\nJSON: ${jsonOut}`);
  }

  return report;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});