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

## Batch 624 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B LUGHERA
- **id:** `65b7dbaf-7016-40b7-8e10-4f143a71cd4a`
- **source:** onboarding
- **slug:** `b-b-lughera-tula`
- **città:** Tula
- **indirizzo:** Via S. Sebastiano, 5, 07010 Tula SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lughera-tula
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11328648965983555636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lughera-tula.it.html

### 2. L'ago nel pagliaio
- **id:** `95d9c180-a30d-4f4d-a7d6-1e2d4d2da6dc`
- **source:** onboarding
- **slug:** `l-ago-nel-pagliaio-turbigo`
- **città:** Turbigo
- **indirizzo:** Via Giacomo Matteotti, 34, 20029 Turbigo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ago-nel-pagliaio-turbigo
- **sito:** http://lago-nel-pagliaio.com.es//
- **Google Maps:** https://maps.google.com/?cid=18350838594800561725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ago-nel-pagliaio-turbigo.it.html

### 3. B&B Adrian’s
- **id:** `6d70755a-e00d-40c7-84d1-974827262dd5`
- **source:** onboarding
- **slug:** `b-b-adrian-s-turi`
- **città:** Turi
- **indirizzo:** Via V.Grisanzio di Pinto, 17, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-adrian-s-turi
- **sito:** https://adrians-bb.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=7663595661678310381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-adrian-s-turi.it.html

### 4. B&B Relais del Marchese
- **id:** `3c1286f0-05ea-41cf-9fd5-124a83470657`
- **source:** onboarding
- **slug:** `b-b-relais-del-marchese-turi`
- **città:** Turi
- **indirizzo:** Via Forno D'Addante, 16, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-del-marchese-turi
- **sito:** http://www.relaisdelmarchese.it/
- **Google Maps:** https://maps.google.com/?cid=11644039760819942143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-del-marchese-turi.it.html

### 5. Dimora Rossi
- **id:** `1cdb51f2-09c6-4bf2-be24-9dfc6554e756`
- **source:** onboarding
- **slug:** `dimora-rossi-turi`
- **città:** Turi
- **indirizzo:** Via Sedile, 8, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-rossi-turi
- **sito:** http://www.dimorarossi.it/it/
- **Google Maps:** https://maps.google.com/?cid=18303216376947891849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-rossi-turi.it.html

### 6. Domus Klara
- **id:** `694d067e-4ff1-4cc4-910c-424774c05e25`
- **source:** onboarding
- **slug:** `domus-klara-turi`
- **città:** Turi
- **indirizzo:** Via S. Paolo, 5, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-klara-turi
- **sito:** https://danielstravelexperience.eu/domus-klara-italy
- **Google Maps:** https://maps.google.com/?cid=13500851334855361884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-klara-turi.it.html

### 7. Holiday Residence di Michele Lucente
- **id:** `7192e261-b892-42b9-a450-132340c6c968`
- **source:** onboarding
- **slug:** `holiday-residence-di-michele-lucente-turi`
- **città:** Turi
- **indirizzo:** SP 65 Casamassima/ Conversano km3, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-residence-di-michele-lucente-turi
- **sito:** http://www.holidayresidence.it/
- **Google Maps:** https://maps.google.com/?cid=18158246761023010599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-residence-di-michele-lucente-turi.it.html

### 8. La Casetta B&B
- **id:** `15135149-4131-4ff9-bd70-d47982b60229`
- **source:** onboarding
- **slug:** `la-casetta-b-b-turi`
- **città:** Turi
- **indirizzo:** Via Palombaro, 80, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-b-b-turi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10381211483903612952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-b-b-turi.it.html

### 9. La Torre del Tempo
- **id:** `137e2a13-8da4-405d-9be4-0ac4c28cfb5f`
- **source:** onboarding
- **slug:** `la-torre-del-tempo-turi`
- **città:** Turi
- **indirizzo:** Via Giuseppe Massari, 14, 70010 Turi BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-del-tempo-turi
- **sito:** http://www.latorredeltempo.it/
- **Google Maps:** https://maps.google.com/?cid=2963439136710020775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-del-tempo-turi.it.html

### 10. Agriturismo Su Massaiu
- **id:** `56640c16-01d2-4211-af96-ec6efbe13bb5`
- **source:** onboarding
- **slug:** `agriturismo-su-massaiu-albagiara`
- **città:** Turri
- **indirizzo:** SP 46, Km 12/300, 09020 Turri VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-massaiu-albagiara
- **sito:** http://www.agriturismosumassaiu.it/
- **Google Maps:** https://maps.google.com/?cid=1347990816443985341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-massaiu-albagiara.it.html

