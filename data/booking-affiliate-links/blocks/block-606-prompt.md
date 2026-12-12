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

## Batch 606 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antica Interamnia
- **id:** `da855c68-367c-4e7e-bf91-5d38c26bf95b`
- **source:** onboarding
- **slug:** `antica-interamnia-teramo`
- **città:** Teramo
- **indirizzo:** Via dei Mosaici, 12, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-interamnia-teramo
- **sito:** http://www.anticainteramnia.com/
- **Google Maps:** https://maps.google.com/?cid=5524984624808457141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-interamnia-teramo.it.html

### 2. B&B letterario Palazzo Pistocchi
- **id:** `b1b6675d-1e8e-4c9f-bb15-030373f63136`
- **source:** onboarding
- **slug:** `b-b-letterario-palazzo-pistocchi-teramo`
- **città:** Teramo
- **indirizzo:** Vico Degli Orti, 15, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-letterario-palazzo-pistocchi-teramo
- **sito:** http://www.palazzopistocchi.com/
- **Google Maps:** https://maps.google.com/?cid=476175780327606719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-letterario-palazzo-pistocchi-teramo.it.html

### 3. Casa Amrita B&B
- **id:** `8d86df20-5715-4328-af61-de45f812a7dc`
- **source:** onboarding
- **slug:** `casa-amrita-b-b-teramo`
- **città:** Teramo
- **indirizzo:** Frazione Poggio San Vittorino, snc, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-amrita-b-b-teramo
- **sito:** https://casa-amrita.com/
- **Google Maps:** https://maps.google.com/?cid=15073451499225939823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-amrita-b-b-teramo.it.html

### 4. HOTEL ABRUZZI Teramo
- **id:** `cbb06b09-88f6-4e82-831b-dd1b94d59ed6`
- **source:** onboarding
- **slug:** `hotel-abruzzi-teramo-teramo`
- **città:** Teramo
- **indirizzo:** Viale Giuseppe Mazzini, 18, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abruzzi-teramo-teramo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5395460999921478323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abruzzi-teramo-teramo.it.html

### 5. Hotel Gran Sasso
- **id:** `9b89b61b-bbac-4409-a62f-6dfc97fccbe5`
- **source:** onboarding
- **slug:** `hotel-gran-sasso-teramo`
- **città:** Teramo
- **indirizzo:** Via Luigi Vinciguerra, 12, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-sasso-teramo
- **sito:** http://www.hotelgransassoteramo.it/
- **Google Maps:** https://maps.google.com/?cid=11220098263055714063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-sasso-teramo.it.html

### 6. Hotel Michelangelo
- **id:** `df9065c6-5638-4f0c-aa70-46aef1e4cad6`
- **source:** onboarding
- **slug:** `hotel-michelangelo-teramo`
- **città:** Teramo
- **indirizzo:** Viale A. de Paulis Fedele, 9, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-michelangelo-teramo
- **sito:** https://www.hotelmichelangeloteramo.it/
- **Google Maps:** https://maps.google.com/?cid=362032497428747877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-michelangelo-teramo.it.html

### 7. Park Hotel Sporting
- **id:** `ac7e9ac2-6e59-4590-9820-0f6cb21877f3`
- **source:** onboarding
- **slug:** `park-hotel-sporting-teramo`
- **città:** Teramo
- **indirizzo:** Via Alcide de Gasperi, 41, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-sporting-teramo
- **sito:** https://www.hotelsportingteramo.it/
- **Google Maps:** https://maps.google.com/?cid=2539276768805064618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-sporting-teramo.it.html

### 8. Villa Lidia Teramo B&B
- **id:** `a72ec931-af98-4d77-ad9b-3547b6611e10`
- **source:** onboarding
- **slug:** `villa-lidia-teramo-b-b-teramo`
- **città:** Teramo
- **indirizzo:** Via Cona, 93, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lidia-teramo-b-b-teramo
- **sito:** http://www.villalidiateramo.it/
- **Google Maps:** https://maps.google.com/?cid=12265444336130110567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lidia-teramo-b-b-teramo.it.html

### 9. Il Bordone del Pellegrino - B&B
- **id:** `4089c06b-d345-40f1-8fed-95dc901ef60b`
- **source:** onboarding
- **slug:** `il-bordone-del-pellegrino-b-b-terenzo`
- **città:** Terenzo
- **indirizzo:** Strada Castello di Casola, 34, 43040 Terenzo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bordone-del-pellegrino-b-b-terenzo
- **sito:** https://www.bordonedelpellegrino.it/
- **Google Maps:** https://maps.google.com/?cid=1854526779763589692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bordone-del-pellegrino-b-b-terenzo.it.html

