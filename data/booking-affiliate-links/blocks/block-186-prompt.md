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

## Batch 186 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. San Giorgio
- **id:** `637d75cb-2dfd-4bca-b8c1-1645c9d71302`
- **source:** onboarding
- **slug:** `san-giorgio-boltiere`
- **città:** Boltiere
- **indirizzo:** Piazza Caduti della Libertà, 1, 24040 Boltiere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giorgio-boltiere
- **sito:** https://villazoia.it/san-giorgio/
- **Google Maps:** https://maps.google.com/?cid=1719551282251915464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giorgio-boltiere.it.html

### 2. Villa Fenix Osio Sotto 2
- **id:** `2d16e388-b69a-4abf-a523-450c8a9a995f`
- **source:** onboarding
- **slug:** `villa-fenix-osio-sotto-2-boltiere`
- **città:** Boltiere
- **indirizzo:** Via Michelangelo Buonarroti, 8, 24046 Rio Isolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fenix-osio-sotto-2-boltiere
- **sito:** http://www.villafenix.it/
- **Google Maps:** https://maps.google.com/?cid=14289010909905664182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fenix-osio-sotto-2-boltiere.it.html

### 3. B&B HOTEL Bolzano
- **id:** `182ffd95-3001-4968-bdbe-745df84bb605`
- **source:** onboarding
- **slug:** `b-b-hotel-bolzano-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Werner Von Siemens, 18, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-bolzano-bolzano
- **sito:** https://www.hotel-bb.com/it/hotel/bolzano?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=7181466998090542227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-bolzano-bolzano.it.html

### 4. Bolzano Rooms
- **id:** `f27bc940-66e2-4acb-b40d-a77bc2c92583`
- **source:** onboarding
- **slug:** `bolzano-rooms-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Brennero, 4, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bolzano-rooms-bolzano
- **sito:** http://www.bolzanorooms.it/
- **Google Maps:** https://maps.google.com/?cid=2254468353773382986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bolzano-rooms-bolzano.it.html

### 5. Capri Bed&Breakfast
- **id:** `cbcb731c-8cc7-484e-8a6b-65ff9e692e5f`
- **source:** onboarding
- **slug:** `capri-bed-breakfast-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Resia, 67B, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capri-bed-breakfast-bolzano
- **sito:** http://bebcapribolzano.it/
- **Google Maps:** https://maps.google.com/?cid=9981753531781822046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capri-bed-breakfast-bolzano.it.html

### 6. Casa Kolping
- **id:** `badc5282-c88f-4434-810c-7e1dcad5eca9`
- **source:** onboarding
- **slug:** `casa-kolping-bolzano`
- **città:** Bolzano
- **indirizzo:** Largo Adolph Kolping, 3, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-kolping-bolzano
- **sito:** https://www.kolpingbozen.it/
- **Google Maps:** https://maps.google.com/?cid=7521659396453236645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-kolping-bolzano.it.html

### 7. Eisenhut Boutique Hotel
- **id:** `fa59d520-8236-4a01-87fb-bd6d51baa4fc`
- **source:** onboarding
- **slug:** `eisenhut-boutique-hotel-bolzano`
- **città:** Bolzano
- **indirizzo:** Via dei Bottai, 21, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eisenhut-boutique-hotel-bolzano
- **sito:** https://www.eisenhut-bozen.com/
- **Google Maps:** https://maps.google.com/?cid=13086860300380110370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eisenhut-boutique-hotel-bolzano.it.html

### 8. Falkensteiner Hotel
- **id:** `37528686-f7d6-4e8b-bcb3-6a6a0ba2f30d`
- **source:** onboarding
- **slug:** `falkensteiner-hotel-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Alto Adige, 31, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/falkensteiner-hotel-bolzano
- **sito:** https://www.falkensteiner.com/en/hotel-bozen
- **Google Maps:** https://maps.google.com/?cid=2989355847367582778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/falkensteiner-hotel-bolzano.it.html

### 9. Feichter Hotel & Living Bozen Bolzano Südtirol Alto Adige
- **id:** `ebd6675d-2457-4f3b-bcbc-756ae7f60c24`
- **source:** onboarding
- **slug:** `feichter-hotel-living-bozen-bolzano-sudtirol-alt-bolzano`
- **città:** Bolzano
- **indirizzo:** Via dei Grappoli, 15, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feichter-hotel-living-bozen-bolzano-sudtirol-alt-bolzano
- **sito:** http://www.hotelfeichter.it/
- **Google Maps:** https://maps.google.com/?cid=7848182567484127410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feichter-hotel-living-bozen-bolzano-sudtirol-alt-bolzano.it.html