### 11. resort regis
- **id:** `adc04880-3f2f-45db-b604-7d6c46b262c9`
- **source:** onboarding
- **slug:** `resort-regis-turrivalignani`
- **città:** Turrivalignani
- **indirizzo:** Via Pescarina, 1, 65020 Turrivalignani PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-regis-turrivalignani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1042867594192496652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-regis-turrivalignani.it.html

### 12. Hotel Villa Cirigliano
- **id:** `9bc9e291-8a8b-4ff8-9bb7-18ec37aad606`
- **source:** onboarding
- **slug:** `hotel-villa-cirigliano-canna`
- **città:** Tursi
- **indirizzo:** Pane E Vino, 75028 Tursi MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-cirigliano-canna
- **sito:** http://www.hotelvillacirigliano.it/
- **Google Maps:** https://maps.google.com/?cid=17877652511071030076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-cirigliano-canna.it.html

### 13. Moma-hotel
- **id:** `e6c455f7-238f-4210-abf3-84505e273305`
- **source:** onboarding
- **slug:** `moma-hotel-tusa`
- **città:** Tusa
- **indirizzo:** Via Croce MIssione, 98079 Tusa ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moma-hotel-tusa
- **sito:** http://www.moma-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=5405947292556279482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moma-hotel-tusa.it.html

### 14. Arcipelago di Arte et Agricoltura
- **id:** `562cca20-119c-43cf-90e6-827a30e62b71`
- **source:** onboarding
- **slug:** `arcipelago-di-arte-et-agricoltura-tuscania`
- **città:** Tuscania
- **indirizzo:** Str. Poggio della Ginestra, km 3.700, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcipelago-di-arte-et-agricoltura-tuscania
- **sito:** http://www.arteagricoltura.com/
- **Google Maps:** https://maps.google.com/?cid=4937499375026438695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcipelago-di-arte-et-agricoltura-tuscania.it.html

### 15. La Stalla
- **id:** `d2a94424-bc2f-4380-a6b7-844a0bf67441`
- **source:** onboarding
- **slug:** `la-stalla-tuscania`
- **città:** Tuscania
- **indirizzo:** Via dell'Olivo, 63/1, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stalla-tuscania
- **sito:** https://la-stalla.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=9108992600955352926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stalla-tuscania.it.html

### 16. La Torretta
- **id:** `aceef514-ac36-4735-9789-755b1d1c6fa8`
- **source:** onboarding
- **slug:** `la-torretta-tuscania`
- **città:** Tuscania
- **indirizzo:** Via della Torretta, 11, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torretta-tuscania
- **sito:** https://www.latorretta.biz/
- **Google Maps:** https://maps.google.com/?cid=11324237887037199891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torretta-tuscania.it.html

### 17. Locanda Di Mirandolina B&B Ristorante
- **id:** `99cc7cc3-6429-4296-a67f-012a040b633f`
- **source:** onboarding
- **slug:** `locanda-di-mirandolina-b-b-ristorante-tuscania`
- **città:** Tuscania
- **indirizzo:** Via Pozzo Bianco, 40, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-mirandolina-b-b-ristorante-tuscania
- **sito:** http://www.mirandolina.it/
- **Google Maps:** https://maps.google.com/?cid=283243124309199790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-mirandolina-b-b-ristorante-tuscania.it.html

### 18. Om Palace
- **id:** `10a1b3c5-82da-4c62-82ae-3d3e77fe0b4e`
- **source:** onboarding
- **slug:** `om-palace-tuscania`
- **città:** Tuscania
- **indirizzo:** Via Piansano, 8, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/om-palace-tuscania
- **sito:** https://om-palace.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=1043562294517448037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/om-palace-tuscania.it.html

### 19. Residenze del Bosco
- **id:** `73f1d012-cc66-4400-ba05-800749020888`
- **source:** onboarding
- **slug:** `residenze-del-bosco-tuscania`
- **città:** Tuscania
- **indirizzo:** Via Della Annessione, 33-35, 01017 Tuscania VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-del-bosco-tuscania
- **sito:** https://www.storiediterraedidolcezza.it/residenze-del-bosco/
- **Google Maps:** https://maps.google.com/?cid=17206319926694034805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-del-bosco-tuscania.it.html

### 20. Cà Gioel
- **id:** `8bf4b1ed-2d92-4ae7-8394-4048a4291a10`
- **source:** onboarding
- **slug:** `ca-gioel-ubiale-clanezzo`
- **città:** Ubiale Clanezzo
- **indirizzo:** Via Martiri Libertà, 4, 24010 Ubiale Clanezzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-gioel-ubiale-clanezzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1582236822044069443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-gioel-ubiale-clanezzo.it.html

