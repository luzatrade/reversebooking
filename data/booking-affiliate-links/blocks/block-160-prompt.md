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

## Batch 160 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo della Roccia
- **id:** `2566fcb9-1a52-444c-8477-412acd49d6f6`
- **source:** onboarding
- **slug:** `albergo-della-roccia-berceto`
- **città:** Berceto
- **indirizzo:** Via Martiri della Libertà, 2, 43040 Varano de' Melegari PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-roccia-berceto
- **sito:** http://www.albergodellaroccia.it/
- **Google Maps:** https://maps.google.com/?cid=10800821718980523777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-roccia-berceto.it.html

### 2. IL CORRIDORE - Piccolo Borgo Tralacosta
- **id:** `a53b9ee3-561b-4568-80a8-1c39f03ba58d`
- **source:** onboarding
- **slug:** `il-corridore-piccolo-borgo-tralacosta-berceto`
- **città:** Berceto
- **indirizzo:** Case Sparse Tralacosta, 105, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corridore-piccolo-borgo-tralacosta-berceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7520632971557676030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corridore-piccolo-borgo-tralacosta-berceto.it.html

### 3. La Casa dei Nonni - Room & Breakfast
- **id:** `f8a4a253-c754-499f-8c4f-d4ac1c566f2b`
- **source:** onboarding
- **slug:** `la-casa-dei-nonni-room-breakfast-berceto`
- **città:** Berceto
- **indirizzo:** Via Pier Maria Rossi, 8, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-nonni-room-breakfast-berceto
- **sito:** http://www.lacasadeinonniberceto.it/
- **Google Maps:** https://maps.google.com/?cid=1104739077083669255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-nonni-room-breakfast-berceto.it.html

### 4. La Casa di Marty B&B
- **id:** `ed6065b5-cee9-4922-8e4b-89cc6e199bb6`
- **source:** onboarding
- **slug:** `la-casa-di-marty-b-b-berceto`
- **città:** Berceto
- **indirizzo:** Via Valenti, 8, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-marty-b-b-berceto
- **sito:** https://lacasadimarty.com/
- **Google Maps:** https://maps.google.com/?cid=4829116090845518315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-marty-b-b-berceto.it.html

### 5. La Ghiandaia - Casa vacanze B&B - Berceto
- **id:** `e13be4e2-04c7-49ce-854a-e60f4c312025`
- **source:** onboarding
- **slug:** `la-ghiandaia-casa-vacanze-b-b-berceto-berceto`
- **città:** Berceto
- **indirizzo:** Località Piano di Bilù, 208 bis, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ghiandaia-casa-vacanze-b-b-berceto-berceto
- **sito:** https://laghiandaiaberceto.it/
- **Google Maps:** https://maps.google.com/?cid=3624950841003102262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ghiandaia-casa-vacanze-b-b-berceto-berceto.it.html

### 6. La Lupa e l'Orso
- **id:** `214daf26-cafa-4259-b34e-3fd5af154150`
- **source:** onboarding
- **slug:** `la-lupa-e-l-orso-berceto`
- **città:** Berceto
- **indirizzo:** Località la valle, 92, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-lupa-e-l-orso-berceto
- **sito:** http://www.lalupaelorso.it/
- **Google Maps:** https://maps.google.com/?cid=9190266890047689545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-lupa-e-l-orso-berceto.it.html

### 7. Notte Rosa Suites & Relax
- **id:** `f0adca01-09c0-48d3-b6a5-a23e313e809f`
- **source:** onboarding
- **slug:** `notte-rosa-suites-relax-berceto`
- **città:** Berceto
- **indirizzo:** Str. Caselle, 38, 43045 Fornovo di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/notte-rosa-suites-relax-berceto
- **sito:** https://www.notterosarelax.com/
- **Google Maps:** https://maps.google.com/?cid=3003254709436686399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/notte-rosa-suites-relax-berceto.it.html

