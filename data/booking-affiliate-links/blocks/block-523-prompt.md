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

## Batch 523 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Baciass
- **id:** `ebbd65f7-0647-42ef-bc75-edcb6492dacf`
- **source:** onboarding
- **slug:** `b-b-il-baciass-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Via S. Pietro V. L., 112, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-baciass-pinerolo
- **sito:** http://bnb-ilbaciass.com.es/
- **Google Maps:** https://maps.google.com/?cid=9717867338147565220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-baciass-pinerolo.it.html

### 2. B&B La Poiana
- **id:** `72a3e6be-b2c0-447f-9ad4-ca0647a64fe4`
- **source:** onboarding
- **slug:** `b-b-la-poiana-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Str. delle Cascine, 282, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-poiana-pinerolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10016532065514544531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-poiana-pinerolo.it.html

### 3. Hotel Barrage
- **id:** `65dfca83-4d15-49d9-b322-f0bb7aef9482`
- **source:** onboarding
- **slug:** `hotel-barrage-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Stradale S. Secondo, 100, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barrage-pinerolo
- **sito:** http://www.hotelbarrage.it/
- **Google Maps:** https://maps.google.com/?cid=7279206084099405178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barrage-pinerolo.it.html

### 4. Hotel Cavalieri
- **id:** `a31b54c4-fcf6-4b90-bddf-5794b725323c`
- **source:** onboarding
- **slug:** `hotel-cavalieri-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Stradale Orbassano, 21, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavalieri-pinerolo
- **sito:** http://www.cavalierihotel.it/
- **Google Maps:** https://maps.google.com/?cid=4282586373026518070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavalieri-pinerolo.it.html

### 5. La Casa di Lutero - affitta camere
- **id:** `87d53aad-4293-4666-8bea-b792a822eade`
- **source:** onboarding
- **slug:** `la-casa-di-lutero-affitta-camere-pinerolo`
- **città:** Pinerolo
- **indirizzo:** via principi d'acaia, 38, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-lutero-affitta-camere-pinerolo
- **sito:** http://lacasadilutero.it/
- **Google Maps:** https://maps.google.com/?cid=1699150873958582651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-lutero-affitta-camere-pinerolo.it.html

### 6. Residenza ...la beccata - Società Agricola BEA s.s.
- **id:** `496312ba-2cd4-41ca-960b-b37480167e8e`
- **source:** onboarding
- **slug:** `residenza-la-beccata-societa-agricola-bea-s-s-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Str. Santa Caterina, 8, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-la-beccata-societa-agricola-bea-s-s-pinerolo
- **sito:** http://www.merendaconcorvi.com/
- **Google Maps:** https://maps.google.com/?cid=15526074025156497948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-la-beccata-societa-agricola-bea-s-s-pinerolo.it.html

### 7. Bed & Breakfast OASI
- **id:** `b0adcdbd-5b30-4b1c-a74c-b75ae5505bde`
- **source:** onboarding
- **slug:** `bed-breakfast-oasi-carpineto-della-nora`
- **città:** Pineto
- **indirizzo:** Via I Maggio, 16, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-oasi-carpineto-della-nora
- **sito:** http://www.pensioneoasi.it/
- **Google Maps:** https://maps.google.com/?cid=12133485117379289333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-oasi-carpineto-della-nora.it.html

### 8. Bed and Breakfast La Casa di Rinaldo
- **id:** `6782fb8c-352d-4669-b69b-d557efe18c7d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-di-rinaldo-carpineto-della-nora`
- **città:** Pineto
- **indirizzo:** Via Vomano Vecchio, 18, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-di-rinaldo-carpineto-della-nora
- **sito:** http://www.lacasadirinaldo.it/
- **Google Maps:** https://maps.google.com/?cid=10359583997069573283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-di-rinaldo-carpineto-della-nora.it.html

### 9. Bed and Breakfast Le Valli del Cerrano
- **id:** `9798a252-6096-4868-bc0d-b00d74002c84`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-valli-del-cerrano-carpineto-della-nora`
- **città:** Pineto
- **indirizzo:** Via Colle Cretone>via Arlini,52 64025, 64026 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-valli-del-cerrano-carpineto-della-nora
- **sito:** http://www.levallidelcerrano.com/
- **Google Maps:** https://maps.google.com/?cid=9567217683046390529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-valli-del-cerrano-carpineto-della-nora.it.html

### 10. Casale Adriatico B&B
- **id:** `33494604-4ae5-49aa-845f-6f7b1bd8ba81`
- **source:** onboarding
- **slug:** `casale-adriatico-b-b-carpineto-della-nora`
- **città:** Pineto
- **indirizzo:** Via Arlini, 34, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-adriatico-b-b-carpineto-della-nora
- **sito:** http://www.casaleadriatico.it/
- **Google Maps:** https://maps.google.com/?cid=2719929613702232928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-adriatico-b-b-carpineto-della-nora.it.html

