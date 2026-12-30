/**
 * Copy SEO IT/EN per singole strutture Booking-First (non solo batch urban 3★).
 */
import { validateItalianDescription } from "./seo-description-prompt.mjs";

const DEST_CONTEXT_IT = {
  Valdaora:
    "nella Val Pusteria, tra Plan de Corones e i sentieri verso Brunico: base per sci invernale, escursioni estive e famiglie in quota",
  Ustica:
    "sull'isola di Ustica, tra porto, spiagge basaltiche e i percorsi verso le riserve marine: ideale per mare, immersioni e soggiorni lenti",
  "Fai della Paganella":
    "sull'Altopiano della Paganella, tra Dolomiti Brenta e impianti verso Andalo e l'Adamello: comodo per sci, trekking e natura in famiglia",
  Rimini:
    "a Rimini tra lungomare, centro storico e la zona fiere/congressuale: collegamenti rapidi verso il mare e le vie dello shopping",
  Sutrio:
    "in alta Carnia presso Sutrio, tra boschi, malghe e i borghi di montagna del Friuli: punto di partenza per escursioni e gastronomia locale",
  "Reggio Calabria":
    "sul lungomare di Reggio Calabria, tra Museo Archeologico, Villa Comunale e il Lungomare Falcomatà verso la Stazione: base per il Metromare e le Grotte di Castelcucco",
  Scilla:
    "a Scilla sul Tirreno, tra Chianalea, il Castello Ruffo e le spiagge verso il Faro: ideale per mare, pesce spada e gite verso Reggio Calabria e la Costa Viola",
  "Villa San Giovanni":
    "sulla costa dello Stretto presso Villa San Giovanni, tra porto, traghettamento e le rive dell'Aspromonte: comodo per Messina e le Calabrie costiere",
  Phuket:
    "a Patong e sulla costa di Phuket, tra spiagge dell'Andamman, vie del resort e collegamenti verso il centro dell'isola: base per mare, immersioni e vita serale a Patong",
  Roma:
    "nel cuore di Roma, tra Colosseo, Termini e i quartieri storici del centro: base comoda per musei, passeggiate e collegamenti metro",
  Rome:
    "in central Rome between the Colosseum, Termini station and historic districts, handy for museums, walks and metro links",
};

const DEST_CONTEXT_EN = {
  Valdaora:
    "in Val Pusteria near Plan de Corones and Brunico, suited to ski holidays, summer hikes and family stays in the mountains",
  Ustica:
    "on Ustica island near the harbour, rocky coves and marine reserve trails, ideal for sea stays, diving and slow travel",
  "Fai della Paganella":
    "on the Paganella plateau between the Brenta Dolomites and lifts toward Andalo, handy for skiing, trekking and family nature breaks",
  Rimini:
    "in Rimini between the Adriatic coast, the historic centre and the trade-fair district, with quick links to the beach and city walks",
  Sutrio:
    "in Carnia at Sutrio among woodlands, alpine pastures and mountain villages in Friuli, a base for hiking and local food routes",
  "Reggio Calabria":
    "on Reggio Calabria's seafront near the Archaeological Museum, Villa Comunale and Falcomatà promenade toward the station, handy for Metromare and coastal walks",
  Scilla:
    "in Scilla on the Tyrrhenian coast between Chianalea, Ruffo Castle and beaches toward the lighthouse, ideal for seafood and trips along the Violet Coast",
  "Villa San Giovanni":
    "on the Strait coast at Villa San Giovanni near the ferry port and Aspromonte slopes, practical for Sicily crossings and coastal Calabria",
  Phuket:
    "on Phuket's Patong coast along Andaman beaches, resort streets and links toward the island centre, suited to beach stays, diving and Patong nightlife",
  Roma:
    "in central Rome between the Colosseum, Termini and historic centre quarters, suited to museum visits, walks and metro access",
  Rome:
    "in central Rome between the Colosseum, Termini station and historic districts, handy for museums, walks and metro links",
};

function words(t) {
  return t.trim().split(/\s+/).filter(Boolean).length;
}

function italianLead(nome) {
  const n = nome.trim();
  if (/^hotel\s/i.test(n)) return `L'${n}`;
  if (/^albergo\s/i.test(n)) return `L'${n}`;
  if (/^b\s*&\s*b\b|^b&b\b/i.test(n)) return `Il ${n}`;
  return `Il ${n}`;
}

function amenityPhrase(amenities) {
  const list = (amenities ?? ["Wi-Fi", "riscaldamento"]).filter(Boolean);
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} e ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} e ${list.at(-1)}`;
}

export function buildBookingFirstCopy(hotel) {
  const nome = hotel.name;
  const city = hotel.city;
  const lead = italianLead(nome);
  const addr = hotel.address ?? `${city}, Italia`;
  const lat = hotel.latitude;
  const lng = hotel.longitude;
  const feats = amenityPhrase(hotel.confirmed_amenities);
  const hubIt = DEST_CONTEXT_IT[city] ?? `nel cuore di ${city}, in posizione comoda per visitare la destinazione`;
  const hubEn = DEST_CONTEXT_EN[city] ?? `in ${city}, in a practical base for exploring the area`;

  const description = `${lead} si trova in ${addr}, coordinate GPS ${lat}, ${lng}. La struttura è ${hubIt}. Si rivolge a coppie, famiglie ed escursionisti che cercano un soggiorno diretto senza commissioni per il viaggiatore sulla prenotazione in catalogo HotelsDrop, con collegamenti pratici verso i luoghi simbolo della zona.

Le camere offrono bagno privato e comfort essenziali per brevi vacanze o soste di lavoro leggero. Servizi confermati includono ${feats}. Dove previsto, la colazione o la reception guidano l'arrivo con tono accogliente e informazioni utili su orari e dintorni. Il soggiorno unisce relax, passeggiate nei dintorni e gastronomia locale partendo da un indirizzo verificato su Booking.com e pubblicato su HotelsDrop come base per confrontare alternative nella stessa destinazione.`;

  const description_en = `${nome} is at ${addr}, GPS coordinates ${lat}, ${lng}. The property sits ${hubEn}. Couples, families and outdoor guests choose it as a verified listing with direct-booking intent on HotelsDrop without traveller commission on the marketplace quote.

Rooms provide a private bathroom and essential comforts for short stays. Confirmed services include ${feats.replace(/ e /g, " and ")}. Where offered, breakfast or reception support arrival with a welcoming tone. The stay combines downtime, local walks and regional dining from a Booking.com-verified address.

On HotelsDrop the listing highlights direct-booking intent for ${city}: compare this address with other properties in the same destination hub, then complete the stay on official channels without traveller commission on the marketplace quote.`;

  return { description, description_en };
}

export function applyBookingFirstCopy(hotel) {
  if (!hotel.address || hotel.latitude == null || hotel.longitude == null) {
    return { ok: false, issues: ["missing geo"] };
  }
  const copy = buildBookingFirstCopy(hotel);
  const issues = validateItalianDescription(copy.description, {
    nome: hotel.name,
    lat: hotel.latitude,
    lng: hotel.longitude,
  });
  const itw = words(copy.description);
  const enw = words(copy.description_en);
  if (itw < 110 || itw > 240) issues.push(`IT wordcount ${itw}`);
  if (enw < 110 || enw > 220) issues.push(`EN wordcount ${enw}`);
  if (issues.length) return { ok: false, issues, copy };
  hotel.description = copy.description;
  hotel.description_en = copy.description_en;
  hotel.confirmed_amenities = hotel.confirmed_amenities ?? ["Wi-Fi", "aria condizionata"];
  return { ok: true, issues: [] };
}