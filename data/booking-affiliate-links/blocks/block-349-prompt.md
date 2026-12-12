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

## Batch 349 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Valli di Lanzo
- **id:** `f81557f4-21b7-4603-95a4-b74d17bad60a`
- **source:** onboarding
- **slug:** `albergo-ristorante-valli-di-lanzo-ceres`
- **città:** Ceres
- **indirizzo:** Via Roma, 11, 10070 Ceres TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-valli-di-lanzo-ceres
- **sito:** http://www.ristorantevallidilanzo.eu/
- **Google Maps:** https://maps.google.com/?cid=9695027876411178378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-valli-di-lanzo-ceres.it.html

### 2. Mianda del goletto
- **id:** `989b6762-9035-481a-b301-84e5355e431b`
- **source:** onboarding
- **slug:** `mianda-del-goletto-ceres`
- **città:** Ceres
- **indirizzo:** Regione Germane, 10, 10070 Ceres TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mianda-del-goletto-ceres
- **sito:** https://la-mianda.italiaholiday.top/
- **Google Maps:** https://maps.google.com/?cid=17203966560409477827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mianda-del-goletto-ceres.it.html

### 3. Turismo Rurale "La Garzaga"
- **id:** `ad93d673-9860-4800-8ff7-5fdd1bbaec7c`
- **source:** onboarding
- **slug:** `turismo-rurale-la-garzaga-ceresara`
- **città:** Ceresara
- **indirizzo:** Via Garzaga, 8, 46040 Ceresara MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turismo-rurale-la-garzaga-ceresara
- **sito:** http://www.garzaga.com/
- **Google Maps:** https://maps.google.com/?cid=3782810390699534476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turismo-rurale-la-garzaga-ceresara.it.html

### 4. Monferrato Resort
- **id:** `e4433719-26ce-4aa8-8038-f61ca6650062`
- **source:** onboarding
- **slug:** `monferrato-resort-cereseto`
- **città:** Cereseto
- **indirizzo:** Località, Cascina Palau, 25, 15020 Cereseto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monferrato-resort-cereseto
- **sito:** http://www.monferratoresort.it/
- **Google Maps:** https://maps.google.com/?cid=3532718212589244212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monferrato-resort-cereseto.it.html

### 5. Tenuta Monvillone Country House & Restaurant
- **id:** `26ec1eb8-0f3e-432a-a37d-8600f7f3f4cb`
- **source:** onboarding
- **slug:** `tenuta-monvillone-country-house-restaurant-cereseto`
- **città:** Cereseto
- **indirizzo:** Via Alla Stazione, 32, 15020 Cereseto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-monvillone-country-house-restaurant-cereseto
- **sito:** https://www.monvillone.it/
- **Google Maps:** https://maps.google.com/?cid=17627476379877831816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-monvillone-country-house-restaurant-cereseto.it.html

### 6. B&B Villino Oberto
- **id:** `66c80fd7-23a8-4340-b100-fc22606d608b`
- **source:** onboarding
- **slug:** `b-b-villino-oberto-ceresole-reale`
- **città:** Ceresole Reale
- **indirizzo:** Borgata Cortevecchio, 5, 10080 Ceresole Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villino-oberto-ceresole-reale
- **sito:** http://www.villinoobertobedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=103009693618418915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villino-oberto-ceresole-reale.it.html

### 7. Ceresole Sport village (La Casa del Re)
- **id:** `9411a9c4-7373-47f5-83dc-44421dd19e44`
- **source:** onboarding
- **slug:** `ceresole-sport-village-la-casa-del-re-ceresole-reale`
- **città:** Ceresole Reale
- **indirizzo:** Borgata Le Prese, 10, 10080 Ceresole Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ceresole-sport-village-la-casa-del-re-ceresole-reale
- **sito:** http://www.grandhotelceresole.com/
- **Google Maps:** https://maps.google.com/?cid=3318688457074250964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ceresole-sport-village-la-casa-del-re-ceresole-reale.it.html

### 8. Grand Hotel Ceresole
- **id:** `5aa405d8-52d2-4ba3-829c-633a4102167f`
- **source:** onboarding
- **slug:** `grand-hotel-ceresole-ceresole-reale`
- **città:** Ceresole Reale
- **indirizzo:** Borgata Le Prese, 10, 10080 Ceresole Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-ceresole-ceresole-reale
- **sito:** http://www.grandhotelceresolereale.it/
- **Google Maps:** https://maps.google.com/?cid=8281827938305843283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-ceresole-ceresole-reale.it.html

### 9. Affittacamere L'Aurora
- **id:** `28abc175-a4b1-444a-a266-d9415f8c22d6`
- **source:** onboarding
- **slug:** `affittacamere-l-aurora-ceriale`
- **città:** Ceriale
- **indirizzo:** Via del Borgo, 13, 17023 Ceriale SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-aurora-ceriale
- **sito:** https://affittacamere-laurora.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=6330842997310216349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-aurora-ceriale.it.html

