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

## Batch 155 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa Dorotei
- **id:** `9c43c89e-c52e-4144-bc58-612ccffbefa6`
- **source:** onboarding
- **slug:** `b-b-casa-dorotei-cortina-d-ampezzo`
- **città:** Belluno
- **indirizzo:** Via Pedeserva, 180, 32100 Belluno BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dorotei-cortina-d-ampezzo
- **sito:** https://bbcasadorotei.com/
- **Google Maps:** https://maps.google.com/?cid=14278304576666949672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dorotei-cortina-d-ampezzo.it.html

### 2. Bed & Wellness Fisterre
- **id:** `21947c5b-c711-46db-afde-aa805db3c5d4`
- **source:** onboarding
- **slug:** `bed-wellness-fisterre-belluno`
- **città:** Belluno
- **indirizzo:** Via Fisterre, 3, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-wellness-fisterre-belluno
- **sito:** http://www.bedandwellness.net/
- **Google Maps:** https://maps.google.com/?cid=1032318510099034695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-wellness-fisterre-belluno.it.html

### 3. Casa de Bertoldi - Agriturismo
- **id:** `2b8b355b-8674-416b-827c-2f9f2e13cdf6`
- **source:** onboarding
- **slug:** `casa-de-bertoldi-agriturismo-belluno`
- **città:** Belluno
- **indirizzo:** Villa alla Costa, Via Pedecastello, 40, 32024 Castion BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-de-bertoldi-agriturismo-belluno
- **sito:** http://www.casadebertoldi.it/
- **Google Maps:** https://maps.google.com/?cid=10586805993009965656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-de-bertoldi-agriturismo-belluno.it.html

### 4. Casa Fullin
- **id:** `29ac8451-817f-4b83-b26c-cce41b1a172b`
- **source:** onboarding
- **slug:** `casa-fullin-belluno`
- **città:** Belluno
- **indirizzo:** Via Cusighe, 3, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fullin-belluno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12886195720004545270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fullin-belluno.it.html

### 5. Casa Per Ferie Al Centro
- **id:** `37a08a40-3bb9-41d6-b06c-35fb0b7a079c`
- **source:** onboarding
- **slug:** `casa-per-ferie-al-centro-belluno`
- **città:** Belluno
- **indirizzo:** Piazza Giorgio Piloni, 11, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-per-ferie-al-centro-belluno
- **sito:** http://www.casaferie.diocesi.it/
- **Google Maps:** https://maps.google.com/?cid=3432376988089009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-per-ferie-al-centro-belluno.it.html

### 6. CasaZavi
- **id:** `e22439dc-ba97-4db3-a81e-54595726908e`
- **source:** onboarding
- **slug:** `casazavi-cortina-d-ampezzo`
- **città:** Belluno
- **indirizzo:** Via Luigi Zuppani, 4, 32100 Belluno BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casazavi-cortina-d-ampezzo
- **sito:** http://www.casazavi.it/
- **Google Maps:** https://maps.google.com/?cid=9875231352810575240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casazavi-cortina-d-ampezzo.it.html

### 7. Dolomiti Suite
- **id:** `9e100973-9c69-4c13-909e-02acf59c329f`
- **source:** onboarding
- **slug:** `dolomiti-suite-belluno`
- **città:** Belluno
- **indirizzo:** Via Feltre, 25, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomiti-suite-belluno
- **sito:** http://www.dolomitisuite.it/
- **Google Maps:** https://maps.google.com/?cid=16158984208850088957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomiti-suite-belluno.it.html

### 8. Dolomitiloungebelluno
- **id:** `2dafbaee-2ae7-4812-bd7a-745aa4d77623`
- **source:** onboarding
- **slug:** `dolomitiloungebelluno-belluno`
- **città:** Belluno
- **indirizzo:** Via Tisoi, 36, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomitiloungebelluno-belluno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3525373476497432946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomitiloungebelluno-belluno.it.html

### 9. DolomitiNice1
- **id:** `41304315-903f-4704-bf2a-38a53a6e1c1e`
- **source:** onboarding
- **slug:** `dolomitinice1-belluno`
- **città:** Belluno
- **indirizzo:** Via Cordevole, 82, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomitinice1-belluno
- **sito:** http://dolomitinice1.com/
- **Google Maps:** https://maps.google.com/?cid=16811726881609996979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomitinice1-belluno.it.html

### 10. DORMIRE CALDI Affittacamere
- **id:** `dfb2b494-1b4b-41f0-809e-bedce127e687`
- **source:** onboarding
- **slug:** `dormire-caldi-affittacamere-belluno`
- **città:** Belluno
- **indirizzo:** Via Cavassico Inferiore, 9, 32026 Trichiana BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dormire-caldi-affittacamere-belluno
- **sito:** https://dormirecaldi.it/
- **Google Maps:** https://maps.google.com/?cid=3068339689672978224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dormire-caldi-affittacamere-belluno.it.html