### 11. Hotel Abruzzo
- **id:** `e93c673f-f07c-4885-8ab4-5c9d55d8b458`
- **source:** onboarding
- **slug:** `hotel-abruzzo-pineto`
- **città:** Pineto
- **indirizzo:** Viale Abruzzo, 2, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abruzzo-pineto
- **sito:** https://www.abruzzohotelvacanze.com/
- **Google Maps:** https://maps.google.com/?cid=16253717947028207094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abruzzo-pineto.it.html

### 12. Hotel Italia
- **id:** `c0ab49ba-11aa-434b-8d67-445c96f025b1`
- **source:** onboarding
- **slug:** `hotel-italia-pineto`
- **città:** Pineto
- **indirizzo:** Piazza Tito Marucci, 4, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-pineto
- **sito:** http://www.hotelitalia.org/
- **Google Maps:** https://maps.google.com/?cid=7820210127397417323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-pineto.it.html

### 13. Hotel Parco degli Ulivi
- **id:** `8cb7f90a-786a-4ae3-ae67-6e1558d29336`
- **source:** onboarding
- **slug:** `hotel-parco-degli-ulivi-pineto`
- **città:** Pineto
- **indirizzo:** SS16, 92, 64025 Pineto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-degli-ulivi-pineto
- **sito:** http://www.parcodegliulivi.net/
- **Google Maps:** https://maps.google.com/?cid=9106746409744069510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-degli-ulivi-pineto.it.html

### 14. Agriturismo San Felice
- **id:** `9277ff5a-70d1-4686-bd6a-61acac6caf10`
- **source:** onboarding
- **slug:** `agriturismo-san-felice-pino-torinese`
- **città:** Pino Torinese
- **indirizzo:** Via S. Felice, 185, 10025 Pino Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-felice-pino-torinese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15129016950561314010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-felice-pino-torinese.it.html

### 15. Aston Hotel
- **id:** `7d8b1c14-c14e-475c-9dc6-7ec6161fdc7f`
- **source:** onboarding
- **slug:** `aston-hotel-pino-torinese`
- **città:** Pino Torinese
- **indirizzo:** Str. al Traforo di Pino, 23, 10025 Pino Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aston-hotel-pino-torinese
- **sito:** http://www.astonhotel.it/
- **Google Maps:** https://maps.google.com/?cid=16941658129458332196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aston-hotel-pino-torinese.it.html

### 16. B&B Casa il Sasso Pinzolo
- **id:** `fe458954-a991-45b1-accc-1ba4c35f735e`
- **source:** onboarding
- **slug:** `b-b-casa-il-sasso-pinzolo-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via S. Vigilio, 20, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-il-sasso-pinzolo-pinzolo
- **sito:** https://casailsasso.it/
- **Google Maps:** https://maps.google.com/?cid=12285015994454005372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-il-sasso-pinzolo-pinzolo.it.html

### 17. Centro Pineta Family Hotel & Wellness
- **id:** `6da8888b-30f9-4cef-870e-1c27c254825a`
- **source:** onboarding
- **slug:** `centro-pineta-family-hotel-wellness-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via Giacomo Matteotti, 43, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-pineta-family-hotel-wellness-pinzolo
- **sito:** https://www.centropineta.com/
- **Google Maps:** https://maps.google.com/?cid=4168354728426187368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-pineta-family-hotel-wellness-pinzolo.it.html

### 18. Edelweiss Alpine Nature Hotel
- **id:** `63898aa1-fc7e-4863-b5e6-6a59070cb4d5`
- **source:** onboarding
- **slug:** `edelweiss-alpine-nature-hotel-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via N. Bolognini, 120, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edelweiss-alpine-nature-hotel-pinzolo
- **sito:** https://www.edelweiss-pinzolo.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=13672047436344966768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edelweiss-alpine-nature-hotel-pinzolo.it.html

### 19. Hotel Ferrari Pinzolo
- **id:** `9d4f646a-fb7a-4d08-b853-a363cd290777`
- **source:** onboarding
- **slug:** `hotel-ferrari-pinzolo-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via Giacomo Matteotti, 42, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferrari-pinzolo-pinzolo
- **sito:** http://www.hotelferraripinzolo.it/
- **Google Maps:** https://maps.google.com/?cid=1081060732088585062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferrari-pinzolo-pinzolo.it.html

### 20. Hotel Garni' La Palu'
- **id:** `3721d847-c2a9-4348-b292-ec52cc4ba79a`
- **source:** onboarding
- **slug:** `hotel-garni-la-palu-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via Sorano, 2, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-la-palu-pinzolo
- **sito:** http://www.hotelgarnilapalu.it/
- **Google Maps:** https://maps.google.com/?cid=1597756288501126952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-la-palu-pinzolo.it.html

### 21. Hotel Lory Pinzolo
- **id:** `b3ea6cc4-e0f6-49ac-b2ff-38b9ab896e99`
- **source:** onboarding
- **slug:** `hotel-lory-pinzolo-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via Sorano, 35, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lory-pinzolo-pinzolo
- **sito:** http://www.loryhotelpinzolo.it/
- **Google Maps:** https://maps.google.com/?cid=17512420288200764329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lory-pinzolo-pinzolo.it.html

