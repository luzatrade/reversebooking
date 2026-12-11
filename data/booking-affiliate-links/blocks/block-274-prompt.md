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

## Batch 274 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Serenella
- **id:** `1e58bff0-fda7-42da-8972-3db590106631`
- **source:** onboarding
- **slug:** `albergo-serenella-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Località Zortea, 56, 38050 Zortea TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-serenella-canal-san-bovo
- **sito:** http://www.albergoserenella.net/
- **Google Maps:** https://maps.google.com/?cid=10826811092789604583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-serenella-canal-san-bovo.it.html

### 2. CASA MARIA Bed & Breakfast
- **id:** `ff27f374-b14b-4a12-838d-9c9781bd59af`
- **source:** onboarding
- **slug:** `casa-maria-bed-breakfast-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Località Danoli, 1, 38050 Canal San Bovo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-maria-bed-breakfast-canal-san-bovo
- **sito:** https://www.visittrentino.info/it/dove-dormire/cerca-prenota/ORLER-MARIA-CASA-MARIA-appartamento-vacanze-Canal-San-Bovo_ad-36940362
- **Google Maps:** https://maps.google.com/?cid=11451523558929618894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-maria-bed-breakfast-canal-san-bovo.it.html

### 3. Eco-Baita Natura Spensierata
- **id:** `ae8e5f76-e54e-4b11-b4a7-3c20f7b6539f`
- **source:** onboarding
- **slug:** `eco-baita-natura-spensierata-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Località Simbolda, 88, 38050 Canal San Bovo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-baita-natura-spensierata-canal-san-bovo
- **sito:** https://www.naturaspensierata.it/
- **Google Maps:** https://maps.google.com/?cid=3057599158843613063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-baita-natura-spensierata-canal-san-bovo.it.html

### 4. Family Hotel Colfosco San Martino di Castrozza
- **id:** `7fb8cdc4-9c7b-425e-afbd-4f103449c741`
- **source:** onboarding
- **slug:** `family-hotel-colfosco-san-martino-di-castrozza-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via Passo Rolle, 20, 38058 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/family-hotel-colfosco-san-martino-di-castrozza-canal-san-bovo
- **sito:** http://www.hotelcolfosco.it/
- **Google Maps:** https://maps.google.com/?cid=14261457890549667681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/family-hotel-colfosco-san-martino-di-castrozza-canal-san-bovo.it.html

### 5. GH Hotel Fratazza
- **id:** `23041043-00ff-4574-83a7-d3768c7d0710`
- **source:** onboarding
- **slug:** `gh-hotel-fratazza-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via Passo Rolle, 2, 38058 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-hotel-fratazza-canal-san-bovo
- **sito:** https://www.hotelfratazza.it/
- **Google Maps:** https://maps.google.com/?cid=7221089508483679879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-hotel-fratazza-canal-san-bovo.it.html

### 6. Hotel Astoria
- **id:** `5b2a937a-5471-4e5e-a29f-06614ab71079`
- **source:** onboarding
- **slug:** `hotel-astoria-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Viale Italia, 2, 38054 Primiero San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-canal-san-bovo
- **sito:** http://astoriaprimiero.it/
- **Google Maps:** https://maps.google.com/?cid=16941132221209214756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-canal-san-bovo.it.html

### 7. Hotel Castel Pietra
- **id:** `3300fb1c-34e4-44b6-b1e9-68b5c8c4080b`
- **source:** onboarding
- **slug:** `hotel-castel-pietra-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via Venezia, 28, 38054 Transacqua TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castel-pietra-canal-san-bovo
- **sito:** https://www.hotelcastelpietra.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=10718646841341836850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castel-pietra-canal-san-bovo.it.html

### 8. Hotel Plank
- **id:** `ac76b663-041f-40e8-ba6a-80008c39785e`
- **source:** onboarding
- **slug:** `hotel-plank-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via Laghetto, 35, 38054 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plank-canal-san-bovo
- **sito:** http://www.hotelplank.it/
- **Google Maps:** https://maps.google.com/?cid=15374532519791900341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plank-canal-san-bovo.it.html

### 9. Park Hotel Miramonti
- **id:** `833f6317-401b-437a-bc44-39865bc88827`
- **source:** onboarding
- **slug:** `park-hotel-miramonti-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** V. Hermann Panzer, 2, 38054 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-miramonti-canal-san-bovo
- **sito:** http://www.parkhotelmiramonti.com/
- **Google Maps:** https://maps.google.com/?cid=6604315746880773033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-miramonti-canal-san-bovo.it.html

### 10. Residence Lastei
- **id:** `afd4ce8a-724b-4a51-a563-1665f921b65c`
- **source:** onboarding
- **slug:** `residence-lastei-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** V. Hermann Panzer, 3, 38054 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-lastei-canal-san-bovo
- **sito:** https://www.residencehotels.com/lastei/
- **Google Maps:** https://maps.google.com/?cid=5862670165652540243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-lastei-canal-san-bovo.it.html

