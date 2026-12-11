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

## Batch 116 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Abbaidda Hotel
- **id:** `82e57507-8282-43ba-b820-21fbd5fa3c2c`
- **source:** onboarding
- **slug:** `abbaidda-hotel-badesi`
- **città:** Badesi
- **indirizzo:** Via A. Diaz, 07039 La Muddizza SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbaidda-hotel-badesi
- **sito:** https://www.abbaiddahotel.com/
- **Google Maps:** https://maps.google.com/?cid=7532593069577977086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbaidda-hotel-badesi.it.html

### 2. B&B casetta al mare
- **id:** `abd76740-bb7e-4f63-9140-1d0f5596bb01`
- **source:** onboarding
- **slug:** `b-b-casetta-al-mare-badesi`
- **città:** Badesi
- **indirizzo:** Lungomare Dettori, 23, 07038 Isola Rossa OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casetta-al-mare-badesi
- **sito:** https://www.bebcasettaalmare.com/
- **Google Maps:** https://maps.google.com/?cid=6762950714321915633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casetta-al-mare-badesi.it.html

### 3. B&B Le Peonie
- **id:** `505e5d7b-3157-471c-a461-4848a44068c7`
- **source:** onboarding
- **slug:** `b-b-le-peonie-badesi`
- **città:** Badesi
- **indirizzo:** V. Tito Speri, 14, 07030 La Tozza OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-peonie-badesi
- **sito:** https://www.hotel-sardegna24.it/bb-le-peonie/
- **Google Maps:** https://maps.google.com/?cid=10467580915100618090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-peonie-badesi.it.html

### 4. Borgo Bellavista Badesi - Affitto case vacanza
- **id:** `5c1cf10b-1a75-48fa-827b-149073cee790`
- **source:** onboarding
- **slug:** `borgo-bellavista-badesi-affitto-case-vacanza-badesi`
- **città:** Badesi
- **indirizzo:** Via Porrino, 10, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-bellavista-badesi-affitto-case-vacanza-badesi
- **sito:** http://www.borghidimare.com/
- **Google Maps:** https://maps.google.com/?cid=3151560247851748372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-bellavista-badesi-affitto-case-vacanza-badesi.it.html

### 5. Horizon Hotel Badesi
- **id:** `9379b6cf-a08e-4210-9032-28c507b030b0`
- **source:** onboarding
- **slug:** `horizon-hotel-badesi-badesi`
- **città:** Badesi
- **indirizzo:** Via Mare, 31, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/horizon-hotel-badesi-badesi
- **sito:** http://www.horizonbadesi.com/
- **Google Maps:** https://maps.google.com/?cid=384186287407031574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/horizon-hotel-badesi-badesi.it.html

### 6. Hotel Panorama
- **id:** `d2b5cf11-2e7e-4fdf-8fcc-3f424966bca3`
- **source:** onboarding
- **slug:** `hotel-panorama-badesi`
- **città:** Badesi
- **indirizzo:** Via Mare, 37, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-badesi
- **sito:** http://www.hotelpanoramabadesi.com/
- **Google Maps:** https://maps.google.com/?cid=3129417262175432030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-badesi.it.html

### 7. Hotel Ristorante Marina (Badesi)
- **id:** `fba99cc7-dca9-4236-9a2a-9bc67db6a700`
- **source:** onboarding
- **slug:** `hotel-ristorante-marina-badesi-badesi`
- **città:** Badesi
- **indirizzo:** Locc vaddi lungoni, SP90, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marina-badesi-badesi
- **sito:** http://www.hotelmarinasardegna.it/
- **Google Maps:** https://maps.google.com/?cid=18010008625150283424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marina-badesi-badesi.it.html

### 8. I Giardini di Badus - Reception
- **id:** `5b2df6a5-2693-49d3-a5b3-5aab01cf44b5`
- **source:** onboarding
- **slug:** `i-giardini-di-badus-reception-badesi`
- **città:** Badesi
- **indirizzo:** Via Brigata Sassari, 27, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-giardini-di-badus-reception-badesi
- **sito:** https://www.residencebadus.com/
- **Google Maps:** https://maps.google.com/?cid=3076806181357209059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-giardini-di-badus-reception-badesi.it.html

### 9. Is Serenas Badesi Resort
- **id:** `1bfd2876-fc5f-46dd-b4fc-d5885a5e61b9`
- **source:** onboarding
- **slug:** `is-serenas-badesi-resort-badesi`
- **città:** Badesi
- **indirizzo:** Località Maccia Boina, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/is-serenas-badesi-resort-badesi
- **sito:** https://www.bluserena.it/hotel-e-resort/is-serenas-badesi-resort/
- **Google Maps:** https://maps.google.com/?cid=9059112643273426383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/is-serenas-badesi-resort-badesi.it.html

### 10. le dune resort
- **id:** `91d12daa-5a71-4979-8c83-71ea42f3b804`
- **source:** onboarding
- **slug:** `le-dune-resort-badesi`
- **città:** Badesi
- **indirizzo:** 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-dune-resort-badesi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8155533185334688397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-dune-resort-badesi.it.html

