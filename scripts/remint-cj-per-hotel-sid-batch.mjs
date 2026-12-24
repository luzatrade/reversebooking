/**
 * Re-mint CJ deep links (Link Search API) con sid= per slug (batch catalogo).
 * Solo slug con URL property in mappa Booking; salta sid già dedicati (≠ bookinghotelsdrop).
 *
 *   node scripts/remint-cj-per-hotel-sid-batch.mjs --limit 100 --offset 0
 *   node scripts/remint-cj-per-hotel-sid-batch.mjs --limit 100 --offset 0 --dry-run
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import {
  classifyBookingUrlIssue,
  probeBookingUrl,
  REMINT_SKIP_ISSUES,
} from "./lib/booking-property-url-audit.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const ROOT = resolve(__dirname, "..");
const OUT_TS = resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts");
const LINK_SEARCH = "https://link-search.api.cj.com/v2/link-search";
const LEGACY_SID = "bookinghotelsdrop";
const GAP_MS = 2600;

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const limit = Math.max(1, Number.parseInt(argValue("--limit") || "100", 10));
const offset = Math.max(0, Number.parseInt(argValue("--offset") || "0", 10));
const dryRun = process.argv.includes("--dry-run");
const preflight = process.argv.includes("--preflight");
const auditFileArg = argValue("--audit-file");
const PREFLIGHT_GAP_MS = 400;
const batchLabel =
  argValue("--batch") || `batch-${String(Math.floor(offset / limit) + 1).padStart(3, "0")}`;
const LOG_DIR = resolve(ROOT, "data/cj-remint-sid");
const LOG_PATH = resolve(LOG_DIR, `${batchLabel}.json`);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function sanitizeCjSid(slug) {
  const s = String(slug ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return s.slice(0, 64) || LEGACY_SID;
}

function token() {
  return (
    process.env.CJ_PERSONAL_ACCESS_TOKEN?.trim() ||
    process.env.CJ_ACCESS_TOKEN?.trim() ||
    ""
  );
}

function loadSlugBookingUrls() {
  const paths = [
    resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"),
    resolve(ROOT, "lib/affiliate/italian-luxury-booking.ts"),
    resolve(ROOT, "lib/affiliate/iconic-luxury-booking.ts"),
  ];
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:\/\/www\.booking\.com\/hotel\/[^"]+)"/g;
  for (const p of paths) {
    const src = readFileSync(p, "utf8");
    let m;
    while ((m = re.exec(src))) {
      const clean = canonicalBookingHotelUrl(m[2])?.split("?")[0].split("#")[0];
      if (clean) map.set(m[1], clean);
    }
  }
  map.set(
    "garibaldi-rooms-reggio-calabria",
    "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html",
  );
  return map;
}

function loadMinted() {
  const src = readFileSync(OUT_TS, "utf8");
  const map = new Map();
  const re = /"([^"]+)":\s*\n\s*"(https:[^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return map;
}

function sidFromMintedHref(href) {
  try {
    return new URL(href).searchParams.get("sid") || "";
  } catch {
    return "";
  }
}

function needsRemint(slug, minted) {
  const href = minted.get(slug);
  if (!href) return true;
  const sid = sidFromMintedHref(href);
  return !sid || sid === LEGACY_SID;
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

function collectCandidates(bookingBySlug, minted) {
  return [...bookingBySlug.keys()]
    .filter((slug) => needsRemint(slug, minted))
    .sort((a, b) => a.localeCompare(b));
}

function loadAuditSkipSlugs(relPath) {
  const full = resolve(ROOT, relPath);
  const j = JSON.parse(readFileSync(full, "utf8"));
  const skip = new Set();
  for (const row of j.rows ?? []) {
    if (REMINT_SKIP_ISSUES.has(row.issue)) skip.add(row.slug);
  }
  return skip;
}

async function main() {
  const bookingBySlug = loadSlugBookingUrls();
  const minted = loadMinted();
  const candidates = collectCandidates(bookingBySlug, minted);
  const slice = candidates.slice(offset, offset + limit);
  const auditSkip = auditFileArg ? loadAuditSkipSlugs(auditFileArg) : null;

  console.log(
    `Property URL in mappa: ${bookingBySlug.size} | da re-mint (sid assente o ${LEGACY_SID}): ${candidates.length} | batch ${batchLabel}: offset=${offset} limit=${limit} → ${slice.length} slug${preflight ? " | preflight probe ON" : ""}${auditSkip ? ` | audit skip ${auditSkip.size}` : ""}`,
  );

  if (!slice.length) {
    console.log("Niente da fare.");
    return;
  }

  if (dryRun) {
    slice.forEach((s, i) => console.log(`${i + 1}. ${s} sid=${sanitizeCjSid(s)}`));
    return;
  }

  mkdirSync(LOG_DIR, { recursive: true });
  const log = {
    batch: batchLabel,
    offset,
    limit,
    preflight,
    audit_file: auditFileArg ?? null,
    started_at: new Date().toISOString(),
    slugs: [],
    skipped: [],
  };

  let mintedCount = 0;
  for (let i = 0; i < slice.length; i++) {
    const slug = slice[i];
    const bookingUrl = bookingBySlug.get(slug);
    if (auditSkip?.has(slug)) {
      log.skipped.push({ slug, reason: "audit_file", issue: "blocked" });
      console.log(`skip ${slug} (audit-file)`);
      continue;
    }
    if (preflight && bookingUrl) {
      const probe = await probeBookingUrl(bookingUrl);
      const issue = classifyBookingUrlIssue({ slug, url: bookingUrl, probe });
      if (REMINT_SKIP_ISSUES.has(issue)) {
        log.skipped.push({ slug, reason: "preflight", issue, probe });
        console.log(`skip ${slug} (preflight ${issue})`);
        await sleep(PREFLIGHT_GAP_MS);
        continue;
      }
      await sleep(PREFLIGHT_GAP_MS);
    }
    const cjSid = sanitizeCjSid(slug);
    const clickUrl = await linkSearchOnce();
    const href = deepLink(clickUrl, bookingUrl, cjSid);
    minted.set(slug, href);
    mintedCount++;
    log.slugs.push({ slug, cj_sid: cjSid, host: new URL(clickUrl).host });
    console.log(`${mintedCount}/${slice.length} mint ${slug} sid=${cjSid}`);
    if (i < slice.length - 1) await sleep(GAP_MS);
  }

  writeTsFile(minted);
  log.finished_at = new Date().toISOString();
  log.remaining_after_batch = Math.max(0, candidates.length - offset - slice.length);
  writeFileSync(LOG_PATH, `${JSON.stringify(log, null, 2)}\n`);
  console.log(`Aggiornato ${OUT_TS} (${minted.size} slug) | log ${LOG_PATH}`);
  console.log(`Rimasti da re-mint: ${log.remaining_after_batch}`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});