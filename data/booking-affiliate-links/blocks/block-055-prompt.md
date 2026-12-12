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

## Batch 055 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Accogliente Dimora nel Centro Storico di Alvito Dinamica Real Estate
- **id:** `4bf6446c-5d23-4d8e-a277-3e0a58b40a3f`
- **source:** onboarding
- **slug:** `accogliente-dimora-nel-centro-storico-di-alvito-alvito`
- **città:** Alvito
- **indirizzo:** Via Ospedale, 34, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accogliente-dimora-nel-centro-storico-di-alvito-alvito
- **sito:** https://dinamicasrl.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=3170518841223393222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accogliente-dimora-nel-centro-storico-di-alvito-alvito.it.html

### 2. Agriturismo di charme erbadoro
- **id:** `4e121abe-12b3-4836-8dfe-a0c09a590cdd`
- **source:** onboarding
- **slug:** `agriturismo-di-charme-erbadoro-alvito`
- **città:** Alvito
- **indirizzo:** Via Antica Molito, 12, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-di-charme-erbadoro-alvito
- **sito:** http://www.erbadoro.com/
- **Google Maps:** https://maps.google.com/?cid=12821272513924972639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-di-charme-erbadoro-alvito.it.html

### 3. Agriturismo La Fattoria
- **id:** `8e4b7b4c-5ca5-4dd5-8d51-c5cdf3843eb8`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-alvito`
- **città:** Alvito
- **indirizzo:** Via Macerino, 03046 San Donato Val di Comino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-alvito
- **sito:** https://agriturismo-la-fattoria.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=3904593334868418840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-alvito.it.html

### 4. B&B Casal Cominium
- **id:** `021b448f-0b7a-4b64-9dc9-fc12ff0f79ae`
- **source:** onboarding
- **slug:** `b-b-casal-cominium-alvito`
- **città:** Alvito
- **indirizzo:** Via S. Andrea, 22/A, 03046 San Donato Val di Comino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casal-cominium-alvito
- **sito:** http://www.casalcominium.com/
- **Google Maps:** https://maps.google.com/?cid=2175566288690970299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casal-cominium-alvito.it.html

### 5. Il Tiglio
- **id:** `1d65f473-c5b5-4e24-bfe5-9a9f915a85ee`
- **source:** onboarding
- **slug:** `il-tiglio-alvito`
- **città:** Alvito
- **indirizzo:** Via S. Nicola, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-alvito
- **sito:** https://www.iltiglioalvito.it/
- **Google Maps:** https://maps.google.com/?cid=2620529419983133038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-alvito.it.html

### 6. Tenuta Del Daino
- **id:** `8d094f85-0862-4040-87bc-e803c5edab5a`
- **source:** onboarding
- **slug:** `tenuta-del-daino-alvito`
- **città:** Alvito
- **indirizzo:** Via Fontanelle, 6, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-del-daino-alvito
- **sito:** http://www.tenutadeldaino.it/
- **Google Maps:** https://maps.google.com/?cid=15564543717602627887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-del-daino-alvito.it.html

### 7. Viale dei Ciliegi
- **id:** `ecec0eb5-c90a-4899-b734-8c363a51be49`
- **source:** onboarding
- **slug:** `viale-dei-ciliegi-alvito`
- **città:** Alvito
- **indirizzo:** Via S. Rocco Contrada Maiale, snc, 03041 Alvito FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viale-dei-ciliegi-alvito
- **sito:** https://roomreserve.eu/viale-dei-ciliegi-alvito
- **Google Maps:** https://maps.google.com/?cid=2452274542122011794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viale-dei-ciliegi-alvito.it.html

### 8. Agriturismo Cà Fenile
- **id:** `8fc4daf6-c17b-4caa-904f-42cd6f1ae873`
- **source:** onboarding
- **slug:** `agriturismo-ca-fenile-agnadello`
- **città:** Alzano Lombardo
- **indirizzo:** Via Brumano, 3, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-fenile-agnadello
- **sito:** http://www.agriturismocafenile.com/
- **Google Maps:** https://maps.google.com/?cid=16490941046624900772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-fenile-agnadello.it.html

### 9. Al Tagliere di Nese
- **id:** `615a9f47-d395-4603-92e5-be187840bb9e`
- **source:** onboarding
- **slug:** `al-tagliere-di-nese-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via Guglielmo Marconi, 69, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-tagliere-di-nese-alzano-lombardo
- **sito:** http://www.altaglieredinese.com/
- **Google Maps:** https://maps.google.com/?cid=17887750478955173834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-tagliere-di-nese-alzano-lombardo.it.html