### 11. Gioz87
- **id:** `7ccbbd37-d904-4354-bde6-2330e56acfac`
- **source:** onboarding
- **slug:** `gioz87-belluno`
- **città:** Belluno
- **indirizzo:** Via Gioz, 87, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gioz87-belluno
- **sito:** http://www.gioz87.com/
- **Google Maps:** https://maps.google.com/?cid=2683698796291232820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gioz87-belluno.it.html

### 12. Hotel Europa Belluno
- **id:** `e8e6ed4d-703f-4a06-a281-671f0ba9a9bd`
- **source:** onboarding
- **slug:** `hotel-europa-belluno-belluno`
- **città:** Belluno
- **indirizzo:** Via Vittorio Veneto, 158/o, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-belluno-belluno
- **sito:** https://www.europabelluno.it/
- **Google Maps:** https://maps.google.com/?cid=1480997905143076379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-belluno-belluno.it.html

### 13. La Tieda - locazione turistica
- **id:** `7f1e24da-12fc-4511-b71c-2b82226777d6`
- **source:** onboarding
- **slug:** `la-tieda-locazione-turistica-belluno`
- **città:** Belluno
- **indirizzo:** Via Madeago, 26, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tieda-locazione-turistica-belluno
- **sito:** http://www.latieda.it/index.html
- **Google Maps:** https://maps.google.com/?cid=2501681473163545730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tieda-locazione-turistica-belluno.it.html

### 14. Park Hotel Villa Carpenada
- **id:** `edc761b1-880b-4800-833d-59e777948b64`
- **source:** onboarding
- **slug:** `park-hotel-villa-carpenada-belluno`
- **città:** Belluno
- **indirizzo:** Via Mier, 158, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villa-carpenada-belluno
- **sito:** http://www.hotelvillacarpenada.it/
- **Google Maps:** https://maps.google.com/?cid=1479671633970144688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villa-carpenada-belluno.it.html

### 15. Sky Garden & Wellness R.
- **id:** `2e4b2874-85fb-44f5-81d1-f544ec84edd7`
- **source:** onboarding
- **slug:** `sky-garden-wellness-r-belluno`
- **città:** Belluno
- **indirizzo:** Via Masi Simonetti, 26, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sky-garden-wellness-r-belluno
- **sito:** https://www.bedandwellness.net/
- **Google Maps:** https://maps.google.com/?cid=8861481196401127384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sky-garden-wellness-r-belluno.it.html

### 16. Suite Hotel Astor
- **id:** `20ce793d-cd04-4fc7-b47f-2d02cf699f3a`
- **source:** onboarding
- **slug:** `suite-hotel-astor-belluno`
- **città:** Belluno
- **indirizzo:** P.za, dei Martiri, 26, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-hotel-astor-belluno
- **sito:** http://www.astorbelluno.it/
- **Google Maps:** https://maps.google.com/?cid=10651626154512555748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-hotel-astor-belluno.it.html

### 17. Hotel Albergo Valentino
- **id:** `ba187750-4916-419b-ac52-42937aa10a1f`
- **source:** onboarding
- **slug:** `hotel-albergo-valentino-aicurzio`
- **città:** Bellusco
- **indirizzo:** Via Dante, 1, 20882 Bellusco MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-valentino-aicurzio
- **sito:** https://www.hotelalbergovalentino.it/
- **Google Maps:** https://maps.google.com/?cid=10936408433331452429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-valentino-aicurzio.it.html

### 18. A Taverna Intru u Vicu
- **id:** `c94200bb-1a8b-49af-8541-72eaca837fb5`
- **source:** onboarding
- **slug:** `a-taverna-intru-u-vicu-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** Vico Terzo Indipendenza, 7, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-taverna-intru-u-vicu-belmonte-calabro
- **sito:** https://atavernaintruvicu.com/
- **Google Maps:** https://maps.google.com/?cid=6582894901485245312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-taverna-intru-u-vicu-belmonte-calabro.it.html

### 19. B&B Il Muraglio
- **id:** `e5ced52c-1435-44ad-9362-1430ae0f92d8`
- **source:** onboarding
- **slug:** `b-b-il-muraglio-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** Via del Muraglio, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-muraglio-belmonte-calabro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=991574199929695469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-muraglio-belmonte-calabro.it.html

### 20. B&B La Casetta della Nonna Belmonte Calabro
- **id:** `4ef29502-39c9-497f-b152-5ae58542d8f3`
- **source:** onboarding
- **slug:** `b-b-la-casetta-della-nonna-belmonte-calabro-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** Via Ruccoli, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-della-nonna-belmonte-calabro-belmonte-calabro
- **sito:** https://beblacasettadellanonna.it/
- **Google Maps:** https://maps.google.com/?cid=3726945323518511209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-della-nonna-belmonte-calabro-belmonte-calabro.it.html

### 21. Il Flauto Magico B&B
- **id:** `261aae52-afd9-4080-9d5c-56075566faaa`
- **source:** onboarding
- **slug:** `il-flauto-magico-b-b-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** V. Antonio Verre, snc, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-flauto-magico-b-b-belmonte-calabro
- **sito:** https://www.flautomagicobelmonte.it/
- **Google Maps:** https://maps.google.com/?cid=7033494660482248521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-flauto-magico-b-b-belmonte-calabro.it.html

