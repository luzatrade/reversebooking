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

## Batch 222 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'Incontro
- **id:** `47cbe7fb-48d3-45be-b07b-c8d4beda4922`
- **source:** onboarding
- **slug:** `l-incontro-brosso`
- **città:** Brosso
- **indirizzo:** Regione Lago, 1, 10089 Meugliano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-incontro-brosso
- **sito:** https://www.incontro-ristorante.it/
- **Google Maps:** https://maps.google.com/?cid=7527942083097138468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-incontro-brosso.it.html

### 2. Ristorante Albergo Bar Centro
- **id:** `9c2b3573-10ee-48f5-8d54-ffe2c8f2a54b`
- **source:** onboarding
- **slug:** `ristorante-albergo-bar-centro-brosso`
- **città:** Brosso
- **indirizzo:** Piazza Garibaldi, 1, 10089 Vico Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-bar-centro-brosso
- **sito:** https://airbb.cyou/ristorante-albergo-bar-81vhsq
- **Google Maps:** https://maps.google.com/?cid=5804471026943438156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-bar-centro-brosso.it.html

### 3. B&B Orto di Marisa
- **id:** `0ba0a583-538b-443d-9d8d-3555d0453087`
- **source:** onboarding
- **slug:** `b-b-orto-di-marisa-brovello-carpugnino`
- **città:** Brovello-Carpugnino
- **indirizzo:** Via delle Rose, 36, 28833 Brovello-carpugnino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-orto-di-marisa-brovello-carpugnino
- **sito:** https://www.ortodimarisa.it/
- **Google Maps:** https://maps.google.com/?cid=3461312791382105886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-orto-di-marisa-brovello-carpugnino.it.html

### 4. La casa dei gatti
- **id:** `462c5f43-bb7c-4aca-8e16-b8db914fdb7b`
- **source:** onboarding
- **slug:** `la-casa-dei-gatti-brovello-carpugnino`
- **città:** Brovello-Carpugnino
- **indirizzo:** Via S. Rocco, 19, 28833 Brovello VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-gatti-brovello-carpugnino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14665733498387475567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-gatti-brovello-carpugnino.it.html

### 5. agriturismo Come una volta
- **id:** `ef1896e4-ae8b-4ac4-8c78-cc918ac3ea17`
- **source:** onboarding
- **slug:** `agriturismo-come-una-volta-brozolo`
- **città:** Brozolo
- **indirizzo:** Via Braia, 2, 10020 Brozolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-come-una-volta-brozolo
- **sito:** http://www.agriturismocomeunavolta.com/
- **Google Maps:** https://maps.google.com/?cid=14913079390500704024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-come-una-volta-brozolo.it.html

### 6. Agriturismo Il Giardino Del Ciliegi
- **id:** `9cdf1f0a-754d-4a10-aa4f-5e171849bcc1`
- **source:** onboarding
- **slug:** `agriturismo-il-giardino-del-ciliegi-brozolo`
- **città:** Brozolo
- **indirizzo:** Via Peile, 15, 10020 Brozolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-giardino-del-ciliegi-brozolo
- **sito:** http://www.giardinociliegi.it/
- **Google Maps:** https://maps.google.com/?cid=11395301199442427835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-giardino-del-ciliegi-brozolo.it.html

### 7. I Mosaici
- **id:** `9b2cb690-1da9-477e-ab1f-26fc67d8ce77`
- **source:** onboarding
- **slug:** `i-mosaici-brozolo`
- **città:** Brozolo
- **indirizzo:** Via Grisoglio, 19, 10020 Brozolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-mosaici-brozolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4341476869419397905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-mosaici-brozolo.it.html

### 8. La Casa Della Lavanda B&B
- **id:** `100523f6-2009-41b1-81a1-0c19b4785cf4`
- **source:** onboarding
- **slug:** `la-casa-della-lavanda-b-b-brozolo`
- **città:** Brozolo
- **indirizzo:** Via Braia, 16, 10020 Brozolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-della-lavanda-b-b-brozolo
- **sito:** https://www.airbnb.com/rooms/636082712709174728?guests=1&adults=1&s=67&unique_share_id=1a24d02d-9d18-4a1f-863f-29c50801880f&source_impression_id=p3_1653830528_xOoYJ%2FL29EbxF8lA
- **Google Maps:** https://maps.google.com/?cid=9336456486791571329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-della-lavanda-b-b-brozolo.it.html

### 9. AFFITTACAMERE Top Suit Centro
- **id:** `e86f3b4c-ed91-4b3a-84af-1e77745688b0`
- **source:** onboarding
- **slug:** `affittacamere-top-suit-centro-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Antonio Gramsci, 18/20, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-top-suit-centro-brugherio
- **sito:** https://www.tripadvisor.it/Hotel_Review-g1598976-d7199469-Reviews-Top_Suit_Uno-Brugherio_Province_of_Monza_and_Brianza_Lombardy.html
- **Google Maps:** https://maps.google.com/?cid=10168855701273818908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-top-suit-centro-brugherio.it.html

### 10. Agriturismo Cascina Fogliana
- **id:** `e74923f4-f591-4a84-8e8a-fc42a398c130`
- **source:** onboarding
- **slug:** `agriturismo-cascina-fogliana-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Cascina Fogliana, 20060 Cassina de' Pecchi MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-fogliana-brugherio
- **sito:** http://www.agriturismocascinafogliana.com/
- **Google Maps:** https://maps.google.com/?cid=3198221783208296283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-fogliana-brugherio.it.html

