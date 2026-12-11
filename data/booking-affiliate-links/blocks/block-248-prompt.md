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

## Batch 248 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Alla Pergola
- **id:** `99ba7745-d1db-460d-a2b9-60a414323809`
- **source:** onboarding
- **slug:** `bed-breakfast-alla-pergola-caldogno`
- **città:** Caldogno
- **indirizzo:** Vicolo Don Antonio Menin, 21, 36030 Caldogno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-alla-pergola-caldogno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11260836028285662504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-alla-pergola-caldogno.it.html

### 2. Hotel Green
- **id:** `b8924ab7-f259-46a5-a45e-c641864da411`
- **source:** onboarding
- **slug:** `hotel-green-bolzano-vicentino`
- **città:** Caldogno
- **indirizzo:** Via Aeroporti, 135/137, 36030 Caldogno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-green-bolzano-vicentino
- **sito:** http://www.hotelgreenristo.com/
- **Google Maps:** https://maps.google.com/?cid=9806287886928071321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-green-bolzano-vicentino.it.html

### 3. Villa Solatia
- **id:** `af314d5f-25c9-42b0-b7fe-0f9707bbb9bc`
- **source:** onboarding
- **slug:** `villa-solatia-caldogno`
- **città:** Caldogno
- **indirizzo:** Via Stadio, 16, 36030 Rettorgole VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-solatia-caldogno
- **sito:** http://www.villasolatia.com/
- **Google Maps:** https://maps.google.com/?cid=13673919947475139350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-solatia-caldogno.it.html

### 4. Agriturismo Corte delle Mele
- **id:** `3ce85b0b-4e64-44f0-8897-1bfbb5b7d5ba`
- **source:** onboarding
- **slug:** `agriturismo-corte-delle-mele-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** A,, Via del Roro, 12, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-delle-mele-caldonazzo
- **sito:** http://www.cortedellemele.it/
- **Google Maps:** https://maps.google.com/?cid=9319989109064883343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-delle-mele-caldonazzo.it.html

### 5. Albergo alla Torre
- **id:** `7e95480f-55de-4d3b-9d09-2bf1081e5b9d`
- **source:** onboarding
- **slug:** `albergo-alla-torre-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Via della Villa, 37, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-torre-caldonazzo
- **sito:** http://www.albergoallatorre.it/
- **Google Maps:** https://maps.google.com/?cid=6677238454919820025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-torre-caldonazzo.it.html

### 6. Albergo Due Spade
- **id:** `0c44403f-1de3-4406-91dd-0e12a52428f8`
- **source:** onboarding
- **slug:** `albergo-due-spade-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Piazza Municipio, 2, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-due-spade-caldonazzo
- **sito:** http://www.albergoduespade.it/
- **Google Maps:** https://maps.google.com/?cid=7645140623771683625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-due-spade-caldonazzo.it.html

### 7. Castello Errante Bio Bed & Breakfast
- **id:** `6866827b-9cad-416e-98a7-3f249962da19`
- **source:** onboarding
- **slug:** `castello-errante-bio-bed-breakfast-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Via della Villa, 3, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-errante-bio-bed-breakfast-caldonazzo
- **sito:** https://www.castelloerrante.it/
- **Google Maps:** https://maps.google.com/?cid=16160377538952606077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-errante-bio-bed-breakfast-caldonazzo.it.html

### 8. Hotel Paoli
- **id:** `78f22a10-dde8-432d-ab03-fca5ba3c051e`
- **source:** onboarding
- **slug:** `hotel-paoli-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Lochere, 6, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paoli-caldonazzo
- **sito:** https://www.paolihotel.com/
- **Google Maps:** https://maps.google.com/?cid=6922489543722508402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paoli-caldonazzo.it.html

### 9. Lido di Caldonazzo
- **id:** `9b494799-02bf-44bb-9187-27ff51366201`
- **source:** onboarding
- **slug:** `lido-di-caldonazzo-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Via Lungo Lago, 1, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lido-di-caldonazzo-caldonazzo
- **sito:** http://www.hotel-lidocaldonazzo.it/
- **Google Maps:** https://maps.google.com/?cid=11571769904721216615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lido-di-caldonazzo-caldonazzo.it.html

### 10. RistorantehotelGilda
- **id:** `e8716ad0-162c-406e-a8d5-f72eadf49721`
- **source:** onboarding
- **slug:** `ristorantehotelgilda-caldonazzo`
- **città:** Caldonazzo
- **indirizzo:** Via Brenta, 22, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorantehotelgilda-caldonazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7687259053060312687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorantehotelgilda-caldonazzo.it.html

