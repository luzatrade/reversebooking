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

## Batch 563 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Rifugio Castello Medusa
- **id:** `ae7a9d08-603f-4b9e-bb49-11b34cf7af7c`
- **source:** onboarding
- **slug:** `rifugio-castello-medusa-samugheo`
- **città:** Samugheo
- **indirizzo:** 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-castello-medusa-samugheo
- **sito:** https://rifugio-castello-medusa.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=10499241642375363091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-castello-medusa-samugheo.it.html

### 2. Ristorante Pizzeria Bar Guest House FB Famiglia Bittu
- **id:** `c3c017d5-48cd-400c-a7b0-66ad3012a8ba`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-bar-guest-house-fb-famiglia-samugheo`
- **città:** Samugheo
- **indirizzo:** Via Vitt. Emanuele, 37, 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-bar-guest-house-fb-famiglia-samugheo
- **sito:** https://sites.google.com/view/albergo-da-bittu/
- **Google Maps:** https://maps.google.com/?cid=6688623759990608701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-bar-guest-house-fb-famiglia-samugheo.it.html

### 3. AFFITTACAMERE VILLA SANTA LUCIA
- **id:** `4233d16f-f568-44d4-8927-8bcfa68a5440`
- **source:** onboarding
- **slug:** `affittacamere-villa-santa-lucia-san-benedetto-del-tronto`
- **città:** San Benedetto del Tronto
- **indirizzo:** Via Santa Lucia, 6, 63074 San Benedetto del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-villa-santa-lucia-san-benedetto-del-tronto
- **sito:** https://beb.it/santaluciasbt
- **Google Maps:** https://maps.google.com/?cid=4671452405115558389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-villa-santa-lucia-san-benedetto-del-tronto.it.html

### 4. B&B La Fontanella
- **id:** `598fabf2-2ef1-4360-9b2c-7eed2f0796e6`
- **source:** onboarding
- **slug:** `b-b-la-fontanella-san-benedetto-del-tronto`
- **città:** San Benedetto del Tronto
- **indirizzo:** Via Santa Lucia, 16, 63074 San Benedetto del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fontanella-san-benedetto-del-tronto
- **sito:** https://www.bblafontanella.it/
- **Google Maps:** https://maps.google.com/?cid=1370750389524907351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fontanella-san-benedetto-del-tronto.it.html

### 5. Hotel La Palazzina
- **id:** `302b027e-b6e4-42fe-abde-c8192e71ae59`
- **source:** onboarding
- **slug:** `hotel-la-palazzina-san-benedetto-del-tronto`
- **città:** San Benedetto del Tronto
- **indirizzo:** Via Premuda, 7, 63074 San Benedetto del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-palazzina-san-benedetto-del-tronto
- **sito:** https://www.palazzinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=11141746437332443165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-palazzina-san-benedetto-del-tronto.it.html

### 6. La Panoramica Country House
- **id:** `7185b0a6-e0d9-4066-8cc9-4d063de989b7`
- **source:** onboarding
- **slug:** `la-panoramica-country-house-san-benedetto-del-tronto`
- **città:** San Benedetto del Tronto
- **indirizzo:** Via Panoramica, 20, 63074 San Benedetto del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-panoramica-country-house-san-benedetto-del-tronto
- **sito:** http://www.la-panoramica.it/
- **Google Maps:** https://maps.google.com/?cid=12610884396910695419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-panoramica-country-house-san-benedetto-del-tronto.it.html

### 7. Villa Angela
- **id:** `f078b3a4-3733-4a7a-910c-862332ac655a`
- **source:** onboarding
- **slug:** `villa-angela-san-benedetto-del-tronto`
- **città:** San Benedetto del Tronto
- **indirizzo:** Via Santa Lucia, 40, 63074 San Benedetto del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-angela-san-benedetto-del-tronto
- **sito:** https://villaangela.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=18165843423597833358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-angela-san-benedetto-del-tronto.it.html

### 8. Là Drint Bed & Breakfast
- **id:** `f423b0f8-4b6e-4130-a807-57f02e99413c`
- **source:** onboarding
- **slug:** `la-drint-bed-breakfast-san-benigno-canavese`
- **città:** San Benigno Canavese
- **indirizzo:** Via Perinzia, 13, 10080 San Benigno Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-drint-bed-breakfast-san-benigno-canavese
- **sito:** https://www.ladrintbb.com/
- **Google Maps:** https://maps.google.com/?cid=14467162344477240714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-drint-bed-breakfast-san-benigno-canavese.it.html

### 9. Affittacamere A Feneira
- **id:** `fa7dc6e4-93ca-4028-a91a-0f82c80abc01`
- **source:** onboarding
- **slug:** `affittacamere-a-feneira-san-biagio-della-cima`
- **città:** San Biagio della Cima
- **indirizzo:** Via Annunziata, 14, 18030 San Biagio della Cima IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-a-feneira-san-biagio-della-cima
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17001557354162064624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-a-feneira-san-biagio-della-cima.it.html

### 10. Petitui
- **id:** `ef94d3bb-10d3-494a-8aae-455fcd6b2752`
- **source:** onboarding
- **slug:** `petitui-san-biagio-della-cima`
- **città:** San Biagio della Cima
- **indirizzo:** Via Caduti del Lavoro, 2, 18030 San Biagio della Cima IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petitui-san-biagio-della-cima
- **sito:** http://petitui.com/
- **Google Maps:** https://maps.google.com/?cid=7647142377409879238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petitui-san-biagio-della-cima.it.html

### 11. Alico
- **id:** `b370b6cd-9ec7-4fcf-99ca-06cd930b9fe7`
- **source:** onboarding
- **slug:** `alico-san-biagio-platani`
- **città:** San Biagio Platani
- **indirizzo:** Via Vittorio Emanuele III, 30, 92020 San Biagio Platani AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alico-san-biagio-platani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10655697439840097958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alico-san-biagio-platani.it.html

### 12. Best Western Plus Soave Hotel
- **id:** `46fbd2d0-c1bb-41a9-8631-f060c59197b7`
- **source:** onboarding
- **slug:** `best-western-plus-soave-hotel-san-bonifacio`
- **città:** San Bonifacio
- **indirizzo:** Località Ritonda, 82, 37047 San Bonifacio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-soave-hotel-san-bonifacio
- **sito:** http://www.soavehotel.it/
- **Google Maps:** https://maps.google.com/?cid=12885181475410767548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-soave-hotel-san-bonifacio.it.html

### 13. Hotel Stadio
- **id:** `12baf88a-ed6b-4c34-b71d-7072086de3e2`
- **source:** onboarding
- **slug:** `hotel-stadio-san-bonifacio`
- **città:** San Bonifacio
- **indirizzo:** Via Fiume, 14/A, 37047 San Bonifacio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stadio-san-bonifacio
- **sito:** http://www.hotelstadio.it/
- **Google Maps:** https://maps.google.com/?cid=2170583539711825807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stadio-san-bonifacio.it.html

### 14. Villabella Hotel Ristorante Pizzeria
- **id:** `fa1d52e0-694e-47e8-85ba-70e5178a2c51`
- **source:** onboarding
- **slug:** `villabella-hotel-ristorante-pizzeria-san-bonifacio`
- **città:** San Bonifacio
- **indirizzo:** Località Villabella, 11, 37047 San Bonifacio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villabella-hotel-ristorante-pizzeria-san-bonifacio
- **sito:** http://www.hotelvillabella.net/
- **Google Maps:** https://maps.google.com/?cid=4610310579243892032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villabella-hotel-ristorante-pizzeria-san-bonifacio.it.html

### 15. Villanova Hotel
- **id:** `4e61445f-193c-4c28-b317-2ac02c3a674b`
- **source:** onboarding
- **slug:** `villanova-hotel-san-bonifacio`
- **città:** San Bonifacio
- **indirizzo:** Via Villanova, 6B, 37047 San Bonifacio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villanova-hotel-san-bonifacio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=503351816715044054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villanova-hotel-san-bonifacio.it.html

### 16. Fonteverde Lifestyle Center
- **id:** `8650bc7d-d1c7-43f8-86b8-797dda9f0ef2`
- **source:** onboarding
- **slug:** `fonteverde-lifestyle-center-san-casciano`
- **città:** San Casciano dei Bagni
- **indirizzo:** Località Terme, 1, 53040 San Casciano dei Bagni (SI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fonteverde-lifestyle-center-san-casciano
- **sito:** https://www.fonteverderesort.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Fonteverde%20Lifestyle%20Center%2042.868611%2011.875278
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fonteverde-lifestyle-center-san-casciano.it.html

### 17. Don Totu - Dimora Storica
- **id:** `66770f58-418e-45b0-9c17-db77bf1f147e`
- **source:** onboarding
- **slug:** `don-totu-dimora-storica-san-cassiano`
- **città:** San Cassiano
- **indirizzo:** Via Crocefisso, 10, 73020 San Cassiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/don-totu-dimora-storica-san-cassiano
- **sito:** http://www.dontotu.it/
- **Google Maps:** https://maps.google.com/?cid=6770793910248982013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/don-totu-dimora-storica-san-cassiano.it.html

### 18. kamilia guestrooms
- **id:** `35566940-e27a-453d-a61f-8a751fff8323`
- **source:** onboarding
- **slug:** `kamilia-guestrooms-san-cassiano`
- **città:** San Cassiano
- **indirizzo:** Via Roma, 99/A, 73020 San Cassiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kamilia-guestrooms-san-cassiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2803481461625910390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kamilia-guestrooms-san-cassiano.it.html

### 19. Tenuta Tresca Suites - Dimora Storica
- **id:** `18ceae3b-1c9b-4bfb-b8aa-63d0b3af6c64`
- **source:** onboarding
- **slug:** `tenuta-tresca-suites-dimora-storica-san-cassiano`
- **città:** San Cassiano
- **indirizzo:** Via IV Novembre, 2, 73020 San Cassiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-tresca-suites-dimora-storica-san-cassiano
- **sito:** http://www.tenutatrescasuites.com/
- **Google Maps:** https://maps.google.com/?cid=14110990411385481048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-tresca-suites-dimora-storica-san-cassiano.it.html

### 20. B&B DE CASA
- **id:** `5d2d933a-5d42-4527-95ce-792e0e6d365c`
- **source:** onboarding
- **slug:** `b-b-de-casa-san-cataldo`
- **città:** San Cataldo
- **indirizzo:** Via Casale, 31, 93017 San Cataldo CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-de-casa-san-cataldo
- **sito:** http://www.bebdecasa.com/
- **Google Maps:** https://maps.google.com/?cid=9489747250428783706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-de-casa-san-cataldo.it.html

### 21. Hotel Riverside
- **id:** `1c5b0dd9-84fd-4ec0-bdae-d5fd8663b707`
- **source:** onboarding
- **slug:** `hotel-riverside-san-cesario-sul-panaro`
- **città:** San Cesario sul Panaro
- **indirizzo:** Via Emilia Est, 2456/s/P, 41018 San Cesario sul Panaro MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riverside-san-cesario-sul-panaro
- **sito:** https://www.booking.com/hotel/it/riverside-srl-sant-39-ambrogio.fr.html?aid=2434670
- **Google Maps:** https://maps.google.com/?cid=10258439075664640042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riverside-san-cesario-sul-panaro.it.html

### 22. Agriturismo 'U Vardar
- **id:** `315f3cef-57c9-44a3-8966-05a29a44d02e`
- **source:** onboarding
- **slug:** `agriturismo-u-vardar-aliano`
- **città:** San Chirico Raparo
- **indirizzo:** Contrada Galdo, 85030 San Chirico Raparo PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-u-vardar-aliano
- **sito:** http://www.agriturismouvardar.it/
- **Google Maps:** https://maps.google.com/?cid=5822180052765928973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-u-vardar-aliano.it.html

### 23. Villa RosaMaria
- **id:** `a80126f6-aa5a-41d4-bcd1-2380878227bd`
- **source:** onboarding
- **slug:** `villa-rosamaria-san-chirico-raparo`
- **città:** San Chirico Raparo
- **indirizzo:** Via Pontini, 12, 85030 San Chirico Raparo PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosamaria-san-chirico-raparo
- **sito:** http://www.villarosamaria.it/
- **Google Maps:** https://maps.google.com/?cid=4747889333948176382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosamaria-san-chirico-raparo.it.html

### 24. Bed and Breakfast Federico II
- **id:** `24d5933a-5704-4488-b11e-81a8fdfd3363`
- **source:** onboarding
- **slug:** `bed-and-breakfast-federico-ii-san-cipirello`
- **città:** San Cipirello
- **indirizzo:** Via Enrico Berlinguer, 1, 90088 San Cipirello PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-federico-ii-san-cipirello
- **sito:** http://bnb-federico-ii.com.es/
- **Google Maps:** https://maps.google.com/?cid=5641660812716222883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-federico-ii-san-cipirello.it.html

### 25. Villa Rizzo Resort & Spa
- **id:** `67405b82-d562-433c-a1e2-83a461ed3938`
- **source:** onboarding
- **slug:** `villa-rizzo-resort-spa-bagnoli-irpino`
- **città:** San Cipriano Picentino
- **indirizzo:** Via Gerardo Napoletano, 2, 84099 San Cipriano Picentino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rizzo-resort-spa-bagnoli-irpino
- **sito:** http://www.villarizzo.com/
- **Google Maps:** https://maps.google.com/?cid=15969971409930700737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rizzo-resort-spa-bagnoli-irpino.it.html

### 26. MASSERIA CAPORELLI B&B azienda agricola
- **id:** `478c38ea-bbe8-421b-b3d9-adb2baf5bdd7`
- **source:** onboarding
- **slug:** `masseria-caporelli-b-b-azienda-agricola-san-costantino-calabro`
- **città:** San Costantino Calabro
- **indirizzo:** Via I Maggio, 44, 89851 San Costantino Calabro VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-caporelli-b-b-azienda-agricola-san-costantino-calabro
- **sito:** http://www.masseriacaporelli.it/
- **Google Maps:** https://maps.google.com/?cid=17184512052137713977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-caporelli-b-b-azienda-agricola-san-costantino-calabro.it.html

### 27. Cantina Franco Giacinto e Agriturismo Cà Colomba
- **id:** `a279d265-0e1f-4604-bfb6-334195c7836b`
- **source:** onboarding
- **slug:** `cantina-franco-giacinto-e-agriturismo-ca-colomba-canale`
- **città:** San Damiano d'Asti
- **indirizzo:** Borgata Valmolina, 60, 14015 San Damiano d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cantina-franco-giacinto-e-agriturismo-ca-colomba-canale
- **sito:** http://cantinafrancogiacinto.it/
- **Google Maps:** https://maps.google.com/?cid=6861198636887522313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cantina-franco-giacinto-e-agriturismo-ca-colomba-canale.it.html

### 28. Dolcenero Hotel Residence
- **id:** `dd0f89bb-d8ab-4954-9137-3943ed895d98`
- **source:** onboarding
- **slug:** `dolcenero-hotel-residence-arba`
- **città:** San Daniele del Friuli
- **indirizzo:** Via Fagagna, 1, 33038 San Daniele del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolcenero-hotel-residence-arba
- **sito:** http://www.dolceneroresidence.com/
- **Google Maps:** https://maps.google.com/?cid=6381365426082023025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolcenero-hotel-residence-arba.it.html

### 29. Hotel Relais Picaron
- **id:** `73d0feaf-a1ef-454b-ae09-bde240bcfc0f`
- **source:** onboarding
- **slug:** `hotel-relais-picaron-arba`
- **città:** San Daniele del Friuli
- **indirizzo:** Via Astemio, 3, 33038 San Daniele del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-picaron-arba
- **sito:** http://www.relaispicaron.it/
- **Google Maps:** https://maps.google.com/?cid=6144647233762091894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-picaron-arba.it.html

### 30. Hotel San Daniele
- **id:** `8c3b4e5d-f412-4978-abf3-68159ff11f4a`
- **source:** onboarding
- **slug:** `hotel-san-daniele-san-daniele-del-friuli`
- **città:** San Daniele del Friuli
- **indirizzo:** Via del Lago, 1, 33038 San Daniele del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-daniele-san-daniele-del-friuli
- **sito:** http://www.sandanielehotel.com/
- **Google Maps:** https://maps.google.com/?cid=18043829797853015654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-daniele-san-daniele-del-friuli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
