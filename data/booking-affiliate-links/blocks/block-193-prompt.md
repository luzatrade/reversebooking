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

## Batch 193 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Calcagno
- **id:** `9fd5f904-9633-4b96-baed-42c12bb0b40e`
- **source:** onboarding
- **slug:** `calcagno-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Vittorio Veneto, 50, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calcagno-borgio-verezzi
- **sito:** http://www.albergocalcagnoborgio.it/
- **Google Maps:** https://maps.google.com/?cid=16561995231876637371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calcagno-borgio-verezzi.it.html

### 2. Casa del mare Ligure Borgio Verezzi
- **id:** `563b3081-d4eb-47b3-af1a-280bcb1701b1`
- **source:** onboarding
- **slug:** `casa-del-mare-ligure-borgio-verezzi-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via IV Novembre, 110, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-mare-ligure-borgio-verezzi-borgio-verezzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9889498299195852279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-mare-ligure-borgio-verezzi-borgio-verezzi.it.html

### 3. Giardinidivale
- **id:** `84899603-2def-412d-a3a6-b2a9428a77ff`
- **source:** onboarding
- **slug:** `giardinidivale-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** piazza del commercio, 1, 17022 Borgio Verezzi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardinidivale-borgio-verezzi
- **sito:** https://www.giardinidivale.it/
- **Google Maps:** https://maps.google.com/?cid=4705318616402728028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardinidivale-borgio-verezzi.it.html

### 4. Hotel Villa delle Rose
- **id:** `89ebf55a-dabc-4474-b1c6-5973b6b317ca`
- **source:** onboarding
- **slug:** `hotel-villa-delle-rose-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Nazario Sauro, 1, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-delle-rose-borgio-verezzi
- **sito:** http://www.villarose.it/
- **Google Maps:** https://maps.google.com/?cid=17168163326702298189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-delle-rose-borgio-verezzi.it.html

### 5. Ideal
- **id:** `399b8f44-f671-41e9-a7bd-5a09b7953796`
- **source:** onboarding
- **slug:** `ideal-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via XXV Aprile, 32, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ideal-borgio-verezzi
- **sito:** http://www.idealhotel.com/
- **Google Maps:** https://maps.google.com/?cid=4938092007483085481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ideal-borgio-verezzi.it.html

### 6. Il Sogno di Jo
- **id:** `1a0d650b-63ed-422d-bbc1-d30cc9ddc794`
- **source:** onboarding
- **slug:** `il-sogno-di-jo-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via XXV Aprile, 30, 17022 Borgio Verezzi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sogno-di-jo-borgio-verezzi
- **sito:** https://www.ilsognodijo.com/
- **Google Maps:** https://maps.google.com/?cid=11378672661403430110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sogno-di-jo-borgio-verezzi.it.html

### 7. La Canonica - Svegliarsi a Verezzi
- **id:** `6478ca2f-2ebb-4791-bd7d-52237c5d70ad`
- **source:** onboarding
- **slug:** `la-canonica-svegliarsi-a-verezzi-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via alla Chiesa, 90, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-canonica-svegliarsi-a-verezzi-borgio-verezzi
- **sito:** https://www.svegliarsiaverezzi.com/
- **Google Maps:** https://maps.google.com/?cid=6984417877789349321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-canonica-svegliarsi-a-verezzi-borgio-verezzi.it.html

### 8. Locanda del Bergallo
- **id:** `388b8a4d-3042-4ab6-9aa7-f0f93ae452c3`
- **source:** onboarding
- **slug:** `locanda-del-bergallo-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Roma, 17/a, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-bergallo-borgio-verezzi
- **sito:** https://anticaosteriasaracenadelbergallo.com/
- **Google Maps:** https://maps.google.com/?cid=11048980052014960816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-bergallo-borgio-verezzi.it.html

### 9. Terrazza Felice Room & Breakfast
- **id:** `00643ceb-56bf-4cc1-b86f-14758cf128ed`
- **source:** onboarding
- **slug:** `terrazza-felice-room-breakfast-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Nazario Sauro, 148, 17022 Borgio Verezzi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-felice-room-breakfast-borgio-verezzi
- **sito:** https://www.terrazzafelice.it/
- **Google Maps:** https://maps.google.com/?cid=15674539476677214104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-felice-room-breakfast-borgio-verezzi.it.html

### 10. Villa Ada
- **id:** `9abe8a01-cf49-48ba-99ba-1636bf707d08`
- **source:** onboarding
- **slug:** `villa-ada-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Vittorio Veneto, 4, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ada-borgio-verezzi
- **sito:** http://www.villaada.net/
- **Google Maps:** https://maps.google.com/?cid=2610455849867164109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ada-borgio-verezzi.it.html