### 10. Artemisia Sardegna | Guesthouse
- **id:** `a3edb646-b520-4901-8dc9-2c8d03f15030`
- **source:** onboarding
- **slug:** `artemisia-sardegna-guesthouse-tergu`
- **città:** Tergu
- **indirizzo:** Via Antonio Gramsci, 3, 07030 Tergu SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artemisia-sardegna-guesthouse-tergu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13393915798554977658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artemisia-sardegna-guesthouse-tergu.it.html

### 11. Affittacamere Lido Marchesana
- **id:** `93895359-c5d2-4578-b631-9980a926be75`
- **source:** onboarding
- **slug:** `affittacamere-lido-marchesana-terme-vigliatore`
- **città:** Terme Vigliatore
- **indirizzo:** Via Lungomare Marchesana, 155, 98050 Terme Vigliatore ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-lido-marchesana-terme-vigliatore
- **sito:** https://www.lidomarchesana.com/
- **Google Maps:** https://maps.google.com/?cid=17174343088371079925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-lido-marchesana-terme-vigliatore.it.html

### 12. Affittacamere
- **id:** `e44b3346-cda8-4d54-922e-25cd2971740a`
- **source:** onboarding
- **slug:** `affittacamere-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Piazza Terme, 11, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-termini-imerese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6306641838040874160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-termini-imerese.it.html

### 13. B&B Villa Fenice
- **id:** `8c26324f-168c-442a-bbbd-b1e60b2f9f6d`
- **source:** onboarding
- **slug:** `b-b-villa-fenice-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Contrada Ognibene, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-fenice-termini-imerese
- **sito:** https://www.bbvillafenice.it/it/
- **Google Maps:** https://maps.google.com/?cid=11673306594833175314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-fenice-termini-imerese.it.html

### 14. Casa Di Sylwia
- **id:** `e91f3b69-8eca-4690-8a3d-04da937bb036`
- **source:** onboarding
- **slug:** `casa-di-sylwia-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Via Torre dei Saccari, 18, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-sylwia-termini-imerese
- **sito:** https://booking.inreception.com/casadisylwia
- **Google Maps:** https://maps.google.com/?cid=17907448729366157009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-sylwia-termini-imerese.it.html

### 15. Hotel Piccolo
- **id:** `78b2d3b7-e133-4d82-86f2-ef151f491935`
- **source:** onboarding
- **slug:** `hotel-piccolo-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Via Ciaula, 10, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-termini-imerese
- **sito:** https://hotel-piccolo.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1480483449252269681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-termini-imerese.it.html

### 16. La casetta2.0
- **id:** `64ee95a3-87cd-4dda-9f9e-808c5f94db2a`
- **source:** onboarding
- **slug:** `la-casetta2-0-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Via Cannolo, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta2-0-termini-imerese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13816138928295377757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta2-0-termini-imerese.it.html

### 17. Orto Raccolto
- **id:** `61fdc52c-b72c-458b-8aee-4e94c969193a`
- **source:** onboarding
- **slug:** `orto-raccolto-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** Contrada Arancio, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orto-raccolto-termini-imerese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6818314828513384275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orto-raccolto-termini-imerese.it.html

### 18. Villa Calcasacco casa vacanza
- **id:** `0db6475c-e134-4c1f-b818-6339a74ad2b2`
- **source:** onboarding
- **slug:** `villa-calcasacco-casa-vacanza-termini-imerese`
- **città:** Termini Imerese
- **indirizzo:** C.da Calcasacco, 90018 Termini Imerese PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-calcasacco-casa-vacanza-termini-imerese
- **sito:** https://beb.it/villacalcasacco
- **Google Maps:** https://maps.google.com/?cid=1555159089233868176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-calcasacco-casa-vacanza-termini-imerese.it.html

### 19. Agriturismo La Quiete
- **id:** `ece4af14-c3c6-4401-973c-eabc20f7c917`
- **source:** onboarding
- **slug:** `agriturismo-la-quiete-termoli`
- **città:** Termoli
- **indirizzo:** Contrada Pontone Macchiozzi, 1, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quiete-termoli
- **sito:** http://www.agriturismolaquiete.eu/
- **Google Maps:** https://maps.google.com/?cid=8537457423101552033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quiete-termoli.it.html

### 20. B&B Arcafelice
- **id:** `4087b7f3-b2fc-493f-be69-2c0fe6688193`
- **source:** onboarding
- **slug:** `b-b-arcafelice-termoli`
- **città:** Termoli
- **indirizzo:** Rio del Mestolone, 2, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcafelice-termoli
- **sito:** https://beb.it/arcafelicetermoli
- **Google Maps:** https://maps.google.com/?cid=10475433031375453453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcafelice-termoli.it.html

### 21. B&B Oceano Rooms
- **id:** `cb7b1f24-6ae1-4a34-8513-5a58f680a343`
- **source:** onboarding
- **slug:** `b-b-oceano-rooms-termoli`
- **città:** Termoli
- **indirizzo:** Corso Fratelli Brigida, 81, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oceano-rooms-termoli
- **sito:** http://www.oceanorooms.it/
- **Google Maps:** https://maps.google.com/?cid=17222558362259095547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oceano-rooms-termoli.it.html

