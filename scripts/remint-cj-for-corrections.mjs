/**
 * Applica correzioni URL Booking + riminta CJ per slug elencati.
 *
 *   node scripts/remint-cj-for-corrections.mjs --file data/booking-first/week-booking-url-corrections.json
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import {
  loadMintedMap,
  upsertBookingUrlEntries,
  writeMintedMap,
} from "./lib/patch-booking-affiliate-maps.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const SID = "bookinghotelsdrop";
const GAP_MS = 2600;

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

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function token() {
  return (
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim() ||
    ""
  );
}

async function linkSearchOnce() {
  const access = token();
  const websiteId = process.env.CJ_WEBSITE_PID?.trim() || "101940249";
  const advertiser = process.env.CJ_BOOKING_PARTNER_IDS?.trim() || "4347401";
  if (!access) throw new Error("Manca CJ token");

  const q = new URLSearchParams({
    "website-id": websiteId,
    "advertiser-ids": advertiser,
    "link-id": "15734767",
    "records-per-page": "1",
  });

  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`${LINK_SEARCH}?${q}`, {
      headers: { Authorization: `Bearer ${access}` },
    });
    const xml = await res.text();
    if (res.status === 429) {
      await sleep(4000 * attempt);
      continue;
    }
    if (!res.ok) throw new Error(`CJ ${res.status}: ${xml.slice(0, 200)}`);
    const click = xml.match(/<clickUrl>([^<]+)<\/clickUrl>/)?.[1];
    const allow = xml.match(/<allow-deep-linking>([^<]+)<\/allow-deep-linking>/)?.[1];
    if (allow !== "true" || !click?.startsWith("https://")) throw new Error("CJ senza clickUrl");
    return click;
  }
  throw new Error("CJ rate limit");
}

function deepLink(clickUrl, bookingUrl) {
  const clean = canonicalBookingHotelUrl(bookingUrl)?.split("?")[0].split("#")[0];
  const u = new URL(clickUrl);
  u.searchParams.set("url", clean);
  u.searchParams.set("sid", SID);
  return u.toString();
}

async function main() {
  const j = JSON.parse(readFileSync(resolve(process.cwd(), dataFile), "utf8"));
  const rows = (j.corrections ?? j).filter((r) => r.slug && r.booking_com_url);
  if (!rows.length) {
    console.log("Nessuna correzione");
    return;
  }

  upsertBookingUrlEntries(
    rows.map((r) => ({ slug: r.slug, booking_com_url: r.booking_com_url })),
  );
  console.log(`Aggiornata mappa Booking (${rows.length} slug)`);

  const { map: minted } = loadMintedMap();
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const clickUrl = await linkSearchOnce();
    minted.set(r.slug, deepLink(clickUrl, r.booking_com_url));
    console.log(`${i + 1}/${rows.length} rimint ${r.slug}`);
    if (i < rows.length - 1) await sleep(GAP_MS);
  }
  writeMintedMap(minted);
  console.log("Mint CJ aggiornato");
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});