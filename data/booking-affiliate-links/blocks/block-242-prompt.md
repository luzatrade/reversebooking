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

## Batch 242 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Chalet Cridola Dolomiti Experience
- **id:** `f1716124-b0fc-4d77-a586-9f2e56af9d61`
- **source:** onboarding
- **slug:** `chalet-cridola-dolomiti-experience-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Monteona, 237/A, 32040 Lorenzago di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-cridola-dolomiti-experience-calalzo-di-cadore
- **sito:** https://www.chaletcridola.it/
- **Google Maps:** https://maps.google.com/?cid=10373270768156732796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-cridola-dolomiti-experience-calalzo-di-cadore.it.html

### 2. Hotel al Pelmo
- **id:** `6cec3aea-4714-472d-9bbf-e0355611ff24`
- **source:** onboarding
- **slug:** `hotel-al-pelmo-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Nazionale, 60, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-pelmo-calalzo-di-cadore
- **sito:** http://www.pelmo.it/
- **Google Maps:** https://maps.google.com/?cid=18147327540497355846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-pelmo-calalzo-di-cadore.it.html

### 3. Hotel Belvedere Dolomiti
- **id:** `c6f44f8f-6cf3-4de4-8233-692e660fbb51`
- **source:** onboarding
- **slug:** `hotel-belvedere-dolomiti-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Gradinata Belvedere, 11, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-dolomiti-calalzo-di-cadore
- **sito:** https://www.hotelbelvederedolomiti.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=2360715841919262939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-dolomiti-calalzo-di-cadore.it.html

### 4. Hotel Ferrovia snc
- **id:** `4d0576c5-32ae-4899-a152-21623b7f9e93`
- **source:** onboarding
- **slug:** `hotel-ferrovia-snc-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Stazione, 4, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferrovia-snc-calalzo-di-cadore
- **sito:** http://www.hotelferrovia.it/
- **Google Maps:** https://maps.google.com/?cid=2886445010267242376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferrovia-snc-calalzo-di-cadore.it.html

### 5. Hotel Giardino
- **id:** `fc63bca1-bf38-42e6-9d23-b4bfc2a29e69`
- **source:** onboarding
- **slug:** `hotel-giardino-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Giosuè Carducci, 20, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-calalzo-di-cadore
- **sito:** https://www.hotelgiardino-dolomiti.com/
- **Google Maps:** https://maps.google.com/?cid=6992892808443048295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-calalzo-di-cadore.it.html

### 6. Le Nene - Dolomiti guesthouse
- **id:** `d5861532-f7a7-43c6-b20b-c3801b238fb1`
- **source:** onboarding
- **slug:** `le-nene-dolomiti-guesthouse-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Piazza Venezia, 6, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-nene-dolomiti-guesthouse-calalzo-di-cadore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1007139140740984363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-nene-dolomiti-guesthouse-calalzo-di-cadore.it.html

### 7. Le Stue - locazione turistica
- **id:** `e3d90983-a8e9-43e9-b1af-65cc05c862ac`
- **source:** onboarding
- **slug:** `le-stue-locazione-turistica-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Faveri, 21, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stue-locazione-turistica-calalzo-di-cadore
- **sito:** https://staynow.eu/le-stue-pieve-di-cadore/
- **Google Maps:** https://maps.google.com/?cid=2784312727437638553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stue-locazione-turistica-calalzo-di-cadore.it.html

### 8. Lioda Living
- **id:** `d1cc15ac-bc80-48f7-a492-c7bccbe7908c`
- **source:** onboarding
- **slug:** `lioda-living-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Regia, 39, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lioda-living-calalzo-di-cadore
- **sito:** https://lioda.com/apartment/lioda-dolomiti/
- **Google Maps:** https://maps.google.com/?cid=12946148049151384876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lioda-living-calalzo-di-cadore.it.html

### 9. Locanda Ai Dogi
- **id:** `33389b2d-1673-472d-9587-e2a7905e0c61`
- **source:** onboarding
- **slug:** `locanda-ai-dogi-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Piazza Municipio, 21, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ai-dogi-calalzo-di-cadore
- **sito:** http://www.locandaaidogi.it/
- **Google Maps:** https://maps.google.com/?cid=1647964272583668194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ai-dogi-calalzo-di-cadore.it.html

### 10. Ostello lunga via delle Dolomiti
- **id:** `6212fae5-e914-4cbc-a5f5-71b82a0d4960`
- **source:** onboarding
- **slug:** `ostello-lunga-via-delle-dolomiti-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via de stefani, 43, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-lunga-via-delle-dolomiti-calalzo-di-cadore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4551417400859756626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-lunga-via-delle-dolomiti-calalzo-di-cadore.it.html

