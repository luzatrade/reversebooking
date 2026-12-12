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

## Batch 156 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B 5 Sensi
- **id:** `a77e0fe3-8e1c-4a92-8603-f88afbd9f3b4`
- **source:** onboarding
- **slug:** `b-b-5-sensi-belpasso`
- **città:** Belpasso
- **indirizzo:** Via IX Traversa, 51, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-5-sensi-belpasso
- **sito:** http://www.bb5sensi.it/
- **Google Maps:** https://maps.google.com/?cid=10432514736981852658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-5-sensi-belpasso.it.html

### 2. B&B BcenS la città delle 100 sculture
- **id:** `fd0db8dc-7595-42e3-81a4-0a2e2eae788f`
- **source:** onboarding
- **slug:** `b-b-bcens-la-citta-delle-100-sculture-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Roma, 265, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bcens-la-citta-delle-100-sculture-belpasso
- **sito:** https://bcens.it/
- **Google Maps:** https://maps.google.com/?cid=3197709777266754919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bcens-la-citta-delle-100-sculture-belpasso.it.html

### 3. B&B FOSSANOCE
- **id:** `261638d8-5a30-4142-b0fe-5815919816e9`
- **source:** onboarding
- **slug:** `b-b-fossanoce-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Don Luigi Sturzo, 12, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fossanoce-belpasso
- **sito:** https://www.bebfossanoce.it/
- **Google Maps:** https://maps.google.com/?cid=1491625922112072603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fossanoce-belpasso.it.html

### 4. B&B Il Cuore dell'Etna
- **id:** `262a3d1b-8a51-4557-846e-4c5f4e92381e`
- **source:** onboarding
- **slug:** `b-b-il-cuore-dell-etna-camporotondo-etneo`
- **città:** Belpasso
- **indirizzo:** Via III Retta di Ponente, 2/B, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cuore-dell-etna-camporotondo-etneo
- **sito:** http://www.bebilcuoredelletna.it/
- **Google Maps:** https://maps.google.com/?cid=2956444522947169937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cuore-dell-etna-camporotondo-etneo.it.html

### 5. B&B Mount Etna
- **id:** `6707aa34-ae29-4ad9-b6b1-ce5661a3d9ff`
- **source:** onboarding
- **slug:** `b-b-mount-etna-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Alcide de Gasperi, 66, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mount-etna-belpasso
- **sito:** https://www.bbmountetna.com/
- **Google Maps:** https://maps.google.com/?cid=4806990505685159800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mount-etna-belpasso.it.html

### 6. B&B PRIMACLASSE
- **id:** `46a65fc5-fee7-4a57-9d9a-2fd0912ea0fb`
- **source:** onboarding
- **slug:** `b-b-primaclasse-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Giuseppe Ungaretti, 9, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-primaclasse-belpasso
- **sito:** http://www.bebprimaclasse.it/
- **Google Maps:** https://maps.google.com/?cid=12791438244447670167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-primaclasse-belpasso.it.html

### 7. ETNA Bed & Breakfast
- **id:** `9fc61798-c709-4290-94c7-a0719b88f967`
- **source:** onboarding
- **slug:** `etna-bed-breakfast-belpasso`
- **città:** Belpasso
- **indirizzo:** Via XII Traversa, 116, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-bed-breakfast-belpasso
- **sito:** http://www.etnabedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=14659246075965532841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-bed-breakfast-belpasso.it.html

### 8. Il Giovaiellino
- **id:** `af08d7a7-22a9-4fd4-9c58-8ba5c8b36cd8`
- **source:** onboarding
- **slug:** `il-giovaiellino-belpasso`
- **città:** Belpasso
- **indirizzo:** Via III Traversa, 80, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giovaiellino-belpasso
- **sito:** http://il-giovaiellino.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=5828557892863117181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giovaiellino-belpasso.it.html

### 9. Kartè
- **id:** `01f8ca52-2e9b-4454-9f92-f6cbdaab752f`
- **source:** onboarding
- **slug:** `karte-belpasso`
- **città:** Belpasso
- **indirizzo:** Via XII Traversa, 90, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/karte-belpasso
- **sito:** http://www.bebkarte.it/
- **Google Maps:** https://maps.google.com/?cid=4295275405758321634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/karte-belpasso.it.html

