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

## Batch 360 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ostello Gardenia
- **id:** `c88f9203-3912-4a7c-96a0-714ca502893a`
- **source:** onboarding
- **slug:** `ostello-gardenia-colere`
- **città:** Colere
- **indirizzo:** Via Valle, 69, 24020 Colere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-gardenia-colere
- **sito:** http://www.vacanzescalve.it/
- **Google Maps:** https://maps.google.com/?cid=9156542775021583615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-gardenia-colere.it.html

### 2. Hotel Lago di Como
- **id:** `2ceda3a5-3b4e-49e6-81cd-18372e26680e`
- **source:** onboarding
- **slug:** `hotel-lago-di-como-andalo-valtellino`
- **città:** Colico
- **indirizzo:** Via Legnone, 4, 23823 Colico LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lago-di-como-andalo-valtellino
- **sito:** https://reservations.verticalbooking.com/premium/index.html?id_albergo=26397&dc=2122&id_stile=20076&lingua_int=ita
- **Google Maps:** https://maps.google.com/?cid=8954968314764930646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lago-di-como-andalo-valtellino.it.html

### 3. Hotel Risi
- **id:** `9bbbd356-2b26-4c6c-822c-5f2774e007c0`
- **source:** onboarding
- **slug:** `hotel-risi-andalo-valtellino`
- **città:** Colico
- **indirizzo:** Via Lungolario Polti, 1, 23823 Colico LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-risi-andalo-valtellino
- **sito:** https://hotelrisi.com/
- **Google Maps:** https://maps.google.com/?cid=18395711488378582473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-risi-andalo-valtellino.it.html

### 4. Hotel Roma Colico
- **id:** `9b753c50-eb91-4698-b566-1d6039791530`
- **source:** onboarding
- **slug:** `hotel-roma-colico-andalo-valtellino`
- **città:** Colico
- **indirizzo:** Via Laghetto, 8, 23823 Colico LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-colico-andalo-valtellino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5980712850481183151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-colico-andalo-valtellino.it.html

### 5. B&B La Mela Selvatica
- **id:** `16f543f5-20e4-4e5b-a9a3-53a27b241072`
- **source:** onboarding
- **slug:** `b-b-la-mela-selvatica-camerata-nuova`
- **città:** Collalto Sabino
- **indirizzo:** Via Aringo, 28, 02022 Collalto Sabino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mela-selvatica-camerata-nuova
- **sito:** https://www.facebook.com/LaMelaSelvatica/
- **Google Maps:** https://maps.google.com/?cid=783820463341881797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mela-selvatica-camerata-nuova.it.html

### 6. Alla Contrada degli Asinelli
- **id:** `82b0846b-49a5-46a9-b1bb-1710fd07c0c5`
- **source:** onboarding
- **slug:** `alla-contrada-degli-asinelli-colle-d-anchise`
- **città:** Colle d'Anchise
- **indirizzo:** Contrada Costa Casale 16, 86020 Colle d'Anchise CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-contrada-degli-asinelli-colle-d-anchise
- **sito:** https://www.facebook.com/allacontradadegliasinelli
- **Google Maps:** https://maps.google.com/?cid=4717809413207120716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-contrada-degli-asinelli-colle-d-anchise.it.html

### 7. La Piana dei Mulini
- **id:** `0d354975-e4f9-4f5b-a83f-409c8161c042`
- **source:** onboarding
- **slug:** `la-piana-dei-mulini-colle-d-anchise`
- **città:** Colle d'Anchise
- **indirizzo:** Strada Statale 647 Fondo Valle del Biferno, km 7, 86020 Colle d'Anchise CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piana-dei-mulini-colle-d-anchise
- **sito:** http://www.lapianadeimulini.it/
- **Google Maps:** https://maps.google.com/?cid=16929345864405177078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piana-dei-mulini-colle-d-anchise.it.html

