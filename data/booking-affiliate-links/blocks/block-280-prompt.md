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

## Batch 280 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Angelina - Lake View Dreams
- **id:** `dcb85fbf-2114-4865-952f-a7bf0cfa5d06`
- **source:** onboarding
- **slug:** `villa-angelina-lake-view-dreams-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via Ludovico, Viale Lodovico Sacchetti, 44/46, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-angelina-lake-view-dreams-cannero-riviera
- **sito:** https://rf-lakevibes.com/de/villa-angelina
- **Google Maps:** https://maps.google.com/?cid=11487496399863749932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-angelina-lake-view-dreams-cannero-riviera.it.html

### 2. Villa Morissolina Bed & Breakfast Ristorante
- **id:** `12aa7eb7-89c1-40d5-8434-5015afb01b62`
- **source:** onboarding
- **slug:** `villa-morissolina-bed-breakfast-ristorante-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Contrada San Mauro 6, 28826 Trarego VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-morissolina-bed-breakfast-ristorante-cannero-riviera
- **sito:** https://www.villa-morissolina.it/
- **Google Maps:** https://maps.google.com/?cid=12951816138552322663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-morissolina-bed-breakfast-ristorante-cannero-riviera.it.html

### 3. Agriturismo Casa Casoni
- **id:** `7331a5b1-1c5a-4053-8c25-d72b6c0c73f7`
- **source:** onboarding
- **slug:** `agriturismo-casa-casoni-canneto-pavese`
- **città:** Canneto Pavese
- **indirizzo:** Via Costiolo, 71, 27044 Canneto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-casoni-canneto-pavese
- **sito:** http://www.casacasoni.it/
- **Google Maps:** https://maps.google.com/?cid=2808981251673478542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-casoni-canneto-pavese.it.html

### 4. alberodikarta b&b
- **id:** `955d965c-64bd-425d-b123-5540b60cb803`
- **source:** onboarding
- **slug:** `alberodikarta-b-b-canneto-pavese`
- **città:** Canneto Pavese
- **indirizzo:** Ca de Bazzini, 29, 27044 Canneto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alberodikarta-b-b-canneto-pavese
- **sito:** http://www.alberodikarta.com/
- **Google Maps:** https://maps.google.com/?cid=13603300215056976331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alberodikarta-b-b-canneto-pavese.it.html

### 5. B&B La Mimosa e Il Gelsomino
- **id:** `d399b04f-2490-4b9f-8d09-8b1539cf2c16`
- **source:** onboarding
- **slug:** `b-b-la-mimosa-e-il-gelsomino-canneto-pavese`
- **città:** Canneto Pavese
- **indirizzo:** Via della Chiesa, 9, 27044 Canneto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mimosa-e-il-gelsomino-canneto-pavese
- **sito:** https://www.booking.com/hotel/it/b-amp-b-la-mimosa-e-il-gelsomino.it.html
- **Google Maps:** https://maps.google.com/?cid=16601314640294350215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mimosa-e-il-gelsomino-canneto-pavese.it.html

### 6. Delightful Home-Lovely Hill View
- **id:** `6ab0ac0b-4447-4fd9-8272-4acab2e7ddff`
- **source:** onboarding
- **slug:** `delightful-home-lovely-hill-view-canneto-pavese`
- **città:** Canneto Pavese
- **indirizzo:** Ca de Bazzini, 28, 27044 Canneto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delightful-home-lovely-hill-view-canneto-pavese
- **sito:** https://www.airbnb.com/h/casa-vacanze
- **Google Maps:** https://maps.google.com/?cid=1400710533018344751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delightful-home-lovely-hill-view-canneto-pavese.it.html

### 7. Foresteria Lombarda La vecchia cantina
- **id:** `db4e3260-e75e-48c8-802f-329b610fe0cc`
- **source:** onboarding
- **slug:** `foresteria-lombarda-la-vecchia-cantina-canneto-pavese`
- **città:** Canneto Pavese
- **indirizzo:** Via Colombarone, 36, 27044 Canneto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-lombarda-la-vecchia-cantina-canneto-pavese
- **sito:** http://www.foresterialombarda.it/
- **Google Maps:** https://maps.google.com/?cid=17702172433912697544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-lombarda-la-vecchia-cantina-canneto-pavese.it.html

### 8. Dimora e Arte - Bed and Breakfast
- **id:** `1d777cf3-d4fd-4399-b96e-024a1a096dc9`
- **source:** onboarding
- **slug:** `dimora-e-arte-bed-and-breakfast-canneto-sull-oglio`
- **città:** Canneto sull'Oglio
- **indirizzo:** Via Giuseppe Garibaldi, 81, 46013 Canneto sull'Oglio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-e-arte-bed-and-breakfast-canneto-sull-oglio
- **sito:** http://www.dimoraearte.it/
- **Google Maps:** https://maps.google.com/?cid=16947206886827442207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-e-arte-bed-and-breakfast-canneto-sull-oglio.it.html

