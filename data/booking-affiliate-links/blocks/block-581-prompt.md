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

## Batch 581 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Cascina Teitòt
- **id:** `de692bb9-dd4a-4e22-af48-b2a56d503b7c`
- **source:** onboarding
- **slug:** `agriturismo-cascina-teitot-scalenghe`
- **città:** Scalenghe
- **indirizzo:** Cascina Teitotto, 1, 10060 Scalenghe TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-teitot-scalenghe
- **sito:** https://www.facebook.com/cascinateitot
- **Google Maps:** https://maps.google.com/?cid=8784728333122190286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-teitot-scalenghe.it.html

### 2. Agriturismo La Natura
- **id:** `dbe47469-45b6-409d-87f2-afd718b98c9b`
- **source:** onboarding
- **slug:** `agriturismo-la-natura-scalenghe`
- **città:** Scalenghe
- **indirizzo:** Via Benne dei Murisenghi, 8, 10060 Scalenghe TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-natura-scalenghe
- **sito:** https://www.agriturismolanatura.it/
- **Google Maps:** https://maps.google.com/?cid=17627597465903178306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-natura-scalenghe.it.html

### 3. Agriturismo BOSCO DEL FRACASSO
- **id:** `812c4724-d19e-471e-a4bf-6066b29c9019`
- **source:** onboarding
- **slug:** `agriturismo-bosco-del-fracasso-scandiano`
- **città:** Scandiano
- **indirizzo:** Via Bosco del Fracasso, 20, 42019 Scandiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bosco-del-fracasso-scandiano
- **sito:** http://www.boscodelfracasso.com/
- **Google Maps:** https://maps.google.com/?cid=15593680692393000172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bosco-del-fracasso-scandiano.it.html

### 4. Agriturismo Il Brugnolo
- **id:** `06a65d1d-40cf-44bc-b249-fe4e77a43b33`
- **source:** onboarding
- **slug:** `agriturismo-il-brugnolo-scandiano`
- **città:** Scandiano
- **indirizzo:** Via Sabatini, 10, 42019 Scandiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-brugnolo-scandiano
- **sito:** http://www.ilbrugnolo.it/
- **Google Maps:** https://maps.google.com/?cid=6652119105207097910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-brugnolo-scandiano.it.html

### 5. Boiardo Hotel
- **id:** `dce0e35d-cc6f-455a-854b-e3a8e937cd83`
- **source:** onboarding
- **slug:** `boiardo-hotel-scandiano`
- **città:** Scandiano
- **indirizzo:** Via Pedemontana, 6, 42019 Scandiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boiardo-hotel-scandiano
- **sito:** http://www.boiardohotel.com/
- **Google Maps:** https://maps.google.com/?cid=17725879722470647249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boiardo-hotel-scandiano.it.html

### 6. La casa nel bosco
- **id:** `efbc09e7-e440-4c58-a310-1a066d1cdd92`
- **source:** onboarding
- **slug:** `la-casa-nel-bosco-scandiano`
- **città:** Scandiano
- **indirizzo:** Via Cà Signori, 26, 42019 Scandiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-bosco-scandiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5018954664743984988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-bosco-scandiano.it.html

### 7. Pianderna Agriwellness
- **id:** `a110e981-cf9a-439c-acc9-cf4cb987fddd`
- **source:** onboarding
- **slug:** `pianderna-agriwellness-scandiano`
- **città:** Scandiano
- **indirizzo:** Via Pianderna, 9, 42019 Scandiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pianderna-agriwellness-scandiano
- **sito:** https://www.pianderna.it/it/
- **Google Maps:** https://maps.google.com/?cid=5231092094902102852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pianderna-agriwellness-scandiano.it.html

