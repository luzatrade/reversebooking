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

## Batch 418 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Dimora Morelli
- **id:** `36e1e6f3-cde3-47ab-bb5c-1b659034ef0a`
- **source:** onboarding
- **slug:** `b-b-dimora-morelli-cantiano`
- **città:** Gubbio
- **indirizzo:** Via del Bottagnone, 36, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-morelli-cantiano
- **sito:** http://www.dimoramorelli.it/
- **Google Maps:** https://maps.google.com/?cid=4243724942907679122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-morelli-cantiano.it.html

### 2. Castello Cortevecchio Gubbio Umbria
- **id:** `911de007-e0d9-430b-aded-2cf3f6fe6b3e`
- **source:** onboarding
- **slug:** `castello-cortevecchio-gubbio-umbria-cantiano`
- **città:** Gubbio
- **indirizzo:** Localita' Nogna, 09, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-cortevecchio-gubbio-umbria-cantiano
- **sito:** https://www.castellocortevecchio.it/
- **Google Maps:** https://maps.google.com/?cid=16069783813698894461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-cortevecchio-gubbio-umbria-cantiano.it.html

### 3. Civico 10
- **id:** `5a55af02-78b6-4eaa-a2a5-fffcc4069f4e`
- **source:** onboarding
- **slug:** `civico-10-cantiano`
- **città:** Gubbio
- **indirizzo:** Via Del Camignano, 10, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-10-cantiano
- **sito:** http://www.civico10.it/
- **Google Maps:** https://maps.google.com/?cid=6919557465862039529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-10-cantiano.it.html

### 4. Hotel La Rocca
- **id:** `6885ae5c-c14e-4345-b4df-e537eeb5f6b4`
- **source:** onboarding
- **slug:** `hotel-la-rocca-cantiano`
- **città:** Gubbio
- **indirizzo:** Via Monte Ingino, 15, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-rocca-cantiano
- **sito:** http://www.laroccahotel.net/
- **Google Maps:** https://maps.google.com/?cid=14315061437859270981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-rocca-cantiano.it.html

### 5. Hotel San Marco Gubbio
- **id:** `c1a4314a-ddb7-42ae-b4cb-fe70354e8a63`
- **source:** onboarding
- **slug:** `hotel-san-marco-gubbio-cantiano`
- **città:** Gubbio
- **indirizzo:** Via Campo di Marte, 2, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-gubbio-cantiano
- **sito:** http://www.hotelsanmarcogubbio.com/
- **Google Maps:** https://maps.google.com/?cid=4933088934230256079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-gubbio-cantiano.it.html

### 6. L'Inferno di Dante Gubbio B&B
- **id:** `464a2243-0f13-456f-91da-a8776d9d208d`
- **source:** onboarding
- **slug:** `l-inferno-di-dante-gubbio-b-b-cantiano`
- **città:** Gubbio
- **indirizzo:** Via Gioia, 13, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-inferno-di-dante-gubbio-b-b-cantiano
- **sito:** https://providerstay.com/linferno-di-dante-gubbio
- **Google Maps:** https://maps.google.com/?cid=689949579730599730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-inferno-di-dante-gubbio-b-b-cantiano.it.html

### 7. B&B Babay
- **id:** `e7f9c443-5ba6-4ad5-962a-6246571f3651`
- **source:** onboarding
- **slug:** `b-b-babay-guspini`
- **città:** Guspini
- **indirizzo:** SD IT, Via G. Carducci, 94, 09036 Guspini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-babay-guspini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2647290200043349534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-babay-guspini.it.html

### 8. B&B La Genuina
- **id:** `357faa43-87ea-40f3-8305-492bad7e07bf`
- **source:** onboarding
- **slug:** `b-b-la-genuina-guspini`
- **città:** Guspini
- **indirizzo:** Via G.Mazzini, 29, 09036 Guspini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-genuina-guspini
- **sito:** https://www.booking.com/hotel/it/la-genuina-b-amp-b.en-gb.html?aid=396451
- **Google Maps:** https://maps.google.com/?cid=16190871820492437738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-genuina-guspini.it.html

### 9. B&B/Affittacamere Ba.Lù.
- **id:** `1e1058c8-7aeb-4cd7-b259-1aa89df2823b`
- **source:** onboarding
- **slug:** `b-b-affittacamere-ba-lu-guspini`
- **città:** Guspini
- **indirizzo:** Via Gioacchino Rossini, 1/3, 09036 Guspini CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-affittacamere-ba-lu-guspini
- **sito:** https://www.hotelscheck-in.com/balusudsardegna/it/
- **Google Maps:** https://maps.google.com/?cid=17775926787845083764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-affittacamere-ba-lu-guspini.it.html

### 10. Hotel Tarthesh
- **id:** `6f5f7ac9-55de-47ee-a3f1-bb4af9b48d74`
- **source:** onboarding
- **slug:** `hotel-tarthesh-guspini`
- **città:** Guspini
- **indirizzo:** Via Parigi, snc, 09036 Guspini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tarthesh-guspini
- **sito:** http://www.tartheshotel.com/
- **Google Maps:** https://maps.google.com/?cid=3731077790107571710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tarthesh-guspini.it.html