### 11. Agriturismo da Pippo
- **id:** `c325ade2-b513-49dd-b06b-f445331f53c4`
- **source:** onboarding
- **slug:** `agriturismo-da-pippo-brugherio`
- **città:** Brugherio
- **indirizzo:** Piazza Grassi, 3, 20090 Cassignanica MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-pippo-brugherio
- **sito:** https://www.agriturismodapippo.it/
- **Google Maps:** https://maps.google.com/?cid=12055982424073281524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-pippo-brugherio.it.html

### 12. B&B La Casa dei Sogni
- **id:** `79c75359-368b-4157-ae2d-cd8d32fb0cd1`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-sogni-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Marmolada, 15, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-sogni-brugherio
- **sito:** http://lacasadeisogni.one/
- **Google Maps:** https://maps.google.com/?cid=3605423307505742051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-sogni-brugherio.it.html

### 13. B&B Villa Aurora
- **id:** `b1f0d77a-afcd-4ae9-b9de-1b1b28304232`
- **source:** onboarding
- **slug:** `b-b-villa-aurora-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Carlo Cattaneo, 18, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-aurora-brugherio
- **sito:** http://www.beb-villaaurora.com/
- **Google Maps:** https://maps.google.com/?cid=7616194053235389378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-aurora-brugherio.it.html

### 14. B&B Villa Lodigiana
- **id:** `4b6a4a75-fb6e-41cb-984f-4b49f0befad3`
- **source:** onboarding
- **slug:** `b-b-villa-lodigiana-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Lodigiana, 83, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-lodigiana-brugherio
- **sito:** http://www.villalodigiana.it/
- **Google Maps:** https://maps.google.com/?cid=17559832740892218434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-lodigiana-brugherio.it.html

### 15. B&B Villa Luisa
- **id:** `b57ee19d-5e47-4f73-af30-ef06d16a7ebb`
- **source:** onboarding
- **slug:** `b-b-villa-luisa-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Moia, 30, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-luisa-brugherio
- **sito:** https://beb.it/villaluisa
- **Google Maps:** https://maps.google.com/?cid=8875812765118779470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-luisa-brugherio.it.html

### 16. GUEST HOUSE Top Suit Uno
- **id:** `e8bd6e23-af8e-4bed-9e21-31eb8398c57e`
- **source:** onboarding
- **slug:** `guest-house-top-suit-uno-brugherio`
- **città:** Brugherio
- **indirizzo:** Via S. Maurizio Al Lambro, 3, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-top-suit-uno-brugherio
- **sito:** https://beb.it/topsuituno
- **Google Maps:** https://maps.google.com/?cid=2925514245895963282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-top-suit-uno-brugherio.it.html

### 17. Hotel Sporting Brugherio
- **id:** `4657c987-cbe4-4103-b3b9-3307d4ac0f16`
- **source:** onboarding
- **slug:** `hotel-sporting-brugherio-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Santa Caterina da Siena, 35, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-brugherio-brugherio
- **sito:** https://www.hotelsportingbrugherio.com/
- **Google Maps:** https://maps.google.com/?cid=7078687561307235760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-brugherio-brugherio.it.html

### 18. La rondine B&B
- **id:** `5bedf2ee-184f-482a-878c-e5527b875182`
- **source:** onboarding
- **slug:** `la-rondine-b-b-brugherio`
- **città:** Brugherio
- **indirizzo:** Via Vittorio Veneto, 14, 20861 Brugherio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rondine-b-b-brugherio
- **sito:** https://www.larondinebeb.it/
- **Google Maps:** https://maps.google.com/?cid=3466282363325757341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rondine-b-b-brugherio.it.html

### 19. "room in Guest Room - Double Room Between Padua and Chioggia"
- **id:** `43b68024-b662-448d-a846-79487e6540d1`
- **source:** onboarding
- **slug:** `room-in-guest-room-double-room-between-padua-and-brugine`
- **città:** Brugine
- **indirizzo:** Via Roma, 54, 35020 Brugine PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-in-guest-room-double-room-between-padua-and-brugine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12789498627762858662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-in-guest-room-double-room-between-padua-and-brugine.it.html

### 20. Point Hotel
- **id:** `8c5360a0-c8ec-4448-b2c8-8bd0f7be8b61`
- **source:** onboarding
- **slug:** `point-hotel-brugine`
- **città:** Brugine
- **indirizzo:** Via Adige, 2/A, 35028 Piove di Sacco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/point-hotel-brugine
- **sito:** http://www.pointhotel.it/
- **Google Maps:** https://maps.google.com/?cid=1893366045747028476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/point-hotel-brugine.it.html

