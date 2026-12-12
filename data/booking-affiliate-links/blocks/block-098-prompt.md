# Gemini — URL Booking.com per strutture HotelsDrop

Sei un ricercatore accurato. Per ogni struttura italiana nell’elenco devi trovare la **pagina ufficiale dell’hotel su Booking.com** (dominio `booking.com` o `www.booking.com`).

## Regole

1. **Output:** JSON array; ogni elemento: `id` (UUID da input), `booking_com_url` (string o `null`), opzionale `booking_match_note`.
2. **URL pulito:** solo schema + host + path fino a `.html` (es. `https://www.booking.com/hotel/it/nome-struttura-citta.it.html`). **Niente** query `aid`, `label`, `sid`, `checkin`, ecc.
3. **Match:** stesso nome commerciale (tollera B&B, Rooms, Hotel) e stessa città/indirizzo. In caso di dubbio → `null` e nota (es. "omonimo a Milano").
4. **Non inventare:** se non c’è listing Booking verificabile → `null`.
5. **Non usare** solo l’ipotesi `booking_url_guess`: va **verificata** su Booking (o fonte affidabile).
6. Lingua path Italia: preferisci `/hotel/it/...` quando esiste.

## Esempio riga output

```json
{
  "id": "142be37a-7cb5-4485-a0fe-9198d0511980",
  "booking_com_url": "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html",
  "booking_match_note": "Via Caprera 20, Reggio Calabria"
}
```

Dopo il batch, l’agente HotelsDrop userà CJ API (Link Search + Evergreen) per creare i deep link affiliati e salvarli per slug.

## Batch 098 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Palazzo Ciotti Ascoli Piceno
- **id:** `6b3187f0-deb1-4aa4-b42f-b24756277ec2`
- **source:** onboarding
- **slug:** `hotel-palazzo-ciotti-ascoli-piceno-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Piazza Arringo, 49, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-ciotti-ascoli-piceno-ascoli-piceno
- **sito:** https://palazzociotti.it/
- **Google Maps:** https://maps.google.com/?cid=2805385498298356402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-ciotti-ascoli-piceno-ascoli-piceno.it.html

### 2. Hotel Palazzo Guiderocchi
- **id:** `db804c12-a15b-4b96-89c6-454cac726b7d`
- **source:** onboarding
- **slug:** `hotel-palazzo-guiderocchi-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Via Cesare Battisti, 3, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-guiderocchi-acquasanta-terme
- **sito:** http://www.hotelguiderocchi.it/
- **Google Maps:** https://maps.google.com/?cid=13032829623143940998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-guiderocchi-acquasanta-terme.it.html

### 3. Hotel Pennile
- **id:** `d536179e-ed41-43e9-95ec-ebad58ae93a3`
- **source:** onboarding
- **slug:** `hotel-pennile-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Gaetano Spalvieri, 13/A, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pennile-ascoli-piceno
- **sito:** https://www.hotelpennile.it/
- **Google Maps:** https://maps.google.com/?cid=9988714243549465720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pennile-ascoli-piceno.it.html

### 4. Hotel Ristorante Clodi
- **id:** `8d8a5340-659d-4a12-8ff2-d3400fa030bd`
- **source:** onboarding
- **slug:** `hotel-ristorante-clodi-ancarano`
- **città:** Ascoli Piceno
- **indirizzo:** Via dei Peschi, 64, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-clodi-ancarano
- **sito:** http://www.hotelclodi.it/
- **Google Maps:** https://maps.google.com/?cid=17316892802848424626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-clodi-ancarano.it.html

### 5. Luxury B&B '700
- **id:** `45d4b03f-5532-454f-81e5-1691a020bb57`
- **source:** onboarding
- **slug:** `luxury-b-b-700-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via dei Soderini, 10, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-b-b-700-ascoli-piceno
- **sito:** http://www.bedandbreakfast700.it/
- **Google Maps:** https://maps.google.com/?cid=15371071079829374882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-b-b-700-ascoli-piceno.it.html

