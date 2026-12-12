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

## Batch 477 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Morimondo
- **id:** `6c1907e7-5c15-45d1-b7bb-ba1544d58f7f`
- **source:** onboarding
- **slug:** `hotel-morimondo-morimondo`
- **città:** Morimondo
- **indirizzo:** Corte dei Cistercensi, 6, 20081 Morimondo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-morimondo-morimondo
- **sito:** http://www.hotelmorimondo.com/
- **Google Maps:** https://maps.google.com/?cid=3727452859135833679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-morimondo-morimondo.it.html

### 2. Villa Benice
- **id:** `491a2f4a-9214-4512-9bf4-be376df2a9a7`
- **source:** onboarding
- **slug:** `villa-benice-morino`
- **città:** Morino
- **indirizzo:** Via Brecciose, 67050 Morino AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-benice-morino
- **sito:** http://www.villabenice.com/
- **Google Maps:** https://maps.google.com/?cid=9692276596385180380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-benice-morino.it.html

### 3. ConfineDeiSanti B&B
- **id:** `293715bf-2fc6-4dbd-b011-12da1db7f591`
- **source:** onboarding
- **slug:** `confinedeisanti-b-b-moriondo-torinese`
- **città:** Moriondo Torinese
- **indirizzo:** Via Lovencito, 6/a, 10020 Moriondo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confinedeisanti-b-b-moriondo-torinese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12860470376125048511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confinedeisanti-b-b-moriondo-torinese.it.html

### 4. Agriturismo “Veritas” Bed & Wine
- **id:** `746018a8-628a-4ba2-b988-020116e52215`
- **source:** onboarding
- **slug:** `agriturismo-veritas-bed-wine-mornese`
- **città:** Mornese
- **indirizzo:** Circonvallazione Alfio Lamanna, 15075 Mornese AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-veritas-bed-wine-mornese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9954109037875878680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-veritas-bed-wine-mornese.it.html

### 5. B&B Il Campo dei Papaveri
- **id:** `627e19ff-6b99-4835-a8c5-8b4078698797`
- **source:** onboarding
- **slug:** `b-b-il-campo-dei-papaveri-mornese`
- **città:** Mornese
- **indirizzo:** Via Andrea Doria, 18, 15075 Mornese AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-campo-dei-papaveri-mornese
- **sito:** https://beb.it/ilcampodeipapaveri
- **Google Maps:** https://maps.google.com/?cid=11551568870530045939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-campo-dei-papaveri-mornese.it.html

### 6. Nel Caruggio - B&B
- **id:** `2cc41d25-bb5a-4845-9810-4448eff5ae1b`
- **source:** onboarding
- **slug:** `nel-caruggio-b-b-mornese`
- **città:** Mornese
- **indirizzo:** Via Benso Domenico, 19, 15075 Mornese AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-caruggio-b-b-mornese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15205386915388619360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-caruggio-b-b-mornese.it.html

### 7. La Tana Delle Lepri
- **id:** `25f0c164-e72d-49c6-a3e8-e789691d99c7`
- **source:** onboarding
- **slug:** `la-tana-delle-lepri-carpineto-romano`
- **città:** Morolo
- **indirizzo:** SP11, 71/B, 03017 Morolo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-delle-lepri-carpineto-romano
- **sito:** https://elifrecommends.eu/la-tana-delle-lepri-italy
- **Google Maps:** https://maps.google.com/?cid=3009074266791318449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-delle-lepri-carpineto-romano.it.html

### 8. B&B I Tre Ulivi
- **id:** `cf706efb-f095-4b59-8cc8-5dace9dd1a61`
- **source:** onboarding
- **slug:** `b-b-i-tre-ulivi-morro-d-oro`
- **città:** Morro d'Oro
- **indirizzo:** Via Santa Maria di Propezzano, 36, 64020 Morro d'Oro TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-tre-ulivi-morro-d-oro
- **sito:** https://www.itreulivi.it/
- **Google Maps:** https://maps.google.com/?cid=16294585593384911150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-tre-ulivi-morro-d-oro.it.html

