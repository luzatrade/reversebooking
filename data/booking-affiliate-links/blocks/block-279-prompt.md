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

## Batch 279 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Palazzo Resilente
- **id:** `1543a704-8ea3-4bb0-a8a9-56387128fd61`
- **source:** onboarding
- **slug:** `palazzo-resilente-cannalonga`
- **città:** Cannalonga
- **indirizzo:** Via Velina, 102, 84040 Velina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-resilente-cannalonga
- **sito:** https://palazzoresilente.com/it/
- **Google Maps:** https://maps.google.com/?cid=12285968440175443094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-resilente-cannalonga.it.html

### 2. Affittacamere Bella Treccia
- **id:** `e916cb2c-dfde-4239-8170-30cc164b3fbf`
- **source:** onboarding
- **slug:** `affittacamere-bella-treccia-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo Selvetta, 44, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bella-treccia-cannara
- **sito:** https://www.affittacamerebellatreccia.it/index.php
- **Google Maps:** https://maps.google.com/?cid=15421172689559909193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bella-treccia-cannara.it.html

### 3. Agriturismo Il Cicaleto Cannara
- **id:** `c3fba3d2-e378-46cb-b484-8401d9e0211c`
- **source:** onboarding
- **slug:** `agriturismo-il-cicaleto-cannara-cannara`
- **città:** Cannara
- **indirizzo:** 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-cicaleto-cannara-cannara
- **sito:** http://www.ilcicaleto.it/
- **Google Maps:** https://maps.google.com/?cid=11656110184072102537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-cicaleto-cannara-cannara.it.html

### 4. AGRITURISMO INCANTO DELLA NATURA
- **id:** `8baf52e6-1f7b-48f4-a458-b3092cbf07dd`
- **source:** onboarding
- **slug:** `agriturismo-incanto-della-natura-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo Conversino, 171, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-incanto-della-natura-cannara
- **sito:** https://www.incantodellanatura.com/
- **Google Maps:** https://maps.google.com/?cid=4720113217806986512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-incanto-della-natura-cannara.it.html

### 5. Agriturismo L'Uliveto Magico
- **id:** `aaeebd2a-d9e7-4e80-bcd6-d2632e89f7bf`
- **source:** onboarding
- **slug:** `agriturismo-l-uliveto-magico-cannara`
- **città:** Cannara
- **indirizzo:** Via cicaleto, 1, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-uliveto-magico-cannara
- **sito:** https://www.ulivetomagico.it/
- **Google Maps:** https://maps.google.com/?cid=1424056688706068440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-uliveto-magico-cannara.it.html

### 6. Al Vecchio Pozzo
- **id:** `f6a3c509-5eb4-4bf2-a5ca-4e92cc738474`
- **source:** onboarding
- **slug:** `al-vecchio-pozzo-cannara`
- **città:** Cannara
- **indirizzo:** Via Fornaci, 156, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecchio-pozzo-cannara
- **sito:** https://www.alvecchiopozzo.it/
- **Google Maps:** https://maps.google.com/?cid=6166066828105414285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecchio-pozzo-cannara.it.html

### 7. b & b antica dimora delle acque
- **id:** `2eb8d481-7898-426a-b47b-8e77459b260a`
- **source:** onboarding
- **slug:** `b-b-antica-dimora-delle-acque-cannara`
- **città:** Cannara
- **indirizzo:** Via del Borgo, 2, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-dimora-delle-acque-cannara
- **sito:** http://www.anticadimoradelleacque.com/
- **Google Maps:** https://maps.google.com/?cid=18317980404225715474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-dimora-delle-acque-cannara.it.html

### 8. B&B Cuor di Lavanda
- **id:** `9b341a26-758f-4c83-9c7b-2de154f0ba89`
- **source:** onboarding
- **slug:** `b-b-cuor-di-lavanda-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo S.S. Apostoli, 101, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cuor-di-lavanda-cannara
- **sito:** http://www.cuordilavanda.com/
- **Google Maps:** https://maps.google.com/?cid=2574226543711484978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cuor-di-lavanda-cannara.it.html

### 9. B&B La Casa dei Tigli Cannara
- **id:** `89c228ce-0fb5-4e15-8abb-56a6bcb1316e`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-tigli-cannara-cannara`
- **città:** Cannara
- **indirizzo:** Via Destra Topino, 123, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-tigli-cannara-cannara
- **sito:** https://www.lacasadeitigli.com/it
- **Google Maps:** https://maps.google.com/?cid=17486060197384694510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-tigli-cannara-cannara.it.html

