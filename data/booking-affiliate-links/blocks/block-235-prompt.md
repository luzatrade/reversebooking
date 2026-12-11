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

## Batch 235 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. VELA VEGA Eco Hostel
- **id:** `5d02ce0d-c38d-4fcd-b7a0-36c4684ade52`
- **source:** onboarding
- **slug:** `vela-vega-eco-hostel-butera`
- **città:** Butera
- **indirizzo:** 435X+GP, Via Delle Ginestre, SN, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vela-vega-eco-hostel-butera
- **sito:** http://www.vela-vega.com/
- **Google Maps:** https://maps.google.com/?cid=14671431178873434182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vela-vega-eco-hostel-butera.it.html

### 2. Affittacamere Casa Vacanze “VILLA GIOVANNA”
- **id:** `0ea629b9-05d9-4a6b-a9c0-c83b79345e7f`
- **source:** onboarding
- **slug:** `affittacamere-casa-vacanze-villa-giovanna-buti`
- **città:** Buti
- **indirizzo:** Via della Pieve, 5, 55062 Pieve di Compito LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casa-vacanze-villa-giovanna-buti
- **sito:** https://www.guesthouselucca.it/
- **Google Maps:** https://maps.google.com/?cid=5345239884726453565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casa-vacanze-villa-giovanna-buti.it.html

### 3. Agriturismo Cima alla Serra - Agriturismo con piscina Pisa
- **id:** `dfef6254-4511-443d-8286-ccfdbf024c03`
- **source:** onboarding
- **slug:** `agriturismo-cima-alla-serra-agriturismo-con-pisc-buti`
- **città:** Buti
- **indirizzo:** Località Cima alla Serra, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cima-alla-serra-agriturismo-con-pisc-buti
- **sito:** https://agriturismocimaallaserra.com/
- **Google Maps:** https://maps.google.com/?cid=15153054875669706777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cima-alla-serra-agriturismo-con-pisc-buti.it.html

### 4. Agriturismo San Bastiano
- **id:** `4368a6a8-6734-42d8-bfa6-25f0fb4a5ee5`
- **source:** onboarding
- **slug:** `agriturismo-san-bastiano-buti`
- **città:** Buti
- **indirizzo:** Via Piana, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-bastiano-buti
- **sito:** https://www.agriturismosanbastiano.it/
- **Google Maps:** https://maps.google.com/?cid=18176908040733203604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-bastiano-buti.it.html

### 5. B&B Cindy
- **id:** `5f6735f3-985c-405a-a7a3-28fe24649025`
- **source:** onboarding
- **slug:** `b-b-cindy-buti`
- **città:** Buti
- **indirizzo:** Via Renzo Giusti, 152, 56023 Navacchio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cindy-buti
- **sito:** http://dormiredacindybb.figma.site/
- **Google Maps:** https://maps.google.com/?cid=10686765975794204438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cindy-buti.it.html

### 6. Bed and Breakfast San Francesco
- **id:** `50b25eeb-3bbb-4622-8399-6d575b09bb83`
- **source:** onboarding
- **slug:** `bed-and-breakfast-san-francesco-buti`
- **città:** Buti
- **indirizzo:** Vicolo S. Francesco, 2, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-san-francesco-buti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16376480636638607911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-san-francesco-buti.it.html

### 7. Il Vecchio Frantoio
- **id:** `2968de4b-0b22-421e-bce5-9796baf279f1`
- **source:** onboarding
- **slug:** `il-vecchio-frantoio-buti`
- **città:** Buti
- **indirizzo:** Via del Campaccio, 8, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-frantoio-buti
- **sito:** http://il-vecchio-frantoio.com/
- **Google Maps:** https://maps.google.com/?cid=8674815583475336268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-frantoio-buti.it.html

### 8. Pietra d'Acqua
- **id:** `10bae7e2-4638-432e-bb73-4c96fed0d97c`
- **source:** onboarding
- **slug:** `pietra-d-acqua-buti`
- **città:** Buti
- **indirizzo:** v Provinciale del monte Serra, 9, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietra-d-acqua-buti
- **sito:** http://www.pietradacquabnb.com/
- **Google Maps:** https://maps.google.com/?cid=9568695183446554028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietra-d-acqua-buti.it.html

### 9. San Michele Hotel
- **id:** `dc12507f-c272-4caf-bf4c-12c900df4eb2`
- **source:** onboarding
- **slug:** `san-michele-hotel-buti`
- **città:** Buti
- **indirizzo:** 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-michele-hotel-buti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2670795208195703327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-michele-hotel-buti.it.html

