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

## Batch 278 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Collina del Faro S. R. L.
- **id:** `cd0fa4a1-d94a-41f0-a3ed-7b6d51f7c7ba`
- **source:** onboarding
- **slug:** `hotel-collina-del-faro-s-r-l-canicatt`
- **città:** Canicattì
- **indirizzo:** Via Giacomo Puccini, 29, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-collina-del-faro-s-r-l-canicatt
- **sito:** http://www.collinadelfaro.it/
- **Google Maps:** https://maps.google.com/?cid=15863056959615608564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-collina-del-faro-s-r-l-canicatt.it.html

### 2. AGRITURISMO MIO CAPITANO 2 canicattini bagni
- **id:** `57bc20ff-a657-459e-a889-7254772e1fb6`
- **source:** onboarding
- **slug:** `agriturismo-mio-capitano-2-canicattini-bagni-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** strada provinciale 74, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mio-capitano-2-canicattini-bagni-canicattini-bagni
- **sito:** http://www.facebook.com/pages/MIO-CAPITANO-2-Canicattini-Agriturismo-con-Ristorante-e-Alloggi/247028308799256
- **Google Maps:** https://maps.google.com/?cid=16093868371612743871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mio-capitano-2-canicattini-bagni-canicattini-bagni.it.html

### 3. B&b Villa Erminia
- **id:** `ab4f71c3-0d43-4624-9e03-47d5546442e2`
- **source:** onboarding
- **slug:** `b-b-villa-erminia-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Contrada Bosco di Sopra, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-erminia-canicattini-bagni
- **sito:** https://santiagorecommends.eu/villa-erminia-canicattini-bagni-italy
- **Google Maps:** https://maps.google.com/?cid=13953443900342384060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-erminia-canicattini-bagni.it.html

### 4. Eremo Madonna Delle Grazie
- **id:** `08e9b734-941b-42ce-af17-6fb22a9c4d8a`
- **source:** onboarding
- **slug:** `eremo-madonna-delle-grazie-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** SP4, 96012 Montagna SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eremo-madonna-delle-grazie-canicattini-bagni
- **sito:** http://www.eremomadonnadellegrazie.it/
- **Google Maps:** https://maps.google.com/?cid=15909568909402266776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eremo-madonna-delle-grazie-canicattini-bagni.it.html

### 5. Joanne B&B
- **id:** `d83d0ef5-162b-4f00-9ac4-8e9da2ce6970`
- **source:** onboarding
- **slug:** `joanne-b-b-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Via Messina, 25, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/joanne-b-b-canicattini-bagni
- **sito:** https://sofierecommends.eu/giacchi-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=104293750338329476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/joanne-b-b-canicattini-bagni.it.html

### 6. Morfeo B&B
- **id:** `f4eb07e0-0405-459d-ace8-7da672dfa28d`
- **source:** onboarding
- **slug:** `morfeo-b-b-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Via Umberto, 367, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morfeo-b-b-canicattini-bagni
- **sito:** http://morfeobb.com/
- **Google Maps:** https://maps.google.com/?cid=12461258753548948847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morfeo-b-b-canicattini-bagni.it.html

### 7. Mundus Terrae Country House
- **id:** `e48ca4f3-9b4b-4f7d-a544-8f795752d638`
- **source:** onboarding
- **slug:** `mundus-terrae-country-house-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Contrada Bosco di Sopra, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mundus-terrae-country-house-canicattini-bagni
- **sito:** http://www.mundusterrae.com/
- **Google Maps:** https://maps.google.com/?cid=10499801063371463561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mundus-terrae-country-house-canicattini-bagni.it.html

### 8. Palazzo Gaia
- **id:** `bc937c71-6b11-4084-9f7a-3755d86e00bc`
- **source:** onboarding
- **slug:** `palazzo-gaia-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Via Camillo Cavour, 43, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gaia-canicattini-bagni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16229175170307012057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gaia-canicattini-bagni.it.html

### 9. Tramonto Ibleo Resort
- **id:** `a62a281c-a1bb-4bf4-8dbb-d2650c2868f2`
- **source:** onboarding
- **slug:** `tramonto-ibleo-resort-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** 96012 Chiusa di Carlo SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tramonto-ibleo-resort-canicattini-bagni
- **sito:** https://tramontoibleoresort.com/
- **Google Maps:** https://maps.google.com/?cid=16496961888207560936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tramonto-ibleo-resort-canicattini-bagni.it.html

### 10. Villa Margherita
- **id:** `f8a76a3a-0673-4491-b242-142d0b6e8b47`
- **source:** onboarding
- **slug:** `villa-margherita-canicattini-bagni`
- **città:** Canicattini Bagni
- **indirizzo:** Via S. Nicola, 8, 96010 Canicattini Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-margherita-canicattini-bagni
- **sito:** https://my-stay-experience.eu/villa-margherita-canicattini-bagni-italy
- **Google Maps:** https://maps.google.com/?cid=10530027048068129564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-margherita-canicattini-bagni.it.html

