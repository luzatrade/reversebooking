/**
 * Sostituisce le foto degli hotel iconici (max 5) con immagini da Google Immagini via Serper.
 * Richiede SERPER_API_KEY in env / Cursor Secrets.
 *
 *   node scripts/refresh-iconic-hotel-photos.mjs
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import sharp from "sharp";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const BUCKET = "hotel-photos";
const MAX_TOTAL = 5;

function slugify(value) {
  return (value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function scoreImageResult(item, hotel) {
  const title = (item.title ?? "").toLowerCase();
  const url = (item.imageUrl ?? "").toLowerCase();
  const name = hotel.name.toLowerCase();
  let score = 0;
  if (url.includes("kerzner.com") || url.includes("fourseasons.com")) score += 8;
  if (url.includes("mandarinoriental.com") || url.includes("hyatt.com")) score += 8;
  if (url.includes("oberoihotels.com") || url.includes("iceportal.com")) score += 6;
  if (url.includes("bstatic.com") || url.includes("booking.com")) score += 5;
  if (url.includes("cntraveler") || url.includes("conde") || url.includes("traveler")) score += 3;
  if (url.includes("tripadvisor")) score -= 2;
  if (url.includes("logo") || url.includes("icon")) score -= 10;
  for (const token of name.split(/\W+/).filter((t) => t.length > 3)) {
    if (title.includes(token)) score += 2;
  }
  if (title.includes(hotel.city.toLowerCase())) score += 2;
  return score;
}

async function serperImages(query) {
  const apiKey = process.env.SERPER_API_KEY?.trim();
  if (!apiKey) throw new Error("SERPER_API_KEY mancante");
  const res = await fetch("https://google.serper.dev/images", {
    method: "POST",
    headers: { "X-API-KEY": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ q: query, num: 10 }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`Serper images ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  return data.images ?? [];
}

async function downloadJpeg(imageUrl) {
  const res = await fetch(imageUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; HotelsDropCatalog/1.0)",
      Accept: "image/*",
    },
    signal: AbortSignal.timeout(35000),
  });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 12_000) return null;
  return sharp(buf).rotate().jpeg({ quality: 86, mozjpeg: true }).toBuffer();
}

async function upload(sb, city, name, buffer) {
  const path = `${slugify(city)}/${slugify(name)}-google-${randomUUID().slice(0, 8)}.jpg`;
  const { error } = await sb.storage.from(BUCKET).upload(path, buffer, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function collectPhotoBuffers(hotel) {
  const queries = [
    `${hotel.name} ${hotel.city} hotel`,
    `${hotel.name} ${hotel.city} hotel exterior`,
    `${hotel.name} booking.com ${hotel.city}`,
  ];
  const seenUrls = new Set();
  const ranked = [];

  for (const q of queries) {
    const images = await serperImages(q);
    for (const item of images) {
      const url = item.imageUrl?.trim();
      if (!url || seenUrls.has(url)) continue;
      seenUrls.add(url);
      ranked.push({ item, score: scoreImageResult(item, hotel) });
    }
    await sleep(400);
  }

  ranked.sort((a, b) => b.score - a.score);
  const buffers = [];
  for (const { item } of ranked) {
    if (buffers.length >= MAX_TOTAL) break;
    const buf = await downloadJpeg(item.imageUrl);
    if (buf) {
      buffers.push(buf);
      console.log(`    + ${item.title?.slice(0, 55) ?? "image"}`);
    }
    await sleep(250);
  }
  return buffers;
}

async function main() {
  const hotels = JSON.parse(
    readFileSync(resolve(__dirname, "../data/iconic-luxury-hotels-booking.json"), "utf8"),
  ).hotels;
  const imported = JSON.parse(
    readFileSync(resolve(__dirname, "../data/iconic-luxury-hotels-imported.json"), "utf8"),
  );

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  for (const imp of imported) {
    const hotel = hotels.find((h) => h.booking_com_url === imp.booking_com_url);
    if (!hotel) continue;
    console.log(`\n${imp.slug}`);
    const buffers = await collectPhotoBuffers(hotel);
    if (!buffers.length) {
      console.warn("  Nessuna foto scaricata, skip");
      continue;
    }

    const uploaded = [];
    for (const buf of buffers) {
      uploaded.push(await upload(sb, hotel.city, hotel.name, buf));
    }

    const main_photo_url = uploaded[0];
    const gallery_photo_urls = uploaded.slice(1);

    await sb
      .from("onboarding_hotels")
      .update({ main_photo_url, gallery_photo_urls })
      .eq("id", imp.id);

    const { data: row } = await sb.from("onboarding_hotels").select("*").eq("id", imp.id).single();
    const seo_indexable = isOnboardingSeoIndexable(row);
    await sb.from("onboarding_hotels").update({ seo_indexable }).eq("id", imp.id);
    console.log(`  OK: ${uploaded.length} foto, indexable=${seo_indexable}`);
    await sleep(500);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});