### 10. Single Home with Garden and Private Parking
- **id:** `36138b72-225c-45e8-8be9-0f226eb80bb7`
- **source:** onboarding
- **slug:** `single-home-with-garden-and-private-parking-buti`
- **città:** Buti
- **indirizzo:** Via Giacomo Leopardi, 1, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/single-home-with-garden-and-private-parking-buti
- **sito:** http://single-home-with-garden-and-private-parking.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=6769012427909901472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/single-home-with-garden-and-private-parking-buti.it.html

### 11. Villa Sii Felice
- **id:** `5a96aff6-2eca-494e-9bd6-020052b02c0d`
- **source:** onboarding
- **slug:** `villa-sii-felice-buti`
- **città:** Buti
- **indirizzo:** Loc. Finocchietto Cima la Serra, 56032 Buti PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sii-felice-buti
- **sito:** https://airbnb.com/h/villasiifelice
- **Google Maps:** https://maps.google.com/?cid=13183791803053475976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sii-felice-buti.it.html

### 12. Albergo Bar Magnano
- **id:** `7d90eb66-272a-4c23-a7c5-2b4efe1bcac3`
- **source:** onboarding
- **slug:** `albergo-bar-magnano-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Magnano, 18, 37060 Buttapietra VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-magnano-buttapietra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3492917770737691282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-magnano-buttapietra.it.html

### 13. Antica Locanda Al Magnano (S.R.L.)
- **id:** `33668acd-4dc9-4435-aa2f-bbb44bfbc5ce`
- **source:** onboarding
- **slug:** `antica-locanda-al-magnano-s-r-l-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Magnano, 18, 37060 Buttapietra VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-al-magnano-s-r-l-buttapietra
- **sito:** https://antica-locanda-al-magnano-s.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=3283604048036874622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-al-magnano-s-r-l-buttapietra.it.html

### 14. B&B Villa Verona Bike
- **id:** `246346e2-c02c-4930-bca9-9b046b7427a7`
- **source:** onboarding
- **slug:** `b-b-villa-verona-bike-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Viale della Stazione, 26, 37060 Buttapietra VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-verona-bike-buttapietra
- **sito:** https://www.bbvillaveronabike.it/
- **Google Maps:** https://maps.google.com/?cid=7838705025199257155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-verona-bike-buttapietra.it.html

### 15. Hotel Brigafatta
- **id:** `c1fdc830-c389-4d07-bff9-e9f0e87fb2f9`
- **source:** onboarding
- **slug:** `hotel-brigafatta-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Zambonina, 76, 37068 Corte Brigafatta Nuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brigafatta-buttapietra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17621247179983634333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brigafatta-buttapietra.it.html

### 16. Hotel Europa
- **id:** `ca7b6d10-dc3a-4270-8328-e8ee64e8ea1c`
- **source:** onboarding
- **slug:** `hotel-europa-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Viale Europa, 63, 37062 Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-buttapietra
- **sito:** http://www.hoteleuropaverona.com/
- **Google Maps:** https://maps.google.com/?cid=8008808639930156014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-buttapietra.it.html

### 17. Hotel Postumia
- **id:** `d2c8943d-5c8e-410f-82a8-8b1e30bd67a5`
- **source:** onboarding
- **slug:** `hotel-postumia-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Cavour, 71, 37062 Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-postumia-buttapietra
- **sito:** http://www.hotelpostumia.it/
- **Google Maps:** https://maps.google.com/?cid=12279880993272074960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-postumia-buttapietra.it.html

### 18. LA PERGOLA SUITES
- **id:** `96489bfb-1db4-48cd-a8cb-37980697bd7a`
- **source:** onboarding
- **slug:** `la-pergola-suites-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Cavour, 96, 37062 Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pergola-suites-buttapietra
- **sito:** https://lapergolasuites.it/home
- **Google Maps:** https://maps.google.com/?cid=11339961801808517664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pergola-suites-buttapietra.it.html

### 19. The Little Lake Verona Villa B&B
- **id:** `64ab9900-a8f6-4b47-aeb9-24f820a55bea`
- **source:** onboarding
- **slug:** `the-little-lake-verona-villa-b-b-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Tunisi, 14, 37060 Buttapietra VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-little-lake-verona-villa-b-b-buttapietra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12567538236317181005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-little-lake-verona-villa-b-b-buttapietra.it.html

### 20. West Point Airport Hotel
- **id:** `766dc940-e387-44a6-bf06-85c2b7d1368d`
- **source:** onboarding
- **slug:** `west-point-airport-hotel-buttapietra`
- **città:** Buttapietra
- **indirizzo:** Via Staffali, 2/A, 37062 Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/west-point-airport-hotel-buttapietra
- **sito:** http://www.hotelwestpoint.it/
- **Google Maps:** https://maps.google.com/?cid=17133120427920788389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/west-point-airport-hotel-buttapietra.it.html