### 9. agriturismo "da attilio"
- **id:** `8ff49fd0-f433-4407-a9ff-b32f13690b9e`
- **source:** onboarding
- **slug:** `agriturismo-da-attilio-agra`
- **città:** Cannobio
- **indirizzo:** Località Marcalone, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-attilio-agra
- **sito:** http://www.agriturismomarcalone.it/
- **Google Maps:** https://maps.google.com/?cid=14483303772155707081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-attilio-agra.it.html

### 10. Antico Borgo B&B Cannobio
- **id:** `fc44c7b4-7af8-4577-81f7-b2f1c7caefb0`
- **source:** onboarding
- **slug:** `antico-borgo-b-b-cannobio-cannobio`
- **città:** Cannobio
- **indirizzo:** Via A. Giovanola, 75, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-b-b-cannobio-cannobio
- **sito:** http://anticoborgocannobio.it/
- **Google Maps:** https://maps.google.com/?cid=5836515089124879946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-b-b-cannobio-cannobio.it.html

### 11. B&B 21
- **id:** `21a61a97-01cb-48be-8485-29ea182fbfc1`
- **source:** onboarding
- **slug:** `b-b-21-cannobio`
- **città:** Cannobio
- **indirizzo:** Via 14 Marzo, 21, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-21-cannobio
- **sito:** https://theinspecthotel.com/b-amp-b-21-cannobio-italy
- **Google Maps:** https://maps.google.com/?cid=5258120509133707901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-21-cannobio.it.html

### 12. B&B a Cannobio: Azalea
- **id:** `f262f415-9f30-4ffb-b3b9-c23d1c26786f`
- **source:** onboarding
- **slug:** `b-b-a-cannobio-azalea-cannobio`
- **città:** Cannobio
- **indirizzo:** Casali Masserecci, 35, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-cannobio-azalea-cannobio
- **sito:** http://www.azaleacannobio.it/
- **Google Maps:** https://maps.google.com/?cid=5808759010651217365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-cannobio-azalea-cannobio.it.html

### 13. B&B Casa Edenrock
- **id:** `6b96faac-8362-4228-82e8-521e67872813`
- **source:** onboarding
- **slug:** `b-b-casa-edenrock-cannobio`
- **città:** Cannobio
- **indirizzo:** via Casali Edenrock 2, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-edenrock-cannobio
- **sito:** http://www.casaedenrock.it/
- **Google Maps:** https://maps.google.com/?cid=8797665987603898870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-edenrock-cannobio.it.html

### 14. B&B Lagomaggiore
- **id:** `4f13a2f4-4271-464a-b658-ff485b0d8c95`
- **source:** onboarding
- **slug:** `b-b-lagomaggiore-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Casali Solivo, 9, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lagomaggiore-cannobio
- **sito:** https://www.bnblagomaggiore.com/
- **Google Maps:** https://maps.google.com/?cid=4325218439549040383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lagomaggiore-cannobio.it.html

### 15. B&B Magnolia
- **id:** `76d563e1-2020-4a53-9594-14d9b044a90b`
- **source:** onboarding
- **slug:** `b-b-magnolia-agra`
- **città:** Cannobio
- **indirizzo:** Via A. Giovanola, 36, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-magnolia-agra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12513450669294063756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-magnolia-agra.it.html

### 16. B&B Spiaggia Amore - Affittacamere
- **id:** `3d37ea22-4749-4fb9-9697-410b81126a2c`
- **source:** onboarding
- **slug:** `b-b-spiaggia-amore-affittacamere-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Ceroni, 11A, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spiaggia-amore-affittacamere-cannobio
- **sito:** http://www.spiaggiamore.it/
- **Google Maps:** https://maps.google.com/?cid=6163956740267132173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spiaggia-amore-affittacamere-cannobio.it.html

### 17. Bed & Breakfast Villa dei Pini
- **id:** `7ef785c0-c1d2-45b9-b0c9-4ee9732b4118`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-dei-pini-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Cressini, 13, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-dei-pini-cannobio
- **sito:** https://www.locandadeipini.eu/
- **Google Maps:** https://maps.google.com/?cid=12042053575980548560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-dei-pini-cannobio.it.html

### 18. Ca Meison B&B Cannobio
- **id:** `a41af035-8394-46c7-9856-07d4ed11a7dd`
- **source:** onboarding
- **slug:** `ca-meison-b-b-cannobio-cannobio`
- **città:** Cannobio
- **indirizzo:** in S. Bartolomeo, Str. Nazionale, 5, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-meison-b-b-cannobio-cannobio
- **sito:** https://www.cameison.it/
- **Google Maps:** https://maps.google.com/?cid=5562541740355084422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-meison-b-b-cannobio-cannobio.it.html

### 19. eden
- **id:** `4e52f591-9d2e-4bed-b77b-5e7ae87b3115`
- **source:** onboarding
- **slug:** `eden-cannobio`
- **città:** Cannobio
- **indirizzo:** Via ai Ger, 36, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eden-cannobio
- **sito:** https://www.edencannobio.it/chi-siamo.html
- **Google Maps:** https://maps.google.com/?cid=2303580805215558484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eden-cannobio.it.html