### 8. B&B San Martino Colle Umberto
- **id:** `1dcca11f-2943-439a-b52a-ddfeeabe2dca`
- **source:** onboarding
- **slug:** `b-b-san-martino-colle-umberto-colle-umberto`
- **città:** Colle Umberto
- **indirizzo:** Via rossini, 1, 31014 Colle Umberto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-martino-colle-umberto-colle-umberto
- **sito:** https://sanmartinocolleumberto.it/
- **Google Maps:** https://maps.google.com/?cid=15837811599168236449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-martino-colle-umberto-colle-umberto.it.html

### 9. RISTORANTE e Hotel "Al Giardinetto"
- **id:** `d756bb50-8d62-436d-a7ae-c60eaee4425e`
- **source:** onboarding
- **slug:** `ristorante-e-hotel-al-giardinetto-colle-umberto`
- **città:** Colle Umberto
- **indirizzo:** Viale Roma, 5, 31014 Colle Umberto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-hotel-al-giardinetto-colle-umberto
- **sito:** http://www.hotelalgiardinetto.com/
- **Google Maps:** https://maps.google.com/?cid=1516402939209322814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-hotel-al-giardinetto-colle-umberto.it.html

### 10. Locanda del Pesco
- **id:** `a3ce9098-5789-4aaf-9425-bce57cbd7fe2`
- **source:** onboarding
- **slug:** `locanda-del-pesco-collebeato`
- **città:** Collebeato
- **indirizzo:** Via Trento, 33, 25060 Collebeato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-pesco-collebeato
- **sito:** http://www.locandadelpesco.it/
- **Google Maps:** https://maps.google.com/?cid=2073618142833540207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-pesco-collebeato.it.html

### 11. Alexander’s Home | B&B
- **id:** `03823368-6668-448a-a99e-558cae62c0ea`
- **source:** onboarding
- **slug:** `alexander-s-home-b-b-collecorvino`
- **città:** Collecorvino
- **indirizzo:** via Milano, 32, 65010 Collecorvino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alexander-s-home-b-b-collecorvino
- **sito:** http://www.alexandershome.it/
- **Google Maps:** https://maps.google.com/?cid=9436749251513727394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alexander-s-home-b-b-collecorvino.it.html

### 12. ReGenzio Affittacamere
- **id:** `3670e85f-c0a9-4372-bdbf-b8930c224674`
- **source:** onboarding
- **slug:** `regenzio-affittacamere-colledara`
- **città:** Colledara
- **indirizzo:** Villa Pizzicato, 31, 64042 Colledara TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regenzio-affittacamere-colledara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7750034019354949972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regenzio-affittacamere-colledara.it.html

### 13. Affittacamere Le Ginestre Colleferro
- **id:** `5ecf71f7-666f-4dd8-86ab-1bccefb2895a`
- **source:** onboarding
- **slug:** `affittacamere-le-ginestre-colleferro-colleferro`
- **città:** Colleferro
- **indirizzo:** Via Casilina, km 48, 00034 Colleferro RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-ginestre-colleferro-colleferro
- **sito:** https://bb-le-ginestre.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=6550230422895193074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-ginestre-colleferro-colleferro.it.html

### 14. B&B Del Corso - Colleferro
- **id:** `d0983536-f543-4d78-8f2e-9c4b0e7c983e`
- **source:** onboarding
- **slug:** `b-b-del-corso-colleferro-colleferro`
- **città:** Colleferro
- **indirizzo:** Via Enrico Ferri, 8/10, 00034 Colleferro RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-corso-colleferro-colleferro
- **sito:** http://bnb-delcorso-colleferro.com.es/
- **Google Maps:** https://maps.google.com/?cid=683038867893472812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-corso-colleferro-colleferro.it.html

### 15. B&B Joy Country House
- **id:** `784e666d-1f6f-4890-97b5-7a96170608f8`
- **source:** onboarding
- **slug:** `b-b-joy-country-house-colleferro`
- **città:** Colleferro
- **indirizzo:** Via Palianese km 2 c.da Fontana degli Angeli, SP21, snc, 00034 Colleferro RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-joy-country-house-colleferro
- **sito:** https://thehoteldetail.eu/b-amp-b-joy-country-house-italy
- **Google Maps:** https://maps.google.com/?cid=14742139577202364764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-joy-country-house-colleferro.it.html

