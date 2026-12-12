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

## Batch 413 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Mulino di Gorgonzola (CIR: H00298)
- **id:** `f4e25bca-8242-4fb8-8036-0ddb39393f4e`
- **source:** onboarding
- **slug:** `b-b-il-mulino-di-gorgonzola-cir-h00298-gorgonzola`
- **città:** Gorgonzola
- **indirizzo:** Via Molino Vecchio, 10, 20064 Gorgonzola MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mulino-di-gorgonzola-cir-h00298-gorgonzola
- **sito:** https://bb-il-mulino-di-gorgonzola-cir-h00298.italydreams.top/
- **Google Maps:** https://maps.google.com/?cid=4813652484926178983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mulino-di-gorgonzola-cir-h00298-gorgonzola.it.html

### 2. Camera 40
- **id:** `394f4530-258b-45e6-9985-6796fa308be2`
- **source:** onboarding
- **slug:** `camera-40-caponago`
- **città:** Gorgonzola
- **indirizzo:** Via Italia, 40, 20064 Gorgonzola MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-40-caponago
- **sito:** http://www.camera40.it/
- **Google Maps:** https://maps.google.com/?cid=5378851046746406956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-40-caponago.it.html

### 3. Foresteria Sirio
- **id:** `f8e91e5c-0cbb-4580-963f-6f4dd2adbfa2`
- **source:** onboarding
- **slug:** `foresteria-sirio-gorgonzola`
- **città:** Gorgonzola
- **indirizzo:** Via Trento, 19/C, 20064 Gorgonzola MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-sirio-gorgonzola
- **sito:** https://www.foresteriasirio.com/
- **Google Maps:** https://maps.google.com/?cid=283448997303451485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-sirio-gorgonzola.it.html

### 4. Hotel Italia 30
- **id:** `f8af2b2f-996f-4f84-b4fc-e957b670d028`
- **source:** onboarding
- **slug:** `hotel-italia-30-gorgonzola`
- **città:** Gorgonzola
- **indirizzo:** Via Italia, 30, 20064 Gorgonzola MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-30-gorgonzola
- **sito:** http://www.hotelitalia30.com/
- **Google Maps:** https://maps.google.com/?cid=5965116308302628998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-30-gorgonzola.it.html

### 5. Hotel Senator
- **id:** `4da3b890-0a4f-4f2b-b1a3-f0e94ce0322f`
- **source:** onboarding
- **slug:** `hotel-senator-gorgonzola`
- **città:** Gorgonzola
- **indirizzo:** Via Milano, 37/b, 20064 Gorgonzola MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-senator-gorgonzola
- **sito:** http://www.hotelsenator.it/
- **Google Maps:** https://maps.google.com/?cid=16078629022085698111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-senator-gorgonzola.it.html

### 6. Agriturismo alla Madonna Azienda agricola Paolo Vidoz
- **id:** `75ac1f3d-36af-4cc2-a473-a0dbbaa13eb3`
- **source:** onboarding
- **slug:** `agriturismo-alla-madonna-azienda-agricola-paolo-campione-d-italia`
- **città:** Gorizia
- **indirizzo:** Stradone della Mainizza, 424, 34170 Gorizia GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alla-madonna-azienda-agricola-paolo-campione-d-italia
- **sito:** https://www.facebook.com/AgriturismoAllaMadonna
- **Google Maps:** https://maps.google.com/?cid=12012824558487923031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alla-madonna-azienda-agricola-paolo-campione-d-italia.it.html

### 7. Albergo Isonzo Pizzeria Tre Stelle
- **id:** `02720873-9ff9-4bd2-a628-0e554e9af3e0`
- **source:** onboarding
- **slug:** `albergo-isonzo-pizzeria-tre-stelle-gorizia`
- **città:** Gorizia
- **indirizzo:** Strada della Mainizza, 207, 34170 Gorizia GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-isonzo-pizzeria-tre-stelle-gorizia
- **sito:** https://www.isonzogorizia.it/
- **Google Maps:** https://maps.google.com/?cid=12064600116669712899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-isonzo-pizzeria-tre-stelle-gorizia.it.html