### 11. Affittacamera Da Felice
- **id:** `59aca6a2-365b-45d7-baa1-681a80ec3123`
- **source:** onboarding
- **slug:** `affittacamera-da-felice-avellino`
- **città:** Canale
- **indirizzo:** Via Ferrari Canale, 13, 83028 Canale AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamera-da-felice-avellino
- **sito:** http://affittacamera-da-felice.com.es/
- **Google Maps:** https://maps.google.com/?cid=3555793043005394672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamera-da-felice-avellino.it.html

### 12. Agrisuite Le Querce del Vareglio
- **id:** `77ce5773-bb95-46b7-89e1-ca4c47103c8f`
- **source:** onboarding
- **slug:** `agrisuite-le-querce-del-vareglio-canale`
- **città:** Canale
- **indirizzo:** Cascina Vareglio, 12043 Canale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrisuite-le-querce-del-vareglio-canale
- **sito:** http://www.lequercedelvareglio.com/
- **Google Maps:** https://maps.google.com/?cid=9802945720854228904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrisuite-le-querce-del-vareglio-canale.it.html

### 13. Casa Marchisio
- **id:** `e6d6da2c-4ac0-4d89-ad8e-c4d6cfff47d4`
- **source:** onboarding
- **slug:** `casa-marchisio-canale`
- **città:** Canale
- **indirizzo:** Piazza S. Bernardino, 35, 12043 Canale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marchisio-canale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14836454446937588145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marchisio-canale.it.html

### 14. Spa Roero Relax Resort
- **id:** `ae4c913e-b6de-4754-90ae-04b9c2abf0e5`
- **source:** onboarding
- **slug:** `spa-roero-relax-resort-canale`
- **città:** Canale
- **indirizzo:** Via Valentino, 16, 12043 Canale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spa-roero-relax-resort-canale
- **sito:** http://www.sparoerorelaxresort.com/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=18069101125458043136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spa-roero-relax-resort-canale.it.html

### 15. Villa Cornarea
- **id:** `d39b41db-07d0-4618-b5df-6baf246324d3`
- **source:** onboarding
- **slug:** `villa-cornarea-canale`
- **città:** Canale
- **indirizzo:** Via Valentino, 12043 Canale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cornarea-canale
- **sito:** http://www.villacornarea.com/
- **Google Maps:** https://maps.google.com/?cid=9994366211384196468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cornarea-canale.it.html

### 16. Villa Tiboldi
- **id:** `06b6b0ff-2a43-4a77-8b28-8cd9cf1a4993`
- **source:** onboarding
- **slug:** `villa-tiboldi-canale`
- **città:** Canale
- **indirizzo:** Località Tiboldi, 127, 12043 Canale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tiboldi-canale
- **sito:** http://www.villatiboldi.com/
- **Google Maps:** https://maps.google.com/?cid=4234649867444213059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tiboldi-canale.it.html

### 17. Albergo Felice - Hotel Falcade
- **id:** `dfdd189a-76df-4fdb-af7c-cabe5057a335`
- **source:** onboarding
- **slug:** `albergo-felice-hotel-falcade-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Lungo Tegosa, 43, 32020 Caviola BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-felice-hotel-falcade-canale-d-agordo
- **sito:** http://www.albergofelice.it/it/
- **Google Maps:** https://maps.google.com/?cid=7109730630163053594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-felice-hotel-falcade-canale-d-agordo.it.html

### 18. Albergo Ristorante Alle Codole
- **id:** `27690941-c2a9-444d-a2e1-1e4d0ade24c5`
- **source:** onboarding
- **slug:** `albergo-ristorante-alle-codole-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Via XX Agosto, 29, 32020 Canale d'Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alle-codole-canale-d-agordo
- **sito:** http://www.allecodole.eu/
- **Google Maps:** https://maps.google.com/?cid=13345067191479002513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alle-codole-canale-d-agordo.it.html

### 19. Albergo Rondinella
- **id:** `c7f103cc-9af9-43d7-b676-39beffe5a554`
- **source:** onboarding
- **slug:** `albergo-rondinella-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Frazione Feder, 64/66, 32020 Canale d'Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rondinella-canale-d-agordo
- **sito:** http://rondinellahotelfeder.com/
- **Google Maps:** https://maps.google.com/?cid=8852236738330045539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rondinella-canale-d-agordo.it.html

### 20. B&B Dolomites
- **id:** `f0b774f8-9904-465e-85ff-1d39c2440910`
- **source:** onboarding
- **slug:** `b-b-dolomites-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Via al Forn, 1, 32020 Canale d'Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolomites-canale-d-agordo
- **sito:** http://bbdolomites.com/
- **Google Maps:** https://maps.google.com/?cid=7568647224580947139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolomites-canale-d-agordo.it.html