### 11. Villa Paradiso
- **id:** `f174a895-b35c-4cd5-98a0-3894ff2ddb85`
- **source:** onboarding
- **slug:** `villa-paradiso-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Nazario Sauro, 172, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paradiso-borgio-verezzi
- **sito:** http://villaparadiso.verezzi.it/
- **Google Maps:** https://maps.google.com/?cid=4421754956644006977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paradiso-borgio-verezzi.it.html

### 12. Villino Saraceno Rostain 1911
- **id:** `db534ca2-721e-490e-92e1-dd00b122f4f5`
- **source:** onboarding
- **slug:** `villino-saraceno-rostain-1911-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via della Cornice, 20, 17022 Borgio Verezzi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villino-saraceno-rostain-1911-borgio-verezzi
- **sito:** http://www.villinosaracenorostain.it/
- **Google Maps:** https://maps.google.com/?cid=18087628157485414656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villino-saraceno-rostain-1911-borgio-verezzi.it.html

### 13. Agriturismo Il Pino
- **id:** `42b01dea-038b-4470-83bc-647d348f9c9a`
- **source:** onboarding
- **slug:** `agriturismo-il-pino-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Località Al Pino, 3, 55064 San Martino in Freddana - Monsagrati LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-pino-borgo-a-mozzano
- **sito:** https://www.agricolailpino.it/
- **Google Maps:** https://maps.google.com/?cid=13994184468924472195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-pino-borgo-a-mozzano.it.html

### 14. Agriturismo la Casetta di Butia
- **id:** `086d29d2-95ed-4698-a00f-21b378dd170c`
- **source:** onboarding
- **slug:** `agriturismo-la-casetta-di-butia-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Località, 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casetta-di-butia-borgo-a-mozzano
- **sito:** http://www.casettadibutia.it/
- **Google Maps:** https://maps.google.com/?cid=1229584240345780215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casetta-di-butia-borgo-a-mozzano.it.html

### 15. Albergo Diffuso -I Borghi della Maddalena
- **id:** `776e2e9c-1dd1-4e9e-97e6-fa190e32a142`
- **source:** onboarding
- **slug:** `albergo-diffuso-i-borghi-della-maddalena-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Piazza Giuseppe Garibaldi, 6, 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-i-borghi-della-maddalena-borgo-a-mozzano
- **sito:** http://www.iborghidellamaddalena.it/
- **Google Maps:** https://maps.google.com/?cid=8139519707674238484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-i-borghi-della-maddalena-borgo-a-mozzano.it.html

### 16. Azienda Agricola Macea
- **id:** `1c057758-ce5a-452b-aec5-eea170ac4464`
- **source:** onboarding
- **slug:** `azienda-agricola-macea-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Loc. Macea, N 2, 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-macea-borgo-a-mozzano
- **sito:** http://www.macea.it/
- **Google Maps:** https://maps.google.com/?cid=9210679928134907524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-macea-borgo-a-mozzano.it.html

### 17. B & B Via di Mezzo
- **id:** `2dac4174-3b3c-482f-ac93-7e2863b556d7`
- **source:** onboarding
- **slug:** `b-b-via-di-mezzo-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Via di Mezzo, 10, 55025 Calavorno LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-di-mezzo-borgo-a-mozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5428480545406180748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-di-mezzo-borgo-a-mozzano.it.html

### 18. Borgo Alfeo
- **id:** `67834505-223a-453f-987d-962e80603c8e`
- **source:** onboarding
- **slug:** `borgo-alfeo-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-alfeo-borgo-a-mozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9862085432579220760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-alfeo-borgo-a-mozzano.it.html

### 19. Borgo Giusto Tuscany
- **id:** `c81ae8b0-92b5-49b2-a40d-7687ea33ff69`
- **source:** onboarding
- **slug:** `borgo-giusto-tuscany-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Loc. Soccolognora, 6, 55023 Partigliano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-giusto-tuscany-borgo-a-mozzano
- **sito:** https://www.borgogiustotuscany.com/
- **Google Maps:** https://maps.google.com/?cid=14331242353985869281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-giusto-tuscany-borgo-a-mozzano.it.html

### 20. Casa patrizia
- **id:** `825e0e78-f569-424a-ab8f-9b01ce66e3ff`
- **source:** onboarding
- **slug:** `casa-patrizia-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-patrizia-borgo-a-mozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17491687652894660021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-patrizia-borgo-a-mozzano.it.html

