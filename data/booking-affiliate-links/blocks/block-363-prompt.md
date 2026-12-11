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

## Batch 363 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. In Riva Al Lago
- **id:** `e5194880-afe8-4a3b-b99f-8af5a88798d4`
- **source:** onboarding
- **slug:** `in-riva-al-lago-como`
- **città:** Como
- **indirizzo:** Via Benedetto e Antonio Maria Crespi, 4, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-riva-al-lago-como
- **sito:** http://www.inrivaallago.com/
- **Google Maps:** https://maps.google.com/?cid=11978846706520844445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-riva-al-lago-como.it.html

### 2. L'O Hotel
- **id:** `275ec472-a3bb-4955-86f0-fa932070ac15`
- **source:** onboarding
- **slug:** `l-o-hotel-como`
- **città:** Como
- **indirizzo:** Via Alessandro Manzoni, 16, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-o-hotel-como
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2260398676380099618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-o-hotel-como.it.html

### 3. La Locanda dell'Oca Bianca
- **id:** `6a3f4c1c-f0a2-4aea-80a5-089f6ba58923`
- **source:** onboarding
- **slug:** `la-locanda-dell-oca-bianca-como`
- **città:** Como
- **indirizzo:** Via Canturina, 251, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dell-oca-bianca-como
- **sito:** https://www.hotelocabianca.it/
- **Google Maps:** https://maps.google.com/?cid=9732292818003495621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dell-oca-bianca-como.it.html

### 4. Le Stanze del Lago Suites&Pool
- **id:** `a60e2f30-4a8c-4b26-9d6b-f5504a86ed13`
- **source:** onboarding
- **slug:** `le-stanze-del-lago-suites-pool-como`
- **città:** Como
- **indirizzo:** Via Francesco Crispi, 10, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-del-lago-suites-pool-como
- **sito:** http://www.lestanzedellago.com/
- **Google Maps:** https://maps.google.com/?cid=5559414282682228355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-del-lago-suites-pool-como.it.html

### 5. Mimesis 11 - Boutique Hotel
- **id:** `3f4c9a35-a575-407a-91c4-ca7e185ffcd6`
- **source:** onboarding
- **slug:** `mimesis-11-boutique-hotel-como`
- **città:** Como
- **indirizzo:** Piazza Alcide de Gasperi, 12, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mimesis-11-boutique-hotel-como
- **sito:** https://www.mimesis11.com/
- **Google Maps:** https://maps.google.com/?cid=8462220544601135025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mimesis-11-boutique-hotel-como.it.html

### 6. My Italy Selection | Agriturismo Italy | Agriturismo Tuscany
- **id:** `59f068dc-71a3-4db3-a884-763ee21e439f`
- **source:** onboarding
- **slug:** `my-italy-selection-agriturismo-italy-agriturismo-como`
- **città:** Como
- **indirizzo:** P.za Cacciatori delle Alpi, 2, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-italy-selection-agriturismo-italy-agriturismo-como
- **sito:** https://www.myitalyselection.com/
- **Google Maps:** https://maps.google.com/?cid=231662601833637744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-italy-selection-agriturismo-italy-agriturismo-como.it.html

### 7. Palazzo Albricci Peregrini luxury hotel - key michelin 2026
- **id:** `6a7aadff-b331-4e4a-ba9c-d9741c8ca3ed`
- **source:** onboarding
- **slug:** `palazzo-albricci-peregrini-luxury-hotel-key-mich-como`
- **città:** Como
- **indirizzo:** Via Giuseppe Rovelli, 28, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-albricci-peregrini-luxury-hotel-key-mich-como
- **sito:** https://palazzoalbricciperegrini.it/
- **Google Maps:** https://maps.google.com/?cid=16967837761198164167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-albricci-peregrini-luxury-hotel-key-mich-como.it.html

