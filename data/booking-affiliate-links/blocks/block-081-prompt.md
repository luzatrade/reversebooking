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

## Batch 081 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Amiata Grosseto
- **id:** `c7be6aa8-0e9a-4dd1-8e74-b75e97529ac7`
- **source:** onboarding
- **slug:** `bed-breakfast-amiata-grosseto-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Piazza Indipendenza, 12A, 58031 Arcidosso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-amiata-grosseto-arcidosso
- **sito:** http://www.bebamiata.it/
- **Google Maps:** https://maps.google.com/?cid=13666944221654849197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-amiata-grosseto-arcidosso.it.html

### 2. Hotel Parco dei Faggi - Monte Amiata
- **id:** `fadb4d17-de3c-49e9-bc66-7e3547eee788`
- **source:** onboarding
- **slug:** `hotel-parco-dei-faggi-monte-amiata-arcidosso`
- **città:** Arcidosso
- **indirizzo:** 58038 Rifugio Cantore GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-dei-faggi-monte-amiata-arcidosso
- **sito:** https://www.scidoo.com/preventivov2/?cod=1203
- **Google Maps:** https://maps.google.com/?cid=4614188130423192451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-dei-faggi-monte-amiata-arcidosso.it.html

### 3. La Colombaia Amiata
- **id:** `87898ede-71b9-4955-a4be-44318e347083`
- **source:** onboarding
- **slug:** `la-colombaia-amiata-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Fonte Canale, 3, 58031 Salaiola GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-colombaia-amiata-arcidosso
- **sito:** http://www.lacolombaia.eu/
- **Google Maps:** https://maps.google.com/?cid=1290388690093707947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-colombaia-amiata-arcidosso.it.html

### 4. Ostello Portabene
- **id:** `2ac42fae-e69b-4f6d-887a-21d73f0d0be7`
- **source:** onboarding
- **slug:** `ostello-portabene-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Via del Popolo, 34, 58031 Montelaterone GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-portabene-arcidosso
- **sito:** https://www.hotelsitalic.com/ostello-portabene/
- **Google Maps:** https://maps.google.com/?cid=2767752463153106191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-portabene-arcidosso.it.html

### 5. Thalassa Locanda B&B e appartamento
- **id:** `a769735f-9ace-42c5-994a-ceb5acea3bb4`
- **source:** onboarding
- **slug:** `thalassa-locanda-b-b-e-appartamento-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Via Talassese, 94, 58031 Arcidosso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thalassa-locanda-b-b-e-appartamento-arcidosso
- **sito:** http://www.thalassabeb.com/
- **Google Maps:** https://maps.google.com/?cid=3919418513657270754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thalassa-locanda-b-b-e-appartamento-arcidosso.it.html

