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

## Batch 614 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda La Guienda
- **id:** `7b9f0d8d-13e7-41d0-9c67-025d7226d4db`
- **source:** onboarding
- **slug:** `locanda-la-guienda-torre-canavese`
- **città:** Torre Canavese
- **indirizzo:** Via S. Grato, 15, 10010 Torre Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-guienda-torre-canavese
- **sito:** https://www.locandalaguienda.it/
- **Google Maps:** https://maps.google.com/?cid=2715483718813855239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-guienda-torre-canavese.it.html

### 2. Crazy Love
- **id:** `cec99147-b598-45fd-9720-a9ceb7820373`
- **source:** onboarding
- **slug:** `crazy-love-arcade`
- **città:** Torre del Greco
- **indirizzo:** Via Circonvallazione, 83, 80059 Torre del Greco NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crazy-love-arcade
- **sito:** https://crazylovelh.it/
- **Google Maps:** https://maps.google.com/?cid=14469788199102122074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crazy-love-arcade.it.html

### 3. Palazzo Barbò
- **id:** `c8bc9096-a634-4549-a0e4-ad636a5a15a1`
- **source:** onboarding
- **slug:** `palazzo-barbo-torre-pallavicina`
- **città:** Torre Pallavicina
- **indirizzo:** Via San Rocco, 3, 24050 Torre Pallavicina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-barbo-torre-pallavicina
- **sito:** http://www.palazzobarbo.com/
- **Google Maps:** https://maps.google.com/?cid=14483593758890202209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-barbo-torre-pallavicina.it.html

### 4. B&B Becco di luna
- **id:** `a4b5d867-4c5d-46f8-8224-cac28a8b9f68`
- **source:** onboarding
- **slug:** `b-b-becco-di-luna-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** via Cianrama, 7, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-becco-di-luna-torre-pellice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8533768633007870556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-becco-di-luna-torre-pellice.it.html

### 5. B&B La Draio
- **id:** `a09b8622-f3fa-4934-9f44-bca0112995d3`
- **source:** onboarding
- **slug:** `b-b-la-draio-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** via Tagliaretto,13, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-draio-torre-pellice
- **sito:** http://www.bbladraio.it/
- **Google Maps:** https://maps.google.com/?cid=8952424180394350020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-draio-torre-pellice.it.html

### 6. B&B Miravalle
- **id:** `bbe48e95-c6c8-4674-8311-6cdd7fc96227`
- **source:** onboarding
- **slug:** `b-b-miravalle-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** Via Miravalle, 2, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miravalle-torre-pellice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13941472616505084335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miravalle-torre-pellice.it.html

### 7. Foresteria Valdese di Torre Pellice - IT001275B76KFYNDSQ
- **id:** `b3bbe5e0-d588-4ff8-89e6-6663a54ff618`
- **source:** onboarding
- **slug:** `foresteria-valdese-di-torre-pellice-it001275b76k-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** Via Arnaud, 34, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-valdese-di-torre-pellice-it001275b76k-torre-pellice
- **sito:** http://www.foresteriatorre.org/
- **Google Maps:** https://maps.google.com/?cid=7989896155975763979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-valdese-di-torre-pellice-it001275b76k-torre-pellice.it.html