### 22. Corte Lissa Rooms
- **id:** `ec80c6de-7fd9-45c1-969e-c194ae36dd22`
- **source:** onboarding
- **slug:** `corte-lissa-rooms-termoli`
- **città:** Termoli
- **indirizzo:** Via Lissa, 101, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-lissa-rooms-termoli
- **sito:** https://www.cortelissa.com/
- **Google Maps:** https://maps.google.com/?cid=18442327685520066118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-lissa-rooms-termoli.it.html

### 23. Gallo's City Rooms
- **id:** `6b0171ef-64bf-4ea8-80b6-4e8d094d4ffb`
- **source:** onboarding
- **slug:** `gallo-s-city-rooms-termoli`
- **città:** Termoli
- **indirizzo:** Via Argentina, 62, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gallo-s-city-rooms-termoli
- **sito:** http://www.galloscityrooms.it/
- **Google Maps:** https://maps.google.com/?cid=16482660262186043746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gallo-s-city-rooms-termoli.it.html

### 24. Il Gallo con gli Stivali
- **id:** `3c0b996f-6720-4bfc-a566-2a6cb67ac012`
- **source:** onboarding
- **slug:** `il-gallo-con-gli-stivali-termoli`
- **città:** Termoli
- **indirizzo:** Via Sangro, 9, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gallo-con-gli-stivali-termoli
- **sito:** http://www.ilgalloconglistivali.it/
- **Google Maps:** https://maps.google.com/?cid=7276895590106726772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gallo-con-gli-stivali-termoli.it.html

### 25. ll Pentagono camere rooms
- **id:** `1cd4fad5-268b-4621-ab5c-1272dc3266ef`
- **source:** onboarding
- **slug:** `ll-pentagono-camere-rooms-termoli`
- **città:** Termoli
- **indirizzo:** Km7 da SS16 uscita ospedale direzione Guglionesi, SP111, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ll-pentagono-camere-rooms-termoli
- **sito:** https://www.hotelpentagono.it/
- **Google Maps:** https://maps.google.com/?cid=4320852429777260840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ll-pentagono-camere-rooms-termoli.it.html

### 26. Sea garden city
- **id:** `f3f4633c-6a20-4bc8-aa65-1f3db726532d`
- **source:** onboarding
- **slug:** `sea-garden-city-termoli`
- **città:** Termoli
- **indirizzo:** Via Nicola Mascilongo, 32, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-garden-city-termoli
- **sito:** https://www.seagardenrooms.com/
- **Google Maps:** https://maps.google.com/?cid=13553984146216386791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-garden-city-termoli.it.html

### 27. Viola di Mare rooms e parking affittacamere
- **id:** `83ba678b-a216-49e7-a42f-d7c6e38e5b49`
- **source:** onboarding
- **slug:** `viola-di-mare-rooms-e-parking-affittacamere-termoli`
- **città:** Termoli
- **indirizzo:** Via Tevere, 6/A, 86039 Termoli CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viola-di-mare-rooms-e-parking-affittacamere-termoli
- **sito:** http://www.bbvioladimare.it/
- **Google Maps:** https://maps.google.com/?cid=2075370252959262476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viola-di-mare-rooms-e-parking-affittacamere-termoli.it.html

### 28. Hotel Residence Montelago
- **id:** `741d07aa-59a3-465c-98eb-f0ea42cde039`
- **source:** onboarding
- **slug:** `hotel-residence-montelago-ternate`
- **città:** Ternate
- **indirizzo:** Via Roma, 32/34, 21020 Ternate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-montelago-ternate
- **sito:** http://www.hotelmontelago.com/
- **Google Maps:** https://maps.google.com/?cid=13092597119487013409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-montelago-ternate.it.html

### 29. B&B Il Giardino Di Venere‎ Bed and Breakfast Terni
- **id:** `bbdf3f4f-a295-45b8-8ff0-a0d6b26b698b`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-venere-bed-and-breakfast-tern-terni`
- **città:** Terni
- **indirizzo:** Str. di Cerreta, 5, 05100 Terni TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-venere-bed-and-breakfast-tern-terni
- **sito:** http://www.ilgiardinodivenere.it/
- **Google Maps:** https://maps.google.com/?cid=5086915992773568462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-venere-bed-and-breakfast-tern-terni.it.html

### 30. B&B LATTRAZIONEDELGECO
- **id:** `2d490dcb-43ff-453e-bd31-f826f5d695a4`
- **source:** onboarding
- **slug:** `b-b-lattrazionedelgeco-terni`
- **città:** Terni
- **indirizzo:** Cin: IT055032B407033513, B&B Lattrazionedelgeco, Str. di Collescipoli, 229, 05100 Terni TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lattrazionedelgeco-terni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12673421319007393649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lattrazionedelgeco-terni.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
