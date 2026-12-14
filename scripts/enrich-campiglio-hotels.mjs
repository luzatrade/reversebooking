/**
 * Arricchisce data/madonna-di-campiglio-hotels.json con indirizzo, geo, telefono,
 * email e URL foto dai siti ufficiali + Nominatim.
 *
 *   node scripts/enrich-campiglio-hotels.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function argValue(flag) {
  const eq = process.argv.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return process.argv[idx + 1];
  }
  return null;
}

const dataArg = argValue("--file");
const DATA_FILE = dataArg
  ? resolve(process.cwd(), dataArg)
  : resolve(__dirname, "../data/madonna-di-campiglio-hotels.json");
const UA = "HotelsDropCatalogBot/1.0 (onboarding; https://www.hotelsdrop.com)";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": UA,
      Accept: "text/html,application/xhtml+xml",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) return { url: res.url, status: res.status, html: "" };
  const html = await res.text();
  return { url: res.url, status: res.status, html };
}

function decodeHtml(s) {
  return String(s ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim();
}

function absUrl(src, base) {
  try {
    return new URL(src, base).href;
  } catch {
    return null;
  }
}

function extractJsonLd(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      blocks.push(JSON.parse(m[1].replace(/[\u0000-\u001f]/g, " ")));
    } catch {
      /* ignore */
    }
  }
  return blocks.flatMap((b) => (Array.isArray(b) ? b : [b, ...(b?.["@graph"] ?? [])]));
}

function walkLd(nodes, acc = []) {
  for (const n of nodes) {
    if (!n || typeof n !== "object") continue;
    acc.push(n);
    if (n.address) acc.push(n.address);
    if (n.geo) acc.push(n.geo);
  }
  return acc;
}

function pickHotelLd(nodes) {
  const types = (n) => {
    const t = n["@type"];
    return Array.isArray(t) ? t.map((x) => String(x).toLowerCase()) : [String(t ?? "").toLowerCase()];
  };
  return (
    nodes.find((n) => types(n).some((t) => ["hotel", "lodgingbusiness", "resort"].includes(t))) ||
    nodes.find((n) => n.address || n.telephone)
  );
}

