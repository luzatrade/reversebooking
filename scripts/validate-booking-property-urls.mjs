/**
 * Valida URL property Booking in mappa (probe HTML + euristica slug).
 *
 *   node scripts/validate-booking-property-urls.mjs --file data/cj-remint-sid/batch-001.json
 *   node scripts/validate-booking-property-urls.mjs --slugs slug-a,slug-b --out data/cj-remint-sid/batch-001-audit.json
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { canonicalBookingHotelUrl, pickBookingHotelUrlFromOrganic, buildBookingSerperQuery } from "./lib/booking-com-url.mjs";
import { loadBookingUrlMap } from "./lib/patch-booking-affiliate-maps.mjs";
import { serperSearch } from "./lib/serper-search.mjs";
import {
  bookingPathSlug,
  classifyBookingUrlIssue,
  probeBookingUrl,
  slugEchoExact,
  slugPathMismatch,
} from "./lib/booking-property-url-audit.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) return process.argv[idx + 1];
  return null;
}

const dataFile = argValue("--file");
const slugsArg = argValue("--slugs");
const outPath = resolve(
  argValue("--out") || resolve(__dirname, "../data/cj-remint-sid/validation-report.json"),
);
const serperFix = process.argv.includes("--serper-suggest");
const GAP_MS = 400;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadSlugs() {
  if (slugsArg) return slugsArg.split(",").map((s) => s.trim()).filter(Boolean);
  if (!dataFile) throw new Error("Serve --file o --slugs");
  const j = JSON.parse(readFileSync(resolve(process.cwd(), dataFile), "utf8"));
  if (j.slugs?.[0]?.slug) return j.slugs.map((s) => s.slug);
  if (Array.isArray(j.slugs)) return j.slugs;
  throw new Error("Formato file non riconosciuto");
}

async function main() {
  const slugs = loadSlugs();
  const { map: bookingMap } = loadBookingUrlMap();
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } },
  );

  const rows = [];
  for (let i = 0; i < slugs.length; i++) {
    const slug = slugs[i];
    const url = bookingMap.get(slug);
    if (!url) {
      rows.push({ slug, issue: "no_booking_url" });
      continue;
    }
    const mismatch = slugPathMismatch(slug, url);
    const slug_echo_exact = slugEchoExact(slug, url);
    const probe = await probeBookingUrl(url);
    const { data: hotel } = await sb
      .from("onboarding_hotels")
      .select("nome,city_name")
      .eq("slug", slug)
      .maybeSingle();

    let serperSuggested = null;
    if (serperFix && (probe.status === "not_found" || mismatch) && hotel?.nome) {
      try {
        const data = await serperSearch(buildBookingSerperQuery(hotel), { num: 8 });
        serperSuggested = pickBookingHotelUrlFromOrganic(data.organic ?? [], {
          name: hotel.nome,
          city_name: hotel.city_name,
          slug,
          booking_url_guess: url,
        });
        await sleep(350);
      } catch (e) {
        serperSuggested = `serper_error:${e.message}`;
      }
    }

    const issue = classifyBookingUrlIssue({ slug, url, probe });

    rows.push({
      slug,
      nome: hotel?.nome ?? null,
      city: hotel?.city_name ?? null,
      booking_url: url,
      booking_path_slug: bookingPathSlug(url),
      issue,
      mismatch,
      slug_echo_exact,
      probe,
      serper_suggested: serperSuggested,
    });
    if ((i + 1) % 10 === 0) console.log(`Probe ${i + 1}/${slugs.length}`);
    await sleep(GAP_MS);
  }

  const summary = {
    total: rows.length,
    ok: rows.filter((r) => r.issue === "ok").length,
    booking_404: rows.filter((r) => r.issue === "booking_404").length,
    slug_path_mismatch: rows.filter((r) => r.issue === "slug_path_mismatch").length,
    needs_review: rows.filter((r) => r.issue === "needs_review" || r.issue === "probe_inconclusive").length,
    errors: rows.filter((r) => r.issue === "probe_error" || r.issue === "no_booking_url").length,
  };

  mkdirSync(dirname(outPath), { recursive: true });
  const report = { generated_at: new Date().toISOString(), summary, rows };
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
  console.log(`→ ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});