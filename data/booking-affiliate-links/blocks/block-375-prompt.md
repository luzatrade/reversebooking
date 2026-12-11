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

## Batch 375 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Aquamarine Residence
- **id:** `c5ae0a08-6462-4d88-a59e-f35cc25fb33f`
- **source:** onboarding
- **slug:** `aquamarine-residence-davoli`
- **città:** Davoli
- **indirizzo:** Via Giuseppe Verdi, loc.Roella Sotto 12, 88060 Davoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aquamarine-residence-davoli
- **sito:** http://www.aquamarineresidence.it/
- **Google Maps:** https://maps.google.com/?cid=14336074192903967831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aquamarine-residence-davoli.it.html

### 2. Palahotel Vallenoce
- **id:** `1bf829f6-99aa-4cbf-a742-02afd794c59f`
- **source:** onboarding
- **slug:** `palahotel-vallenoce-decollatura`
- **città:** Decollatura
- **indirizzo:** Contrada Vallenoce, 88041 Decollatura CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palahotel-vallenoce-decollatura
- **sito:** http://www.palahotel.it/
- **Google Maps:** https://maps.google.com/?cid=545858578414077301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palahotel-vallenoce-decollatura.it.html

### 3. Ristorante Hotel Caligiuri
- **id:** `f52b5e60-978d-4999-bddd-97690bb72f40`
- **source:** onboarding
- **slug:** `ristorante-hotel-caligiuri-bianchi`
- **città:** Decollatura
- **indirizzo:** Piazza della Vittoria, 5, 88041 Decollatura CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-caligiuri-bianchi
- **sito:** http://www.hotelcaligiuri.com/
- **Google Maps:** https://maps.google.com/?cid=14189853456941128108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-caligiuri-bianchi.it.html

### 4. Hotel Clelia
- **id:** `d2514fe3-1a8a-4504-ab48-c47fb69aa09b`
- **source:** onboarding
- **slug:** `hotel-clelia-deiva-marina`
- **città:** Deiva Marina
- **indirizzo:** Corso Italia, 23, 19013 Deiva Marina SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-clelia-deiva-marina
- **sito:** https://www.clelia.it/it/Home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=8830262871905639908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-clelia-deiva-marina.it.html

### 5. Hotel Ristorante Stelvio
- **id:** `4248f45e-6dc8-41b6-8a72-5c9487ef97b3`
- **source:** onboarding
- **slug:** `hotel-ristorante-stelvio-delebio`
- **città:** Delebio
- **indirizzo:** Via Stelvio, 111, 23014 Delebio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-stelvio-delebio
- **sito:** http://www.stelviohotel.com/
- **Google Maps:** https://maps.google.com/?cid=7125302898102503510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-stelvio-delebio.it.html

### 6. La Casa di Anna
- **id:** `055f38d3-3739-4b73-8d08-103fbccf5b21`
- **source:** onboarding
- **slug:** `la-casa-di-anna-delebio`
- **città:** Delebio
- **indirizzo:** Via Valeriana, 10/a, 23014 Delebio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-anna-delebio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3740830609290040189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-anna-delebio.it.html

### 7. B&B "Le Stanze nel Castello"
- **id:** `f62e3f76-ea2d-4a8c-9f01-d8c750fbb627`
- **source:** onboarding
- **slug:** `b-b-le-stanze-nel-castello-delia`
- **città:** Delia
- **indirizzo:** Piazza Castello, 1, 93010 Delia CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-nel-castello-delia
- **sito:** https://www.lestanzenelcastello.com/
- **Google Maps:** https://maps.google.com/?cid=3922686951554676223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-nel-castello-delia.it.html

### 8. Grand Hotel Aspromonte
- **id:** `f29c2f99-03f3-43bf-ba4a-9fe0de62716a`
- **source:** onboarding
- **slug:** `grand-hotel-aspromonte-delianuova`
- **città:** Delianuova
- **indirizzo:** Via Carmelia, 5, 89012 Delianuova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-aspromonte-delianuova
- **sito:** https://chavierrestravelexperience.eu/la-pergamena-delianuova1-italy
- **Google Maps:** https://maps.google.com/?cid=2493215440089590347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-aspromonte-delianuova.it.html

### 9. Affittacamere Number 1
- **id:** `8651368e-17e9-4436-857c-4e20adb195f5`
- **source:** onboarding
- **slug:** `affittacamere-number-1-deliceto`
- **città:** Deliceto
- **indirizzo:** Via Fontana Nuova, 117, 71026 Deliceto FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-number-1-deliceto
- **sito:** https://affittacamerenumber1.it/
- **Google Maps:** https://maps.google.com/?cid=14568970604232863440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-number-1-deliceto.it.html