### 20. Hotel Cannobio
- **id:** `7de71844-3fba-4b33-bf3d-ffa5dd48b5a2`
- **source:** onboarding
- **slug:** `hotel-cannobio-cannobio`
- **città:** Cannobio
- **indirizzo:** Piazza Vittorio Emanuele III, 6, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cannobio-cannobio
- **sito:** https://www.hotelcannobio.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=1154775277059249002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cannobio-cannobio.it.html

### 21. Hotel Casa Arizzoli
- **id:** `6afbfdfe-6485-4721-a67d-2525be2dd8b9`
- **source:** onboarding
- **slug:** `hotel-casa-arizzoli-cannobio`
- **città:** Cannobio
- **indirizzo:** Via A. Giovanola, 92, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-arizzoli-cannobio
- **sito:** http://www.hotelcasaarizzoli.com/
- **Google Maps:** https://maps.google.com/?cid=8644949335449789481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-arizzoli-cannobio.it.html

### 22. Hotel del Fiume
- **id:** `7a69760a-f92d-4f07-bf9b-f6bdabc84553`
- **source:** onboarding
- **slug:** `hotel-del-fiume-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Darbedo, 26, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-fiume-cannobio
- **sito:** http://www.hoteldelfiume.net/
- **Google Maps:** https://maps.google.com/?cid=16441060062385377776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-fiume-cannobio.it.html

### 23. Hotel Elvezia
- **id:** `0c93936b-4e74-4641-b6ca-c0b69117430f`
- **source:** onboarding
- **slug:** `hotel-elvezia-agra`
- **città:** Cannobio
- **indirizzo:** Viale S. Carlo Borromeo, 4, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elvezia-agra
- **sito:** http://www.hotelelveziacannobio.com/
- **Google Maps:** https://maps.google.com/?cid=10075767480290838763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elvezia-agra.it.html

### 24. Hotel Villa delle Palme
- **id:** `e2b433f9-52ed-4bf4-b50d-41e83a556cd4`
- **source:** onboarding
- **slug:** `hotel-villa-delle-palme-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Darbedo, 12, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-delle-palme-cannobio
- **sito:** http://www.hotelvilladellepalme.eu/
- **Google Maps:** https://maps.google.com/?cid=15363487222693130732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-delle-palme-cannobio.it.html

### 25. Hotel Villa Palmira
- **id:** `edc03d14-0a03-4725-b7d4-76bb5d649964`
- **source:** onboarding
- **slug:** `hotel-villa-palmira-agra`
- **città:** Cannobio
- **indirizzo:** Via D. Uccelli, 24, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-palmira-agra
- **sito:** http://www.villapalmira.it/
- **Google Maps:** https://maps.google.com/?cid=2644992557454957457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-palmira-agra.it.html

### 26. Lakeview Cannobio Camping & Resort
- **id:** `f8e62b12-1fc1-4a75-b207-2601a1757a83`
- **source:** onboarding
- **slug:** `lakeview-cannobio-camping-resort-cannobio`
- **città:** Cannobio
- **indirizzo:** S.S. 34, Km 35, 400, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lakeview-cannobio-camping-resort-cannobio
- **sito:** https://lakeview.eu/
- **Google Maps:** https://maps.google.com/?cid=9224915228595471591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lakeview-cannobio-camping-resort-cannobio.it.html

### 27. Residence Villa Margherita
- **id:** `2243b12d-7bbc-4bb2-ba37-2a360ebbf7fa`
- **source:** onboarding
- **slug:** `residence-villa-margherita-agra`
- **città:** Cannobio
- **indirizzo:** Casali Darbedo, 2, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-margherita-agra
- **sito:** https://www.residencevillamargherita.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16885172750159323460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-margherita-agra.it.html

### 28. Residenza Cascina nel Bosco
- **id:** `7ca3d9b9-1ae7-49f9-9ff2-678ad9d08a8e`
- **source:** onboarding
- **slug:** `residenza-cascina-nel-bosco-cannobio`
- **città:** Cannobio
- **indirizzo:** Casali Cuserina, 34, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-cascina-nel-bosco-cannobio
- **sito:** http://www.cuserina.it/
- **Google Maps:** https://maps.google.com/?cid=11215567970140446955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-cascina-nel-bosco-cannobio.it.html

### 29. Rivalago Lounge Bar and B&B
- **id:** `f26ba876-da55-49a3-a29f-ba15c5976481`
- **source:** onboarding
- **slug:** `rivalago-lounge-bar-and-b-b-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Ceroni, 9, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rivalago-lounge-bar-and-b-b-cannobio
- **sito:** https://www.rivalago.eu/
- **Google Maps:** https://maps.google.com/?cid=13535933767139444287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rivalago-lounge-bar-and-b-b-cannobio.it.html

### 30. Solivonatural b&b
- **id:** `04917808-8d6d-46a5-b1bb-02b0cde946f3`
- **source:** onboarding
- **slug:** `solivonatural-b-b-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Casali Solivo, 2, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solivonatural-b-b-cannobio
- **sito:** https://amandastraveltips.com/solivonatural-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=6945899657637954953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solivonatural-b-b-cannobio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