### 11. Agriturismo "Cerrosughero"
- **id:** `e070a53d-8ea1-42bc-8e38-57563b34c166`
- **source:** onboarding
- **slug:** `agriturismo-cerrosughero-canino`
- **città:** Canino
- **indirizzo:** Strada regionale 312, località Cerrosughero, km 22.600, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cerrosughero-canino
- **sito:** https://www.agriturismocerrosughero.it/
- **Google Maps:** https://maps.google.com/?cid=13803024151471701501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cerrosughero-canino.it.html

### 12. Agriturismo Terre di Musignano
- **id:** `95b4ae64-2b39-41eb-9f49-ccbb3aacc1d7`
- **source:** onboarding
- **slug:** `agriturismo-terre-di-musignano-canino`
- **città:** Canino
- **indirizzo:** loc. Roggi, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-di-musignano-canino
- **sito:** http://www.terredimusignano.com/
- **Google Maps:** https://maps.google.com/?cid=14452067803144370071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-di-musignano-canino.it.html

### 13. B&B Le Buche
- **id:** `170c72cc-2fe1-4177-9a72-5145a75a99ed`
- **source:** onboarding
- **slug:** `b-b-le-buche-canino`
- **città:** Canino
- **indirizzo:** Via Concordia, 29, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-buche-canino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17678312097046976157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-buche-canino.it.html

### 14. Bed & Breakfast La Vecchia Torre Canino
- **id:** `591c9f53-8895-4328-a5e0-6c5a8703e426`
- **source:** onboarding
- **slug:** `bed-breakfast-la-vecchia-torre-canino-canino`
- **città:** Canino
- **indirizzo:** Km. 9,, Strada Regionale 312 Castrense, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-vecchia-torre-canino-canino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3613872980257089708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-vecchia-torre-canino-canino.it.html

### 15. Casa del 1000 locata per fini turistici
- **id:** `717b2aae-a3d6-4e03-9666-b69ae01a9276`
- **source:** onboarding
- **slug:** `casa-del-1000-locata-per-fini-turistici-canino`
- **città:** Canino
- **indirizzo:** Via Palestro, 42, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-1000-locata-per-fini-turistici-canino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12481489623838088434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-1000-locata-per-fini-turistici-canino.it.html

### 16. CasettaRosaria
- **id:** `e21cf936-3d4f-4cbc-a612-c7fe90fe724e`
- **source:** onboarding
- **slug:** `casettarosaria-canino`
- **città:** Canino
- **indirizzo:** Via Garofoli, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casettarosaria-canino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9052136373723189851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casettarosaria-canino.it.html

### 17. Il Poggio di Musignano
- **id:** `09e0f30a-96cb-4a4e-9e9e-b91ffea38795`
- **source:** onboarding
- **slug:** `il-poggio-di-musignano-canino`
- **città:** Canino
- **indirizzo:** S.da Vicinale del Pidocchio, 15, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-di-musignano-canino
- **sito:** https://www.ilpoggiodimusignano.com/
- **Google Maps:** https://maps.google.com/?cid=1431373785904010174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-di-musignano-canino.it.html

### 18. Le Palme B&B di Rosanna Susini
- **id:** `5faa388b-2a61-425c-ab9b-e29905349247`
- **source:** onboarding
- **slug:** `le-palme-b-b-di-rosanna-susini-canino`
- **città:** Canino
- **indirizzo:** SR 312 km 21,700, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-palme-b-b-di-rosanna-susini-canino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1583265317962295975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-palme-b-b-di-rosanna-susini-canino.it.html

### 19. Palazzo Falzacappa
- **id:** `c93cb833-f296-4d9a-b420-6862dcbbe7d0`
- **source:** onboarding
- **slug:** `palazzo-falzacappa-canino`
- **città:** Canino
- **indirizzo:** Via Regina Margherita, 32, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-falzacappa-canino
- **sito:** http://palazzo-falsacappa.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=8011594510394347376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-falzacappa-canino.it.html

### 20. Qui Dormì l'Etrusco
- **id:** `59a3bfad-36f6-4b9b-bf16-ba625601626e`
- **source:** onboarding
- **slug:** `qui-dormi-l-etrusco-canino`
- **città:** Canino
- **indirizzo:** Via Goffredo Mameli, 37, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qui-dormi-l-etrusco-canino
- **sito:** http://www.quidormiletrusco.it/
- **Google Maps:** https://maps.google.com/?cid=1061126250422317610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qui-dormi-l-etrusco-canino.it.html

