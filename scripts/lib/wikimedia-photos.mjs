/**
 * Scarica immagini da Wikimedia Commons (uso batch catalogo, max N per hotel).
 */

import { randomUUID } from "crypto";
import sharp from "sharp";

const API = "https://commons.wikimedia.org/w/api.php";

export async function discoverWikimediaImageUrls(searchQuery, limit = 5) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: searchQuery,
    gsrnamespace: "6",
    gsrlimit: String(Math.min(limit * 3, 15)),
    prop: "imageinfo",
    iiprop: "url|mime|size",
    iiurlwidth: "1400",
    format: "json",
    origin: "*",
  });

  const res = await fetch(`${API}?${params}`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) return [];
  const data = await res.json();
  const pages = data.query?.pages ?? {};
  const out = [];

  for (const page of Object.values(pages)) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (info.mime && !String(info.mime).startsWith("image/")) continue;
    if ((info.size ?? 0) > 0 && info.size < 25_000) continue;
    const url = info.thumburl || info.url;
    if (!url) continue;
    if (/logo|icon|map|floor|diagram/i.test(url)) continue;
    out.push(url);
    if (out.length >= limit) break;
  }

  return out;
}

export async function downloadResizeJpeg(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "HotelsDropCatalogBot/1.0 (onboarding import)" },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) return null;
  try {
    return await sharp(buf).rotate().jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  } catch {
    return null;
  }
}

export function storagePathForHotel(cityName, hotelName) {
  const slug = (value) =>
    (value ?? "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  return `${slug(cityName)}/${slug(hotelName)}-wikimedia-${randomUUID().slice(0, 8)}.jpg`;
}