### 6. Mirea's Rooms
- **id:** `a09a1f7e-0ad1-439b-a50d-e96c471a1b2f`
- **source:** onboarding
- **slug:** `mirea-s-rooms-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via dei Ciclamini, 6, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirea-s-rooms-ascoli-piceno
- **sito:** https://www.booking.com/hotel/it/affittacamere-mirea.it.html?label=gen173nr-1DCAsocUITYWZmaXR0YWNhbWVyZS1taXJlYUgUWARocYgBAZgBFLgBGMgBDNgBA-gBAfgBA4gCAagCBLgC2OSKmwbAAgHSAiQ4OTViZGQ0ZC0xZDdiLTQ0ZjAtODYyNS1kNTIyNTljOWQ5Y2XYAgTgAgE&sid=cf196d0c4ee2815d99a9fcc9f383676f&dist=0&group_adults=2&group_children=0&keep_landing=1&no_rooms=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=17870293781688572625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirea-s-rooms-ascoli-piceno.it.html

### 7. Nella Torre Bed & Breakfast
- **id:** `dbe322c1-4928-477a-84df-b526ee0e98f8`
- **source:** onboarding
- **slug:** `nella-torre-bed-breakfast-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Via Delle Donne, 10, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nella-torre-bed-breakfast-acquasanta-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16991768926422524653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nella-torre-bed-breakfast-acquasanta-terme.it.html

### 8. Palazzo dei Mercanti - Dimora Storica
- **id:** `db68cbb4-fed7-42b2-a5e7-7916ff4a94f1`
- **source:** onboarding
- **slug:** `palazzo-dei-mercanti-dimora-storica-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Corso Trento e Trieste, 35, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-dei-mercanti-dimora-storica-acquasanta-terme
- **sito:** http://www.palazzodeimercanti.it/
- **Google Maps:** https://maps.google.com/?cid=1277812867052386189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-dei-mercanti-dimora-storica-acquasanta-terme.it.html

### 9. Porta della musa
- **id:** `66075175-11d7-4c86-81c7-106290e89fd5`
- **source:** onboarding
- **slug:** `porta-della-musa-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Corso V. Emanuele, 13, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-della-musa-ascoli-piceno
- **sito:** http://www.portadellamusacasavacanze.it/
- **Google Maps:** https://maps.google.com/?cid=6877610676422785237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-della-musa-ascoli-piceno.it.html

### 10. Residence gli Ulivi
- **id:** `14e5583b-f99f-4cc9-8ccc-29935f0fc641`
- **source:** onboarding
- **slug:** `residence-gli-ulivi-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Viale dei Mutilati e Invalidi del Lavoro, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-gli-ulivi-ascoli-piceno
- **sito:** https://www.residencegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=6095469344216016268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-gli-ulivi-ascoli-piceno.it.html

### 11. Residenza dei Capitani
- **id:** `509d5ae4-8144-4feb-98b0-0ba85f65322f`
- **source:** onboarding
- **slug:** `residenza-dei-capitani-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Piazza del Popolo ingresso, Via dei Tibaldeschi, 5, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-dei-capitani-acquasanta-terme
- **sito:** http://www.residenzadeicapitani.it/
- **Google Maps:** https://maps.google.com/?cid=11536789629411044491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-dei-capitani-acquasanta-terme.it.html

### 12. B&B Alla Corte del Duca
- **id:** `08144b7b-fcbb-4626-ab2e-0d300abcdfe8`
- **source:** onboarding
- **slug:** `b-b-alla-corte-del-duca-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Via Massimo D'Azeglio, 8, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-corte-del-duca-ascoli-satriano
- **sito:** http://www.allacortedelduca.it/
- **Google Maps:** https://maps.google.com/?cid=798372533742380478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-corte-del-duca-ascoli-satriano.it.html

### 13. B&B La casa al Castello
- **id:** `98d4141a-d1d4-4ac9-b7f9-d42a75451d4e`
- **source:** onboarding
- **slug:** `b-b-la-casa-al-castello-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Vico Appulo, 12, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-al-castello-ascoli-satriano
- **sito:** http://www.lacasaalcastello.it/
- **Google Maps:** https://maps.google.com/?cid=5494055001721667634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-al-castello-ascoli-satriano.it.html

