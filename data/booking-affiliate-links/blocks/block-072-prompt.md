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

## Batch 072 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Palazzo Pallini
- **id:** `d384a5a0-2944-485f-a6ab-5e02e2c6c17e`
- **source:** onboarding
- **slug:** `palazzo-pallini-antrodoco`
- **città:** Antrodoco
- **indirizzo:** Corso Roma, 12, 02013 Antrodoco RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-pallini-antrodoco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6281767481080986536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-pallini-antrodoco.it.html

### 2. Albergo Ristorante Lago Pineta
- **id:** `e6fc42f1-4531-43af-a100-9dfa60bf0951`
- **source:** onboarding
- **slug:** `albergo-ristorante-lago-pineta-antrona-schieranco`
- **città:** Antrona Schieranco
- **indirizzo:** 15, Regione Lago Pineta, 28841 Antrona Schieranco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-lago-pineta-antrona-schieranco
- **sito:** http://www.lagopineta.com/web/
- **Google Maps:** https://maps.google.com/?cid=16714579866519613545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-lago-pineta-antrona-schieranco.it.html

### 3. Albergo Ristorante Regina bognanco Verbania
- **id:** `738e762b-af46-448c-aa19-996146ddbb31`
- **source:** onboarding
- **slug:** `albergo-ristorante-regina-bognanco-verbania-antrona-schieranco`
- **città:** Antrona Schieranco
- **indirizzo:** Via Guglielmo Marconi, 2, 28842 Fonti VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-regina-bognanco-verbania-antrona-schieranco
- **sito:** http://albergo-ristorante-regina.com.es/
- **Google Maps:** https://maps.google.com/?cid=13793938150238014330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-regina-bognanco-verbania-antrona-schieranco.it.html

### 4. B&B La vecchia posta
- **id:** `99e45b64-4786-4433-b363-4423712884fb`
- **source:** onboarding
- **slug:** `b-b-la-vecchia-posta-antrona-schieranco`
- **città:** Antrona Schieranco
- **indirizzo:** Via Guglielmo Marconi, 16, 28841 Antrona Schieranco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vecchia-posta-antrona-schieranco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1952642436706490074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vecchia-posta-antrona-schieranco.it.html

### 5. Ristorante Alpino di Minerali Manuela & C. S.a.s.
- **id:** `f495b343-6818-4e26-b5b4-7c72685c3129`
- **source:** onboarding
- **slug:** `ristorante-alpino-di-minerali-manuela-c-s-a-s-antrona-schieranco`
- **città:** Antrona Schieranco
- **indirizzo:** Localita' Cheggio, 28841 Antronapiana, Antrona Schieranco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-alpino-di-minerali-manuela-c-s-a-s-antrona-schieranco
- **sito:** https://albergoalpinocheggio.it/
- **Google Maps:** https://maps.google.com/?cid=6901701713373184154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-alpino-di-minerali-manuela-c-s-a-s-antrona-schieranco.it.html

### 6. Agriturismo Locanda Nido d'Aquila
- **id:** `0cd77862-7840-4577-b8fd-d138dcc27046`
- **source:** onboarding
- **slug:** `agriturismo-locanda-nido-d-aquila-anversa-degli-abruzzi`
- **città:** Anversa degli Abruzzi
- **indirizzo:** Piazza Risorgimento, 67030 Castrovalva AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-locanda-nido-d-aquila-anversa-degli-abruzzi
- **sito:** http://www.chefdavidenanni.it/
- **Google Maps:** https://maps.google.com/?cid=16490835839447146949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-locanda-nido-d-aquila-anversa-degli-abruzzi.it.html

### 7. La Porta dei Parchi
- **id:** `5fc5203d-9831-48cc-9efb-42e6cce109a7`
- **source:** onboarding
- **slug:** `la-porta-dei-parchi-anversa-degli-abruzzi`
- **città:** Anversa degli Abruzzi
- **indirizzo:** Loc. Fonte di Curzio, via San Carlo, 67030 Anversa degli Abruzzi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-porta-dei-parchi-anversa-degli-abruzzi
- **sito:** http://www.laportadeiparchi.it/
- **Google Maps:** https://maps.google.com/?cid=9068875429843021103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-porta-dei-parchi-anversa-degli-abruzzi.it.html

