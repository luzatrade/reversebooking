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

## Batch 113 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Morfeo Charming Rooms & Relax
- **id:** `abec2ede-cc78-4026-95ad-9c41e44950d3`
- **source:** onboarding
- **slug:** `morfeo-charming-rooms-relax-avola`
- **città:** Avola
- **indirizzo:** Via Procida, 116, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morfeo-charming-rooms-relax-avola
- **sito:** https://www.bedandbreakfastavola.com/
- **Google Maps:** https://maps.google.com/?cid=10211973007585674909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morfeo-charming-rooms-relax-avola.it.html

### 2. Nuovo Castello Crisilio
- **id:** `6bc93f89-d591-4074-abfa-f3451fad81d4`
- **source:** onboarding
- **slug:** `nuovo-castello-crisilio-avola`
- **città:** Avola
- **indirizzo:** Via Crisilio, 10, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-castello-crisilio-avola
- **sito:** http://www.nuovocastellocrisilio.net/
- **Google Maps:** https://maps.google.com/?cid=17667572236809433385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-castello-crisilio-avola.it.html

### 3. Shurhuq | Ospitalità Siciliana
- **id:** `44fc1699-1f12-488d-aa4b-98e5c61e7289`
- **source:** onboarding
- **slug:** `shurhuq-ospitalita-siciliana-avola`
- **città:** Avola
- **indirizzo:** Viale Lido, 23, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shurhuq-ospitalita-siciliana-avola
- **sito:** http://www.shurhuq.com/
- **Google Maps:** https://maps.google.com/?cid=9210427710587745601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shurhuq-ospitalita-siciliana-avola.it.html

### 4. Zanzi 's Charming Rooms
- **id:** `7d4944d3-87d8-4447-b5b5-bf93c9f02540`
- **source:** onboarding
- **slug:** `zanzi-s-charming-rooms-avola`
- **città:** Avola
- **indirizzo:** Via Procida, 77, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zanzi-s-charming-rooms-avola
- **sito:** https://zanzibarholidayavola.it/
- **Google Maps:** https://maps.google.com/?cid=18261594806385471797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zanzi-s-charming-rooms-avola.it.html

### 5. Borgo di Castellania
- **id:** `947e0ee2-4cfd-4d84-abb3-44da5fa81e69`
- **source:** onboarding
- **slug:** `borgo-di-castellania-avolasca`
- **città:** Avolasca
- **indirizzo:** Via Fausto Coppi, 1, 15051 Castellania AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-di-castellania-avolasca
- **sito:** http://www.innformazione.it/
- **Google Maps:** https://maps.google.com/?cid=10850185639783010311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-di-castellania-avolasca.it.html

### 6. Alpine Forest Hotel
- **id:** `f7904789-7169-4303-a0e4-375de43addd9`
- **source:** onboarding
- **slug:** `alpine-forest-hotel-ayas`
- **città:** Ayas
- **indirizzo:** Loc. Frachey, SR45, 6, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpine-forest-hotel-ayas
- **sito:** https://www.alpineforest.it/
- **Google Maps:** https://maps.google.com/?cid=5769802331800127269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpine-forest-hotel-ayas.it.html

### 7. Au Charmant Petit Lac • Spa & Park Eco-Hotel
- **id:** `d381beb5-ea59-4040-bd6e-001d69efe75e`
- **source:** onboarding
- **slug:** `au-charmant-petit-lac-spa-park-eco-hotel-ayas`
- **città:** Ayas
- **indirizzo:** Route Ramey, 50, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/au-charmant-petit-lac-spa-park-eco-hotel-ayas
- **sito:** https://www.charmantpetitlac.com/
- **Google Maps:** https://maps.google.com/?cid=13559059218443228052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/au-charmant-petit-lac-spa-park-eco-hotel-ayas.it.html

### 8. Breithorn Hotel, Champoluc
- **id:** `01f5ff65-16e7-4ce6-8866-da6b250f5288`
- **source:** onboarding
- **slug:** `breithorn-hotel-champoluc-ayas`
- **città:** Ayas
- **indirizzo:** Route Ramey, 27, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/breithorn-hotel-champoluc-ayas
- **sito:** https://www.breithornhotel.com/
- **Google Maps:** https://maps.google.com/?cid=9722638229399483469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/breithorn-hotel-champoluc-ayas.it.html

### 9. Hotel Castor
- **id:** `db0ef15b-7c43-4938-bfde-0c8d6c603b46`
- **source:** onboarding
- **slug:** `hotel-castor-ayas`
- **città:** Ayas
- **indirizzo:** Route Ramey, 2, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castor-ayas
- **sito:** https://www.hotelcastor.eu/
- **Google Maps:** https://maps.google.com/?cid=17210568512455646948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castor-ayas.it.html