### 8. Ristorante Hotel Bersè
- **id:** `ad145122-1271-4b2d-b32d-c5ccdce55527`
- **source:** onboarding
- **slug:** `ristorante-hotel-berse-berceto`
- **città:** Berceto
- **indirizzo:** Loc. Groppo San Giovanni, 43042 Groppo san giovanni PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-berse-berceto
- **sito:** http://www.berse.it/
- **Google Maps:** https://maps.google.com/?cid=16051490380341417806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-berse-berceto.it.html

### 9. Segarati Relax Albergo Diffuso
- **id:** `16ee4bc0-6566-46db-88e5-73b36a863071`
- **source:** onboarding
- **slug:** `segarati-relax-albergo-diffuso-berceto`
- **città:** Berceto
- **indirizzo:** 43032 Segarati PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/segarati-relax-albergo-diffuso-berceto
- **sito:** https://www.segarati.com/
- **Google Maps:** https://maps.google.com/?cid=7098892473539017670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/segarati-relax-albergo-diffuso-berceto.it.html

### 10. Agriturismo B&B Domo de Resteblas
- **id:** `b2958ff3-4e68-46a6-a6c9-6c43554a48df`
- **source:** onboarding
- **slug:** `agriturismo-b-b-domo-de-resteblas-berchidda`
- **città:** Berchidda
- **indirizzo:** Strada del Lago Coghinas, 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-domo-de-resteblas-berchidda
- **sito:** https://www.agriturismoberchidda.com/
- **Google Maps:** https://maps.google.com/?cid=3411122534554119588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-domo-de-resteblas-berchidda.it.html

### 11. B&B San Michele
- **id:** `cd0a8e28-b694-4a8b-a1e3-40903a43f021`
- **source:** onboarding
- **slug:** `b-b-san-michele-berchidda`
- **città:** Berchidda
- **indirizzo:** localita sa ena e sas multas, 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-michele-berchidda
- **sito:** https://www.booking.com/hotel/it/b-amp-b-san-michele-berchidda1.it.html?aid=397594&label=gog235jc-1FCAEoggI46AdIM1gDaHGIAQGYARS4ARfIAQzYAQHoAQH4AQOIAgGoAgO4Ap3m-pUGwAIB0gIkNTIyOGRjNjYtMDkzOC00Yjc2LWI0NzgtY2U4MmQ0MDc0ZDE52AIF4AIB&sid=22ee0577ea7a031b5a4741b8658e1ee2&all_sr_blocks=137719901_86923853_2_0_0,137719905_86923853_2_0_0;checkin=2022-10-12;checkout=2022-10-13;dest_id=-111468;dest_type=city;dist=0;group_adults=4;group_children=0;hapos=1;highlighted_blocks=137719901_86923853_2_0_0,137719905_86923853_2_0_0;hpos=1;matching_block_id=137719901_86923853_2_0_0;no_rooms=2;req_adults=4;req_children=0;room1=A,A;room2=A,A;sb_price_type=total;sr_order=popularity;sr_pri_blocks=137719901_86923853_2_0_0__6000,137719905_86923853_2_0_0__6000;srepoch=1656664871;srpvid=d3763d128d72004a;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=11362386929734388581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-michele-berchidda.it.html

### 12. Bed & Breakfast Su Dezzi
- **id:** `92fbfcb8-c920-4419-8f28-6c521d99390a`
- **source:** onboarding
- **slug:** `bed-breakfast-su-dezzi-berchidda`
- **città:** Berchidda
- **indirizzo:** 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-su-dezzi-berchidda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16577648375806621606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-su-dezzi-berchidda.it.html

### 13. Hotel Ristorante Nuovo Limbara
- **id:** `ad57da31-fe0c-4caf-bb31-b5a494bdd678`
- **source:** onboarding
- **slug:** `hotel-ristorante-nuovo-limbara-berchidda`
- **città:** Berchidda
- **indirizzo:** Via Coghinas, 1, 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-nuovo-limbara-berchidda
- **sito:** http://www.nuovolimbara.it/
- **Google Maps:** https://maps.google.com/?cid=2079550847669398094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-nuovo-limbara-berchidda.it.html

