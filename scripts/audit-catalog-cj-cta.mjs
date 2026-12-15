/**
 * Audit CTA «Viaggia sereno» su tutto il catalogo seo_indexable.
 * Classifica come in lib/affiliate/cj-booking.ts (senza runtime fetch CJ).
 *
 *   node scripts/audit-catalog-cj-cta.mjs
 *   node scripts/audit-catalog-cj-cta.mjs --out /opt/cursor/artifacts
 */
import { writeFileSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const OUT_DIR = resolve(argValue("--out") || resolve(ROOT, "data/booking-first"));

const DEFAULT_GENERIC =
  process.env.NEXT_PUBLIC_CJ_BOOKING_FALLBACK_URL?.trim() ||
  "https://www.kqzyfj.com/is75vpyvpxCEDEMHDFHMCEKGKDDLI";
const DEFAULT_UNMINTED =
  process.env.NEXT_PUBLIC_CJ_BOOKING_UNMINTED_FALLBACK_URL?.trim() ||
  "https://www.anrdoezrs.net/n9121zw41w3JLKLTOKMOTJLONTSORT?sid=bookinghotelsdrop";
const GARIBALDI_BASE = "garibaldi-rooms-reggio-calabria";

function loadStringMap(tsPath, exportName, maxLen = 2_000_000) {
  const src = readFileSync(tsPath, "utf8");
  const anchor = `export const ${exportName}`;
  const start = src.indexOf(anchor);
  if (start === -1) return new Map();
  const slice = src.slice(start, start + maxLen);
  const map = new Map();
  const re = /"([^"]+)":\s*(?:\n\s*)?"(https:[^"]*|[^"]*)"/g;
  let m;
  while ((m = re.exec(slice))) map.set(m[1], m[2]);
  return map;
}

function loadSlugSet(tsPath, exportName) {
  const src = readFileSync(tsPath, "utf8");
  const anchor = `export const ${exportName}`;
  const start = src.indexOf(anchor);
  const slice = src.slice(start, start + 500_000);
  const set = new Set();
  const re = /"([^"]+)"/g;
  let m;
  let first = true;
  while ((m = re.exec(slice))) {
    if (first) {
      first = false;
      continue;
    }
    if (m[1].includes("/")) continue;
    set.add(m[1]);
  }
  return set;
}

function normalizeSlug(slug) {
  const s = String(slug ?? "")
    .trim()
    .toLowerCase();
  return s || null;
}

function structureSlugBase(slug) {
  return slug.replace(/-(\d+)$/, "");
}

function isGaribaldi(slug) {
  return structureSlugBase(slug) === GARIBALDI_BASE;
}

function bookingUrlForSlug(slug, maps) {
  const { booking, iconic, italian } = maps;
  if (italian.has(slug)) return italian.get(slug);
  if (iconic.has(slug)) return iconic.get(slug);
  if (booking.has(slug)) return booking.get(slug);
  const base = structureSlugBase(slug);
  if (base !== slug) {
    if (italian.has(base)) return italian.get(base);
    if (iconic.has(base)) return iconic.get(base);
    if (booking.has(base)) return booking.get(base);
  }
  return null;
}

function mintedForSlug(slug, minted) {
  const key = normalizeSlug(slug);
  if (!key) return null;
  const direct = minted.get(key);
  if (direct) return { href: direct, via: "slug" };
  const base = structureSlugBase(key);
  if (base !== key && minted.has(base)) return { href: minted.get(base), via: "slug_base" };
  return null;
}

function requiresMintedDeepLink(slug, maps) {
  const key = normalizeSlug(slug);
  if (!key) return false;
  return Boolean(bookingUrlForSlug(key, maps)) || isGaribaldi(key);
}

function isValidMintedHref(href) {
  if (!href || typeof href !== "string") return false;
  const h = href.trim();
  if (!h.startsWith("https://")) return false;
  if (!/click-\d+-15734767/.test(h)) return false;
  return true;
}

function classifyRow(slug, maps, minted) {
  const key = normalizeSlug(slug);
  if (!key) {
    return {
      bucket: "error",
      cta_kind: "missing_slug",
      cta_href: "",
      minted_href: "",
      minted_via: "",
      booking_property_url: "",
      note: "slug assente o vuoto",
    };
  }

  const mint = mintedForSlug(key, minted);
  const bookingUrl = bookingUrlForSlug(key, maps);

  if (mint) {
    const href = mint.href;
    if (!isValidMintedHref(href)) {
      return {
        bucket: "error",
        cta_kind: "minted_invalid",
        cta_href: href,
        minted_href: href,
        minted_via: mint.via,
        booking_property_url: bookingUrl ?? "",
        note: "voce in CJ_MINTED ma href non valido (manca click CJ o https)",
      };
    }
    return {
      bucket: "minted_api",
      cta_kind: "minted_api",
      cta_href: href,
      minted_href: href,
      minted_via: mint.via,
      booking_property_url: bookingUrl ?? "",
      note: "deep link creato con CJ Link Search (file minted)",
    };
  }

  if (requiresMintedDeepLink(key, maps)) {
    return {
      bucket: "generic",
      cta_kind: "unminted_catalog_hop",
      cta_href: DEFAULT_UNMINTED,
      minted_href: "",
      minted_via: "",
      booking_property_url: bookingUrl ?? "",
      note: "URL Booking in mappa ma nessun mint API → hop CJ fisso (non pagina hotel)",
    };
  }

  return {
    bucket: "generic",
    cta_kind: "generic_cj",
    cta_href: DEFAULT_GENERIC,
    minted_href: "",
    minted_via: "",
    booking_property_url: "",
    note: "nessuna mappa property → link CJ generico Booking Italia",
  };
}

