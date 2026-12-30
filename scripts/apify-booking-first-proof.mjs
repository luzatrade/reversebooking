/**
 * Prova completa Booking-First + Apify (catalogo esistente):
 * - valida stelle Apify, mappa Booking, mint CJ (url= + sid)
 * - opzionale: verifica HTML produzione (CTA CJ in scheda)
 *
 *   node scripts/apify-booking-first-proof.mjs --file data/booking-first/apify-roma-4star-proof-2026-12-30.json
 *   node scripts/apify-booking-first-proof.mjs --file ... --live
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SITE = "https://www.hotelsdrop.com";

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
const live = process.argv.includes("--live");
if (!dataFile) {
  console.error("Uso: node scripts/apify-booking-first-proof.mjs --file data/booking-first/....json [--live]");
  process.exit(1);
}

function loadMap(tsPath, exportName) {
  const src = readFileSync(resolve(ROOT, tsPath), "utf8");
  const anchor = `export const ${exportName}`;
  const start = src.indexOf(anchor);
  const close = src.indexOf("\n};", start);
  const slice = close === -1 ? src.slice(start) : src.slice(start, close + 3);
  const map = new Map();
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(slice))) map.set(m[1], m[2]);
  return map;
}

const bookingMap = loadMap("lib/affiliate/booking-hotel-url-by-slug.ts", "BOOKING_HOTEL_URL_BY_SLUG");
const minted = loadMap("lib/affiliate/cj-minted-deep-link-by-slug.ts", "CJ_MINTED_DEEP_LINK_BY_SLUG");

const dataset = JSON.parse(readFileSync(resolve(ROOT, dataFile), "utf8"));
const report = {
  file: dataFile,
  label: dataset.label,
  checked_at: new Date().toISOString(),
  hotels: [],
  ok: true,
};

for (const h of dataset.hotels ?? []) {
  const slug = h.slug;
  const booking = canonicalBookingHotelUrl(h.booking_com_url);
  const row = {
    slug,
    name: h.name,
    stars_apify: h.stars_apify,
    booking_com_url: booking,
    checks: [],
  };

  if (h.stars_apify !== 4) {
    row.checks.push({ id: "stars", ok: false, detail: `expected 4, got ${h.stars_apify}` });
  } else {
    row.checks.push({ id: "stars", ok: true });
  }

  const mapped = bookingMap.get(slug);
  if (mapped !== booking) {
    row.checks.push({ id: "booking_map", ok: false, detail: mapped ?? "missing" });
  } else {
    row.checks.push({ id: "booking_map", ok: true });
  }

  const mint = minted.get(slug);
  if (!mint) {
    row.checks.push({ id: "cj_mint", ok: false, detail: "missing in cj-minted-deep-link-by-slug.ts" });
  } else {
    try {
      const u = new URL(mint);
      const urlParam = decodeURIComponent(u.searchParams.get("url") || "");
      const sid = u.searchParams.get("sid");
      const urlOk = urlParam.split("?")[0] === booking;
      const sidOk = sid === (h.cj_sid || slug);
      row.checks.push({
        id: "cj_mint",
        ok: urlOk && sidOk,
        detail: { sid, url_param: urlParam, expected_sid: h.cj_sid || slug },
      });
      row.cj_deep_link_preview = mint.slice(0, 120) + "…";
    } catch (e) {
      row.checks.push({ id: "cj_mint", ok: false, detail: String(e.message || e) });
    }
  }

  if (live && slug) {
    const pageUrl = `${SITE}/it/hotel/${slug}`;
    try {
      const res = await fetch(pageUrl, { redirect: "follow", signal: AbortSignal.timeout(25000) });
      const html = await res.text();
      const mintHref = minted.get(slug);
      const host = mintHref ? new URL(mintHref).host : null;
      const onPage = host ? html.includes(host) && html.includes("click-101940249") : false;
      row.checks.push({
        id: "live_page",
        ok: res.status === 200 && onPage,
        detail: { http: res.status, pageUrl, cj_host_on_page: onPage },
      });
    } catch (e) {
      row.checks.push({ id: "live_page", ok: false, detail: String(e.message || e) });
    }
  }

  row.ok = row.checks.every((c) => c.ok);
  if (!row.ok) report.ok = false;
  report.hotels.push(row);
}

const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });
const outPath = resolve(outDir, "apify-roma-4star-proof-report.json");
writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log("Report:", outPath);
console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);