### 8. SantAgata Bed & Breakfast - Como
- **id:** `bc1eaf3b-5ba5-4bd7-aeb3-4964b15045e4`
- **source:** onboarding
- **slug:** `santagata-bed-breakfast-como-como`
- **città:** Como
- **indirizzo:** Via Francesco Petrarca, 24, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santagata-bed-breakfast-como-como
- **sito:** https://santagatacomo.com/
- **Google Maps:** https://maps.google.com/?cid=11626214788182314569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santagata-bed-breakfast-como-como.it.html

### 9. Suites & Atelier Lake Como
- **id:** `6dea15c9-a440-4080-bde1-300b26762600`
- **source:** onboarding
- **slug:** `suites-atelier-lake-como-como`
- **città:** Como
- **indirizzo:** Via Coloniola, 39, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suites-atelier-lake-como-como
- **sito:** https://suiteslakecomo.com/en/
- **Google Maps:** https://maps.google.com/?cid=9183567093213205217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suites-atelier-lake-como-como.it.html

### 10. The Convo Como Lake
- **id:** `b115df73-de1a-4957-80e4-3ac9338bff0d`
- **source:** onboarding
- **slug:** `the-convo-como-lake-como`
- **città:** Como
- **indirizzo:** Via Coloniola, 8/10, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-convo-como-lake-como
- **sito:** https://hotels.cloudbeds.com/reservation/5DhQ1a
- **Google Maps:** https://maps.google.com/?cid=5317031830093729340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-convo-como-lake-como.it.html

### 11. Victoria Rooms
- **id:** `f45b8218-6381-4f7f-a818-339d33ca5a4c`
- **source:** onboarding
- **slug:** `victoria-rooms-como`
- **città:** Como
- **indirizzo:** V.le Innocenzo XI, 75, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victoria-rooms-como
- **sito:** https://www.booking.com/hotel/it/victoria-royal-garden-holiday-home.it.html
- **Google Maps:** https://maps.google.com/?cid=8945254849978054565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victoria-rooms-como.it.html

### 12. Villa Scalabrini Como
- **id:** `51967427-32a0-47f6-94ef-76a2c0484f09`
- **source:** onboarding
- **slug:** `villa-scalabrini-como-como`
- **città:** Como
- **indirizzo:** Via G. B. Scalabrini, 19, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-scalabrini-como-como
- **sito:** https://www.villascalabrinicomo.it/
- **Google Maps:** https://maps.google.com/?cid=11746649928889775186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-scalabrini-como-como.it.html

### 13. Agriturismo Le Carovane
- **id:** `e43efb1e-8761-4bb8-a127-4520ca600f1d`
- **source:** onboarding
- **slug:** `agriturismo-le-carovane-compiano`
- **città:** Compiano
- **indirizzo:** Loc. Bertoli, 43053 Compiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-carovane-compiano
- **sito:** http://www.carovane.com/
- **Google Maps:** https://maps.google.com/?cid=18099670163872522618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-carovane-compiano.it.html

### 14. B&B Ca' Del Duca
- **id:** `d1aa115f-d44e-473f-bb20-eaafef07a438`
- **source:** onboarding
- **slug:** `b-b-ca-del-duca-compiano`
- **città:** Compiano
- **indirizzo:** Località Barbigarezza, 2, 43053 Compiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-del-duca-compiano
- **sito:** https://www.bedandbreakfastcadelduca.it/
- **Google Maps:** https://maps.google.com/?cid=11919037408090445009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-del-duca-compiano.it.html

### 15. Tolasudolsa Rooms, Breakfast & Mountain Bike
- **id:** `e0d9d737-0a8e-42ed-8f15-971adf9ec0c7`
- **source:** hotel
- **slug:** `tolasudolsa-rooms-breakfast-mountain-bike-compiano`
- **città:** Compiano
- **indirizzo:** Località Sambuceto, 208, 43053 Compiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tolasudolsa-rooms-breakfast-mountain-bike-compiano
- **sito:** —
- **Google Maps:** https://goo.gl/maps/fKVbALVSKv12
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tolasudolsa-rooms-breakfast-mountain-bike-compiano.it.html