### 11. Park Hotel Bellavista Dolomiti
- **id:** `87fbed11-0ae4-4199-b9bc-7584d8c3ca47`
- **source:** onboarding
- **slug:** `park-hotel-bellavista-dolomiti-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via S. Giovanni, 5, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-bellavista-dolomiti-calalzo-di-cadore
- **sito:** http://www.hotelbellavistadolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=4305613678940381178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-bellavista-dolomiti-calalzo-di-cadore.it.html

### 12. Rifugio Pietro Galassi al Monte Antelao - Rifugio Cai
- **id:** `04990440-63ec-48fc-a0a1-52e801825535`
- **source:** onboarding
- **slug:** `rifugio-pietro-galassi-al-monte-antelao-rifugio-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Forcella Piccola dell'Antelao, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-pietro-galassi-al-monte-antelao-rifugio-calalzo-di-cadore
- **sito:** https://www.rifugiogalassi.it/
- **Google Maps:** https://maps.google.com/?cid=15488487150160124214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-pietro-galassi-al-monte-antelao-rifugio-calalzo-di-cadore.it.html

### 13. Agorà Cafè & Hotel - Calamandrana
- **id:** `2ee315a1-92e3-4d4d-b970-7f3fc6c78557`
- **source:** onboarding
- **slug:** `agora-cafe-hotel-calamandrana-bergamasco`
- **città:** Calamandrana
- **indirizzo:** Piazza Dante, 6, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agora-cafe-hotel-calamandrana-bergamasco
- **sito:** https://agoracalamandrana.it/
- **Google Maps:** https://maps.google.com/?cid=5109217172851110163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agora-cafe-hotel-calamandrana-bergamasco.it.html

### 14. Alle Rive Bed 'n' Books
- **id:** `40de343d-2740-419a-bd79-d2465c5afcee`
- **source:** onboarding
- **slug:** `alle-rive-bed-n-books-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Frazione Chiesavecchia, 55, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-rive-bed-n-books-calamandrana
- **sito:** https://www.hotelsitaloweb.com/alle-rive-bednbooks-apt/
- **Google Maps:** https://maps.google.com/?cid=1746141758732786062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-rive-bed-n-books-calamandrana.it.html

### 15. Almaranto Relais Boutique Hotel
- **id:** `37a4628a-267a-452c-8d2d-7eb92638d999`
- **source:** onboarding
- **slug:** `almaranto-relais-boutique-hotel-bergamasco`
- **città:** Calamandrana
- **indirizzo:** Regione Quartino, 6, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almaranto-relais-boutique-hotel-bergamasco
- **sito:** https://www.almaranto.it/
- **Google Maps:** https://maps.google.com/?cid=6018721898025553274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almaranto-relais-boutique-hotel-bergamasco.it.html

### 16. Azienda Agricola la Giribaldina
- **id:** `12758759-1ba2-487c-bd43-cdb505bbd517`
- **source:** onboarding
- **slug:** `azienda-agricola-la-giribaldina-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Frazione S. Vito, 39, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-la-giribaldina-calamandrana
- **sito:** http://www.giribaldina.it/
- **Google Maps:** https://maps.google.com/?cid=7823979511752479972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-la-giribaldina-calamandrana.it.html

### 17. Ca' del Bosso
- **id:** `2fdb88e4-c472-4fb9-a159-20d6f659b9be`
- **source:** onboarding
- **slug:** `ca-del-bosso-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Regione Garbazzola 13, 14042 Garbazzola AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-bosso-calamandrana
- **sito:** https://staidhotel.eu/ca-del-bosso-italy
- **Google Maps:** https://maps.google.com/?cid=9270312849190303243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-bosso-calamandrana.it.html

### 18. Cadgal - Tenuta La Cova
- **id:** `9bab3889-b955-451b-b12d-fb40905c8253`
- **source:** onboarding
- **slug:** `cadgal-tenuta-la-cova-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Frazione Valle Chiozze, 24, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cadgal-tenuta-la-cova-calamandrana
- **sito:** https://cadgal.it/
- **Google Maps:** https://maps.google.com/?cid=5224286041956310131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cadgal-tenuta-la-cova-calamandrana.it.html

### 19. Che Piasi
- **id:** `e69e8f12-5025-454d-b02c-e41300fbb6b9`
- **source:** onboarding
- **slug:** `che-piasi-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Calamandrana (AT), Italia, Frazione Ferrai, 13, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/che-piasi-calamandrana
- **sito:** http://chepiasi.com/
- **Google Maps:** https://maps.google.com/?cid=5503542994227720935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/che-piasi-calamandrana.it.html

### 20. Villa Adelaide Relais & Wine
- **id:** `97fd49d2-66fe-455e-aaba-34d4363737f7`
- **source:** onboarding
- **slug:** `villa-adelaide-relais-wine-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Via G. Avalle, 13, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-adelaide-relais-wine-calamandrana
- **sito:** https://villaadelaide.it/
- **Google Maps:** https://maps.google.com/?cid=4769860261118476930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-adelaide-relais-wine-calamandrana.it.html

### 21. Villa panoramica sulle colline del Monferrato
- **id:** `d6a6a7f2-9247-4b37-b8d9-64a2a26ce5ce`
- **source:** onboarding
- **slug:** `villa-panoramica-sulle-colline-del-monferrato-calamandrana`
- **città:** Calamandrana
- **indirizzo:** Frazione Boidi, 32, 14042 Calamandrana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-panoramica-sulle-colline-del-monferrato-calamandrana
- **sito:** http://airbnb.com/h/monferrato
- **Google Maps:** https://maps.google.com/?cid=10363823326034699002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-panoramica-sulle-colline-del-monferrato-calamandrana.it.html

