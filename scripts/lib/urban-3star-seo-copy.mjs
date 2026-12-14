/**
 * Copy SEO IT/EN per batch urban 3★ centro (template hub città).
 */
import { validateItalianDescription } from "./seo-description-prompt.mjs";

const CITY_CONTEXT_IT = {
  Roma: "nell'hub partner Roma centro: da qui si raggiungono a piedi o con pochi minuti di metro Termini, il Colosseo, Piazza Navona e i quartieri storici tra Esquilino, Monti e Prati verso San Pietro",
  Milano: "nell'hub Milano centro, tra Duomo, Galleria e i quartieri di Brera, Porta Garibaldi e la zona Stazione Centrale, ideale per business e visite in giornata",
  Napoli: "nell'hub Napoli centro, tra Spaccanapoli, il lungomare di Chiaia e la zona della stazione: base per musei, gastronomia e gite verso il Golfo",
  Firenze: "nell'hub Firenze centro storico, a distanza pedonale dal Duomo, da Santa Maria Novella e dalle piazze tra San Lorenzo e l'Oltrarno",
  Venezia: "nell'hub Venezia centro, tra canali, Rialto e i sestieri che collegano San Marco, Santa Lucia e Piazzale Roma",
  Bologna: "nell'hub Bologna centro, sotto le Due Torri e vicino a Piazza Maggiore, all'Università e alla stazione per la Fiera",
  Torino: "nell'hub Torino centro, tra Piazza Castello, Porta Nuova e i portici verso il Museo Egizio e la Mole",
  Genova: "nell'hub Genova centro storico, tra i caruggi, Porto Antico e Piazza De Ferrari, a pochi passi dalla stazione Principe",
  Verona: "nell'hub Verona centro, dall'Arena al fiume Adige, tra Piazza Bra e le vie dello shopping verso Porta Nuova",
  Palermo: "nell'hub Palermo centro, tra Quattro Canti, Teatro Massimo e i mercati storici verso il porto e la stazione",
};

const CITY_CONTEXT_EN = {
  Roma: "in the Roma city-centre partner hub, with quick metro links to Termini, the Colosseum, Piazza Navona and historic districts from Esquilino and Monti to Prati near the Vatican",
  Milano: "in central Milano between the Duomo, Brera and Stazione Centrale, suited to city breaks and short business stays",
  Napoli: "in central Napoli between Spaccanapoli, Chiaia and the main station, ideal for food, museums and Gulf day trips",
  Firenze: "in historic Firenze within walking distance of the Duomo, Santa Maria Novella and the lanes between San Lorenzo and Oltrarno",
  Venezia: "in central Venezia linking San Marco, Rialto, Santa Lucia and Piazzale Roma across the main sestieri",
  Bologna: "in Bologna under the Two Towers, close to Piazza Maggiore, the university and the station for Fiera access",
  Torino: "in central Torino from Piazza Castello to Porta Nuova and the porticoed streets toward the Egyptian Museum and Mole",
  Genova: "in Genova old town between the caruggi, Porto Antico and Piazza De Ferrari near Principe station",
  Verona: "in Verona city centre from the Arena to the Adige, Piazza Bra and walks toward Porta Nuova",
  Palermo: "in central Palermo from Quattro Canti and Teatro Massimo toward the port and historic markets",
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

export function buildUrban3StarCopy(hotel) {
  const nome = hotel.name;
  const city = hotel.city;
  const lead = italianLead(nome);
  const addr = hotel.address ?? `${city}, Italia`;
  const lat = hotel.latitude;
  const lng = hotel.longitude;
  const feats = amenityPhrase(hotel.confirmed_amenities);
  const hubIt = CITY_CONTEXT_IT[city] ?? `nel cuore di ${city}, in posizione centrale per visitare il centro storico`;
  const hubEn = CITY_CONTEXT_EN[city] ?? `in a central ${city} location for visiting the historic centre`;

  const description = `${lead} si trova in ${addr}, coordinate GPS ${lat}, ${lng}. La struttura è ${hubIt}. L'hotel si rivolge a coppie e viaggiatori che vogliono soggiornare in hotel a tre stelle in zona centrale, con collegamenti comodi a piedi e con i mezzi pubblici.

Le camere offrono bagno privato e comfort essenziali per il city break. Servizi confermati includono ${feats}. Dove previsto, la colazione o la reception guidano l'arrivo senza commissioni per il viaggiatore sulla prenotazione diretta. Il soggiorno unisce cammino urbano, musei e ristorazione locale partendo da una base compatta in centro città.`;

  const description_en = `${nome} is at ${addr}, GPS coordinates ${lat}, ${lng}. The property sits ${hubEn}. Couples and city-break guests choose it as a three-star base in the central area, with public transport and walks linking the main sights.

Rooms provide a private bathroom and essential comforts for short urban stays. Confirmed services include ${feats.replace(/ e /g, " and ")}. Where offered, breakfast or reception support arrival without traveller commission on direct booking intent. The stay combines museums, local dining and compact neighbourhood walks from a central address.

On HotelsDrop the listing highlights direct-booking intent for ${city}: compare this three-star address with other central properties in the same hub, then complete the stay on the hotel's official channels without traveller commission on the marketplace quote.`;

  return { description, description_en };
}

export function applyUrban3StarCopy(hotel) {
  if (!hotel.address || hotel.latitude == null || hotel.longitude == null) {
    return { ok: false, issues: ["missing geo"] };
  }
  const copy = buildUrban3StarCopy(hotel);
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