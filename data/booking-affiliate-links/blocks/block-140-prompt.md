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

## Batch 140 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Natour l'Ostello per i camminatori
- **id:** `80c70a95-777a-4f41-93a1-d40061cc8d68`
- **source:** onboarding
- **slug:** `natour-l-ostello-per-i-camminatori-barisciano`
- **città:** Barisciano
- **indirizzo:** Via Provinciale, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/natour-l-ostello-per-i-camminatori-barisciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8818527593188190039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/natour-l-ostello-per-i-camminatori-barisciano.it.html

### 2. "IL PICCOLO GOLF" - Foresteria Lombarda
- **id:** `8c466db5-c79d-4f68-b2ed-dab200a3a361`
- **source:** onboarding
- **slug:** `il-piccolo-golf-foresteria-lombarda-barlassina`
- **città:** Barlassina
- **indirizzo:** Via Pavia, 32, 20835 Muggiò MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-piccolo-golf-foresteria-lombarda-barlassina
- **sito:** http://www.ilpiccologolf.it/
- **Google Maps:** https://maps.google.com/?cid=15183080037234851654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-piccolo-golf-foresteria-lombarda-barlassina.it.html

### 3. Albergo Golf Barlassina
- **id:** `bf8d68a8-2ba2-4ec6-a13c-33f603e7304a`
- **source:** onboarding
- **slug:** `albergo-golf-barlassina-barlassina`
- **città:** Barlassina
- **indirizzo:** Via Privata Golf, 42, 20823 Barlassina MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-golf-barlassina-barlassina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15103602107380110441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-golf-barlassina-barlassina.it.html

### 4. Affittacamere Massimo D'Azeglio
- **id:** `d7bed01a-68fe-4527-9857-99d74c200acd`
- **source:** onboarding
- **slug:** `affittacamere-massimo-d-azeglio-azeglio`
- **città:** Barletta
- **indirizzo:** Vico Palazzo, 3, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-massimo-d-azeglio-azeglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2757226176452516206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-massimo-d-azeglio-azeglio.it.html

### 5. B&B Chiaro di Luna
- **id:** `a5287580-626b-4995-8a64-68fe22185edf`
- **source:** onboarding
- **slug:** `b-b-chiaro-di-luna-barletta`
- **città:** Barletta
- **indirizzo:** Vico Miale da Troia, 32, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chiaro-di-luna-barletta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5996961036370046042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chiaro-di-luna-barletta.it.html

### 6. B&B De Nittis - Meridia Collection
- **id:** `d54b77a8-58b4-409f-86ad-13cde3a17cc3`
- **source:** onboarding
- **slug:** `b-b-de-nittis-meridia-collection-barletta`
- **città:** Barletta
- **indirizzo:** Vicolo del Lupo, 9, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-de-nittis-meridia-collection-barletta
- **sito:** https://www.bbdenittis.com/
- **Google Maps:** https://maps.google.com/?cid=12117704734635168601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-de-nittis-meridia-collection-barletta.it.html

### 7. B&B Il Campanile Barletta
- **id:** `4480ec9c-2885-4358-a09c-cd7fb5a0d8e5`
- **source:** onboarding
- **slug:** `b-b-il-campanile-barletta-barletta`
- **città:** Barletta
- **indirizzo:** Campanile Gotico, Via M. Abignenti, 2, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-campanile-barletta-barletta
- **sito:** https://www.hotelsitalic.com/bb-il-campanile/
- **Google Maps:** https://maps.google.com/?cid=10508680782851069330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-campanile-barletta-barletta.it.html

### 8. B&B La Disfida di Barletta
- **id:** `90026661-de6a-4520-a126-955f030e4c6b`
- **source:** onboarding
- **slug:** `b-b-la-disfida-di-barletta-barletta`
- **città:** Barletta
- **indirizzo:** Via del Duomo, 1, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-disfida-di-barletta-barletta
- **sito:** http://www.ladisfidadibarletta.it/
- **Google Maps:** https://maps.google.com/?cid=3091998463027003864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-disfida-di-barletta-barletta.it.html

### 9. B&b le muse
- **id:** `3de828bd-3371-458d-9de5-62f01011fefc`
- **source:** onboarding
- **slug:** `b-b-le-muse-barletta`
- **città:** Barletta
- **indirizzo:** Via Cavour, 62, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-muse-barletta
- **sito:** http://www.bblemuse.it/
- **Google Maps:** https://maps.google.com/?cid=18029298158494307301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-muse-barletta.it.html

### 10. b&b Nazareth
- **id:** `d2712212-ee2b-4c6f-a7cc-3d098790cdbc`
- **source:** onboarding
- **slug:** `b-b-nazareth-barletta`
- **città:** Barletta
- **indirizzo:** Via Nazareth, 60, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nazareth-barletta
- **sito:** https://bb-nazareth.business.site/
- **Google Maps:** https://maps.google.com/?cid=10513818753171020550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nazareth-barletta.it.html

