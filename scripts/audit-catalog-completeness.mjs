/**
 * Checklist "formula completa" pre-merge: CJ mint, mappa Booking, Supabase
 * (foto, descrizione IT/EN, indirizzo, seo_indexable), opzionale HTML live.
 *
 *   node scripts/audit-catalog-completeness.mjs --file data/booking-first/apify-roma-discovery-2026-12-30.json
 *   node scripts/audit-catalog-completeness.mjs --slugs river-palace-hotel-roma,hotel-artemide-roma --live
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { canonicalBookingHotelUrl } from "./lib/booking-com-url.mjs";
import { isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SITE = "https://www.hotelsdrop.com";
const MIN_DESC = 80;

dotenv.config({ path: resolve(ROOT, ".env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const live = process.argv.includes("--live");
const outDir = argValue("--out") || "/opt/cursor/artifacts";
const dataFile = argValue("--file");
const slugArg = argValue("--slugs");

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

function bookingDedupeKeys(canonical) {
  const keys = new Set();
  if (!canonical) return keys;
  keys.add(canonical);
  try {
    const path = new URL(canonical).pathname.toLowerCase();
    const m = path.match(/^(\/hotel\/[a-z]{2}\/)(.+)\.html$/);
    if (!m) return keys;
    const base = m[1];
    const slug = m[2];
    if (slug.endsWith(".it")) keys.add(`https://www.booking.com${base}${slug.slice(0, -3)}.html`);
    else keys.add(`https://www.booking.com${base}${slug}.it.html`);
  } catch {
    /* ignore */
  }
  return keys;
}

function urlsMatch(a, b) {
  if (!a || !b) return false;
  const ca = canonicalBookingHotelUrl(a);
  const cb = canonicalBookingHotelUrl(b);
  if (ca === cb) return true;
  for (const k of bookingDedupeKeys(ca)) if (k === cb) return true;
  for (const k of bookingDedupeKeys(cb)) if (k === ca) return true;
  return false;
}

function loadTargets() {
  if (slugArg) {
    return slugArg.split(",").map((s) => ({ slug: s.trim(), name: s, booking_com_url: null }));
  }
  if (!dataFile) {
    console.error("Serve --file discovery.json o --slugs a,b,c");
    process.exit(1);
  }
  const j = JSON.parse(readFileSync(resolve(ROOT, dataFile), "utf8"));
  const rows = (j.already_catalog ?? []).map((h) => ({
    slug: h.catalog_slug,
    name: h.name,
    booking_com_url: h.booking_com_url,
  }));
  return { rows, meta: { new_candidates: (j.hotels ?? []).length, label: j.label } };
}

async function fetchLive(slug, mintHref) {
  const pageUrl = `${SITE}/it/hotel/${slug}`;
  const res = await fetch(pageUrl, { redirect: "follow", signal: AbortSignal.timeout(25000) });
  const html = await res.text();
  let hostOk = false;
  if (mintHref) {
    try {
      const host = new URL(mintHref).host;
      hostOk = html.includes(host) && html.includes("click-101940249");
    } catch {
      /* ignore */
    }
  }
  const viaggia = /viaggia sereno/i.test(html) && /booking\.com/i.test(html);
  return { http: res.status, pageUrl, cj_host_on_page: hostOk, booking_cta_copy: viaggia };
}