### 22. Hotel Villa Fosine Di Maffei Raffaela & C. Snc
- **id:** `d1df9832-5cd1-42b8-9e43-aa3875f51f8c`
- **source:** onboarding
- **slug:** `hotel-villa-fosine-di-maffei-raffaela-c-snc-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via Fucine, 19, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-fosine-di-maffei-raffaela-c-snc-pinzolo
- **sito:** https://www.hotelvillafosine.com/
- **Google Maps:** https://maps.google.com/?cid=4077740377664059396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-fosine-di-maffei-raffaela-c-snc-pinzolo.it.html

### 23. Lefay Resort & SPA Dolomiti
- **id:** `20fb7150-2c03-47f7-aea8-5bbe14802706`
- **source:** onboarding
- **slug:** `lefay-resort-spa-dolomiti-pinzolo`
- **città:** Pinzolo
- **indirizzo:** Via S. Antonio 2, 38086 Pinzolo (TN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lefay-resort-spa-dolomiti-pinzolo
- **sito:** https://www.lefayresorts.com/en/resorts-spa/lefay-resort-spa-dolomiti
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Lefay%20Resort%20%26%20SPA%20Dolomiti%2046.1585%2C10.7675
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lefay-resort-spa-dolomiti-pinzolo.it.html

### 24. Lefay Resort & SPA Dolomiti
- **id:** `7afa661c-3d83-4895-9c2b-4c21d1638ccd`
- **source:** onboarding
- **slug:** `lefay-resort-spa-dolomiti-pinzolo-2`
- **città:** Pinzolo
- **indirizzo:** Via Alpe di Grual, 16, 38086 Pinzolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lefay-resort-spa-dolomiti-pinzolo-2
- **sito:** http://dolomiti.lefayresorts.com/
- **Google Maps:** https://maps.google.com/?cid=14150655315977202310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lefay-resort-spa-dolomiti-pinzolo-2.it.html

### 25. Agriturismo ca'Licozzo
- **id:** `8a556dfa-6520-452f-8780-070d4d78b81a`
- **source:** onboarding
- **slug:** `agriturismo-ca-licozzo-piobbico`
- **città:** Piobbico
- **indirizzo:** Loc. Ca' Licozzo, 61046 Piobbico PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-licozzo-piobbico
- **sito:** http://agriturismocalicozzo.com/
- **Google Maps:** https://maps.google.com/?cid=4693501333353326160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-licozzo-piobbico.it.html

### 26. Agriturismo Cardella
- **id:** `67313ace-65c6-4d04-80b9-1758fdbe4190`
- **source:** onboarding
- **slug:** `agriturismo-cardella-piobbico`
- **città:** Piobbico
- **indirizzo:** Località Cardella, 68, 61046 Piobbico PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cardella-piobbico
- **sito:** https://www.agriturismocardella.it/
- **Google Maps:** https://maps.google.com/?cid=12353217662054749564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cardella-piobbico.it.html

### 27. Albergo Montenerone
- **id:** `d84f214f-ec76-488a-9853-ce945dd48f2d`
- **source:** onboarding
- **slug:** `albergo-montenerone-piobbico`
- **città:** Piobbico
- **indirizzo:** Via Roma, 28, 61046 Piobbico PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-montenerone-piobbico
- **sito:** http://montenerone-albergo.com.es/
- **Google Maps:** https://maps.google.com/?cid=16994027181046626638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-montenerone-piobbico.it.html

### 28. B&B Villa Taddea
- **id:** `ce4035f0-3de1-4239-9849-199cb134503f`
- **source:** onboarding
- **slug:** `b-b-villa-taddea-piobbico`
- **città:** Piobbico
- **indirizzo:** Località Bacciardi, 1A, 61046 Piobbico PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-taddea-piobbico
- **sito:** https://www.bed-and-breakfast.it/it/marche/bb-villa-taddea-piobbico/13717
- **Google Maps:** https://maps.google.com/?cid=12381781785906504806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-taddea-piobbico.it.html

### 29. Albergo Stazione
- **id:** `5d747993-1248-4e50-bb04-2e840c4bee4a`
- **source:** onboarding
- **slug:** `albergo-stazione-piobesi-torinese`
- **città:** Piobesi Torinese
- **indirizzo:** Piazza Paracleto, 2, 10040 Piobesi Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stazione-piobesi-torinese
- **sito:** https://albergo-stazione.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=9652871790547507719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stazione-piobesi-torinese.it.html

### 30. Ristorante Hotel Celestino
- **id:** `a181d309-cbde-4d5f-a7a0-a63cc6740777`
- **source:** onboarding
- **slug:** `ristorante-hotel-celestino-piobesi-torinese`
- **città:** Piobesi Torinese
- **indirizzo:** Corso Italia, 10, 10040 Piobesi Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-celestino-piobesi-torinese
- **sito:** http://www.hotelristorantecelestino.it/
- **Google Maps:** https://maps.google.com/?cid=10549811750156702211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-celestino-piobesi-torinese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