function streetFromLd(addr) {
  if (!addr) return null;
  if (typeof addr === "string") return addr;
  const parts = [
    addr.streetAddress,
    addr.postalCode,
    addr.addressLocality,
    addr.addressRegion,
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : null;
}

function extractMeta(html, baseUrl) {
  const ogImage = html.match(/<meta[^>]+property=["']og:image["'][^>]*>/i)?.[0];
  const ogContent = ogImage?.match(/content=["']([^"']+)["']/i)?.[1];
  const images = [];
  if (ogContent) images.push(absUrl(decodeHtml(ogContent), baseUrl));

  const imgRe = /<img[^>]+(?:src|data-src|data-lazy-src)=["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = imgRe.exec(html))) {
    const src = absUrl(decodeHtml(m[1]), baseUrl);
    if (!src) continue;
    if (/\.svg(\?|$)/i.test(src)) continue;
    if (/logo|icon|sprite|pixel|tracking|favicon|flag/i.test(src)) continue;
    images.push(src);
  }

  const emails = [
    ...new Set(
      [...html.matchAll(/mailto:([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/gi)].map((x) =>
        x[1].toLowerCase(),
      ),
    ),
  ].filter((e) => !/example|wixpress|sentry|wordpress/i.test(e));

  const phones = [
    ...new Set(
      [...html.matchAll(/(?:\+39[\s.]*)?(?:0\d{2,4}[\s./-]?\d{5,8}|0465[\s./-]?\d{5,7})/g)].map((x) =>
        x[0].replace(/[^\d+]/g, ""),
      ),
    ),
  ];

  const addrMatch =
    html.match(
      /Via\s+[A-ZÀ-Ú][^<,]{3,50},\s*\d{1,4}[^<]{0,40}38086[^<]{0,40}/i,
    ) ||
    html.match(
      /Piazza\s+[A-ZÀ-Ú][^<,]{3,50},\s*\d{1,4}[^<]{0,40}38086[^<]{0,40}/i,
    ) ||
    html.match(
      /Viale\s+[A-ZÀ-Ú][^<,]{3,50},\s*\d{1,4}[^<]{0,40}38086[^<]{0,40}/i,
    );

  return {
    images: [...new Set(images.filter(Boolean))].slice(0, 12),
    emails,
    phones,
    addressGuess: addrMatch ? decodeHtml(addrMatch[0]).replace(/\s+/g, " ").slice(0, 140) : null,
  };
}

async function geocode(query) {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", query);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");
  url.searchParams.set("countrycodes", "it");
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": UA },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  const first = rows[0];
  if (!first?.lat || !first?.lon) return null;
  const lat = Number(Number(first.lat).toFixed(7));
  const lng = Number(Number(first.lon).toFixed(7));
  if (lat < 46.18 || lat > 46.28 || lng < 10.75 || lng > 10.90) {
    return { lat, lng, display: first.display_name, outOfVillage: true };
  }
  return { lat, lng, display: first.display_name, outOfVillage: false };
}

async function enrichHotel(hotel) {
  const pages = [hotel.website, ...(hotel.contact_pages ?? [])].filter(Boolean);
  const unique = [...new Set(pages)];
  let address = hotel.address ?? null;
  let phone = hotel.phone ?? null;
  let email = hotel.email ?? null;
  let latitude = hotel.latitude ?? null;
  let longitude = hotel.longitude ?? null;
  const photo_urls = [...(hotel.photo_urls ?? [])];

  for (const page of unique) {
    const { url, html, status } = await fetchHtml(page);
    console.log(`  GET ${status} ${url}`);
    if (!html) continue;
    const ld = walkLd(extractJsonLd(html));
    const hotelLd = pickHotelLd(ld);
    const meta = extractMeta(html, url);

    const street = streetFromLd(hotelLd?.address);
    if (!address && street) address = street;
    if (!address && meta.addressGuess) address = meta.addressGuess;

    const tel = hotelLd?.telephone || meta.phones[0];
    if (!phone && tel) phone = String(tel).replace(/[^\d+]/g, "");

    const mail = hotelLd?.email || meta.emails[0];
    if (!email && mail) email = String(mail).toLowerCase();

    const geo = hotelLd?.geo;
    if (geo?.latitude && geo?.longitude && latitude == null) {
      latitude = Number(geo.latitude);
      longitude = Number(geo.longitude);
    }

    for (const img of meta.images) {
      if (!photo_urls.includes(img)) photo_urls.push(img);
    }
    await sleep(250);
  }

  if (latitude == null || longitude == null) {
    const q = `${hotel.name} ${address ?? "Madonna di Campiglio TN"}`;
    const geo = await geocode(q);
    console.log(`  Nominatim ${q} →`, geo);
    if (geo && !geo.outOfVillage) {
      latitude = geo.lat;
      longitude = geo.lng;
    } else if (geo && address) {
      const geo2 = await geocode(`${address}, Madonna di Campiglio`);
      console.log("  Nominatim address →", geo2);
      if (geo2 && !geo2.outOfVillage) {
        latitude = geo2.lat;
        longitude = geo2.lng;
      }
    }
    await sleep(1100);
  }

  return {
    ...hotel,
    address,
    phone,
    email,
    latitude,
    longitude,
    photo_urls: photo_urls.slice(0, 10),
  };
}

async function main() {
  const raw = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  const hotels = [];
  for (const [i, hotel] of raw.hotels.entries()) {
    console.log(`\n[${i + 1}/${raw.hotels.length}] ${hotel.name}`);
    try {
      hotels.push(await enrichHotel(hotel));
    } catch (err) {
      console.error("  ERRORE", err.message);
      hotels.push(hotel);
    }
  }
  writeFileSync(DATA_FILE, `${JSON.stringify({ ...raw, hotels }, null, 2)}\n`);
  console.log(`\n→ ${DATA_FILE}`);
  for (const h of hotels) {
    console.log(
      JSON.stringify({
        name: h.name,
        address: h.address,
        phone: h.phone,
        email: h.email,
        lat: h.latitude,
        lng: h.longitude,
        photos: h.photo_urls?.length ?? 0,
      }),
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