async function main() {
  const loaded = loadTargets();
  const rows = Array.isArray(loaded) ? loaded : loaded.rows;
  const meta = Array.isArray(loaded) ? {} : loaded.meta ?? {};

  const bookingMap = loadMap("lib/affiliate/booking-hotel-url-by-slug.ts", "BOOKING_HOTEL_URL_BY_SLUG");
  const minted = loadMap("lib/affiliate/cj-minted-deep-link-by-slug.ts", "CJ_MINTED_DEEP_LINK_BY_SLUG");

  const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!sbUrl || !sbKey) {
    console.error("Mancano secret Supabase");
    process.exit(1);
  }
  const sb = createClient(sbUrl, sbKey, { auth: { persistSession: false } });

  const report = {
    checked_at: new Date().toISOString(),
    live,
    discovery_meta: meta,
    total: rows.length,
    ok: 0,
    failed: 0,
    hotels: [],
    note_new_candidates:
      meta.new_candidates != null
        ? `${meta.new_candidates} hotel nel discovery non sono in catalogo: CJ/foto/descrizioni si applicano solo dopo booking-first:batch.`
        : null,
  };

  for (const t of rows) {
    const slug = t.slug;
    const row = { slug, name: t.name, checks: [], ok: true };

    const mappedBooking = bookingMap.get(slug);
    if (!mappedBooking) {
      row.checks.push({ id: "booking_map", ok: false, detail: "slug assente in BOOKING_HOTEL_URL_BY_SLUG" });
    } else {
      const apifyUrl = t.booking_com_url;
      const urlOk = !apifyUrl || urlsMatch(mappedBooking, apifyUrl);
      row.checks.push({
        id: "booking_map",
        ok: urlOk,
        detail: urlOk ? "ok" : { mapped: mappedBooking, apify: apifyUrl },
      });
    }

    const mint = minted.get(slug);
    if (!mint) {
      row.checks.push({ id: "cj_mint", ok: false, detail: "missing mint" });
    } else {
      const bookingCanon = canonicalBookingHotelUrl(mappedBooking ?? t.booking_com_url);
      let urlOk = false;
      let sidOk = false;
      try {
        const u = new URL(mint);
        const urlParam = decodeURIComponent(u.searchParams.get("url") || "").split("?")[0];
        const sid = u.searchParams.get("sid");
        urlOk = bookingCanon ? urlsMatch(urlParam, bookingCanon) : mint.includes("booking.com/hotel");
        sidOk = sid === slug;
      } catch (e) {
        row.checks.push({ id: "cj_mint", ok: false, detail: String(e.message || e) });
      }
      if (!row.checks.some((c) => c.id === "cj_mint")) {
        row.checks.push({
          id: "cj_mint",
          ok: urlOk && sidOk && /click-\d+-15734767/.test(mint),
          detail: { url_param_ok: urlOk, sid_ok: sidOk },
        });
      }
    }

    const { data: db, error } = await sb
      .from("onboarding_hotels")
      .select(
        "slug,nome,city_name,indirizzo,main_photo_url,description,description_en,seo_indexable,status",
      )
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    if (!db) {
      row.checks.push({ id: "supabase", ok: false, detail: "slug non trovato in onboarding_hotels" });
    } else {
      const it = (db.description ?? "").trim();
      const en = (db.description_en ?? "").trim();
      const descOk = it.length >= MIN_DESC || en.length >= MIN_DESC;
      const photoOk = Boolean(db.main_photo_url?.trim());
      const addrOk = Boolean(db.indirizzo?.trim());
      const indexableOk = db.seo_indexable === true;
      const ruleIndexable = isOnboardingSeoIndexable(db);
      row.checks.push({ id: "photo", ok: photoOk, detail: photoOk ? "ok" : "main_photo_url mancante" });
      row.checks.push({
        id: "descriptions",
        ok: descOk,
        detail: { it_len: it.length, en_len: en.length, min: MIN_DESC },
      });
      row.checks.push({ id: "address", ok: addrOk, detail: addrOk ? "ok" : "indirizzo mancante" });
      row.checks.push({
        id: "seo_indexable",
        ok: indexableOk && ruleIndexable,
        detail: { db: db.seo_indexable, rule: ruleIndexable },
      });
      row.nome_db = db.nome;
    }

    if (live && slug) {
      const liveResult = await fetchLive(slug, minted.get(slug));
      row.checks.push({
        id: "live_cta",
        ok: liveResult.http === 200 && liveResult.cj_host_on_page && liveResult.booking_cta_copy,
        detail: liveResult,
      });
    }

    row.ok = row.checks.every((c) => c.ok);
    if (row.ok) report.ok += 1;
    else report.failed += 1;
    report.hotels.push(row);
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = resolve(outDir, "apify-roma-catalog-completeness-audit.json");
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log("Report:", outPath);
  console.log(`OK ${report.ok}/${report.total}, falliti ${report.failed}`);
  if (report.failed) {
    for (const h of report.hotels.filter((x) => !x.ok)) {
      console.error(slugLine(h));
    }
    process.exit(1);
  }
}

function slugLine(h) {
  const bad = h.checks.filter((c) => !c.ok).map((c) => c.id);
  return `${h.slug}: ${bad.join(", ")}`;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});