### 11. Sa Rocca Sport & Resort
- **id:** `9b185b2d-3aee-420a-9926-dadb49fac9e7`
- **source:** onboarding
- **slug:** `sa-rocca-sport-resort-guspini`
- **città:** Guspini
- **indirizzo:** Strada Statale 196 di Villacidro, 09036 Guspini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-rocca-sport-resort-guspini
- **sito:** http://www.sarocca.it/
- **Google Maps:** https://maps.google.com/?cid=1558665112682601292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-rocca-sport-resort-guspini.it.html

### 12. Albergo Meuble Pomaro
- **id:** `f3fce87a-0fdd-4c3c-bf4d-eae81f1af87a`
- **source:** onboarding
- **slug:** `albergo-meuble-pomaro-gussago`
- **città:** Gussago
- **indirizzo:** Via Staffoli, 2, 25064 Gussago BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-meuble-pomaro-gussago
- **sito:** http://www.albergopomaro.com/
- **Google Maps:** https://maps.google.com/?cid=10806480116662104419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-meuble-pomaro-gussago.it.html

### 13. B & B Campanì
- **id:** `eedf90ff-50e5-47cd-8787-fbaef6f8035c`
- **source:** onboarding
- **slug:** `b-b-campani-gussago`
- **città:** Gussago
- **indirizzo:** Via G. Cesare Abba, 6, 25064 Gussago BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campani-gussago
- **sito:** http://www.bebcampani.com/
- **Google Maps:** https://maps.google.com/?cid=8921666884832542461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campani-gussago.it.html

### 14. Hotel ZaZa Houston Museum District
- **id:** `9536f24b-7540-4190-b0c2-3d4b2b25a42c`
- **source:** onboarding
- **slug:** `hotel-zaza-houston-museum-district-houston-2`
- **città:** Houston
- **indirizzo:** 5701 Main St, Houston, TX 77005
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zaza-houston-museum-district-houston-2
- **sito:** https://www.hotelzaza.com/houston-museum-district?utm_campaign=Google%20My%20Business&utm_source=google&utm_medium=Local%20Search
- **Google Maps:** https://maps.google.com/?cid=14488678104356982155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zaza-houston-museum-district-houston-2.it.html

### 15. The Post Oak Hotel at Uptown Houston
- **id:** `79f9f7ea-05ef-406f-9998-400e9996e0db`
- **source:** onboarding
- **slug:** `the-post-oak-hotel-at-uptown-houston-houston-2`
- **città:** Houston
- **indirizzo:** 1600 W Loop S, Houston, TX 77027
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-post-oak-hotel-at-uptown-houston-houston-2
- **sito:** https://www.thepostoakhotel.com/
- **Google Maps:** https://maps.google.com/?cid=18381786620594854798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-post-oak-hotel-at-uptown-houston-houston-2.it.html

### 16. B&B Il castello di Denisa
- **id:** `b410b139-8b5b-49b6-9ea7-d964aa31e790`
- **source:** onboarding
- **slug:** `b-b-il-castello-di-denisa-idro`
- **città:** Idro
- **indirizzo:** Via Castello, 4, 25074 Idro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-castello-di-denisa-idro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3490056767252743499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-castello-di-denisa-idro.it.html

### 17. B&B le rose località coste 2 idro bs
- **id:** `86e31020-360e-48d1-82f1-229a39f18b7e`
- **source:** onboarding
- **slug:** `b-b-le-rose-localita-coste-2-idro-bs-idro`
- **città:** Idro
- **indirizzo:** Località Coste, 2, 25074 Idro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-rose-localita-coste-2-idro-bs-idro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4198965690737995569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-rose-localita-coste-2-idro-bs-idro.it.html

### 18. Casa Paola
- **id:** `29e3b5c8-af48-4fb8-a6db-7b940915742f`
- **source:** onboarding
- **slug:** `casa-paola-idro`
- **città:** Idro
- **indirizzo:** CRV s.r.l, Via Sasse, 40, 25074 Idro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-paola-idro
- **sito:** https://www.lakeidro.com/
- **Google Maps:** https://maps.google.com/?cid=883728768227807592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-paola-idro.it.html

### 19. Sportcamping & Glamping Resort Rio Vantone
- **id:** `af078415-feb7-4c6c-87e3-28279713f3f7`
- **source:** onboarding
- **slug:** `sportcamping-glamping-resort-rio-vantone-idro`
- **città:** Idro
- **indirizzo:** Via Vantone, 45, 25074 Idro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sportcamping-glamping-resort-rio-vantone-idro
- **sito:** https://www.lakeidro.com/
- **Google Maps:** https://maps.google.com/?cid=6141577522289254636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sportcamping-glamping-resort-rio-vantone-idro.it.html