### 8. B&B La Casa dei Nonni
- **id:** `0312b190-2aa3-4123-9ad9-6e3d9b57e6b7`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-nonni-scanno`
- **città:** Scanno
- **indirizzo:** Vico 2 Strada Silla, 1, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-nonni-scanno
- **sito:** https://beb.it/lacasadeinonniscanno
- **Google Maps:** https://maps.google.com/?cid=9057901185616890282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-nonni-scanno.it.html

### 9. Grotta Dei Colombi
- **id:** `4ac5befa-71a7-4499-b1cc-9844721f4e3c`
- **source:** onboarding
- **slug:** `grotta-dei-colombi-scanno`
- **città:** Scanno
- **indirizzo:** Viale dei Caduti, 64, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grotta-dei-colombi-scanno
- **sito:** https://www.grottadeicolombi.it/
- **Google Maps:** https://maps.google.com/?cid=3654698874097269049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grotta-dei-colombi-scanno.it.html

### 10. Hotel Acquevive
- **id:** `ad77b857-de76-4ef2-ba0a-cdd375231537`
- **source:** onboarding
- **slug:** `hotel-acquevive-scanno`
- **città:** Scanno
- **indirizzo:** Via Circumlacuale, 1, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acquevive-scanno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4791823603077767379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acquevive-scanno.it.html

### 11. Hotel Garni del Lago
- **id:** `93e9f8ba-83fc-4519-b94c-0e8a347b465a`
- **source:** onboarding
- **slug:** `hotel-garni-del-lago-scanno`
- **città:** Scanno
- **indirizzo:** Viale del Lago, 202, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-del-lago-scanno
- **sito:** https://hotelgarnidellago.it/
- **Google Maps:** https://maps.google.com/?cid=3910727385985282459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-del-lago-scanno.it.html

### 12. Hotel Nilde
- **id:** `5a88e14f-6728-49b0-ae69-63d8c9eda0d6`
- **source:** onboarding
- **slug:** `hotel-nilde-scanno`
- **città:** Scanno
- **indirizzo:** Viale del Lago, 101, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nilde-scanno
- **sito:** http://www.hotelnilde.it/
- **Google Maps:** https://maps.google.com/?cid=16822432008654452209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nilde-scanno.it.html

### 13. Hotel Roma
- **id:** `cf17c6b2-7507-40de-87d7-30a56026d714`
- **source:** onboarding
- **slug:** `hotel-roma-scanno`
- **città:** Scanno
- **indirizzo:** Viale della Pineta, 6, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-scanno
- **sito:** http://www.hotelromascanno.it/
- **Google Maps:** https://maps.google.com/?cid=8054618897211927518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-scanno.it.html

### 14. Scanno b&b ristorante Antica Dimora Fuori Le Mura.
- **id:** `40db3a59-8dd9-41af-9620-0940160c0d09`
- **source:** onboarding
- **slug:** `scanno-b-b-ristorante-antica-dimora-fuori-le-mur-scanno`
- **città:** Scanno
- **indirizzo:** Via Don Bosco, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scanno-b-b-ristorante-antica-dimora-fuori-le-mur-scanno
- **sito:** http://scanno.anticadimorascanno.it/
- **Google Maps:** https://maps.google.com/?cid=8462491432856946916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scanno-b-b-ristorante-antica-dimora-fuori-le-mur-scanno.it.html

### 15. Trattoria Il Rifugio del Lupo - Scanno
- **id:** `866922c2-8b3a-46bf-b291-5bd58af4c48c`
- **source:** onboarding
- **slug:** `trattoria-il-rifugio-del-lupo-scanno-scanno`
- **città:** Scanno
- **indirizzo:** SR479, 67038 Scanno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-il-rifugio-del-lupo-scanno-scanno
- **sito:** https://www.instagram.com/ilrifugiodelluposcanno
- **Google Maps:** https://maps.google.com/?cid=14248771408007047737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-il-rifugio-del-lupo-scanno-scanno.it.html

### 16. B&B Miravalle Scanzorosciate BG: 2 camere, terrazzo panoramico vista colline Moscato, cantina eventi.CIN:IT016194C1CHPXAOEP
- **id:** `98a6c2f8-da62-4505-bee3-55ad3ea9e18f`
- **source:** onboarding
- **slug:** `b-b-miravalle-scanzorosciate-bg-2-camere-terrazz-scanzorosciate`
- **città:** Scanzorosciate
- **indirizzo:** Via Sporla, 21, 24020 Scanzorosciate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miravalle-scanzorosciate-bg-2-camere-terrazz-scanzorosciate
- **sito:** http://www.bbmiravalle.it/
- **Google Maps:** https://maps.google.com/?cid=16630827793830723971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miravalle-scanzorosciate-bg-2-camere-terrazz-scanzorosciate.it.html

### 17. Casa Tua
- **id:** `c4e7b1ff-34cd-4045-b3bb-984ead77f2f5`
- **source:** onboarding
- **slug:** `casa-tua-scanzorosciate`
- **città:** Scanzorosciate
- **indirizzo:** Via G. Marconi, 12, 24020 Scanzorosciate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-tua-scanzorosciate
- **sito:** https://www.hotelsitaloweb.com/casa-tua/
- **Google Maps:** https://maps.google.com/?cid=16160862735198238067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-tua-scanzorosciate.it.html

### 18. Hotel San Rocco
- **id:** `c3109512-6deb-4b48-943c-47f149eae185`
- **source:** onboarding
- **slug:** `hotel-san-rocco-scanzorosciate`
- **città:** Scanzorosciate
- **indirizzo:** Via F. Martinengo Colleoni, 18, 24020 Scanzorosciate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-rocco-scanzorosciate
- **sito:** http://www.sanroccohotel.it/en/contatti-perhome/
- **Google Maps:** https://maps.google.com/?cid=15295615881613823799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-rocco-scanzorosciate.it.html

### 19. Rooms Villa Bergamo Airport
- **id:** `8f9acd43-8e73-4055-9f03-acd5e6c8914e`
- **source:** onboarding
- **slug:** `rooms-villa-bergamo-airport-scanzorosciate`
- **città:** Scanzorosciate
- **indirizzo:** Via Roma, 6, 24020 Scanzorosciate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-villa-bergamo-airport-scanzorosciate
- **sito:** https://bb-villa-bergamo-airport.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=12394364023598994460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-villa-bergamo-airport-scanzorosciate.it.html

### 20. The Flower Garden - Bed & Breakfast con piscina Bergamo
- **id:** `83e5f785-bcaa-4fb6-8026-70376ecdfd4b`
- **source:** onboarding
- **slug:** `the-flower-garden-bed-breakfast-con-piscina-berg-scanzorosciate`
- **città:** Scanzorosciate
- **indirizzo:** Via C. Quarti, 20, 24020 Scanzorosciate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-flower-garden-bed-breakfast-con-piscina-berg-scanzorosciate
- **sito:** http://www.theflowergarden.it/
- **Google Maps:** https://maps.google.com/?cid=16901302544882116459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-flower-garden-bed-breakfast-con-piscina-berg-scanzorosciate.it.html

### 21. B&B il Borgo
- **id:** `37fc37d1-1a9d-401e-b0df-46684237560a`
- **source:** onboarding
- **slug:** `b-b-il-borgo-scapoli`
- **città:** Scapoli
- **indirizzo:** Via Buonconsiglio, 30, 86070 Scapoli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-scapoli
- **sito:** http://www.bebilborgo.com/
- **Google Maps:** https://maps.google.com/?cid=1932377788724809494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-scapoli.it.html

### 22. Camping Village Mugello Verde
- **id:** `30e280ec-47f9-4048-81e5-efed58dff5c8`
- **source:** onboarding
- **slug:** `camping-village-mugello-verde-scarperia-e-san-piero`
- **città:** Scarperia e San Piero
- **indirizzo:** Via Massorondinaio, 39, 50038 Scarperia e San Piero FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-village-mugello-verde-scarperia-e-san-piero
- **sito:** https://www.campingmugelloverde.com/
- **Google Maps:** https://maps.google.com/?cid=4504435614787544888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-village-mugello-verde-scarperia-e-san-piero.it.html

### 23. Il Nido di Gabbiano
- **id:** `faf73816-14be-47e2-b955-35c0f4fb3bc8`
- **source:** onboarding
- **slug:** `il-nido-di-gabbiano-scarperia-e-san-piero`
- **città:** Scarperia e San Piero
- **indirizzo:** Via di Gabbiano, 15, 50038 Scarperia e San Piero FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-di-gabbiano-scarperia-e-san-piero
- **sito:** http://www.ilnidodigabbiano.com/
- **Google Maps:** https://maps.google.com/?cid=17686303779236282023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-di-gabbiano-scarperia-e-san-piero.it.html

### 24. Poggio dei Medici Toscana
- **id:** `dc03ea00-98cc-4ff1-b1bb-c37b84671252`
- **source:** onboarding
- **slug:** `poggio-dei-medici-toscana-scarperia-e-san-piero`
- **città:** Scarperia e San Piero
- **indirizzo:** Via di S. Gavino, 27, 50038 Scarperia e San Piero FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-dei-medici-toscana-scarperia-e-san-piero
- **sito:** https://www.golfpoggiodeimedici.com/
- **Google Maps:** https://maps.google.com/?cid=16942657227453200862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-dei-medici-toscana-scarperia-e-san-piero.it.html

### 25. Residence Mugello Resort
- **id:** `3838a646-36db-4a57-8d49-e1d1c9c8a3dd`
- **source:** onboarding
- **slug:** `residence-mugello-resort-scarperia-e-san-piero`
- **città:** Scarperia e San Piero
- **indirizzo:** Via Fratelli Cervi, 16, 50038 Scarperia e San Piero FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-mugello-resort-scarperia-e-san-piero
- **sito:** https://www.residencemugello.it/
- **Google Maps:** https://maps.google.com/?cid=2123337614689206105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-mugello-resort-scarperia-e-san-piero.it.html

### 26. Tenuta Le Tre Virtù - Rooms & Organic Wine
- **id:** `bfa87d43-a1a0-4b6a-8c35-e7ff584c8e4d`
- **source:** onboarding
- **slug:** `tenuta-le-tre-virtu-rooms-organic-wine-scarperia-e-san-piero`
- **città:** Scarperia e San Piero
- **indirizzo:** Località Lucigliano, 13, 50037 Scarperia e San Piero FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-le-tre-virtu-rooms-organic-wine-scarperia-e-san-piero
- **sito:** https://www.tenutaletrevirtu.it/
- **Google Maps:** https://maps.google.com/?cid=6667309629223841991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-le-tre-virtu-rooms-organic-wine-scarperia-e-san-piero.it.html

### 27. LA PINETA Hotel Ristorante
- **id:** `a40198e0-29dd-492c-949d-1847ae7d0ba5`
- **source:** onboarding
- **slug:** `la-pineta-hotel-ristorante-cantiano`
- **città:** Scheggia e Pascelupo
- **indirizzo:** Localita' Monte Calvario, 40, 06027 Scheggia e Pascelupo PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pineta-hotel-ristorante-cantiano
- **sito:** https://rentit.cyou/pineta-rooms-eb4wkl
- **Google Maps:** https://maps.google.com/?cid=416379442788919056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pineta-hotel-ristorante-cantiano.it.html

### 28. Torre del Nera Albergo Diffuso & Spa
- **id:** `eea76af3-3495-4a83-a9af-4299a05ac1e0`
- **source:** onboarding
- **slug:** `torre-del-nera-albergo-diffuso-spa-arrone`
- **città:** Scheggino
- **indirizzo:** Via di Borgo, 72, 06040 Scheggino PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-del-nera-albergo-diffuso-spa-arrone
- **sito:** http://torredelnera.it/
- **Google Maps:** https://maps.google.com/?cid=255971484822416013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-del-nera-albergo-diffuso-spa-arrone.it.html

### 29. Agriturismo Al-Marnich - Lago di Como
- **id:** `6c70bfc4-25ad-4f10-909a-0586943379dd`
- **source:** onboarding
- **slug:** `agriturismo-al-marnich-lago-di-como-schignano`
- **città:** Schignano
- **indirizzo:** Località Marnico, 8, 22020 Schignano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-marnich-lago-di-como-schignano
- **sito:** https://www.agriturismo-como.bio/
- **Google Maps:** https://maps.google.com/?cid=634080025246696026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-marnich-lago-di-como-schignano.it.html

### 30. Le Camere di Mario
- **id:** `70694446-67a5-42ef-a2fe-899b92a8b3b0`
- **source:** onboarding
- **slug:** `le-camere-di-mario-calenzano`
- **città:** Schignano
- **indirizzo:** Vaiano PO IT, Via Emilio Bertini, 27, 59021 Schignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-mario-calenzano
- **sito:** https://www.lecameredimario.it/
- **Google Maps:** https://maps.google.com/?cid=8943159419901038801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-mario-calenzano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