### 6. Toscana Wellness Resort | BZAR hotels
- **id:** `e53e080d-21a2-4cd6-a883-8878611daf57`
- **source:** onboarding
- **slug:** `toscana-wellness-resort-bzar-hotels-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Località Aiole, 40, 58031 Arcidosso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/toscana-wellness-resort-bzar-hotels-arcidosso
- **sito:** https://www.toscanawellnessresort.com/
- **Google Maps:** https://maps.google.com/?cid=3287482181951216752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/toscana-wellness-resort-bzar-hotels-arcidosso.it.html

### 7. Hotel Livata Mountain Wellness
- **id:** `3cf52fb1-744c-433e-9ae1-4e7f1100697e`
- **source:** onboarding
- **slug:** `hotel-livata-mountain-wellness-arcinazzo-romano`
- **città:** Arcinazzo Romano
- **indirizzo:** Viale dei Boschi, 28, 00028 Livata RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-livata-mountain-wellness-arcinazzo-romano
- **sito:** https://www.livatahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6759420284991657325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-livata-mountain-wellness-arcinazzo-romano.it.html

### 8. B&B Casa Charlie
- **id:** `903a0184-7403-44ca-83ad-f357276a87ed`
- **source:** onboarding
- **slug:** `b-b-casa-charlie-albiolo`
- **città:** Arcisate
- **indirizzo:** Via Baggiolini Don Marco, 4, 21051 Arcisate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-charlie-albiolo
- **sito:** http://www.casacharlie.it/
- **Google Maps:** https://maps.google.com/?cid=6988992724530904634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-charlie-albiolo.it.html

### 9. Cascina Marinona
- **id:** `6b74b487-6385-489e-aea4-05ad81b14825`
- **source:** onboarding
- **slug:** `cascina-marinona-arcisate`
- **città:** Arcisate
- **indirizzo:** V. Marinona, 76, 21051 Arcisate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-marinona-arcisate
- **sito:** https://hotelsit.cyou/cascina-marinona-dbw8es
- **Google Maps:** https://maps.google.com/?cid=16602111882044374482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-marinona-arcisate.it.html

### 10. Corte Picasass
- **id:** `9c39806b-9f55-478c-973f-afa21d6f44ab`
- **source:** onboarding
- **slug:** `corte-picasass-arcisate`
- **città:** Arcisate
- **indirizzo:** Via Enrico Butti, 10, 21059 Viggiu' VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-picasass-arcisate
- **sito:** http://www.cortepicasass.it/
- **Google Maps:** https://maps.google.com/?cid=16186569199194137040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-picasass-arcisate.it.html

### 11. Villa Sapi
- **id:** `19d199fb-4be2-4bf3-92e4-ff02485fe7fe`
- **source:** onboarding
- **slug:** `villa-sapi-albiolo`
- **città:** Arcisate
- **indirizzo:** Via Roma, 19, 21051 Arcisate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sapi-albiolo
- **sito:** https://ourstayexperience.com/villa-sapi-italy
- **Google Maps:** https://maps.google.com/?cid=8571101637365484507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sapi-albiolo.it.html

### 12. Agritur Michelotti
- **id:** `e0921532-3626-414f-85e8-7882cadc48e7`
- **source:** onboarding
- **slug:** `agritur-michelotti-arco`
- **città:** Arco
- **indirizzo:** Via Soccesure, 2, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-michelotti-arco
- **sito:** http://www.agriturmichelotti.it/
- **Google Maps:** https://maps.google.com/?cid=12961128790953384324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-michelotti-arco.it.html

### 13. Arco Vacanze S.A.S. Di Amistadi Federico & C.
- **id:** `9bcb5b85-6bc3-48c7-86c9-a363e7339044`
- **source:** onboarding
- **slug:** `arco-vacanze-s-a-s-di-amistadi-federico-c-arco`
- **città:** Arco
- **indirizzo:** Via Cerere, 26, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arco-vacanze-s-a-s-di-amistadi-federico-c-arco
- **sito:** http://www.arcovacanze.it/
- **Google Maps:** https://maps.google.com/?cid=1755140054440686649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arco-vacanze-s-a-s-di-amistadi-federico-c-arco.it.html

### 14. B&B ai 4 colori Camere Arco
- **id:** `63baa5a0-a414-48d1-b9e1-7a3b6af211e3`
- **source:** onboarding
- **slug:** `b-b-ai-4-colori-camere-arco-arco`
- **città:** Arco
- **indirizzo:** Via S. Martino, 4, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-4-colori-camere-arco-arco
- **sito:** https://www.bedandbreakfastai4colori.it/
- **Google Maps:** https://maps.google.com/?cid=343130747199079303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-4-colori-camere-arco-arco.it.html

### 15. B&B NALÙ
- **id:** `95ebffe5-1312-4262-85ce-15f3d377139a`
- **source:** onboarding
- **slug:** `b-b-nalu-arco`
- **città:** Arco
- **indirizzo:** Vicolo Pecora, 1 - Vignole, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nalu-arco
- **sito:** http://www.bnb-nalu.it/
- **Google Maps:** https://maps.google.com/?cid=5677724363104778179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nalu-arco.it.html

### 16. Garni On The Rock
- **id:** `c945ef25-cf73-4439-a5f4-f6b0fab43400`
- **source:** onboarding
- **slug:** `garni-on-the-rock-arco`
- **città:** Arco
- **indirizzo:** Vicolo Ere, 6, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-on-the-rock-arco
- **sito:** http://www.garniontherock.com/
- **Google Maps:** https://maps.google.com/?cid=8807997304876792613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-on-the-rock-arco.it.html

### 17. Hoody - Active & Happiness Hotel
- **id:** `f1f43ad8-2a54-4133-8247-8e5449327669`
- **source:** onboarding
- **slug:** `hoody-active-happiness-hotel-arco`
- **città:** Arco
- **indirizzo:** Via Francesco II di Borbone, 14, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hoody-active-happiness-hotel-arco
- **sito:** http://www.hoodyhotel.com/
- **Google Maps:** https://maps.google.com/?cid=3349721493256302963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hoody-active-happiness-hotel-arco.it.html

### 18. Hotel al Sole rooms and apartments
- **id:** `28339e52-4e07-499c-95d0-ac7782374692`
- **source:** onboarding
- **slug:** `hotel-al-sole-rooms-and-apartments-arco`
- **città:** Arco
- **indirizzo:** Via Foro Boario, 5, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-sole-rooms-and-apartments-arco
- **sito:** http://www.soleholiday.com/
- **Google Maps:** https://maps.google.com/?cid=8226816523360827856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-sole-rooms-and-apartments-arco.it.html

### 19. Hotel Everest Arco
- **id:** `bd86f4c9-7f3d-481a-9c08-0815249fd65f`
- **source:** onboarding
- **slug:** `hotel-everest-arco-arco`
- **città:** Arco
- **indirizzo:** Viale Rovereto, 91, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-everest-arco-arco
- **sito:** http://www.hoteleverestarco.it/
- **Google Maps:** https://maps.google.com/?cid=10537276087328538804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-everest-arco-arco.it.html

### 20. Hotel Garden
- **id:** `779a2ad6-db05-4fe3-8521-40c05267f021`
- **source:** onboarding
- **slug:** `hotel-garden-arco`
- **città:** Arco
- **indirizzo:** Via Paolina Caproni Maini, 40, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-arco
- **sito:** https://www.hotelgardenarco.com/
- **Google Maps:** https://maps.google.com/?cid=16098686754984794808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-arco.it.html

### 21. Hotel Olivo - UPGARDA hotels
- **id:** `2df86b83-de25-4451-a421-fb64f2ed931c`
- **source:** onboarding
- **slug:** `hotel-olivo-upgarda-hotels-arco`
- **città:** Arco
- **indirizzo:** Via Roma, 2, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olivo-upgarda-hotels-arco
- **sito:** https://www.hotelolivo.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=5004334709176637872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olivo-upgarda-hotels-arco.it.html

### 22. Hotel San Giorgio
- **id:** `2c0f4118-3794-4ed2-bc2d-0227fab25edc`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-arco`
- **città:** Arco
- **indirizzo:** Via S. Giorgio, 8, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-arco
- **sito:** http://www.hotelsangiorgioriva.eu/
- **Google Maps:** https://maps.google.com/?cid=1760253590915898814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-arco.it.html