### 8. Hotel Centro
- **id:** `17eb86d0-3bfc-4ac9-863e-598a6b811523`
- **source:** onboarding
- **slug:** `hotel-centro-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** Via Caduti per la Libertà, 7, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centro-torre-pellice
- **sito:** https://www.hotelcentro.it/
- **Google Maps:** https://maps.google.com/?cid=5407712781145892704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centro-torre-pellice.it.html

### 9. The Old Fountain
- **id:** `b34ed8e2-f998-4f9e-9660-a14d4f137396`
- **source:** onboarding
- **slug:** `the-old-fountain-torre-pellice`
- **città:** Torre Pellice
- **indirizzo:** Via Inverso Rolandi, 41, 10066 Torre Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-old-fountain-torre-pellice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5564135586562238591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-old-fountain-torre-pellice.it.html

### 10. Vecia Osteria DAL MENGA - Ristorante - Hotel - Enoteca - Cocktail Bar
- **id:** `41441b0d-c18d-42b6-9f0e-e8436e6b1c94`
- **source:** onboarding
- **slug:** `vecia-osteria-dal-menga-ristorante-hotel-enoteca-torrebelvicino`
- **città:** Torrebelvicino
- **indirizzo:** P.za Cavalieri di Vittorio Veneto, 17, 36036 Torrebelvicino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecia-osteria-dal-menga-ristorante-hotel-enoteca-torrebelvicino
- **sito:** https://hoteldalmenga.it/
- **Google Maps:** https://maps.google.com/?cid=12713882104221170404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecia-osteria-dal-menga-ristorante-hotel-enoteca-torrebelvicino.it.html

### 11. Affittacamere la Dormiente
- **id:** `8b38f27b-2156-4a4f-9070-9003ababf857`
- **source:** onboarding
- **slug:** `affittacamere-la-dormiente-torrecuso`
- **città:** Torrecuso
- **indirizzo:** Via Convento, 7, 82030 Torrecuso BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-dormiente-torrecuso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12070770434779820551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-dormiente-torrecuso.it.html

### 12. Affittacamere Le Viole D'oro
- **id:** `6e457460-bec4-4494-98e5-d0a942242029`
- **source:** onboarding
- **slug:** `affittacamere-le-viole-d-oro-torrecuso`
- **città:** Torrecuso
- **indirizzo:** Via Roma, 13, 82030 Torrecuso BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-viole-d-oro-torrecuso
- **sito:** https://fernandostravelexperience.eu/le-viole-d-39-oro-italy
- **Google Maps:** https://maps.google.com/?cid=16558380321294296793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-viole-d-oro-torrecuso.it.html

### 13. Da Lello Bed and Relax
- **id:** `1fb6cb86-6618-4df8-b122-fe3aa3233cf0`
- **source:** onboarding
- **slug:** `da-lello-bed-and-relax-torrecuso`
- **città:** Torrecuso
- **indirizzo:** Contrada Torrepalazzo, 29, 82030 Torrecuso BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-lello-bed-and-relax-torrecuso
- **sito:** https://bbtorrepalazzo.it/
- **Google Maps:** https://maps.google.com/?cid=8530567862585919326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-lello-bed-and-relax-torrecuso.it.html

### 14. Agriturismo Ai Pini
- **id:** `35c07e9b-6ad7-48e9-9e9e-d6815f7dbe87`
- **source:** onboarding
- **slug:** `agriturismo-ai-pini-torreglia`
- **città:** Torreglia
- **indirizzo:** Via Cesare Pollini, 24, 35038 Torreglia PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-pini-torreglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13569091457774246873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-pini-torreglia.it.html

### 15. B&B Berlen
- **id:** `41663fd9-cf19-44bb-9fb7-8fc791fcc0ab`
- **source:** onboarding
- **slug:** `b-b-berlen-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** Via Tommaso Fiore, 3, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-berlen-torremaggiore
- **sito:** https://centrestay.eu/bb-berlen-torremaggiore/
- **Google Maps:** https://maps.google.com/?cid=7061546533433835813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-berlen-torremaggiore.it.html

### 16. B&B Cavour
- **id:** `c047bffc-3c32-4a67-a63e-9afe1d50b1a2`
- **source:** onboarding
- **slug:** `b-b-cavour-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** Via Cavour, 23, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cavour-torremaggiore
- **sito:** http://www.bb-cavour.it/
- **Google Maps:** https://maps.google.com/?cid=6500422567836656510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cavour-torremaggiore.it.html

### 17. B&B Il Giardino Della Torre
- **id:** `729091ec-8cea-4eee-b607-bb1239c86ba8`
- **source:** onboarding
- **slug:** `b-b-il-giardino-della-torre-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** via San, Via san Josemaría Escrivá, 12, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-della-torre-torremaggiore
- **sito:** http://www.ilgiardinodellatorre.it/
- **Google Maps:** https://maps.google.com/?cid=9842961493066651290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-della-torre-torremaggiore.it.html

### 18. Bed Breakfast Al Castello
- **id:** `6199c2b3-954a-4d86-a32c-02aeae3e0712`
- **source:** onboarding
- **slug:** `bed-breakfast-al-castello-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** via Mons.Giuseppe, Via Monsignor G. Lariccia, 115, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-castello-torremaggiore
- **sito:** http://www.bbcastello.it/
- **Google Maps:** https://maps.google.com/?cid=4873387508388774382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-castello-torremaggiore.it.html

### 19. Flore B&B
- **id:** `92b6699e-b025-46ac-b873-f7bf7397d975`
- **source:** onboarding
- **slug:** `flore-b-b-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** Via Milazzo, 149, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/flore-b-b-torremaggiore
- **sito:** http://www.florebnb.com/
- **Google Maps:** https://maps.google.com/?cid=8238179132407422838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/flore-b-b-torremaggiore.it.html