### 14. HOTEL SOS CHELVOS
- **id:** `2f9807e3-7eb0-4a34-b43c-7581d59e7a51`
- **source:** onboarding
- **slug:** `hotel-sos-chelvos-berchidda`
- **città:** Berchidda
- **indirizzo:** Via Umberto I, 52, 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sos-chelvos-berchidda
- **sito:** https://hotel-sos-chelvos.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=7211053264792560324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sos-chelvos-berchidda.it.html

### 15. Vermentino in Jazz
- **id:** `c905026f-fa48-4e4e-b697-6d917192aea0`
- **source:** onboarding
- **slug:** `vermentino-in-jazz-berchidda`
- **città:** Berchidda
- **indirizzo:** Via del Vermentino, 07022 Berchidda OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vermentino-in-jazz-berchidda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9498436075089928815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vermentino-in-jazz-berchidda.it.html

### 16. B&B Barbettini
- **id:** `64e8e6fb-6f80-4754-85eb-5c32f51160d8`
- **source:** onboarding
- **slug:** `b-b-barbettini-bereguardo`
- **città:** Bereguardo
- **indirizzo:** Via della Roveda, 30, 27021 Bereguardo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-barbettini-bereguardo
- **sito:** http://barbettini.it/
- **Google Maps:** https://maps.google.com/?cid=6721824060546005043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-barbettini-bereguardo.it.html

### 17. B&B Due Fiumi 1908
- **id:** `662afe5e-5547-4bc3-ad66-7eb542957e0a`
- **source:** onboarding
- **slug:** `b-b-due-fiumi-1908-bereguardo`
- **città:** Bereguardo
- **indirizzo:** Via Garibaldi, 20, 27020 Travacò Siccomario PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-due-fiumi-1908-bereguardo
- **sito:** https://duefiumi1908.com/
- **Google Maps:** https://maps.google.com/?cid=1388147526258251808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-due-fiumi-1908-bereguardo.it.html

### 18. B&B Sarita's Rooms
- **id:** `3550d6c2-1b23-4edc-b406-98c24b1203e4`
- **source:** onboarding
- **slug:** `b-b-sarita-s-rooms-bereguardo`
- **città:** Bereguardo
- **indirizzo:** Via Enrico Berlinguer, 9, 27012 Certosa di Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sarita-s-rooms-bereguardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=717324111651771663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sarita-s-rooms-bereguardo.it.html

### 19. Hotel De La Ville
- **id:** `88bb4579-b9b7-4943-b46b-53c13ffde78e`
- **source:** onboarding
- **slug:** `hotel-de-la-ville-albuzzano`
- **città:** Bereguardo
- **indirizzo:** Via Ticino, 44, 27021 Bereguardo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-la-ville-albuzzano
- **sito:** https://www.hotel-delaville.com/
- **Google Maps:** https://maps.google.com/?cid=2093688342672459417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-la-ville-albuzzano.it.html

### 20. Omnia Solida
- **id:** `5af031e5-0cf6-41a2-af6b-7a35e207f5c3`
- **source:** onboarding
- **slug:** `omnia-solida-bereguardo`
- **città:** Bereguardo
- **indirizzo:** Via Sant'Antonio, 8, 27021 Bereguardo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/omnia-solida-bereguardo
- **sito:** https://omniasolida.com/
- **Google Maps:** https://maps.google.com/?cid=4374391113089994030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/omnia-solida-bereguardo.it.html

### 21. Un letto nel cortile - Casa vacanze
- **id:** `c9c0b0d2-418f-44c2-9587-8ca8520a0247`
- **source:** onboarding
- **slug:** `un-letto-nel-cortile-casa-vacanze-bereguardo`
- **città:** Bereguardo
- **indirizzo:** Vicolo Cortile, 21, 27021 Bereguardo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-letto-nel-cortile-casa-vacanze-bereguardo
- **sito:** http://www.unlettonelcortile.com/
- **Google Maps:** https://maps.google.com/?cid=14994103502656489848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-letto-nel-cortile-casa-vacanze-bereguardo.it.html