### 21. Cascina Belvedì Ristorante Albergo
- **id:** `edf615b8-7df5-4812-9d29-30feb3f84d7d`
- **source:** onboarding
- **slug:** `cascina-belvedi-ristorante-albergo-ubiale-clanezzo`
- **città:** Ubiale Clanezzo
- **indirizzo:** Via Belvedere, 4, 24010 Ubiale Clanezzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-belvedi-ristorante-albergo-ubiale-clanezzo
- **sito:** http://www.cascinabelvedi.it/
- **Google Maps:** https://maps.google.com/?cid=14498659700295730777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-belvedi-ristorante-albergo-ubiale-clanezzo.it.html

### 22. Al Palazzetto
- **id:** `fdfc852b-8bf8-45f3-82f7-6df320c017b0`
- **source:** onboarding
- **slug:** `al-palazzetto-udine`
- **città:** Udine
- **indirizzo:** Vicolo Gorgo, 3, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-palazzetto-udine
- **sito:** https://www.alpalazzetto.it/
- **Google Maps:** https://maps.google.com/?cid=10094402042564647038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-palazzetto-udine.it.html

### 23. Albergo Residenza al Teatro
- **id:** `9e0a2f35-d01e-4a46-8a4b-a69e3946a375`
- **source:** onboarding
- **slug:** `albergo-residenza-al-teatro-udine`
- **città:** Udine
- **indirizzo:** Via Pracchiuso, 38, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residenza-al-teatro-udine
- **sito:** https://www.albergoresidenzateatro.com/
- **Google Maps:** https://maps.google.com/?cid=10023024999149228837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residenza-al-teatro-udine.it.html

### 24. Astoria Hotel Italia
- **id:** `4f9d81e1-c0c9-4e58-9a75-a19a7a5a830a`
- **source:** onboarding
- **slug:** `astoria-hotel-italia-udine`
- **città:** Udine
- **indirizzo:** Piazza XX Settembre, 24, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astoria-hotel-italia-udine
- **sito:** http://www.hotelastoria.udine.it/
- **Google Maps:** https://maps.google.com/?cid=16424109429103645234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astoria-hotel-italia-udine.it.html

### 25. B&B Benvenuti
- **id:** `8fef653c-7fb5-4de0-89ba-2c564d515bcb`
- **source:** onboarding
- **slug:** `b-b-benvenuti-udine`
- **città:** Udine
- **indirizzo:** Via Cormor, 81, 33030 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benvenuti-udine
- **sito:** http://www.bandbbenvenuti.it/
- **Google Maps:** https://maps.google.com/?cid=3067091242722885875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benvenuti-udine.it.html

### 26. B&B HOTEL Udine
- **id:** `8057f401-719d-4933-8f7d-e17d560d2d9b`
- **source:** onboarding
- **slug:** `b-b-hotel-udine-udine`
- **città:** Udine
- **indirizzo:** Via Duino, 8, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-udine-udine
- **sito:** https://www.hotel-bb.com/it/hotel/udine?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=4618091984285958610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-udine-udine.it.html

### 27. B&B Villa mi Sueño
- **id:** `5f2afdf9-c9dc-4c52-902c-0c39d2bae014`
- **source:** onboarding
- **slug:** `b-b-villa-mi-sueno-udine`
- **città:** Udine
- **indirizzo:** Via Antonio Feruglio, 1, 33035 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-mi-sueno-udine
- **sito:** https://villamisueño.it/
- **Google Maps:** https://maps.google.com/?cid=2170947733526463228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-mi-sueno-udine.it.html

### 28. Bed & Breakfast "Al Teatro"
- **id:** `f4d19918-f742-41ee-a04b-ae69f2e9163e`
- **source:** onboarding
- **slug:** `bed-breakfast-al-teatro-udine`
- **città:** Udine
- **indirizzo:** Viale Trieste, 18, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-teatro-udine
- **sito:** https://www.bbalteatroudine.it/
- **Google Maps:** https://maps.google.com/?cid=8302118027483626833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-teatro-udine.it.html

### 29. Best Western Hotel Continental
- **id:** `8e7a1bb2-719a-4021-b4fb-7b7a1436eb05`
- **source:** onboarding
- **slug:** `best-western-hotel-continental-udine`
- **città:** Udine
- **indirizzo:** Via Tricesimo, 71, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-continental-udine
- **sito:** https://www.bestwestern.com/it_IT/book/hotel-details.98317.html?iata=00171880&ssob=BLBWI0004G&cid=BLBWI0004G:google:gmb:98317
- **Google Maps:** https://maps.google.com/?cid=3491407558444265020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-continental-udine.it.html

### 30. Chiarelli House
- **id:** `5eca417d-daae-47f2-aaab-ce02e3f193e1`
- **source:** onboarding
- **slug:** `chiarelli-house-udine`
- **città:** Udine
- **indirizzo:** Via Partistagno, 7, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiarelli-house-udine
- **sito:** http://chiarelli-house.mydirectstay.com/
- **Google Maps:** https://maps.google.com/?cid=1685595082259541660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiarelli-house-udine.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
