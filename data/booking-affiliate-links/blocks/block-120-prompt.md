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

## Batch 120 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Locanda di Bagnara
- **id:** `7d7eef4e-fefe-4da6-899d-2d32ef38c547`
- **source:** onboarding
- **slug:** `la-locanda-di-bagnara-bagnara-di-romagna`
- **città:** Bagnara di Romagna
- **indirizzo:** P.za Guglielmo Marconi, 10, 48010 Bagnara di Romagna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-bagnara-bagnara-di-romagna
- **sito:** http://www.locandabagnara.it/
- **Google Maps:** https://maps.google.com/?cid=16808343557888220219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-bagnara-bagnara-di-romagna.it.html

### 2. Agriturismo Spizzirò
- **id:** `b878630f-d0dc-499f-a76d-7e1b0c559f9c`
- **source:** onboarding
- **slug:** `agriturismo-spizziro-bagnaria`
- **città:** Bagnaria
- **indirizzo:** Località Spizzirò, 17, 27050 Bagnaria PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-spizziro-bagnaria
- **sito:** http://agriturismo-spizziro.org.es/
- **Google Maps:** https://maps.google.com/?cid=9438713049722094695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-spizziro-bagnaria.it.html

### 3. Il Fiorile
- **id:** `9f8a8baf-48c2-49a0-a429-901133da54d6`
- **source:** onboarding
- **slug:** `il-fiorile-bagnaria`
- **città:** Bagnaria
- **indirizzo:** S.da Nuova Per Cerreto, 4, 15060 Castel Dè Ratti AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fiorile-bagnaria
- **sito:** http://www.ilfiorile.com/
- **Google Maps:** https://maps.google.com/?cid=2986320439596047561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fiorile-bagnaria.it.html

### 4. AI QUATTRO SOLI
- **id:** `5c8f3453-2055-4b2d-a2ae-d4d1b0b5de40`
- **source:** onboarding
- **slug:** `ai-quattro-soli-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Località Michieli, 1, 33050 Privano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-quattro-soli-bagnaria-arsa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17460055116191879261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-quattro-soli-bagnaria-arsa.it.html

### 5. Albergo Ristorante alla Speranza
- **id:** `1e88d824-f741-41a3-afa4-ce10b7d4a9a9`
- **source:** onboarding
- **slug:** `albergo-ristorante-alla-speranza-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Via del Porto, 8, 33058 San Giorgio di Nogaro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alla-speranza-bagnaria-arsa
- **sito:** https://www.allasperanza.com/
- **Google Maps:** https://maps.google.com/?cid=18325140080804328808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alla-speranza-bagnaria-arsa.it.html

### 6. b&b alle agavi
- **id:** `7a98f8b9-b1bd-4120-a8d4-4c0936ac3f88`
- **source:** onboarding
- **slug:** `b-b-alle-agavi-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Via dei Molini, 1/1, 33050 Santa Maria la Longa UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alle-agavi-bagnaria-arsa
- **sito:** https://alleagavi024.my.canva.site/b-b-alle-agavi
- **Google Maps:** https://maps.google.com/?cid=9759734422246175845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alle-agavi-bagnaria-arsa.it.html

### 7. Hotel Vittoria
- **id:** `81cf3e85-1df1-4607-a69f-e257fd7cbbee`
- **source:** onboarding
- **slug:** `hotel-vittoria-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Piazza della Chiesa, 2, 33058 San Giorgio di Nogaro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-bagnaria-arsa
- **sito:** http://www.hotelvittoria-convivio.it/
- **Google Maps:** https://maps.google.com/?cid=6557939717087221875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-bagnaria-arsa.it.html

### 8. La Selce Farmhouse
- **id:** `5588fdf1-f714-45df-bc66-ac7823021d48`
- **source:** onboarding
- **slug:** `la-selce-farmhouse-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Via XXIV Maggio, 15, 33050 Bagnaria Arsa UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-selce-farmhouse-bagnaria-arsa
- **sito:** https://www.laselcefarmhouse.it/
- **Google Maps:** https://maps.google.com/?cid=1766768286607281839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-selce-farmhouse-bagnaria-arsa.it.html

### 9. Mulino delle Tolle
- **id:** `cccf6085-9e2b-44be-8d1f-f79bfc2a662d`
- **source:** onboarding
- **slug:** `mulino-delle-tolle-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Via Julia, 1, 33050 Bagnaria Arsa UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mulino-delle-tolle-bagnaria-arsa
- **sito:** https://www.mulinodelletolle.it/
- **Google Maps:** https://maps.google.com/?cid=230523618192578371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mulino-delle-tolle-bagnaria-arsa.it.html

### 10. San Giorgio Hotel
- **id:** `d72dac1f-b0e6-4e80-8392-a35435e6293c`
- **source:** onboarding
- **slug:** `san-giorgio-hotel-bagnaria-arsa`
- **città:** Bagnaria Arsa
- **indirizzo:** Via Marittima, 69, 33058 San Giorgio di Nogaro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giorgio-hotel-bagnaria-arsa
- **sito:** http://www.sangiorgiohotel.net/
- **Google Maps:** https://maps.google.com/?cid=2531777626136079416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giorgio-hotel-bagnaria-arsa.it.html

