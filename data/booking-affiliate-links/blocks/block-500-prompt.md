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

## Batch 500 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. AgriCampeggio Padova
- **id:** `c0005964-4f4e-478f-bf43-c0413b4878d3`
- **source:** onboarding
- **slug:** `agricampeggio-padova-padova`
- **città:** Padova
- **indirizzo:** Via Medoaco, 16, 35136 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricampeggio-padova-padova
- **sito:** https://www.agricampeggiopadova.it/
- **Google Maps:** https://maps.google.com/?cid=2512943320247974469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricampeggio-padova-padova.it.html

### 2. Agriturismo - Alloggio Il Calesse
- **id:** `030a7fe1-1e55-4a4c-a77a-946fd2766add`
- **source:** onboarding
- **slug:** `agriturismo-alloggio-il-calesse-padova`
- **città:** Padova
- **indirizzo:** Via Guglielmo Marconi, 45, 35010 Saletto PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alloggio-il-calesse-padova
- **sito:** http://www.alloggioilcalesse.it/
- **Google Maps:** https://maps.google.com/?cid=4018875949439731064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alloggio-il-calesse-padova.it.html

### 3. Agriturismo Alto Venda
- **id:** `5bc50ca5-c6fc-49bb-9418-1fcb37ed0642`
- **source:** onboarding
- **slug:** `agriturismo-alto-venda-padova`
- **città:** Padova
- **indirizzo:** Via Sassoni, 26, 35030 Valnogaredo, Cinto Euganeo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alto-venda-padova
- **sito:** http://www.agriturismoaltovenda.it/
- **Google Maps:** https://maps.google.com/?cid=16801896829390960835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alto-venda-padova.it.html

### 4. Agriturismo Capeeto
- **id:** `2d2ce086-67da-4d96-ba16-70d22bb23282`
- **source:** onboarding
- **slug:** `agriturismo-capeeto-albignasego`
- **città:** Padova
- **indirizzo:** V. Lago Dolfin, 2, 35124 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-capeeto-albignasego
- **sito:** https://www.agriturismocapeeto.it/
- **Google Maps:** https://maps.google.com/?cid=15749557154096269417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-capeeto-albignasego.it.html

### 5. Agriturismo Cenzon
- **id:** `38a1e43b-c282-4a2b-b6eb-e9cce4230e49`
- **source:** onboarding
- **slug:** `agriturismo-cenzon-padova`
- **città:** Padova
- **indirizzo:** Via D. Alighieri, 14, 35010 Canfriolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cenzon-padova
- **sito:** https://agriturismocenzon.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=12238733143053095531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cenzon-padova.it.html

### 6. Agriturismo Papaveri e Papere di azienda agricola Bottazzin Raffaela e figli -Caltana Ve
- **id:** `100f18ed-d684-4ac6-916e-b58b55af93b0`
- **source:** onboarding
- **slug:** `agriturismo-papaveri-e-papere-di-azienda-agricol-arcade`
- **città:** Padova
- **indirizzo:** Via Caltana, 1/b, 30036 Caltana VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-papaveri-e-papere-di-azienda-agricol-arcade
- **sito:** http://www.papaveri-papere.it/
- **Google Maps:** https://maps.google.com/?cid=11620062427080492884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-papaveri-e-papere-di-azienda-agricol-arcade.it.html

### 7. Agriturismo Podere Villa Alessi Di Giacomin Ivano & C. Sas
- **id:** `b696e44b-77d8-42fb-8b7a-681abb309b39`
- **source:** onboarding
- **slug:** `agriturismo-podere-villa-alessi-di-giacomin-ivan-agugliaro`
- **città:** Padova
- **indirizzo:** Via S. Pietro, 6, 35030 Faedo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-villa-alessi-di-giacomin-ivan-agugliaro
- **sito:** https://www.villalessi.it/
- **Google Maps:** https://maps.google.com/?cid=14083940851253761980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-villa-alessi-di-giacomin-ivan-agugliaro.it.html