### 16. Bed & Breakfast Nettuno
- **id:** `da7dc543-2c9c-429a-a279-0a280ac5eae3`
- **source:** onboarding
- **slug:** `bed-breakfast-nettuno-comun-nuovo`
- **città:** Comun Nuovo
- **indirizzo:** Via Roma, 5, 24040 Comun Nuovo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-nettuno-comun-nuovo
- **sito:** https://bbnettunobergamo.top/
- **Google Maps:** https://maps.google.com/?cid=16334307431249402614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-nettuno-comun-nuovo.it.html

### 17. Affittacamere Galiè
- **id:** `16e5be17-352c-437a-b72e-bda7451b65c9`
- **source:** onboarding
- **slug:** `affittacamere-galie-amandola`
- **città:** Comunanza
- **indirizzo:** Strada Provinciale 187, 6, 63087 Comunanza AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-galie-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3524545297205499778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-galie-amandola.it.html

### 18. Ristorante Hotel da Roverino
- **id:** `8b5d7476-cc6d-42ae-8964-cb6a3140ca71`
- **source:** onboarding
- **slug:** `ristorante-hotel-da-roverino-amandola`
- **città:** Comunanza
- **indirizzo:** Via Ascoli, 10, 63087 Comunanza AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-da-roverino-amandola
- **sito:** https://www.ristoranteroverino.it/
- **Google Maps:** https://maps.google.com/?cid=1056045172514199386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-da-roverino-amandola.it.html

### 19. Villa Montegenco B&B
- **id:** `d3dd538c-39af-4521-97fb-f57b06324bfb`
- **source:** onboarding
- **slug:** `villa-montegenco-b-b-amandola`
- **città:** Comunanza
- **indirizzo:** Contrada Montegenco, 1, 63087 Comunanza AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-montegenco-b-b-amandola
- **sito:** https://shorturl.at/fpCCx
- **Google Maps:** https://maps.google.com/?cid=10143061645875040694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-montegenco-b-b-amandola.it.html

### 20. I Due Orfici
- **id:** `1e15cfa6-7bad-4a8f-b67e-f2d56e6b27f8`
- **source:** onboarding
- **slug:** `i-due-orfici-argenta`
- **città:** Cona
- **indirizzo:** Via Comacchio, 1051, 44123 Cona FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-due-orfici-argenta
- **sito:** http://www.i2orficicona.it/
- **Google Maps:** https://maps.google.com/?cid=911532577798843248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-due-orfici-argenta.it.html