### 10. Hotel De Champoluc
- **id:** `9d55bcba-dec9-44c7-aa7f-c94211c81241`
- **source:** onboarding
- **slug:** `hotel-de-champoluc-ayas`
- **città:** Ayas
- **indirizzo:** Route Ramey, 65, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-champoluc-ayas
- **sito:** https://www.hoteldechampoluc.eu/
- **Google Maps:** https://maps.google.com/?cid=15669625844265666494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-champoluc-ayas.it.html

### 11. Hotel l'Espoir
- **id:** `716a48af-c5b2-4f45-9fee-23c5c495a302`
- **source:** onboarding
- **slug:** `hotel-l-espoir-ayas`
- **città:** Ayas
- **indirizzo:** Route Barmasc, 11020 Antagnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-espoir-ayas
- **sito:** https://www.hotellespoir.com/
- **Google Maps:** https://maps.google.com/?cid=10772911444552013674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-espoir-ayas.it.html

### 12. Hotel Le Clocher 3 stelle
- **id:** `d22ce0fb-bc0f-42a2-ba01-8efbe56e8aa6`
- **source:** onboarding
- **slug:** `hotel-le-clocher-3-stelle-ayas`
- **città:** Ayas
- **indirizzo:** Route Barmasc, 72, 11020 Ayas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-clocher-3-stelle-ayas
- **sito:** https://www.hotelleclocher.it/
- **Google Maps:** https://maps.google.com/?cid=9590194547777139596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-clocher-3-stelle-ayas.it.html

### 13. Hotel Le Rocher
- **id:** `66f843f6-27c6-4ec4-be51-25b9f5e79c37`
- **source:** onboarding
- **slug:** `hotel-le-rocher-ayas`
- **città:** Ayas
- **indirizzo:** SR45, 11020 Champoluc - Ayas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-rocher-ayas
- **sito:** http://www.lerocherhotel.com/
- **Google Maps:** https://maps.google.com/?cid=9653157531915718203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-rocher-ayas.it.html

### 14. Hotel Petit Prince
- **id:** `e5905405-d8ac-40e4-890d-6e1f58ad0692`
- **source:** onboarding
- **slug:** `hotel-petit-prince-ayas`
- **città:** Ayas
- **indirizzo:** route tchavagnod, 1, 11020 Antagnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petit-prince-ayas
- **sito:** https://www.abc-vacanze.com/hotel-petit-prince-champoluc/
- **Google Maps:** https://maps.google.com/?cid=12787354810735053337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petit-prince-ayas.it.html

### 15. Hotel Relais des Glaciers
- **id:** `1f7fc524-1824-47f4-bd95-2f4e3fa1e242`
- **source:** onboarding
- **slug:** `hotel-relais-des-glaciers-ayas`
- **città:** Ayas
- **indirizzo:** Rue J. B. Dondeynaz, 9, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-des-glaciers-ayas
- **sito:** http://www.hotelrelaisdesglaciers.com/
- **Google Maps:** https://maps.google.com/?cid=15811027266552506809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-des-glaciers-ayas.it.html

### 16. Hotel Santa San
- **id:** `c4079ff2-479a-44bc-9fb0-dbec3feea797`
- **source:** onboarding
- **slug:** `hotel-santa-san-ayas`
- **città:** Ayas
- **indirizzo:** Route Barmasc, 1, 11020 Antagnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-san-ayas
- **sito:** http://www.hotelsantasan.com/
- **Google Maps:** https://maps.google.com/?cid=1679916874683288015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-san-ayas.it.html

### 17. Hotellerie de Mascognaz
- **id:** `679ad417-6edb-4f29-9e4b-51433625733d`
- **source:** onboarding
- **slug:** `hotellerie-de-mascognaz-ayas`
- **città:** Ayas
- **indirizzo:** Champoluc, 11020 Mascognaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotellerie-de-mascognaz-ayas
- **sito:** http://www.hotelleriedemascognaz.com/
- **Google Maps:** https://maps.google.com/?cid=12885646231308217422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotellerie-de-mascognaz-ayas.it.html

### 18. La Falconetta
- **id:** `4ad4221d-8f49-46ac-9264-b71693dbba44`
- **source:** onboarding
- **slug:** `la-falconetta-ayas`
- **città:** Ayas
- **indirizzo:** Route Barmasc, 2, 11020 Antagnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-falconetta-ayas
- **sito:** https://falconetta.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=3310573343879655918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-falconetta-ayas.it.html

### 19. La Rouja
- **id:** `a7721d3c-bf73-4cf3-9b59-ed2f17cbd832`
- **source:** onboarding
- **slug:** `la-rouja-ayas`
- **città:** Ayas
- **indirizzo:** Rue des Guides, 19, 11020 Ayas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rouja-ayas
- **sito:** http://www.hotellarouja.com/
- **Google Maps:** https://maps.google.com/?cid=9019531867837878652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rouja-ayas.it.html