### 10. Bed And Breakfast Barbara Assisi
- **id:** `f7903197-4acd-422b-8646-466b33e3bb49`
- **source:** onboarding
- **slug:** `bed-and-breakfast-barbara-assisi-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo Bevagna, 29, 06033 Cannara PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-barbara-assisi-cannara
- **sito:** http://www.barbarabb.it/
- **Google Maps:** https://maps.google.com/?cid=8529192757930205943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-barbara-assisi-cannara.it.html

### 11. Bed and Breakfast Ciancaleoni
- **id:** `a9fb4afd-7c61-4f6b-bce3-994dd7dfd81d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ciancaleoni-cannara`
- **città:** Cannara
- **indirizzo:** Via Fontanella, 10, 06181 Rivotorto PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ciancaleoni-cannara
- **sito:** http://www.ciancaleonivacanze.it/
- **Google Maps:** https://maps.google.com/?cid=3696699182203358712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ciancaleoni-cannara.it.html

### 12. Bed and Breakfast da Patty - Cannara
- **id:** `51d17c34-db43-40a0-97a0-b01670404809`
- **source:** onboarding
- **slug:** `bed-and-breakfast-da-patty-cannara-cannara`
- **città:** Cannara
- **indirizzo:** Via S. Donato, 1, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-da-patty-cannara-cannara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10546774898917893153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-da-patty-cannara-cannara.it.html

### 13. Bed And Breakfast Madonna Del Latte
- **id:** `38f70e9c-243f-49bc-9b02-e57c7702ffee`
- **source:** onboarding
- **slug:** `bed-and-breakfast-madonna-del-latte-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo Pilercio, 30, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-madonna-del-latte-cannara
- **sito:** http://madonnadelatte-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=4012768583602866736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-madonna-del-latte-cannara.it.html

### 14. Hotel Cenacolo
- **id:** `39b29a82-4a3a-4e62-9414-d892627fe64a`
- **source:** onboarding
- **slug:** `hotel-cenacolo-cannara`
- **città:** Cannara
- **indirizzo:** Viale Patrono d'Italia, 70, 06181 Santa Maria degli Angeli PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cenacolo-cannara
- **sito:** http://www.hotelcenacolo.com/
- **Google Maps:** https://maps.google.com/?cid=8593160779783310260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cenacolo-cannara.it.html

### 15. Il Vialetto
- **id:** `36f07e4a-0b3b-4b64-beca-5234c3ced427`
- **source:** onboarding
- **slug:** `il-vialetto-cannara`
- **città:** Cannara
- **indirizzo:** Parco XXV Aprile, 15B, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vialetto-cannara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7639642148846482611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vialetto-cannara.it.html

### 16. La Dolce Vista Umbria Bed&Breakfast
- **id:** `b1e2f2e0-986e-4626-84ba-0aaeb5242fd4`
- **source:** onboarding
- **slug:** `la-dolce-vista-umbria-bed-breakfast-cannara`
- **città:** Cannara
- **indirizzo:** Vocabolo Conversino, 164/a, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vista-umbria-bed-breakfast-cannara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9376022536390598061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vista-umbria-bed-breakfast-cannara.it.html

### 17. La Residenza Di Bacco
- **id:** `f0a86beb-fc30-4a64-9a40-f7cb1d0540e6`
- **source:** onboarding
- **slug:** `la-residenza-di-bacco-cannara`
- **città:** Cannara
- **indirizzo:** Via Collemancio, 25, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-residenza-di-bacco-cannara
- **sito:** https://luxeit.cyou/residenza-di-bacco-tni9f1
- **Google Maps:** https://maps.google.com/?cid=10637446367608764433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-residenza-di-bacco-cannara.it.html

### 18. Le Vecchie Mura B & B
- **id:** `a281992e-e0ed-424d-8cd5-8005d9201802`
- **source:** onboarding
- **slug:** `le-vecchie-mura-b-b-cannara`
- **città:** Cannara
- **indirizzo:** Piazza S. Matteo, 22, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vecchie-mura-b-b-cannara
- **sito:** http://www.levecchiemuracannara.it/
- **Google Maps:** https://maps.google.com/?cid=6561154370374165590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vecchie-mura-b-b-cannara.it.html

### 19. Palazzo delle Signorine
- **id:** `adb6792f-282b-444b-9e57-29c83abe0e23`
- **source:** onboarding
- **slug:** `palazzo-delle-signorine-cannara`
- **città:** Cannara
- **indirizzo:** Piazza Corte Vecchia, 12, 06033 Cannara PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-delle-signorine-cannara
- **sito:** http://www.palazzodellesignorine.it/
- **Google Maps:** https://maps.google.com/?cid=17072072751006473873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-delle-signorine-cannara.it.html