### 10. Four Points by Sheraton Bolzano
- **id:** `5a196db7-e063-436d-8547-65b7ad410b27`
- **source:** onboarding
- **slug:** `four-points-by-sheraton-bolzano-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Bruno Buozzi, 35, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-points-by-sheraton-bolzano-bolzano
- **sito:** https://www.marriott.com/en-us/hotels/bzofp-four-points-bolzano/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=3643692769740070669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-points-by-sheraton-bolzano-bolzano.it.html

### 11. Goldenstern Townhouse
- **id:** `6e83772f-2b90-41f4-857f-704fcfaacede`
- **source:** onboarding
- **slug:** `goldenstern-townhouse-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Dr. Josef Streiter, 53, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/goldenstern-townhouse-bolzano
- **sito:** https://www.goldenstern.it/
- **Google Maps:** https://maps.google.com/?cid=10139998637556304611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/goldenstern-townhouse-bolzano.it.html

### 12. Hotel Adria
- **id:** `9ce91261-f2f5-4dd6-a1b0-00fcc5112a15`
- **source:** onboarding
- **slug:** `hotel-adria-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Dr. Julius Perathoner, 17, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-bolzano
- **sito:** http://www.hoteladria-bz.it/
- **Google Maps:** https://maps.google.com/?cid=3794990088348944887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-bolzano.it.html

### 13. Hotel Fiera
- **id:** `ac78e02f-658c-4922-b033-0d3a0f228f97`
- **source:** onboarding
- **slug:** `hotel-fiera-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Johann Kravogl, 3, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fiera-bolzano
- **sito:** http://www.hotelfierabz.com/
- **Google Maps:** https://maps.google.com/?cid=15332670952309402771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fiera-bolzano.it.html

### 14. Hotel Figl
- **id:** `768300d9-f673-428a-84e6-028df7ac9b17`
- **source:** onboarding
- **slug:** `hotel-figl-bolzano`
- **città:** Bolzano
- **indirizzo:** Piazza del Grano, 9, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-figl-bolzano
- **sito:** http://www.figl.net/
- **Google Maps:** https://maps.google.com/?cid=3137103732310531179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-figl-bolzano.it.html

### 15. Hotel Greif
- **id:** `802049da-b220-449e-80bf-598971fbdb2a`
- **source:** onboarding
- **slug:** `hotel-greif-bolzano`
- **città:** Bolzano
- **indirizzo:** Via della Rena, 28, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-greif-bolzano
- **sito:** https://www.greif.it/
- **Google Maps:** https://maps.google.com/?cid=13247599887353079773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-greif-bolzano.it.html

### 16. Hotel Hanny
- **id:** `047763f1-4bb8-4c03-a5b5-e26f64652fd7`
- **source:** onboarding
- **slug:** `hotel-hanny-bolzano`
- **città:** Bolzano
- **indirizzo:** Via San Pietro, 4, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hanny-bolzano
- **sito:** https://www.hotelhanny.it/de/
- **Google Maps:** https://maps.google.com/?cid=6420484051806526877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hanny-bolzano.it.html

### 17. Hotel Regina
- **id:** `9b7131b2-a800-4301-8b30-d24128454512`
- **source:** onboarding
- **slug:** `hotel-regina-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Renon, 1, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-bolzano
- **sito:** http://www.hotelreginabz.it/
- **Google Maps:** https://maps.google.com/?cid=9484961647034998378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-bolzano.it.html

### 18. Hotel Scala Stiegl
- **id:** `97ce2af0-b72e-4f01-9fcd-6617e5fbd6c0`
- **source:** onboarding
- **slug:** `hotel-scala-stiegl-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Brennero, 11, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scala-stiegl-bolzano
- **sito:** http://www.scalahot.com/
- **Google Maps:** https://maps.google.com/?cid=17801106708017864415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scala-stiegl-bolzano.it.html

### 19. Hotel Sigmundskron
- **id:** `b55d7f7d-1100-44fa-91a0-c8c86aa562e0`
- **source:** onboarding
- **slug:** `hotel-sigmundskron-bolzano`
- **città:** Bolzano
- **indirizzo:** Str. del Vino, 66, 39057 Frangarto BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sigmundskron-bolzano
- **sito:** http://www.sigmundskron.com/
- **Google Maps:** https://maps.google.com/?cid=5310889054889768806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sigmundskron-bolzano.it.html