### 11. Del Peso Ristorante Hotel
- **id:** `08534806-0501-453b-a7c8-6bc4a71366d3`
- **source:** onboarding
- **slug:** `del-peso-ristorante-hotel-bagnasco`
- **città:** Bagnasco
- **indirizzo:** Via Angelo Nielli, N°12, 12080 San Michele Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/del-peso-ristorante-hotel-bagnasco
- **sito:** http://www.hoteldelpeso.it/
- **Google Maps:** https://maps.google.com/?cid=15070962232825639683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/del-peso-ristorante-hotel-bagnasco.it.html

### 12. Il giardino di San Martino
- **id:** `711a8211-9faa-4e51-9fda-d6f82238f7f1`
- **source:** onboarding
- **slug:** `il-giardino-di-san-martino-bagnasco`
- **città:** Bagnasco
- **indirizzo:** Fraz. Lignera Soprana 4, San Martino in, 12079 Lignera CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-san-martino-bagnasco
- **sito:** http://www.ilgiardinodisanmartino.com/
- **Google Maps:** https://maps.google.com/?cid=16093847341483996937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-san-martino-bagnasco.it.html

### 13. Le Ghie
- **id:** `5148356a-21ee-47bb-88e8-e8abe3d49da0`
- **source:** onboarding
- **slug:** `le-ghie-bagnasco`
- **città:** Bagnasco
- **indirizzo:** 12084 San Quintino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ghie-bagnasco
- **sito:** http://leghie.it/
- **Google Maps:** https://maps.google.com/?cid=18145876575696478481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ghie-bagnasco.it.html

### 14. Ristorante e Hotel Castagneto
- **id:** `150f06fc-3ee1-4fa6-8275-4217befbd4b8`
- **source:** onboarding
- **slug:** `ristorante-e-hotel-castagneto-bagnasco`
- **città:** Bagnasco
- **indirizzo:** Via Nazionale, 69, 12070 Pievetta CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-hotel-castagneto-bagnasco
- **sito:** https://m.facebook.com/AlbergoRistoranteAlCastagneto/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=17445300527907546165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-hotel-castagneto-bagnasco.it.html

### 15. AgriSpace LaTordela - Agriturismo La Tordela
- **id:** `7eee6aff-7a89-4714-806f-e7e277e34de8`
- **source:** onboarding
- **slug:** `agrispace-latordela-agriturismo-la-tordela-bagnatica`
- **città:** Bagnatica
- **indirizzo:** Via alla Torricella, 1, 24060 Torre de' Roveri BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrispace-latordela-agriturismo-la-tordela-bagnatica
- **sito:** http://www.agrispacelatordela.net/
- **Google Maps:** https://maps.google.com/?cid=517187808205199165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrispace-latordela-agriturismo-la-tordela-bagnatica.it.html

### 16. Airport Hotel Bergamo
- **id:** `a1a15249-b1a9-47da-aaf2-8cc06f82774d`
- **source:** onboarding
- **slug:** `airport-hotel-bergamo-bagnatica`
- **città:** Bagnatica
- **indirizzo:** Via Don Ubiali, 1, 24060 Bagnatica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airport-hotel-bergamo-bagnatica
- **sito:** https://www.airporthotelbg.it/it/home/
- **Google Maps:** https://maps.google.com/?cid=10904073974100848179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airport-hotel-bergamo-bagnatica.it.html

### 17. B&B Corte Seguini
- **id:** `46e131a9-98a9-41b4-8318-232f0ac59a9b`
- **source:** onboarding
- **slug:** `b-b-corte-seguini-bagnatica`
- **città:** Bagnatica
- **indirizzo:** Via Roma, 10, 24060 Bagnatica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-seguini-bagnatica
- **sito:** http://www.corteseguini.it/
- **Google Maps:** https://maps.google.com/?cid=16975943159860605269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-seguini-bagnatica.it.html

### 18. Дом
- **id:** `9bc23c07-d233-424b-bac9-035e56f6a5ba`
- **source:** onboarding
- **slug:** `struttura-bagnatica`
- **città:** Bagnatica
- **indirizzo:** Via Antonio Gramsci, 28, 24060 Bagnatica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/struttura-bagnatica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5018126681326541376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/struttura-bagnatica.it.html

### 19. Agriturismo La Torre
- **id:** `94f3676f-a9e1-49d3-9c2f-f6f6178aeb9f`
- **source:** onboarding
- **slug:** `agriturismo-la-torre-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** località La Torre, Fornoli, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-torre-bagni-di-lucca
- **sito:** http://www.latorreagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=4136698176705740512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-torre-bagni-di-lucca.it.html

### 20. Agriturismo Pian di Fiume
- **id:** `724b0067-0134-4705-84e5-2dba98924d34`
- **source:** onboarding
- **slug:** `agriturismo-pian-di-fiume-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Località Pian di Fiume, 20, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pian-di-fiume-bagni-di-lucca
- **sito:** http://www.piandifiume.it/
- **Google Maps:** https://maps.google.com/?cid=11228544507866672609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pian-di-fiume-bagni-di-lucca.it.html

