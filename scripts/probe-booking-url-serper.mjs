/**
 * Trova URL Booking.com (canonica) via Serper per blocchi export.
 *
 *   SERPER_API_KEY=... node scripts/probe-booking-url-serper.mjs --block 001
 *   node scripts/probe-booking-url-serper.mjs --from 002 --to 011
 *   node scripts/probe-booking-url-serper.mjs --block 001 --dry-run
 *   node scripts/probe-booking-url-serper.mjs --name "Garibaldi Rooms" --city "Reggio Calabria"
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { serperSearch } from "./lib/serper-search.mjs";
import {
  buildBookingSerperQuery,
  canonicalBookingHotelUrl,
  pickBookingHotelUrlFromOrganic,
} from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const BLOCKS_DIR = resolve(__dirname, "../data/booking-affiliate-links/blocks");
const RESPONSES_DIR = resolve(__dirname, "../data/booking-affiliate-links/responses");

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return process.argv[idx + 1];
  }
  return null;
}

function parseArgs() {
  const blockRaw = argValue("--block");
  const fromRaw = argValue("--from");
  const toRaw = argValue("--to");
  return {
    blockId: blockRaw ? String(blockRaw).padStart(3, "0") : null,
    fromBlock: fromRaw ? Number.parseInt(fromRaw, 10) : null,
    toBlock: toRaw ? Number.parseInt(toRaw, 10) : null,
    dryRun: process.argv.includes("--dry-run"),
    force: process.argv.includes("--force"),
    delayMs: Number.parseInt(argValue("--delay-ms") ?? "350", 10),
    limit: Number.parseInt(argValue("--limit") ?? "0", 10),
    name: argValue("--name"),
    city: argValue("--city"),
    outSuffix: argValue("--out-suffix") ?? "serper",
  };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadBlock(blockId) {
  const path = resolve(BLOCKS_DIR, `block-${blockId}.json`);
  return JSON.parse(readFileSync(path, "utf8"));
}

async function probeOne(structure) {
  const query = buildBookingSerperQuery(structure);
  const data = await serperSearch(query, { num: 10 });
  const picked = pickBookingHotelUrlFromOrganic(data.organic, structure, {
    preferCountry: "it",
  });
  const guess = canonicalBookingHotelUrl(structure.booking_url_guess);
  return {
    id: structure.id,
    booking_com_url: picked,
    booking_match_note: picked
      ? `Serper: ${query}${guess && guess !== picked ? `; guess≠picked` : ""}`
      : `Serper: nessun /hotel/ in top; query=${query}`,
    serper_query: query,
    serper_top_links: (data.organic ?? [])
      .map((o) => canonicalBookingHotelUrl(o?.link))
      .filter(Boolean)
      .slice(0, 8),
  };
}

function responsePath(blockId, outSuffix) {
  return resolve(RESPONSES_DIR, `block-${blockId}-${outSuffix}.json`);
}

function blockIdsFromArgs(args) {
  if (args.blockId) return [args.blockId];
  if (args.fromBlock != null) {
    const to = args.toBlock ?? args.fromBlock;
    if (!Number.isFinite(args.fromBlock) || !Number.isFinite(to) || to < args.fromBlock) {
      throw new Error("--from / --to non validi");
    }
    const ids = [];
    for (let n = args.fromBlock; n <= to; n++) ids.push(String(n).padStart(3, "0"));
    return ids;
  }
  return [];
}

async function probeBlock(blockId, args) {
  const outPath = responsePath(blockId, args.outSuffix);
  if (!args.force && existsSync(outPath) && !args.dryRun) {
    console.error(`Skip block ${blockId}: esiste già ${outPath} (usa --force)`);
    return { blockId, skipped: true, found: 0, total: 0 };
  }

  const block = loadBlock(blockId);
  const structures = args.limit > 0 ? block.structures.slice(0, args.limit) : block.structures;
  const rows = [];

  for (let i = 0; i < structures.length; i++) {
    const s = structures[i];
    const query = buildBookingSerperQuery(s);
    if (args.dryRun) {
      console.log(`${blockId} ${i + 1}/${structures.length}`, s.slug, "→", query);
      continue;
    }
    process.stderr.write(`[${blockId} ${i + 1}/${structures.length}] ${s.name}\n`);
    const row = await probeOne(s);
    rows.push(row);
    if (i < structures.length - 1) await sleep(args.delayMs);
  }

  if (args.dryRun) {
    return { blockId, skipped: false, found: 0, total: structures.length, dryRun: true };
  }

  mkdirSync(RESPONSES_DIR, { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(rows, null, 2)}\n`);
  const found = rows.filter((r) => r.booking_com_url).length;
  console.log(`Scritto ${outPath} (${rows.length} righe) — trovati ${found}/${rows.length}`);
  return { blockId, skipped: false, found, total: rows.length, outPath };
}

async function main() {
  const args = parseArgs();

  if (args.name) {
    const fake = { name: args.name, city_name: args.city ?? "", booking_url_guess: null };
    const query = buildBookingSerperQuery(fake);
    if (args.dryRun) {
      console.log(query);
      return;
    }
    const row = await probeOne(fake);
    console.log(JSON.stringify(row, null, 2));
    return;
  }

  const blockIds = blockIdsFromArgs(args);
  if (!blockIds.length) {
    console.error("Usa --block 001, --from 002 --to 011, oppure --name \"Hotel\" --city \"Città\"");
    process.exit(1);
  }

  const summary = [];
  for (const blockId of blockIds) {
    summary.push(await probeBlock(blockId, args));
  }

  if (args.dryRun || blockIds.length < 2) return;
  const ran = summary.filter((s) => !s.skipped && !s.dryRun);
  const found = ran.reduce((n, s) => n + s.found, 0);
  const total = ran.reduce((n, s) => n + s.total, 0);
  console.log(
    `Range: ${ran.length} blocchi, ${found}/${total} URL Booking, skip=${summary.filter((s) => s.skipped).length}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});