### 8. Cascina di Nonna Teresa
- **id:** `cb76b4ea-a195-4350-b8b6-3d4c376ec923`
- **source:** onboarding
- **slug:** `cascina-di-nonna-teresa-anzano-del-parco`
- **città:** Anzano del Parco
- **indirizzo:** Via Piave, 8, 22040 Anzano del Parco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-di-nonna-teresa-anzano-del-parco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8860950988584411772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-di-nonna-teresa-anzano-del-parco.it.html

### 9. Hotel La Casa del Mulino
- **id:** `eca50449-3cb8-4df8-b2d0-aec0fa49475f`
- **source:** onboarding
- **slug:** `hotel-la-casa-del-mulino-anzano-del-parco`
- **città:** Anzano del Parco
- **indirizzo:** Via Giuseppe Mazzini, 7, 22046 Baggero CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-casa-del-mulino-anzano-del-parco
- **sito:** https://www.casadelmulino.com/
- **Google Maps:** https://maps.google.com/?cid=2049216278905955797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-casa-del-mulino-anzano-del-parco.it.html

### 10. Ristorante La Scaletta Hotel
- **id:** `3c5ec85c-2824-4790-8e06-d84c52ab8def`
- **source:** onboarding
- **slug:** `ristorante-la-scaletta-hotel-anzano-del-parco`
- **città:** Anzano del Parco
- **indirizzo:** Via Milano, 30, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-la-scaletta-hotel-anzano-del-parco
- **sito:** http://www.trattorialascaletta.it/
- **Google Maps:** https://maps.google.com/?cid=596316049600701015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-la-scaletta-hotel-anzano-del-parco.it.html

### 11. Agriturismo La Cerasola - Masseria Grosso
- **id:** `f100d3b5-62fd-4ca3-b471-0e2388f0d451`
- **source:** onboarding
- **slug:** `agriturismo-la-cerasola-masseria-grosso-anzano-di-puglia`
- **città:** Anzano di Puglia
- **indirizzo:** 41.154493099672955, 15.247113658560066, 71020 Monteleone di Puglia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cerasola-masseria-grosso-anzano-di-puglia
- **sito:** http://agriturismolacerasola.it/
- **Google Maps:** https://maps.google.com/?cid=17219804667292494259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cerasola-masseria-grosso-anzano-di-puglia.it.html

### 12. B&B A Voir
- **id:** `87dfdc27-8212-4aea-9706-f1b34be7a92a`
- **source:** onboarding
- **slug:** `b-b-a-voir-anzi`
- **città:** Anzi
- **indirizzo:** Via Cesare Beccaria, 11, 85010 Anzi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-voir-anzi
- **sito:** https://www.instagram.com/a_voir.bedandbreakfast/
- **Google Maps:** https://maps.google.com/?cid=15853701772030026656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-voir-anzi.it.html

### 13. Albachiara Bed & Breakfast
- **id:** `25da643e-c5b4-4030-b248-73f5c90925d9`
- **source:** onboarding
- **slug:** `albachiara-bed-breakfast-anzio`
- **città:** Anzio
- **indirizzo:** Via dell' Armellino, 99, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albachiara-bed-breakfast-anzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=495413430887467993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albachiara-bed-breakfast-anzio.it.html

### 14. B&B ANZIO DI MARE E DI SALE
- **id:** `1f44e842-a77c-49c5-ad3b-f8ff4df5cb73`
- **source:** onboarding
- **slug:** `b-b-anzio-di-mare-e-di-sale-anzio`
- **città:** Anzio
- **indirizzo:** Via Severino Ferrari, n° 43, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-anzio-di-mare-e-di-sale-anzio
- **sito:** http://www.bebdimaredisale.it/
- **Google Maps:** https://maps.google.com/?cid=13271681718415379847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-anzio-di-mare-e-di-sale-anzio.it.html