### 8. Villa Terzaghi
- **id:** `2c044b28-05e0-4c02-a879-29f2045aed60`
- **source:** onboarding
- **slug:** `villa-terzaghi-gorla-minore`
- **città:** Gorla Minore
- **indirizzo:** Via S. Maurizio, 21055 Gorla Minore VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-terzaghi-gorla-minore
- **sito:** https://villa-terzaghi.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=6689867407969783900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-terzaghi-gorla-minore.it.html

### 9. Nippon Tranquillity
- **id:** `8dcca66a-195f-40e7-8c45-cc22746e64b9`
- **source:** onboarding
- **slug:** `nippon-tranquillity-gorlago`
- **città:** Gorlago
- **indirizzo:** Via G. Pascoli, 10, 24060 Gorlago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nippon-tranquillity-gorlago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6521493047824929032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nippon-tranquillity-gorlago.it.html

### 10. Villaggio Sol&Verde
- **id:** `301a8a0c-d2d4-4ea5-ba7c-013c1a910b17`
- **source:** onboarding
- **slug:** `villaggio-sol-verde-gornate-olona`
- **città:** Gornate Olona
- **indirizzo:** Via Montello, 17, 21040 Gornate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-sol-verde-gornate-olona
- **sito:** https://www.soleverde.it/
- **Google Maps:** https://maps.google.com/?cid=1223462791372038027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-sol-verde-gornate-olona.it.html

### 11. B & B Jolly Gorreto
- **id:** `28b17ab6-ae35-45de-9d10-665b16f33209`
- **source:** onboarding
- **slug:** `b-b-jolly-gorreto-carrega-ligure`
- **città:** Gorreto
- **indirizzo:** Via Capoluogo, 4, 16020 Gorreto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-jolly-gorreto-carrega-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16045355943302545083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-jolly-gorreto-carrega-ligure.it.html

### 12. Hotel Miramonti
- **id:** `2c10c404-10ac-4292-9c57-72f0825284d0`
- **source:** onboarding
- **slug:** `hotel-miramonti-carrega-ligure`
- **città:** Gorreto
- **indirizzo:** Via Capoluogo, 1 / 3, 16020 Gorreto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-carrega-ligure
- **sito:** https://sites.google.com/view/hotel-miramonti-gorreto
- **Google Maps:** https://maps.google.com/?cid=99372090611734760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-carrega-ligure.it.html

### 13. B&B Cà d' FeFI
- **id:** `c13bd293-d4bd-4f8e-ae86-aa64190d2863`
- **source:** onboarding
- **slug:** `b-b-ca-d-fefi-gorzegno`
- **città:** Gorzegno
- **indirizzo:** Fossati, 14, 12070 Gorzegno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-d-fefi-gorzegno
- **sito:** https://c-d-fefi.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=14926951247612212174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-d-fefi-gorzegno.it.html

### 14. Albergo Valsesiana
- **id:** `a33e8f11-638e-4938-80ae-ccf2f94ff78e`
- **source:** onboarding
- **slug:** `albergo-valsesiana-gozzano`
- **città:** Gozzano
- **indirizzo:** Corso XXV Aprile, 37, 28024 Gozzano NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-valsesiana-gozzano
- **sito:** http://www.albergovalsesiana.it/
- **Google Maps:** https://maps.google.com/?cid=3586193579135069020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-valsesiana-gozzano.it.html

### 15. B&B CasaFrancisca Wellness Beach
- **id:** `4316fa5c-ec67-4df9-aef1-0902f9eb7cb5`
- **source:** onboarding
- **slug:** `b-b-casafrancisca-wellness-beach-gozzano`
- **città:** Gozzano
- **indirizzo:** Via Leopoldo Marangoni, 16, 28024 Gozzano NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casafrancisca-wellness-beach-gozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16391230909381000385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casafrancisca-wellness-beach-gozzano.it.html