### 10. B&B Al Grattacielo
- **id:** `115c74d6-9064-420b-8ea7-ff4f7365d14d`
- **source:** onboarding
- **slug:** `b-b-al-grattacielo-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via Roma, 25, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-grattacielo-alzano-lombardo
- **sito:** https://www.bbalgrattacielo.it/
- **Google Maps:** https://maps.google.com/?cid=7671107770034827751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-grattacielo-alzano-lombardo.it.html

### 11. B&B Del Gran Ducato di Alzano Sopra
- **id:** `346412ae-10db-405f-9d83-b5922284dafc`
- **source:** onboarding
- **slug:** `b-b-del-gran-ducato-di-alzano-sopra-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via S. Giuliano, 4, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-gran-ducato-di-alzano-sopra-alzano-lombardo
- **sito:** https://beb.it/delgranducatodialzanosopra
- **Google Maps:** https://maps.google.com/?cid=10217718822777373060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-gran-ducato-di-alzano-sopra-alzano-lombardo.it.html

### 12. CaMé
- **id:** `f28e9d3b-8292-4ae1-b4e0-551801f51582`
- **source:** onboarding
- **slug:** `came-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via Gianbattista Grazioli, 8, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/came-alzano-lombardo
- **sito:** http://www.bbcame.it/
- **Google Maps:** https://maps.google.com/?cid=4586573462792479463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/came-alzano-lombardo.it.html

### 13. Relais Villa Carrara | Bed & Breakfast in provincia di Bergamo
- **id:** `3ff4529c-eb1f-4f8a-94cf-6d26abf8fdde`
- **source:** onboarding
- **slug:** `relais-villa-carrara-bed-breakfast-in-provincia-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** via Papa Giovanni XXIII, Piazza Mercato, 62, 24020 Villa di Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-carrara-bed-breakfast-in-provincia-alzano-lombardo
- **sito:** http://www.relaisvillacarrara.it/
- **Google Maps:** https://maps.google.com/?cid=8941986683348890241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-carrara-bed-breakfast-in-provincia-alzano-lombardo.it.html

### 14. San Valentino Hotel
- **id:** `8ce5259d-42b5-45c2-8b37-6154de2771ed`
- **source:** onboarding
- **slug:** `san-valentino-hotel-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via P. Cavalli, 38, 24020 Villa di Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-valentino-hotel-alzano-lombardo
- **sito:** http://www.sanvalentinohotel.it/
- **Google Maps:** https://maps.google.com/?cid=7360056034039300474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-valentino-hotel-alzano-lombardo.it.html

### 15. Waobab - We are one B&B
- **id:** `73d603c4-3be9-4700-baf8-f8210179d8c4`
- **source:** onboarding
- **slug:** `waobab-we-are-one-b-b-alzano-lombardo`
- **città:** Alzano Lombardo
- **indirizzo:** Via Giuseppe Mazzini, 116, 24022 Alzano Lombardo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/waobab-we-are-one-b-b-alzano-lombardo
- **sito:** https://waobab-we-are-one-bb.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14397683223109841485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/waobab-we-are-one-b-b-alzano-lombardo.it.html

### 16. Albergo Ristorante Giardino
- **id:** `be103f8f-9fd9-40c9-9514-30e2a74a4cc0`
- **source:** onboarding
- **slug:** `albergo-ristorante-giardino-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Via Frazione Mezzano, 117, 27039 Sannazzaro de' Burgondi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-giardino-alzano-scrivia
- **sito:** https://www.albergogiardinotrestelle.it/
- **Google Maps:** https://maps.google.com/?cid=17964413941258170259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-giardino-alzano-scrivia.it.html