### 20. Happy b&b
- **id:** `ea50af32-9346-4b9a-bf0b-b8a256404f24`
- **source:** onboarding
- **slug:** `happy-b-b-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** Via Bezzecca, 9, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/happy-b-b-torremaggiore
- **sito:** https://happybeb-it.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=17732965341656996435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/happy-b-b-torremaggiore.it.html

### 21. IL PANORAMA
- **id:** `25b47110-6eac-4855-94d2-294c8c96233b`
- **source:** onboarding
- **slug:** `il-panorama-torremaggiore`
- **città:** Torremaggiore
- **indirizzo:** Via Alberto Sabin, 14, 71017 Torremaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-panorama-torremaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13818648368804329435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-panorama-torremaggiore.it.html

### 22. Casa Giada
- **id:** `c4b07718-1e85-44d0-989a-6cd66c16e259`
- **source:** onboarding
- **slug:** `casa-giada-torrenova`
- **città:** Torrenova
- **indirizzo:** Via Alessandro Manzoni, 20, 98070 Torrenova ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giada-torrenova
- **sito:** http://www.casagiada.it/
- **Google Maps:** https://maps.google.com/?cid=731910532341001039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giada-torrenova.it.html

### 23. Hotel Piro
- **id:** `dc188dd6-376d-4646-8290-d83267b88069`
- **source:** onboarding
- **slug:** `hotel-piro-torrenova`
- **città:** Torrenova
- **indirizzo:** Via Nazionale, 54, 98070 Torrenova ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piro-torrenova
- **sito:** https://www.hotelpiro.com/
- **Google Maps:** https://maps.google.com/?cid=1816780086679166171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piro-torrenova.it.html

### 24. Villa dei Principi
- **id:** `61c90309-195b-4270-9df5-482312a642b5`
- **source:** onboarding
- **slug:** `villa-dei-principi-torrenova`
- **città:** Torrenova
- **indirizzo:** Vicolo II Via Rosmarino, 98070 Torrenova ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-principi-torrenova
- **sito:** http://www.villadeiprincipi.it/
- **Google Maps:** https://maps.google.com/?cid=6796232700903505281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-principi-torrenova.it.html

### 25. B&B Villa Salvatore
- **id:** `105bf11f-6b33-4663-b263-1a88dbf183f4`
- **source:** onboarding
- **slug:** `b-b-villa-salvatore-torretta`
- **città:** Torretta
- **indirizzo:** Via S. Giuseppe Maria Tomasi, 35, 90040 Torretta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-salvatore-torretta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4471432228506105718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-salvatore-torretta.it.html

### 26. Baglio Delle Ninfee
- **id:** `c71912d6-1901-4747-aecd-17a9b49bfacf`
- **source:** onboarding
- **slug:** `baglio-delle-ninfee-torretta`
- **città:** Torretta
- **indirizzo:** Piazza Santa Rosalia, 90040 Torretta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-delle-ninfee-torretta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7333669333579242172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-delle-ninfee-torretta.it.html

### 27. Policaretto Rooms
- **id:** `33c6a3be-555c-4377-b2e3-acac05a967ef`
- **source:** onboarding
- **slug:** `policaretto-rooms-campana`
- **città:** Torretta
- **indirizzo:** contrada Policaretto snc, 88812 Torretta KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/policaretto-rooms-campana
- **sito:** https://www.calabriastay.it/
- **Google Maps:** https://maps.google.com/?cid=14831132245784486121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/policaretto-rooms-campana.it.html

### 28. Hotel Paradiso
- **id:** `239aa5ba-7b23-4359-85aa-9d2bf15c2c80`
- **source:** onboarding
- **slug:** `hotel-paradiso-torricella-peligna`
- **città:** Torricella Peligna
- **indirizzo:** Viale delle Piane, 62, 66019 Torricella Peligna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-torricella-peligna
- **sito:** http://www.paradisohotel.eu/
- **Google Maps:** https://maps.google.com/?cid=5760670397219238126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-torricella-peligna.it.html

### 29. la Casa sul Corso
- **id:** `f4a5fb6f-2de3-418a-84b6-0925653676d1`
- **source:** onboarding
- **slug:** `la-casa-sul-corso-torricella-peligna`
- **città:** Torricella Peligna
- **indirizzo:** Corso Umberto I, 118, 66019 Torricella Peligna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sul-corso-torricella-peligna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11329099384487198853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sul-corso-torricella-peligna.it.html

### 30. La Torretta bed & breakfast
- **id:** `c1761619-3b06-408c-a2f0-d6abbc5fd4af`
- **source:** onboarding
- **slug:** `la-torretta-bed-breakfast-torriglia`
- **città:** Torriglia
- **indirizzo:** Località Scoffera, 116, 16029 Torriglia GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torretta-bed-breakfast-torriglia
- **sito:** https://la-torretta-bed-breakfast.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=2121133380774335203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torretta-bed-breakfast-torriglia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
