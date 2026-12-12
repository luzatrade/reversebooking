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

## Batch 335 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Borgo B&B
- **id:** `0ad41d7f-c461-48c4-8f15-449256705304`
- **source:** onboarding
- **slug:** `il-borgo-b-b-castellinaldo-d-alba`
- **città:** Castellinaldo d'Alba
- **indirizzo:** Via Trento, 2, 12050 Castellinaldo d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-b-b-castellinaldo-d-alba
- **sito:** https://www.ilborgobeb.com/
- **Google Maps:** https://maps.google.com/?cid=16871205977029475740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-b-b-castellinaldo-d-alba.it.html

### 2. La vispa ceresa
- **id:** `20b74747-5e33-4fbe-b2de-5d09605701db`
- **source:** onboarding
- **slug:** `la-vispa-ceresa-castellinaldo-d-alba`
- **città:** Castellinaldo d'Alba
- **indirizzo:** Via Regina Elena, 7, 12050 Castellinaldo d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vispa-ceresa-castellinaldo-d-alba
- **sito:** http://www.lavispaceresa.com/
- **Google Maps:** https://maps.google.com/?cid=191920540183093385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vispa-ceresa-castellinaldo-d-alba.it.html

### 3. B&B Palazzo Ronchelli Location per eventi
- **id:** `1f03ca18-2ebc-4fce-a926-a729a96c929f`
- **source:** onboarding
- **slug:** `b-b-palazzo-ronchelli-location-per-eventi-castello-cabiaglio`
- **città:** Castello Cabiaglio
- **indirizzo:** Via Mazzini, 10, 21030 Castello Cabiaglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-ronchelli-location-per-eventi-castello-cabiaglio
- **sito:** http://www.palazzoronchelli.it/
- **Google Maps:** https://maps.google.com/?cid=1745156809342899600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-ronchelli-location-per-eventi-castello-cabiaglio.it.html

### 4. Locanda La Castellana
- **id:** `cdf04ccf-ade7-4cf1-ba0b-3783a751904b`
- **source:** onboarding
- **slug:** `locanda-la-castellana-castello-d-agogna`
- **città:** Castello d'Agogna
- **indirizzo:** Via Milano, 1, 27030 Castello d'Agogna PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-castellana-castello-d-agogna
- **sito:** http://locandalacastellana.it/
- **Google Maps:** https://maps.google.com/?cid=1754939798415718140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-castellana-castello-d-agogna.it.html

### 5. CASTELLO D'ARGILE HOTEL
- **id:** `41975bb3-d899-43ef-90f2-4841a0add826`
- **source:** onboarding
- **slug:** `castello-d-argile-hotel-castello-d-argile`
- **città:** Castello d'Argile
- **indirizzo:** Via dei Falegnami, 3, 40050 Castello d'Argile BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-d-argile-hotel-castello-d-argile
- **sito:** https://www.hotelcastellodargile.it/
- **Google Maps:** https://maps.google.com/?cid=7395320944433403889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-d-argile-hotel-castello-d-argile.it.html

### 6. Albergo Alpina
- **id:** `7bcf30a6-662b-49d9-bf97-38117937403f`
- **source:** onboarding
- **slug:** `albergo-alpina-castello-tesino`
- **città:** Castello Tesino
- **indirizzo:** Via Municipio Vecchio, 9, 38053 Castello Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alpina-castello-tesino
- **sito:** https://www.albergoalpinabnb.com/
- **Google Maps:** https://maps.google.com/?cid=8905793691354952706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alpina-castello-tesino.it.html

### 7. Albergo Ristorante Bellavista
- **id:** `11a9b9fb-e7d0-41e0-abdf-e6ec5d81b21b`
- **source:** onboarding
- **slug:** `albergo-ristorante-bellavista-castello-tesino`
- **città:** Castello Tesino
- **indirizzo:** Via Roma, 17, 38053 Castello Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bellavista-castello-tesino
- **sito:** http://www.bellavistatesino.it/
- **Google Maps:** https://maps.google.com/?cid=671245778333338308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bellavista-castello-tesino.it.html