### 8. Agriturismo Verdecielo
- **id:** `7311811d-14f6-47f1-875e-ca7bb1a3efec`
- **source:** onboarding
- **slug:** `agriturismo-verdecielo-albignasego`
- **città:** Padova
- **indirizzo:** Via Pozzoveggiani, 30/C, 35124 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-verdecielo-albignasego
- **sito:** https://www.verdecielo.it/
- **Google Maps:** https://maps.google.com/?cid=17209996233298022028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-verdecielo-albignasego.it.html

### 9. Al Fiume Piovego
- **id:** `10c1f56f-e53c-41d6-b022-28e13fbeee60`
- **source:** onboarding
- **slug:** `al-fiume-piovego-padova`
- **città:** Padova
- **indirizzo:** Lungargine del Piovego, 51, 35131 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-fiume-piovego-padova
- **sito:** http://www.alfiumepiovego.it/
- **Google Maps:** https://maps.google.com/?cid=10740563360811729889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-fiume-piovego-padova.it.html

### 10. Albergo Verdi
- **id:** `812cade0-fa62-46c0-91db-5648c7ce67ac`
- **source:** onboarding
- **slug:** `albergo-verdi-padova`
- **città:** Padova
- **indirizzo:** Via Dondi dall'Orologio, 7, 35139 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-verdi-padova
- **sito:** http://www.albergoverdipadova.it/
- **Google Maps:** https://maps.google.com/?cid=7139364825001585711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-verdi-padova.it.html

### 11. Alloggi Pontecorvo
- **id:** `d3421039-0945-4197-9ca4-ac03c36e8771`
- **source:** onboarding
- **slug:** `alloggi-pontecorvo-padova`
- **città:** Padova
- **indirizzo:** Piazzale Pontecorvo, 7, 35121 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-pontecorvo-padova
- **sito:** https://hotelgiotto.com/
- **Google Maps:** https://maps.google.com/?cid=18029012633700873033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-pontecorvo-padova.it.html

### 12. Alloggi Turistici Diamantino Town House
- **id:** `c097c554-d728-4cc2-8927-33fe336b0413`
- **source:** onboarding
- **slug:** `alloggi-turistici-diamantino-town-house-padova`
- **città:** Padova
- **indirizzo:** Piazza dei Signori, 28, 35139 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-turistici-diamantino-town-house-padova
- **sito:** https://www.diamantino.it/
- **Google Maps:** https://maps.google.com/?cid=18425082122449602588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-turistici-diamantino-town-house-padova.it.html

### 13. Angile' Miriam
- **id:** `fd7f32ba-4c28-477d-a5da-51beb8dcffe6`
- **source:** onboarding
- **slug:** `angile-miriam-padova`
- **città:** Padova
- **indirizzo:** Via Domenico Cimarosa, 5, 35134 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angile-miriam-padova
- **sito:** http://www.casamiriam.eu/
- **Google Maps:** https://maps.google.com/?cid=11797874298877323360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angile-miriam-padova.it.html

### 14. ApartmentsPadova
- **id:** `53c8987e-2cbc-4144-a390-5f7626edbaa0`
- **source:** onboarding
- **slug:** `apartmentspadova-padova`
- **città:** Padova
- **indirizzo:** Via Alessandro Manzoni, 96, 35126 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apartmentspadova-padova
- **sito:** http://www.apartmentspadova.it/
- **Google Maps:** https://maps.google.com/?cid=7110500261884388179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apartmentspadova-padova.it.html

### 15. Art Hotel Al Fagiano
- **id:** `fcbc88ea-9bef-4e86-9c8a-1e208025842b`
- **source:** onboarding
- **slug:** `art-hotel-al-fagiano-padova`
- **città:** Padova
- **indirizzo:** Via Antonio Locatelli, 45, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-al-fagiano-padova
- **sito:** https://www.alfagiano.com/
- **Google Maps:** https://maps.google.com/?cid=15871558674277912752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-al-fagiano-padova.it.html