### 21. Monastero Santa Rosa Hotel & Spa
- **id:** `cd7c03b1-a17e-4254-8594-8eca242d06cc`
- **source:** onboarding
- **slug:** `monastero-santa-rosa-conca-dei-marini`
- **città:** Conca dei Marini
- **indirizzo:** Via Roma, 2, 84010 Conca dei Marini (SA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-santa-rosa-conca-dei-marini
- **sito:** https://www.monasterosantarosa.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Monastero%20Santa%20Rosa%20Hotel%20%26%20Spa%2040.623611%2014.571944
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-santa-rosa-conca-dei-marini.it.html

### 22. Agriturismo Il Leone della Torre
- **id:** `1029f16e-e662-40f1-aa03-b2f767d61641`
- **source:** onboarding
- **slug:** `agriturismo-il-leone-della-torre-concamarise`
- **città:** Concamarise
- **indirizzo:** Via Fondo, 2, 37050 Concamarise VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-leone-della-torre-concamarise
- **sito:** https://agriturismoilleonedellatorre.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=6348013570956698402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-leone-della-torre-concamarise.it.html

### 23. Brindavan Country House
- **id:** `a5dc6c50-e116-4b5c-b191-8e3416013f41`
- **source:** onboarding
- **slug:** `brindavan-country-house-concerviano`
- **città:** Concerviano
- **indirizzo:** SP30, N° 18, 02020 Concerviano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brindavan-country-house-concerviano
- **sito:** https://casolarebrindavan.com/
- **Google Maps:** https://maps.google.com/?cid=7005449709446855821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brindavan-country-house-concerviano.it.html

### 24. Bed and Breakfast La Pieve
- **id:** `8b793a02-812e-446c-a2be-d52033c98e04`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-pieve-concesio`
- **città:** Concesio
- **indirizzo:** Via Antonio Gramsci, 33, 25062 Concesio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-pieve-concesio
- **sito:** http://lapieve.bs.it/benvenuto-chiama-3934173810
- **Google Maps:** https://maps.google.com/?cid=12424940013546351514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-pieve-concesio.it.html

### 25. Agriturismo La Camilla
- **id:** `a8056a14-8ffd-4088-ad84-d231d2b67c15`
- **source:** onboarding
- **slug:** `agriturismo-la-camilla-concorezzo`
- **città:** Concorezzo
- **indirizzo:** Via Dante, 267, 20863 Concorezzo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-camilla-concorezzo
- **sito:** http://www.lacamilla.it/
- **Google Maps:** https://maps.google.com/?cid=18190207396962214029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-camilla-concorezzo.it.html

### 26. Euro Hotel Residence
- **id:** `b4b186c3-db6a-493f-8fc5-4689f397e765`
- **source:** onboarding
- **slug:** `euro-hotel-residence-concorezzo`
- **città:** Concorezzo
- **indirizzo:** Via Monza, 27, 20863 Concorezzo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/euro-hotel-residence-concorezzo
- **sito:** http://www.eurohotelresidence.it/
- **Google Maps:** https://maps.google.com/?cid=9891477870806458351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/euro-hotel-residence-concorezzo.it.html

### 27. B&B"Dal Conte"
- **id:** `b50b4fd4-3e16-4101-9864-926825d74495`
- **source:** onboarding
- **slug:** `b-b-dal-conte-condove`
- **città:** Condove
- **indirizzo:** Via degli Orti, 6, 10055 Condove TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-conte-condove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8392621400950969439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-conte-condove.it.html

### 28. B&B HOTEL Eurorest Conegliano
- **id:** `093a2182-4e4f-49b1-97d8-9051f5b66613`
- **source:** onboarding
- **slug:** `b-b-hotel-eurorest-conegliano-caneva`
- **città:** Conegliano
- **indirizzo:** Viale Italia, 329, 31015 Conegliano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-eurorest-conegliano-caneva
- **sito:** https://www.hotel-bb.com/it/hotel/eurorest-conegliano?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=9941760092411913058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-eurorest-conegliano-caneva.it.html

### 29. Hotel Cristallo
- **id:** `47bb978e-647d-4a96-a764-644efaf34ec4`
- **source:** onboarding
- **slug:** `hotel-cristallo-caneva`
- **città:** Conegliano
- **indirizzo:** Via G. Mazzini, 45, 31015 Conegliano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-caneva
- **sito:** http://www.hotelcristalloconegliano.it/
- **Google Maps:** https://maps.google.com/?cid=4800686784817129493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-caneva.it.html

### 30. Wyndham Garden Conegliano
- **id:** `865bdf4a-e606-4c29-b4ac-861f9822e5d8`
- **source:** onboarding
- **slug:** `wyndham-garden-conegliano-caneva`
- **città:** Conegliano
- **indirizzo:** Via Angelo Parrilla, 1, 31015 Conegliano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wyndham-garden-conegliano-caneva
- **sito:** https://www.wyndhamhotels.com/wyndham-garden/conegliano-italy/wyndham-garden-conegliano/overview?CID=LC:46q62bu8edfbx3y:60018&iata=00093796
- **Google Maps:** https://maps.google.com/?cid=14881592219926634514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wyndham-garden-conegliano-caneva.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