### 8. Edelweiss Alp Rooms
- **id:** `7684c089-4020-4205-9e9f-974a94c87919`
- **source:** onboarding
- **slug:** `edelweiss-alp-rooms-castello-tesino`
- **città:** Castello Tesino
- **indirizzo:** Via Municipio Vecchio, 5, 38053 Castello Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edelweiss-alp-rooms-castello-tesino
- **sito:** https://www.edelweissalp.it/
- **Google Maps:** https://maps.google.com/?cid=3779964362045412409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edelweiss-alp-rooms-castello-tesino.it.html

### 9. Hotel Kapriol
- **id:** `e9d589dc-16e0-4594-9373-1a3a8014c515`
- **source:** onboarding
- **slug:** `hotel-kapriol-castello-tesino`
- **città:** Castello Tesino
- **indirizzo:** Loc. Fradea, 38053 Castello Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kapriol-castello-tesino
- **sito:** https://www.albergokapriol.it/
- **Google Maps:** https://maps.google.com/?cid=3771291914562448581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kapriol-castello-tesino.it.html

### 10. Hotel Mercure Di Sproviero
- **id:** `cf74b7d6-043b-4f5f-bef0-26301ef18958`
- **source:** onboarding
- **slug:** `hotel-mercure-di-sproviero-castelluccio-inferiore`
- **città:** Castelluccio Inferiore
- **indirizzo:** Via Roma, 34, 85040 Castelluccio Inferiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-di-sproviero-castelluccio-inferiore
- **sito:** http://www.hotelmercurepollino.it/
- **Google Maps:** https://maps.google.com/?cid=2266773798437500136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-di-sproviero-castelluccio-inferiore.it.html

### 11. Hotel Ristorante Pino Loricato
- **id:** `7e86d259-0381-4b27-a5bf-ec1c9f463da8`
- **source:** onboarding
- **slug:** `hotel-ristorante-pino-loricato-castelluccio-inferiore`
- **città:** Castelluccio Inferiore
- **indirizzo:** Via Nazionale, 11, 85040 Castelluccio Inferiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pino-loricato-castelluccio-inferiore
- **sito:** https://loricato.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=5075913181678928229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pino-loricato-castelluccio-inferiore.it.html

### 12. Hotel Sette e Mezzo
- **id:** `5cedf589-3164-46f4-81a9-f63289871e81`
- **source:** onboarding
- **slug:** `hotel-sette-e-mezzo-castelluccio-superiore`
- **città:** Castelluccio Superiore
- **indirizzo:** e caduti di, Via Aldo Moro e Caduti Via Fani, 30, 85040 Castelluccio Superiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sette-e-mezzo-castelluccio-superiore
- **sito:** https://www.hotelsetteemezzo.it/
- **Google Maps:** https://maps.google.com/?cid=10472436238328799374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sette-e-mezzo-castelluccio-superiore.it.html

### 13. San Raffaele Hotel Restaurant & Resort
- **id:** `bfda0963-2f6e-40a1-b084-3619a7dabade`
- **source:** onboarding
- **slug:** `san-raffaele-hotel-restaurant-resort-castelluccio-superiore`
- **città:** Castelluccio Superiore
- **indirizzo:** Via Pastani, 83, 85040 Castelluccio Superiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-raffaele-hotel-restaurant-resort-castelluccio-superiore
- **sito:** https://hotelsanraffaele.com/
- **Google Maps:** https://maps.google.com/?cid=6909689347854458373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-raffaele-hotel-restaurant-resort-castelluccio-superiore.it.html

