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

## Batch 016 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Panama
- **id:** `4ce7c1ef-2011-4b9c-adc6-b75f0000f78b`
- **source:** onboarding
- **slug:** `hotel-ristorante-panama-africo`
- **città:** Africo
- **indirizzo:** Via Ugo Foscolo, 46, 89037 Ardore Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-panama-africo
- **sito:** http://hotelpanama.wixsite.com/ardore
- **Google Maps:** https://maps.google.com/?cid=4714230022469106885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-panama-africo.it.html

### 2. Palazzo Reginella Hotel & Residence
- **id:** `b2fb434f-5053-4752-ae9f-0f3b70a5f20f`
- **source:** onboarding
- **slug:** `palazzo-reginella-hotel-residence-africo`
- **città:** Africo
- **indirizzo:** Corso Umberto I, 196, 89034 Bovalino Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-reginella-hotel-residence-africo
- **sito:** https://www.palazzoreginella.it/
- **Google Maps:** https://maps.google.com/?cid=1801519179787513800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-reginella-hotel-residence-africo.it.html

### 3. Punto Verde
- **id:** `6315f2f0-6653-4aa6-a100-5ccde71c0c84`
- **source:** onboarding
- **slug:** `punto-verde-africo`
- **città:** Africo
- **indirizzo:** SP76, 89031 Ardore Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/punto-verde-africo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5465014090332474062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/punto-verde-africo.it.html

### 4. A casa di Elli
- **id:** `482431a9-c79f-455c-9a95-12f92ce88936`
- **source:** onboarding
- **slug:** `a-casa-di-elli-agazzano`
- **città:** Agazzano
- **indirizzo:** Strada Misano, 11, 29010 Piano terra PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-elli-agazzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12292333929058036386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-elli-agazzano.it.html