### 20. Arancioamaro Ristorante Hotel
- **id:** `066ffab5-380a-41e0-a432-aa4e8e55d754`
- **source:** onboarding
- **slug:** `arancioamaro-ristorante-hotel-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Viale delle Magnolie, 13, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arancioamaro-ristorante-hotel-cannero-riviera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7376685931472814095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arancioamaro-ristorante-hotel-cannero-riviera.it.html

### 21. B&B Casa al Mulino
- **id:** `6287e802-6d83-4088-89b7-b8153d0688a6`
- **source:** onboarding
- **slug:** `b-b-casa-al-mulino-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via del Molino, 4, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-al-mulino-cannero-riviera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6715047161291702019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-al-mulino-cannero-riviera.it.html

### 22. B&B Casa Banano
- **id:** `ad7abebd-0020-4b33-8517-6ddb0178df5b`
- **source:** onboarding
- **slug:** `b-b-casa-banano-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via Guglielmo Marconi, 30, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-banano-cannero-riviera
- **sito:** http://www.casabanano.it/
- **Google Maps:** https://maps.google.com/?cid=10401118227174110422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-banano-cannero-riviera.it.html

### 23. B&B Casa Forster
- **id:** `7db01455-4bd8-4801-a073-8c261aadb3f7`
- **source:** onboarding
- **slug:** `b-b-casa-forster-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via Panoramica, 10, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-forster-cannero-riviera
- **sito:** http://www.casaforster.it/
- **Google Maps:** https://maps.google.com/?cid=538726347913455828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-forster-cannero-riviera.it.html

### 24. Franziska's Place
- **id:** `3e7b6fb5-b925-4c6f-b8ee-cb57577abd50`
- **source:** onboarding
- **slug:** `franziska-s-place-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via Roma, 60, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/franziska-s-place-cannero-riviera
- **sito:** https://rf-lakevibes.com/de/franziskas-place
- **Google Maps:** https://maps.google.com/?cid=11937007898483479263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/franziska-s-place-cannero-riviera.it.html

### 25. Hapimag Resort Cannero
- **id:** `73953e51-98cc-4afc-a16c-5ae695f99ac5`
- **source:** onboarding
- **slug:** `hapimag-resort-cannero-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Viale delle Magnolie, 7, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hapimag-resort-cannero-cannero-riviera
- **sito:** https://www.hapimag.com/cannero
- **Google Maps:** https://maps.google.com/?cid=15118968232750543385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hapimag-resort-cannero-cannero-riviera.it.html

### 26. Hotel Cannero
- **id:** `407860ca-5136-4223-ac76-05d81e415801`
- **source:** onboarding
- **slug:** `hotel-cannero-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Piazza Umberto I, 2, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cannero-cannero-riviera
- **sito:** http://www.hotelcannero.com/
- **Google Maps:** https://maps.google.com/?cid=14864292835450534783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cannero-cannero-riviera.it.html

### 27. Hotel La Rondinella
- **id:** `a29d00b3-48bc-4ae7-a01f-04fcb370c583`
- **source:** onboarding
- **slug:** `hotel-la-rondinella-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Via Lodovico Sacchetti, 50, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-rondinella-cannero-riviera
- **sito:** http://www.hotellarondinella.it/
- **Google Maps:** https://maps.google.com/?cid=2361967997801417641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-rondinella-cannero-riviera.it.html

### 28. Hotel Sole
- **id:** `1312fa61-0588-4bae-b088-ecedc04fd8ca`
- **source:** onboarding
- **slug:** `hotel-sole-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** CIR 103016-ALB-00002 CIN IT103016A1UX8Z4B98, http://www.albergosole.it, Via Nuova per Cassino, 6, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-cannero-riviera
- **sito:** http://www.albergosole.it/
- **Google Maps:** https://maps.google.com/?cid=9966283094689809248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-cannero-riviera.it.html

### 29. Park Hotel Italia
- **id:** `c86c8f76-9a79-4d1f-ae40-57253e9f762c`
- **source:** onboarding
- **slug:** `park-hotel-italia-agra`
- **città:** Cannero Riviera
- **indirizzo:** Viale delle Magnolie, 19, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-italia-agra
- **sito:** http://www.parkhotelitalia.com/
- **Google Maps:** https://maps.google.com/?cid=12180297032853945205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-italia-agra.it.html

### 30. Residenza dei fiori
- **id:** `0d88357d-8079-48f0-bcff-48f90d483a00`
- **source:** onboarding
- **slug:** `residenza-dei-fiori-cannero-riviera`
- **città:** Cannero Riviera
- **indirizzo:** Piazza Umberto Primo, 2, 28821 Cannero Riviera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-dei-fiori-cannero-riviera
- **sito:** http://www.residenzadeifiori.com/
- **Google Maps:** https://maps.google.com/?cid=6232868613057808383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-dei-fiori-cannero-riviera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