### 23. Hotel Smart
- **id:** `c87c7ccd-7614-4a33-873f-e23be6d6d548`
- **source:** onboarding
- **slug:** `hotel-smart-arco`
- **città:** Arco
- **indirizzo:** Via S. Caterina, 4/P, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-smart-arco
- **sito:** https://arco.hotel-smart.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=7854106136657128196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-smart-arco.it.html

### 24. Monastero ARX VIVENDI
- **id:** `5fc26c0c-acde-4c4b-b8f1-c0baaf4b8bed`
- **source:** onboarding
- **slug:** `monastero-arx-vivendi-arco`
- **città:** Arco
- **indirizzo:** Via Mantova, 13, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-arx-vivendi-arco
- **sito:** http://www.monastero-arxvivendi.com/
- **Google Maps:** https://maps.google.com/?cid=11276087329591888322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-arx-vivendi-arco.it.html

### 25. O_Live Agriresort
- **id:** `e4e9226a-e47b-4fce-ad73-f78540b0abe0`
- **source:** onboarding
- **slug:** `o-live-agriresort-arco`
- **città:** Arco
- **indirizzo:** Via Monte Brione, 2A, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/o-live-agriresort-arco
- **sito:** http://www.o-liveresort.com/
- **Google Maps:** https://maps.google.com/?cid=9778025528851047869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/o-live-agriresort-arco.it.html

### 26. PACE 1954 Hotel
- **id:** `9bc0de7e-275b-4e8f-a217-d94546500282`
- **source:** onboarding
- **slug:** `pace-1954-hotel-arco`
- **città:** Arco
- **indirizzo:** Via Vergolano, 50, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pace-1954-hotel-arco
- **sito:** http://www.pace1954hotel.com/
- **Google Maps:** https://maps.google.com/?cid=8483023642633174065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pace-1954-hotel-arco.it.html

### 27. Palace Hotel Città
- **id:** `d80559fb-f955-4bbe-b951-7c7abe426a36`
- **source:** onboarding
- **slug:** `palace-hotel-citta-arco`
- **città:** Arco
- **indirizzo:** Via Roma, 10, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-hotel-citta-arco
- **sito:** http://www.palacehotelcitta.it/
- **Google Maps:** https://maps.google.com/?cid=16291373420470070253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-hotel-citta-arco.it.html

### 28. Park Hotel Il Vigneto
- **id:** `b519b9c8-e648-4083-abf0-d27f966293a9`
- **source:** onboarding
- **slug:** `park-hotel-il-vigneto-arco`
- **città:** Arco
- **indirizzo:** Viale Rovereto, 56, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-il-vigneto-arco
- **sito:** http://www.parkhotelilvigneto.com/
- **Google Maps:** https://maps.google.com/?cid=17439303561160034985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-il-vigneto-arco.it.html

### 29. River Rythm Inn
- **id:** `f9e76a37-8dac-4dd9-a63e-b2998916df89`
- **source:** onboarding
- **slug:** `river-rythm-inn-arco`
- **città:** Arco
- **indirizzo:** Via Giovanni Segantini, 21, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/river-rythm-inn-arco
- **sito:** https://www.booking.com/
- **Google Maps:** https://maps.google.com/?cid=3666246126163521004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/river-rythm-inn-arco.it.html

### 30. Villa Italia Luxury Suites Apartments
- **id:** `8a86e80f-4f5c-4cbb-b249-ae77e61ab81a`
- **source:** onboarding
- **slug:** `villa-italia-luxury-suites-apartments-arco`
- **città:** Arco
- **indirizzo:** Viale Magnolie, 29, 38062 Arco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-italia-luxury-suites-apartments-arco
- **sito:** http://www.villaitaliarco.it/
- **Google Maps:** https://maps.google.com/?cid=873543623602115775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-italia-luxury-suites-apartments-arco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
