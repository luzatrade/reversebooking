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

## Batch 579 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Piazza Italia 32
- **id:** `f2956c3c-e4e0-47fd-9e03-db321509b995`
- **source:** onboarding
- **slug:** `b-b-piazza-italia-32-sassari`
- **città:** Sassari
- **indirizzo:** Piazza d'Italia, 32, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-italia-32-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1012319595884561670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-italia-32-sassari.it.html

### 2. B&B Viale Italia Boutique Rooms
- **id:** `9001b2ed-b72b-4503-9dcb-28a2d1d49d8e`
- **source:** onboarding
- **slug:** `b-b-viale-italia-boutique-rooms-sassari`
- **città:** Sassari
- **indirizzo:** Viale Italia, 50b, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-viale-italia-boutique-rooms-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5151839701927037371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-viale-italia-boutique-rooms-sassari.it.html

### 3. Bed and Breakfast la casa di Atena
- **id:** `483c4dcb-2d62-4fd6-a42d-42f51ad9dd0d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-di-atena-sassari`
- **città:** Sassari
- **indirizzo:** Via Paolo Bentivoglio, 2, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-di-atena-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2916833055228693446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-di-atena-sassari.it.html

### 4. Bed and Breakfast Sogno Allegro a Sassari
- **id:** `1e6012c6-54f9-4e6e-8096-f26af08ea8df`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sogno-allegro-a-sassari-sassari`
- **città:** Sassari
- **indirizzo:** Via Gorizia, 3, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sogno-allegro-a-sassari-sassari
- **sito:** http://www.sognoallegro.it/
- **Google Maps:** https://maps.google.com/?cid=8829073433709478359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sogno-allegro-a-sassari-sassari.it.html

### 5. Bed And Breakfast Torre Tonda
- **id:** `537b6780-d313-4b2e-91bd-a5752a5639fc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-torre-tonda-sassari`
- **città:** Sassari
- **indirizzo:** Via Arborea, 6/A, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-torre-tonda-sassari
- **sito:** http://wwe.bedandbreakfastsassari.com/
- **Google Maps:** https://maps.google.com/?cid=17729168013137284596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-torre-tonda-sassari.it.html

### 6. Bed&Breakfast Sassari-in
- **id:** `1fcd99ee-714f-4c0d-9a20-f52b88f3aa89`
- **source:** onboarding
- **slug:** `bed-breakfast-sassari-in-sassari`
- **città:** Sassari
- **indirizzo:** Via Insinuazione, 20, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sassari-in-sassari
- **sito:** http://www.sassari-in.it/
- **Google Maps:** https://maps.google.com/?cid=335520688958347234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sassari-in-sassari.it.html

### 7. Casa Ariston
- **id:** `06d8c019-2b05-48bf-99ab-6ebaadcc231d`
- **source:** onboarding
- **slug:** `casa-ariston-sassari`
- **città:** Sassari
- **indirizzo:** Viale Trento, 5, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ariston-sassari
- **sito:** https://casaariston.com/it_it/
- **Google Maps:** https://maps.google.com/?cid=16006902410155187003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ariston-sassari.it.html

### 8. Domo La villa del lupo
- **id:** `f18136f4-a6d9-44cb-b709-472b3ad54ac9`
- **source:** onboarding
- **slug:** `domo-la-villa-del-lupo-sassari`
- **città:** Sassari
- **indirizzo:** Via Pattada, 21, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-la-villa-del-lupo-sassari
- **sito:** https://john-recommends.eu/villa-del-lupo-italy
- **Google Maps:** https://maps.google.com/?cid=11253080166999208981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-la-villa-del-lupo-sassari.it.html

### 9. Domu Montegrappa 54
- **id:** `71f34bbb-1f21-4d7d-ad69-49e7840d3cfc`
- **source:** onboarding
- **slug:** `domu-montegrappa-54-sassari`
- **città:** Sassari
- **indirizzo:** Via Monte Grappa, 54, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domu-montegrappa-54-sassari
- **sito:** https://smarthotelstay.com/domu-montegrappa-54-sassari/
- **Google Maps:** https://maps.google.com/?cid=12478254220304431808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domu-montegrappa-54-sassari.it.html

### 10. Hotel Carlo Felice
- **id:** `8cf5ebd5-330e-4980-8356-50c268f14eb1`
- **source:** onboarding
- **slug:** `hotel-carlo-felice-sassari`
- **città:** Sassari
- **indirizzo:** Via Carlo Felice, 43, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carlo-felice-sassari
- **sito:** http://www.hotelcarlofelice.com/
- **Google Maps:** https://maps.google.com/?cid=9338734162316145193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carlo-felice-sassari.it.html

### 11. Hotel Grazia Deledda S. R. L.
- **id:** `8ac38d23-9b73-4154-99cc-5aca701aac1f`
- **source:** onboarding
- **slug:** `hotel-grazia-deledda-s-r-l-sassari`
- **città:** Sassari
- **indirizzo:** Viale Dante Alighieri, 47, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grazia-deledda-s-r-l-sassari
- **sito:** http://www.hotelgraziadeledda.it/
- **Google Maps:** https://maps.google.com/?cid=4795569529204558683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grazia-deledda-s-r-l-sassari.it.html

### 12. Hotel La Caletta
- **id:** `a2c802b2-d867-4058-856e-ce5212547f1a`
- **source:** onboarding
- **slug:** `hotel-la-caletta-sassari`
- **città:** Sassari
- **indirizzo:** Via Palmiro Togliatti, 6/G, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-caletta-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10195191076990309411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-caletta-sassari.it.html

### 13. Hotel Leonardo Da Vinci
- **id:** `3a81c2bd-b69b-419c-b1aa-cd2c599ff307`
- **source:** onboarding
- **slug:** `hotel-leonardo-da-vinci-sassari`
- **città:** Sassari
- **indirizzo:** Via Roma, 79, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leonardo-da-vinci-sassari
- **sito:** https://www.leonardodavinci-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=2380141114012656185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leonardo-da-vinci-sassari.it.html

### 14. Hotel Marini
- **id:** `0d6e789c-8063-407c-8559-9502b2d70b67`
- **source:** onboarding
- **slug:** `hotel-marini-sassari`
- **città:** Sassari
- **indirizzo:** Via Pietro Nenni, 2, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marini-sassari
- **sito:** http://www.hotelmarini.com/
- **Google Maps:** https://maps.google.com/?cid=16187846727964706911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marini-sassari.it.html

### 15. I Migliori Anni
- **id:** `82b40f06-637a-42b7-b4f6-16bea004b3dd`
- **source:** onboarding
- **slug:** `i-migliori-anni-sassari`
- **città:** Sassari
- **indirizzo:** Viale Italia, 41, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-migliori-anni-sassari
- **sito:** https://plantostay.it/viale-italia-41-i-migliori-anni-sassari-italy
- **Google Maps:** https://maps.google.com/?cid=3186708943229796462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-migliori-anni-sassari.it.html

### 16. Locanda Carra Manna
- **id:** `b444a1f2-f834-493b-b45b-9981bb5107aa`
- **source:** onboarding
- **slug:** `locanda-carra-manna-sassari`
- **città:** Sassari
- **indirizzo:** Via Cetti, 10, Vicolo Palazzo Civico, 16, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-carra-manna-sassari
- **sito:** http://www.locandacarramanna.com/
- **Google Maps:** https://maps.google.com/?cid=8899135636868090458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-carra-manna-sassari.it.html

### 17. Morfeo Bed and Breakfast
- **id:** `20a107f3-e39b-41fc-bc10-7739475807f9`
- **source:** onboarding
- **slug:** `morfeo-bed-and-breakfast-sassari`
- **città:** Sassari
- **indirizzo:** Viale Pasquale Stanislao Mancini, 17, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morfeo-bed-and-breakfast-sassari
- **sito:** https://www.morfeobedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=4100210410540684467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morfeo-bed-and-breakfast-sassari.it.html

### 18. Parco delle Valli
- **id:** `e03979f0-142b-4950-b7d4-d4e22149486c`
- **source:** onboarding
- **slug:** `parco-delle-valli-sassari`
- **città:** Sassari
- **indirizzo:** Via Valle Gardona, 16, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-delle-valli-sassari
- **sito:** http://parco-delle-valli.com.es/
- **Google Maps:** https://maps.google.com/?cid=8125677976084810831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-delle-valli-sassari.it.html

### 19. Pegasus Hotel
- **id:** `0beb8f4b-7afa-4406-8bfb-86d12da3a0a5`
- **source:** onboarding
- **slug:** `pegasus-hotel-sassari`
- **città:** Sassari
- **indirizzo:** Via Predda Niedda, 37/L, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pegasus-hotel-sassari
- **sito:** https://www.pegasushotel.it/
- **Google Maps:** https://maps.google.com/?cid=6056861752633541460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pegasus-hotel-sassari.it.html

### 20. Piazza Azuni 18 Guest House a Sassari
- **id:** `db56267c-5276-49c4-813d-c3b9821609e1`
- **source:** onboarding
- **slug:** `piazza-azuni-18-guest-house-a-sassari-sassari`
- **città:** Sassari
- **indirizzo:** Piazza Domenico Alberto Azuni, 18, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piazza-azuni-18-guest-house-a-sassari-sassari
- **sito:** http://piazzaazuni18.octosite.net/
- **Google Maps:** https://maps.google.com/?cid=4570401245304789856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piazza-azuni-18-guest-house-a-sassari-sassari.it.html

### 21. S'ARD Guest House Sassari
- **id:** `f7a38a2f-2ce2-4194-9cbf-16a75d8488ad`
- **source:** onboarding
- **slug:** `s-ard-guest-house-sassari-sassari`
- **città:** Sassari
- **indirizzo:** P.zza Mons, P.za Monsignor Arcangelo Mazzotti, 11, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-ard-guest-house-sassari-sassari
- **sito:** http://www.sardsassari.it/
- **Google Maps:** https://maps.google.com/?cid=15512854154056000159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-ard-guest-house-sassari-sassari.it.html

### 22. Santa Elisabetta1 appartamento
- **id:** `18d1d9e3-3272-4eea-bd31-f68bea34d4aa`
- **source:** onboarding
- **slug:** `santa-elisabetta1-appartamento-sassari`
- **città:** Sassari
- **indirizzo:** Via Sant'Elisabetta, 1, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-elisabetta1-appartamento-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1834555613145575940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-elisabetta1-appartamento-sassari.it.html

### 23. Umberto 28 Guest House
- **id:** `b6a158bb-0475-4855-82b2-b6ad75047478`
- **source:** onboarding
- **slug:** `umberto-28-guest-house-sassari`
- **città:** Sassari
- **indirizzo:** Viale Umberto I, 28, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/umberto-28-guest-house-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13016767990941843086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/umberto-28-guest-house-sassari.it.html

### 24. Hotel Pian del Sole
- **id:** `78f966e8-e207-4735-b187-d2642d3ec1bd`
- **source:** onboarding
- **slug:** `hotel-pian-del-sole-cartosio`
- **città:** Sassello
- **indirizzo:** Localita' Pianferioso, 23, 17046 Sassello SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pian-del-sole-cartosio
- **sito:** https://www.hotelpiandelsolesassello.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=1290047112313443503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pian-del-sole-cartosio.it.html

### 25. B&B Bosco Ralle
- **id:** `65a3355d-3f87-402a-917b-fe8932480e27`
- **source:** onboarding
- **slug:** `b-b-bosco-ralle-brienza`
- **città:** Satriano
- **indirizzo:** SC Ciciriello, 1, 85050 Satriano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bosco-ralle-brienza
- **sito:** http://www.boscoralle.it/
- **Google Maps:** https://maps.google.com/?cid=6927979670994672036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bosco-ralle-brienza.it.html

### 26. B&B Rifugio della luna
- **id:** `c283ef69-f201-429e-b1c4-e073bd52a23f`
- **source:** onboarding
- **slug:** `b-b-rifugio-della-luna-baragiano`
- **città:** Satriano
- **indirizzo:** Contrada Santa Lucia, 15, 85050 Satriano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rifugio-della-luna-baragiano
- **sito:** https://www.rifugiodellaluna.it/
- **Google Maps:** https://maps.google.com/?cid=15369273739318140379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rifugio-della-luna-baragiano.it.html

### 27. Hotel Rivabella - Davoli Marina
- **id:** `891b524c-f488-4c90-886e-bd2455303275`
- **source:** onboarding
- **slug:** `hotel-rivabella-davoli-marina-satriano`
- **città:** Satriano
- **indirizzo:** Via Ada Negri, 16, 88060 Satriano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rivabella-davoli-marina-satriano
- **sito:** https://www.hotelrivabelladavoli.it/
- **Google Maps:** https://maps.google.com/?cid=9994345529250545373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rivabella-davoli-marina-satriano.it.html

### 28. Il sospiro
- **id:** `8cd6b36a-d133-41a9-aa04-5fca1fa94bb1`
- **source:** onboarding
- **slug:** `il-sospiro-abriola`
- **città:** Satriano
- **indirizzo:** Contrada Policeta, 5, 85050 Satriano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sospiro-abriola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8699679364728469187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sospiro-abriola.it.html

### 29. Alpine Wellness Hotel e Ristorante Riglarhaus
- **id:** `b26e8d2a-d23e-4bea-9ceb-5c03cc76f8e1`
- **source:** onboarding
- **slug:** `alpine-wellness-hotel-e-ristorante-riglarhaus-sauris`
- **città:** Sauris
- **indirizzo:** Frazione Lateis, 3, 33020 Sauris UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpine-wellness-hotel-e-ristorante-riglarhaus-sauris
- **sito:** https://www.riglar.it/
- **Google Maps:** https://maps.google.com/?cid=14557673131475951415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpine-wellness-hotel-e-ristorante-riglarhaus-sauris.it.html

### 30. Hotel Garnì Plueme | Sauris
- **id:** `99a22326-4364-4f5a-82d6-ff39a758076c`
- **source:** onboarding
- **slug:** `hotel-garni-plueme-sauris-sauris`
- **città:** Sauris
- **indirizzo:** fr, Via Sauris di Sotto, 26/a, 33020 Sauris UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-plueme-sauris-sauris
- **sito:** https://hotelplueme.it/
- **Google Maps:** https://maps.google.com/?cid=4897911477395881240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-plueme-sauris-sauris.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