### 21. B&B El Lares | B&B L'avez
- **id:** `31c92db0-5efd-424b-983d-fd85573ea7bd`
- **source:** onboarding
- **slug:** `b-b-el-lares-b-b-l-avez-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Via Lotta, 34, 32020 Canale d'Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-el-lares-b-b-l-avez-canale-d-agordo
- **sito:** https://www.dolomitirentals.com/
- **Google Maps:** https://maps.google.com/?cid=5435330545062216624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-el-lares-b-b-l-avez-canale-d-agordo.it.html

### 22. Garnì Costa
- **id:** `c37e9fd6-e23a-4bf8-aa7d-849538c37089`
- **source:** onboarding
- **slug:** `garni-costa-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Piazza Serafini, 6, 32020 Canale d'Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-costa-canale-d-agordo
- **sito:** http://www.garnicosta.com/
- **Google Maps:** https://maps.google.com/?cid=5527574343282480732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-costa-canale-d-agordo.it.html

### 23. Hotel Belvedere
- **id:** `8a3b11dd-b4f9-452e-8cee-b1f6c924032b`
- **source:** onboarding
- **slug:** `hotel-belvedere-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Via Giuseppe Garibaldi, 28, 32020 Piè Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-canale-d-agordo
- **sito:** http://www.belvederehotel.info/
- **Google Maps:** https://maps.google.com/?cid=8987320416546361198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-canale-d-agordo.it.html

### 24. Hotel Orsa Maggiore
- **id:** `534cd1a8-a53e-47f2-87a3-38f8407e6c64`
- **source:** onboarding
- **slug:** `hotel-orsa-maggiore-canale-d-agordo`
- **città:** Canale d'Agordo
- **indirizzo:** Corso Italia, 57, 32020 Piè Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orsa-maggiore-canale-d-agordo
- **sito:** http://www.hotelorsamaggiore.net/
- **Google Maps:** https://maps.google.com/?cid=1530541711755277295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orsa-maggiore-canale-d-agordo.it.html

### 25. Il Casale della Merenda
- **id:** `75fc7a2b-18e8-4ce9-b3f5-fd74c1ef6af3`
- **source:** onboarding
- **slug:** `il-casale-della-merenda-canale-monterano`
- **città:** Canale Monterano
- **indirizzo:** di merenda 7,, Via Casale, 00060 Canale Monterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-della-merenda-canale-monterano
- **sito:** https://il-casale-della-merenda.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=620997849560925483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-della-merenda-canale-monterano.it.html

### 26. La Corte dei Signoretti
- **id:** `eb4ecc54-9ef9-4791-a70c-73287bf85dea`
- **source:** onboarding
- **slug:** `la-corte-dei-signoretti-canale-monterano`
- **città:** Canale Monterano
- **indirizzo:** Via Monterano, 5, 00060 Canale Monterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-dei-signoretti-canale-monterano
- **sito:** https://it.cortesignoretti.com/
- **Google Maps:** https://maps.google.com/?cid=989319576953395620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-dei-signoretti-canale-monterano.it.html

### 27. La Torretta
- **id:** `feb4cb6d-a0bc-4aa4-a39a-9ac2adebe5ce`
- **source:** onboarding
- **slug:** `la-torretta-canale-monterano`
- **città:** Canale Monterano
- **indirizzo:** S.S. 493 km 32,600, 00060 Canale Monterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torretta-canale-monterano
- **sito:** https://www.tenutalatorretta.it/
- **Google Maps:** https://maps.google.com/?cid=546189404325802960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torretta-canale-monterano.it.html

### 28. Terme di Stigliano - Hotel & Spa
- **id:** `72126e24-7b54-46da-9291-bf5c9cff4dd7`
- **source:** onboarding
- **slug:** `terme-di-stigliano-hotel-spa-canale-monterano`
- **città:** Canale Monterano
- **indirizzo:** Via Bagni di Stigliano, 2, 00060 Canale Monterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-di-stigliano-hotel-spa-canale-monterano
- **sito:** http://www.termedistigliano.it/
- **Google Maps:** https://maps.google.com/?cid=14203985208753924402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-di-stigliano-hotel-spa-canale-monterano.it.html

### 29. Albergo Azola
- **id:** `cd5b72aa-94a5-4874-9bac-bec174848e3b`
- **source:** onboarding
- **slug:** `albergo-azola-canazei`
- **città:** Canazei
- **indirizzo:** Via de Piè, 7, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-azola-canazei
- **sito:** http://www.azola.it/
- **Google Maps:** https://maps.google.com/?cid=8160321275812177446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-azola-canazei.it.html

### 30. Albergo Canazei
- **id:** `3a714d7e-c529-45ff-af50-fa52a8523fbb`
- **source:** onboarding
- **slug:** `albergo-canazei-canazei`
- **città:** Canazei
- **indirizzo:** Via di Parèda, 34, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-canazei-canazei
- **sito:** http://www.albergocanazei.it/
- **Google Maps:** https://maps.google.com/?cid=10807391110433315123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-canazei-canazei.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