### 22. La Casa della Filanda
- **id:** `b1b76758-14de-4189-9c46-ca90ef5d1fdc`
- **source:** onboarding
- **slug:** `la-casa-della-filanda-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** Via Cavour, 13, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-della-filanda-belmonte-calabro
- **sito:** http://lacasadellafilanda.altervista.org/?doing_wp_cron=1682360593.5400559902191162109375
- **Google Maps:** https://maps.google.com/?cid=7718509620581274746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-della-filanda-belmonte-calabro.it.html

### 23. LA LOCANDA DEL SARTO
- **id:** `a2640927-1368-48e3-bce6-a7e6696de854`
- **source:** onboarding
- **slug:** `la-locanda-del-sarto-belmonte-calabro`
- **città:** Belmonte Calabro
- **indirizzo:** Viale Michele Bianchi, 33, 87033 Belmonte Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-sarto-belmonte-calabro
- **sito:** https://www.lalocandadelsarto.it/
- **Google Maps:** https://maps.google.com/?cid=11847407499391295594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-sarto-belmonte-calabro.it.html

### 24. Belmonte-Holiday
- **id:** `ff55ff36-e539-4e61-822d-2f62229b5bab`
- **source:** onboarding
- **slug:** `belmonte-holiday-belmonte-del-sannio`
- **città:** Belmonte del Sannio
- **indirizzo:** Via Cardarelli, 8, 86080 Belmonte del Sannio IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmonte-holiday-belmonte-del-sannio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4555796682897435213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmonte-holiday-belmonte-del-sannio.it.html

### 25. Arenarius Resort
- **id:** `f9868c2f-d48c-4283-9add-e58fb1cfd686`
- **source:** onboarding
- **slug:** `arenarius-resort-belmonte-in-sabina`
- **città:** Belmonte in Sabina
- **indirizzo:** Via cecola, 4, 02030 Ornaro RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arenarius-resort-belmonte-in-sabina
- **sito:** http://www.arenarius.it/
- **Google Maps:** https://maps.google.com/?cid=8499770518830625194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arenarius-resort-belmonte-in-sabina.it.html

### 26. La Noce di Creta Agriturismo Biologico - Osteria Nuova di Poggio Moiano - Rieti - In Sabina
- **id:** `371cfa63-bc4d-4664-be4f-cc6fde79c57d`
- **source:** onboarding
- **slug:** `la-noce-di-creta-agriturismo-biologico-osteria-n-belmonte-in-sabina`
- **città:** Belmonte in Sabina
- **indirizzo:** Vocabolo Colle Mastrangelo, 250, 02037 Osteria Nuova RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-noce-di-creta-agriturismo-biologico-osteria-n-belmonte-in-sabina
- **sito:** https://www.booking.com/Pulse-9dLkeq
- **Google Maps:** https://maps.google.com/?cid=15632780002714497754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-noce-di-creta-agriturismo-biologico-osteria-n-belmonte-in-sabina.it.html

### 27. Le Belle Rane
- **id:** `a2001a60-f5e1-45af-821d-badad53c01b5`
- **source:** onboarding
- **slug:** `le-belle-rane-belmonte-in-sabina`
- **città:** Belmonte in Sabina
- **indirizzo:** Via Valle Turano, 3, 02020 Belmonte In Sabina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-belle-rane-belmonte-in-sabina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10597128185326493942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-belle-rane-belmonte-in-sabina.it.html

### 28. Vespasiano Resort & Spa
- **id:** `cfff4c90-1bb3-4838-a446-030f78dcb72d`
- **source:** onboarding
- **slug:** `vespasiano-resort-spa-belmonte-in-sabina`
- **città:** Belmonte in Sabina
- **indirizzo:** Via Salaria per l'Aquila, 02015 Santa Rufina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vespasiano-resort-spa-belmonte-in-sabina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11501280753734304547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vespasiano-resort-spa-belmonte-in-sabina.it.html

### 29. Belmonte inn
- **id:** `0549da0d-b7d0-4e30-933b-553bb657b892`
- **source:** onboarding
- **slug:** `belmonte-inn-belmonte-piceno`
- **città:** Belmonte Piceno
- **indirizzo:** Contrada Colle Tenna, 63875 Belmonte Piceno FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmonte-inn-belmonte-piceno
- **sito:** https://www.facebook.com/BelmonteInn/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=8963499979603250028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmonte-inn-belmonte-piceno.it.html

### 30. Aura Club - La Fenice
- **id:** `caa6b557-eea5-4714-a7fb-fe957690fc56`
- **source:** onboarding
- **slug:** `aura-club-la-fenice-belpasso`
- **città:** Belpasso
- **indirizzo:** Via Roma, 268, 95032 Belpasso CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aura-club-la-fenice-belpasso
- **sito:** http://www.fenicehotel.io/
- **Google Maps:** https://maps.google.com/?cid=9455424030253266425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aura-club-la-fenice-belpasso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
