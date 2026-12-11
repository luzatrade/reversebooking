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

## Batch 443 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Excelsior Magenta
- **id:** `44c28616-4c73-4717-9057-cbf17caffb90`
- **source:** onboarding
- **slug:** `hotel-excelsior-magenta-magenta`
- **città:** Magenta
- **indirizzo:** Via Giovanni Cattaneo, 69, 20013 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-magenta-magenta
- **sito:** http://www.hotelexcelsiormagenta.it/
- **Google Maps:** https://maps.google.com/?cid=3472293567211711716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-magenta-magenta.it.html

### 2. Alla Torre del Barbarossa B&B
- **id:** `95eb0687-cef0-445b-a4b0-56c27e0a1904`
- **source:** onboarding
- **slug:** `alla-torre-del-barbarossa-b-b-abbadia-lariana`
- **città:** Maggiana
- **indirizzo:** Via della Torre di Federico, 3, 23826 Maggiana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-torre-del-barbarossa-b-b-abbadia-lariana
- **sito:** https://www.allatorredelbarbarossa.it/
- **Google Maps:** https://maps.google.com/?cid=3087632303297719140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-torre-del-barbarossa-b-b-abbadia-lariana.it.html

### 3. Le Colline di Maggiora
- **id:** `d61ccff7-d2f0-4995-9b3d-d565689164f6`
- **source:** onboarding
- **slug:** `le-colline-di-maggiora-maggiora`
- **città:** Maggiora
- **indirizzo:** Via dei Mille, 26, 28014 Maggiora NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colline-di-maggiora-maggiora
- **sito:** http://lecollinedimaggiora.com/
- **Google Maps:** https://maps.google.com/?cid=7649127478661592490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colline-di-maggiora-maggiora.it.html

### 4. Corte Buenavista Guest House
- **id:** `42ed036d-a999-4439-abb8-f4d135a091c6`
- **source:** onboarding
- **slug:** `corte-buenavista-guest-house-magliano-sabina`
- **città:** Magliano Sabina
- **indirizzo:** Vocabolo Chiorano, 12, 02046 Magliano Sabina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-buenavista-guest-house-magliano-sabina
- **sito:** http://www.cortebuenavista.it/
- **Google Maps:** https://maps.google.com/?cid=9899940626197867837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-buenavista-guest-house-magliano-sabina.it.html

### 5. Park Hotel Sabina
- **id:** `9ee13cb8-b16c-427d-bd5d-e1cb5340d626`
- **source:** onboarding
- **slug:** `park-hotel-sabina-calvi-dell-umbria`
- **città:** Magliano Sabina
- **indirizzo:** Via Flaminia km 65, 02046 Magliano Sabina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-sabina-calvi-dell-umbria
- **sito:** https://www.parkhotelsabina.com/
- **Google Maps:** https://maps.google.com/?cid=3496419720476131272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-sabina-calvi-dell-umbria.it.html

### 6. B&B del Benessere Beauty & Wellness
- **id:** `a7e8b47c-28a7-413b-8d53-9302789ce7ca`
- **source:** onboarding
- **slug:** `b-b-del-benessere-beauty-wellness-maglie`
- **città:** Maglie
- **indirizzo:** Via Gallipoli, 64, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-benessere-beauty-wellness-maglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10029551493170536912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-benessere-beauty-wellness-maglie.it.html

### 7. B&B Mediterraneo
- **id:** `dcd7ee03-2ecc-4032-9ed2-bd9e75eecf4d`
- **source:** onboarding
- **slug:** `b-b-mediterraneo-maglie`
- **città:** Maglie
- **indirizzo:** Via Martiri D'Otranto, 13, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mediterraneo-maglie
- **sito:** http://mediterraneo-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=15052789543073062892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mediterraneo-maglie.it.html

### 8. B&B Salento Vacanze
- **id:** `41e9f04e-3cdc-48a2-9e5e-af31925c3803`
- **source:** onboarding
- **slug:** `b-b-salento-vacanze-maglie`
- **città:** Maglie
- **indirizzo:** nr., Via F. Summonte, 10, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salento-vacanze-maglie
- **sito:** http://www.salento-vacanze.it/
- **Google Maps:** https://maps.google.com/?cid=9294062102930632395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salento-vacanze-maglie.it.html

### 9. Belami - Hotel Ristorante Cantina
- **id:** `47e58902-446b-4ae0-a0c4-8428c60bf2ca`
- **source:** onboarding
- **slug:** `belami-hotel-ristorante-cantina-maglie`
- **città:** Maglie
- **indirizzo:** Via Roma, 86, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belami-hotel-ristorante-cantina-maglie
- **sito:** http://www.hotelbelami.it/
- **Google Maps:** https://maps.google.com/?cid=3935123693286179385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belami-hotel-ristorante-cantina-maglie.it.html

### 10. Book and Bed
- **id:** `9587e5be-8e08-41f5-ab40-8fb86db29463`
- **source:** onboarding
- **slug:** `book-and-bed-maglie`
- **città:** Maglie
- **indirizzo:** Via Lubelli, 13, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/book-and-bed-maglie
- **sito:** http://maglie.com.es/
- **Google Maps:** https://maps.google.com/?cid=2360009587703089677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/book-and-bed-maglie.it.html