### 22. Verdura Resort, a Rocco Forte Hotel
- **id:** `72c79b2d-4046-447c-b636-d1b0b93d8ea6`
- **source:** onboarding
- **slug:** `verdura-resort-a-rocco-forte-hotel-calamonaci`
- **città:** Calamonaci
- **indirizzo:** SS 115 Km 131, 92019 Sciacca / Calamonaci (AG), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verdura-resort-a-rocco-forte-hotel-calamonaci
- **sito:** https://www.roccofortehotels.com/hotels-and-resorts/verdura-resort/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Verdura%20Resort%2C%20a%20Rocco%20Forte%20Hotel%2037.472778%2013.189722
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verdura-resort-a-rocco-forte-hotel-calamonaci.it.html

### 23. Affittacamere Gallurà
- **id:** `8399dd2d-37cc-497e-9569-03ccde5f6249`
- **source:** onboarding
- **slug:** `affittacamere-gallura-calangianus`
- **città:** Calangianus
- **indirizzo:** Vico Nicolò Ferracciu, 2a, 07023 Calangianus OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-gallura-calangianus
- **sito:** http://gallura7.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=8741378694116459674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-gallura-calangianus.it.html

### 24. B&B La Jatta
- **id:** `b610322d-bf29-4052-beb3-86276f6e79d5`
- **source:** onboarding
- **slug:** `b-b-la-jatta-calangianus`
- **città:** Calangianus
- **indirizzo:** Via Padre Manzella, 10, 07023 Calangianus OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-jatta-calangianus
- **sito:** http://bnblajatta.com.es/
- **Google Maps:** https://maps.google.com/?cid=16787212893280322096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-jatta-calangianus.it.html

### 25. Hotel Relais Valkarana
- **id:** `4a29a176-1630-419d-8c13-d9866f6c89ef`
- **source:** onboarding
- **slug:** `hotel-relais-valkarana-calangianus`
- **città:** Calangianus
- **indirizzo:** 07030 Sant'Antonio di Gallura OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-valkarana-calangianus
- **sito:** http://www.valkarana.com/
- **Google Maps:** https://maps.google.com/?cid=9652981030087298494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-valkarana-calangianus.it.html

### 26. La Vecchia Posta B&b
- **id:** `1a485dee-f10c-40b5-a993-1221cac23463`
- **source:** onboarding
- **slug:** `la-vecchia-posta-b-b-calangianus`
- **città:** Calangianus
- **indirizzo:** Via Unione, 14, 07023 Calangianus OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vecchia-posta-b-b-calangianus
- **sito:** https://www.llavecchiaposta.com/
- **Google Maps:** https://maps.google.com/?cid=16169535701103883751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vecchia-posta-b-b-calangianus.it.html

### 27. Tenuta Paltusa
- **id:** `3315972f-7b61-4131-851f-2a8a62ad910c`
- **source:** onboarding
- **slug:** `tenuta-paltusa-calangianus`
- **città:** Calangianus
- **indirizzo:** unnamed road, 07023 Calangianus OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-paltusa-calangianus
- **sito:** http://paltusa.it/
- **Google Maps:** https://maps.google.com/?cid=5192312106995730093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-paltusa-calangianus.it.html

### 28. Anoneto Bilardi Reggio Calabria
- **id:** `ac942636-82b7-43fe-8824-97a62671f8c7`
- **source:** onboarding
- **slug:** `anoneto-bilardi-reggio-calabria-calanna`
- **città:** Calanna
- **indirizzo:** Via Consortile, 55, 89135 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anoneto-bilardi-reggio-calabria-calanna
- **sito:** https://www.anonetobilardi.com/
- **Google Maps:** https://maps.google.com/?cid=14661454230598522699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anoneto-bilardi-reggio-calabria-calanna.it.html

### 29. Anthea b&b
- **id:** `3477b2b2-f89e-4c8a-b2d2-1c2bb7c94dd3`
- **source:** onboarding
- **slug:** `anthea-b-b-calanna`
- **città:** Calanna
- **indirizzo:** Via Provinciale Vecchia Archi, 94, 89121 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anthea-b-b-calanna
- **sito:** https://thetravelstay.eu/anthea-reggio-calabria-italy
- **Google Maps:** https://maps.google.com/?cid=4649976575434341609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anthea-b-b-calanna.it.html

### 30. B&B Lagiocosa
- **id:** `b43c3406-69e4-4265-9cee-2fb007516c40`
- **source:** onboarding
- **slug:** `b-b-lagiocosa-calanna`
- **città:** Calanna
- **indirizzo:** Via Nazionale Pentimele, 87, 89122 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lagiocosa-calanna
- **sito:** https://www.hotelsandiamo.com/bed-and-breakfast-lagiocosa/
- **Google Maps:** https://maps.google.com/?cid=49979094600467623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lagiocosa-calanna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