### 11. Residence Borgo del Turchese
- **id:** `0259e677-a00e-42e6-acfd-7f6423b8ff9d`
- **source:** onboarding
- **slug:** `residence-borgo-del-turchese-badesi`
- **città:** Badesi
- **indirizzo:** Via Mare, 29, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borgo-del-turchese-badesi
- **sito:** https://www.costadelturchese.it/
- **Google Maps:** https://maps.google.com/?cid=10450709078679779577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borgo-del-turchese-badesi.it.html

### 12. Residence Costa del Turchese
- **id:** `dddb7378-557c-4846-8132-659c8a6cf5d2`
- **source:** onboarding
- **slug:** `residence-costa-del-turchese-badesi`
- **città:** Badesi
- **indirizzo:** Via Mare, 29, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-costa-del-turchese-badesi
- **sito:** http://www.costadelturchese.it/
- **Google Maps:** https://maps.google.com/?cid=11204909265566421447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-costa-del-turchese-badesi.it.html

### 13. Residence I Delfini
- **id:** `5b74bfe0-f874-4970-917e-9543293d63f6`
- **source:** onboarding
- **slug:** `residence-i-delfini-badesi`
- **città:** Badesi
- **indirizzo:** Via Giovanni Pascoli, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-i-delfini-badesi
- **sito:** https://residence-i-delfini.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=8672276000226095578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-i-delfini-badesi.it.html

### 14. Residence Le Onde
- **id:** `e5fa753c-2ec7-457d-83d1-76f3def9083f`
- **source:** onboarding
- **slug:** `residence-le-onde-badesi`
- **città:** Badesi
- **indirizzo:** Via Dettori, 20, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-onde-badesi
- **sito:** http://www.residenceleonde.it/
- **Google Maps:** https://maps.google.com/?cid=11277826584663946951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-onde-badesi.it.html

### 15. Residence Pierre & Vacances Badus
- **id:** `a8e816d7-f73c-4973-b520-1f954a566033`
- **source:** onboarding
- **slug:** `residence-pierre-vacances-badus-badesi`
- **città:** Badesi
- **indirizzo:** Via Brigata Sassari, 27, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-pierre-vacances-badus-badesi
- **sito:** https://www.pierreetvacances.com/fr-fr/fp_IID_location-residence-badus
- **Google Maps:** https://maps.google.com/?cid=803541164019702412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-pierre-vacances-badus-badesi.it.html

### 16. Residenza BeB Borgo Marino
- **id:** `a202646d-165c-4fd0-8eb0-7b000ca3c448`
- **source:** onboarding
- **slug:** `residenza-beb-borgo-marino-badesi`
- **città:** Badesi
- **indirizzo:** Via Dettori, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-beb-borgo-marino-badesi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17829906791497793929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-beb-borgo-marino-badesi.it.html

### 17. Resort & SPA Le Dune
- **id:** `013cb86d-46ae-4e16-928f-aab85664fd7c`
- **source:** onboarding
- **slug:** `resort-spa-le-dune-badesi`
- **città:** Badesi
- **indirizzo:** Loc, 07030 Li Junchi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-spa-le-dune-badesi
- **sito:** https://www.resortledune.com/
- **Google Maps:** https://maps.google.com/?cid=2933044633382682694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-spa-le-dune-badesi.it.html

### 18. Villa Agnese
- **id:** `21304b60-5709-4479-92fa-f0d95e3a9c97`
- **source:** onboarding
- **slug:** `villa-agnese-badesi`
- **città:** Badesi
- **indirizzo:** Via Riu Balbaru, 24, 07030 Badesi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-agnese-badesi
- **sito:** http://grussu.com/
- **Google Maps:** https://maps.google.com/?cid=11583675003975034288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-agnese-badesi.it.html

### 19. B&B Villa Riva
- **id:** `54070cdf-a713-4d3c-bb2d-3526a5959581`
- **source:** onboarding
- **slug:** `b-b-villa-riva-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Via Riva, 17A, 37030 Badia Calavena VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-riva-badia-calavena
- **sito:** https://www.bnbvillariva.it/
- **Google Maps:** https://maps.google.com/?cid=6591833743261655494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-riva-badia-calavena.it.html

### 20. Ca' del Diaolo Ristorante, Camere, Bar
- **id:** `74ef7373-8f41-4b91-95dc-89d799c20a1e`
- **source:** onboarding
- **slug:** `ca-del-diaolo-ristorante-camere-bar-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Via Ca' del diavolo, 4b, 37030 Badia Calavena VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-diaolo-ristorante-camere-bar-badia-calavena
- **sito:** https://sites.google.com/view/cadeldiaolo/home
- **Google Maps:** https://maps.google.com/?cid=14659947668738873114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-diaolo-ristorante-camere-bar-badia-calavena.it.html

