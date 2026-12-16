/**
 * Trova onboarding indexable (ultimi N giorni) con URL Booking in mappa
 * che non corrisponde a una nuova risoluzione Serper dal nome+città.
 *
 *   node scripts/audit-week-booking-url-mismatch.mjs --days 7 --out data/booking-first/week-booking-url-corrections.json
 */
import { writeFileSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { serperSearch } from "./lib/serper-search.mjs";
import {
  buildBookingSerperQuery,
  pickBookingHotelUrlFromOrganic,
  canonicalBookingHotelUrl,
} from "./lib/booking-com-url.mjs";
import { loadBookingUrlMap } from "./lib/patch-booking-affiliate-maps.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const days = Number(argValue("--days") || 7);
const outPath = resolve(argValue("--out") || resolve(__dirname, "../data/booking-first/week-booking-url-corrections.json"));
const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function normPath(url) {
  const c = canonicalBookingHotelUrl(url);
  return c ? new URL(c).pathname.toLowerCase() : null;
}

function nameTokens(name) {
  const stop = new Set(["hotel", "resort", "spa", "the", "and", "collection", "boutique", "adults", "only"]);
  return (name ?? "")
    .toLowerCase()
    .split(/[^a-z0-9àèéìòù']+/i)
    .filter((t) => t.length > 3 && !stop.has(t));
}

function overlapScore(a, b) {
  const ta = nameTokens(a);
  const tb = nameTokens(b);
  if (!ta.length || !tb.length) return 0;
  let hits = 0;
  for (const t of ta) if (tb.some((u) => u.includes(t) || t.includes(u))) hits++;
  return hits / Math.max(ta.length, tb.length);
}

async function resolveBooking(nome, city, slug) {
  const structure = { name: nome, city_name: city, slug };
  const queries = [
    buildBookingSerperQuery(structure),
    `${nome} ${city} site:booking.com/hotel`,
  ];
  for (const q of queries) {
    try {
      const data = await serperSearch(q, { num: 12 });
      const picked = pickBookingHotelUrlFromOrganic(data.organic, structure);
      if (picked) return picked;
    } catch {
      /* next */
    }
    await sleep(400);
  }
  return null;
}

async function main() {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
  const { map: bookingMap } = loadBookingUrlMap();

  const { data: rows, error } = await sb
    .from("onboarding_hotels")
    .select("slug,nome,city_name,created_at,seo_indexable")
    .gte("created_at", since)
    .eq("seo_indexable", true)
    .order("created_at", { ascending: true });
  if (error) throw error;

  const candidates = (rows ?? []).filter((r) => bookingMap.has(r.slug));
  console.log(`Indexable ultimi ${days}gg con mappa Booking: ${candidates.length}`);

  const corrections = [];
  const ok = [];

  for (let i = 0; i < candidates.length; i++) {
    const r = candidates[i];
    const current = bookingMap.get(r.slug);
    const resolved = await resolveBooking(r.nome, r.city_name, r.slug);
    const curPath = normPath(current);
    const resPath = normPath(resolved);

    if (!resolved || !resPath) {
      console.log(`[${i + 1}/${candidates.length}] skip ${r.slug} (no serper)`);
      continue;
    }

    if (curPath === resPath) {
      ok.push(r.slug);
      continue;
    }

    const titleFromSerper = resolved;
    const scoreCurrent = overlapScore(r.nome, current);
    const scoreResolved = overlapScore(r.nome, resolved);

    if (scoreResolved > scoreCurrent + 0.15 || scoreCurrent < 0.25) {
      corrections.push({
        slug: r.slug,
        nome: r.nome,
        city_name: r.city_name,
        booking_com_url_old: current,
        booking_com_url: resolved,
        reason: `serper path mismatch (nome↔old=${scoreCurrent.toFixed(2)}, nome↔new=${scoreResolved.toFixed(2)})`,
      });
      console.log(`FIX? ${r.slug}\n  old ${current}\n  new ${resolved}`);
    } else {
      ok.push(r.slug);
    }

    await sleep(350);
  }

  const payload = {
    generated_at: new Date().toISOString(),
    since,
    corrections,
    ok_count: ok.length,
  };
  writeFileSync(outPath, JSON.stringify(payload, null, 2));
  console.log(`Correzioni proposte: ${corrections.length} → ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});