/**
 * Sincronizza clickUrl Booking evergreen da CJ Link Search API → stampa env per Vercel.
 *
 *   CJ_PERSONAL_ACCESS_TOKEN=... CJ_WEBSITE_PID=101940249 node scripts/sync-cj-booking-click-base.mjs
 */

import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";

function parseClickUrl(xml) {
  const m = xml.match(/<clickUrl>([^<]+)<\/clickUrl>/i);
  if (!m) return null;
  return m[1].trim().replace(/&amp;/g, "&").replace(/\?$/, "");
}

async function main() {
  const token = process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim();
  const websiteId =
    process.env.CJ_WEBSITE_PID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_WEBSITE_PID?.trim() ||
    "101940249";
  const linkId =
    process.env.CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    process.env.NEXT_PUBLIC_CJ_BOOKING_EVERGREEN_LINK_ID?.trim() ||
    "15734767";

  if (!token) {
    console.error("Manca CJ_PERSONAL_ACCESS_TOKEN (developers.cj.com → Personal Access Tokens)");
    process.exit(1);
  }

  const q = new URLSearchParams({
    "website-id": websiteId,
    "link-id": linkId,
    "advertiser-ids": "4347401",
    "records-per-page": "1",
  });

  const res = await fetch(`${LINK_SEARCH}?${q}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const text = await res.text();
  if (!res.ok) {
    console.error("Link Search fallita", res.status, text.slice(0, 400));
    process.exit(1);
  }

  const clickUrl = parseClickUrl(text);
  if (!clickUrl) {
    console.error("Nessun clickUrl nel XML");
    process.exit(1);
  }

  console.log("CJ Link Search OK");
  console.log("clickUrl:", clickUrl);
  console.log("");
  console.log("Imposta su Vercel / Cursor Secrets:");
  console.log(`CJ_BOOKING_CLICK_URL=${clickUrl}`);
  console.log(`NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE=${clickUrl}`);
}

main();