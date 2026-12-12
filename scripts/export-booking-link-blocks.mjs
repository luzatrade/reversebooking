/**
 * Esporta catalogo HotelsDrop (indexable) in blocchi da 30 per Gemini → URL Booking.com.
 *
 * Usage:
 *   node scripts/export-booking-link-blocks.mjs
 *   node scripts/export-booking-link-blocks.mjs --block-size 30
 *   node scripts/export-booking-link-blocks.mjs --block 001 --stdout
 */

import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const OUT_DIR = resolve(__dirname, "../data/booking-affiliate-links/blocks");
const PROMPT_DIR = resolve(__dirname, "../data/booking-affiliate-links");
const SITE = "https://www.hotelsdrop.com";
const DEFAULT_BLOCK_SIZE = 30;

function parseArgs() {
  const sizeArg = process.argv.find((a) => a.startsWith("--block-size="));
  const blockArg = process.argv.find((a) => a.startsWith("--block="));
  const blockIdx = process.argv.indexOf("--block");
  const blockFromSpace =
    blockIdx !== -1 && process.argv[blockIdx + 1] && !process.argv[blockIdx + 1].startsWith("--")
      ? process.argv[blockIdx + 1]
      : null;
  const blockRaw = blockArg ? blockArg.split("=")[1] : blockFromSpace;
  return {
    blockSize: sizeArg ? Number.parseInt(sizeArg.split("=")[1], 10) : DEFAULT_BLOCK_SIZE,
    onlyBlock: blockRaw ? Number.parseInt(blockRaw, 10) : null,
    stdout: process.argv.includes("--stdout"),
  };
}

const { createClient } = await import("@supabase/supabase-js");

async function fetchAllPaginated(sb, table, select, filterFn) {
  const rows = [];
  let from = 0;
  while (true) {
    const { data, error } = await sb
      .from(table)
      .select(select)
      .range(from, from + 999);
    if (error) throw error;
    if (!data?.length) break;
    for (const row of data) {
      if (filterFn(row)) rows.push(row);
    }
    if (data.length < 1000) break;
    from += 1000;
  }
  return rows;
}

function guessBookingUrl(slug) {
  if (!slug) return null;
  return `https://www.booking.com/hotel/it/${slug}.it.html`;
}

function mapOnboarding(row) {
  return {
    id: row.id,
    source: "onboarding",
    slug: row.slug,
    name: row.nome,
    city_name: row.city_name,
    address: row.indirizzo,
    website: row.website ?? null,
    google_maps_url: row.google_maps_url ?? null,
    phone: row.phone ?? null,
    hotelsdrop_url_it: `${SITE}/it/hotel/${row.slug}`,
    hotelsdrop_url_en: `${SITE}/en/hotel/${row.slug}`,
    booking_url_guess: guessBookingUrl(row.slug),
    booking_com_url: null,
  };
}

function mapHotel(row) {
  return {
    id: row.id,
    source: "hotel",
    slug: row.slug,
    name: row.property_name,
    city_name: row.city_name,
    address: row.full_address,
    website: row.website ?? null,
    google_maps_url: row.google_maps_url ?? null,
    phone: row.public_phone ?? null,
    hotelsdrop_url_it: `${SITE}/it/hotel/${row.slug}`,
    hotelsdrop_url_en: `${SITE}/en/hotel/${row.slug}`,
    booking_url_guess: guessBookingUrl(row.slug),
    booking_com_url: null,
  };
}

function padBlock(n) {
  return String(n).padStart(3, "0");
}