### 11. Corte Dei Granai Meeting & SPA - Raro Rooms Collection
- **id:** `abac9d2e-174b-4c0e-8cf5-b95be0e7db1d`
- **source:** onboarding
- **slug:** `corte-dei-granai-meeting-spa-raro-rooms-collecti-maglie`
- **città:** Maglie
- **indirizzo:** 479X+WRR, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-granai-meeting-spa-raro-rooms-collecti-maglie
- **sito:** https://www.cortedeigranai.it/
- **Google Maps:** https://maps.google.com/?cid=4947874571358314915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-granai-meeting-spa-raro-rooms-collecti-maglie.it.html

### 12. Dimore Nonna Ina
- **id:** `a2016f84-c0fe-4730-a474-f9f99bd73abb`
- **source:** onboarding
- **slug:** `dimore-nonna-ina-maglie`
- **città:** Maglie
- **indirizzo:** Via Giannotta, 16, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-nonna-ina-maglie
- **sito:** https://www.booking.com/hotel/it/dimore-nonna-ina.it.html
- **Google Maps:** https://maps.google.com/?cid=12931012327404138676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-nonna-ina-maglie.it.html

### 13. Giardino Frannicola
- **id:** `45436e7b-9bc5-4d56-bd81-76167a4f3295`
- **source:** onboarding
- **slug:** `giardino-frannicola-maglie`
- **città:** Maglie
- **indirizzo:** Antonio, Via A. Galati, 4, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-frannicola-maglie
- **sito:** http://www.giardinofrannicola.com/
- **Google Maps:** https://maps.google.com/?cid=4200642581302478651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-frannicola-maglie.it.html

### 14. Hotel Corte dei Francesi
- **id:** `2c339223-9a09-4453-aff1-377e23b2f094`
- **source:** onboarding
- **slug:** `hotel-corte-dei-francesi-maglie`
- **città:** Maglie
- **indirizzo:** Via Roma, 138, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corte-dei-francesi-maglie
- **sito:** http://www.cortedeifrancesi.it/
- **Google Maps:** https://maps.google.com/?cid=18351507624948794242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corte-dei-francesi-maglie.it.html

### 15. Hotel Rodia Salento
- **id:** `b304ba00-5257-404a-8b23-7323170cc9bc`
- **source:** onboarding
- **slug:** `hotel-rodia-salento-maglie`
- **città:** Maglie
- **indirizzo:** Via Vittorio Emanuele, 19, 73024 Maglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rodia-salento-maglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8462428403843237030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rodia-salento-maglie.it.html

### 16. La Piazzetta B&B
- **id:** `1d62ff13-1c60-4126-a063-0b8692c6cd12`
- **source:** onboarding
- **slug:** `la-piazzetta-b-b-carisio`
- **città:** Magnano
- **indirizzo:** Via Roma, 14, 13887 Magnano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-b-b-carisio
- **sito:** http://www.piazzettadimagnano.com/
- **Google Maps:** https://maps.google.com/?cid=15819529562547037734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-b-b-carisio.it.html

### 17. La Robinera
- **id:** `aed843c4-f465-46f0-b2ce-9774ae63b429`
- **source:** onboarding
- **slug:** `la-robinera-magnano`
- **città:** Magnano
- **indirizzo:** 13887 Magnano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-robinera-magnano
- **sito:** https://timothylovestotravel.com/la-robinera-italy
- **Google Maps:** https://maps.google.com/?cid=13674978098639131831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-robinera-magnano.it.html

### 18. La Tinaia Country House Bed & Board
- **id:** `bc6b872b-4e2f-4a7f-b47c-52f76bd0e056`
- **source:** onboarding
- **slug:** `la-tinaia-country-house-bed-board-magomadas`
- **città:** Magomadas
- **indirizzo:** località Turudas, 08010 Magomadas OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tinaia-country-house-bed-board-magomadas
- **sito:** http://www.latinaia.eu/
- **Google Maps:** https://maps.google.com/?cid=14678023204630034328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tinaia-country-house-bed-board-magomadas.it.html

### 19. Bed & Breakfast Dei Laghi
- **id:** `0f971efc-6dff-4ef8-9f5a-9926a6b32a97`
- **source:** onboarding
- **slug:** `bed-breakfast-dei-laghi-magreglio`
- **città:** Magreglio
- **indirizzo:** Via Giuseppe Garibaldi, 20, 22030 Magreglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-dei-laghi-magreglio
- **sito:** http://www.deilaghi.com/
- **Google Maps:** https://maps.google.com/?cid=14042744386024834716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-dei-laghi-magreglio.it.html

### 20. Bed&Bike Ghisallo
- **id:** `3213b1f7-b0a5-48cb-b5c7-6dde2404883a`
- **source:** onboarding
- **slug:** `bed-bike-ghisallo-magreglio`
- **città:** Magreglio
- **indirizzo:** V. Milano, 54, 22030 Magreglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bike-ghisallo-magreglio
- **sito:** https://bedbike-ghisallo.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=6042810727596536328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bike-ghisallo-magreglio.it.html