### 16. Hotel Colosseo Colleferro roma
- **id:** `514a8ae5-fd26-47a7-aea0-e00027490d7c`
- **source:** onboarding
- **slug:** `hotel-colosseo-colleferro-roma-colleferro`
- **città:** Colleferro
- **indirizzo:** Via Artigianato, 69, 00034 Colleferro RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colosseo-colleferro-roma-colleferro
- **sito:** http://hotelcolossecolleferro.it/
- **Google Maps:** https://maps.google.com/?cid=8720117536164923887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colosseo-colleferro-roma-colleferro.it.html

### 17. B&B Nonna Assunta
- **id:** `04227e15-3718-45c9-88c7-c9150df06193`
- **source:** onboarding
- **slug:** `b-b-nonna-assunta-collegiove`
- **città:** Collegiove
- **indirizzo:** Via Turanense, Loc. Casali Cervia, 02020 Collegiove RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-assunta-collegiove
- **sito:** http://www.bebnonnaassunta.org/
- **Google Maps:** https://maps.google.com/?cid=1457986165411651592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-assunta-collegiove.it.html

### 18. Agriturismo La Sforzata - Da Dormire
- **id:** `818d7791-613b-4011-89f4-2c3b9d5e4e05`
- **source:** onboarding
- **slug:** `agriturismo-la-sforzata-da-dormire-collegno`
- **città:** Collegno
- **indirizzo:** Via Torino Pianezza, 69, 10093 Collegno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-sforzata-da-dormire-collegno
- **sito:** https://www.lasforzata.com/
- **Google Maps:** https://maps.google.com/?cid=2187614754610310033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-sforzata-da-dormire-collegno.it.html

### 19. B&B Casa V-Ale
- **id:** `29cb853d-da78-41be-833e-b9f04db73d5d`
- **source:** onboarding
- **slug:** `b-b-casa-v-ale-collegno`
- **città:** Collegno
- **indirizzo:** Piazza IV Novembre, 7, 10093 Collegno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-v-ale-collegno
- **sito:** https://www.casavalebb.it/
- **Google Maps:** https://maps.google.com/?cid=730184152582447140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-v-ale-collegno.it.html

### 20. Blu Hotel, Sure Hotel Collection by Best Western
- **id:** `94e269be-a3d1-4f7a-a5b8-767059fa39e9`
- **source:** onboarding
- **slug:** `blu-hotel-sure-hotel-collection-by-best-western-collegno`
- **città:** Collegno
- **indirizzo:** Via Torino, 154, 10093 Collegno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-hotel-sure-hotel-collection-by-best-western-collegno
- **sito:** https://www.bluhoteltorino.it/ita/hotel-collegno.php?utm_source=Google%20My%20Business&utm_medium=google&utm_campaign=Tracciamento%20GoogleMB
- **Google Maps:** https://maps.google.com/?cid=4126656039162399302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-hotel-sure-hotel-collection-by-best-western-collegno.it.html

### 21. Diamante Motel Hotel Torino Collegno
- **id:** `2eb6e1a3-2014-4da2-8528-589988a74846`
- **source:** onboarding
- **slug:** `diamante-motel-hotel-torino-collegno-collegno`
- **città:** Collegno
- **indirizzo:** Via Nazioni Unite, 11, 10093 Collegno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/diamante-motel-hotel-torino-collegno-collegno
- **sito:** http://www.diamantemhotel.it/
- **Google Maps:** https://maps.google.com/?cid=205293610943680913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/diamante-motel-hotel-torino-collegno-collegno.it.html

### 22. Collis Petri Relais
- **id:** `79a9ffc0-56b2-42a1-8911-55644b4146db`
- **source:** onboarding
- **slug:** `collis-petri-relais-collepietro`
- **città:** Collepietro
- **indirizzo:** Via Dietro le Mura, 3, 67020 Collepietro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/collis-petri-relais-collepietro
- **sito:** https://www.collispetrirelais.com/
- **Google Maps:** https://maps.google.com/?cid=11449176720647520595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/collis-petri-relais-collepietro.it.html

