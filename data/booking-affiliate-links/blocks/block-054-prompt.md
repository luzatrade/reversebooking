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

## Batch 054 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa La Nina
- **id:** `1a6483e3-dead-440a-bb92-59d06dde389d`
- **source:** onboarding
- **slug:** `hotel-villa-la-nina-altopascio`
- **città:** Altopascio
- **indirizzo:** Via di S. Martino, 55, 55015 Mencarini LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-la-nina-altopascio
- **sito:** http://www.lanina.it/
- **Google Maps:** https://maps.google.com/?cid=11067579446333282407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-la-nina-altopascio.it.html

### 2. La porta di San Rocco
- **id:** `3adfd195-2305-4667-9a3e-88fefad0e542`
- **source:** onboarding
- **slug:** `la-porta-di-san-rocco-altopascio`
- **città:** Altopascio
- **indirizzo:** Via dell'Ortaccio, 3, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-porta-di-san-rocco-altopascio
- **sito:** https://laportadisanrocco.com/
- **Google Maps:** https://maps.google.com/?cid=7544854899482754526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-porta-di-san-rocco-altopascio.it.html

### 3. NIGHT ROOM
- **id:** `6dc47f4f-8c73-4815-adc8-17ec01ecf85a`
- **source:** onboarding
- **slug:** `night-room-altopascio`
- **città:** Altopascio
- **indirizzo:** Loc. Cerbaie 43, Via delle Cerbaie, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/night-room-altopascio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15627867804647402876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/night-room-altopascio.it.html

### 4. Sibolla Holidays
- **id:** `0f1df7f1-0f6b-4d5f-ba14-a38f41051f69`
- **source:** onboarding
- **slug:** `sibolla-holidays-altopascio`
- **città:** Altopascio
- **indirizzo:** Località Ferranti, 20, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sibolla-holidays-altopascio
- **sito:** http://www.sibollaholidays.com/
- **Google Maps:** https://maps.google.com/?cid=1827900530286512429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sibolla-holidays-altopascio.it.html

### 5. Ulivo House
- **id:** `828f4159-bd40-4c53-8180-73e9f06e7845`
- **source:** onboarding
- **slug:** `ulivo-house-altopascio`
- **città:** Altopascio
- **indirizzo:** Località Ginori, 4, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ulivo-house-altopascio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9334544380162656973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ulivo-house-altopascio.it.html

### 6. Villa Miky - Via Francigena Altopascio
- **id:** `ce5561f7-90ab-48e0-907e-82dfa36806c5`
- **source:** onboarding
- **slug:** `villa-miky-via-francigena-altopascio-altopascio`
- **città:** Altopascio
- **indirizzo:** V. Ulivi, 156, 56022 Villa Campanile PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-miky-via-francigena-altopascio-altopascio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11064575135605310962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-miky-via-francigena-altopascio-altopascio.it.html

### 7. Villa Nadar
- **id:** `9ddd7cea-415e-49d5-b6a3-00e742aa52a2`
- **source:** onboarding
- **slug:** `villa-nadar-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Provinciale del Biagioni, 64, 55011 Spianate LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nadar-altopascio
- **sito:** http://villanadar.it/
- **Google Maps:** https://maps.google.com/?cid=356234443477096877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nadar-altopascio.it.html

### 8. Agritur La Sabbionara
- **id:** `1efa95e0-13a1-453d-a75f-2a34afbba243`
- **source:** onboarding
- **slug:** `agritur-la-sabbionara-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Sabbionare, 6, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-la-sabbionara-altopiano-della-vigolana
- **sito:** https://www.agriturlasabbionara.com/
- **Google Maps:** https://maps.google.com/?cid=12759777703801796898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-la-sabbionara-altopiano-della-vigolana.it.html

### 9. Agritur La Val
- **id:** `c2ac3df2-e1ca-4a4d-9b58-ad06c154363a`
- **source:** onboarding
- **slug:** `agritur-la-val-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Bersaglio, 24, 38049 Vigolo Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-la-val-altopiano-della-vigolana
- **sito:** http://www.agriturismolaval.it/
- **Google Maps:** https://maps.google.com/?cid=10424018168628429656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-la-val-altopiano-della-vigolana.it.html

### 10. Ai Broli
- **id:** `a3048f5a-41ea-4349-9142-0a71d2ea0020`
- **source:** onboarding
- **slug:** `ai-broli-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Orti, 21, 38049 Vigolo Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-broli-altopiano-della-vigolana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7942562656915253963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-broli-altopiano-della-vigolana.it.html

