/**
 * Trova URL Booking.com (canonica) via Serper per blocchi export.
 *
 *   SERPER_API_KEY=... node scripts/probe-booking-url-serper.mjs --block 001
 *   node scripts/probe-booking-url-serper.mjs --block 001 --dry-run
 *   node scripts/probe-booking-url-serper.mjs --name "Garibaldi Rooms" --city "Reggio Calabria"
 */

import { mkdirSync, readFileSync, writeFileSync } from "fs";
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

function parseArgs() {
  const blockIdx = process.argv.indexOf("--block");
  const blockFromSpace =
    blockIdx !== -1 && process.argv[blockIdx + 1] && !process.argv[blockIdx + 1].startsWith("--")
      ? process.argv[blockIdx + 1]
      : null;
  const blockArg = process.argv.find((a) => a.startsWith("--block="));
  const blockRaw = blockArg ? blockArg.split("=")[1] : blockFromSpace;
  const nameIdx = process.argv.indexOf("--name");
  const cityIdx = process.argv.indexOf("--city");
  return {
    blockId: blockRaw ? String(blockRaw).padStart(3, "0") : null,
    dryRun: process.argv.includes("--dry-run"),
    delayMs: Number.parseInt(
      process.argv.find((a) => a.startsWith("--delay-ms="))?.split("=")[1] ?? "350",
      10,
    ),
    limit: (() => {
      const eq = process.argv.find((a) => a.startsWith("--limit="))?.split("=")[1];
      const idx = process.argv.indexOf("--limit");
      const sp =
        idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")
          ? process.argv[idx + 1]
          : null;
      return Number.parseInt(eq ?? sp ?? "0", 10);
    })(),
    name:
      nameIdx !== -1 && process.argv[nameIdx + 1]
        ? process.argv[nameIdx + 1]
        : null,
    city:
      cityIdx !== -1 && process.argv[cityIdx + 1]
        ? process.argv[cityIdx + 1]
        : null,
    outSuffix: process.argv.find((a) => a.startsWith("--out-suffix="))?.split("=")[1] ?? "serper",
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

  if (!args.blockId) {
    console.error("Usa --block 001 oppure --name \"Hotel\" --city \"Città\"");
    process.exit(1);
  }

  const block = loadBlock(args.blockId);
  const structures = args.limit > 0 ? block.structures.slice(0, args.limit) : block.structures;

  const rows = [];
  for (let i = 0; i < structures.length; i++) {
    const s = structures[i];
    const query = buildBookingSerperQuery(s);
    if (args.dryRun) {
      console.log(`${i + 1}/${structures.length}`, s.slug, "→", query);
      continue;
    }
    process.stderr.write(`[${i + 1}/${structures.length}] ${s.name}\n`);
    const row = await probeOne(s);
    rows.push(row);
    if (i < structures.length - 1) await sleep(args.delayMs);
  }

  if (args.dryRun) return;

  mkdirSync(RESPONSES_DIR, { recursive: true });
  const outPath = resolve(
    RESPONSES_DIR,
    `block-${args.blockId}-${args.outSuffix}.json`,
  );
  writeFileSync(outPath, `${JSON.stringify(rows, null, 2)}\n`);
  console.log(`Scritto ${outPath} (${rows.length} righe)`);
  const found = rows.filter((r) => r.booking_com_url).length;
  console.log(`Trovati: ${found}/${rows.length}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});