### 21. Corte Baccoi B&B
- **id:** `8cd5acc3-e884-4751-a467-7a72a5d2c7c3`
- **source:** onboarding
- **slug:** `corte-baccoi-b-b-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Via Baccoi, 30, 37028 San Rocco VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-baccoi-b-b-badia-calavena
- **sito:** http://www.cortebaccoi.it/
- **Google Maps:** https://maps.google.com/?cid=15507704585963501787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-baccoi-b-b-badia-calavena.it.html

### 22. Corte Grisi
- **id:** `c21baef5-d2e8-41b0-8fbd-8cbc0d51f8df`
- **source:** onboarding
- **slug:** `corte-grisi-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Piazza Mercato, 20, 37030 Badia Calavena VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-grisi-badia-calavena
- **sito:** http://cortegrisi.it/
- **Google Maps:** https://maps.google.com/?cid=17194751847710782319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-grisi-badia-calavena.it.html

### 23. Corte Marani - Country & Adventure Retreat
- **id:** `4802ce70-1f7e-4c89-b825-1a7c0aeff50a`
- **source:** onboarding
- **slug:** `corte-marani-country-adventure-retreat-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** via Lupatini, 1, 37030 Badia Calavena VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-marani-country-adventure-retreat-badia-calavena
- **sito:** http://www.cortemarani.it/
- **Google Maps:** https://maps.google.com/?cid=2734508076189839641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-marani-country-adventure-retreat-badia-calavena.it.html

### 24. Hotel Cristina
- **id:** `858e4995-9e1f-4048-8587-d7931c1f70f6`
- **source:** onboarding
- **slug:** `hotel-cristina-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Via Piazza, 45, 37028 San Rocco di Piegara, Roverè Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristina-badia-calavena
- **sito:** http://www.cristinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13742608146762448557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristina-badia-calavena.it.html

### 25. Hotel Scandola Ristorante Pizzeria
- **id:** `50678f25-c22d-435e-8300-52d97a8cb70e`
- **source:** onboarding
- **slug:** `hotel-scandola-ristorante-pizzeria-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Piazza V Corti, 37 Località, 37021 Corbiolo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scandola-ristorante-pizzeria-badia-calavena
- **sito:** https://hotel-scandola.eatbu.com/
- **Google Maps:** https://maps.google.com/?cid=7685248977837399787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scandola-ristorante-pizzeria-badia-calavena.it.html

### 26. Ostello La Sosta
- **id:** `8f9af4b7-9b87-419f-aa55-35c4a082527b`
- **source:** onboarding
- **slug:** `ostello-la-sosta-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Piazza Sant'Andrea, 8, 37030 Sant'Andrea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-la-sosta-badia-calavena
- **sito:** http://www.ostellolasosta.it/
- **Google Maps:** https://maps.google.com/?cid=11243859568565962331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-la-sosta-badia-calavena.it.html

### 27. Palazzo Fritz
- **id:** `adafd7ff-aa65-4179-b5ef-2f6b7aee63f2`
- **source:** onboarding
- **slug:** `palazzo-fritz-badia-calavena`
- **città:** Badia Calavena
- **indirizzo:** Via Roma, 3, 37030 Badia Calavena VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-fritz-badia-calavena
- **sito:** https://palazzofritz.it/
- **Google Maps:** https://maps.google.com/?cid=9809787541666722269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-fritz-badia-calavena.it.html

### 28. Ai Due Taxodi di Azienda Agricola Pratolina Sas
- **id:** `4fa6c30f-eaf3-4646-b55f-80549bc7eabc`
- **source:** onboarding
- **slug:** `ai-due-taxodi-di-azienda-agricola-pratolina-sas-badia-pavese`
- **città:** Badia Pavese
- **indirizzo:** Cascina Pezzanchera, 27010 Badia Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-due-taxodi-di-azienda-agricola-pratolina-sas-badia-pavese
- **sito:** http://www.agriturismoaiduetaxodi.it/
- **Google Maps:** https://maps.google.com/?cid=9932834106638785905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-due-taxodi-di-azienda-agricola-pratolina-sas-badia-pavese.it.html

### 29. B&B Dragonfly
- **id:** `656d84e8-9277-40cf-bfb4-dd88b9f444be`
- **source:** onboarding
- **slug:** `b-b-dragonfly-badia-pavese`
- **città:** Badia Pavese
- **indirizzo:** Viale Certosa, 13, 27013 Certosa di Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dragonfly-badia-pavese
- **sito:** https://dragonflycertosa.wixsite.com/dragonfly
- **Google Maps:** https://maps.google.com/?cid=1314592648944066227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dragonfly-badia-pavese.it.html

### 30. Hotel Badia Hill
- **id:** `5657eee6-49cb-44dd-8ba9-d65b25a062ef`
- **source:** onboarding
- **slug:** `hotel-badia-hill-badia-pavese`
- **città:** Badia Pavese
- **indirizzo:** Str. Damez, 2A, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-badia-hill-badia-pavese
- **sito:** http://www.badiahill.com/
- **Google Maps:** https://maps.google.com/?cid=15149299559189139459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-badia-hill-badia-pavese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
