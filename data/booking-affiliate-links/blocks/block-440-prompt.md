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

## Batch 440 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Da Angela
- **id:** `dec0de35-5453-4e35-a486-d15e704379b2`
- **source:** onboarding
- **slug:** `albergo-da-angela-luisago`
- **città:** Luisago
- **indirizzo:** Via Risorgimento, 28, 22070 Luisago CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-angela-luisago
- **sito:** http://www.albergodaangela.com/
- **Google Maps:** https://maps.google.com/?cid=4946497749653507221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-angela-luisago.it.html

### 2. B&B Casa Rosa
- **id:** `b769beb6-2d3b-4ac3-80c7-ac6247590aa3`
- **source:** onboarding
- **slug:** `b-b-casa-rosa-luisago`
- **città:** Luisago
- **indirizzo:** Via Parini, 8, 22070 Luisago CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-rosa-luisago
- **sito:** https://www.casarosacomo.com/
- **Google Maps:** https://maps.google.com/?cid=15691673895293528643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-rosa-luisago.it.html

### 3. Hotel Maria
- **id:** `ea72b703-5c7d-4723-bf6b-360ff1b2476d`
- **source:** onboarding
- **slug:** `hotel-maria-luisago`
- **città:** Luisago
- **indirizzo:** Via Risorgimento, 64, 22070 Luisago CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-luisago
- **sito:** http://www.hotelmariacomo.com/
- **Google Maps:** https://maps.google.com/?cid=1182022428975817700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-luisago.it.html

### 4. Agua Dorada boutique hotel
- **id:** `de4e5322-c95c-49a8-a035-9e4bf655c019`
- **source:** onboarding
- **slug:** `agua-dorada-boutique-hotel-lula`
- **città:** Lula
- **indirizzo:** Via Berlinguer, 7, 08020 Lula NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agua-dorada-boutique-hotel-lula
- **sito:** https://www.aguadorada.it/
- **Google Maps:** https://maps.google.com/?cid=4863686678698215225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agua-dorada-boutique-hotel-lula.it.html

### 5. Sa Corte Nova
- **id:** `f989064e-538a-4c55-ad09-d5dc8fcfe78b`
- **source:** onboarding
- **slug:** `sa-corte-nova-buddus`
- **città:** Lula
- **indirizzo:** Via Karl Marx, 10, 08020 Lula NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-corte-nova-buddus
- **sito:** http://www.sacortenova-it.it/
- **Google Maps:** https://maps.google.com/?cid=1934599260440822566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-corte-nova-buddus.it.html