### 21. Affittacamere SveMilla
- **id:** `f0610518-20a0-48dc-856e-9fcf06a7a01c`
- **source:** onboarding
- **slug:** `affittacamere-svemilla-brugnato`
- **città:** Brugnato
- **indirizzo:** Via Borgo San Bernardo, n° 11, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-svemilla-brugnato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4737522370043767351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-svemilla-brugnato.it.html

### 22. Albergo dei Tigli
- **id:** `2ed3313f-af19-47fa-a0e1-e7fa4e184248`
- **source:** onboarding
- **slug:** `albergo-dei-tigli-brugnato`
- **città:** Brugnato
- **indirizzo:** Via S. Lazzaro, 23, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dei-tigli-brugnato
- **sito:** https://albergo-dei-tigli.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=11514788254291284438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dei-tigli-brugnato.it.html

### 23. B&B La Luna nel Borgo
- **id:** `13398880-5dda-4f25-bf9b-1d704c4dca38`
- **source:** onboarding
- **slug:** `b-b-la-luna-nel-borgo-brugnato`
- **città:** Brugnato
- **indirizzo:** Piazza Brosini, 10, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-luna-nel-borgo-brugnato
- **sito:** http://www.lalunanelborgo.biz/
- **Google Maps:** https://maps.google.com/?cid=1161424159599838538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-luna-nel-borgo-brugnato.it.html

### 24. Ca’ Da Flora
- **id:** `53e4830f-a707-44cc-8cfc-2a0d5a96fe65`
- **source:** onboarding
- **slug:** `ca-da-flora-brugnato`
- **città:** Brugnato
- **indirizzo:** Via Costantini, 3, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-da-flora-brugnato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17837695984605287237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-da-flora-brugnato.it.html

### 25. Il Nido nella Bionda
- **id:** `a421f734-3d29-41af-9875-5106f49f21b8`
- **source:** onboarding
- **slug:** `il-nido-nella-bionda-brugnato`
- **città:** Brugnato
- **indirizzo:** Via Bionda, 4, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-nella-bionda-brugnato
- **sito:** http://www.ilnidonellabionda.com/
- **Google Maps:** https://maps.google.com/?cid=8061385810385779081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-nella-bionda-brugnato.it.html

### 26. Il Vecchio Noce
- **id:** `ddf6f5ef-ddb2-476c-84bb-bdb49692362f`
- **source:** onboarding
- **slug:** `il-vecchio-noce-brugnato`
- **città:** Brugnato
- **indirizzo:** Via Bionda, 1, 19020 Brugnato SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-noce-brugnato
- **sito:** https://ilvecchionoce-brugnato.it/
- **Google Maps:** https://maps.google.com/?cid=389647543840621521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-noce-brugnato.it.html

### 27. La Bordigona . CIN IT01101013LJW8LWR
- **id:** `c8b63c85-a747-467b-bc7f-7c9714edae8e`
- **source:** onboarding
- **slug:** `la-bordigona-cin-it01101013ljw8lwr-brugnato`
- **città:** Brugnato
- **indirizzo:** Località Bordigona, 19020 Località Bordigona SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bordigona-cin-it01101013ljw8lwr-brugnato
- **sito:** http://www.labordigona.it/
- **Google Maps:** https://maps.google.com/?cid=4057711062279705377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bordigona-cin-it01101013ljw8lwr-brugnato.it.html

### 28. B&B Lo Schiaccianoci
- **id:** `128eeb25-5d98-476c-b954-8aae9ee1b941`
- **source:** onboarding
- **slug:** `b-b-lo-schiaccianoci-brugnera`
- **città:** Brugnera
- **indirizzo:** Via Casut, 163, 33074 Casut PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-schiaccianoci-brugnera
- **sito:** https://www.bed-and-breakfast.it/en/friuli-venezia-giulia/bed-breakfast-lo-schiaccianoci-fontanafredda/33231
- **Google Maps:** https://maps.google.com/?cid=11907998212812487807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-schiaccianoci-brugnera.it.html

### 29. Ca' Premuda | Locazione Codognè
- **id:** `c134e882-953e-4872-93c1-797945eb5c15`
- **source:** onboarding
- **slug:** `ca-premuda-locazione-codogne-brugnera`
- **città:** Brugnera
- **indirizzo:** Via Scuole, 23, 31013 Roverbasso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-premuda-locazione-codogne-brugnera
- **sito:** https://www.capremuda.it/
- **Google Maps:** https://maps.google.com/?cid=15183830491152333929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-premuda-locazione-codogne-brugnera.it.html

### 30. Chiuso definitivamente Hotel To
- **id:** `6fe72522-533b-456b-adef-909e00391fda`
- **source:** onboarding
- **slug:** `chiuso-definitivamente-hotel-to-bruino`
- **città:** Bruino
- **indirizzo:** Sesta Strada Interporto Sito Sud, 10040 Rivalta di Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiuso-definitivamente-hotel-to-bruino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13776605970877986215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiuso-definitivamente-hotel-to-bruino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
