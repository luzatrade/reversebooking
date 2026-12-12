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

## Batch 304 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Pimpina
- **id:** `42f7aeff-da7f-495e-8d21-8a5d9749a1da`
- **source:** onboarding
- **slug:** `hotel-villa-pimpina-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Genova, 106/108, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-pimpina-carloforte
- **sito:** https://www.villapimpina.it/
- **Google Maps:** https://maps.google.com/?cid=12575450600308917970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-pimpina-carloforte.it.html

### 2. Le Saline Suites
- **id:** `22e6c06d-a750-49ab-90b5-f1ec21877d76`
- **source:** onboarding
- **slug:** `le-saline-suites-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Berlinguer, 12, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-saline-suites-carloforte
- **sito:** https://carlofortesuites.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=9462190974824162176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-saline-suites-carloforte.it.html

### 3. Lu' Hotel Carloforte
- **id:** `4aa4eb36-0218-4d5c-8e2c-0985a44f0d5b`
- **source:** onboarding
- **slug:** `lu-hotel-carloforte-carloforte`
- **città:** Carloforte
- **indirizzo:** Corso Battellieri, 26, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lu-hotel-carloforte-carloforte
- **sito:** https://www.luhotel-riviera.it/
- **Google Maps:** https://maps.google.com/?cid=6518889826920402797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lu-hotel-carloforte-carloforte.it.html

### 4. Nichotel
- **id:** `fa26ff86-eccc-439e-9090-ce0dc8b3faf1`
- **source:** onboarding
- **slug:** `nichotel-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Garibaldi, 7, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nichotel-carloforte
- **sito:** http://www.nichotel.it/
- **Google Maps:** https://maps.google.com/?cid=12934500840372623784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nichotel-carloforte.it.html

### 5. Panoramic Studio Carloforte
- **id:** `6ad9d630-1d27-43b3-a2cc-589bf790964c`
- **source:** onboarding
- **slug:** `panoramic-studio-carloforte-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Enrico Berlinguer, 14, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panoramic-studio-carloforte-carloforte
- **sito:** https://carlofortesuites.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=13840727089245263019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panoramic-studio-carloforte-carloforte.it.html

### 6. Residenza Cuntin Carloforte
- **id:** `9074fd53-8207-4941-b32f-342d5a0634ee`
- **source:** onboarding
- **slug:** `residenza-cuntin-carloforte-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Cesare Battisti, 11, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-cuntin-carloforte-carloforte
- **sito:** http://www.residenzacuntin.it/
- **Google Maps:** https://maps.google.com/?cid=1370371379468464543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-cuntin-carloforte-carloforte.it.html

### 7. Trilli EcoBnb
- **id:** `cee37a88-2b91-4f5b-a579-d5c083ad689e`
- **source:** onboarding
- **slug:** `trilli-ecobnb-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Giuseppe Mazzini, 15, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trilli-ecobnb-carloforte
- **sito:** https://www.trilliecobnb.com/
- **Google Maps:** https://maps.google.com/?cid=11566501041693564657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trilli-ecobnb-carloforte.it.html

### 8. Il Casale dei Ciliegi Agriturismo
- **id:** `02c92fd3-e16c-49a7-8d6a-dd55e0493193`
- **source:** onboarding
- **slug:** `il-casale-dei-ciliegi-agriturismo-carlopoli`
- **città:** Carlopoli
- **indirizzo:** Via delle Ginestre, 171, 88040 Carlopoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-dei-ciliegi-agriturismo-carlopoli
- **sito:** https://www.casaledeiciliegi.com/
- **Google Maps:** https://maps.google.com/?cid=9683800411431632460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-dei-ciliegi-agriturismo-carlopoli.it.html

### 9. Albergo Ristorante SAN MARCO
- **id:** `317c4176-b2ae-4811-996f-5bb6c24bb6c1`
- **source:** onboarding
- **slug:** `albergo-ristorante-san-marco-carmagnola`
- **città:** Carmagnola
- **indirizzo:** Via S. Francesco di Sales, 18, 10022 Carmagnola TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-san-marco-carmagnola
- **sito:** https://www.sanmarcoalbergo.com/
- **Google Maps:** https://maps.google.com/?cid=8467742615975407326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-san-marco-carmagnola.it.html

