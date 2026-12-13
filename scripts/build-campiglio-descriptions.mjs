/**
 * Genera e valida copy SEO IT/EN per i 10 hotel di Madonna di Campiglio.
 *   node scripts/build-campiglio-descriptions.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { validateItalianDescription } from "./lib/seo-description-prompt.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA = resolve(__dirname, "../data/madonna-di-campiglio-hotels.json");

function words(t) {
  return t.trim().split(/\s+/).filter(Boolean).length;
}

const COPY = {
  "DV Chalet Boutique Hotel & Spa": {
    description: `Il DV Chalet Boutique Hotel & Spa si trova in Via Castelletto Inferiore, 10, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2234582, 10.8256159. L'hotel appartiene all'hub partner Madonna di Campiglio, nel cuore delle Dolomiti di Brenta in Trentino: da qui si raggiungono Piazza Brenta Alta, la funivia di Monte Spinale e i sentieri verso le cascate di Vallesinella. La formula adults only si rivolge a coppie che cercano una base raccolta sulla Skirama Dolomiti, con accesso al Parco Naturale Adamello Brenta e alle piste del comprensorio.

Le camere e le suite hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa e piscina coperta, oltre al parcheggio. La colazione è prevista nella formula di soggiorno. Il soggiorno combina sci, camminate e relax senza allontanarsi dal centro del paese e dagli impianti di risalita.`,
    description_en: `DV Chalet Boutique Hotel & Spa is on Via Castelletto Inferiore 10 in Madonna di Campiglio, Trentino, GPS 46.2234582, 10.8256159. The adults-only boutique hotel sits in the Madonna di Campiglio hub, close to Piazza Brenta Alta, the Monte Spinale gondola and walking paths toward the Vallesinella waterfalls. Couples use it as a base for the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms and suites have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, indoor pool and parking. Breakfast is part of the stay formula. The property suits guests who want skiing, walking and wellness without leaving the village.`,
  },
  "Hotel Chalet Del Sogno": {
    description: `L'Hotel Chalet Del Sogno si trova in Via Spinale, 37b, 38086 Madonna di Campiglio (TN), coordinate GPS 46.228058, 10.829772. La struttura è nell'hub partner Madonna di Campiglio, a ridosso della funivia di Monte Spinale, con Piazza Brenta Alta e i sentieri per le cascate di Vallesinella a breve distanza. Il chalet Relais & Châteaux si rivolge a coppie e ospiti che cercano un soggiorno di alto livello sulle Dolomiti di Brenta, con accesso alla Skirama e al Parco Naturale Adamello Brenta.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa e piscina. La colazione è prevista nella formula di soggiorno. La posizione conviene a chi vuole raggiungere piste, laghetto e centro paese a piedi, senza dipendere dall'auto per gli spostamenti quotidiani.`,
    description_en: `Hotel Chalet Del Sogno is on Via Spinale 37b in Madonna di Campiglio, Trentino, GPS 46.228058, 10.829772. The Relais & Châteaux chalet sits in the Madonna di Campiglio hub, by the Monte Spinale gondola and a short walk from Piazza Brenta Alta and trails toward the Vallesinella waterfalls. Couples use it as a base for the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa and pool. Breakfast is part of the stay formula. The location suits guests who want to reach the slopes, the village lake and the centre on foot.`,
  },
  "Hotel Lorenzetti": {
    description: `L'Hotel Lorenzetti si trova in Viale Dolomiti di Brenta, 119, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2153719, 10.8227914. L'hotel appartiene all'hub partner Madonna di Campiglio, sul viale che scende verso il Parco Naturale Adamello Brenta: da qui si raggiungono le cascate di Vallesinella, Piazza Brenta Alta e gli impianti di Monte Spinale. La struttura si rivolge a coppie e famiglie che cercano una base tranquilla, un poco distante dal centro, con accesso alle piste della Skirama Dolomiti.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa, piscina coperta e parcheggio. La colazione è prevista nella formula di soggiorno. Il soggiorno combina sci, camminate nel parco e relax, con collegamento al paese e agli impianti.`,
    description_en: `Hotel Lorenzetti is on Viale Dolomiti di Brenta 119 in Madonna di Campiglio, Trentino, GPS 46.2153719, 10.8227914. The hotel sits in the Madonna di Campiglio hub on the road toward the Adamello Brenta Nature Park, with access to the Vallesinella waterfalls, Piazza Brenta Alta and the Monte Spinale lifts. Couples and families use it as a quieter base still linked to the Skirama Dolomiti slopes.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, indoor pool and parking. Breakfast is part of the stay formula. The stay combines skiing, park walks and wellness, with a link to the village and the lifts.`,
  },
  "Cerana Relax Hotel": {
    description: `Il Cerana Relax Hotel si trova in Via Fevri, 16, 38086 Madonna di Campiglio (TN), coordinate GPS 46.227642, 10.830277. L'hotel appartiene all'hub partner Madonna di Campiglio, a pochi passi dalla funivia di Monte Spinale e dal centro: Piazza Brenta Alta, il laghetto del paese e i sentieri verso le cascate di Vallesinella restano a breve distanza. La struttura si rivolge a coppie e famiglie che cercano una base vicino agli impianti della Skirama Dolomiti e al Parco Naturale Adamello Brenta.

Le camere e le suite hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa e piscina. La colazione è prevista nella formula di soggiorno. La posizione conviene a sciatori che vogliono arrivare in hotel con gli sci e a chi esplora il paese a piedi.`,
    description_en: `Cerana Relax Hotel is on Via Fevri 16 in Madonna di Campiglio, Trentino, GPS 46.227642, 10.830277. The hotel sits in the Madonna di Campiglio hub, close to the Monte Spinale gondola, Piazza Brenta Alta, the village lake and trails toward the Vallesinella waterfalls. Couples and families use it as a base next to the Skirama Dolomiti lifts and the Adamello Brenta Nature Park.

Rooms and suites have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa and pool. Breakfast is part of the stay formula. The location suits skiers who want a short walk to the lifts and guests exploring the village on foot.`,
  },
  "Hotel Spinale": {
    description: `L'Hotel Spinale si trova in Via Monte Spinale, 39, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2281828, 10.8288953. L'hotel cinque stelle appartiene all'hub partner Madonna di Campiglio, affacciato sul laghetto e alla partenza della cabinovia Spinale, con Piazza Brenta Alta e i sentieri per le cascate di Vallesinella a breve distanza. La struttura si rivolge a coppie e ospiti che cercano un soggiorno di alto livello sulle Dolomiti di Brenta, con accesso alla Skirama e al Parco Naturale Adamello Brenta.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa, piscina e parcheggio in garage. La colazione è prevista nella formula di soggiorno. La posizione conviene a chi vuole raggiungere piste e centro paese a piedi, senza dipendere dall'auto.`,
    description_en: `Hotel Spinale is on Via Monte Spinale 39 in Madonna di Campiglio, Trentino, GPS 46.2281828, 10.8288953. The five-star hotel sits in the Madonna di Campiglio hub, facing the village lake at the Spinale gondola, a short walk from Piazza Brenta Alta and trails toward the Vallesinella waterfalls. Couples use it as a base for the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, pool and garage parking. Breakfast is part of the stay formula. The location suits guests who want to reach the slopes and the centre on foot.`,
  },
  "TH Golf Hotel": {
    description: `Il TH Golf Hotel si trova in Via Cima Tosa, 3, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2397382, 10.8374609. L'hotel storico appartiene all'hub partner Madonna di Campiglio, a Campo Carlo Magno, con partenza impianti a pochi metri, il campo da golf e il collegamento verso Piazza Brenta Alta, Monte Spinale e i sentieri del Parco Naturale Adamello Brenta. La struttura si rivolge a coppie, famiglie e sciatori che cercano una base ski-in sulle piste della Skirama Dolomiti.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa, piscina coperta, campo da golf e parcheggio. La colazione è prevista nella formula di soggiorno. Il soggiorno combina sci, golf estivo e camminate sull'altopiano di Campo Carlo Magno.`,
    description_en: `TH Golf Hotel is on Via Cima Tosa 3 in Madonna di Campiglio, Trentino, GPS 46.2397382, 10.8374609. The historic hotel sits in the Madonna di Campiglio hub at Campo Carlo Magno, with lift access from the grounds, a golf course and links toward Piazza Brenta Alta, Monte Spinale and the Adamello Brenta Nature Park. Couples, families and skiers use it as a ski-in base on the Skirama Dolomiti slopes.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, indoor pool, golf course and parking. Breakfast is part of the stay formula. The stay combines skiing, summer golf and walks on the Campo Carlo Magno plateau.`,
  },
  "Hotel Bertelli": {
    description: `L'Hotel Bertelli si trova in Via Cima Tosa, 80, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2348274, 10.8243285. L'hotel appartiene all'hub partner Madonna di Campiglio, tra Pradalago e il centro: da qui si raggiungono Piazza Brenta Alta, gli impianti di Pradalago e Monte Spinale e i sentieri verso le cascate di Vallesinella. La struttura si rivolge a coppie e gourmet che cercano una base sulla Skirama Dolomiti, con accesso al Parco Naturale Adamello Brenta.

Le camere e le suite hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa, piscina e parcheggio. La colazione è prevista nella formula di soggiorno. Il soggiorno combina sci, camminate e cucina di territorio, a distanza breve dal centro del paese.`,
    description_en: `Hotel Bertelli is on Via Cima Tosa 80 in Madonna di Campiglio, Trentino, GPS 46.2348274, 10.8243285. The hotel sits in the Madonna di Campiglio hub between Pradalago and the centre, with access to Piazza Brenta Alta, the Pradalago and Monte Spinale lifts and trails toward the Vallesinella waterfalls. Couples and food-focused guests use it as a base on the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms and suites have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, pool and parking. Breakfast is part of the stay formula. The stay combines skiing, walking and regional dining a short distance from the village centre.`,
  },
  "Savoia Palace Hotel": {
    description: `Il Savoia Palace Hotel si trova in Viale Dolomiti di Brenta, 18, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2296494, 10.8263563. L'hotel appartiene all'hub partner Madonna di Campiglio, in posizione centrale rispetto a Piazza Brenta Alta, al laghetto, alla funivia di Monte Spinale e ai sentieri verso le cascate di Vallesinella. La struttura si rivolge a coppie e famiglie che cercano una base nel cuore del paese, con accesso alla Skirama Dolomiti e al Parco Naturale Adamello Brenta.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante e spa. La colazione è prevista nella formula di soggiorno. La posizione conviene a chi vuole muoversi a piedi tra negozi, impianti e passeggiate, senza dipendere dall'auto per gli spostamenti quotidiani.`,
    description_en: `Savoia Palace Hotel is on Viale Dolomiti di Brenta 18 in Madonna di Campiglio, Trentino, GPS 46.2296494, 10.8263563. The hotel sits in the Madonna di Campiglio hub, central to Piazza Brenta Alta, the village lake, the Monte Spinale gondola and trails toward the Vallesinella waterfalls. Couples and families use it as a base in the village, with access to the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant and spa. Breakfast is part of the stay formula. The location suits guests who want to walk to shops, lifts and promenades without relying on a car.`,
  },
  "Style Hotel Grifone": {
    description: `Lo Style Hotel Grifone si trova in Via Vallesinella, 7, 38086 Madonna di Campiglio (TN), coordinate GPS 46.224894, 10.828188. L'hotel appartiene all'hub partner Madonna di Campiglio, sul versante verso le cascate di Vallesinella, con Piazza Brenta Alta, la funivia di Monte Spinale e il Parco Naturale Adamello Brenta a breve distanza. La struttura quattro stelle si rivolge a coppie e famiglie che cercano una base sulla Skirama Dolomiti, con servizi anche per i bambini.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa, piscina e servizio navetta. La colazione è prevista nella formula di soggiorno. Il soggiorno combina sci, trekking verso Vallesinella e relax, con collegamento al centro del paese.`,
    description_en: `Style Hotel Grifone is on Via Vallesinella 7 in Madonna di Campiglio, Trentino, GPS 46.224894, 10.828188. The four-star hotel sits in the Madonna di Campiglio hub on the side toward the Vallesinella waterfalls, with Piazza Brenta Alta, the Monte Spinale gondola and the Adamello Brenta Nature Park nearby. Couples and families use it as a base on the Skirama Dolomiti slopes, with services also suited to children.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa, pool and shuttle. Breakfast is part of the stay formula. The stay combines skiing, walks toward Vallesinella and wellness, with a link to the village centre.`,
  },
  "Design Oberosler Hotel": {
    description: `Il Design Oberosler Hotel si trova in Via Monte Spinale, 27, 38086 Madonna di Campiglio (TN), coordinate GPS 46.2289844, 10.8291592. L'hotel appartiene all'hub partner Madonna di Campiglio, a pochi passi dagli impianti di Monte Spinale e dal centro: Piazza Brenta Alta, il laghetto e i sentieri verso le cascate di Vallesinella restano a breve distanza. La struttura si rivolge a coppie e sciatori che cercano una base sulla Skirama Dolomiti, con accesso al Parco Naturale Adamello Brenta.

Le camere hanno bagno privato e Wi-Fi. In hotel sono confermati ristorante, spa e piscina. La colazione è prevista nella formula di soggiorno. La posizione conviene a chi vuole lasciare l'auto e muoversi a piedi tra piste, centro paese e area benessere.`,
    description_en: `Design Oberosler Hotel is on Via Monte Spinale 27 in Madonna di Campiglio, Trentino, GPS 46.2289844, 10.8291592. The hotel sits in the Madonna di Campiglio hub, a short walk from the Monte Spinale lifts, Piazza Brenta Alta, the village lake and trails toward the Vallesinella waterfalls. Couples and skiers use it as a base on the Skirama Dolomiti slopes and the Adamello Brenta Nature Park.

Rooms have a private bathroom and Wi-Fi. Confirmed facilities include a restaurant, spa and pool. Breakfast is part of the stay formula. The location suits guests who want to leave the car and walk between the slopes, the centre and the wellness area.`,
  },
};

const raw = JSON.parse(readFileSync(DATA, "utf8"));
let fail = 0;
for (const hotel of raw.hotels) {
  const copy = COPY[hotel.name];
  if (!copy) {
    console.error("Manca copy per", hotel.name);
    fail++;
    continue;
  }
  const issues = validateItalianDescription(copy.description, {
    nome: hotel.name,
    lat: hotel.latitude,
    lng: hotel.longitude,
  });
  const itw = words(copy.description);
  const enw = words(copy.description_en);
  console.log(`${hotel.name}: IT ${itw} parole, EN ${enw} parole`, issues.length ? issues : "OK");
  if (issues.length) fail++;
  if (enw < 110 || enw > 200) {
    console.warn("  EN wordcount fuori 110-200");
  }
  hotel.description = copy.description;
  hotel.description_en = copy.description_en;
}
if (fail) process.exit(1);
writeFileSync(DATA, `${JSON.stringify(raw, null, 2)}\n`);
console.log("descrizioni OK →", DATA);