### 21. Hotel Sweet Borgo
- **id:** `925cbf85-ea97-4d21-aef8-3a637ddf8711`
- **source:** onboarding
- **slug:** `hotel-sweet-borgo-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Str. Vicinale di Partigliano, 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sweet-borgo-borgo-a-mozzano
- **sito:** https://hotel-sweet-borgo.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18428974953075741292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sweet-borgo-borgo-a-mozzano.it.html

### 22. I Grocchi
- **id:** `fd311716-c971-45a8-9aee-160f74e0abff`
- **source:** onboarding
- **slug:** `i-grocchi-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Località Lappato di Sopra, Cerreto, 55023 Borgo a Mozzano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-grocchi-borgo-a-mozzano
- **sito:** http://www.igrocchi.com/
- **Google Maps:** https://maps.google.com/?cid=9569043044556850963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-grocchi-borgo-a-mozzano.it.html

### 23. Le Casine del Borgo
- **id:** `07705673-56c1-4e52-88be-ce91fb86cb08`
- **source:** onboarding
- **slug:** `le-casine-del-borgo-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Via della Repubblica, 55, 55023 Fabbriche di Vergemoli LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-casine-del-borgo-borgo-a-mozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10523111378766904262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-casine-del-borgo-borgo-a-mozzano.it.html

### 24. VILLA GUINIGI EXCLUSIVE RESIDENCE & POOL
- **id:** `f573e7c0-aa57-4e93-b53f-b501368d5d2a`
- **source:** onboarding
- **slug:** `villa-guinigi-exclusive-residence-pool-borgo-a-mozzano`
- **città:** Borgo a Mozzano
- **indirizzo:** Via di Matraia, 22, 55018 Matraia LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-guinigi-exclusive-residence-pool-borgo-a-mozzano
- **sito:** https://www.villaguinigi.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7577784591451160872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-guinigi-exclusive-residence-pool-borgo-a-mozzano.it.html

### 25. Albergo Corona
- **id:** `4324fd28-af94-47e7-9e5b-5f7ca0e71ace`
- **source:** onboarding
- **slug:** `albergo-corona-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Roma, 63, 38083 Borgo Chiese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-corona-borgo-chiese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2209082523284511606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-corona-borgo-chiese.it.html

### 26. B&B LEDRO - Affittacamere
- **id:** `1d6a78ee-5b42-4619-a76e-141532149fe0`
- **source:** onboarding
- **slug:** `b-b-ledro-affittacamere-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Dromaè, 5, 38067 Mezzolago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ledro-affittacamere-borgo-chiese
- **sito:** http://www.bbledro.com/
- **Google Maps:** https://maps.google.com/?cid=17783594974933947636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ledro-affittacamere-borgo-chiese.it.html

### 27. Borel Hotel
- **id:** `b1e317bd-c712-4de0-be30-e80cb2c4dcc0`
- **source:** onboarding
- **slug:** `borel-hotel-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Vittorio Emanuele III, 12, 38085 Creto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borel-hotel-borgo-chiese
- **sito:** https://www.borelhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5189294347468353768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borel-hotel-borgo-chiese.it.html

### 28. Garnì Dal Mozat
- **id:** `b5beed9e-a4e9-4864-b15f-ca4a08bc952d`
- **source:** onboarding
- **slug:** `garni-dal-mozat-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Mario Bianchi, 26, 38067 Lenzumo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-dal-mozat-borgo-chiese
- **sito:** http://www.dalmozat.it/
- **Google Maps:** https://maps.google.com/?cid=8348675222848917158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-dal-mozat-borgo-chiese.it.html

### 29. Garnì Enjoy Ledro
- **id:** `7dc55eb5-4c87-40da-9de0-7a14b59fe86e`
- **source:** onboarding
- **slug:** `garni-enjoy-ledro-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Alzer, 36, 38067 Pieve di Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-enjoy-ledro-borgo-chiese
- **sito:** https://www.enjoyledro.it/
- **Google Maps:** https://maps.google.com/?cid=17062582013366544357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-enjoy-ledro-borgo-chiese.it.html

### 30. Hotel Cadria
- **id:** `6178466d-4815-4d87-a9d0-c346e36b5c11`
- **source:** onboarding
- **slug:** `hotel-cadria-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Unità D'Italia, 25, 38067 Lenzumo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cadria-borgo-chiese
- **sito:** https://www.facebook.com/hotelcadriabike
- **Google Maps:** https://maps.google.com/?cid=16468638337573744801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cadria-borgo-chiese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