function buildGeminiPrompt(blockNum, totalBlocks, structures) {
  const header = readFileSync(resolve(PROMPT_DIR, "gemini-booking-links-system.md"), "utf8");
  const lines = [
    header.trim(),
    "",
    `## Batch ${padBlock(blockNum)} / ${padBlock(totalBlocks)} (${structures.length} strutture)`,
    "",
    "Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).",
    "Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.",
    "",
  ];

  for (const [i, s] of structures.entries()) {
    lines.push(
      `### ${i + 1}. ${s.name}`,
      `- **id:** \`${s.id}\``,
      `- **source:** ${s.source}`,
      `- **slug:** \`${s.slug}\``,
      `- **città:** ${s.city_name}`,
      `- **indirizzo:** ${s.address ?? "—"}`,
      `- **HotelsDrop:** ${s.hotelsdrop_url_it}`,
      `- **sito:** ${s.website ?? "—"}`,
      `- **Google Maps:** ${s.google_maps_url ?? "—"}`,
      `- **ipotesi URL Booking (solo riferimento):** ${s.booking_url_guess ?? "—"}`,
      "",
    );
  }

  lines.push(
    "---",
    "",
    "Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:",
    "",
    "```json",
    '[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]',
    "```",
    "",
  );

  return lines.join("\n");
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const { blockSize, onlyBlock, stdout } = parseArgs();
  const sb = createClient(url, key, { auth: { persistSession: false } });

  const onboarding = await fetchAllPaginated(
    sb,
    "onboarding_hotels",
    "id, slug, seo_indexable, nome, city_name, indirizzo, phone, website, google_maps_url",
    (r) => Boolean(r.seo_indexable && r.slug?.trim() && r.nome?.trim()),
  );

  const hotels = await fetchAllPaginated(
    sb,
    "hotel_accounts",
    "id, slug, seo_indexable, property_name, city_name, full_address, public_phone, google_maps_url, provider_kind, account_status, subscription_active",
    (r) =>
      Boolean(
        r.seo_indexable &&
          r.slug?.trim() &&
          r.property_name?.trim() &&
          r.provider_kind !== "agency" &&
          r.account_status === "active" &&
          r.subscription_active,
      ),
  );

  const bySlug = new Map();
  for (const row of onboarding.map(mapOnboarding)) {
    bySlug.set(row.slug, row);
  }
  for (const row of hotels.map(mapHotel)) {
    bySlug.set(row.slug, row);
  }

  const structures = [...bySlug.values()].sort((a, b) => {
    const c = a.city_name.localeCompare(b.city_name, "it");
    return c !== 0 ? c : a.name.localeCompare(b.name, "it");
  });

  const totalBlocks = Math.ceil(structures.length / blockSize) || 1;

  if (onlyBlock != null && (onlyBlock < 1 || onlyBlock > totalBlocks)) {
    console.error(`Blocco ${onlyBlock} non valido (1–${totalBlocks})`);
    process.exit(1);
  }

  const startBlock = onlyBlock ?? 1;
  const endBlock = onlyBlock ?? totalBlocks;

  if (stdout) {
    if (!onlyBlock) {
      console.error("Usa --stdout con --block N");
      process.exit(1);
    }
    const start = (startBlock - 1) * blockSize;
    const chunk = structures.slice(start, start + blockSize);
    process.stdout.write(buildGeminiPrompt(startBlock, totalBlocks, chunk));
    return;
  }

  mkdirSync(OUT_DIR, { recursive: true });

  const manifest = {
    exportedAt: new Date().toISOString(),
    site: SITE,
    blockSize,
    totalStructures: structures.length,
    totalBlocks,
    blocks: [],
  };

  for (let blockNum = startBlock; blockNum <= endBlock; blockNum++) {
    const start = (blockNum - 1) * blockSize;
    const chunk = structures.slice(start, start + blockSize);
    const blockId = padBlock(blockNum);

    const json = {
      block: blockNum,
      blockId,
      totalBlocks,
      count: chunk.length,
      structures: chunk,
    };

    writeFileSync(resolve(OUT_DIR, `block-${blockId}.json`), JSON.stringify(json, null, 2) + "\n");
    writeFileSync(
      resolve(OUT_DIR, `block-${blockId}-prompt.md`),
      buildGeminiPrompt(blockNum, totalBlocks, chunk),
    );

    manifest.blocks.push({
      block: blockNum,
      blockId,
      count: chunk.length,
      file: `blocks/block-${blockId}.json`,
      prompt: `blocks/block-${blockId}-prompt.md`,
    });
  }

  writeFileSync(resolve(PROMPT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

  console.log(
    `Export: ${structures.length} strutture → ${endBlock - startBlock + 1} blocchi (size ${blockSize}) in data/booking-affiliate-links/`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});