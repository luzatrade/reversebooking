/**
 * Import batch da JSON verificato (IT+EN) con Google Places per foto/coordinate.
 * Usage: node scripts/import-catalog-verified-batch.mjs --file data/miami-beach-hotels-verified.json
 */
import { readFileSync, writeFileSync, unlinkSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import { tmpdir } from "os";
import { randomUUID } from "crypto";
import dotenv from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const args = process.argv.slice(2);
const fileIdx = args.indexOf("--file");
const file = fileIdx >= 0 ? args[fileIdx + 1] : null;
if (!file) {
  console.error("Usage: --file data/....json");
  process.exit(1);
}

function loadHotels() {
  const raw = JSON.parse(readFileSync(resolve(process.cwd(), file), "utf8"));
  const defaults = raw.defaults ?? {};
  return (raw.hotels ?? []).map((h) => ({
  ...defaults,
    ...h,
    city: h.city ?? defaults.city,
  }));
}

function runImportJson(payload) {
  const tmp = resolve(tmpdir(), `onboarding-import-${randomUUID()}.json`);
  writeFileSync(tmp, JSON.stringify(payload), "utf8");
  return new Promise((resolvePromise, reject) => {
    const child = spawn(process.execPath, [resolve(__dirname, "import-onboarding-hotel.mjs"), "--json", tmp], {
      cwd: resolve(__dirname, ".."),
      stdio: "inherit",
      env: process.env,
    });
    child.on("exit", (code) => {
      try {
        unlinkSync(tmp);
      } catch {
        /* ignore */
      }
      if (code === 0) resolvePromise();
      else reject(new Error(`import failed exit ${code}`));
    });
  });
}

async function main() {
  if (!process.env.GOOGLE_PLACES_API_KEY) {
    console.error("Serve GOOGLE_PLACES_API_KEY");
    process.exit(1);
  }
  const hotels = loadHotels();
  console.log(`Import catalogo verificato: ${hotels.length} strutture da ${file}\n`);

  for (const [i, hotel] of hotels.entries()) {
    console.log(`[${i + 1}/${hotels.length}] ${hotel.name} (${hotel.city})`);
    const payload = {
      name: hotel.name,
      city: hotel.city,
      address: hotel.address,
      phone: hotel.phone,
      email: hotel.email,
      website: hotel.website,
      country: hotel.country ?? "United States",
      country_code: hotel.country_code ?? "US",
      language_code: hotel.language_code ?? "en",
      max_total_photos: hotel.max_total_photos ?? 2,
      description: hotel.description,
      description_en: hotel.description_en,
    };
    await runImportJson(payload);
    await new Promise((r) => setTimeout(r, 700));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});