### 10. La Casa De Maia
- **id:** `73a4c1be-4d1b-4a60-8ce2-73da49b0e257`
- **source:** onboarding
- **slug:** `la-casa-de-maia-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Principe di Piemonte, 76B, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-de-maia-belpasso
- **sito:** https://www.booking.com/Pulse-YwEKOd
- **Google Maps:** https://maps.google.com/?cid=1361559995864630539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-de-maia-belpasso.it.html

### 11. SIVillage
- **id:** `4649a94d-a03a-4bff-b71b-0c35d25d81dc`
- **source:** onboarding
- **slug:** `sivillage-catenanuova`
- **città:** Belpasso
- **indirizzo:** Contrada Agnelleria, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sivillage-catenanuova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7328811013291289228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sivillage-catenanuova.it.html

### 12. B&b Calabria Mare
- **id:** `f45bb2a5-893a-43c4-8327-1e4ba0e55a07`
- **source:** onboarding
- **slug:** `b-b-calabria-mare-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Via Nazionale, 7, 88042 Falerna Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-calabria-mare-belvedere-di-spinello
- **sito:** https://bbcalabriamare.it/
- **Google Maps:** https://maps.google.com/?cid=10510495918188255789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-calabria-mare-belvedere-di-spinello.it.html

### 13. B&B Casa di Fiore
- **id:** `cf484ac8-07f3-4919-a34b-0b0ff6b6815c`
- **source:** onboarding
- **slug:** `b-b-casa-di-fiore-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Via Taverna, 5, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-fiore-belvedere-di-spinello
- **sito:** https://www.casadifiore.it/
- **Google Maps:** https://maps.google.com/?cid=1888774117306386338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-fiore-belvedere-di-spinello.it.html

### 14. B&B DI GABRIELE FILOMENA
- **id:** `f9ebc2b2-117b-4e24-9077-5f51ae9848d5`
- **source:** onboarding
- **slug:** `b-b-di-gabriele-filomena-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Via dei Gelsomini, 49, 88900 Margherita V KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-di-gabriele-filomena-belvedere-di-spinello
- **sito:** https://theinspecthotel.com/b-amp-b-di-gabriele-filomena-italy
- **Google Maps:** https://maps.google.com/?cid=13275940817592860781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-di-gabriele-filomena-belvedere-di-spinello.it.html

### 15. Hotel Dolce Stella
- **id:** `9a140d44-9fb0-4c53-a9bc-21a20246ba45`
- **source:** onboarding
- **slug:** `hotel-dolce-stella-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Via Francesco Cannata, 14, 88814 Torre Melissa KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolce-stella-belvedere-di-spinello
- **sito:** http://www.hoteldolcestella.it/
- **Google Maps:** https://maps.google.com/?cid=7040331480000303853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolce-stella-belvedere-di-spinello.it.html

### 16. Hotel Duchessa della Sila
- **id:** `aa7a0d56-ac14-47d2-9615-6f7f5bc68918`
- **source:** onboarding
- **slug:** `hotel-duchessa-della-sila-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Viale della Repubblica, 451, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duchessa-della-sila-belvedere-di-spinello
- **sito:** http://www.duchessadellasila.it/
- **Google Maps:** https://maps.google.com/?cid=9168370338991167025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duchessa-della-sila-belvedere-di-spinello.it.html

### 17. L'Aurora
- **id:** `ffc68ab6-7ecc-43e5-b2f4-af2577196b37`
- **source:** onboarding
- **slug:** `l-aurora-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Corso Umberto Primo, 218, 88821 Rocca di Neto KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aurora-belvedere-di-spinello
- **sito:** https://english-garden-tours.eu/aurora-rocca-di-neto-italy
- **Google Maps:** https://maps.google.com/?cid=816845459465653762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aurora-belvedere-di-spinello.it.html

### 18. La Dimora di Gioacchino
- **id:** `72bae6a3-964e-463c-a6e1-110494565c28`
- **source:** onboarding
- **slug:** `la-dimora-di-gioacchino-belvedere-di-spinello`
- **città:** Belvedere di Spinello
- **indirizzo:** Via Frate Giuliano, 10, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-gioacchino-belvedere-di-spinello
- **sito:** https://www.la-dimora-di-gioacchino-san-giovanni-in-fiore.com/
- **Google Maps:** https://maps.google.com/?cid=13518841764953922783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-gioacchino-belvedere-di-spinello.it.html

### 19. Albergo Ristorante Belvedere
- **id:** `ddad100f-cfcf-461e-9489-17589be7c17f`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-belvedere-langhe`
- **città:** Belvedere Langhe
- **indirizzo:** Vicolo S. Giovanni, 3, 12046 Montà CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-belvedere-langhe
- **sito:** http://www.albergobelvedere.com/
- **Google Maps:** https://maps.google.com/?cid=2709974962006329335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-belvedere-langhe.it.html

### 20. B&B I Colori dell'Arcobaleno Belvedere Langhe
- **id:** `a23069d1-244c-4bb6-b340-c15135443a67`
- **source:** onboarding
- **slug:** `b-b-i-colori-dell-arcobaleno-belvedere-langhe-belvedere-langhe`
- **città:** Belvedere Langhe
- **indirizzo:** Via Pietro Donadei, 8, 12060 Belvedere Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-colori-dell-arcobaleno-belvedere-langhe-belvedere-langhe
- **sito:** http://www.bedandbreakfastlanghe.org/
- **Google Maps:** https://maps.google.com/?cid=3255856266942331520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-colori-dell-arcobaleno-belvedere-langhe-belvedere-langhe.it.html

