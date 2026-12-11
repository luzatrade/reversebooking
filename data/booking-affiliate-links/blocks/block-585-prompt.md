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

## Batch 585 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Corte Morea - Hotel - B&B - Ristorante
- **id:** `af4b73ac-eed4-4750-a28d-d54c84bd50e8`
- **source:** onboarding
- **slug:** `corte-morea-hotel-b-b-ristorante-sequals`
- **città:** Sequals
- **indirizzo:** Via della Roggia, 38, 33090 Sequals PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-morea-hotel-b-b-ristorante-sequals
- **sito:** http://www.cortemorea.it/
- **Google Maps:** https://maps.google.com/?cid=3122088770042503595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-morea-hotel-b-b-ristorante-sequals.it.html

### 2. CASA MORELLI | Boutique Hotel in Brianza
- **id:** `ab5994a6-9bed-4b9e-91ac-4c77b2be7f37`
- **source:** onboarding
- **slug:** `casa-morelli-boutique-hotel-in-brianza-seregno`
- **città:** Seregno
- **indirizzo:** Via Giuseppe Garibaldi, 35, 20831 Seregno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-morelli-boutique-hotel-in-brianza-seregno
- **sito:** https://casa-morelli.com/
- **Google Maps:** https://maps.google.com/?cid=13135152231796544566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-morelli-boutique-hotel-in-brianza-seregno.it.html

### 3. Corte Del Fuin
- **id:** `61610c46-a127-43e1-80f7-60bb202cbb6c`
- **source:** onboarding
- **slug:** `corte-del-fuin-cabiate`
- **città:** Seregno
- **indirizzo:** Via Fratelli Cairoli, 33, 20831 Seregno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-del-fuin-cabiate
- **sito:** http://www.cortedelfuin.it/
- **Google Maps:** https://maps.google.com/?cid=15559557022961724614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-del-fuin-cabiate.it.html

### 4. Doremi - Affittacamere
- **id:** `242946ab-8bab-4391-8b18-e0153655ef70`
- **source:** onboarding
- **slug:** `doremi-affittacamere-seregno`
- **città:** Seregno
- **indirizzo:** Piazza Prealpi, 10, 20831 Seregno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doremi-affittacamere-seregno
- **sito:** http://doremiheaven.it/
- **Google Maps:** https://maps.google.com/?cid=4039272369893448599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doremi-affittacamere-seregno.it.html

### 5. Hotel Biffi Srl
- **id:** `b640a8bd-8986-4b51-9a24-1143bec9727e`
- **source:** onboarding
- **slug:** `hotel-biffi-srl-carugo`
- **città:** Seregno
- **indirizzo:** Via Papa Giovanni XXIII, 16, 20831 Seregno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-biffi-srl-carugo
- **sito:** http://www.hotelbiffi.it/
- **Google Maps:** https://maps.google.com/?cid=3936820078670876579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-biffi-srl-carugo.it.html

### 6. "I Silos" Guest House
- **id:** `67a88765-f9b9-4efc-b319-34b93f93fca6`
- **source:** onboarding
- **slug:** `i-silos-guest-house-seriate`
- **città:** Seriate
- **indirizzo:** Via Dolomiti, 24, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-silos-guest-house-seriate
- **sito:** https://bandb-i-silos.wixsite.com/-i-silos--bergamo
- **Google Maps:** https://maps.google.com/?cid=15450365311731816685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-silos-guest-house-seriate.it.html

### 7. B&B Cozy Living
- **id:** `92229b37-2e64-49f0-b5fe-59b22ab8f565`
- **source:** onboarding
- **slug:** `b-b-cozy-living-seriate`
- **città:** Seriate
- **indirizzo:** Via Brusaporto, 54, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cozy-living-seriate
- **sito:** http://www.cozylivingbergamo.com/
- **Google Maps:** https://maps.google.com/?cid=2727254877451013226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cozy-living-seriate.it.html