### 10. La Casina Residenza rurale 1865
- **id:** `849f9ef8-9c6b-4cc5-b5dc-608e2e9b4c0f`
- **source:** onboarding
- **slug:** `la-casina-residenza-rurale-1865-deliceto`
- **città:** Deliceto
- **indirizzo:** Contrada Borranico, 71026 Deliceto FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casina-residenza-rurale-1865-deliceto
- **sito:** http://www.lacasinadeliceto.it/
- **Google Maps:** https://maps.google.com/?cid=1922262319113740131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casina-residenza-rurale-1865-deliceto.it.html

### 11. Locanda Ballarò
- **id:** `7db67aa0-f596-4ffd-8479-cc32c641a47b`
- **source:** onboarding
- **slug:** `locanda-ballaro-deliceto`
- **città:** Deliceto
- **indirizzo:** contrada varco sn, 71026 Deliceto FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ballaro-deliceto
- **sito:** https://locandaballaro.it/
- **Google Maps:** https://maps.google.com/?cid=11206173678427593205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ballaro-deliceto.it.html

### 12. Residenza Sant'Antonio
- **id:** `4b6b9bef-2470-4b6b-942d-97d9062276bf`
- **source:** onboarding
- **slug:** `residenza-sant-antonio-deliceto`
- **città:** Deliceto
- **indirizzo:** Via Giuseppe Bracca, 33, 71023 Deliceto FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-sant-antonio-deliceto
- **sito:** https://travelstays.eu/residenza-sant-39-antonio-italy
- **Google Maps:** https://maps.google.com/?cid=7584522598898447734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-sant-antonio-deliceto.it.html

### 13. Foresteria Le Rustiche
- **id:** `9fc0d449-b1df-4d23-87c0-de8d66c33fc7`
- **source:** onboarding
- **slug:** `foresteria-le-rustiche-dello`
- **città:** Dello
- **indirizzo:** Via Roma, 20, 25020 Dello BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-le-rustiche-dello
- **sito:** https://www.lerustiche.com/
- **Google Maps:** https://maps.google.com/?cid=8336479499219459638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-le-rustiche-dello.it.html

### 14. Hotel L'Amalfitana
- **id:** `5d3632ab-850f-4869-b1e1-9e9b6c3e7774`
- **source:** onboarding
- **slug:** `hotel-l-amalfitana-dello`
- **città:** Dello
- **indirizzo:** SP9, 8, 25020 Dello BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-amalfitana-dello
- **sito:** https://www.hotelpizzerialamalfitana.it/hotel
- **Google Maps:** https://maps.google.com/?cid=69885328802899718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-amalfitana-dello.it.html

### 15. La Casina Affittacamere
- **id:** `f5f23a87-4559-42a4-8727-71e951dc2399`
- **source:** onboarding
- **slug:** `la-casina-affittacamere-dello`
- **città:** Dello
- **indirizzo:** Via Roma, 10, 25020 Dello BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casina-affittacamere-dello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3683159028138215470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casina-affittacamere-dello.it.html

### 16. Bed e Breakfast da Nonna Lucia
- **id:** `9cd61376-ab63-445c-85e7-7c17d34bf12f`
- **source:** onboarding
- **slug:** `bed-e-breakfast-da-nonna-lucia-demonte`
- **città:** Demonte
- **indirizzo:** Via Molini, 4, 12014 Demonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-da-nonna-lucia-demonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11814148907560449128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-da-nonna-lucia-demonte.it.html

### 17. Hotel Ristorante Moderno
- **id:** `5082336d-eb0b-406a-9fc9-1d35a0261a15`
- **source:** onboarding
- **slug:** `hotel-ristorante-moderno-demonte`
- **città:** Demonte
- **indirizzo:** Largo Mistral, 7, 12014 Demonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-moderno-demonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10272703978494529849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-moderno-demonte.it.html

### 18. Morier
- **id:** `3e009cc7-93d2-4b60-8931-0f822ce2e733`
- **source:** onboarding
- **slug:** `morier-demonte`
- **città:** Demonte
- **indirizzo:** 12014 Demonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morier-demonte
- **sito:** http://siroden06a.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=10847333819970244451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morier-demonte.it.html