### 9. Agriturismo La Rossa
- **id:** `deb199cc-bc40-4cf1-8170-6e9bdb039564`
- **source:** onboarding
- **slug:** `agriturismo-la-rossa-morsasco`
- **città:** Morsasco
- **indirizzo:** Strada per Cremolino, 15, 15010 Morsasco AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-rossa-morsasco
- **sito:** http://www.quellidellarossa.it/
- **Google Maps:** https://maps.google.com/?cid=3284756207407627974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-rossa-morsasco.it.html

### 10. ALBERGO BOTTALA
- **id:** `51db10df-f940-46fa-a211-62b17f971664`
- **source:** onboarding
- **slug:** `albergo-bottala-borgolavezzaro`
- **città:** Mortara
- **indirizzo:** 27036 Mortara PV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bottala-borgolavezzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11132298743260732795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bottala-borgolavezzaro.it.html

### 11. Foresteria Lombarda Re Artù
- **id:** `3c29b01b-cc62-400b-b461-0cb8fd61a529`
- **source:** onboarding
- **slug:** `foresteria-lombarda-re-artu-borgolavezzaro`
- **città:** Mortara
- **indirizzo:** Contrada della Torre, 11, 27036 Mortara PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-lombarda-re-artu-borgolavezzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5084808316838913383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-lombarda-re-artu-borgolavezzaro.it.html

### 12. Locanda Trento
- **id:** `af817430-bda5-4ab2-8a11-a956ee8b0ee7`
- **source:** onboarding
- **slug:** `locanda-trento-mortara`
- **città:** Mortara
- **indirizzo:** Via Trento, 12, 27036 Mortara PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-trento-mortara
- **sito:** http://www.alloggiotrento.it/
- **Google Maps:** https://maps.google.com/?cid=1172778577537366270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-trento-mortara.it.html

### 13. Agriturismo Al Buttasella
- **id:** `62e1f865-4de4-4bcb-b74d-62e3654ca357`
- **source:** onboarding
- **slug:** `agriturismo-al-buttasella-mortegliano`
- **città:** Mortegliano
- **indirizzo:** Via Chiasottis, 8, 33050 Mortegliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-buttasella-mortegliano
- **sito:** https://albuttasella.com/
- **Google Maps:** https://maps.google.com/?cid=8149108015939539704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-buttasella-mortegliano.it.html

### 14. La Blave Rooms
- **id:** `d87650df-8681-4432-8586-48bb30966961`
- **source:** onboarding
- **slug:** `la-blave-rooms-mortegliano`
- **città:** Mortegliano
- **indirizzo:** Via Udine, 24, 33050 Mortegliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-blave-rooms-mortegliano
- **sito:** https://lablaverooms.it/
- **Google Maps:** https://maps.google.com/?cid=6360891736711211100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-blave-rooms-mortegliano.it.html

### 15. Trattoria Albergo da Nando Mortegliano
- **id:** `0fe15eab-bba7-469e-8e08-fa5bbbae703a`
- **source:** onboarding
- **slug:** `trattoria-albergo-da-nando-mortegliano-mortegliano`
- **città:** Mortegliano
- **indirizzo:** Via Divisione Julia, 14, 33050 Mortegliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-albergo-da-nando-mortegliano-mortegliano
- **sito:** http://www.danando.it/
- **Google Maps:** https://maps.google.com/?cid=10339914581008364958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-albergo-da-nando-mortegliano-mortegliano.it.html

### 16. Trattoria Locanda Ai Tre Amici
- **id:** `2b2b5140-1580-414f-afef-2619df7c1b77`
- **source:** onboarding
- **slug:** `trattoria-locanda-ai-tre-amici-mortegliano`
- **città:** Mortegliano
- **indirizzo:** Via Cavour, 23, 33050 Mortegliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-locanda-ai-tre-amici-mortegliano
- **sito:** http://www.aitreamici.com/
- **Google Maps:** https://maps.google.com/?cid=11754105997974433357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-locanda-ai-tre-amici-mortegliano.it.html