### 8. B&B LUNA
- **id:** `99a41bb3-8c87-4bb3-8371-7885d61b3a9d`
- **source:** onboarding
- **slug:** `b-b-luna-seriate`
- **città:** Seriate
- **indirizzo:** Via Libertà, 1, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-seriate
- **sito:** http://www.bbluna.com/
- **Google Maps:** https://maps.google.com/?cid=2961457641731190348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-seriate.it.html

### 9. B&B Villa Giò
- **id:** `3a6ff717-61f2-4355-9478-dadfb5c72837`
- **source:** onboarding
- **slug:** `b-b-villa-gio-seriate`
- **città:** Seriate
- **indirizzo:** Via G.B. Moroni, 2, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-gio-seriate
- **sito:** http://www.villa-gio.com/
- **Google Maps:** https://maps.google.com/?cid=6311613805512353142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-gio-seriate.it.html

### 10. Foresteria Green House
- **id:** `cd4ff3e3-23df-47f0-b014-b15e33ffa376`
- **source:** onboarding
- **slug:** `foresteria-green-house-seriate`
- **città:** Seriate
- **indirizzo:** Via Fiume Adda, 12/a, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-green-house-seriate
- **sito:** https://www.foresteriagreenhouse.it/
- **Google Maps:** https://maps.google.com/?cid=2629863749230139915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-green-house-seriate.it.html

### 11. Hotel Ristorante Ponte Autostrada
- **id:** `b4c728b4-8e29-44d3-9449-df2d5bcb819e`
- **source:** onboarding
- **slug:** `hotel-ristorante-ponte-autostrada-seriate`
- **città:** Seriate
- **indirizzo:** Via Cassinone, 46, 24068 Seriate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ponte-autostrada-seriate
- **sito:** http://www.hotelponteautostrada.it/
- **Google Maps:** https://maps.google.com/?cid=5242969732832985987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ponte-autostrada-seriate.it.html

### 12. Albergo Ristorante Luisella
- **id:** `e07ce90b-2967-4cd1-a3c0-a57bd4291cdc`
- **source:** onboarding
- **slug:** `albergo-ristorante-luisella-serina`
- **città:** Serina
- **indirizzo:** Viale Europa, 12, 24017 Serina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-luisella-serina
- **sito:** https://www.albergoristoranteluisella.com/
- **Google Maps:** https://maps.google.com/?cid=15090976425103540596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-luisella-serina.it.html

### 13. Hotel Concordia
- **id:** `402ff66c-251e-42b5-9bb7-f77715e0f279`
- **source:** onboarding
- **slug:** `hotel-concordia-serina`
- **città:** Serina
- **indirizzo:** Piazza Umberto I, 2, 24017 Serina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concordia-serina
- **sito:** http://www.hotelconcordiaserina.it/
- **Google Maps:** https://maps.google.com/?cid=11238312178208979391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concordia-serina.it.html

### 14. Hotel Miramonti
- **id:** `aca81bbc-c6f6-4e65-b8e8-4789c9eda3f7`
- **source:** onboarding
- **slug:** `hotel-miramonti-serina`
- **città:** Serina
- **indirizzo:** Via Giuseppe Verdi, 2, 24017 Serina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-serina
- **sito:** https://hotel-miramonti.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=1418844866375513046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-serina.it.html

### 15. Hotel Moderno Restaurant di Cavagna
- **id:** `622c5137-e264-45c8-bebd-6a81af9e1237`
- **source:** onboarding
- **slug:** `hotel-moderno-restaurant-di-cavagna-serina`
- **città:** Serina
- **indirizzo:** Piazza Umberto I 1, 5, 24017 Serina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-restaurant-di-cavagna-serina
- **sito:** https://www.hotelmodernoserina.com/ristorante-hotel-moderno-serina
- **Google Maps:** https://maps.google.com/?cid=5818232762663491023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-restaurant-di-cavagna-serina.it.html

