/**
 * Ripara foto mancanti + flag seo_indexable per batch hotel iconici.
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { isOnboardingSeoIndexable } from "./lib/seo-slug.mjs";
import { setPlaceholderPhotoForHotel } from "./lib/onboarding-placeholder-photo.mjs";
import {
  discoverWikimediaImageUrls,
  downloadResizeJpeg,
  storagePathForHotel,
} from "./lib/wikimedia-photos.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env.local"), override: true });

const BUCKET = "hotel-photos";

async function upload(sb, city, name, buf) {
  const path = storagePathForHotel(city, name);
  const { error } = await sb.storage.from(BUCKET).upload(path, buf, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function main() {
  const hotels = JSON.parse(
    readFileSync(resolve(__dirname, "../data/iconic-luxury-hotels-booking.json"), "utf8"),
  ).hotels;
  const booking = JSON.parse(
    readFileSync(resolve(__dirname, "../data/iconic-luxury-hotels-imported.json"), "utf8"),
  );

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  for (const imp of booking) {
    const hotel = hotels.find((h) => h.booking_com_url === imp.booking_com_url);
    const { data: row } = await sb.from("onboarding_hotels").select("*").eq("id", imp.id).single();
    if (!row) continue;

    let main = row.main_photo_url;
    let gal = Array.isArray(row.gallery_photo_urls) ? [...row.gallery_photo_urls] : [];
    const cap = 5;
    const galCap = cap - 1;

    if ((!main || gal.length < galCap) && hotel) {
      const queries = [hotel.wikimedia_search, `${hotel.name} hotel`, `${hotel.name} ${hotel.city}`].filter(
        Boolean,
      );
      for (const q of queries) {
        if (main && gal.length >= galCap) break;
        const urls = await discoverWikimediaImageUrls(q, cap);
        for (const u of urls) {
          if (main && gal.length >= galCap) break;
          const buf = await downloadResizeJpeg(u);
          if (!buf) continue;
          const pub = await upload(sb, hotel.city, hotel.name, buf);
          if (!main) main = pub;
          else if (!gal.includes(pub) && gal.length < galCap) gal.push(pub);
        }
      }
    }

    if (!main) {
      const ph = await setPlaceholderPhotoForHotel(sb, row, { force: true });
      if (ph.updated) main = ph.photoUrl;
    }

    await sb
      .from("onboarding_hotels")
      .update({ main_photo_url: main, gallery_photo_urls: gal })
      .eq("id", imp.id);

    const { data: updated } = await sb.from("onboarding_hotels").select("*").eq("id", imp.id).single();
    const seo = isOnboardingSeoIndexable(updated);
    await sb.from("onboarding_hotels").update({ seo_indexable: seo }).eq("id", imp.id);
    console.log(updated.slug, "photos", 1 + gal.length, "indexable", seo);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});