### 16. Notte sul Lago
- **id:** `0c74ccac-a941-4061-89fb-5075c8be4236`
- **source:** onboarding
- **slug:** `notte-sul-lago-gozzano`
- **città:** Gozzano
- **indirizzo:** SP229, Via Fratelli Rosselli, 19, 28024 Gozzano NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/notte-sul-lago-gozzano
- **sito:** http://www.nottesullago.it/
- **Google Maps:** https://maps.google.com/?cid=8186658779290620809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/notte-sul-lago-gozzano.it.html

### 17. Agriturismo ai Feudi
- **id:** `3ca2b7ff-c671-42b3-a6ea-9b4c0df0a6a9`
- **source:** onboarding
- **slug:** `agriturismo-ai-feudi-campione-d-italia`
- **città:** Gradisca d'Isonzo
- **indirizzo:** Via Venuti, 11, 34072 Gradisca d'Isonzo GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-feudi-campione-d-italia
- **sito:** http://www.agriturismoaifeudi.it/
- **Google Maps:** https://maps.google.com/?cid=8499647139897209917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-feudi-campione-d-italia.it.html

### 18. Hotel Franz
- **id:** `aa5a395a-0864-400c-8423-9b608d6bebef`
- **source:** onboarding
- **slug:** `hotel-franz-campolongo-tapogliano`
- **città:** Gradisca d'Isonzo
- **indirizzo:** Viale Trieste, 45, 34072 Gradisca d'Isonzo GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-franz-campolongo-tapogliano
- **sito:** https://www.hotelfranz.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=16140290301983016166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-franz-campolongo-tapogliano.it.html

### 19. HT Hotel Trieste
- **id:** `9ca54c46-a9c5-45db-a1de-c1151f6ca1f2`
- **source:** onboarding
- **slug:** `ht-hotel-trieste-campolongo-tapogliano`
- **città:** Gradisca d'Isonzo
- **indirizzo:** Piazzale dell'Unità d'Italia, 27, 34072 Gradisca d'Isonzo GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ht-hotel-trieste-campolongo-tapogliano
- **sito:** http://www.hthoteltrieste.com/
- **Google Maps:** https://maps.google.com/?cid=17260915392935119946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ht-hotel-trieste-campolongo-tapogliano.it.html

### 20. Albergo Villa Reale
- **id:** `a7e581ae-82a8-4c60-b024-eea8ccbc2a98`
- **source:** onboarding
- **slug:** `albergo-villa-reale-aquileia`
- **città:** Grado
- **indirizzo:** Via Colombo, 11, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-reale-aquileia
- **sito:** http://www.hotelvillareale.com/
- **Google Maps:** https://maps.google.com/?cid=2713717581115862956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-reale-aquileia.it.html

### 21. Holiday Grado
- **id:** `b78959d8-134b-4790-8e67-44c5a68fd92a`
- **source:** onboarding
- **slug:** `holiday-grado-aquileia`
- **città:** Grado
- **indirizzo:** Via S. Pellico, 6, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-grado-aquileia
- **sito:** http://www.holiday-grado.com/
- **Google Maps:** https://maps.google.com/?cid=10957550014767752470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-grado-aquileia.it.html

### 22. Hotel Abbazia
- **id:** `936477ba-601d-432c-a0d5-2c72fbbd014c`
- **source:** onboarding
- **slug:** `hotel-abbazia-aquileia`
- **città:** Grado
- **indirizzo:** Via Colombo, 12, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abbazia-aquileia
- **sito:** http://www.hotel-abbazia-grado.com/
- **Google Maps:** https://maps.google.com/?cid=16842035223234566341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abbazia-aquileia.it.html