### 16. B&b Casicarillo 800
- **id:** `ed7c73bb-4e0a-4ead-89d6-6cc7198872cb`
- **source:** onboarding
- **slug:** `b-b-casicarillo-800-serino`
- **città:** Serino
- **indirizzo:** Vicolo Casicarillo, 34, 83028 Serino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casicarillo-800-serino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3655689063501952115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casicarillo-800-serino.it.html

### 17. Hotel Serino
- **id:** `da462327-28f0-4516-a30b-34b39232889c`
- **source:** onboarding
- **slug:** `hotel-serino-serino`
- **città:** Serino
- **indirizzo:** Via Terminio, 119, 83028 Serino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serino-serino
- **sito:** http://www.hotelserino.it/
- **Google Maps:** https://maps.google.com/?cid=6082777443404269683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serino-serino.it.html

### 18. Agriturismo Dell'Altopiano Serle
- **id:** `bfcdba25-6e1e-4d54-9ba2-6a64c27c73c4`
- **source:** onboarding
- **slug:** `agriturismo-dell-altopiano-serle-serle`
- **città:** Serle
- **indirizzo:** Via Carnevale, 11, 25080 Serle BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dell-altopiano-serle-serle
- **sito:** http://www.agriturismoaltopiano.com/
- **Google Maps:** https://maps.google.com/?cid=1579768539986753386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dell-altopiano-serle-serle.it.html

### 19. Hotel Principe Serrone
- **id:** `757617c6-dc10-45c7-a2e1-37000246a5ac`
- **source:** onboarding
- **slug:** `hotel-principe-serrone-sermoneta`
- **città:** Sermoneta
- **indirizzo:** Via del Serrone, 1, 04013 Sermoneta LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-serrone-sermoneta
- **sito:** http://www.hotelprincipeserrone.it/
- **Google Maps:** https://maps.google.com/?cid=407154495793893951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-serrone-sermoneta.it.html

### 20. Hotel Certosa
- **id:** `69892f18-276f-45c7-a276-b0632019d769`
- **source:** onboarding
- **slug:** `hotel-certosa-serra-san-bruno`
- **città:** Serra San Bruno
- **indirizzo:** Via Alfonso Scrivo, 4, 89822 Serra San Bruno VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-certosa-serra-san-bruno
- **sito:** http://www.hotelristorantecertosa.com/
- **Google Maps:** https://maps.google.com/?cid=9982612360435069646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-certosa-serra-san-bruno.it.html

### 21. Hotel Conte Ruggero
- **id:** `41f48b1c-34ea-4f6f-8238-bbb6b1ee5d46`
- **source:** onboarding
- **slug:** `hotel-conte-ruggero-serra-san-bruno`
- **città:** Serra San Bruno
- **indirizzo:** Via Tenente Bruno Pisani, 1, 89822 Serra San Bruno VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-conte-ruggero-serra-san-bruno
- **sito:** http://www.hotelbandbconteruggero.com/
- **Google Maps:** https://maps.google.com/?cid=4124615674068685747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-conte-ruggero-serra-san-bruno.it.html

### 22. Il Moscardino Country Resort
- **id:** `97ced5f6-ef22-446e-a6e5-a76b1fe5e283`
- **source:** onboarding
- **slug:** `il-moscardino-country-resort-bivongi`
- **città:** Serra San Bruno
- **indirizzo:** Via Alfonso Scrivo, 56, 89822 Serra San Bruno VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-moscardino-country-resort-bivongi
- **sito:** http://www.ilmoscardino.com/
- **Google Maps:** https://maps.google.com/?cid=12353782898520598084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-moscardino-country-resort-bivongi.it.html

### 23. IL Vicoletto
- **id:** `fc72a16b-ff57-40fb-b010-0b6669fb77bc`
- **source:** onboarding
- **slug:** `il-vicoletto-serra-san-bruno`
- **città:** Serra San Bruno
- **indirizzo:** Corso Umberto I, 37, 89822 Serra San Bruno VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicoletto-serra-san-bruno
- **sito:** http://www.ilvicolettoserrasanbruno.it/
- **Google Maps:** https://maps.google.com/?cid=3801093850801459792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicoletto-serra-san-bruno.it.html