### 16. Azienda Agrituristica Valgrande
- **id:** `cc963798-d4b6-4d7f-a569-d1c51c675243`
- **source:** onboarding
- **slug:** `azienda-agrituristica-valgrande-padova`
- **città:** Padova
- **indirizzo:** Via Riviera, 849, 45022 Bagnolo di Po RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-valgrande-padova
- **sito:** http://www.agrivalgrande.it/
- **Google Maps:** https://maps.google.com/?cid=224459585905102291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-valgrande-padova.it.html

### 17. B and b corinna
- **id:** `9fe7bf4f-0654-4b80-9329-283cbe7fc6e8`
- **source:** onboarding
- **slug:** `b-and-b-corinna-padova`
- **città:** Padova
- **indirizzo:** Via dei Tigli, 12T, 35125 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-and-b-corinna-padova
- **sito:** https://www.bebcorinna.it/
- **Google Maps:** https://maps.google.com/?cid=2605423148034000300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-and-b-corinna-padova.it.html

### 18. B&B 2 Palme
- **id:** `32547cb2-1391-49c6-9260-1e76ae4b9280`
- **source:** onboarding
- **slug:** `b-b-2-palme-padova`
- **città:** Padova
- **indirizzo:** Via Garofalo, 5, 35132 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-2-palme-padova
- **sito:** http://www.2palme.it/
- **Google Maps:** https://maps.google.com/?cid=2107740737551205569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-2-palme-padova.it.html

### 19. B&B al Santo
- **id:** `9d07427e-2579-4862-a504-129a38c17ae3`
- **source:** onboarding
- **slug:** `b-b-al-santo-padova`
- **città:** Padova
- **indirizzo:** Via Michele Sanmicheli, 13, 35123 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-santo-padova
- **sito:** http://www.bebalsantopadova.it/
- **Google Maps:** https://maps.google.com/?cid=1009179137060750000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-santo-padova.it.html

### 20. B&B Angelina
- **id:** `aeae9077-7916-4530-a1b2-3a0324dd1681`
- **source:** onboarding
- **slug:** `b-b-angelina-padova`
- **città:** Padova
- **indirizzo:** Via Luigi Borlinetto, 7, 35136 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angelina-padova
- **sito:** http://www.bbangelina.com/
- **Google Maps:** https://maps.google.com/?cid=17548295728408846988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angelina-padova.it.html

### 21. B&B Chezelisabeth - Bed and Breakfast Padova Centro
- **id:** `5c8d4248-1ffc-42e7-b9e7-128c98b13a8b`
- **source:** onboarding
- **slug:** `b-b-chezelisabeth-bed-and-breakfast-padova-centr-padova`
- **città:** Padova
- **indirizzo:** Via Garofalo, 9, 35132 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chezelisabeth-bed-and-breakfast-padova-centr-padova
- **sito:** https://www.bedchezelisabethpadova.it/
- **Google Maps:** https://maps.google.com/?cid=14366941875790010886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chezelisabeth-bed-and-breakfast-padova-centr-padova.it.html

### 22. B&B L'edera
- **id:** `b13a4189-0532-4a6d-a8a6-df0568e5ef6d`
- **source:** onboarding
- **slug:** `b-b-l-edera-padova`
- **città:** Padova
- **indirizzo:** Via Teobaldo Ciconi, 11, 35137 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-edera-padova
- **sito:** https://beb.it/ederapadova
- **Google Maps:** https://maps.google.com/?cid=12022653221958617771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-edera-padova.it.html

### 23. B&B La stanza di Max Padova, via Sorio, Piazzale san giovanni
- **id:** `22c7c0e4-f104-49f9-b7fa-b809a6cf690e`
- **source:** onboarding
- **slug:** `b-b-la-stanza-di-max-padova-via-sorio-piazzale-s-padova`
- **città:** Padova
- **indirizzo:** Via Sorio, 2, 35141 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stanza-di-max-padova-via-sorio-piazzale-s-padova
- **sito:** https://lastanzadimax.it/
- **Google Maps:** https://maps.google.com/?cid=596665736997088585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stanza-di-max-padova-via-sorio-piazzale-s-padova.it.html