### 21. Hotel Il Nibbio
- **id:** `50d06c7a-90ff-48b2-b826-dc817fdbe4f3`
- **source:** onboarding
- **slug:** `hotel-il-nibbio-magreglio`
- **città:** Magreglio
- **indirizzo:** Via Adua, 13, 22030 Magreglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-nibbio-magreglio
- **sito:** http://www.hotelilnibbio.it/
- **Google Maps:** https://maps.google.com/?cid=12145031145332178498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-nibbio-magreglio.it.html

### 22. Villa Costanza
- **id:** `42dfe2ad-3f9d-41ca-ad0d-fca7afd9c1ac`
- **source:** onboarding
- **slug:** `villa-costanza-magreglio`
- **città:** Magreglio
- **indirizzo:** V. Milano, 40, 22030 Magreglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-costanza-magreglio
- **sito:** https://air.tl/MzrjMcpS
- **Google Maps:** https://maps.google.com/?cid=11246163774063743253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-costanza-magreglio.it.html

### 23. Agriturismo Costantino
- **id:** `d172d314-1bac-4d44-8b3a-159be3b83709`
- **source:** onboarding
- **slug:** `agriturismo-costantino-maida`
- **città:** Maida
- **indirizzo:** Localita Donnantonio, 88025 Maida CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costantino-maida
- **sito:** http://www.agriturismocostantino.it/
- **Google Maps:** https://maps.google.com/?cid=7809268151363080236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costantino-maida.it.html

### 24. Hotel La Torre
- **id:** `2833e3c3-1f16-404e-a097-0db6cee0dfbc`
- **source:** onboarding
- **slug:** `hotel-la-torre-maiolati-spontini`
- **città:** Maiolati Spontini
- **indirizzo:** Via Montecarottese, 4, 60030 Maiolati Spontini AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-torre-maiolati-spontini
- **sito:** http://www.latorrehotel.com/
- **Google Maps:** https://maps.google.com/?cid=13925421090495443540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-torre-maiolati-spontini.it.html

### 25. Hotel San Francesco
- **id:** `62e0f9a5-bdb0-4a84-845e-c9f6d6e68bfb`
- **source:** onboarding
- **slug:** `hotel-san-francesco-maiori`
- **città:** Maiori
- **indirizzo:** Via Santa Tecla, 54, 84010 Maiori SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-francesco-maiori
- **sito:** http://www.hotel-sanfrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=12448120385339296483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-francesco-maiori.it.html

### 26. Albergo Ristorante Pizzeria Bar Dal Asìn
- **id:** `19148af9-e121-4a91-a7b0-068b8befc3c7`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-bar-dal-asin-majano`
- **città:** Majano
- **indirizzo:** Via Ciro di Pers, 63, 33030 Majano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-bar-dal-asin-majano
- **sito:** http://www.dalasin.it/
- **Google Maps:** https://maps.google.com/?cid=9969654232749406056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-bar-dal-asin-majano.it.html

### 27. Bihotel
- **id:** `ffad8dc5-5b3f-4012-a522-285bcf4401c3`
- **source:** onboarding
- **slug:** `bihotel-majano`
- **città:** Majano
- **indirizzo:** Via Carnia, 22, Via Osoppo, 18, 33030 Majano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bihotel-majano
- **sito:** https://www.bihotel.it/
- **Google Maps:** https://maps.google.com/?cid=10397324654287108881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bihotel-majano.it.html

### 28. B&B Dolce Vita
- **id:** `0177fd9d-cadd-4e09-8998-1e77d747b4db`
- **source:** onboarding
- **slug:** `b-b-dolce-vita-malalbergo`
- **città:** Malalbergo
- **indirizzo:** Via Scalone, 1, 40051 Malalbergo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolce-vita-malalbergo
- **sito:** https://beb.it/dolcevita
- **Google Maps:** https://maps.google.com/?cid=152250952578903004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolce-vita-malalbergo.it.html

### 29. Baitone Alpino Nature Village
- **id:** `a0f48365-4e2d-45c8-a9e1-8201867332ba`
- **source:** onboarding
- **slug:** `baitone-alpino-nature-village-avio`
- **città:** Malcesine
- **indirizzo:** Via Gardesana, 516, 37018 Malcesine VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baitone-alpino-nature-village-avio
- **sito:** https://www.baitonealpino.com/it
- **Google Maps:** https://maps.google.com/?cid=5802613967528483124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baitone-alpino-nature-village-avio.it.html

### 30. Albergo Panorama
- **id:** `90050a64-ba0b-4138-b73d-dd61d3f56119`
- **source:** onboarding
- **slug:** `albergo-panorama-malesco`
- **città:** Malesco
- **indirizzo:** Via per Re, 25, 28854 Malesco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-panorama-malesco
- **sito:** https://albergopanorama.eu/
- **Google Maps:** https://maps.google.com/?cid=11865634178586016304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-panorama-malesco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