### 6. Hotel Ristorante San Trano
- **id:** `1af6c558-9fe1-4561-b45d-68f8244a90e8`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-trano-luogosanto`
- **città:** Luogosanto
- **indirizzo:** Via Caprera, 19, 07020 Luogosanto OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-trano-luogosanto
- **sito:** http://www.hotelsantrano.com/
- **Google Maps:** https://maps.google.com/?cid=12543745844804078118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-trano-luogosanto.it.html

### 7. Home And Breakfast - La Madonnina -
- **id:** `b74ec745-cd3e-4038-8944-440f0d8c2078`
- **source:** onboarding
- **slug:** `home-and-breakfast-la-madonnina-bosisio-parini`
- **città:** Lurago d'Erba
- **indirizzo:** Via Giuseppe Garibaldi, 30, 22040 Lurago d'Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-and-breakfast-la-madonnina-bosisio-parini
- **sito:** https://www.home-and-breakfast.it/it/
- **Google Maps:** https://maps.google.com/?cid=4770724074322369858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-and-breakfast-la-madonnina-bosisio-parini.it.html

### 8. Hotel La Corte di Lurago
- **id:** `7bc511d6-8cb3-41b0-a595-b290c5d9f485`
- **source:** onboarding
- **slug:** `hotel-la-corte-di-lurago-lurago-d-erba`
- **città:** Lurago d'Erba
- **indirizzo:** Via Giuseppe Mazzini, 20, 22040 Lurago d'Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-corte-di-lurago-lurago-d-erba
- **sito:** https://www.lacortedilurago.com/it/albergo
- **Google Maps:** https://maps.google.com/?cid=9349709816401406496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-corte-di-lurago-lurago-d-erba.it.html

### 9. Saso’ - Casa di charme e relax
- **id:** `39a536ef-7690-4b70-9685-38fd1371c866`
- **source:** onboarding
- **slug:** `saso-casa-di-charme-e-relax-lurate-caccivio`
- **città:** Lurate Caccivio
- **indirizzo:** Via Sinigaglia, 33, 22075 Lurate Caccivio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/saso-casa-di-charme-e-relax-lurate-caccivio
- **sito:** https://sasocasadicharmeerelax.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=5925256624128683348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/saso-casa-di-charme-e-relax-lurate-caccivio.it.html

### 10. Hotel Cappuccetto Rosso
- **id:** `3123735a-a9d0-4e51-b2c6-33e04a6898b5`
- **source:** onboarding
- **slug:** `hotel-cappuccetto-rosso-lusciano`
- **città:** Lusciano
- **indirizzo:** Via Gramsci, 5, 81030 Lusciano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cappuccetto-rosso-lusciano
- **sito:** https://www.solocaserta.it/hotel/75-Hotel-Cappuccetto-Rosso-citta-Lusciano
- **Google Maps:** https://maps.google.com/?cid=15746032883945775951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cappuccetto-rosso-lusciano.it.html

### 11. MOTEL 24H
- **id:** `e6e756a0-3233-4494-a85f-12c8465b96f0`
- **source:** onboarding
- **slug:** `motel-24h-lusciano`
- **città:** Lusciano
- **indirizzo:** Viale della Libertà, 100, 81030 Lusciano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-24h-lusciano
- **sito:** https://www.hotelsitaloweb.com/motel-24h/
- **Google Maps:** https://maps.google.com/?cid=5059270806669844405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-24h-lusciano.it.html

### 12. La Marmotta
- **id:** `87ccb7e8-18c0-4f72-a566-ef857574d9f6`
- **source:** onboarding
- **slug:** `la-marmotta-bricherasio`
- **città:** Luserna
- **indirizzo:** Piazza Parrocchiale, 11, 10062 Luserna TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-marmotta-bricherasio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=225339229086872007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-marmotta-bricherasio.it.html

### 13. B&B Blu Lavanda
- **id:** `1c541021-64f7-42f1-9f65-4811157678c9`
- **source:** onboarding
- **slug:** `b-b-blu-lavanda-luserna-san-giovanni`
- **città:** Luserna San Giovanni
- **indirizzo:** V. T. Fuhrmann, 74, 10062 Luserna San Giovanni TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-blu-lavanda-luserna-san-giovanni
- **sito:** http://www.blulavanda.net/
- **Google Maps:** https://maps.google.com/?cid=1815322937387295826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-blu-lavanda-luserna-san-giovanni.it.html

### 14. Country house Casa Payer
- **id:** `aa00dbc9-3ac6-4c05-9c92-b5043af37778`
- **source:** onboarding
- **slug:** `country-house-casa-payer-luserna-san-giovanni`
- **città:** Luserna San Giovanni
- **indirizzo:** Località Payer, 1, 10062 Luserna San Giovanni TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-casa-payer-luserna-san-giovanni
- **sito:** https://www.casapayer.it/chi-siamo/
- **Google Maps:** https://maps.google.com/?cid=2515603581645146963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-casa-payer-luserna-san-giovanni.it.html

### 15. Villa Sarti
- **id:** `dac367c6-1c49-49b5-98aa-b3c591e4efb3`
- **source:** onboarding
- **slug:** `villa-sarti-luserna-san-giovanni`
- **città:** Luserna San Giovanni
- **indirizzo:** Via, Piazza Parrocchiale, 6, 10062 Luserna San Giovanni TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sarti-luserna-san-giovanni
- **sito:** https://joshrecommends.eu/villa-sarti-luserna-san-giovanni-italy
- **Google Maps:** https://maps.google.com/?cid=13168140701664157015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sarti-luserna-san-giovanni.it.html

### 16. Antico Borgo Brunelli
- **id:** `5b11829e-f2b7-4928-8231-9d846d4c2289`
- **source:** onboarding
- **slug:** `antico-borgo-brunelli-lusiana-conco`
- **città:** Lusiana Conco
- **indirizzo:** Contrà, Contrada Brunelli, 40, 36046 Lusiana Conco VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-brunelli-lusiana-conco
- **sito:** https://www.anticoborgobrunelli.it/
- **Google Maps:** https://maps.google.com/?cid=12869095551664232880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-brunelli-lusiana-conco.it.html

### 17. B&B Stella Alpina
- **id:** `e8686a1d-e217-4564-a7d0-c5aa8109ff9c`
- **source:** onboarding
- **slug:** `b-b-stella-alpina-lusiana-conco`
- **città:** Lusiana Conco
- **indirizzo:** Contrada Ciscati, 29-92, 36046 Lusiana Conco VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-alpina-lusiana-conco
- **sito:** https://stella-alpina-fontanelle.it/
- **Google Maps:** https://maps.google.com/?cid=12500522813782323421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-alpina-lusiana-conco.it.html

### 18. Trattoria Locanda Alla Rosa
- **id:** `0c0becc4-b828-495e-85b8-9abb15f050f7`
- **source:** onboarding
- **slug:** `trattoria-locanda-alla-rosa-lusiana-conco`
- **città:** Lusiana Conco
- **indirizzo:** Via Velo, 32, 36046 Lusiana Conco VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-locanda-alla-rosa-lusiana-conco
- **sito:** http://www.allarosa.it/
- **Google Maps:** https://maps.google.com/?cid=15240441474361918759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-locanda-alla-rosa-lusiana-conco.it.html

### 19. Agriturismo Pingitore
- **id:** `0d14f25a-23bb-4c27-9912-14d0933f1940`
- **source:** onboarding
- **slug:** `agriturismo-pingitore-luzzi`
- **città:** Luzzi
- **indirizzo:** Contrada marzi, 3, 87040 Luzzi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pingitore-luzzi
- **sito:** http://www.agriturismopingitore.com/
- **Google Maps:** https://maps.google.com/?cid=4989031559986797142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pingitore-luzzi.it.html

### 20. Grand Hôtel Des Terreaux
- **id:** `7fc3406c-1fba-49d8-be8f-069a39abe6f2`
- **source:** onboarding
- **slug:** `grand-hotel-des-terreaux-lyon`
- **città:** Lyon
- **indirizzo:** 16 Rue Lanterne, 69001 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-des-terreaux-lyon
- **sito:** http://www.hotel-lyon-grandhoteldesterreaux.fr/
- **Google Maps:** https://maps.google.com/?cid=10883465171846761471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-des-terreaux-lyon.it.html

### 21. Hotel de Bretagne
- **id:** `fbf48d4b-46f6-4794-9f6a-3ff28a488cf9`
- **source:** onboarding
- **slug:** `hotel-de-bretagne-lyon`
- **città:** Lyon
- **indirizzo:** 10 Rue Dubois, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-bretagne-lyon
- **sito:** https://debretagne.hotelyo.top/
- **Google Maps:** https://maps.google.com/?cid=7077432530256873402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-bretagne-lyon.it.html

### 22. Hôtel des Artistes
- **id:** `7dae37da-b3ad-46db-a5c2-72e635568cb6`
- **source:** onboarding
- **slug:** `hotel-des-artistes-lyon`
- **città:** Lyon
- **indirizzo:** 8 Rue Gaspard André, Pl. des Célestins, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-artistes-lyon
- **sito:** http://www.hotel-des-artistes.fr/
- **Google Maps:** https://maps.google.com/?cid=9092606184834130953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-artistes-lyon.it.html

### 23. Hôtel des Célestins
- **id:** `1d1a221d-9ff0-410d-bc5a-4f11da24aa75`
- **source:** onboarding
- **slug:** `hotel-des-celestins-lyon`
- **città:** Lyon
- **indirizzo:** 4 Rue des Archers, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-celestins-lyon
- **sito:** http://www.hotelcelestins.com/
- **Google Maps:** https://maps.google.com/?cid=988372548484152514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-celestins-lyon.it.html

### 24. Hôtel Fort St Laurent Lyon - Handwritten Collection
- **id:** `4386827f-db2e-4025-a5a4-c70e5d64c162`
- **source:** onboarding
- **slug:** `hotel-fort-st-laurent-lyon-handwritten-collectio-lyon`
- **città:** Lyon
- **indirizzo:** 1 Rue Bodin, Pl. Bellevue, 69001 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fort-st-laurent-lyon-handwritten-collectio-lyon
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=C1U0&merchantid=seo-maps-France-C1U0&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=4089226120568737342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fort-st-laurent-lyon-handwritten-collectio-lyon.it.html

### 25. Hôtel Maison Nô - Lyon
- **id:** `8e86ddc5-fb93-4b46-8f5b-e146b0a121cf`
- **source:** onboarding
- **slug:** `hotel-maison-no-lyon-lyon`
- **città:** Lyon
- **indirizzo:** 11 Rue du Bât d'Argent, 69001 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maison-no-lyon-lyon
- **sito:** https://www.maisonno.com/
- **Google Maps:** https://maps.google.com/?cid=9950117709657502529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maison-no-lyon-lyon.it.html

### 26. Hôtel Mercure Lyon Centre Beaux Arts
- **id:** `ecc8e324-18ee-439a-b9c7-8bc0fd18a2a0`
- **source:** onboarding
- **slug:** `hotel-mercure-lyon-centre-beaux-arts-lyon`
- **città:** Lyon
- **indirizzo:** 73-75 Rue du Président Édouard Herriot, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-lyon-centre-beaux-arts-lyon
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=2949&merchantid=seo-maps-FR-2949&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=17998540582144337286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-lyon-centre-beaux-arts-lyon.it.html

### 27. Hôtel Mercure Lyon Centre Château Perrache
- **id:** `3f136cb9-5805-4e34-bf0b-235e96d65e48`
- **source:** onboarding
- **slug:** `hotel-mercure-lyon-centre-chateau-perrache-lyon`
- **città:** Lyon
- **indirizzo:** Esplanade De La Gare, 12 Cr de Verdun Rambaud, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-lyon-centre-chateau-perrache-lyon
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=1292&merchantid=seo-maps-FR-1292&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=12183286992307903909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-lyon-centre-chateau-perrache-lyon.it.html

### 28. Hôtel Mercure Lyon Centre Plaza République
- **id:** `e411cc67-97da-4262-85a6-9e1beda83f4b`
- **source:** onboarding
- **slug:** `hotel-mercure-lyon-centre-plaza-republique-lyon`
- **città:** Lyon
- **indirizzo:** 5 Rue Jacques Stella, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-lyon-centre-plaza-republique-lyon
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=2951&merchantid=seo-maps-FR-2951&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=9064488613334305137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-lyon-centre-plaza-republique-lyon.it.html

### 29. Hôtel Mercure Lyon Centre Saxe Lafayette
- **id:** `1f3f0c56-25e9-43ea-84bf-d4853242f9ff`
- **source:** onboarding
- **slug:** `hotel-mercure-lyon-centre-saxe-lafayette-lyon`
- **città:** Lyon
- **indirizzo:** 29 Rue de Bonnel, 69003 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-lyon-centre-saxe-lafayette-lyon
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=2057&merchantid=seo-maps-FR-2057&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=511202079651398020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-lyon-centre-saxe-lafayette-lyon.it.html

### 30. Hôtel Première Classe Lyon Centre - Gare Part Dieu
- **id:** `0eb9cc16-25ce-421c-9656-979d3a7c1222`
- **source:** onboarding
- **slug:** `hotel-premiere-classe-lyon-centre-gare-part-dieu-lyon`
- **città:** Lyon
- **indirizzo:** 75 Bd Marius Vivier Merle, 69003 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-premiere-classe-lyon-centre-gare-part-dieu-lyon
- **sito:** https://lyon-centre-gare-part-dieu.premiereclasse.com/fr-fr/
- **Google Maps:** https://maps.google.com/?cid=11488371340963268654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-premiere-classe-lyon-centre-gare-part-dieu-lyon.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