### 24. B&B Villa Margherita | Luxury Rooms in Padua
- **id:** `1b7852c9-7411-4b68-a794-4fd554c6c470`
- **source:** onboarding
- **slug:** `b-b-villa-margherita-luxury-rooms-in-padua-padova`
- **città:** Padova
- **indirizzo:** Via Marchetto da Padova, 7, 35126 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-margherita-luxury-rooms-in-padua-padova
- **sito:** https://www.villamargherita.padova.it/
- **Google Maps:** https://maps.google.com/?cid=2062767243603324592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-margherita-luxury-rooms-in-padua-padova.it.html

### 25. B&B Villa Rosa
- **id:** `9a77814f-68dd-47f7-95ae-333f8671f0c9`
- **source:** onboarding
- **slug:** `b-b-villa-rosa-padova`
- **città:** Padova
- **indirizzo:** Via delle Camelie, 2, 35124 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-rosa-padova
- **sito:** http://bbvillarosapadova.it/
- **Google Maps:** https://maps.google.com/?cid=15711991839181482322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-rosa-padova.it.html

### 26. Bed and Breakfast Bio Salix
- **id:** `07d569eb-0f60-4e53-8049-a0a013f213a1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-bio-salix-padova`
- **città:** Padova
- **indirizzo:** Via Cavalieri di Vittorio Veneto, 10, 35129 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-bio-salix-padova
- **sito:** http://www.bnbbiosalix.com/
- **Google Maps:** https://maps.google.com/?cid=7172236069407389083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-bio-salix-padova.it.html

### 27. BedStudent - PadPad - The Best Rooms and Studios in Padova!
- **id:** `68c1f53e-5d1d-40a6-87c6-6ba54fa2c746`
- **source:** onboarding
- **slug:** `bedstudent-padpad-the-best-rooms-and-studios-in-padova`
- **città:** Padova
- **indirizzo:** Via Roma, 28, 35122 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedstudent-padpad-the-best-rooms-and-studios-in-padova
- **sito:** http://www.bedstudent.it/
- **Google Maps:** https://maps.google.com/?cid=11258684694800070325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedstudent-padpad-the-best-rooms-and-studios-in-padova.it.html

### 28. Bentivoglio hotel congress
- **id:** `3d5769ee-6d2a-48f6-80ca-c40c47036b48`
- **source:** onboarding
- **slug:** `bentivoglio-hotel-congress-argelato`
- **città:** Padova
- **indirizzo:** A13, 40010 Padova BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bentivoglio-hotel-congress-argelato
- **sito:** https://www.zanhotel.it/hotel-meeting-centergross-bologna
- **Google Maps:** https://maps.google.com/?cid=15030331867046157942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bentivoglio-hotel-congress-argelato.it.html

### 29. Best Western Plus Net Tower Hotel Padova
- **id:** `4c5f558e-1a4f-46d2-b791-f136624a95ee`
- **source:** onboarding
- **slug:** `best-western-plus-net-tower-hotel-padova-padova`
- **città:** Padova
- **indirizzo:** Via S. Marco, 11, 35129 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-net-tower-hotel-padova-padova
- **sito:** http://www.towerhotelpadova.net/
- **Google Maps:** https://maps.google.com/?cid=6050856049309805727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-net-tower-hotel-padova-padova.it.html

### 30. Bsuites Scrovegni
- **id:** `375d7aae-2493-4bc4-9f62-8e388621fb74`
- **source:** onboarding
- **slug:** `bsuites-scrovegni-padova`
- **città:** Padova
- **indirizzo:** Via Enrico degli Scrovegni, 3, 35131 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bsuites-scrovegni-padova
- **sito:** http://www.bsuites.it/
- **Google Maps:** https://maps.google.com/?cid=7140962977007400242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bsuites-scrovegni-padova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