### 19. Hotel | Ristorante Pizzeria "Dal Pez"
- **id:** `c3e746d2-63cc-4e9a-a2f4-9ec67b27cb0c`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-dal-pez-denno`
- **città:** Denno
- **indirizzo:** Via Alcide De Gasperi, 4, 38010 Denno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-dal-pez-denno
- **sito:** https://www.facebook.com/AlbergoristoranteDalpez/
- **Google Maps:** https://maps.google.com/?cid=15690774930391034318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-dal-pez-denno.it.html

### 20. Tenuta Ca' Bella
- **id:** `6609333a-d608-4af9-9b4e-9f8b3efa9418`
- **source:** onboarding
- **slug:** `tenuta-ca-bella-dernice`
- **città:** Dernice
- **indirizzo:** Frazione Ca' Bella, 15056 Dernice AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-ca-bella-dernice
- **sito:** http://www.tenutacabella.it/
- **Google Maps:** https://maps.google.com/?cid=4790761038458208473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-ca-bella-dernice.it.html

### 21. Country House le Case Coloniche Umbria
- **id:** `19e8c033-d6d1-4ffa-8bb4-e0944d44840d`
- **source:** onboarding
- **slug:** `country-house-le-case-coloniche-umbria-deruta`
- **città:** Deruta
- **indirizzo:** Vocabolo la Torre, 06053 Deruta PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-le-case-coloniche-umbria-deruta
- **sito:** https://www.lecasecoloniche.it/
- **Google Maps:** https://maps.google.com/?cid=9462878573570759400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-le-case-coloniche-umbria-deruta.it.html

### 22. Tra grilli e cicale
- **id:** `473fdab8-a9fa-471b-a6d8-dacbfb1fac26`
- **source:** onboarding
- **slug:** `tra-grilli-e-cicale-deruta`
- **città:** Deruta
- **indirizzo:** Strada esterna vicinale del felceto, 3, 06053 Deruta PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tra-grilli-e-cicale-deruta
- **sito:** https://www.hotelitaliaweb.com/tra-grilli-e-cicale/
- **Google Maps:** https://maps.google.com/?cid=17757085897779960715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tra-grilli-e-cicale-deruta.it.html

### 23. B&B Maison Blanche
- **id:** `13158fee-6b6f-4549-a281-eb8e09d13598`
- **source:** onboarding
- **slug:** `b-b-maison-blanche-dervio`
- **città:** Dervio
- **indirizzo:** Via P. Badoglio, 9, 23824 Dervio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-blanche-dervio
- **sito:** https://bb-maison-blanche.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=2062369316955107382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-blanche-dervio.it.html

### 24. La Casa Sul Sasso B&B and apartments
- **id:** `23d7cbf0-c220-4709-ab03-b6e0de59c99f`
- **source:** onboarding
- **slug:** `la-casa-sul-sasso-b-b-and-apartments-dervio`
- **città:** Dervio
- **indirizzo:** Via Madonnina Nr3, Via Castello, 3, 23824 Dervio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sul-sasso-b-b-and-apartments-dervio
- **sito:** http://www.bbcstone.com/
- **Google Maps:** https://maps.google.com/?cid=4273179533253113054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sul-sasso-b-b-and-apartments-dervio.it.html

### 25. Villa Stefy B&B
- **id:** `99d05b63-bd61-4abe-9584-915e236cbb77`
- **source:** onboarding
- **slug:** `villa-stefy-b-b-dervio`
- **città:** Dervio
- **indirizzo:** Via Valvarrone, 28, 23824 Dervio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-stefy-b-b-dervio
- **sito:** http://villastefy.net/
- **Google Maps:** https://maps.google.com/?cid=9818293971945234518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-stefy-b-b-dervio.it.html

### 26. B&B Castello 25
- **id:** `a2211375-e9ab-41de-a3ef-58b1208661e7`
- **source:** onboarding
- **slug:** `b-b-castello-25-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Via Castello, 25, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castello-25-desenzano-del-garda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6139492044394350062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castello-25-desenzano-del-garda.it.html

### 27. B&B Desenzano Bellavista Exclusive
- **id:** `b6875d49-d60b-417d-aabe-8f613605e3ce`
- **source:** onboarding
- **slug:** `b-b-desenzano-bellavista-exclusive-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Via S. Benedetto, 9, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-desenzano-bellavista-exclusive-desenzano-del-garda
- **sito:** http://www.bellavistadesenzano.com/
- **Google Maps:** https://maps.google.com/?cid=3929209364255676488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-desenzano-bellavista-exclusive-desenzano-del-garda.it.html

### 28. Hotel il Giardinetto
- **id:** `d86c30d5-c9bd-4117-9f31-e9cf0d34a658`
- **source:** onboarding
- **slug:** `hotel-il-giardinetto-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Via Guglielmo Marconi, 39, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-giardinetto-desenzano-del-garda
- **sito:** https://stayly.it/hoteles/hotel-giardinetto-desenzano-del-garda
- **Google Maps:** https://maps.google.com/?cid=14587472102777850855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-giardinetto-desenzano-del-garda.it.html

### 29. Hotel La Passeggiata
- **id:** `3ce1240f-1370-4112-9be7-84ed23ffccaa`
- **source:** onboarding
- **slug:** `hotel-la-passeggiata-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Viale, Via E. Andreis, 100, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-passeggiata-desenzano-del-garda
- **sito:** http://www.facebook.com/hotellapasseggiata
- **Google Maps:** https://maps.google.com/?cid=9838595555505977545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-passeggiata-desenzano-del-garda.it.html

### 30. Hotel Nazionale
- **id:** `345939be-536e-428c-871e-acc5537e1d95`
- **source:** onboarding
- **slug:** `hotel-nazionale-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Via Guglielmo Marconi, 23, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nazionale-desenzano-del-garda
- **sito:** http://www.hotelnazionaledesenzano.it/
- **Google Maps:** https://maps.google.com/?cid=17786292083647810586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nazionale-desenzano-del-garda.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
