/**
 * Mint deep link CJ (1× Link Search API per slug) per hotel importati in un dataset.
 * **Accoda** a lib/affiliate/cj-minted-deep-link-by-slug.ts (non sovrascrive slug già mintati).
 *
 *   node scripts/mint-cj-deep-links-from-dataset.mjs --file data/booking-first/manual-user-list-5.json
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const ROOT = resolve(__dirname, "..");
const OUT_TS = resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts");
const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const DEFAULT_SID = "bookinghotelsdrop";

function sanitizeCjSid(raw) {
  const s = String(raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return s.slice(0, 64) || DEFAULT_SID;
}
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
  console.error("Serve --file data/booking-first/....json");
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

function loadMinted() {
  const src = readFileSync(OUT_TS, "utf8");
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return map;
}

function writeTsFile(mintedMap) {
  const lines = [...mintedMap.entries()].map(
    ([slug, href]) => `  ${JSON.stringify(slug)}:\n    ${JSON.stringify(href)},`,
  );
  const ts = `/**
 * Deep link CJ mintati uno per slug.
 * Ogni voce è il clickUrl restituito da CJ Link Search API
 * (advertiser Booking.com Italy, link 15734767, allow-deep-linking)
 * con url= della property e sid= per hotel (campo cj_sid nel dataset, default slug).
 * Il CTA legge questa mappa e usa l'href così com'è.
 */
export const CJ_MINTED_DEEP_LINK_BY_SLUG: Readonly<Record<string, string>> = {
${lines.join("\n")}
};
`;
  writeFileSync(OUT_TS, ts);
}

async function linkSearchOnce() {
  const access = token();
  const websiteId = process.env.CJ_WEBSITE_PID?.trim() || "101940249";
  const advertiser = process.env.CJ_BOOKING_PARTNER_IDS?.trim() || "4347401";
  if (!access) throw new Error("Manca CJ_PERSONAL_ACCESS_TOKEN");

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
    if (allow !== "true" || !click?.startsWith("https://")) {
      throw new Error("CJ senza clickUrl deep-linkable");
    }
    return click;
  }
  throw new Error("CJ rate limit");
}

function deepLink(clickUrl, bookingUrl, cjSid) {
  const clean = canonicalBookingHotelUrl(bookingUrl)?.split("?")[0].split("#")[0];
  const u = new URL(clickUrl);
  u.searchParams.set("url", clean);
  u.searchParams.set("sid", sanitizeCjSid(cjSid));
  return u.toString();
}

function collectFromDataset(path) {
  const j = JSON.parse(readFileSync(resolve(ROOT, path), "utf8"));
  const rows = [];
  for (const h of j.hotels ?? []) {
    if (!h.imported || !h.slug || h.skipped) continue;
    const booking = canonicalBookingHotelUrl(h.booking_com_url)?.split("?")[0].split("#")[0];
    if (!booking) continue;
    rows.push({
      slug: h.slug,
      name: h.name,
      city: h.city,
      booking_com_url: booking,
      cj_sid: h.cj_sid?.trim() || h.slug,
    });
  }
  return rows;
}

async function main() {
  const minted = loadMinted();
  const fromFile = collectFromDataset(dataFile);
  const todo = fromFile.filter((h) => !minted.has(h.slug));

  console.log(
    `Dataset importati: ${fromFile.length} | già in minted: ${fromFile.length - todo.length} | da mintare: ${todo.length}`,
  );
  if (!todo.length) return;

  for (let i = 0; i < todo.length; i++) {
    const h = todo[i];
    const clickUrl = await linkSearchOnce();
    const cj_deep_link = deepLink(clickUrl, h.booking_com_url, h.cj_sid);
    minted.set(h.slug, cj_deep_link);
    const sid = sanitizeCjSid(h.cj_sid);
    console.log(`${i + 1}/${todo.length} ${h.slug} sid=${sid} → ${new URL(clickUrl).host}`);
    if (i < todo.length - 1) await sleep(GAP_MS);
  }

  writeTsFile(minted);
  console.log(`Aggiornato ${OUT_TS} (${minted.size} slug totali)`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});