### 5. Albergo Ristorante Il Cervo
- **id:** `30871fc0-ef69-4c32-8851-19f29c686630`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-cervo-agazzano`
- **città:** Agazzano
- **indirizzo:** Piazza Europa, 20, 29010 Agazzano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-cervo-agazzano
- **sito:** https://www.albergoristoranteilcervo.it/
- **Google Maps:** https://maps.google.com/?cid=1627558215799856147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-cervo-agazzano.it.html

### 6. I Galli Bed and Breakfast
- **id:** `01769b2c-d0b8-4320-9242-83f0dec4bb7a`
- **source:** onboarding
- **slug:** `i-galli-bed-and-breakfast-agazzano`
- **città:** Agazzano
- **indirizzo:** Via F. Gatti, 29010 Agazzano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-galli-bed-and-breakfast-agazzano
- **sito:** https://igallibnb.com/
- **Google Maps:** https://maps.google.com/?cid=9743807084019390885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-galli-bed-and-breakfast-agazzano.it.html

### 7. Residence Luisa
- **id:** `f8583ef6-f769-4115-b295-e3cca5c9818a`
- **source:** onboarding
- **slug:** `residence-luisa-agazzano`
- **città:** Agazzano
- **indirizzo:** Via Ranuzio Anguissola Scotti, 3, 29011 Agazzano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-luisa-agazzano
- **sito:** https://www.residenceluisa.it/
- **Google Maps:** https://maps.google.com/?cid=17930517769092612883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-luisa-agazzano.it.html

### 8. Ristorante Il Calle
- **id:** `e1cd0271-5941-4b89-80ee-bb2bb3113b78`
- **source:** onboarding
- **slug:** `ristorante-il-calle-agazzano`
- **città:** Agazzano
- **indirizzo:** Strada Misano, 13, 29010 Agazzano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-il-calle-agazzano
- **sito:** https://agriturismo-il-calle.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=3774086713848960414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-il-calle-agazzano.it.html

### 9. Affittacamere Leonardo's – Agerola | Costiera Amalfitana.
- **id:** `69027e0d-0780-4c9b-a507-100b47ec9d27`
- **source:** onboarding
- **slug:** `affittacamere-leonardo-s-agerola-costiera-amalfi-agerola`
- **città:** Agerola
- **indirizzo:** Via Miramare, 17, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-leonardo-s-agerola-costiera-amalfi-agerola
- **sito:** https://leonardosagerola.it/
- **Google Maps:** https://maps.google.com/?cid=13142202157771403898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-leonardo-s-agerola-costiera-amalfi-agerola.it.html

### 10. Agriturismo Punta San Lazzaro
- **id:** `5a17bd96-d278-4198-9c18-71e2bf6cf0f3`
- **source:** onboarding
- **slug:** `agriturismo-punta-san-lazzaro-agerola`
- **città:** Agerola
- **indirizzo:** Via Santa Lucia, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-punta-san-lazzaro-agerola
- **sito:** http://www.agriturismopuntasanlazzaro.com/
- **Google Maps:** https://maps.google.com/?cid=9952663558541380381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-punta-san-lazzaro-agerola.it.html

### 11. B&B Mamaral
- **id:** `8b7b5076-cbf3-4450-b030-f09e440c201d`
- **source:** onboarding
- **slug:** `b-b-mamaral-agerola`
- **città:** Agerola
- **indirizzo:** Via Pendola, 11, 80051 Pianillo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mamaral-agerola
- **sito:** http://www.mamaral.it/
- **Google Maps:** https://maps.google.com/?cid=9180181954486454834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mamaral-agerola.it.html

### 12. B&B Mon Reve Agerola
- **id:** `55b83568-63af-4664-89ca-6bab6f8072e0`
- **source:** onboarding
- **slug:** `b-b-mon-reve-agerola-agerola`
- **città:** Agerola
- **indirizzo:** Via Galli, 14, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mon-reve-agerola-agerola
- **sito:** https://www.facebook.com/BB-Mon-Reve-Agerola-100547938059680/
- **Google Maps:** https://maps.google.com/?cid=7966629661694769997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mon-reve-agerola-agerola.it.html

### 13. B&B SANTA MARIA AGEROLA
- **id:** `19d46333-e305-4430-9908-265fce85dbec`
- **source:** onboarding
- **slug:** `b-b-santa-maria-agerola-agerola`
- **città:** Agerola
- **indirizzo:** Via Santa Maria, 13, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-maria-agerola-agerola
- **sito:** http://bbsantamariaagerola.it/
- **Google Maps:** https://maps.google.com/?cid=12479278635954681301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-maria-agerola-agerola.it.html

### 14. B&B Villa Italia
- **id:** `32805e80-7aac-4874-a442-a2949a8a27d7`
- **source:** onboarding
- **slug:** `b-b-villa-italia-amalfi`
- **città:** Agerola
- **indirizzo:** Via Pendola, 18, 80051 Agerola NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-italia-amalfi
- **sito:** http://bb-villa-italia.sud-italia.it/
- **Google Maps:** https://maps.google.com/?cid=14791919836858583507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-italia-amalfi.it.html

### 15. Casa Torre
- **id:** `cd661634-799d-447f-bb38-f535002a7f18`
- **source:** onboarding
- **slug:** `casa-torre-agerola`
- **città:** Agerola
- **indirizzo:** Via Punta Fenile via punta fenile2/a, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-torre-agerola
- **sito:** https://www.hotelscheck-in.com/casa-torre-napoli/it/
- **Google Maps:** https://maps.google.com/?cid=1942867155732867610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-torre-agerola.it.html

### 16. HEDÈRA ROOMS
- **id:** `bc00ab00-7c2a-4ecd-9cb7-6e510ec432a7`
- **source:** onboarding
- **slug:** `hedera-rooms-agerola`
- **città:** Agerola
- **indirizzo:** Via Case Amatruda, 4/a, 80051 Pianillo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hedera-rooms-agerola
- **sito:** https://hederarooms.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=12710103114528171938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hedera-rooms-agerola.it.html

### 17. Il Borgo
- **id:** `466c11bb-40fe-492b-9d68-29ce1778395b`
- **source:** onboarding
- **slug:** `il-borgo-agerola`
- **città:** Agerola
- **indirizzo:** Via Matteo Renato Florio, 81, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-agerola
- **sito:** https://beb.it/ilborgoagerola
- **Google Maps:** https://maps.google.com/?cid=14422074860290022440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-agerola.it.html

### 18. Il Vigneto di Nonno Pietro - Fraz.Pianillo
- **id:** `ab5bc760-12b5-484c-bd6c-1b749990ee4a`
- **source:** onboarding
- **slug:** `il-vigneto-di-nonno-pietro-fraz-pianillo-agerola`
- **città:** Agerola
- **indirizzo:** Via Santa Croce, 6, 80051 Pianillo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vigneto-di-nonno-pietro-fraz-pianillo-agerola
- **sito:** http://www.ilvignetodinonnopietro.com/
- **Google Maps:** https://maps.google.com/?cid=13863285157953321971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vigneto-di-nonno-pietro-fraz-pianillo-agerola.it.html

### 19. La dolce vita
- **id:** `d73e19e0-318a-44b1-b956-64de1e8127ca`
- **source:** onboarding
- **slug:** `la-dolce-vita-agerola`
- **città:** Agerola
- **indirizzo:** Via degli Ontanelli, 1/A, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vita-agerola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1371261912006757297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vita-agerola.it.html

### 20. La Villa Carmelina
- **id:** `b1d89f2e-9469-4073-80f8-a1dc495fb3ae`
- **source:** onboarding
- **slug:** `la-villa-carmelina-agerola`
- **città:** Agerola
- **indirizzo:** Via Gemini, 1, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-carmelina-agerola
- **sito:** http://www.lavillacarmelina.it/
- **Google Maps:** https://maps.google.com/?cid=14295980306855297815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-carmelina-agerola.it.html

### 21. Le 5 Perle
- **id:** `5a71965b-3807-4122-8cac-dcf0a5e3a563`
- **source:** onboarding
- **slug:** `le-5-perle-agerola`
- **città:** Agerola
- **indirizzo:** Via Roma 1, traversa, 3, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-5-perle-agerola
- **sito:** https://le5perle.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=2439506066618674308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-5-perle-agerola.it.html

### 22. O Spritt House
- **id:** `fe546dd0-719c-437f-b8c8-14b313d1ad08`
- **source:** onboarding
- **slug:** `o-spritt-house-agerola`
- **città:** Agerola
- **indirizzo:** Via Villani, 12, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/o-spritt-house-agerola
- **sito:** https://ospritthouse.it/
- **Google Maps:** https://maps.google.com/?cid=17519043405209759565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/o-spritt-house-agerola.it.html

### 23. Quota 646
- **id:** `9f58093c-df07-4ee5-8afa-6a00e15dd79f`
- **source:** onboarding
- **slug:** `quota-646-agerola`
- **città:** Agerola
- **indirizzo:** Via Antonio Coppola II Traversa, 2, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quota-646-agerola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11255264391667943186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quota-646-agerola.it.html

### 24. Relais Miló
- **id:** `30fb3ebe-3cf8-4454-a4eb-33731c242260`
- **source:** onboarding
- **slug:** `relais-milo-agerola`
- **città:** Agerola
- **indirizzo:** Prima, Via Roma, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-milo-agerola
- **sito:** http://www.relaismiloholidayrooms.com/
- **Google Maps:** https://maps.google.com/?cid=18017802028701833497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-milo-agerola.it.html

### 25. Rossy Palace - Amalficoast Suites
- **id:** `b8bd0fb6-dd4a-488f-92a5-42396639d0b1`
- **source:** onboarding
- **slug:** `rossy-palace-amalficoast-suites-agerola`
- **città:** Agerola
- **indirizzo:** Via Belvedere, 13, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rossy-palace-amalficoast-suites-agerola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3344583796428593393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rossy-palace-amalficoast-suites-agerola.it.html

### 26. Silvana's House
- **id:** `cb327aba-7e6f-4417-ab4f-f74be62c77f3`
- **source:** onboarding
- **slug:** `silvana-s-house-agerola`
- **città:** Agerola
- **indirizzo:** Via Antonio Coppola, 61, 80051 San Lazzaro NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/silvana-s-house-agerola
- **sito:** https://silvanashouse.vacation-bookings.com/
- **Google Maps:** https://maps.google.com/?cid=9981238651049179373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/silvana-s-house-agerola.it.html

### 27. Terrazza 72 Deluxe Room & Breakfast
- **id:** `91380dcb-6a43-4179-b9eb-8618a95022a4`
- **source:** onboarding
- **slug:** `terrazza-72-deluxe-room-breakfast-agerola`
- **città:** Agerola
- **indirizzo:** Via Miramare, 24/26, 80051 Agerola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-72-deluxe-room-breakfast-agerola
- **sito:** https://www.booking.com/hotel/it/terrazza-72.it.html?aid=318615&label=New_Italian_IT_IT_21439071025-UNZN0NGydu%2Ab2jBBcXOAlgS640938613103%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg&sid=7c9066d1bd0ceb6affca6b403dcc55d8&dest_id=-109981&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1774961717&srpvid=893b5ad6d57703cf&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=1245667080831379529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-72-deluxe-room-breakfast-agerola.it.html

### 28. Zia Adele
- **id:** `588f0f12-69f6-43c4-85a6-b6f2184e0182`
- **source:** onboarding
- **slug:** `zia-adele-agerola`
- **città:** Agerola
- **indirizzo:** Via Antonio Coppola, 143, 80051 Pianillo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zia-adele-agerola
- **sito:** http://da-zia-adele.sud-italia.it/
- **Google Maps:** https://maps.google.com/?cid=14620362371938872855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zia-adele-agerola.it.html

### 29. Agriturismo Il Muto di Gallura
- **id:** `622989ba-43d1-4b38-a5dd-fee7a8702f9f`
- **source:** onboarding
- **slug:** `agriturismo-il-muto-di-gallura-aggius`
- **città:** Aggius
- **indirizzo:** SP27, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-muto-di-gallura-aggius
- **sito:** https://www.mutodigallura.com/
- **Google Maps:** https://maps.google.com/?cid=4873135174737928720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-muto-di-gallura-aggius.it.html

### 30. B&B La Tasgia
- **id:** `d87827d3-783b-4ca6-bab8-d7a4d90e6d97`
- **source:** onboarding
- **slug:** `b-b-la-tasgia-aggius`
- **città:** Aggius
- **indirizzo:** Loc, 07020 Bonaita OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-tasgia-aggius
- **sito:** https://beblatasgia.com/
- **Google Maps:** https://maps.google.com/?cid=2264785144230415145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-tasgia-aggius.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