### 14. B&B Belvedere Castelluccio Valmaggiore
- **id:** `a10b2966-f366-46f2-a22a-ca15e9b8caed`
- **source:** onboarding
- **slug:** `b-b-belvedere-castelluccio-valmaggiore-castelluccio-valmaggiore`
- **città:** Castelluccio Valmaggiore
- **indirizzo:** Via Sotto le Mura, 66, 71020 Castelluccio Valmaggiore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-belvedere-castelluccio-valmaggiore-castelluccio-valmaggiore
- **sito:** https://yusufrecommends.com/belvedere-dei-monti-dauni-di-castelluccio-valmaggiore-castelluccio-valmaggiore-italy
- **Google Maps:** https://maps.google.com/?cid=8078381750534987620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-belvedere-castelluccio-valmaggiore-castelluccio-valmaggiore.it.html

### 15. La Meiro
- **id:** `575ed085-ad6c-454e-919c-0b0ce6bdefbd`
- **source:** onboarding
- **slug:** `la-meiro-castelmagno`
- **città:** Castelmagno
- **indirizzo:** Via dei Pinet, 1, 12020 Castelmagno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meiro-castelmagno
- **sito:** https://www.terredicastelmagno.com/
- **Google Maps:** https://maps.google.com/?cid=5225991362374716483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meiro-castelmagno.it.html

### 16. B&Bike Como Lake
- **id:** `3a807ff8-93d2-4da9-afb1-15cdd94b025c`
- **source:** onboarding
- **slug:** `b-bike-como-lake-castelmarte`
- **città:** Castelmarte
- **indirizzo:** Via Lambro, 27, 22030 Castelmarte CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-bike-como-lake-castelmarte
- **sito:** https://bikecomolake.it/
- **Google Maps:** https://maps.google.com/?cid=5206856948304496076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-bike-como-lake-castelmarte.it.html

### 17. Hotel Meridiana
- **id:** `dcb91179-8b54-43bd-bf82-a86f680f5e56`
- **source:** onboarding
- **slug:** `hotel-meridiana-castelmassa`
- **città:** Castelmassa
- **indirizzo:** Via prov. Eridania 2 ( Interno Via Saba ), 45035 Castelmassa RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meridiana-castelmassa
- **sito:** http://spazioinwind.libero.it/hotelmeridiana/
- **Google Maps:** https://maps.google.com/?cid=6210328243688797575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meridiana-castelmassa.it.html

### 18. B&b Lume
- **id:** `71ca07b4-bdb6-496b-9f04-fdc331974de3`
- **source:** onboarding
- **slug:** `b-b-lume-castelmauro`
- **città:** Castelmauro
- **indirizzo:** SP78, 47, 86030 Castelmauro CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lume-castelmauro
- **sito:** https://www.trattorialafornacella.it/index.html
- **Google Maps:** https://maps.google.com/?cid=6240923269194284710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lume-castelmauro.it.html

### 19. Parco delle Stelle
- **id:** `daab8694-23ee-4227-b02c-6922dfa23301`
- **source:** onboarding
- **slug:** `parco-delle-stelle-castelmauro`
- **città:** Castelmauro
- **indirizzo:** Via Fonticella, 86031 Castelmauro CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-delle-stelle-castelmauro
- **sito:** http://www.parcodellestelle.net/
- **Google Maps:** https://maps.google.com/?cid=10601317689825629090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-delle-stelle-castelmauro.it.html

### 20. Agriturismo Grotta dell'Eremita
- **id:** `5b714d98-3326-43a7-b7b8-7ad48ab39f74`
- **source:** onboarding
- **slug:** `agriturismo-grotta-dell-eremita-accettura`
- **città:** Castelmezzano
- **indirizzo:** Contrada, 1, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-grotta-dell-eremita-accettura
- **sito:** http://www.grottadelleremita.com/
- **Google Maps:** https://maps.google.com/?cid=1658329998043704164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-grotta-dell-eremita-accettura.it.html