### 23. Hotel Bellavista
- **id:** `d08bbd88-e3c6-425d-a4b1-12ad995daa43`
- **source:** onboarding
- **slug:** `hotel-bellavista-aquileia`
- **città:** Grado
- **indirizzo:** Viale Italia, 48, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-aquileia
- **sito:** https://www.hotelbellavistagrado.com/
- **Google Maps:** https://maps.google.com/?cid=5105341732612465999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-aquileia.it.html

### 24. Hotel Carol Grado
- **id:** `41013603-5d59-4d8a-9265-99dc671e62d7`
- **source:** onboarding
- **slug:** `hotel-carol-grado-aquileia`
- **città:** Grado
- **indirizzo:** Riva Ugo. Foscolo, 13, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carol-grado-aquileia
- **sito:** http://www.hotelcarolgrado.com/
- **Google Maps:** https://maps.google.com/?cid=18324877170848875542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carol-grado-aquileia.it.html

### 25. Hotel Eden Grado
- **id:** `bb339554-0eff-4b21-a4be-2c15d21bb9ec`
- **source:** onboarding
- **slug:** `hotel-eden-grado-aquileia`
- **città:** Grado
- **indirizzo:** Via Marco Polo, 2, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-grado-aquileia
- **sito:** http://www.hoteledengrado.it/
- **Google Maps:** https://maps.google.com/?cid=6573081648651790874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-grado-aquileia.it.html

### 26. Hotel Eldorado, Depandance & Apartments
- **id:** `4e516eb7-d9f6-481e-9bff-1d3c1c0e666b`
- **source:** onboarding
- **slug:** `hotel-eldorado-depandance-apartments-aquileia`
- **città:** Grado
- **indirizzo:** Viale Argine Moreri, 81, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eldorado-depandance-apartments-aquileia
- **sito:** https://www.hoteleldorado.it/
- **Google Maps:** https://maps.google.com/?cid=15300662593591089987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eldorado-depandance-apartments-aquileia.it.html

### 27. Hotel Lido
- **id:** `d95c218c-9a6a-49b9-a36e-7ce4f1174a93`
- **source:** onboarding
- **slug:** `hotel-lido-aquileia`
- **città:** Grado
- **indirizzo:** Via Francesco Morosini, 12, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-aquileia
- **sito:** https://www.hotelscheck-in.com/hotellidogrado/it/
- **Google Maps:** https://maps.google.com/?cid=3797472603602608145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-aquileia.it.html

### 28. Hotel Merano Grado
- **id:** `a76d64ad-3ffa-48a1-8587-5cf594bd54b0`
- **source:** onboarding
- **slug:** `hotel-merano-grado-aquileia`
- **città:** Grado
- **indirizzo:** Via A. Vespucci, 3, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-merano-grado-aquileia
- **sito:** http://www.hotelmeranogrado.it/
- **Google Maps:** https://maps.google.com/?cid=308513912345565415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-merano-grado-aquileia.it.html

### 29. Hotel Rialto
- **id:** `5954c5fb-8d07-4d7c-8587-a61b2cf8ef93`
- **source:** onboarding
- **slug:** `hotel-rialto-aquileia`
- **città:** Grado
- **indirizzo:** Viale del Turismo, 2, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rialto-aquileia
- **sito:** http://www.hotelrialto.it/
- **Google Maps:** https://maps.google.com/?cid=6356518534851093064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rialto-aquileia.it.html

### 30. Hotel Stella Maris, Grado
- **id:** `0b45f638-11e1-42aa-a424-d0fe0a7aa9b7`
- **source:** onboarding
- **slug:** `hotel-stella-maris-grado-aquileia`
- **città:** Grado
- **indirizzo:** Via dei Provveditori, 12, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-maris-grado-aquileia
- **sito:** http://www.stellamarisgrado.it/
- **Google Maps:** https://maps.google.com/?cid=5092067215304027525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-maris-grado-aquileia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