### 22. Il Noccioletto
- **id:** `77e16a28-3791-47d4-94b7-21075307fab2`
- **source:** onboarding
- **slug:** `il-noccioletto-bergamasco`
- **città:** Bergamasco
- **indirizzo:** Via Alessandria, 51, 14046 Cascina Gherlobbia AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-noccioletto-bergamasco
- **sito:** https://www.ilnoccioletto.eu/
- **Google Maps:** https://maps.google.com/?cid=2956797849146318000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-noccioletto-bergamasco.it.html

### 23. Academia Residence
- **id:** `87ede306-06af-4b2a-b4de-d9c03f965063`
- **source:** onboarding
- **slug:** `academia-residence-bergamo`
- **città:** Bergamo
- **indirizzo:** Via San Tomaso, 50, 24121 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/academia-residence-bergamo
- **sito:** http://www.academia-resort.com/
- **Google Maps:** https://maps.google.com/?cid=396381096964412100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/academia-residence-bergamo.it.html

### 24. Al Duca B&B - Bergamo centro - con piscina
- **id:** `26af5877-3900-433f-bc4b-916fd6d66463`
- **source:** onboarding
- **slug:** `al-duca-b-b-bergamo-centro-con-piscina-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Duca degli Abruzzi, 7, 24122 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-duca-b-b-bergamo-centro-con-piscina-bergamo
- **sito:** http://www.bbalduca.it/
- **Google Maps:** https://maps.google.com/?cid=1659611970453736991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-duca-b-b-bergamo-centro-con-piscina-bergamo.it.html

### 25. B&B A Casa Mia
- **id:** `a9cc6a59-015b-4c39-b8cb-f14a67e97797`
- **source:** onboarding
- **slug:** `b-b-a-casa-mia-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Degli Orti, 1, 24129 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-mia-bergamo
- **sito:** http://www.bbacasamiabergamo.it/
- **Google Maps:** https://maps.google.com/?cid=16652123042052788929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-mia-bergamo.it.html

### 26. B&B Antica Dimora - in Historic Residence
- **id:** `8331f599-9d84-4ea9-b851-0b6a8b4ad180`
- **source:** onboarding
- **slug:** `b-b-antica-dimora-in-historic-residence-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Pignolo, 65, 24121 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-dimora-in-historic-residence-bergamo
- **sito:** http://www.anticadimora.bergamo.it/
- **Google Maps:** https://maps.google.com/?cid=15160215913639909173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-dimora-in-historic-residence-bergamo.it.html

### 27. B&B Bergamo Alta
- **id:** `d3f036ba-431c-4265-bf42-b03b5b3db081`
- **source:** onboarding
- **slug:** `b-b-bergamo-alta-bergamo`
- **città:** Bergamo
- **indirizzo:** Via S. Lorenzo, 24, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bergamo-alta-bergamo
- **sito:** http://www.bergamoaltabb.it/
- **Google Maps:** https://maps.google.com/?cid=9461755221552814400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bergamo-alta-bergamo.it.html

### 28. B&B Bergamo Bassa
- **id:** `ba907f97-6eba-4f37-a99c-e9f1e6f29896`
- **source:** onboarding
- **slug:** `b-b-bergamo-bassa-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Zanica, 8, 24126 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bergamo-bassa-bergamo
- **sito:** http://www.bergamobassa.net/
- **Google Maps:** https://maps.google.com/?cid=16421686220286947215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bergamo-bassa-bergamo.it.html

### 29. B&B Da Bice
- **id:** `5fae0ae0-b82e-40ef-b2dc-142817df2949`
- **source:** onboarding
- **slug:** `b-b-da-bice-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Fratelli Bronzetti, 1b, 24124 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-bice-bergamo
- **sito:** http://www.dabice.it/
- **Google Maps:** https://maps.google.com/?cid=10417927634464049184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-bice-bergamo.it.html

### 30. B&B Dimora delle Donnole
- **id:** `0b83b5e8-e45b-4cae-af5d-0e1c2039b061`
- **source:** onboarding
- **slug:** `b-b-dimora-delle-donnole-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Castagneta, 37, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-delle-donnole-bergamo
- **sito:** http://dimoradelledonnole.it/
- **Google Maps:** https://maps.google.com/?cid=4012335367579497797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-delle-donnole-bergamo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