### 21. Albergo Bridge
- **id:** `aac05cee-d820-4fdc-abb6-53ee296d53da`
- **source:** onboarding
- **slug:** `albergo-bridge-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Piazza Ponte a Serraglio, 5, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bridge-bagni-di-lucca
- **sito:** http://www.bridge-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=17964331647379423066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bridge-bagni-di-lucca.it.html

### 22. Beautiful Renovated 4-bed House in Bagni di Lucca
- **id:** `454004be-3278-4059-b913-59850f9c41b8`
- **source:** onboarding
- **slug:** `beautiful-renovated-4-bed-house-in-bagni-di-lucc-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Località Guzzano, 80, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beautiful-renovated-4-bed-house-in-bagni-di-lucc-bagni-di-lucca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6253498639298846054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beautiful-renovated-4-bed-house-in-bagni-di-lucc-bagni-di-lucca.it.html

### 23. Burlamacchi Villas
- **id:** `beae5090-61a3-47e7-900b-6fd0b9527c87`
- **source:** onboarding
- **slug:** `burlamacchi-villas-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via S. Francesco, 6, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/burlamacchi-villas-bagni-di-lucca
- **sito:** http://www.burlamacchivillas.it/
- **Google Maps:** https://maps.google.com/?cid=7142742057215715865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/burlamacchi-villas-bagni-di-lucca.it.html

### 24. Casa Prosperi
- **id:** `b0c731b4-0b1c-4659-8596-0051dd2698f7`
- **source:** onboarding
- **slug:** `casa-prosperi-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Riolo, Località Colletto 49, 55021 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-prosperi-bagni-di-lucca
- **sito:** https://francescastraveltips.com/casa-prosperi-bagni-di-lucca-italy
- **Google Maps:** https://maps.google.com/?cid=16133641579181777436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-prosperi-bagni-di-lucca.it.html

### 25. Casa Ulqini
- **id:** `3fa0ccf4-9fac-460e-8b46-b98c4de49b86`
- **source:** onboarding
- **slug:** `casa-ulqini-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via Lima, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ulqini-bagni-di-lucca
- **sito:** https://francescastraveltips.com/casa-ulqini-italy
- **Google Maps:** https://maps.google.com/?cid=14358220020571172563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ulqini-bagni-di-lucca.it.html

### 26. Hotel Pio X
- **id:** `d926a251-b713-4943-9417-f5e8aecb285c`
- **source:** onboarding
- **slug:** `hotel-pio-x-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** 55022 Bagni di Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pio-x-bagni-di-lucca
- **sito:** http://hotelpioxbagnidilucca.com.es/
- **Google Maps:** https://maps.google.com/?cid=13679297209536622692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pio-x-bagni-di-lucca.it.html

### 27. Hotel Ristorante Milano
- **id:** `ed8df5d1-1f3b-45c3-b918-70a34d3f7936`
- **source:** onboarding
- **slug:** `hotel-ristorante-milano-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via del Brennero, 8, 55023 Socciglia LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-milano-bagni-di-lucca
- **sito:** http://www.hotelmilanolucca.it/
- **Google Maps:** https://maps.google.com/?cid=11049923497895893702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-milano-bagni-di-lucca.it.html

### 28. Hotel Terme Bagni di Lucca
- **id:** `d32ab7f9-1130-4ed5-a0e5-6369cf954b1d`
- **source:** onboarding
- **slug:** `hotel-terme-bagni-di-lucca-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via del Paretaio, 1, 55021 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-bagni-di-lucca-bagni-di-lucca
- **sito:** https://www.terme-bagnidilucca.it/
- **Google Maps:** https://maps.google.com/?cid=2931865341025477783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-bagni-di-lucca-bagni-di-lucca.it.html

### 29. La Locanda Di Pio Di Leseanu Daniela C. S.A.S.
- **id:** `7aa6b536-4f0e-497a-84f3-f334de12a098`
- **source:** onboarding
- **slug:** `la-locanda-di-pio-di-leseanu-daniela-c-s-a-s-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via Selve, 15, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-pio-di-leseanu-daniela-c-s-a-s-bagni-di-lucca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9683916326214775583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-pio-di-leseanu-daniela-c-s-a-s-bagni-di-lucca.it.html

### 30. La Ninfa • Hotel & Ristorante
- **id:** `a7373e47-053e-4e99-a861-3eb977d2ee88`
- **source:** onboarding
- **slug:** `la-ninfa-hotel-ristorante-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via di Serraglia, 78, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ninfa-hotel-ristorante-bagni-di-lucca
- **sito:** https://www.laninfahotelristorante.com/
- **Google Maps:** https://maps.google.com/?cid=12419355046402854230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ninfa-hotel-ristorante-bagni-di-lucca.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