### 17. Hotel Eridano
- **id:** `3c0157f3-262c-4267-b0ba-8f535f10169e`
- **source:** onboarding
- **slug:** `hotel-eridano-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Via S. Bernardino, 18, 27039 Sannazzaro de' Burgondi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eridano-alzano-scrivia
- **sito:** https://www.hoteleridano.com/cms/
- **Google Maps:** https://maps.google.com/?cid=18172507404084597704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eridano-alzano-scrivia.it.html

### 18. Hotel Ristorante Chierico
- **id:** `a8f3c1f8-aeec-470e-811a-bac68fa2cd1d`
- **source:** onboarding
- **slug:** `hotel-ristorante-chierico-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Via Roma, 14, 27020 Carbonara al Ticino PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-chierico-alzano-scrivia
- **sito:** https://www.ticinodachierico.it/
- **Google Maps:** https://maps.google.com/?cid=1083356248969710221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-chierico-alzano-scrivia.it.html

### 19. Hotel Ristorante Il Carrettino
- **id:** `64df354d-c638-433d-9415-eb206ae229a9`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-carrettino-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Rivalta Scrivia, Rivalta Nuova, Strada Provinciale per Pozzolo Formigaro, 15, 15057 •, AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-carrettino-alzano-scrivia
- **sito:** http://www.ilcarrettino.com/
- **Google Maps:** https://maps.google.com/?cid=1868412777723696238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-carrettino-alzano-scrivia.it.html