### 20. Le Fleur des neiges
- **id:** `124efa02-98a2-40a1-86f6-0e4def119ee3`
- **source:** onboarding
- **slug:** `le-fleur-des-neiges-ayas`
- **città:** Ayas
- **indirizzo:** Chemin de Crestella, n. 7, 11020 Antagnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fleur-des-neiges-ayas
- **sito:** https://www.fleurdesneiges.it/
- **Google Maps:** https://maps.google.com/?cid=15948733410681206175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fleur-des-neiges-ayas.it.html

### 21. Maison Poluc Boutique Hotel
- **id:** `edb55667-3001-40fc-aabc-3eaf0fdcf3b9`
- **source:** onboarding
- **slug:** `maison-poluc-boutique-hotel-ayas`
- **città:** Ayas
- **indirizzo:** Frazione Corbet, n°15, 11020 Corbet AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-poluc-boutique-hotel-ayas
- **sito:** https://www.maisonpoluc.com/
- **Google Maps:** https://maps.google.com/?cid=5606630254023298374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-poluc-boutique-hotel-ayas.it.html

### 22. Punta Zerbion
- **id:** `9837c8c0-5552-410f-b269-4c66838b10c9`
- **source:** onboarding
- **slug:** `punta-zerbion-ayas`
- **città:** Ayas
- **indirizzo:** frazione corbet, SR45, 8, 11020 Ayas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/punta-zerbion-ayas
- **sito:** http://www.puntazerbion.com/
- **Google Maps:** https://maps.google.com/?cid=10814655106633323141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/punta-zerbion-ayas.it.html

### 23. Rifugio Vieux Crest
- **id:** `a4b21f2a-498c-4069-ba46-2bce369027ff`
- **source:** onboarding
- **slug:** `rifugio-vieux-crest-ayas`
- **città:** Ayas
- **indirizzo:** Crest, 11020 Champoluc AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-vieux-crest-ayas
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6949398661675285203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-vieux-crest-ayas.it.html

### 24. A casa da Elide
- **id:** `9230d15e-1c8e-4d09-932e-dca1419f74eb`
- **source:** onboarding
- **slug:** `a-casa-da-elide-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Vercellod, 10, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-da-elide-aymavilles
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4574362257286741249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-da-elide-aymavilles.it.html

### 25. Alpine A&S CIR VDA AYMAVILLES n.0003
- **id:** `3cc17015-a065-406e-a150-09fe9743a0ca`
- **source:** onboarding
- **slug:** `alpine-a-s-cir-vda-aymavilles-n-0003-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Micheley, 39, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpine-a-s-cir-vda-aymavilles-n-0003-aymavilles
- **sito:** https://www.vacation-bookings.com/d/62185750?locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=9352103473230008329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpine-a-s-cir-vda-aymavilles-n-0003-aymavilles.it.html

### 26. Bed and Breakfast Josy
- **id:** `3982df2b-fe94-4605-9da9-00a7b08190c0`
- **source:** onboarding
- **slug:** `bed-and-breakfast-josy-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Pesse, 24, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-josy-aymavilles
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=971133313480759921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-josy-aymavilles.it.html

### 27. Hotel Rendez-Vous
- **id:** `5f86ed95-4ca5-44a6-bf22-6eb713b6bbbc`
- **source:** onboarding
- **slug:** `hotel-rendez-vous-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Urbains, 4, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rendez-vous-aymavilles
- **sito:** http://www.hotelrendezvous.it/
- **Google Maps:** https://maps.google.com/?cid=4099915040628983485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rendez-vous-aymavilles.it.html

### 28. Hôtel Ristorante Pizzeria Château
- **id:** `ca7966ca-c18e-45d7-b866-2226a0bf931c`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-chateau-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Saint Maurice, 1, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-chateau-aymavilles
- **sito:** http://hotelristorantechateau.it/
- **Google Maps:** https://maps.google.com/?cid=17218859103692443401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-chateau-aymavilles.it.html

### 29. La Maison de Deni
- **id:** `0e0ceeba-39e0-4da5-a211-76deaf73cb03`
- **source:** onboarding
- **slug:** `la-maison-de-deni-aymavilles`
- **città:** Aymavilles
- **indirizzo:** 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-de-deni-aymavilles
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=391902937404250536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-de-deni-aymavilles.it.html

### 30. Maison Serendipity
- **id:** `12c0cf01-016d-409c-b030-243937469fb9`
- **source:** onboarding
- **slug:** `maison-serendipity-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Crétaz-Saint-Martin, 23, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-serendipity-aymavilles
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14027129293986542806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-serendipity-aymavilles.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
