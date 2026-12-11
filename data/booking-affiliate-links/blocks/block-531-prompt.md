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

## Batch 531 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante La Torricella
- **id:** `f888804c-6400-465c-8e3d-08a1744fe70d`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-torricella-poppi`
- **città:** Poppi
- **indirizzo:** Località Torricella, 14, 52014 Poppi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-torricella-poppi
- **sito:** http://www.latorricella.com/
- **Google Maps:** https://maps.google.com/?cid=3617206609538670088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-torricella-poppi.it.html

### 2. Palazzo Gatteschi
- **id:** `47ffe802-28e9-45cc-a0ad-b72e908aa2c9`
- **source:** onboarding
- **slug:** `palazzo-gatteschi-poppi`
- **città:** Poppi
- **indirizzo:** Via Falterona, 104, 52014 Poppi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gatteschi-poppi
- **sito:** http://www.palazzogatteschi.it/
- **Google Maps:** https://maps.google.com/?cid=10551777085688577408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gatteschi-poppi.it.html

### 3. Parc Hotel
- **id:** `d54ea1f0-b880-4aea-95cc-a547b571dd1e`
- **source:** onboarding
- **slug:** `parc-hotel-poppi`
- **città:** Poppi
- **indirizzo:** Via Roma, 214, 52014 Poppi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parc-hotel-poppi
- **sito:** http://www.parchotel.it/
- **Google Maps:** https://maps.google.com/?cid=16473614475146154526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parc-hotel-poppi.it.html

### 4. Ristorante Casentino
- **id:** `6f6579a9-c470-41d1-923f-d13706e5992b`
- **source:** onboarding
- **slug:** `ristorante-casentino-poppi`
- **città:** Poppi
- **indirizzo:** Piazza della Repubblica, 6, 52014 Poppi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-casentino-poppi
- **sito:** https://www.ristorantealbergocasentino.it/
- **Google Maps:** https://maps.google.com/?cid=7447485618742340109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-casentino-poppi.it.html

### 5. B&B Il Cardellino
- **id:** `e3bfe724-586c-42cb-8a73-467ded28566d`
- **source:** onboarding
- **slug:** `b-b-il-cardellino-bagnoregio`
- **città:** Porano
- **indirizzo:** Località Colle Ombroso, 17, 05010 Porano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cardellino-bagnoregio
- **sito:** http://bbilcardellino.it/
- **Google Maps:** https://maps.google.com/?cid=15058019855473889553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cardellino-bagnoregio.it.html

### 6. Hotel Plazza Porcari
- **id:** `baeba282-fac1-46de-9923-3939fb23d4a2`
- **source:** onboarding
- **slug:** `hotel-plazza-porcari-porcari`
- **città:** Porcari
- **indirizzo:** Via della Stazione, 85, 55016 Porcari LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plazza-porcari-porcari
- **sito:** http://www.hotelplazza.it/
- **Google Maps:** https://maps.google.com/?cid=5813080642223110001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plazza-porcari-porcari.it.html

### 7. Hotel Purlilium
- **id:** `70bd3864-699d-48b2-859e-d8782d532e59`
- **source:** onboarding
- **slug:** `hotel-purlilium-porcia`
- **città:** Porcia
- **indirizzo:** Via Bagnador, 5, 33080 Porcia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-purlilium-porcia
- **sito:** http://www.hotelpurlilium.it/
- **Google Maps:** https://maps.google.com/?cid=427637002958542786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-purlilium-porcia.it.html

### 8. Albergo Residence Italia Vintage Hotel
- **id:** `16f90887-3e7e-464a-94c0-c946654a30b4`
- **source:** onboarding
- **slug:** `albergo-residence-italia-vintage-hotel-pordenone`
- **città:** Pordenone
- **indirizzo:** Piazzetta Costantini, 6, 33170 Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-italia-vintage-hotel-pordenone
- **sito:** http://www.hotelresidenceitalia.com/
- **Google Maps:** https://maps.google.com/?cid=8724654654134558224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-italia-vintage-hotel-pordenone.it.html

### 9. B & B Dante pordenone
- **id:** `367a6842-a15f-47d7-8948-662c61bd408c`
- **source:** onboarding
- **slug:** `b-b-dante-pordenone-pordenone`
- **città:** Pordenone
- **indirizzo:** Viale Dante, 19, 33084 Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dante-pordenone-pordenone
- **sito:** https://www.pordenonedante.eu/
- **Google Maps:** https://maps.google.com/?cid=11506324601280941584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dante-pordenone-pordenone.it.html

### 10. B&B Delta Majestic
- **id:** `17a12f31-1651-4355-b435-10cf3b3cb7ca`
- **source:** onboarding
- **slug:** `b-b-delta-majestic-pordenone`
- **città:** Pordenone
- **indirizzo:** Piazzale XX Settembre, 9/int.15, 33170 Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delta-majestic-pordenone
- **sito:** http://www.deltamajestic.it/
- **Google Maps:** https://maps.google.com/?cid=11312984554988482829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delta-majestic-pordenone.it.html

### 11. Hotel Montereale
- **id:** `f9bc8c74-1761-4e29-b238-b553c2f61137`
- **source:** onboarding
- **slug:** `hotel-montereale-pordenone`
- **città:** Pordenone
- **indirizzo:** Via Montereale, 18, 33170 Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montereale-pordenone
- **sito:** http://www.hotelmontereale.com/
- **Google Maps:** https://maps.google.com/?cid=10446813361787962549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montereale-pordenone.it.html

### 12. Hotel Santin
- **id:** `4a323e5f-6324-4043-9254-f1c014cc5684`
- **source:** onboarding
- **slug:** `hotel-santin-pordenone`
- **città:** Pordenone
- **indirizzo:** Viale delle Grazie, 9, 33170 Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santin-pordenone
- **sito:** https://www.hotelsantin.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7266193503233208031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santin-pordenone.it.html

### 13. B&B La Marinella
- **id:** `66202ce8-fcb9-4b6b-b3cc-c341f2f45255`
- **source:** onboarding
- **slug:** `b-b-la-marinella-porlezza`
- **città:** Porlezza
- **indirizzo:** Via Osteno, 29, 22018 Porlezza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-marinella-porlezza
- **sito:** https://www.bblamarinella.com/
- **Google Maps:** https://maps.google.com/?cid=6654867284146905522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-marinella-porlezza.it.html

### 14. B&B Peonia
- **id:** `d15b160f-1abd-4757-9d8a-c4e638ca9a22`
- **source:** onboarding
- **slug:** `b-b-peonia-porlezza`
- **città:** Porlezza
- **indirizzo:** Via Ghiacciaia, 5, 22018 Porlezza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-peonia-porlezza
- **sito:** http://peonia.vacation-bookings.com/
- **Google Maps:** https://maps.google.com/?cid=1541361977333105871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-peonia-porlezza.it.html

### 15. Foresteria BB Sul Lago
- **id:** `4ab3ca72-dade-4008-8ef1-77e2c4d7ba4d`
- **source:** onboarding
- **slug:** `foresteria-bb-sul-lago-porlezza`
- **città:** Porlezza
- **indirizzo:** Lungo Lago Giacomo Matteotti, 19a, 22018 Porlezza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-bb-sul-lago-porlezza
- **sito:** http://www.bbsullago.com/
- **Google Maps:** https://maps.google.com/?cid=8770671666114014798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-bb-sul-lago-porlezza.it.html

### 16. Hotel EUROPA
- **id:** `db4b96ba-4f6e-420e-a305-f76261608f23`
- **source:** onboarding
- **slug:** `hotel-europa-porlezza`
- **città:** Porlezza
- **indirizzo:** Lungo Lago Giacomo Matteotti, 19, 22018 Porlezza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-porlezza
- **sito:** http://www.hoteleuropa.co.it/
- **Google Maps:** https://maps.google.com/?cid=16870908090390615208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-porlezza.it.html

### 17. Hotel Ristorante Risorgimento
- **id:** `9b52a7c6-ba7b-4209-85fd-5b3fe9bcdb36`
- **source:** onboarding
- **slug:** `hotel-ristorante-risorgimento-porlezza`
- **città:** Porlezza
- **indirizzo:** Via Carlo Vanetti, 16, 22018 Porlezza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-risorgimento-porlezza
- **sito:** http://www.hotelrisorgimento.com/
- **Google Maps:** https://maps.google.com/?cid=15861542146595935986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-risorgimento-porlezza.it.html

### 18. Albergo Lorenzina
- **id:** `bed33b4d-5624-4412-abe8-cd5b9c3bc7ed`
- **source:** onboarding
- **slug:** `albergo-lorenzina-pornassio`
- **città:** Pornassio
- **indirizzo:** Via Nazionale, 65, 18020 Pornassio IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lorenzina-pornassio
- **sito:** https://hotelsit.cyou/albergo-lorenzina-izbijo
- **Google Maps:** https://maps.google.com/?cid=16826029832756958926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lorenzina-pornassio.it.html

### 19. Hotel L'Alpino
- **id:** `66b64ef1-f9ad-42e2-a11a-d964732054a5`
- **source:** onboarding
- **slug:** `hotel-l-alpino-alto`
- **città:** Pornassio
- **indirizzo:** Via Nazionale, 114, 18020 Pornassio IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-alpino-alto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3067879874757297879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-alpino-alto.it.html

### 20. B&B Senza Pressa
- **id:** `89c48ee2-092c-4a5a-aa5b-6db0c1256f99`
- **source:** onboarding
- **slug:** `b-b-senza-pressa-arcade`
- **città:** Portici
- **indirizzo:** Via Università, 57, 80055 Portici NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-senza-pressa-arcade
- **sito:** https://www.instagram.com/senzapressa?igsh=MW1tODY2dnBqZDE4Zg==
- **Google Maps:** https://maps.google.com/?cid=10462257957362228863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-senza-pressa-arcade.it.html

### 21. Hotel Belmare
- **id:** `fe442626-1390-4d77-9777-e4707697ebb1`
- **source:** onboarding
- **slug:** `hotel-belmare-porto-azzurro`
- **città:** Porto Azzurro
- **indirizzo:** Banchina 4 Novembre, 21, 57036 Porto Azzurro LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belmare-porto-azzurro
- **sito:** http://www.elba-hotelbelmare.it/
- **Google Maps:** https://maps.google.com/?cid=16167159971142657252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belmare-porto-azzurro.it.html

### 22. Hotel e Residence Cala di Mola
- **id:** `f4a49961-a59d-421b-853d-e31e56c5fd60`
- **source:** onboarding
- **slug:** `hotel-e-residence-cala-di-mola-porto-azzurro`
- **città:** Porto Azzurro
- **indirizzo:** Via Provinciale Ovest, 131, 57036 Porto Azzurro LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-e-residence-cala-di-mola-porto-azzurro
- **sito:** http://www.caladimola.it/
- **Google Maps:** https://maps.google.com/?cid=12774134424172076711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-e-residence-cala-di-mola-porto-azzurro.it.html

### 23. Hotel Plaza
- **id:** `c7d3381f-04fd-4f2b-bb56-d4666c96cbab`
- **source:** onboarding
- **slug:** `hotel-plaza-porto-azzurro`
- **città:** Porto Azzurro
- **indirizzo:** Loc. Fanaletto, 1, 57036 Porto Azzurro LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-porto-azzurro
- **sito:** https://www.hotelplazaelba.com/
- **Google Maps:** https://maps.google.com/?cid=6074417591524744244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-porto-azzurro.it.html

### 24. Dolce Vista Lugano
- **id:** `3bb4d0ec-2867-4f9c-818d-90f53e082be6`
- **source:** onboarding
- **slug:** `dolce-vista-lugano-porto-ceresio`
- **città:** Porto Ceresio
- **indirizzo:** Via Roma, 19, 21050 Porto Ceresio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-vista-lugano-porto-ceresio
- **sito:** http://www.dolcevistalugano.net/
- **Google Maps:** https://maps.google.com/?cid=17747090845899021522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-vista-lugano-porto-ceresio.it.html

### 25. Hotel il Canneto
- **id:** `a976446f-fda7-4b73-b3c9-0aacc05632a0`
- **source:** onboarding
- **slug:** `hotel-il-canneto-porto-ceresio`
- **città:** Porto Ceresio
- **indirizzo:** Via Fratelli Bertolla, 59, 21050 Porto Ceresio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-canneto-porto-ceresio
- **sito:** http://www.albergoilcanneto.com/
- **Google Maps:** https://maps.google.com/?cid=17621798317397346354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-canneto-porto-ceresio.it.html

### 26. Villa Rina
- **id:** `585115b7-8fc3-4bda-b03c-d86c9ca1d844`
- **source:** onboarding
- **slug:** `villa-rina-porto-ceresio`
- **città:** Porto Ceresio
- **indirizzo:** Via Roma, 106, 21050 Porto Ceresio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rina-porto-ceresio
- **sito:** https://rina.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=13160492257622952390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rina-porto-ceresio.it.html

### 27. Samana' Bed and Breakfast
- **id:** `f84e6240-dc81-40e5-a6e3-04b09cf19089`
- **source:** onboarding
- **slug:** `samana-bed-and-breakfast-avetrana`
- **città:** Porto Cesareo
- **indirizzo:** Via Lago di Varano, Snc, 73010 Porto Cesareo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/samana-bed-and-breakfast-avetrana
- **sito:** http://www.samanaportocesareo.it/
- **Google Maps:** https://maps.google.com/?cid=15914912761659495001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/samana-bed-and-breakfast-avetrana.it.html

### 28. B&b A due Passi dal sole
- **id:** `6ec7c8f7-df10-428e-8b32-6a720041cc0d`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-dal-sole-porto-empedocle`
- **città:** Porto Empedocle
- **indirizzo:** Via dei Giardini, 9/A, 92014 Porto Empedocle AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-dal-sole-porto-empedocle
- **sito:** http://www.a2passidal.it/
- **Google Maps:** https://maps.google.com/?cid=12372588197346513710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-dal-sole-porto-empedocle.it.html

### 29. B&B in residence...a due passi dalla scala dei turchi
- **id:** `056f1dff-9d6b-4c41-a37a-8e6d134d5580`
- **source:** onboarding
- **slug:** `b-b-in-residence-a-due-passi-dalla-scala-dei-tur-porto-empedocle`
- **città:** Porto Empedocle
- **indirizzo:** Via dei Pini, 1, 92014 Porto Empedocle AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-residence-a-due-passi-dalla-scala-dei-tur-porto-empedocle
- **sito:** https://bb-in-a-due-passi-dalla-scala-dei-turchi.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5851858611267603844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-residence-a-due-passi-dalla-scala-dei-tur-porto-empedocle.it.html

### 30. B&B MarìSicilia
- **id:** `c4ff9ead-bf35-4f93-85c3-22223daec220`
- **source:** onboarding
- **slug:** `b-b-marisicilia-porto-empedocle`
- **città:** Porto Empedocle
- **indirizzo:** Via Gardenie, 7, 92014 Porto Empedocle AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marisicilia-porto-empedocle
- **sito:** https://bb-marisicilia.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=15105633077514298173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marisicilia-porto-empedocle.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