### 11. albergo AL BOSCO
- **id:** `1bb88bb8-f6b9-4d70-ab41-03d8e9cd834e`
- **source:** onboarding
- **slug:** `albergo-al-bosco-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Nordola sopra a Centa, 1, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-bosco-altopiano-della-vigolana
- **sito:** http://www.albergoalbosco.com/
- **Google Maps:** https://maps.google.com/?cid=1515049581287561041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-bosco-altopiano-della-vigolana.it.html

### 12. Albergo Bar Ristorante Sindech
- **id:** `5d8808ba-7093-4bd1-871e-90b7188e8d35`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-sindech-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** SS349, 27, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-sindech-altopiano-della-vigolana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6271006410758695358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-sindech-altopiano-della-vigolana.it.html

### 13. Albergo Cinzia
- **id:** `eb57b69e-872f-4d44-9a6b-86dd66a1a170`
- **source:** onboarding
- **slug:** `albergo-cinzia-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Vicenza, 15, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cinzia-altopiano-della-vigolana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14778949096896832653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cinzia-altopiano-della-vigolana.it.html

### 14. Azienda agricola e agritur Maso Flonkeri
- **id:** `ce0af453-3722-45b5-82c1-9c2e6145467f`
- **source:** onboarding
- **slug:** `azienda-agricola-e-agritur-maso-flonkeri-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Mandola, 37, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-e-agritur-maso-flonkeri-altopiano-della-vigolana
- **sito:** https://masoflonkeri.it/
- **Google Maps:** https://maps.google.com/?cid=5399315757115697066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-e-agritur-maso-flonkeri-altopiano-della-vigolana.it.html

### 15. Berry House
- **id:** `0cda1b04-6304-45d6-9fe3-66556c7ea1a0`
- **source:** onboarding
- **slug:** `berry-house-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Località Maso del Giudice, 2, 38049 Vigolo Vattaro, TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/berry-house-altopiano-della-vigolana
- **sito:** https://www.berryhouse.it/
- **Google Maps:** https://maps.google.com/?cid=13421169566965271246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/berry-house-altopiano-della-vigolana.it.html

### 16. Botton d'oro delle Dolomiti
- **id:** `7b1b5bfe-2680-4cd7-bbe3-3905f4a5dd6b`
- **source:** onboarding
- **slug:** `botton-d-oro-delle-dolomiti-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Doss del Bue, 29, 38049 Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/botton-d-oro-delle-dolomiti-altopiano-della-vigolana
- **sito:** https://botton-doro-delle-dolomiti.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=16547815350330847916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/botton-d-oro-delle-dolomiti-altopiano-della-vigolana.it.html

### 17. Casa Vigolana Natural Garnì
- **id:** `712ee88a-9c77-4852-9271-0076c764019f`
- **source:** onboarding
- **slug:** `casa-vigolana-natural-garni-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via 3 Novembre, 35, 38049 Vigolo Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vigolana-natural-garni-altopiano-della-vigolana
- **sito:** https://vilait.cyou/casa-vigolana-natural-grocz3
- **Google Maps:** https://maps.google.com/?cid=10682708679583924186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vigolana-natural-garni-altopiano-della-vigolana.it.html

### 18. HOTEL ALPENROSE ristorante SPA
- **id:** `0ae063cf-ce87-44d5-8b30-3529fa0e10ba`
- **source:** onboarding
- **slug:** `hotel-alpenrose-ristorante-spa-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Via Doss del Bue, 52, 38049 Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpenrose-ristorante-spa-altopiano-della-vigolana
- **sito:** http://www.hotelalpenrose.net/
- **Google Maps:** https://maps.google.com/?cid=6147283557811653534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpenrose-ristorante-spa-altopiano-della-vigolana.it.html

### 19. Hotel Campregheri
- **id:** `4bc5079f-6a42-422d-8fbf-2a175dfb7877`
- **source:** onboarding
- **slug:** `hotel-campregheri-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Frazione Campregheri, 34, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campregheri-altopiano-della-vigolana
- **sito:** https://www.hotelcampregheri.com/
- **Google Maps:** https://maps.google.com/?cid=1975957569569575460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campregheri-altopiano-della-vigolana.it.html

### 20. IL CROGIOLO Bed and Breakfast
- **id:** `de54e374-4fa8-46a8-aeaf-2b1e3cba9286`
- **source:** onboarding
- **slug:** `il-crogiolo-bed-and-breakfast-altopiano-della-vigolana`
- **città:** Altopiano della Vigolana
- **indirizzo:** Str. del Paradis, 38049 Altopiano della Vigolana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-crogiolo-bed-and-breakfast-altopiano-della-vigolana
- **sito:** https://stayedhotel.com/b-amp-b-il-crogiolo-italy
- **Google Maps:** https://maps.google.com/?cid=10817462244007690057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-crogiolo-bed-and-breakfast-altopiano-della-vigolana.it.html