### 10. Albergo Tiffany
- **id:** `9a3ea820-3496-4fc8-8f7c-2bcc8d80580f`
- **source:** onboarding
- **slug:** `albergo-tiffany-ceriale`
- **città:** Ceriale
- **indirizzo:** SS 1, 78, 17023 Ceriale SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tiffany-ceriale
- **sito:** https://hoteltiffanyceriale.ovh/
- **Google Maps:** https://maps.google.com/?cid=16778071447298442864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tiffany-ceriale.it.html

### 11. B&B Due passi dal mare
- **id:** `6f3f2136-8186-47e2-ab6b-f61a76e69ef4`
- **source:** onboarding
- **slug:** `b-b-due-passi-dal-mare-ceriale`
- **città:** Ceriale
- **indirizzo:** SS 1, 17, 17023 Ceriale SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-due-passi-dal-mare-ceriale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11893458016031046615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-due-passi-dal-mare-ceriale.it.html

### 12. Residence Oliveto Aparthotel
- **id:** `f74f0cde-4b4f-4c7e-aaef-e66b04930440`
- **source:** onboarding
- **slug:** `residence-oliveto-aparthotel-ceriale`
- **città:** Ceriale
- **indirizzo:** Via Romana, 31 - 37, 17023 Ceriale SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-oliveto-aparthotel-ceriale
- **sito:** https://www.residenceoliveto.it/it/home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=11067629943381015892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-oliveto-aparthotel-ceriale.it.html

### 13. Affittacamere Teré Ceriana
- **id:** `2fd4c153-901a-44b9-9a2e-ed932a43d109`
- **source:** onboarding
- **slug:** `affittacamere-tere-ceriana-ceriana`
- **città:** Ceriana
- **indirizzo:** Corso Italia, 72, 18034 Ceriana IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-tere-ceriana-ceriana
- **sito:** http://www.tere-ceriana.it/
- **Google Maps:** https://maps.google.com/?cid=3476727758380290006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-tere-ceriana-ceriana.it.html

### 14. Luxury B&B IL Sogno
- **id:** `afff202d-af96-4676-8c73-44a514dcf88e`
- **source:** onboarding
- **slug:** `luxury-b-b-il-sogno-canosa-di-puglia`
- **città:** Cerignola
- **indirizzo:** Via Taormina, 19, 71042 Cerignola FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-b-b-il-sogno-canosa-di-puglia
- **sito:** https://stayedhotel.eu/b-amp-b-il-sogno-cerignola-italy
- **Google Maps:** https://maps.google.com/?cid=6528787062256979936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-b-b-il-sogno-canosa-di-puglia.it.html

### 15. La Casetta nel Borgo
- **id:** `fc37ebd0-f2b6-480b-a28b-c3c09d2b4048`
- **source:** onboarding
- **slug:** `la-casetta-nel-borgo-cerisano`
- **città:** Cerisano
- **indirizzo:** Viale Roma, 7, 87044 Cerisano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-nel-borgo-cerisano
- **sito:** https://www.lacasettanelborgo7.it/
- **Google Maps:** https://maps.google.com/?cid=3748863089962391719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-nel-borgo-cerisano.it.html

### 16. Ai 4 soli
- **id:** `db832d53-c208-4a1f-91cc-2bfccd8cd5ab`
- **source:** onboarding
- **slug:** `ai-4-soli-cermenate`
- **città:** Cermenate
- **indirizzo:** Via P. Togliatti, 1, 22072 Cermenate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-4-soli-cermenate
- **sito:** http://4soli.it/
- **Google Maps:** https://maps.google.com/?cid=3013618234104686803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-4-soli-cermenate.it.html

### 17. Hotel Gardenia FIERA
- **id:** `fbe38169-2f75-4576-9d37-d1bc4e666538`
- **source:** onboarding
- **slug:** `hotel-gardenia-fiera-cermenate`
- **città:** Cermenate
- **indirizzo:** Via Maestri Comacini, 22, 22072 Cermenate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardenia-fiera-cermenate
- **sito:** http://www.hotelgardeniafiera.com/
- **Google Maps:** https://maps.google.com/?cid=16612585502608631684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardenia-fiera-cermenate.it.html

### 18. B&B La casa di Giuliana
- **id:** `627a08b4-9ddd-43b8-b2cc-0e1c2aaf9208`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-giuliana-cermignano`
- **città:** Cermignano
- **indirizzo:** C.da Case Gerardi 2, 64037 Cermignano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-giuliana-cermignano
- **sito:** https://bb-la-casa-di-giuliana.walkingitaly.top/
- **Google Maps:** https://maps.google.com/?cid=6253782196396859460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-giuliana-cermignano.it.html

### 19. Albergo Ristorante Della Torre
- **id:** `217fb8b5-231c-4d61-bad6-9816d5d03e47`
- **source:** onboarding
- **slug:** `albergo-ristorante-della-torre-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Vittorio Emanuele II, 3, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-della-torre-cernobbio
- **sito:** http://www.dellatorre.co.it/
- **Google Maps:** https://maps.google.com/?cid=8394064958692846354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-della-torre-cernobbio.it.html