### 14. B&B Torre Covino
- **id:** `e16c8ec7-4fe2-42ea-983d-5bd0c0a61e94`
- **source:** onboarding
- **slug:** `b-b-torre-covino-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Via T. Covino, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-covino-ascoli-satriano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3810836399439309439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-covino-ascoli-satriano.it.html

### 15. FORESTERIA DEL BORGO ANTICO
- **id:** `fea6767d-cbf5-4247-a649-04cd213f681f`
- **source:** onboarding
- **slug:** `foresteria-del-borgo-antico-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Largo Castello, 10, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-del-borgo-antico-ascoli-satriano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7673582182450185643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-del-borgo-antico-ascoli-satriano.it.html

### 16. Le Stanze del Castello b&b
- **id:** `f50f9f06-584b-4ffe-9f0a-053095cc1b46`
- **source:** onboarding
- **slug:** `le-stanze-del-castello-b-b-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Via Castello, 43, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-del-castello-b-b-ascoli-satriano
- **sito:** https://staynow.eu/le-stanze-del-castello-bnb-ascoli-satriano/
- **Google Maps:** https://maps.google.com/?cid=12386598440333006372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-del-castello-b-b-ascoli-satriano.it.html

### 17. Residence Affittacamere The Big Family
- **id:** `a3760759-56bf-47d5-ab24-e80a97899030`
- **source:** onboarding
- **slug:** `residence-affittacamere-the-big-family-ascoli-satriano`
- **città:** Ascoli Satriano
- **indirizzo:** Via Ortanova, 6A, 71022 Ascoli Satriano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-affittacamere-the-big-family-ascoli-satriano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8861974068135037188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-affittacamere-the-big-family-ascoli-satriano.it.html

### 18. Agriturismo Le Cascine
- **id:** `25c85403-1a07-47bf-8e86-c56a45d28974`
- **source:** onboarding
- **slug:** `agriturismo-le-cascine-ascrea`
- **città:** Ascrea
- **indirizzo:** Località Campigliano Via Rio, 02020 Castel di Tora RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-cascine-ascrea
- **sito:** http://www.lecascineagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=18192098398280520599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-cascine-ascrea.it.html

### 19. B&B La Casetta sul Lago
- **id:** `6d64437e-bc69-43eb-a8dd-f5079511505d`
- **source:** onboarding
- **slug:** `b-b-la-casetta-sul-lago-ascrea`
- **città:** Ascrea
- **indirizzo:** Piazza Borghese, 8, 02020 Colle di Tora RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-sul-lago-ascrea
- **sito:** https://hotelstays.eu/amp-italy
- **Google Maps:** https://maps.google.com/?cid=16397313676684880401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-sul-lago-ascrea.it.html

### 20. C'era Una Volta Guest House Affittacamere
- **id:** `a4634469-52fe-479e-9bb7-24191ace49cd`
- **source:** onboarding
- **slug:** `c-era-una-volta-guest-house-affittacamere-ascrea`
- **città:** Ascrea
- **indirizzo:** Località Vaecorte, SNC, 02020 Colle di Tora RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-era-una-volta-guest-house-affittacamere-ascrea
- **sito:** https://www.ceraunavolta-lagodelturano.it/dove-dormire-bnb/
- **Google Maps:** https://maps.google.com/?cid=4706489827756229591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-era-una-volta-guest-house-affittacamere-ascrea.it.html

### 21. Hotel Ristorante Bar Turano
- **id:** `ecfb3408-20f0-4999-9825-f4c09ccb7312`
- **source:** onboarding
- **slug:** `hotel-ristorante-bar-turano-ascrea`
- **città:** Ascrea
- **indirizzo:** Via Turanense, 50, 02020 Castel di Tora RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bar-turano-ascrea
- **sito:** http://www.hotelturano.it/
- **Google Maps:** https://maps.google.com/?cid=7028728726120434646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bar-turano-ascrea.it.html

### 22. La Tenuta Resort Agricolo
- **id:** `233ce1a0-6447-40c8-94c2-91ee7ac65844`
- **source:** onboarding
- **slug:** `la-tenuta-resort-agricolo-ascrea`
- **città:** Ascrea
- **indirizzo:** Loc Valle snc, Fraz, 02030 Collelungo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tenuta-resort-agricolo-ascrea
- **sito:** http://www.latenuta.org/
- **Google Maps:** https://maps.google.com/?cid=7724339872225745704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tenuta-resort-agricolo-ascrea.it.html

### 23. Turano Resort
- **id:** `dac06f68-40a3-4b41-8e3b-7cf0a34b1226`
- **source:** onboarding
- **slug:** `turano-resort-ascrea`
- **città:** Ascrea
- **indirizzo:** Via Parodi, 93, 02020 Colle di Tora RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turano-resort-ascrea
- **sito:** http://www.turanoresort.it/
- **Google Maps:** https://maps.google.com/?cid=10107004658729568903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turano-resort-ascrea.it.html

### 24. Albergo Al Laghetto
- **id:** `e2212091-e7dc-46f7-856e-2679e90440e6`
- **source:** onboarding
- **slug:** `albergo-al-laghetto-asiago`
- **città:** Asiago
- **indirizzo:** Via Mulche, 61, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-laghetto-asiago
- **sito:** http://www.albergolaghettoasiago.it/
- **Google Maps:** https://maps.google.com/?cid=199984570433148733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-laghetto-asiago.it.html

### 25. Albergo Garnì Rendola
- **id:** `6f49fd0f-20df-4149-8035-17b895bd6800`
- **source:** onboarding
- **slug:** `albergo-garni-rendola-asiago`
- **città:** Asiago
- **indirizzo:** Via Rendola, 41, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garni-rendola-asiago
- **sito:** http://albergorendola.it/
- **Google Maps:** https://maps.google.com/?cid=7085218913108906215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garni-rendola-asiago.it.html

### 26. Albergo Rutzer
- **id:** `7d4677c5-6fd3-4380-8556-f533f4c1d54f`
- **source:** onboarding
- **slug:** `albergo-rutzer-asiago`
- **città:** Asiago
- **indirizzo:** Via Berga, 130, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rutzer-asiago
- **sito:** http://www.rutzer.com/
- **Google Maps:** https://maps.google.com/?cid=10689011004236228365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rutzer-asiago.it.html

### 27. Albergo Speranza
- **id:** `dff283cc-b8dd-4ba0-8575-8b60c5bb0e14`
- **source:** onboarding
- **slug:** `albergo-speranza-asiago`
- **città:** Asiago
- **indirizzo:** Via Patrioti, 21, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-speranza-asiago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11890760339078198039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-speranza-asiago.it.html

### 28. Asiago Sporting Hotel & SPA
- **id:** `a93a4c42-c21f-4f6d-9793-0e2a0e64a03a`
- **source:** onboarding
- **slug:** `asiago-sporting-hotel-spa-asiago`
- **città:** Asiago
- **indirizzo:** Corso IV Novembre, 77, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asiago-sporting-hotel-spa-asiago
- **sito:** http://www.asiagosporting.com/
- **Google Maps:** https://maps.google.com/?cid=15329806985482172800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asiago-sporting-hotel-spa-asiago.it.html

### 29. B&B Asiago Keple
- **id:** `99e04529-a103-4922-b0b7-d96781107f4e`
- **source:** onboarding
- **slug:** `b-b-asiago-keple-asiago`
- **città:** Asiago
- **indirizzo:** Via Jacopo Scajaro, 6, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-asiago-keple-asiago
- **sito:** https://www.keple.it/it/b-b/
- **Google Maps:** https://maps.google.com/?cid=11416786095411541990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-asiago-keple-asiago.it.html

### 30. B&B Happy Days Asiago
- **id:** `062c1b32-927a-4df1-8df6-42ea637b7c9a`
- **source:** onboarding
- **slug:** `b-b-happy-days-asiago-asiago`
- **città:** Asiago
- **indirizzo:** Via IV Novembre, 22, 36010 Mezzaselva VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-happy-days-asiago-asiago
- **sito:** http://www.bbhappydays.it/
- **Google Maps:** https://maps.google.com/?cid=2934748350296447947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-happy-days-asiago-asiago.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