### 11. IL TRAMONTO SUL PO
- **id:** `d5ff5e9e-ce2a-4a5c-91ae-c9968ea0adfc`
- **source:** onboarding
- **slug:** `il-tramonto-sul-po-calendasco`
- **città:** Calendasco
- **indirizzo:** Loc. Masero, 2, 29010 Calendasco PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tramonto-sul-po-calendasco
- **sito:** https://iltramontosulpo.top/
- **Google Maps:** https://maps.google.com/?cid=6627811344022027914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tramonto-sul-po-calendasco.it.html

### 12. Ostello Bar Ristorante le Tre Corone di Marian Rose Slater
- **id:** `56336f38-3ae7-488f-96fe-e48f24f79f59`
- **source:** onboarding
- **slug:** `ostello-bar-ristorante-le-tre-corone-di-marian-r-calendasco`
- **città:** Calendasco
- **indirizzo:** Via Mazzini Nuova, 59, 29010 Calendasco PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-bar-ristorante-le-tre-corone-di-marian-r-calendasco
- **sito:** https://www.trecorone.it/
- **Google Maps:** https://maps.google.com/?cid=1374267019914014501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-bar-ristorante-le-tre-corone-di-marian-r-calendasco.it.html

### 13. Azienda Agricola CasaMatta B&B
- **id:** `5ad5c444-26c5-479f-8579-9817ab352b29`
- **source:** onboarding
- **slug:** `azienda-agricola-casamatta-b-b-cantagallo`
- **città:** Calenzano
- **indirizzo:** Via di Torri e Ciarlico, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-casamatta-b-b-cantagallo
- **sito:** https://www.booking.com/Share-GyYU0p1
- **Google Maps:** https://maps.google.com/?cid=6024051706794621250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-casamatta-b-b-cantagallo.it.html

### 14. B&B HOTEL Calenzano First
- **id:** `7d4a51d7-baa1-487b-9a89-f17c16f9fceb`
- **source:** onboarding
- **slug:** `b-b-hotel-calenzano-first-calenzano`
- **città:** Calenzano
- **indirizzo:** Via Dino Ciolli, 5, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-calenzano-first-calenzano
- **sito:** https://www.hotel-bb.com/it/hotel/calenzano-first?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=4969360025679153246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-calenzano-first-calenzano.it.html

### 15. B&B Le Margherite
- **id:** `394b5e80-464b-4a2f-a650-5405802ad1ac`
- **source:** onboarding
- **slug:** `b-b-le-margherite-calenzano`
- **città:** Calenzano
- **indirizzo:** Via Giacomo Puccini, 283, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-margherite-calenzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12644143551520222177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-margherite-calenzano.it.html

### 16. Hotel Delta Florence
- **id:** `14394ffd-efa6-4d73-ac78-ea7a9ae67c96`
- **source:** onboarding
- **slug:** `hotel-delta-florence-calenzano`
- **città:** Calenzano
- **indirizzo:** Via Vittorio Emanuele, 3, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delta-florence-calenzano
- **sito:** http://www.deltaflorence.com/italiano/
- **Google Maps:** https://maps.google.com/?cid=13330771580974827963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delta-florence-calenzano.it.html

### 17. Hotel La Selva
- **id:** `9580905c-ee67-4fba-80d9-af7a2412ec7a`
- **source:** onboarding
- **slug:** `hotel-la-selva-calenzano`
- **città:** Calenzano
- **indirizzo:** Via di Barberino, 221, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-selva-calenzano
- **sito:** http://www.laselvahotel.com/
- **Google Maps:** https://maps.google.com/?cid=6284867505988455607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-selva-calenzano.it.html

### 18. Hotel La Villetta
- **id:** `1a1b8b41-e62c-4e6c-8c0b-cf2c6a8b7213`
- **source:** onboarding
- **slug:** `hotel-la-villetta-calenzano`
- **città:** Calenzano
- **indirizzo:** Via Baldanzese, 73, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-villetta-calenzano
- **sito:** http://www.hotellavilletta.it/
- **Google Maps:** https://maps.google.com/?cid=4217780361080798879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-villetta-calenzano.it.html

### 19. Hotel Valmarina
- **id:** `03d5006f-4168-4904-983a-736237b817b7`
- **source:** onboarding
- **slug:** `hotel-valmarina-calenzano`
- **città:** Calenzano
- **indirizzo:** Via Baldanzese, 146, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valmarina-calenzano
- **sito:** http://www.hotelvalmarina.it/
- **Google Maps:** https://maps.google.com/?cid=6597710561880699064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valmarina-calenzano.it.html

### 20. JR Hotels Gigli Firenze
- **id:** `23c5c03c-0e92-4764-8d4d-88fca5ea8e20`
- **source:** onboarding
- **slug:** `jr-hotels-gigli-firenze-calenzano`
- **città:** Calenzano
- **indirizzo:** Via degli Olmi, 7, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-hotels-gigli-firenze-calenzano
- **sito:** https://jr-hotels.com/it/collection/jr-hotels-gigli-firenze
- **Google Maps:** https://maps.google.com/?cid=6700577133511217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-hotels-gigli-firenze-calenzano.it.html