### 21. Belvedere Affittacamere
- **id:** `c9db142d-25f9-4b62-9445-89acf2628ba8`
- **source:** onboarding
- **slug:** `belvedere-affittacamere-belvedere-langhe`
- **città:** Belvedere Langhe
- **indirizzo:** V. Fieschi, 220, 19018 Corniglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-affittacamere-belvedere-langhe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6913545483794191863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-affittacamere-belvedere-langhe.it.html

### 22. Belvedere Affittacamere
- **id:** `9ed0a0e7-0736-43e3-8f35-f89a5b03109a`
- **source:** onboarding
- **slug:** `belvedere-affittacamere-belvedere-langhe-2`
- **città:** Belvedere Langhe
- **indirizzo:** Via Gioacchino Belli, 16, 42123 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-affittacamere-belvedere-langhe-2
- **sito:** http://www.affittacamerebelvedere.com
- **Google Maps:** https://maps.google.com/?cid=5084184176356160711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-affittacamere-belvedere-langhe-2.it.html

### 23. Belvedere Bike Hotel
- **id:** `3f8bb4a1-13ff-44af-85b3-09e1cfba1a9c`
- **source:** onboarding
- **slug:** `belvedere-bike-hotel-belvedere-langhe`
- **città:** Belvedere Langhe
- **indirizzo:** Vicolo S. Giovanni, 3, 12046 Montà CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-bike-hotel-belvedere-langhe
- **sito:** https://www.albergobelvedere.com/
- **Google Maps:** https://maps.google.com/?cid=17058625957267112347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-bike-hotel-belvedere-langhe.it.html

### 24. Villa Belvedere Langhe
- **id:** `ecbf2ea5-5a04-48e8-af21-dda9cd2b9def`
- **source:** onboarding
- **slug:** `villa-belvedere-langhe-belvedere-langhe`
- **città:** Belvedere Langhe
- **indirizzo:** Via Roma, 12060 Belvedere Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-belvedere-langhe-belvedere-langhe
- **sito:** https://www.villabelvederelanghe.it/
- **Google Maps:** https://maps.google.com/?cid=847629802686303999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-belvedere-langhe-belvedere-langhe.it.html

### 25. B&B 8 marzo
- **id:** `9e3d1214-6145-409c-91fe-49fad54a38a9`
- **source:** onboarding
- **slug:** `b-b-8-marzo-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Viale Giovanni Grossi, 19, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-8-marzo-belvedere-marittimo
- **sito:** http://www.beb8marzo.it/
- **Google Maps:** https://maps.google.com/?cid=15159193459678277711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-8-marzo-belvedere-marittimo.it.html

### 26. B&B Crispino
- **id:** `97230084-0edb-401f-b7a6-f5f976e61808`
- **source:** onboarding
- **slug:** `b-b-crispino-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Castromurro, 26, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-crispino-belvedere-marittimo
- **sito:** https://checkstay.eu/bnb-crispino-belvedere-marittimo
- **Google Maps:** https://maps.google.com/?cid=4071579327261218949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-crispino-belvedere-marittimo.it.html

### 27. B&B Ortensia
- **id:** `09ed6f8a-13ce-4359-ad2c-0c44d903b604`
- **source:** onboarding
- **slug:** `b-b-ortensia-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Castromurro, 205, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ortensia-belvedere-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13654192045759877966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ortensia-belvedere-marittimo.it.html

### 28. B&B Palazzo Spinelli
- **id:** `99103ccb-ace7-4eb0-97db-253b3bee7f21`
- **source:** onboarding
- **slug:** `b-b-palazzo-spinelli-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Piazza Castel Rugiero, 18, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-spinelli-belvedere-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17923525987969541570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-spinelli-belvedere-marittimo.it.html

### 29. Belvedere Hotel Club Village
- **id:** `9e75fb0f-aef2-45f6-add4-c56ba9157ea6`
- **source:** onboarding
- **slug:** `belvedere-hotel-club-village-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** SS 18 Tirrena Inferiore, 87021 Castromurro, CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-hotel-club-village-belvedere-marittimo
- **sito:** https://www.belvederehotelclubvillage.it/
- **Google Maps:** https://maps.google.com/?cid=3701187114248520423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-hotel-club-village-belvedere-marittimo.it.html

### 30. Casa del sole
- **id:** `f6e0328b-f200-4a50-be7d-d1b495bbb8fa`
- **source:** onboarding
- **slug:** `casa-del-sole-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Via Soleo, 26-32, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sole-belvedere-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17196799139431034123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sole-belvedere-marittimo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