### 15. B&B La villetta rossa
- **id:** `981c8fd4-d4c3-484b-8ee4-32715b5329e9`
- **source:** onboarding
- **slug:** `b-b-la-villetta-rossa-anzio`
- **città:** Anzio
- **indirizzo:** Via Benedetto Croce, 22, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villetta-rossa-anzio
- **sito:** https://www.hotelsitaloweb.com/bb-la-villetta-rossa/
- **Google Maps:** https://maps.google.com/?cid=12773956671925435952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villetta-rossa-anzio.it.html

### 16. Bed and Breakfast Villa Viviana
- **id:** `362fac8a-9bdc-446c-8b4c-620909780175`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-viviana-anzio`
- **città:** Anzio
- **indirizzo:** Via Colle Cocchino, 241, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-viviana-anzio
- **sito:** https://bedandbreakfastvillaviviana.top/
- **Google Maps:** https://maps.google.com/?cid=15553472508417748275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-viviana-anzio.it.html

### 17. Cavalieri D'Oro Luxury House ad Anzio
- **id:** `0c28c9f4-9a0f-417a-b5cd-8ecc4861a0c2`
- **source:** onboarding
- **slug:** `cavalieri-d-oro-luxury-house-ad-anzio-anzio`
- **città:** Anzio
- **indirizzo:** Piazzale Sant'Antonio, 3, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cavalieri-d-oro-luxury-house-ad-anzio-anzio
- **sito:** http://www.cavalieridoroanzio.it/
- **Google Maps:** https://maps.google.com/?cid=15985487874169761739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cavalieri-d-oro-luxury-house-ad-anzio-anzio.it.html

### 18. Grand Hotel Dei Cesari
- **id:** `d80bfbfd-3f20-4436-acb5-3e66968f995a`
- **source:** onboarding
- **slug:** `grand-hotel-dei-cesari-anzio`
- **città:** Anzio
- **indirizzo:** Via Mantova, 3, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-dei-cesari-anzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9770748773047427744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-dei-cesari-anzio.it.html

### 19. Hotel L'Approdo
- **id:** `62462fd6-c777-4d88-b0e1-d7ee6f260c04`
- **source:** onboarding
- **slug:** `hotel-l-approdo-anzio`
- **città:** Anzio
- **indirizzo:** Via Ardeatina, 74, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-approdo-anzio
- **sito:** http://www.lapprodohotelanzio.it/
- **Google Maps:** https://maps.google.com/?cid=11445397402877767234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-approdo-anzio.it.html

### 20. Hotel La Bussola Anzio
- **id:** `e8961fc0-b805-4c81-b48a-14825b17050f`
- **source:** onboarding
- **slug:** `hotel-la-bussola-anzio-anzio`
- **città:** Anzio
- **indirizzo:** Via Aldobrandini, 10, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bussola-anzio-anzio
- **sito:** https://www.bussolahotelanzio.com/
- **Google Maps:** https://maps.google.com/?cid=7269449017882625396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bussola-anzio-anzio.it.html

### 21. Hotel Parco dei Principi
- **id:** `6688a34d-0ace-48f3-84a1-b84d250351a5`
- **source:** onboarding
- **slug:** `hotel-parco-dei-principi-anzio`
- **città:** Anzio
- **indirizzo:** Via Nettunense, 61, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-dei-principi-anzio
- **sito:** http://www.hotelparcodeiprincipi.com/
- **Google Maps:** https://maps.google.com/?cid=1159616415143215538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-dei-principi-anzio.it.html

### 22. Hotel Riviera Anzio
- **id:** `8fa27266-f97c-4711-9c45-86e29cfede1d`
- **source:** onboarding
- **slug:** `hotel-riviera-anzio-anzio`
- **città:** Anzio
- **indirizzo:** Riviera Vittorio Mallozzi, 37, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-anzio-anzio
- **sito:** http://www.anzioriviera.com/
- **Google Maps:** https://maps.google.com/?cid=14039678745541042684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-anzio-anzio.it.html

### 23. Hotel Serpa
- **id:** `650e423a-0dd8-497b-829f-9f29bf6b9b16`
- **source:** onboarding
- **slug:** `hotel-serpa-anzio`
- **città:** Anzio
- **indirizzo:** Via Ardeatina, 264, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serpa-anzio
- **sito:** http://www.serpa-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=6076021201160828969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serpa-anzio.it.html

### 24. Hotel Villa Anna
- **id:** `e45861ab-dfaf-48cd-b70e-e9994946c971`
- **source:** onboarding
- **slug:** `hotel-villa-anna-anzio`
- **città:** Anzio
- **indirizzo:** Corso San Francesco, 159, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-anna-anzio
- **sito:** http://www.villa-anna.it/
- **Google Maps:** https://maps.google.com/?cid=8069656863089074480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-anna-anzio.it.html

### 25. La piazzetta Anzio
- **id:** `331c6038-e60c-451a-ba90-86d6d46d7db4`
- **source:** onboarding
- **slug:** `la-piazzetta-anzio-anzio`
- **città:** Anzio
- **indirizzo:** Via Alfredo Baccarini, 5, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-anzio-anzio
- **sito:** http://www.booking.com/
- **Google Maps:** https://maps.google.com/?cid=12451643189573051528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-anzio-anzio.it.html

### 26. Resort la Magnolia
- **id:** `984a01ca-efa9-438c-b906-e41948f2ff6b`
- **source:** onboarding
- **slug:** `resort-la-magnolia-anzio`
- **città:** Anzio
- **indirizzo:** V. delle Magnolie, 6, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-la-magnolia-anzio
- **sito:** http://www.resortlamagnolia.com/
- **Google Maps:** https://maps.google.com/?cid=12174295811389736643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-la-magnolia-anzio.it.html

### 27. TC Hotel
- **id:** `6b43ca62-c516-48fa-b2d5-d4aa15dffd00`
- **source:** onboarding
- **slug:** `tc-hotel-anzio`
- **città:** Anzio
- **indirizzo:** Via delle Tuberose, 6, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tc-hotel-anzio
- **sito:** http://tchotel.it/
- **Google Maps:** https://maps.google.com/?cid=10266702686568291928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tc-hotel-anzio.it.html

### 28. Villa Marina
- **id:** `6867cc50-8f5d-47eb-a2ed-17a7882b0898`
- **source:** onboarding
- **slug:** `villa-marina-anzio`
- **città:** Anzio
- **indirizzo:** Viale Severiano, 3, 00042 Anzio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marina-anzio
- **sito:** http://www.anzio-villamarina.it/
- **Google Maps:** https://maps.google.com/?cid=11080684715462620196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marina-anzio.it.html

### 29. Affittacamere Eroi
- **id:** `b951ff29-adb9-4a8f-9f38-1431ae5c1a6e`
- **source:** onboarding
- **slug:** `affittacamere-eroi-anzola-d-ossola`
- **città:** Anzola d'Ossola
- **indirizzo:** Via 42 Martiri, 221, 28924 Area Produttiva Stazione Fs VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-eroi-anzola-d-ossola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3910044278526637482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-eroi-anzola-d-ossola.it.html

### 30. B&B San Giorgio
- **id:** `99bd8f7f-4f06-4d35-a8fb-f7abd76c1c7a`
- **source:** onboarding
- **slug:** `b-b-san-giorgio-anzola-d-ossola`
- **città:** Anzola d'Ossola
- **indirizzo:** Via Provinciale, 37, 28859 Cosa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-giorgio-anzola-d-ossola
- **sito:** https://recommendedbykarin.com/b-amp-b-san-giorgio-trontano-italy
- **Google Maps:** https://maps.google.com/?cid=7017559264981586595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-giorgio-anzola-d-ossola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