### 10. Arpatè Bed & Breakfast
- **id:** `9df7ccae-e84b-41a7-ab8a-f775e4318881`
- **source:** onboarding
- **slug:** `arpate-bed-breakfast-carmagnola`
- **città:** Carmagnola
- **indirizzo:** Via Oselle, 25, 10022 Oselle TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arpate-bed-breakfast-carmagnola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17763569424417289180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arpate-bed-breakfast-carmagnola.it.html

### 11. B&B binot
- **id:** `5fa27ad9-c429-4160-9b94-bef7cc76546b`
- **source:** onboarding
- **slug:** `b-b-binot-caramagna-piemonte`
- **città:** Carmagnola
- **indirizzo:** Via Dominici E, 8, 10022 Carmagnola TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-binot-caramagna-piemonte
- **sito:** https://binotbinot.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=1486551492931197711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-binot-caramagna-piemonte.it.html

### 12. Hotel Il Bivio
- **id:** `b31133d1-80c6-4be8-90b5-7c011fae2633`
- **source:** onboarding
- **slug:** `hotel-il-bivio-carmagnola`
- **città:** Carmagnola
- **indirizzo:** Via Sommariva, 12, 10022 Carmagnola TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-bivio-carmagnola
- **sito:** https://myhotelexperience.eu/il-bivio-italy
- **Google Maps:** https://maps.google.com/?cid=8099264801369490091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-bivio-carmagnola.it.html

### 13. Hotel Ristorante Italia
- **id:** `eaf8703c-cf66-4c8e-a2b9-894d66fb84cd`
- **source:** onboarding
- **slug:** `hotel-ristorante-italia-caramagna-piemonte`
- **città:** Carmagnola
- **indirizzo:** Via Torino, 23, 10022 Carmagnola TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-italia-caramagna-piemonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4764032541286101068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-italia-caramagna-piemonte.it.html

### 14. Alma Salento B&B
- **id:** `fb5f4533-3889-4b1d-a485-a2170b6dc374`
- **source:** onboarding
- **slug:** `alma-salento-b-b-carmiano`
- **città:** Carmiano
- **indirizzo:** Via Saraceni, 55, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-salento-b-b-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12991342723869983391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-salento-b-b-carmiano.it.html

### 15. B b With Swimming Pool Tenuta Agrumi del Salento Triple Deluxe Citrus Attic
- **id:** `51ceb280-cea5-47d1-98a2-49bc1cbed803`
- **source:** onboarding
- **slug:** `b-b-with-swimming-pool-tenuta-agrumi-del-salento-carmiano`
- **città:** Carmiano
- **indirizzo:** SP224, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-with-swimming-pool-tenuta-agrumi-del-salento-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2435927512694577659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-with-swimming-pool-tenuta-agrumi-del-salento-carmiano.it.html

### 16. B&B a Casa Mia
- **id:** `c854cce2-ee15-4a57-a233-74e6c3d0d980`
- **source:** onboarding
- **slug:** `b-b-a-casa-mia-carmiano`
- **città:** Carmiano
- **indirizzo:** Via Damiano Chiesa 73, Via Damiano Chiesa, 73/a, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-mia-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13874111525614230078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-mia-carmiano.it.html

### 17. B&B Foresteria Attanasio
- **id:** `a7e473f5-5184-43dc-87d9-14c5c553e943`
- **source:** onboarding
- **slug:** `b-b-foresteria-attanasio-carmiano`
- **città:** Carmiano
- **indirizzo:** 73041 Carmiano LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-foresteria-attanasio-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=587342505423482552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-foresteria-attanasio-carmiano.it.html

### 18. B&B Italia
- **id:** `09dcb26e-5511-4731-b0cf-4c7c63a63f7c`
- **source:** onboarding
- **slug:** `b-b-italia-carmiano`
- **città:** Carmiano
- **indirizzo:** Strada 10, 21, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-italia-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4008586876409246227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-italia-carmiano.it.html

### 19. Calle dei Saraceni B&B
- **id:** `0b3edfc9-59c0-4fa9-a7d6-de24cf17fbd4`
- **source:** onboarding
- **slug:** `calle-dei-saraceni-b-b-carmiano`
- **città:** Carmiano
- **indirizzo:** Via T. Provenzano, 93, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calle-dei-saraceni-b-b-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7144557918785045155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calle-dei-saraceni-b-b-carmiano.it.html

### 20. Comfort Lime Double
- **id:** `dac16fad-c704-46c5-b740-869b687a40e4`
- **source:** onboarding
- **slug:** `comfort-lime-double-carmiano`
- **città:** Carmiano
- **indirizzo:** SP224, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/comfort-lime-double-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17678365731017200811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/comfort-lime-double-carmiano.it.html