### 21. Residenze Miao - Affittacamere
- **id:** `1e9ecf94-4dbb-403c-994c-8c14d47ba03c`
- **source:** onboarding
- **slug:** `residenze-miao-affittacamere-canino`
- **città:** Canino
- **indirizzo:** Via Ansedonia, 2, 01014 Montalto di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-miao-affittacamere-canino
- **sito:** https://www.residenzemiao.it/
- **Google Maps:** https://maps.google.com/?cid=8923894223631555974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-miao-affittacamere-canino.it.html

### 22. Resort Fonte Vulci / Agriturismo
- **id:** `f7d86b4c-3da0-4b21-8bbc-735911f5aa81`
- **source:** onboarding
- **slug:** `resort-fonte-vulci-agriturismo-canino`
- **città:** Canino
- **indirizzo:** Vulci, Località Monte dell'Oro, snc, 01011 Canino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-fonte-vulci-agriturismo-canino
- **sito:** http://www.fontevulci.it/
- **Google Maps:** https://maps.google.com/?cid=6203496987010517914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-fonte-vulci-agriturismo-canino.it.html

### 23. ALBERGO RIO
- **id:** `995234e4-11e2-4a94-b955-7e149c98dae6`
- **source:** onboarding
- **slug:** `albergo-rio-canistro`
- **città:** Canistro
- **indirizzo:** Via Santa Croce, n. 18, 67050 Canistro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rio-canistro
- **sito:** https://www.facebook.com/pages/category/Hotel---Lodging/Albergo-Rio-606027146399304/
- **Google Maps:** https://maps.google.com/?cid=15240859279204879257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rio-canistro.it.html

### 24. CASETTA MIA
- **id:** `225b8e39-cff3-4530-a7fd-c6145374085e`
- **source:** onboarding
- **slug:** `casetta-mia-canistro`
- **città:** Canistro
- **indirizzo:** CIN IT066017C2RSBHSX9U, Via Serafino D'Andrea, 55, 67050 Canistro Superiore AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casetta-mia-canistro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4448490586742285514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casetta-mia-canistro.it.html

### 25. Agriturismo Pace Canna
- **id:** `16efbceb-910d-4400-8680-6702e6a5b35b`
- **source:** onboarding
- **slug:** `agriturismo-pace-canna-canna`
- **città:** Canna
- **indirizzo:** Contrada Destre, 3, 87070 Canna CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pace-canna-canna
- **sito:** https://agriturismo-pace-canna.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4721694582955227242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pace-canna-canna.it.html

### 26. B&B Giampi e Carmela
- **id:** `9755ec20-f8ea-42a9-a061-75771f9b5e46`
- **source:** onboarding
- **slug:** `b-b-giampi-e-carmela-canna`
- **città:** Canna
- **indirizzo:** Via Mercato, 36, 87070 Rocca CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giampi-e-carmela-canna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4126511398340926251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giampi-e-carmela-canna.it.html

### 27. B&B Nova Siri
- **id:** `e9829065-f55b-4ae9-b2f7-a8c394adaee7`
- **source:** onboarding
- **slug:** `b-b-nova-siri-canna`
- **città:** Canna
- **indirizzo:** Vicolo II Gramsci, 13/c, 75020 Nova Siri Scalo MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nova-siri-canna
- **sito:** http://www.bbnovasiri.it/
- **Google Maps:** https://maps.google.com/?cid=5781203873932500780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nova-siri-canna.it.html

### 28. Agriturismo L'Oasi
- **id:** `99c44c11-f167-4899-ac5f-d2df8e5a9e3d`
- **source:** onboarding
- **slug:** `agriturismo-l-oasi-cannalonga`
- **città:** Cannalonga
- **indirizzo:** Via Bonopra, 84052 Massascusa SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-oasi-cannalonga
- **sito:** https://loasiagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=15899752107575447555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-oasi-cannalonga.it.html

### 29. Agriturismo Le Prunelle
- **id:** `a45159c2-7358-449a-b8cf-0af3ffff1421`
- **source:** onboarding
- **slug:** `agriturismo-le-prunelle-cannalonga`
- **città:** Cannalonga
- **indirizzo:** Località Maddaloni, 84040 Cannalonga SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-prunelle-cannalonga
- **sito:** https://www.agriturismoleprunelle.it/
- **Google Maps:** https://maps.google.com/?cid=9706159588961554152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-prunelle-cannalonga.it.html

### 30. Askia Rooms & Breakfast
- **id:** `1031a535-2555-4d65-8532-d8a810af96fd`
- **source:** onboarding
- **slug:** `askia-rooms-breakfast-cannalonga`
- **città:** Cannalonga
- **indirizzo:** Località Fumarella Località, Via Fiumarella, 3, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/askia-rooms-breakfast-cannalonga
- **sito:** https://www.askiarooms.it/it/
- **Google Maps:** https://maps.google.com/?cid=6812695429619045115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/askia-rooms-breakfast-cannalonga.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