### 20. Albergo Ristorante Pizzeria Giardino
- **id:** `d8721555-0e2f-411b-be48-6a0e41d010b9`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-giardino-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Regina, 73, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-giardino-cernobbio
- **sito:** http://www.giardinocernobbio.com/
- **Google Maps:** https://maps.google.com/?cid=13197140802984288789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-giardino-cernobbio.it.html

### 21. B&B La Cassinella
- **id:** `370cf941-7b8c-438a-9ca1-097030769584`
- **source:** onboarding
- **slug:** `b-b-la-cassinella-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Moltrasio, 28, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cassinella-cernobbio
- **sito:** http://lacassinella.it/
- **Google Maps:** https://maps.google.com/?cid=1301051713024857738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cassinella-cernobbio.it.html

### 22. Hotel Centrale
- **id:** `dd27b1f5-8ea5-4549-b4a2-80e889972f59`
- **source:** onboarding
- **slug:** `hotel-centrale-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Regina, 39, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-cernobbio
- **sito:** http://www.centralehotel.it/
- **Google Maps:** https://maps.google.com/?cid=17416632385012929728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-cernobbio.it.html

### 23. Hotel Regina Olga
- **id:** `467ddb42-6d49-4fec-b2e6-fc494d587399`
- **source:** onboarding
- **slug:** `hotel-regina-olga-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Regina, 18, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-olga-cernobbio
- **sito:** https://www.reginaolga.it/
- **Google Maps:** https://maps.google.com/?cid=7257620009915251959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-olga-cernobbio.it.html

### 24. Hotel San Giuseppe
- **id:** `c170ea25-6f3c-4338-9bb6-6c24775e4ab8`
- **source:** onboarding
- **slug:** `hotel-san-giuseppe-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Cinque Giornate, 31, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giuseppe-cernobbio
- **sito:** http://www.albergosangiuseppe.it/
- **Google Maps:** https://maps.google.com/?cid=11537561768847747495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giuseppe-cernobbio.it.html

### 25. Ristorante Hotel La Vignetta
- **id:** `44b85166-ba13-4324-99e0-59745780c9f0`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-vignetta-cernobbio`
- **città:** Cernobbio
- **indirizzo:** Via Monte Grappa, 32, 22012 Cernobbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-vignetta-cernobbio
- **sito:** http://www.lavignettacernobbio.it/
- **Google Maps:** https://maps.google.com/?cid=13434853255513643053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-vignetta-cernobbio.it.html

### 26. Villa d'Este
- **id:** `f6088fa8-3ca4-4b52-8a30-a1a3ed130894`
- **source:** onboarding
- **slug:** `villa-d-este-cernobbio-lake-como`
- **città:** Cernobbio
- **indirizzo:** Via Regina 40, 22012 Cernobbio (CO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-d-este-cernobbio-lake-como
- **sito:** https://www.villadeste.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Villa%20d'Este%2045.8426%209.0734
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-d-este-cernobbio-lake-como.it.html

### 27. Agriturismo I Gelsi
- **id:** `8946cf32-f6e5-45a5-9309-74bc80fac6e6`
- **source:** onboarding
- **slug:** `agriturismo-i-gelsi-agrate-brianza`
- **città:** Cernusco Lombardone
- **indirizzo:** Via S. Dionigi, 11, 23870 Cernusco Lombardone LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-gelsi-agrate-brianza
- **sito:** http://www.igelsi.com/
- **Google Maps:** https://maps.google.com/?cid=5235886140602282765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-gelsi-agrate-brianza.it.html

### 28. La Molgora Hotel
- **id:** `34ed19fd-5143-412e-8d56-5c77823dd543`
- **source:** onboarding
- **slug:** `la-molgora-hotel-aicurzio`
- **città:** Cernusco Lombardone
- **indirizzo:** Via Alessandro Volta, 16, 23870 Cernusco Lombardone LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-molgora-hotel-aicurzio
- **sito:** https://www.lamolgorahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6688529598474976913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-molgora-hotel-aicurzio.it.html

### 29. Agriturismo Cascina Nibai
- **id:** `ad941914-dc71-4b20-adce-cd3f26cba7db`
- **source:** onboarding
- **slug:** `agriturismo-cascina-nibai-brugherio`
- **città:** Cernusco sul Naviglio
- **indirizzo:** Via Al Cavarott, 11, 20063 Cernusco sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-nibai-brugherio
- **sito:** https://www.cascinanibai.it/
- **Google Maps:** https://maps.google.com/?cid=11672485108803944252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-nibai-brugherio.it.html

### 30. Co.A.Fra. (Società Agricola Cooperativa Sociale ) Agriturismo biologico spaccio
- **id:** `3e49c0f2-7aba-4fec-ab4a-26ab1bc9556e`
- **source:** onboarding
- **slug:** `co-a-fra-societa-agricola-cooperativa-sociale-ag-brugherio`
- **città:** Cernusco sul Naviglio
- **indirizzo:** Cascina Nibai, 5, 20063 Cernusco sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/co-a-fra-societa-agricola-cooperativa-sociale-ag-brugherio
- **sito:** http://www.nibai.it/
- **Google Maps:** https://maps.google.com/?cid=2286646924520911802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/co-a-fra-societa-agricola-cooperativa-sociale-ag-brugherio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