### 24. Pasitea B&B Luxury
- **id:** `30a156e4-22da-4729-b127-81f617db23c1`
- **source:** onboarding
- **slug:** `pasitea-b-b-luxury-bivongi`
- **città:** Serra San Bruno
- **indirizzo:** Via Monsignor Tedeschi, 5, 89822 Serra San Bruno VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pasitea-b-b-luxury-bivongi
- **sito:** https://www.hotel-pasitea.it/
- **Google Maps:** https://maps.google.com/?cid=6791512409076648871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pasitea-b-b-luxury-bivongi.it.html

### 25. B&B Il Poggetto
- **id:** `d323b3c5-f31f-494e-a8f1-d5d1f711f4a5`
- **source:** onboarding
- **slug:** `b-b-il-poggetto-serra-sant-abbondio`
- **città:** Serra Sant'Abbondio
- **indirizzo:** Via Poggetto, 41, 61040 Serra Sant'Abbondio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggetto-serra-sant-abbondio
- **sito:** https://poggetto.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=16662708612687395197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggetto-serra-sant-abbondio.it.html

### 26. Guest House Dimora Fiorita
- **id:** `92d21ffb-c02f-4e60-ba8a-81a97153c644`
- **source:** onboarding
- **slug:** `guest-house-dimora-fiorita-serracapriola`
- **città:** Serracapriola
- **indirizzo:** Via Imbriani, 9, 71010 Serracapriola FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-dimora-fiorita-serracapriola
- **sito:** http://www.dimorafiorita.it/
- **Google Maps:** https://maps.google.com/?cid=5269974610672038671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-dimora-fiorita-serracapriola.it.html

### 27. Sicily Bike
- **id:** `ab922b8a-eece-4e76-b2ba-551bb0ec08f3`
- **source:** onboarding
- **slug:** `sicily-bike-serradifalco`
- **città:** Serradifalco
- **indirizzo:** Contrada Cusatino, n/n, 93010 Serradifalco CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicily-bike-serradifalco
- **sito:** http://www.sicilybike.it/
- **Google Maps:** https://maps.google.com/?cid=8088321890022036864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicily-bike-serradifalco.it.html

### 28. Il Boscareto Resort & Spa
- **id:** `5dc740d1-f3b9-41a7-8e0e-363a1d6f5496`
- **source:** onboarding
- **slug:** `il-boscareto-resort-spa-serralunga-d-alba`
- **città:** Serralunga d'Alba
- **indirizzo:** Via Roddino, 21, 12050 Serralunga d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-boscareto-resort-spa-serralunga-d-alba
- **sito:** http://www.ilboscaretoresort.it/
- **Google Maps:** https://maps.google.com/?cid=10338847579121994914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-boscareto-resort-spa-serralunga-d-alba.it.html

### 29. Donnicalia B&B - Bed & Bliss
- **id:** `fa9b5278-ded8-4da5-b9f6-97ca902ff232`
- **source:** onboarding
- **slug:** `donnicalia-b-b-bed-bliss-serramanna`
- **città:** Serramanna
- **indirizzo:** Viale Matteotti, 8A, 09038 Serramanna VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donnicalia-b-b-bed-bliss-serramanna
- **sito:** http://donnicalia.it/
- **Google Maps:** https://maps.google.com/?cid=15029499850887082453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donnicalia-b-b-bed-bliss-serramanna.it.html

### 30. Albergo Ristorante Da Lorè
- **id:** `eea56efe-29e7-446e-a7c6-52db11b7eb1b`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-lore-serrapetrona`
- **città:** Serrapetrona
- **indirizzo:** Via Nazionale, 34, 62020 Serrapetrona MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-lore-serrapetrona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4916645704170789281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-lore-serrapetrona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