### 11. B&B Saint Patrick
- **id:** `ac5d7f95-29ad-4cec-9b5c-4ba45a0c1a37`
- **source:** onboarding
- **slug:** `b-b-saint-patrick-barletta`
- **città:** Barletta
- **indirizzo:** Corso Giuseppe Garibaldi, 145, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-saint-patrick-barletta
- **sito:** http://www.saint-patrick.it/
- **Google Maps:** https://maps.google.com/?cid=3746227384060386017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-saint-patrick-barletta.it.html

### 12. Best Western Hotel Dei Cavalieri
- **id:** `826f745d-29ad-42f6-8bb3-39cf5c310fab`
- **source:** onboarding
- **slug:** `best-western-hotel-dei-cavalieri-barletta`
- **città:** Barletta
- **indirizzo:** Via Foggia, 40, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-dei-cavalieri-barletta
- **sito:** http://www.hoteldeicavalieri.net/
- **Google Maps:** https://maps.google.com/?cid=12702197754060350939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-dei-cavalieri-barletta.it.html

### 13. Binario 1 Rooms | B&B a Barletta
- **id:** `7e58ea73-a03a-44c4-8d26-bb8bce03baad`
- **source:** onboarding
- **slug:** `binario-1-rooms-b-b-a-barletta-barletta`
- **città:** Barletta
- **indirizzo:** Via Torino, 4, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/binario-1-rooms-b-b-a-barletta-barletta
- **sito:** http://www.binario1rooms.it/
- **Google Maps:** https://maps.google.com/?cid=16465211127582498205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/binario-1-rooms-b-b-a-barletta-barletta.it.html

### 14. Desideri di Puglia
- **id:** `9ac380d6-29f6-4f05-9cc2-0658689c3a5c`
- **source:** onboarding
- **slug:** `desideri-di-puglia-barletta`
- **città:** Barletta
- **indirizzo:** Via Borgo Vecchio, 65, Vico Lepanto, 1, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/desideri-di-puglia-barletta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=130688758340143987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/desideri-di-puglia-barletta.it.html

### 15. Domatia Bed and Breakfast
- **id:** `7837bbfe-6488-408b-b15b-bd09b474016a`
- **source:** onboarding
- **slug:** `domatia-bed-and-breakfast-barletta`
- **città:** Barletta
- **indirizzo:** Vico Pietro Riczio, 20, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domatia-bed-and-breakfast-barletta
- **sito:** http://www.bbdomatiabarletta.it/
- **Google Maps:** https://maps.google.com/?cid=12768134836359208042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domatia-bed-and-breakfast-barletta.it.html

### 16. Guest House Al Centro Storico
- **id:** `bcc4a56e-f239-46b2-a4d7-157ac689118e`
- **source:** onboarding
- **slug:** `guest-house-al-centro-storico-barletta`
- **città:** Barletta
- **indirizzo:** Via Samuelli, 83, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-al-centro-storico-barletta
- **sito:** http://www.bbcentrostoricobarletta.com/
- **Google Maps:** https://maps.google.com/?cid=1839572130732052208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-al-centro-storico-barletta.it.html

### 17. La Cattedrale Barletta Guest House; Camere ; casa vacanza ;struttura bike friendly
- **id:** `f7f9d670-bc2e-4b7e-b5d0-5386aea68800`
- **source:** onboarding
- **slug:** `la-cattedrale-barletta-guest-house-camere-casa-v-barletta`
- **città:** Barletta
- **indirizzo:** Via Santa Marta, 55, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cattedrale-barletta-guest-house-camere-casa-v-barletta
- **sito:** http://www.bbcattedrale.it/
- **Google Maps:** https://maps.google.com/?cid=8449761724690898511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cattedrale-barletta-guest-house-camere-casa-v-barletta.it.html

### 18. La Luna e il Sole
- **id:** `639e1938-1529-421f-85ef-8249bba17b61`
- **source:** onboarding
- **slug:** `la-luna-e-il-sole-barletta`
- **città:** Barletta
- **indirizzo:** Via Samuelli, 79, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luna-e-il-sole-barletta
- **sito:** https://beb.it/lalunaeilsole
- **Google Maps:** https://maps.google.com/?cid=8250890746796374775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luna-e-il-sole-barletta.it.html

### 19. La Terrazza
- **id:** `72e21f6b-5c35-4f81-8ecb-b24e9dd732dd`
- **source:** onboarding
- **slug:** `la-terrazza-barletta`
- **città:** Barletta
- **indirizzo:** Via della Misericordia, 78, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-barletta
- **sito:** https://hotel-laterrazza.com/hotel/
- **Google Maps:** https://maps.google.com/?cid=914758875130166906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-barletta.it.html

### 20. Liddo Boutique Hotel Barletta
- **id:** `b9b2f905-05a3-4dc7-97fc-027d43871b6f`
- **source:** onboarding
- **slug:** `liddo-boutique-hotel-barletta-barletta`
- **città:** Barletta
- **indirizzo:** Via III Novembre, 16/18, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liddo-boutique-hotel-barletta-barletta
- **sito:** https://www.bbliddo.it/?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=8483700885275911116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liddo-boutique-hotel-barletta-barletta.it.html