### 20. Il Castello di San Gaudenzio
- **id:** `96da1853-3eb5-443a-9593-17753b088b23`
- **source:** onboarding
- **slug:** `il-castello-di-san-gaudenzio-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Via Mulino, 2, 27050 San Gaudenzio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-di-san-gaudenzio-alzano-scrivia
- **sito:** https://www.hcsg.it/
- **Google Maps:** https://maps.google.com/?cid=8782621003061416574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-di-san-gaudenzio-alzano-scrivia.it.html

### 21. Park Hotel
- **id:** `de7861e0-c6f9-4fe3-9a8a-360833b1ca91`
- **source:** onboarding
- **slug:** `park-hotel-alzano-scrivia`
- **città:** Alzano Scrivia
- **indirizzo:** Via Diviani, 8, 27055 Salice Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-alzano-scrivia
- **sito:** http://www.parkhotel.pv.it/
- **Google Maps:** https://maps.google.com/?cid=16631092813442046407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-alzano-scrivia.it.html

### 22. Caroline Home
- **id:** `d11c4b20-ab5f-4748-a6f0-af3d983f6d81`
- **source:** onboarding
- **slug:** `caroline-home-alzate-brianza`
- **città:** Alzate Brianza
- **indirizzo:** Via Montello, 92, 22040 Alzate Brianza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caroline-home-alzate-brianza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11835820164138972741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caroline-home-alzate-brianza.it.html

### 23. Cassinazza
- **id:** `6074a550-a369-45a3-8037-6deb7a383136`
- **source:** onboarding
- **slug:** `cassinazza-alzate-brianza`
- **città:** Alzate Brianza
- **indirizzo:** Via dei Platani, 22030 Alzate Brianza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cassinazza-alzate-brianza
- **sito:** http://www.cassinazza.it/
- **Google Maps:** https://maps.google.com/?cid=1502472901569447614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cassinazza-alzate-brianza.it.html

### 24. Miró foodbeverages & dreams
- **id:** `75b53b46-78b6-49e8-a877-856fa4bd6a4f`
- **source:** onboarding
- **slug:** `miro-foodbeverages-dreams-albese-con-cassano`
- **città:** Alzate Brianza
- **indirizzo:** Via Manzoni, 2161, 22040 Alzate Brianza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miro-foodbeverages-dreams-albese-con-cassano
- **sito:** https://mirofoodbeverages.eatbu.com/?lang=it
- **Google Maps:** https://maps.google.com/?cid=7668929506408581298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miro-foodbeverages-dreams-albese-con-cassano.it.html

### 25. A'Scalinatella - Affittacamere
- **id:** `12a519f4-8511-416c-9cc1-07cb8bd5eafe`
- **source:** onboarding
- **slug:** `a-scalinatella-affittacamere-amalfi`
- **città:** Amalfi
- **indirizzo:** Piazza Umberto I, 5/6, 84010 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-scalinatella-affittacamere-amalfi
- **sito:** http://www.hostelscalinatella.com/
- **Google Maps:** https://maps.google.com/?cid=17782962275539417656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-scalinatella-affittacamere-amalfi.it.html

### 26. ABBRACCIO Amalfi Boutique Retreat
- **id:** `a799fed1-e708-49a4-91e6-f9d6e32e1c8f`
- **source:** onboarding
- **slug:** `abbraccio-amalfi-boutique-retreat-amalfi`
- **città:** Amalfi
- **indirizzo:** Largo Duchi Piccolomini, 5, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbraccio-amalfi-boutique-retreat-amalfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2822766162928500786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbraccio-amalfi-boutique-retreat-amalfi.it.html

### 27. Affittacamere La Piazzetta Di Salice Alfredo
- **id:** `aa2805bf-0c98-419e-bab8-a3ea9b6a3134`
- **source:** onboarding
- **slug:** `affittacamere-la-piazzetta-di-salice-alfredo-amalfi`
- **città:** Amalfi
- **indirizzo:** Salita Rascica, 1, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-piazzetta-di-salice-alfredo-amalfi
- **sito:** https://hotelscheck-in.com/affittacamerelapiazzettadisalicealfredo/it/
- **Google Maps:** https://maps.google.com/?cid=9658082847562721160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-piazzetta-di-salice-alfredo-amalfi.it.html

### 28. Amalfi Andrea's House
- **id:** `f2b94a68-b008-4d7b-9096-43ba3f8e85fb`
- **source:** onboarding
- **slug:** `amalfi-andrea-s-house-amalfi`
- **città:** Amalfi
- **indirizzo:** V. Pietro Capuano, 35, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amalfi-andrea-s-house-amalfi
- **sito:** http://www.amalfiparadise.com/
- **Google Maps:** https://maps.google.com/?cid=8066399806504019149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amalfi-andrea-s-house-amalfi.it.html

### 29. Amalfi Hotel Centrale
- **id:** `1bf76736-1708-436d-8fdd-4cb0698cbcd6`
- **source:** onboarding
- **slug:** `amalfi-hotel-centrale-amalfi`
- **città:** Amalfi
- **indirizzo:** Largo Duchi Piccolomini, 1, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amalfi-hotel-centrale-amalfi
- **sito:** http://www.amalfihotelcentrale.it/
- **Google Maps:** https://maps.google.com/?cid=17143747816238994696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amalfi-hotel-centrale-amalfi.it.html

### 30. Amalfi Resort
- **id:** `9b75c5fc-fccb-41b5-8547-e74f0ef99750`
- **source:** onboarding
- **slug:** `amalfi-resort-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Cardinale Marino del Giudice, 44, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amalfi-resort-amalfi
- **sito:** http://www.amalfiholidayresort.it/
- **Google Maps:** https://maps.google.com/?cid=6329632888099824432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amalfi-resort-amalfi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
