/**
 * Descrizioni SEO EN (Gemini) per il pilota USA importato in onboarding_hotels.
 *
 * Usage:
 *   node scripts/generate-us-pilot-descriptions-gemini.mjs --file data/us-top5-pilot-hotels.json
 *   node scripts/generate-us-pilot-descriptions-gemini.mjs --file data/us-top5-pilot-hotels.json --import
 *   node scripts/generate-us-pilot-descriptions-gemini.mjs --slug hotel-name-city --dry-run
 */

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { geminiGenerateContent, getGeminiConfig } from "./lib/gemini-client.mjs";
import { parseJsonField } from "./lib/seo-description-prompt.mjs";
import { buildStructureSlugBase, isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const { createClient } = await import("@supabase/supabase-js");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const DELAY_MS = Number(process.env.GEMINI_DELAY_MS ?? 500);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (flag) => args.find((a, i) => args[i - 1] === flag) ?? null;
  return {
    file: get("--file"),
    slug: get("--slug"),
    doImport: args.includes("--import"),
    dryRun: args.includes("--dry-run"),
  };
}

function loadHotelNames(filePath) {
  const raw = JSON.parse(readFileSync(resolve(process.cwd(), filePath), "utf8"));
  const hotels = Array.isArray(raw) ? raw : raw.hotels;
  return hotels.map((h) => ({ name: h.name, city: h.city }));
}

function buildEnglishOnlyPrompt(hotel) {
  const system = `You are an SEO copywriter for HotelsDrop.com (direct booking, zero traveller commission).
Write a Property Overview in English for a real hotel listing.
Rules:
- Exactly 2 paragraphs separated by a blank line
- 120-180 words total
- Open with the property name and full street address in the US city
- Mention the neighborhood and 2-3 verifiable nearby landmarks (no invented amenities)
- Second paragraph: plausible comfort (Wi-Fi, private bathroom, etc.) — do NOT invent spa/pool unless famous for it
- No phone, email, prices, markdown, bullet lists, or clichés like "hidden gem"
Output only JSON: {"description_en": "paragraph1\\n\\nparagraph2"}`;

  const user = [
    `Property: ${hotel.nome}`,
    `City hub: ${hotel.city_name}`,
    `Address: ${hotel.indirizzo ?? "n/a"}`,
    hotel.website ? `Website (context only): ${hotel.website}` : null,
    hotel.lat != null && hotel.lng != null ? `Coordinates: ${hotel.lat}, ${hotel.lng}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return { system, user };
}

function validateEnglish(text) {
  const issues = [];
  const t = text.trim();
  const words = t.split(/\s+/).filter(Boolean).length;
  if (words < 80) issues.push(`too short (${words} words)`);
  if (!t.includes("\n\n")) issues.push("need 2 paragraphs");
  if (/@[\w.-]+\.\w+|tel\.|phone:|€|\$\d/i.test(t)) issues.push("contact/price not allowed");
  return issues;
}

async function generateForRow(sb, row, opts) {
  const prompt = buildEnglishOnlyPrompt(row);
  const text = await geminiGenerateContent({
    system: prompt.system,
    user: prompt.user,
  });
  const descriptionEn = parseJsonField(text, "description_en");
  const issues = validateEnglish(descriptionEn);
  if (issues.length) {
    throw new Error(`Descrizione EN non valida: ${issues.join("; ")}`);
  }

  if (opts.dryRun) {
    console.log(`\n--- ${row.nome} ---\n${descriptionEn}\n`);
    return { description_en: descriptionEn };
  }

  if (!opts.doImport) {
    console.log(`OK ${row.slug ?? row.nome}: ${descriptionEn.slice(0, 90)}…`);
    return { description_en: descriptionEn };
  }

  const candidate = { ...row, description_en: descriptionEn };
  const seo_indexable = isOnboardingSeoIndexable(candidate);

  const { error } = await sb
    .from("onboarding_hotels")
    .update({ description_en: descriptionEn, seo_indexable })
    .eq("id", row.id);
  if (error) throw error;

  console.log(`Import OK: ${row.nome} (seo_indexable=${seo_indexable})`);
  return { description_en: descriptionEn, seo_indexable };
}

async function main() {
  const opts = parseArgs();
  getGeminiConfig();

  if (!url || !serviceKey) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });

  let rows = [];
  if (opts.slug) {
    const { data, error } = await sb
      .from("onboarding_hotels")
      .select("id, slug, nome, city_name, indirizzo, website, lat, lng, description, description_en, main_photo_url, status")
      .eq("slug", opts.slug)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new Error(`Nessun onboarding con slug ${opts.slug}`);
    rows = [data];
  } else if (opts.file) {
    const targets = loadHotelNames(opts.file);
    for (const target of targets) {
      const base = buildStructureSlugBase(target.name, target.city);
      const { data } = await sb
        .from("onboarding_hotels")
        .select("id, slug, nome, city_name, indirizzo, website, lat, lng, description, description_en, main_photo_url, status")
        .eq("city_name", target.city)
        .ilike("nome", `%${target.name.split(" ")[0]}%`)
        .limit(5);
      const match =
        (data ?? []).find((row) => row.nome.toLowerCase().includes(target.name.toLowerCase().slice(0, 12))) ??
        (data ?? [])[0];
      if (match) rows.push(match);
      else console.warn(`Nessuna riga DB per ${target.name} (${target.city}) — importa prima le strutture`);
    }
  } else {
    console.error("Servono --file o --slug");
    process.exit(1);
  }

  for (const [i, row] of rows.entries()) {
    console.log(`\n[${i + 1}/${rows.length}] Gemini EN → ${row.nome}`);
    try {
      await generateForRow(sb, row, opts);
    } catch (err) {
      console.error(`  ERRORE: ${err.message}`);
    }
    if (i < rows.length - 1) await sleep(DELAY_MS);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});