### 21. Agriturismo Il Molino Della Contessa
- **id:** `5c97b47b-6bef-455f-b1f5-66e0806706f8`
- **source:** onboarding
- **slug:** `agriturismo-il-molino-della-contessa-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Località, Str. Interpoderale Santa Croce Camastra, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-molino-della-contessa-castelmezzano
- **sito:** http://www.molinodellacontessa.com/
- **Google Maps:** https://maps.google.com/?cid=3459515645149192507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-molino-della-contessa-castelmezzano.it.html

### 22. B&B Al Castello Castelmezzano
- **id:** `d5ea45ff-db9a-48a8-9b36-14d3ee8f1756`
- **source:** onboarding
- **slug:** `b-b-al-castello-castelmezzano-calciano`
- **città:** Castelmezzano
- **indirizzo:** Vico Largo Castello, 34, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castello-castelmezzano-calciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2228179684223675480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castello-castelmezzano-calciano.it.html

### 23. B&B Al Vico Pepe
- **id:** `4aa17d42-949f-4f90-bf46-c591ad202d49`
- **source:** onboarding
- **slug:** `b-b-al-vico-pepe-accettura`
- **città:** Castelmezzano
- **indirizzo:** Vico Storto Pepe, 17, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vico-pepe-accettura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2559805969969812079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vico-pepe-accettura.it.html

### 24. B&B La casa di Giulietta
- **id:** `e41765d6-007f-4514-8c77-b35841189990`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-giulietta-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Via Giuseppe Garibaldi, 18, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-giulietta-castelmezzano
- **sito:** http://www.lacasadigiulietta.net/
- **Google Maps:** https://maps.google.com/?cid=3548789003531616518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-giulietta-castelmezzano.it.html

### 25. Hotel Dolomiti Castelmezzano
- **id:** `d67d844e-cdbf-4744-88ea-f5ff2f6fb101`
- **source:** onboarding
- **slug:** `hotel-dolomiti-castelmezzano-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Via Michele Volini, 19, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-castelmezzano-castelmezzano
- **sito:** https://hoteldolomiticastelmezzano.com/
- **Google Maps:** https://maps.google.com/?cid=14286585973209916770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-castelmezzano-castelmezzano.it.html

### 26. Il Gelsomino
- **id:** `846713be-f419-4b82-810c-65e4104319da`
- **source:** onboarding
- **slug:** `il-gelsomino-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Via Regina Margherita, 50, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gelsomino-castelmezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3410078814999715227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gelsomino-castelmezzano.it.html

### 27. La Casa nel verde
- **id:** `2115d6a8-a503-4664-a27f-0b3d75e71b28`
- **source:** onboarding
- **slug:** `la-casa-nel-verde-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Contrada Calese, 30, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-verde-castelmezzano
- **sito:** https://www.beblacasanelverde.it/
- **Google Maps:** https://maps.google.com/?cid=16750547874240295669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-verde-castelmezzano.it.html

### 28. La Locanda di Castromediano
- **id:** `25575b87-8ee3-47cd-ac7f-7d3da31521b6`
- **source:** onboarding
- **slug:** `la-locanda-di-castromediano-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** Via Michele Volini, 50, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-castromediano-castelmezzano
- **sito:** http://www.beccodellacivetta.it/
- **Google Maps:** https://maps.google.com/?cid=17568374400570554423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-castromediano-castelmezzano.it.html

### 29. La Panoramica
- **id:** `012b8d8a-7af8-48d6-8393-413fc472dfc4`
- **source:** onboarding
- **slug:** `la-panoramica-accettura`
- **città:** Castelmezzano
- **indirizzo:** Via Michele Trivigno, 19, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-panoramica-accettura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7501674120849484402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-panoramica-accettura.it.html

### 30. Mirutt B&B & Wellness
- **id:** `49cbc074-3f80-47d7-b9ed-892c25733814`
- **source:** onboarding
- **slug:** `mirutt-b-b-wellness-accettura`
- **città:** Castelmezzano
- **indirizzo:** Vico Primo Castello, 8, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirutt-b-b-wellness-accettura
- **sito:** https://mirutt.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=17221178514849517586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirutt-b-b-wellness-accettura.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