### 21. Agriturismo Pupigliano
- **id:** `d7e5f8bd-6c30-4397-a869-76dd2a1c8ff2`
- **source:** onboarding
- **slug:** `agriturismo-pupigliano-alviano`
- **città:** Alviano
- **indirizzo:** Vocabolo Pupigliano, 3, 05020 Alviano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pupigliano-alviano
- **sito:** https://agriturismo-pupigliano.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=7982095736636772558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pupigliano-alviano.it.html

### 22. B&B Fontanelle
- **id:** `c65668f8-c00d-4035-a436-ecd5ece7c670`
- **source:** onboarding
- **slug:** `b-b-fontanelle-alviano`
- **città:** Alviano
- **indirizzo:** Vocabolo Fontanelle, 7, 05020 Alviano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fontanelle-alviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5330911210333249162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fontanelle-alviano.it.html

### 23. Hotel Alviano
- **id:** `0e33f9f3-fc7a-4c57-bd9c-9be33f1bb374`
- **source:** onboarding
- **slug:** `hotel-alviano-alviano`
- **città:** Alviano
- **indirizzo:** Str. della Stazione, 7, 05020 Alviano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alviano-alviano
- **sito:** https://hotel-alviano.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=1237901978372341445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alviano-alviano.it.html

### 24. Agriturismo Genovesi
- **id:** `6c5c771d-8e9e-4177-bc2b-9c54fe2b427a`
- **source:** onboarding
- **slug:** `agriturismo-genovesi-alvignano`
- **città:** Alvignano
- **indirizzo:** Via Genovesi, 12, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-genovesi-alvignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11124489944249841608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-genovesi-alvignano.it.html

### 25. Atomos
- **id:** `e8978ae0-69c1-4c2d-8b20-55d0cb324648`
- **source:** onboarding
- **slug:** `atomos-alvignano`
- **città:** Alvignano
- **indirizzo:** Via moleta, 2, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atomos-alvignano
- **sito:** https://surilovestotravel.com/atomos-italy
- **Google Maps:** https://maps.google.com/?cid=12342555731133165847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atomos-alvignano.it.html

### 26. Mulino Bencivenga
- **id:** `3c43c8bf-d67c-41d3-91e7-ce384070b9a7`
- **source:** onboarding
- **slug:** `mulino-bencivenga-alvignano`
- **città:** Alvignano
- **indirizzo:** Via S. Giacomo, 1, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mulino-bencivenga-alvignano
- **sito:** https://mulinobencivenga.it/
- **Google Maps:** https://maps.google.com/?cid=8339088656494903740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mulino-bencivenga-alvignano.it.html

### 27. PURA Smart Veg Farmhouse - Il Rifugio Pecorella
- **id:** `8b504bcb-fb0d-4ed8-8d8f-255072d524d1`
- **source:** onboarding
- **slug:** `pura-smart-veg-farmhouse-il-rifugio-pecorella-alvignano`
- **città:** Alvignano
- **indirizzo:** Via San Salvatore, 42, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pura-smart-veg-farmhouse-il-rifugio-pecorella-alvignano
- **sito:** http://www.purafarmhouse.it/
- **Google Maps:** https://maps.google.com/?cid=10360982108444705485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pura-smart-veg-farmhouse-il-rifugio-pecorella-alvignano.it.html

### 28. Villa Falcone B&B
- **id:** `b823b25f-fe4b-4f3e-9570-1fb4c1e2e647`
- **source:** onboarding
- **slug:** `villa-falcone-b-b-alvignano`
- **città:** Alvignano
- **indirizzo:** Via Faraoni, 99, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-falcone-b-b-alvignano
- **sito:** https://villafalcone.it/
- **Google Maps:** https://maps.google.com/?cid=13892297761712379676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-falcone-b-b-alvignano.it.html

### 29. Villa Ortensia D'Avalos
- **id:** `79faa447-5a4f-4fe7-8a9e-4264c16b3e36`
- **source:** onboarding
- **slug:** `villa-ortensia-d-avalos-alvignano`
- **città:** Alvignano
- **indirizzo:** Via Antonio Genovesi, 2, 81012 Alvignano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ortensia-d-avalos-alvignano
- **sito:** http://www.villaortensia.it/
- **Google Maps:** https://maps.google.com/?cid=11968261327487596602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ortensia-d-avalos-alvignano.it.html

### 30. “A casa di” bed and breakfast
- **id:** `0ab76276-b64a-48cc-ab85-82c26ca5b659`
- **source:** onboarding
- **slug:** `a-casa-di-bed-and-breakfast-alvito`
- **città:** Alvito
- **indirizzo:** Piazza Umberto I, 1, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-bed-and-breakfast-alvito
- **sito:** http://www.acasadialvito.it/
- **Google Maps:** https://maps.google.com/?cid=8981870634979159437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-bed-and-breakfast-alvito.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