function csvEscape(value) {
  const s = String(value ?? "");
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function writeCsv(path, rows, headers) {
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => csvEscape(row[h])).join(","));
  }
  writeFileSync(path, `${lines.join("\n")}\n`, "utf8");
}

async function fetchCatalogRows(supabase) {
  const bySlug = new Map();

  async function ingest(table, mapRow) {
    let from = 0;
    while (true) {
      const { data, error } = await supabase
        .from(table)
        .select(mapRow.select)
        .eq("seo_indexable", true)
        .not("slug", "is", null)
        .order(mapRow.orderCol, { ascending: true })
        .range(from, from + 999);
      if (error) throw error;
      for (const row of data ?? []) {
        const mapped = mapRow.map(row);
        if (!mapped.slug) continue;
        bySlug.set(mapped.slug, mapped);
      }
      if (!data || data.length < 1000) break;
      from += 1000;
    }
  }

  await ingest("onboarding_hotels", {
    select: "slug, nome, city_name, indirizzo",
    orderCol: "nome",
    map: (row) => ({
      slug: normalizeSlug(row.slug),
      name: String(row.nome ?? "").trim(),
      city_name: String(row.city_name ?? "").trim(),
      source: "onboarding",
    }),
  });

  await ingest("hotel_accounts", {
    select: "slug, property_name, city_name, provider_kind",
    orderCol: "property_name",
    map: (row) => {
      if (row.provider_kind === "agency") return { slug: null };
      return {
        slug: normalizeSlug(row.slug),
        name: String(row.property_name ?? "").trim(),
        city_name: String(row.city_name ?? "").trim(),
        source: "hotel_accounts",
      };
    },
  });

  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name, "it", { sensitivity: "base" }));
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const maps = {
    booking: loadStringMap(
      resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"),
      "BOOKING_HOTEL_URL_BY_SLUG",
    ),
    iconic: loadStringMap(
      resolve(ROOT, "lib/affiliate/iconic-luxury-booking.ts"),
      "ICONIC_LUXURY_BOOKING_URL_BY_SLUG",
    ),
    italian: loadStringMap(
      resolve(ROOT, "lib/affiliate/italian-luxury-booking.ts"),
      "ITALIAN_LUXURY_BOOKING_URL_BY_SLUG",
    ),
  };
  const cleanIt = loadSlugSet(
    resolve(ROOT, "lib/affiliate/booking-hotel-url-by-slug.ts"),
    "BOOKING_CLEAN_IT_AFFILIATE_SLUGS",
  );
  maps.cleanIt = cleanIt;

  const minted = loadStringMap(
    resolve(ROOT, "lib/affiliate/cj-minted-deep-link-by-slug.ts"),
    "CJ_MINTED_DEEP_LINK_BY_SLUG",
  );

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const catalog = await fetchCatalogRows(supabase);

  const audited = catalog.map((row) => {
    const c = classifyRow(row.slug, maps, minted);
    return { ...row, ...c };
  });

  const mintedRows = audited.filter((r) => r.bucket === "minted_api");
  const genericRows = audited.filter((r) => r.bucket === "generic");
  const errorRows = audited.filter((r) => r.bucket === "error");

  const summary = {
    generated_at: new Date().toISOString(),
    catalog_distinct_slugs: catalog.length,
    minted_map_entries: minted.size,
    booking_map_entries: maps.booking.size,
    buckets: {
      minted_api: mintedRows.length,
      generic: genericRows.length,
      error: errorRows.length,
    },
    generic_breakdown: {
      unminted_catalog_hop: genericRows.filter((r) => r.cta_kind === "unminted_catalog_hop").length,
      generic_cj: genericRows.filter((r) => r.cta_kind === "generic_cj").length,
    },
  };

  const headers = [
    "slug",
    "name",
    "city_name",
    "source",
    "bucket",
    "cta_kind",
    "booking_property_url",
    "minted_href",
    "minted_via",
    "cta_href",
    "note",
  ];

  writeFileSync(resolve(OUT_DIR, "catalog-cj-audit-summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
  writeCsv(resolve(OUT_DIR, "catalog-cj-audit-minted.csv"), mintedRows, headers);
  writeCsv(resolve(OUT_DIR, "catalog-cj-audit-generic.csv"), genericRows, headers);
  writeCsv(resolve(OUT_DIR, "catalog-cj-audit-errors.csv"), errorRows, headers);
  writeCsv(resolve(OUT_DIR, "catalog-cj-audit-full.csv"), audited, headers);

  console.log(JSON.stringify(summary, null, 2));
  console.log(`\nFile in ${OUT_DIR}/catalog-cj-audit-*.csv`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});