### 21. Nicotel Barletta Hotel
- **id:** `eb8bdca5-a9a0-41fd-bbb4-97123afeeb27`
- **source:** onboarding
- **slug:** `nicotel-barletta-hotel-barletta`
- **città:** Barletta
- **indirizzo:** Viale Regina Elena, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nicotel-barletta-hotel-barletta
- **sito:** http://www.nicotelhotels.com/
- **Google Maps:** https://maps.google.com/?cid=15457434582822830827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nicotel-barletta-hotel-barletta.it.html

### 22. StArt Guest House
- **id:** `5a274b29-b48d-466a-8fcd-72bb27cbecc7`
- **source:** onboarding
- **slug:** `start-guest-house-barletta`
- **città:** Barletta
- **indirizzo:** Via Andrea Bonello, 80, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/start-guest-house-barletta
- **sito:** https://www.hotelsitalic.com/start-guesthouse/
- **Google Maps:** https://maps.google.com/?cid=2760652104149060965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/start-guest-house-barletta.it.html

### 23. Villa helios
- **id:** `52742aad-7c79-4ada-aecb-e10729ab07aa`
- **source:** onboarding
- **slug:** `villa-helios-barletta`
- **città:** Barletta
- **indirizzo:** Via Ammiragli Ferdinando e Mario Casardi, 27, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-helios-barletta
- **sito:** https://www.hotelspretorian.com/villa-helios/
- **Google Maps:** https://maps.google.com/?cid=16438028770306559409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-helios-barletta.it.html

### 24. VinsLounge B&B Suite
- **id:** `c1a5d9dd-297d-44cc-a04a-19f8eadd4a36`
- **source:** onboarding
- **slug:** `vinslounge-b-b-suite-barletta`
- **città:** Barletta
- **indirizzo:** Via del Duomo, 5, 76121 Barletta BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vinslounge-b-b-suite-barletta
- **sito:** http://www.vinslounge.it/
- **Google Maps:** https://maps.google.com/?cid=13789870234322566046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vinslounge-b-b-suite-barletta.it.html

### 25. B&B Home Sweet Home
- **id:** `348b417b-4932-4308-92be-8e94bd50a23b`
- **source:** onboarding
- **slug:** `b-b-home-sweet-home-barni`
- **città:** Barni
- **indirizzo:** Via Monte Grappa, 9, 22030 Barni CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-home-sweet-home-barni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8356278989646944158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-home-sweet-home-barni.it.html

### 26. B&B L'Erica
- **id:** `8dd2cb3a-1958-48b9-b97f-e9f2e1db0ca5`
- **source:** onboarding
- **slug:** `b-b-l-erica-barni`
- **città:** Barni
- **indirizzo:** Via privata Aldo Moro, 11, 23865 Onno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-erica-barni
- **sito:** http://www.beblerica.it/
- **Google Maps:** https://maps.google.com/?cid=6609234196160660621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-erica-barni.it.html

### 27. Hotel Mirabeau Bellagio
- **id:** `f12b5c63-2217-42b2-a876-142cd7ff9240`
- **source:** onboarding
- **slug:** `hotel-mirabeau-bellagio-barni`
- **città:** Barni
- **indirizzo:** Via Provinciale, 79, 22030 Alta, CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirabeau-bellagio-barni
- **sito:** https://hotel-mirabeau.com/
- **Google Maps:** https://maps.google.com/?cid=298979877524829536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirabeau-bellagio-barni.it.html

### 28. Nautilus Hotel & Resort Lido
- **id:** `3ab719d5-70c1-4150-a59f-0f83ce3d2877`
- **source:** onboarding
- **slug:** `nautilus-hotel-resort-lido-barni`
- **città:** Barni
- **indirizzo:** Strada Statale 583, 23826 Moregge LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nautilus-hotel-resort-lido-barni
- **sito:** https://nautiluslakehotel.com/
- **Google Maps:** https://maps.google.com/?cid=675496569478477026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nautilus-hotel-resort-lido-barni.it.html

### 29. Agriturismo Il Gioco Dell'Oca
- **id:** `72adf1a4-27b2-4006-9094-84d5b6853e5d`
- **source:** onboarding
- **slug:** `agriturismo-il-gioco-dell-oca-barolo`
- **città:** Barolo
- **indirizzo:** Via Alba, 83, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-gioco-dell-oca-barolo
- **sito:** http://www.gioco-delloca.it/
- **Google Maps:** https://maps.google.com/?cid=3185351075291009278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-gioco-dell-oca-barolo.it.html

### 30. Agriturismo Le Viole
- **id:** `b224f088-53b7-45a4-a188-3bb57f597fb1`
- **source:** onboarding
- **slug:** `agriturismo-le-viole-barolo`
- **città:** Barolo
- **indirizzo:** Via delle Viole, 14, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-viole-barolo
- **sito:** https://www.leviole.it/
- **Google Maps:** https://maps.google.com/?cid=8538469787892764043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-viole-barolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