### 20. B&B Gli Ombrellini
- **id:** `b891ad96-5e3b-4cfe-a6fd-410e51a3b1aa`
- **source:** onboarding
- **slug:** `b-b-gli-ombrellini-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Sulis, 83, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-ombrellini-iglesias
- **sito:** https://www.iglesiasombrellini.it/
- **Google Maps:** https://maps.google.com/?cid=16684928896337666290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-ombrellini-iglesias.it.html

### 21. Casa Vacanze El Flamingo Rosa Codice IUN P5386
- **id:** `0c7d8a82-9859-4019-ac1d-93fb5c931f01`
- **source:** onboarding
- **slug:** `casa-vacanze-el-flamingo-rosa-codice-iun-p5386-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Sarcidano, 12, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-el-flamingo-rosa-codice-iun-p5386-iglesias
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14473395389724977626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-el-flamingo-rosa-codice-iun-p5386-iglesias.it.html

### 22. Domos La Corte Ghibellina
- **id:** `0a29871a-ad30-4e56-b317-eacbb8ce4ecc`
- **source:** onboarding
- **slug:** `domos-la-corte-ghibellina-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Cagliari, 61, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domos-la-corte-ghibellina-iglesias
- **sito:** https://domos-la-corte-ghibellina.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=8925290875335138817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domos-la-corte-ghibellina-iglesias.it.html

### 23. Guest House La Scala del Sale
- **id:** `fd0d782c-550a-4d8b-80e2-cd4a88d935e8`
- **source:** onboarding
- **slug:** `guest-house-la-scala-del-sale-iglesias`
- **città:** Iglesias
- **indirizzo:** Via degli Orti, 2, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-la-scala-del-sale-iglesias
- **sito:** https://guest-house-la-scala-del-sale.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=15565649661132302411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-la-scala-del-sale-iglesias.it.html

### 24. Il Terrazzino GuestHouse Iglesias
- **id:** `c74db698-b980-4d15-a1f9-53198cde5975`
- **source:** onboarding
- **slug:** `il-terrazzino-guesthouse-iglesias-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Cagliari, 26, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-terrazzino-guesthouse-iglesias-iglesias
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17325484388048154503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-terrazzino-guesthouse-iglesias-iglesias.it.html

### 25. Metalla
- **id:** `2d993a5c-9e2c-4990-b2d5-2c4ec04b657f`
- **source:** onboarding
- **slug:** `metalla-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Fiume, 11 A, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/metalla-iglesias
- **sito:** http://metallaiglesias.com.es/
- **Google Maps:** https://maps.google.com/?cid=11351325251567828068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/metalla-iglesias.it.html

### 26. Tzia Lillina B&B
- **id:** `7723f6c1-82c9-4b0c-a12a-97a774ae49eb`
- **source:** onboarding
- **slug:** `tzia-lillina-b-b-iglesias`
- **città:** Iglesias
- **indirizzo:** Via Cesare Battisti, 12, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tzia-lillina-b-b-iglesias
- **sito:** http://www.tzialillina.it/
- **Google Maps:** https://maps.google.com/?cid=10493493929190015486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tzia-lillina-b-b-iglesias.it.html

### 27. XiHouse Bed & Apartment - Iglesias
- **id:** `2c194349-0d14-4613-b483-a20aa3288a2d`
- **source:** onboarding
- **slug:** `xihouse-bed-apartment-iglesias-iglesias`
- **città:** Iglesias
- **indirizzo:** Viale Cruccueddu, 09016 Iglesias CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/xihouse-bed-apartment-iglesias-iglesias
- **sito:** https://www.xihouse.it/
- **Google Maps:** https://maps.google.com/?cid=611623051644576847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/xihouse-bed-apartment-iglesias-iglesias.it.html

### 28. Cortemalis Hostel
- **id:** `923b796a-a8c8-4433-8e7f-4945f5c15d7d`
- **source:** onboarding
- **slug:** `cortemalis-hostel-ilbono`
- **città:** Ilbono
- **indirizzo:** Strada Statale 198 di Seui e Lanusei, 87, 08040 Ilbono OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cortemalis-hostel-ilbono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16285307270981105047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cortemalis-hostel-ilbono.it.html

### 29. Oasi del benessere
- **id:** `ba9c47cb-7599-4028-b6b6-718af7bd7cf9`
- **source:** onboarding
- **slug:** `oasi-del-benessere-ilbono`
- **città:** Ilbono
- **indirizzo:** Località Tullargius, 1, 08040 Ilbono OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-del-benessere-ilbono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12466009424956736836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-del-benessere-ilbono.it.html

### 30. Corte Bonfiglio Colombari
- **id:** `372f3b95-8fda-4af1-8296-61e8995b46ef`
- **source:** onboarding
- **slug:** `corte-bonfiglio-colombari-illasi`
- **città:** Illasi
- **indirizzo:** Località Bonfiglio, 1, 37031 Illasi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-bonfiglio-colombari-illasi
- **sito:** https://www.cortebonfigliocolombari.it/
- **Google Maps:** https://maps.google.com/?cid=16882432192873702862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-bonfiglio-colombari-illasi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