### 21. Oca Carolina
- **id:** `3f2917e5-0584-46ac-aab4-af9e0ef61396`
- **source:** onboarding
- **slug:** `oca-carolina-buttigliera-alta`
- **città:** Buttigliera Alta
- **indirizzo:** Via Cornaglio, 20, 10090 Buttigliera Alta TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oca-carolina-buttigliera-alta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10929973426747969065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oca-carolina-buttigliera-alta.it.html

### 22. Agriturismo Il Vagabondo
- **id:** `2846f01c-8b1f-4be2-bb67-862cf8b674b6`
- **source:** onboarding
- **slug:** `agriturismo-il-vagabondo-buttrio`
- **città:** Buttrio
- **indirizzo:** Caminetto di Buttrio, Via G. B. Beltrame, 18/1, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-vagabondo-buttrio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=643290051828108410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-vagabondo-buttrio.it.html

### 23. Agriturismo Tra Le Vigne
- **id:** `0f85f135-4064-4a08-a8fd-390d8c456fae`
- **source:** onboarding
- **slug:** `agriturismo-tra-le-vigne-buttrio`
- **città:** Buttrio
- **indirizzo:** Via del Pozzo, 5, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tra-le-vigne-buttrio
- **sito:** http://www.castellodibuttrio.it/
- **Google Maps:** https://maps.google.com/?cid=17307043679205843508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tra-le-vigne-buttrio.it.html

### 24. Antica Scuderia
- **id:** `3955265c-9a7d-49eb-b957-84ac371b4b7c`
- **source:** onboarding
- **slug:** `antica-scuderia-buttrio`
- **città:** Buttrio
- **indirizzo:** Via Tomasoni, 3, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-scuderia-buttrio
- **sito:** https://my-hotel-experience.eu/antica-scuderia-italy
- **Google Maps:** https://maps.google.com/?cid=11084609392854551372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-scuderia-buttrio.it.html

### 25. Azienda Agricola Castello di Buttrio Srl
- **id:** `a1f540f6-3f59-47ae-8d2a-9b6d4c7acb78`
- **source:** onboarding
- **slug:** `azienda-agricola-castello-di-buttrio-srl-buttrio`
- **città:** Buttrio
- **indirizzo:** Via del Pozzo, 5, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-castello-di-buttrio-srl-buttrio
- **sito:** http://www.castellodibuttrio.it/vino/
- **Google Maps:** https://maps.google.com/?cid=11871067979789341504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-castello-di-buttrio-srl-buttrio.it.html

### 26. Castello di Buttrio - Exclusive Country House
- **id:** `49732300-5f4d-4e42-8266-5d47897d84b5`
- **source:** onboarding
- **slug:** `castello-di-buttrio-exclusive-country-house-buttrio`
- **città:** Buttrio
- **indirizzo:** Via del Pozzo, 5, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-buttrio-exclusive-country-house-buttrio
- **sito:** http://www.castellodibuttrio.it/
- **Google Maps:** https://maps.google.com/?cid=9910399529447411132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-buttrio-exclusive-country-house-buttrio.it.html

### 27. Danieli Factory Campus
- **id:** `95559afb-c475-4188-94fb-4a9d73b6785e`
- **source:** onboarding
- **slug:** `danieli-factory-campus-buttrio`
- **città:** Buttrio
- **indirizzo:** Via Nazionale, 73, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/danieli-factory-campus-buttrio
- **sito:** http://www.danieli.com/
- **Google Maps:** https://maps.google.com/?cid=5515577043944030410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/danieli-factory-campus-buttrio.it.html

### 28. delParco Hotel
- **id:** `d136f7f8-cef3-4b49-af02-023ccd9775b5`
- **source:** onboarding
- **slug:** `delparco-hotel-buttrio`
- **città:** Buttrio
- **indirizzo:** Via Bonaldo Stringher, 13, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delparco-hotel-buttrio
- **sito:** https://www.delparcohotel.eu/
- **Google Maps:** https://maps.google.com/?cid=1205999133336983000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delparco-hotel-buttrio.it.html

### 29. Le Fucine Hotel
- **id:** `7704d0d5-fb38-4342-afd0-d7af96e69283`
- **source:** onboarding
- **slug:** `le-fucine-hotel-buttrio`
- **città:** Buttrio
- **indirizzo:** Via Nazionale, 48, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fucine-hotel-buttrio
- **sito:** http://www.lefucine.com/
- **Google Maps:** https://maps.google.com/?cid=15165855738308155078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fucine-hotel-buttrio.it.html

### 30. VILLA DRAGONI
- **id:** `277140a7-7a91-4c3f-a458-d0db0d0d438e`
- **source:** onboarding
- **slug:** `villa-dragoni-buttrio`
- **città:** Buttrio
- **indirizzo:** Viale Florio, 18, 33042 Buttrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dragoni-buttrio
- **sito:** http://www.villadragoni.it/
- **Google Maps:** https://maps.google.com/?cid=12262226916866279541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dragoni-buttrio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