### 17. B & b La Genzianella - Morterone
- **id:** `284c4496-4e0d-411d-8f05-91abb0a284aa`
- **source:** onboarding
- **slug:** `b-b-la-genzianella-morterone-brumano`
- **città:** Morterone
- **indirizzo:** Localita` Medalunga, 2, 23811 Morterone LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-genzianella-morterone-brumano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10452725341985667099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-genzianella-morterone-brumano.it.html

### 18. Agriturismo Chioso di Sotto
- **id:** `0f50942b-c8a9-486d-a508-f6b707aa6bef`
- **source:** onboarding
- **slug:** `agriturismo-chioso-di-sotto-bertonico`
- **città:** Moscazzano
- **indirizzo:** Via Roma, 34, 26010 Moscazzano CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-chioso-di-sotto-bertonico
- **sito:** https://chiosodisotto.it/
- **Google Maps:** https://maps.google.com/?cid=9834910634690340950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-chioso-di-sotto-bertonico.it.html

### 19. Hotel La Corte San Lorenzo
- **id:** `c3838385-49de-45c1-aef3-d9108063eef2`
- **source:** onboarding
- **slug:** `hotel-la-corte-san-lorenzo-abbadia-cerreto`
- **città:** Moscazzano
- **indirizzo:** Str. delle Colombare, 16, 26010 Moscazzano (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-corte-san-lorenzo-abbadia-cerreto
- **sito:** https://www.lacortesanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=6391443761531759295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-corte-san-lorenzo-abbadia-cerreto.it.html

### 20. Breaking Business Hotel
- **id:** `5121e1f5-5ed2-4d3d-8834-d23d587b0491`
- **source:** onboarding
- **slug:** `breaking-business-hotel-mosciano-sant-angelo`
- **città:** Mosciano Sant'Angelo
- **indirizzo:** Via Italia, 64023 Mosciano Sant'Angelo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/breaking-business-hotel-mosciano-sant-angelo
- **sito:** https://www.breakinghotel.com/
- **Google Maps:** https://maps.google.com/?cid=7454754417425241650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/breaking-business-hotel-mosciano-sant-angelo.it.html

### 21. Castello di Petecciano Ristorante B&B - Eventi
- **id:** `15d66fd8-0bc3-4562-9081-7624ab6c6d96`
- **source:** onboarding
- **slug:** `castello-di-petecciano-ristorante-b-b-eventi-mosciano-sant-angelo`
- **città:** Mosciano Sant'Angelo
- **indirizzo:** Via Santa Maria Assunta, 45, 64023 Mosciano Sant'Angelo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-petecciano-ristorante-b-b-eventi-mosciano-sant-angelo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11185403794857130439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-petecciano-ristorante-b-b-eventi-mosciano-sant-angelo.it.html

### 22. Villa Monaco
- **id:** `2ee4985c-a25a-4cfd-b384-226b5bf54942`
- **source:** onboarding
- **slug:** `villa-monaco-mosciano-sant-angelo`
- **città:** Mosciano Sant'Angelo
- **indirizzo:** Via S. Pertini, 34, 64023 Mosciano Sant'Angelo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-monaco-mosciano-sant-angelo
- **sito:** https://villamonaco.it/
- **Google Maps:** https://maps.google.com/?cid=16099098302198179410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-monaco-mosciano-sant-angelo.it.html

### 23. Agriturismo Terrapia
- **id:** `578030fa-5aad-4681-b228-9c757709163f`
- **source:** onboarding
- **slug:** `agriturismo-terrapia-moscufo`
- **città:** Moscufo
- **indirizzo:** Cda tavolaro, 65010 Moscufo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terrapia-moscufo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11716988915700591220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terrapia-moscufo.it.html

### 24. Casa Ottavia
- **id:** `44919986-fd47-4b25-9d9e-cd3e3f72775e`
- **source:** onboarding
- **slug:** `casa-ottavia-mossa`
- **città:** Mossa
- **indirizzo:** Via Stazione, 17, 34070 Mossa GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ottavia-mossa
- **sito:** https://casa-ottavia.com/
- **Google Maps:** https://maps.google.com/?cid=6235218138730912243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ottavia-mossa.it.html

### 25. Casale Romano eco hotel
- **id:** `641449f7-8a93-4065-8699-a65abcaa4a1f`
- **source:** onboarding
- **slug:** `casale-romano-eco-hotel-castiglione-di-sicilia`
- **città:** Motta Camastra
- **indirizzo:** ss 185 km 55, 6, 98030 Motta Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-romano-eco-hotel-castiglione-di-sicilia
- **sito:** https://www.casaleromano.it/
- **Google Maps:** https://maps.google.com/?cid=2707583862334919200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-romano-eco-hotel-castiglione-di-sicilia.it.html

### 26. Dragonfly affittacamere
- **id:** `fa77ff97-7a8f-4a2b-a13c-736989bfac0f`
- **source:** onboarding
- **slug:** `dragonfly-affittacamere-motta-montecorvino`
- **città:** Motta Montecorvino
- **indirizzo:** Via G. Leopardi, 2, 71030 Motta Montecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dragonfly-affittacamere-motta-montecorvino
- **sito:** https://www.instagram.com/dragonfly_affittacamere/
- **Google Maps:** https://maps.google.com/?cid=1360067676548417842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dragonfly-affittacamere-motta-montecorvino.it.html

### 27. Petitti Maison
- **id:** `75971f50-7cd0-409e-a9e2-e293206fbe49`
- **source:** onboarding
- **slug:** `petitti-maison-motta-montecorvino`
- **città:** Motta Montecorvino
- **indirizzo:** Via Giuseppe Garibaldi, 71030 Motta Montecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petitti-maison-motta-montecorvino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10365677721231912799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petitti-maison-motta-montecorvino.it.html

### 28. Aura Club - Valle degli Ulivi
- **id:** `820d3ab4-1e62-4c01-b8ce-ee66862c1961`
- **source:** onboarding
- **slug:** `aura-club-valle-degli-ulivi-motta-sant-anastasia`
- **città:** Motta Sant'Anastasia
- **indirizzo:** Via Andrea Caponnetto, 13, 95040 Motta Sant'Anastasia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aura-club-valle-degli-ulivi-motta-sant-anastasia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17627548866300262717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aura-club-valle-degli-ulivi-motta-sant-anastasia.it.html

### 29. La terrazza sull'Etna Affitto breve
- **id:** `b05ac5c7-febe-4afe-a580-c1eef864b8ee`
- **source:** onboarding
- **slug:** `la-terrazza-sull-etna-affitto-breve-motta-sant-anastasia`
- **città:** Motta Sant'Anastasia
- **indirizzo:** Contrada Monzello Di Cuti, 95040 Motta Sant'Anastasia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sull-etna-affitto-breve-motta-sant-anastasia
- **sito:** https://www.laterrazzasulletna.it/
- **Google Maps:** https://maps.google.com/?cid=8769941845544628669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sull-etna-affitto-breve-motta-sant-anastasia.it.html

### 30. Motta Palace Apartments & Rooms
- **id:** `4095f6e0-c1d6-4055-bbd3-66c4e2624f22`
- **source:** onboarding
- **slug:** `motta-palace-apartments-rooms-motta-sant-anastasia`
- **città:** Motta Sant'Anastasia
- **indirizzo:** Via Vittorio Emanuele, 186, 95062 Motta Sant'Anastasia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motta-palace-apartments-rooms-motta-sant-anastasia
- **sito:** https://www.mottapalace.com/
- **Google Maps:** https://maps.google.com/?cid=5640657266349517229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motta-palace-apartments-rooms-motta-sant-anastasia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