### 21. Donna Michelina B&B
- **id:** `d5d4da2f-f27e-4915-8e51-606f52fd3b82`
- **source:** onboarding
- **slug:** `donna-michelina-b-b-carmiano`
- **città:** Carmiano
- **indirizzo:** Via Antonio Miglietta, 57, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-michelina-b-b-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1269254061925193163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-michelina-b-b-carmiano.it.html

### 22. Il Pozzo Casale
- **id:** `8af3d633-7769-4530-83fd-64fca49ba88d`
- **source:** onboarding
- **slug:** `il-pozzo-casale-carmiano`
- **città:** Carmiano
- **indirizzo:** Via Pozzo Casale, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pozzo-casale-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12466756883667164573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pozzo-casale-carmiano.it.html

### 23. La Gazza Ladra B&B
- **id:** `9dd34ed6-055e-46da-80d8-195c4211827d`
- **source:** onboarding
- **slug:** `la-gazza-ladra-b-b-carmiano`
- **città:** Carmiano
- **indirizzo:** SP12 Carmiano-Magliano, Contrada Mastrominico,16, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gazza-ladra-b-b-carmiano
- **sito:** https://staid-hotel.com/b-amp-b-la-gazza-ladra-italy
- **Google Maps:** https://maps.google.com/?cid=13978300128423348314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gazza-ladra-b-b-carmiano.it.html

### 24. Sud Est Guest House
- **id:** `b8784c47-fb27-48c6-8ecd-97f3fcb2f960`
- **source:** onboarding
- **slug:** `sud-est-guest-house-carmiano`
- **città:** Carmiano
- **indirizzo:** Via Novoli, 56, 73041 Carmiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sud-est-guest-house-carmiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3843395640169557531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sud-est-guest-house-carmiano.it.html

### 25. UvaMatta
- **id:** `d014a201-a41a-4b29-bc11-5bd017cf165d`
- **source:** onboarding
- **slug:** `uvamatta-bettola`
- **città:** Carmiano
- **indirizzo:** Via Domenico Lusardi, 54, 29020 Carmiano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/uvamatta-bettola
- **sito:** https://uvamatta.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=11114820224627324186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/uvamatta-bettola.it.html

### 26. Affittacamere Donati nada
- **id:** `ca75d60a-3995-4bfb-88d8-1d0b18fb6a65`
- **source:** onboarding
- **slug:** `affittacamere-donati-nada-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Sasso, 3, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-donati-nada-carmignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=982841305530966143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-donati-nada-carmignano.it.html

### 27. Agriturismo Frigionaia
- **id:** `99e74004-c89a-4fe2-965e-8e8f5c1cc4a8`
- **source:** onboarding
- **slug:** `agriturismo-frigionaia-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Augusto Novelli, 21, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-frigionaia-carmignano
- **sito:** https://www.frigionaia.it/
- **Google Maps:** https://maps.google.com/?cid=17176783619989545453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-frigionaia-carmignano.it.html

### 28. Agriturismo La Fattoria di Capezzana
- **id:** `84b8c9c0-dc1b-4401-baac-c8f375b238a0`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-di-capezzana-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Capezzana, 34, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-di-capezzana-carmignano
- **sito:** https://capezzana.it/agriturismo-carmignano/#camere-agriturismo
- **Google Maps:** https://maps.google.com/?cid=17054929266695520621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-di-capezzana-carmignano.it.html

### 29. Agriturismo Sotto la Rocca
- **id:** `50a504b6-d146-4837-8edd-088ebfb4b590`
- **source:** onboarding
- **slug:** `agriturismo-sotto-la-rocca-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Augusto Novelli, 10, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sotto-la-rocca-carmignano
- **sito:** https://www.damerini.it/
- **Google Maps:** https://maps.google.com/?cid=4922252582956680642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sotto-la-rocca-carmignano.it.html

### 30. Agriturismo Sottotono
- **id:** `72ed7890-ce3a-4660-8181-dd0585246068`
- **source:** onboarding
- **slug:** `agriturismo-sottotono-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Poggio dei Colli, 1, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sottotono-carmignano
- **sito:** https://www.agriturismosottotono.com/
- **Google Maps:** https://maps.google.com/?cid=10598933758084079769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sottotono-carmignano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
