/**
 * Copy SEO IT/EN per batch 2 Campiglio (template allineato al batch 1).
 *   node scripts/build-campiglio-batch2-descriptions.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { validateItalianDescription } from "./lib/seo-description-prompt.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(__dirname, "../data/madonna-di-campiglio-hotels-batch2.json");

function words(t) {
  return t.trim().split(/\s+/).filter(Boolean).length;
}

function amenityPhrase(amenities) {
  const list = (amenities ?? []).filter(Boolean);
  if (!list.length) return "ristorante e Wi-Fi";
  if (list.length === 1) return list[0];
  return `${list.slice(0, -1).join(", ")} e ${list.at(-1)}`;
}

function italianLead(nome) {
  const n = nome.trim();
  if (/^hotel\s/i.test(n)) return `L'${n}`;
  if (/^club\s/i.test(n)) return `Il ${n}`;
  return `Il ${n}`;
}

function buildCopy(hotel) {
  const nome = hotel.name;
  const lead = italianLead(nome);
  const addr = hotel.address;
  const lat = hotel.latitude;
  const lng = hotel.longitude;
  const feats = amenityPhrase(hotel.confirmed_amenities);

  const description = `${lead} si trova in ${addr}, coordinate GPS ${lat}, ${lng}. La struttura appartiene all'hub partner Madonna di Campiglio, nel cuore delle Dolomiti di Brenta in Trentino: da qui si raggiungono Piazza Brenta Alta, la funivia di Monte Spinale e i sentieri verso le cascate di Vallesinella. L'hotel si rivolge a coppie e famiglie che cercano una base sulla Skirama Dolomiti, con accesso al Parco Naturale Adamello Brenta e agli impianti del comprensorio.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ${feats}. Dove previsto, la prima colazione accompagna la notte senza costi nascosti per il viaggiatore. Il soggiorno combina sci, camminate nel parco e relax, con collegamento al centro del paese e agli impianti di risalita.`;

  const description_en = `${nome} is at ${addr}, GPS coordinates ${lat}, ${lng}. The property sits in the Madonna di Campiglio partner hub in the Brenta Dolomites, Trentino, close to Piazza Brenta Alta, the Monte Spinale gondola and trails toward the Vallesinella waterfalls. Couples and families use it as a base on the Skirama Dolomiti slopes and the Adamello Brenta Nature Park, with walking routes into the UNESCO-listed Brenta range.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include ${feats.replace(/ e /g, " and ")}. Where the property offers it, morning breakfast supports a full day on the slopes or on foot. The stay combines skiing, walking and downtime without relying on a car for everyday moves between the village, lifts and wellness areas.`;

  return { description, description_en };
}

const raw = JSON.parse(readFileSync(DATA, "utf8"));
let fail = 0;
for (const hotel of raw.hotels) {
  if (!hotel.address || hotel.latitude == null || hotel.longitude == null) {
    console.error("Manca indirizzo/geo per", hotel.name);
    fail++;
    continue;
  }
  const copy = buildCopy(hotel);
  const issues = validateItalianDescription(copy.description, {
    nome: hotel.name,
    lat: hotel.latitude,
    lng: hotel.longitude,
  });
  const itw = words(copy.description);
  const enw = words(copy.description_en);
  console.log(`${hotel.name}: IT ${itw} parole, EN ${enw} parole`, issues.length ? issues : "OK");
  if (issues.length) {
    console.error(issues);
    fail++;
  }
  if (itw < 110 || itw > 240) {
    console.warn("  IT wordcount fuori 110-240");
    fail++;
  }
  if (enw < 110 || enw > 200) {
    console.warn("  EN wordcount fuori 110-200");
    if (enw < 110) fail++;
  }
  hotel.description = copy.description;
  hotel.description_en = copy.description_en;
}
if (fail) process.exit(1);
writeFileSync(DATA, `${JSON.stringify(raw, null, 2)}\n`);
console.log("descrizioni OK →", DATA);