### 23. Villa Soleil | Hotel Ivrea
- **id:** `86bf1021-a8db-47d8-b83d-1c288a530d81`
- **source:** onboarding
- **slug:** `villa-soleil-hotel-ivrea-colleretto-giacosa`
- **città:** Colleretto Giacosa
- **indirizzo:** Via della Cartiera, 13, 10010 Colleretto Giacosa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-soleil-hotel-ivrea-colleretto-giacosa
- **sito:** https://www.villasoleil.it/
- **Google Maps:** https://maps.google.com/?cid=3239891802357819959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-soleil-hotel-ivrea-colleretto-giacosa.it.html

### 24. Agriturismo Case Tabarani
- **id:** `84b69a0f-0f8c-4c2b-884e-a6fd352be3fe`
- **source:** onboarding
- **slug:** `agriturismo-case-tabarani-collesano`
- **città:** Collesano
- **indirizzo:** C/da Tabarani, 90016 Collesano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-case-tabarani-collesano
- **sito:** http://www.tabarani.it/
- **Google Maps:** https://maps.google.com/?cid=9119108784130676504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-case-tabarani-collesano.it.html

### 25. Agriturismo Dispenza
- **id:** `d6bdc580-1f1f-4ef1-b140-a352d855b67c`
- **source:** onboarding
- **slug:** `agriturismo-dispenza-collesano`
- **città:** Collesano
- **indirizzo:** SP9, 90016 Collesano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dispenza-collesano
- **sito:** https://www.agriturismodispenza.com/
- **Google Maps:** https://maps.google.com/?cid=2754670497214468257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dispenza-collesano.it.html

### 26. Agriturismo Ilardo
- **id:** `ded5b4be-419c-42f4-99a0-647857db9c98`
- **source:** onboarding
- **slug:** `agriturismo-ilardo-collesano`
- **città:** Collesano
- **indirizzo:** c/da favara, 90016 Collesano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ilardo-collesano
- **sito:** http://agriturismoilardo.com.es/
- **Google Maps:** https://maps.google.com/?cid=18071912275260680805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ilardo-collesano.it.html

### 27. Agriturismo Volpignano
- **id:** `20b56e5e-14df-4f93-af72-a339a3392101`
- **source:** onboarding
- **slug:** `agriturismo-volpignano-collesano`
- **città:** Collesano
- **indirizzo:** Contrada Volpignano, 90016 Collesano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-volpignano-collesano
- **sito:** https://www.agriturismovolpignano.com/
- **Google Maps:** https://maps.google.com/?cid=9880142621450242465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-volpignano-collesano.it.html

### 28. Casena Mongerrati
- **id:** `f8e12350-0262-4f8b-9e05-073b81dcc2a2`
- **source:** onboarding
- **slug:** `casena-mongerrati-collesano`
- **città:** Collesano
- **indirizzo:** 90016 Mongerrati PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casena-mongerrati-collesano
- **sito:** https://www.casenamongerrati.it/
- **Google Maps:** https://maps.google.com/?cid=1108210908882349230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casena-mongerrati-collesano.it.html

### 29. Mandra Chiusilla
- **id:** `c018ba11-ee58-4403-937d-1f2d531f85c0`
- **source:** onboarding
- **slug:** `mandra-chiusilla-collesano`
- **città:** Collesano
- **indirizzo:** Contrada Chiusilla, 90016 Collesano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mandra-chiusilla-collesano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12458204026854525535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mandra-chiusilla-collesano.it.html

### 30. Hotel Ristorante Pizzeria PEDA - Colletorto
- **id:** `a3c5243c-3d2a-4027-a44d-1611168c9538`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-peda-colletorto-colletorto`
- **città:** Colletorto
- **indirizzo:** Via Carlo Alberto Dalla Chiesa, 11/17, 86044 Colletorto CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-peda-colletorto-colletorto
- **sito:** https://hotel-ristorante-pizzeria-peda-colletorto.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=390106980795560388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-peda-colletorto-colletorto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