### 21. Meridiana Country Hotel
- **id:** `66e4e369-2161-4981-94ea-f32397b383dc`
- **source:** onboarding
- **slug:** `meridiana-country-hotel-calenzano`
- **città:** Calenzano
- **indirizzo:** Via di Barberino, 253, 50041 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meridiana-country-hotel-calenzano
- **sito:** http://www.meridianacountryhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10279299545449021482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meridiana-country-hotel-calenzano.it.html

### 22. Residenza San Matteo
- **id:** `e0b6b1d4-b6ae-426c-a546-e655361f8eb4`
- **source:** onboarding
- **slug:** `residenza-san-matteo-calenzano`
- **città:** Calenzano
- **indirizzo:** VAI DI PRATO, 2, 50141 Calenzano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-san-matteo-calenzano
- **sito:** http://residenza-san-matteo.com.es/
- **Google Maps:** https://maps.google.com/?cid=10185728513759288922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-san-matteo-calenzano.it.html

### 23. Agriturismo Castione
- **id:** `fc78280d-4fc5-4745-8cdc-10bd5f766fd8`
- **source:** onboarding
- **slug:** `agriturismo-castione-calestano`
- **città:** Calestano
- **indirizzo:** Via Deledda, 5, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castione-calestano
- **sito:** https://www.tartufotrail.it/index.php?option=com_content&view=article&id=12&Itemid=125&lang=it
- **Google Maps:** https://maps.google.com/?cid=583650382785182627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castione-calestano.it.html

### 24. B&b
- **id:** `2d3873a5-ae16-42ae-af24-745f1ef19168`
- **source:** onboarding
- **slug:** `b-b-calestano`
- **città:** Calestano
- **indirizzo:** Piazza Alessandro Manzoni, 99, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-calestano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18203195477908997241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-calestano.it.html

### 25. B&B Avamposto di Alpicella
- **id:** `3c6e831a-3f9c-4180-8d27-e2608b238ff2`
- **source:** onboarding
- **slug:** `b-b-avamposto-di-alpicella-calestano`
- **città:** Calestano
- **indirizzo:** Via Canesano, Località Alpicella, 22, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-avamposto-di-alpicella-calestano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13462249655720185950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-avamposto-di-alpicella-calestano.it.html

### 26. B&B Corte Vecchi
- **id:** `0e2559ec-a2d0-42af-bea4-c559cd8028f9`
- **source:** onboarding
- **slug:** `b-b-corte-vecchi-calestano`
- **città:** Calestano
- **indirizzo:** Str. Monticello, 7, 43044 Ozzano Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-vecchi-calestano
- **sito:** https://www.cortevecchi.it/
- **Google Maps:** https://maps.google.com/?cid=3203487191872822516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-vecchi-calestano.it.html

### 27. B&B della Canadella
- **id:** `f3acd7e4-78f3-45b3-971d-1f9849859388`
- **source:** onboarding
- **slug:** `b-b-della-canadella-calestano`
- **città:** Calestano
- **indirizzo:** Via della Bassa, 9, 43037 Bassa PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-della-canadella-calestano
- **sito:** http://www.bbdellacanadella.it/
- **Google Maps:** https://maps.google.com/?cid=10967775179363491704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-della-canadella-calestano.it.html

### 28. B&B Il Boschetto
- **id:** `b2981004-2648-4639-acfc-850fef0fa7f8`
- **source:** onboarding
- **slug:** `b-b-il-boschetto-calestano`
- **città:** Calestano
- **indirizzo:** Via Canaletto, 19, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-boschetto-calestano
- **sito:** http://www.bbilboschetto.it/
- **Google Maps:** https://maps.google.com/?cid=9248992706889665351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-boschetto-calestano.it.html

### 29. B&B La Costa
- **id:** `31e039b9-d6a3-4483-8fb3-2059b2c2b14d`
- **source:** onboarding
- **slug:** `b-b-la-costa-calestano`
- **città:** Calestano
- **indirizzo:** Via La Costa 3, 43030 Ravarano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-costa-calestano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13671899241900933461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-costa-calestano.it.html

### 30. B&B La Vecchia Quercia
- **id:** `a0c5e5da-96e5-41e9-8620-c8b65fe791fb`
- **source:** onboarding
- **slug:** `b-b-la-vecchia-quercia-calestano`
- **città:** Calestano
- **indirizzo:** Str. Spagnano, 29, 43045 Fornovo di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vecchia-quercia-calestano
- **sito:** http://www.beblavecchiaquercia.it/
- **Google Maps:** https://maps.google.com/?cid=2181775862904238328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vecchia-quercia-calestano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