### 20. Hotel Trattoria Hofer
- **id:** `108d3fe4-8da7-4627-8729-1cbf7d7928c9`
- **source:** onboarding
- **slug:** `hotel-trattoria-hofer-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Bergamo, 19, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trattoria-hofer-bolzano
- **sito:** http://www.hoferbz.com/
- **Google Maps:** https://maps.google.com/?cid=7132664083382596916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trattoria-hofer-bolzano.it.html

### 21. Iceman Room's Centrale
- **id:** `7ae5324f-cc35-4ae1-8fea-3d85c3955953`
- **source:** onboarding
- **slug:** `iceman-room-s-centrale-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Museo, 35, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iceman-room-s-centrale-bolzano
- **sito:** https://hostingstay.eu/iceman-rooms-central-bolzano-italy/
- **Google Maps:** https://maps.google.com/?cid=11722400653733542327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iceman-room-s-centrale-bolzano.it.html

### 22. Kohlern Inn
- **id:** `6b3750db-10a0-40b4-bea7-438fb227ef82`
- **source:** onboarding
- **slug:** `kohlern-inn-bolzano`
- **città:** Bolzano
- **indirizzo:** Via al Colle, 11, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kohlern-inn-bolzano
- **sito:** https://www.kohlern.com/
- **Google Maps:** https://maps.google.com/?cid=13270562149800679907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kohlern-inn-bolzano.it.html

### 23. La Briosa
- **id:** `259c9184-708d-435f-9f86-dea2ce2d8c57`
- **source:** onboarding
- **slug:** `la-briosa-bolzano`
- **città:** Bolzano
- **indirizzo:** Via dei Cappuccini, 12, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-briosa-bolzano
- **sito:** https://www.la-briosa.it/
- **Google Maps:** https://maps.google.com/?cid=14780679702477119566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-briosa-bolzano.it.html

### 24. Low Cost Room & Appartamenti Bolzano
- **id:** `1e78c178-b1d4-4fe1-a0a5-247840191d3a`
- **source:** onboarding
- **slug:** `low-cost-room-appartamenti-bolzano-bolzano`
- **città:** Bolzano
- **indirizzo:** Viale Druso, 90/D, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/low-cost-room-appartamenti-bolzano-bolzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8475237758667003026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/low-cost-room-appartamenti-bolzano-bolzano.it.html

### 25. Mary's Room
- **id:** `686ad04a-e5d7-4912-befb-d2052730f3be`
- **source:** onboarding
- **slug:** `mary-s-room-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Andreas Hofer, 4, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mary-s-room-bolzano
- **sito:** https://roomchooser.eu/marys-rooms-bolzano-bozen
- **Google Maps:** https://maps.google.com/?cid=7160903936606293510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mary-s-room-bolzano.it.html

### 26. META SUITES •historic • city • living•
- **id:** `a61c03c6-5faa-4c2c-ab38-723120160d1a`
- **source:** onboarding
- **slug:** `meta-suites-historic-city-living-bolzano`
- **città:** Bolzano
- **indirizzo:** Via della Mostra, 3, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meta-suites-historic-city-living-bolzano
- **sito:** https://meta-bolzano.com/
- **Google Maps:** https://maps.google.com/?cid=1567608086196318361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meta-suites-historic-city-living-bolzano.it.html

### 27. Palais Hörtenberg
- **id:** `3b3e7fa1-b74b-4bf5-9675-8a887b716750`
- **source:** onboarding
- **slug:** `palais-hortenberg-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Museo, 50, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palais-hortenberg-bolzano
- **sito:** https://palais-hoertenberg.com/
- **Google Maps:** https://maps.google.com/?cid=8986005973969222138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palais-hortenberg-bolzano.it.html

### 28. Parkhotel Laurin
- **id:** `6c7f35a9-6ee5-4200-80c0-3d62a9e0ec1f`
- **source:** onboarding
- **slug:** `parkhotel-laurin-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Laurin, 4, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parkhotel-laurin-bolzano
- **sito:** https://www.laurin.it/
- **Google Maps:** https://maps.google.com/?cid=6038407341870864051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parkhotel-laurin-bolzano.it.html

### 29. Parkhotel Luna Mondschein
- **id:** `3e86abef-ad8f-42af-b665-d79e306f1481`
- **source:** onboarding
- **slug:** `parkhotel-luna-mondschein-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Piave, 15, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parkhotel-luna-mondschein-bolzano
- **sito:** http://www.parkhotelmondschein.com/
- **Google Maps:** https://maps.google.com/?cid=15333993308614778594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parkhotel-luna-mondschein-bolzano.it.html

### 30. Stadt Hotel Città
- **id:** `c8116b8e-343e-4433-b6b8-8270e9c64db0`
- **source:** onboarding
- **slug:** `stadt-hotel-citta-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Argentieri, 1, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stadt-hotel-citta-bolzano
- **sito:** http://www.hotel-citta.com/
- **Google Maps:** https://maps.google.com/?cid=13543113388782264832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stadt-hotel-citta-bolzano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
