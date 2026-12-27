/**
 * Audit URL struttura da export GSC (404, redirect) → azione consigliata.
 *
 * Uso:
 *   node scripts/audit-gsc-structure-urls.mjs --file export-gsc.csv
 *   node scripts/audit-gsc-structure-urls.mjs --file export-gsc.csv --out data/gsc-audit.csv
 *   curl -s ... | node scripts/audit-gsc-structure-urls.mjs --stdin
 *
 * CSV GSC: colonne "URL" / "Indirizzo" / prima colonna con https://...
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const SITE = "https://www.hotelsdrop.com";

function parseArgs(argv) {
  const args = { file: null, out: null, stdin: false, limit: Infinity };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--stdin") args.stdin = true;
    else if (a === "--file") args.file = argv[++i];
    else if (a === "--out") args.out = argv[++i];
    else if (a === "--limit") args.limit = Number(argv[++i]) || Infinity;
  }
  return args;
}

function loadUrls({ file, stdin }) {
  const raw = stdin
    ? fs.readFileSync(0, "utf8")
    : fs.readFileSync(path.resolve(file), "utf8");
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  const urls = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
  const cols = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, "").trim());
    const header = i === 0 && /url|indirizzo|address/i.test(cols[0] ?? cols.join(" "));
    if (header) continue;
    const candidate = cols.find((c) => c.startsWith("http")) ?? (line.startsWith("http") ? line.trim() : null);
    if (candidate) urls.push(candidate);
    else if (line.includes("/hotel/")) urls.push(line.trim());
  }
  return [...new Set(urls)];
}

function parseStructureUrl(raw) {
  try {
    const u = new URL(raw.trim());
    const m = u.pathname.match(/\/(?:it|en|de|es|zh)?\/?hotel\/([^/?#]+)/i) ?? u.pathname.match(/\/hotel\/([^/?#]+)/i);
    if (!m) return null;
    const localeMatch = u.pathname.match(/^\/(it|en|de|es|zh)\//);
    return {
      locale: localeMatch?.[1] ?? "it",
      slug: decodeURIComponent(m[1]).toLowerCase(),
      pathname: u.pathname,
    };
  } catch {
    return null;
  }
}

function slugifyCity(cityName) {
  return String(cityName ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function destinationPath(locale, cityName) {
  const slug = slugifyCity(cityName);
  if (!slug) return null;
  const seg = locale === "en" ? "destinations" : "destinazioni";
  return `/${locale}/${seg}/${slug}`;
}

function hotelPath(locale, slug) {
  return `/${locale}/hotel/${slug}`;
}

/** Copia minima alias noti (allineare a structure-slug-aliases.ts). */
const SLUG_ALIASES = {
  "garibaldi-rooms-reggio-calabria": "garibaldi-rooms-reggio-calabria-2",
};

async function findIndexableBySlug(admin, slug) {
  for (const table of ["hotel_accounts", "onboarding_hotels"]) {
    const { data } = await admin
      .from(table)
      .select("slug, seo_indexable, city_name")
      .eq("slug", slug)
      .eq("seo_indexable", true)
      .maybeSingle();
    if (data?.slug) return { table, ...data };
  }
  return null;
}

async function findAnyBySlug(admin, slug) {
  for (const table of ["hotel_accounts", "onboarding_hotels"]) {
    const { data } = await admin
      .from(table)
      .select("slug, seo_indexable, city_name")
      .eq("slug", slug)
      .maybeSingle();
    if (data?.slug) return { table, ...data };
  }
  return null;
}

async function findBySlugPrevious(admin, slug) {
  for (const table of ["hotel_accounts", "onboarding_hotels"]) {
    const { data } = await admin
      .from(table)
      .select("slug, seo_indexable, city_name")
      .contains("slug_previous", [slug])
      .maybeSingle();
    if (data?.slug) return { table, ...data };
  }
  return null;
}

async function resolveUrl(admin, rawUrl) {
  const parsed = parseStructureUrl(rawUrl);
  if (!parsed) {
    return {
      url: rawUrl,
      action: "SKIP_NOT_HOTEL",
      target: "",
      note: "Non è un URL /hotel/",
    };
  }

  const { locale, slug } = parsed;
  const alias = SLUG_ALIASES[slug];
  if (alias) {
    return {
      url: rawUrl,
      slug,
      action: "REDIRECT_ALIAS",
      target: `${SITE}${hotelPath(locale, alias)}`,
      note: `Alias statico → ${alias}`,
    };
  }

  const indexable = await findIndexableBySlug(admin, slug);
  if (indexable) {
    return {
      url: rawUrl,
      slug,
      action: "OK_INDEXABLE",
      target: `${SITE}${hotelPath(locale, indexable.slug)}`,
      note: "Slug indicizzabile in DB — se GSC dice 404/redirect, cache GSC o locale diverso",
    };
  }

  const previous = await findBySlugPrevious(admin, slug);
  if (previous?.slug) {
    const destLocale = locale;
    if (previous.seo_indexable) {
      return {
        url: rawUrl,
        slug,
        action: "REDIRECT_SLUG_PREVIOUS",
        target: `${SITE}${hotelPath(destLocale, previous.slug)}`,
        note: `slug_previous → ${previous.slug} (${previous.table})`,
      };
    }
    const hub = destinationPath(destLocale, previous.city_name);
    return {
      url: rawUrl,
      slug,
      action: "REDIRECT_HUB_DEINDEXED",
      target: hub ? `${SITE}${hub}` : "",
      note: `De-indicizzato; hub città ${previous.city_name ?? "?"}`,
    };
  }

  const any = await findAnyBySlug(admin, slug);
  if (any && !any.seo_indexable) {
    const hub = destinationPath(locale, any.city_name);
    return {
      url: rawUrl,
      slug,
      action: "REDIRECT_HUB_DEINDEXED",
      target: hub ? `${SITE}${hub}` : "",
      note: `Presente ma seo_indexable=false (${any.table})`,
    };
  }

  return {
    url: rawUrl,
    slug,
    action: "NOT_IN_DB",
    target: "",
    note: "Nessuna riga per slug né slug_previous — 404 atteso; rimuovere link esterni o recuperare slug",
  };
}

function csvEscape(value) {
  const s = String(value ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.stdin && !args.file) {
    console.error(
      "Uso: node scripts/audit-gsc-structure-urls.mjs --file <export-gsc.csv> [--out data/out.csv] [--limit N]",
    );
    process.exit(1);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Servono NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const admin = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const urls = loadUrls(args).slice(0, args.limit);
  console.error(`Audit di ${urls.length} URL…`);

  const rows = [];
  for (const raw of urls) {
    rows.push(await resolveUrl(admin, raw));
  }

  const header = ["url", "slug", "action", "target", "note"];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(header.map((k) => csvEscape(r[k])).join(","));
  }

  const out = lines.join("\n") + "\n";
  if (args.out) {
    fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
    fs.writeFileSync(path.resolve(args.out), out);
    console.error(`Scritto ${args.out}`);
  } else {
    process.stdout.write(out);
  }

  const counts = {};
  for (const r of rows) counts[r.action] = (counts[r.action] ?? 0) + 1;
  console.error("Riepilogo:", counts);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});