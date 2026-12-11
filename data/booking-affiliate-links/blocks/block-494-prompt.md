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

## Batch 494 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Feel Boutique Rooms
- **id:** `fa86ca5f-1c31-49ed-b2b6-1ea185672cd4`
- **source:** onboarding
- **slug:** `feel-boutique-rooms-oristano`
- **città:** Oristano
- **indirizzo:** Galleria Felice Porcella, 4, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feel-boutique-rooms-oristano
- **sito:** http://feel-boutique-rooms.com.es/
- **Google Maps:** https://maps.google.com/?cid=12868364618396890175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feel-boutique-rooms-oristano.it.html

### 2. Hotel Mistral
- **id:** `e3c1e9ac-5697-4329-bf86-e29e413948af`
- **source:** onboarding
- **slug:** `hotel-mistral-oristano`
- **città:** Oristano
- **indirizzo:** Via Martiri di Belfiore, 2, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mistral-oristano
- **sito:** https://www.hotelmistraloristano.it/
- **Google Maps:** https://maps.google.com/?cid=6933602326032799855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mistral-oristano.it.html

### 3. Il Melograno Bed & Breakfast
- **id:** `acbe7c0a-31a6-4df4-baf5-05467c14c0a4`
- **source:** onboarding
- **slug:** `il-melograno-bed-breakfast-oristano`
- **città:** Oristano
- **indirizzo:** Via Giovanni Spano, 20, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-bed-breakfast-oristano
- **sito:** http://il-melograno.com.es/
- **Google Maps:** https://maps.google.com/?cid=10095227101827549138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-bed-breakfast-oristano.it.html

### 4. La Casetta Guest House
- **id:** `8dc04d90-cc63-44c7-8bd7-3244a60aa6ea`
- **source:** onboarding
- **slug:** `la-casetta-guest-house-oristano`
- **città:** Oristano
- **indirizzo:** Via Azuni, 55, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-guest-house-oristano
- **sito:** https://www.lacasettaguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=15472620423660210130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-guest-house-oristano.it.html

### 5. La Pavoncella b&b Oristano
- **id:** `344bafc3-5016-4320-9c6c-d607197293d6`
- **source:** onboarding
- **slug:** `la-pavoncella-b-b-oristano-oristano`
- **città:** Oristano
- **indirizzo:** Via Palmas, 111, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pavoncella-b-b-oristano-oristano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7358024682896744937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pavoncella-b-b-oristano-oristano.it.html

### 6. La Terrazza
- **id:** `24e7b934-b739-4d43-9505-a3780b6e1154`
- **source:** onboarding
- **slug:** `la-terrazza-oristano`
- **città:** Oristano
- **indirizzo:** secondo piano, Via XX Settembre, n°-12, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-oristano
- **sito:** http://www.bebcameraconvista.com/
- **Google Maps:** https://maps.google.com/?cid=12916984851353990105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-oristano.it.html

### 7. Maison Belle Époque & suites with pool
- **id:** `069d63d6-44bc-419f-ae3e-8320a7463298`
- **source:** onboarding
- **slug:** `maison-belle-epoque-suites-with-pool-oristano`
- **città:** Oristano
- **indirizzo:** Via Santa Chiara, 8, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-belle-epoque-suites-with-pool-oristano
- **sito:** https://www.maisonbelleepoque.it/
- **Google Maps:** https://maps.google.com/?cid=247059824324685509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-belle-epoque-suites-with-pool-oristano.it.html

### 8. Mistral 2 Hotel
- **id:** `dee31042-3cdb-4af0-a668-4573428370e2`
- **source:** onboarding
- **slug:** `mistral-2-hotel-oristano`
- **città:** Oristano
- **indirizzo:** Via XX Settembre, 34, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mistral-2-hotel-oristano
- **sito:** http://www.hotelmistral2oristano.it/
- **Google Maps:** https://maps.google.com/?cid=4867564220003703371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mistral-2-hotel-oristano.it.html

### 9. NIU Rooms
- **id:** `44fd7ad8-23d2-4747-8835-33b7d1aedd31`
- **source:** onboarding
- **slug:** `niu-rooms-oristano`
- **città:** Oristano
- **indirizzo:** Via Tirso, 95, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/niu-rooms-oristano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17230759762535166798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/niu-rooms-oristano.it.html

### 10. Notte di Luna
- **id:** `437f8d96-04a0-48ed-984f-f92d228e6c68`
- **source:** onboarding
- **slug:** `notte-di-luna-oristano`
- **città:** Oristano
- **indirizzo:** Via Carmine, 17, 09170 Oristano OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/notte-di-luna-oristano
- **sito:** http://www.nottediluna.com/
- **Google Maps:** https://maps.google.com/?cid=3951492573227611190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/notte-di-luna-oristano.it.html

### 11. Albergo Ristorante San Carlo
- **id:** `ea1fa8cc-2c02-4b3b-a9e7-fc8fd654cd2f`
- **source:** onboarding
- **slug:** `albergo-ristorante-san-carlo-ormea`
- **città:** Ormea
- **indirizzo:** SS28, 23, 12078 Ormea CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-san-carlo-ormea
- **sito:** http://www.albergosancarlo.com/
- **Google Maps:** https://maps.google.com/?cid=261307618818362095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-san-carlo-ormea.it.html

### 12. Bed & Breakfast Luotti
- **id:** `fbc1decb-7a8f-4e42-914f-ef3515651ffa`
- **source:** onboarding
- **slug:** `bed-breakfast-luotti-armo`
- **città:** Ormea
- **indirizzo:** Frazione Prale, 35, 12078 Ormea CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-luotti-armo
- **sito:** https://www.luotti.it/
- **Google Maps:** https://maps.google.com/?cid=17833535085663033645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-luotti-armo.it.html

### 13. Hotel Ponte di Nava
- **id:** `97dbbbda-510f-4017-b0cb-f7d592f6a77d`
- **source:** onboarding
- **slug:** `hotel-ponte-di-nava-ormea`
- **città:** Ormea
- **indirizzo:** SS28, 28, 12078 Ormea CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ponte-di-nava-ormea
- **sito:** http://www.hotelpontedinava.it/
- **Google Maps:** https://maps.google.com/?cid=9465227250137823825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ponte-di-nava-ormea.it.html

### 14. B&B HOTELS Hotel Prestige Ornago
- **id:** `b2fbecdf-a7bd-4e7e-a989-d819070c9741`
- **source:** onboarding
- **slug:** `b-b-hotels-hotel-prestige-ornago-ornago`
- **città:** Ornago
- **indirizzo:** Via Bellusco, 10, 20876 Ornago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotels-hotel-prestige-ornago-ornago
- **sito:** https://www.hotel-bb.com/it/hotel/prestige-ornago?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=4940285628325152786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotels-hotel-prestige-ornago-ornago.it.html

### 15. Il Boschetto Societa Agricola Srl
- **id:** `218b0e25-aabe-4157-93e5-0db9ce07a1c8`
- **source:** onboarding
- **slug:** `il-boschetto-societa-agricola-srl-bellinzago-lombardo`
- **città:** Ornago
- **indirizzo:** Via G. Banfi, 4, 20876 Ornago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-boschetto-societa-agricola-srl-bellinzago-lombardo
- **sito:** https://www.agriturismoilboschetto.net/
- **Google Maps:** https://maps.google.com/?cid=8256379398637251137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-boschetto-societa-agricola-srl-bellinzago-lombardo.it.html

### 16. Rana B&B
- **id:** `cbb09a7e-659a-4e22-bf65-6118f6553145`
- **source:** onboarding
- **slug:** `rana-b-b-ornago`
- **città:** Ornago
- **indirizzo:** Via Roncello, 6H, 20876 Ornago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rana-b-b-ornago
- **sito:** https://www.ranabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=18440644236356185213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rana-b-b-ornago.it.html

### 17. Albergo Diffuso Ornica
- **id:** `76cbd2df-c12d-4a2c-85eb-00c53a6bcfe5`
- **source:** onboarding
- **slug:** `albergo-diffuso-ornica-ornica`
- **città:** Ornica
- **indirizzo:** Via F. lli Calvi, 80, 24010 Ornica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-ornica-ornica
- **sito:** http://www.albergodiffusornica.com/
- **Google Maps:** https://maps.google.com/?cid=1519175567273995741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-ornica-ornica.it.html

### 18. Albergo Omu Axiu - Ristorante tipico - Agriturismo e Museo
- **id:** `1894bf72-09af-4852-9225-50611fd37d0e`
- **source:** onboarding
- **slug:** `albergo-omu-axiu-ristorante-tipico-agriturismo-e-orroli`
- **città:** Orroli
- **indirizzo:** Via Roma, 82, 09061 Orroli CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-omu-axiu-ristorante-tipico-agriturismo-e-orroli
- **sito:** http://www.omuaxiu.it/
- **Google Maps:** https://maps.google.com/?cid=4943740299982949595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-omu-axiu-ristorante-tipico-agriturismo-e-orroli.it.html

### 19. B&B Cantine Pietronero
- **id:** `544f4896-694c-469a-b470-289dc8560c5a`
- **source:** onboarding
- **slug:** `b-b-cantine-pietronero-orsara-bormida`
- **città:** Orsara Bormida
- **indirizzo:** Via Roma, 23, 15010 Orsara Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cantine-pietronero-orsara-bormida
- **sito:** https://bb-cantine-pietronero.italiatips.top/
- **Google Maps:** https://maps.google.com/?cid=6847261845740847937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cantine-pietronero-orsara-bormida.it.html

### 20. B&B L'Albero Maestro
- **id:** `8bb9afc7-7e51-4e15-b810-7507d24a3078`
- **source:** onboarding
- **slug:** `b-b-l-albero-maestro-orsenigo`
- **città:** Orsenigo
- **indirizzo:** Strada del bosco, 105, 22030 Orsenigo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albero-maestro-orsenigo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3160299981356394627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albero-maestro-orsenigo.it.html

### 21. B&B La Casa di Paolo
- **id:** `7e9b0c8d-4714-440c-86b0-58209d7ecdcf`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-paolo-orsogna`
- **città:** Orsogna
- **indirizzo:** Contrada Sterparo dei Santi, 32, 66036 Orsogna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-paolo-orsogna
- **sito:** https://detailhotel.eu/b-amp-b-la-casa-di-paolo-italy
- **Google Maps:** https://maps.google.com/?cid=773105912764945612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-paolo-orsogna.it.html

### 22. B&B Nontiscordardime
- **id:** `9f3bfb96-51a8-4b8e-bf61-c95aa2e4ff93`
- **source:** onboarding
- **slug:** `b-b-nontiscordardime-orsogna`
- **città:** Orsogna
- **indirizzo:** Corso Umberto I, 5, 66036 Orsogna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nontiscordardime-orsogna
- **sito:** https://bbnontisc96383.innspotit.cfd/
- **Google Maps:** https://maps.google.com/?cid=3493186559324099372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nontiscordardime-orsogna.it.html

### 23. Bed & Breakfast Mafi
- **id:** `217a548c-b009-406e-b891-756b5536bff1`
- **source:** onboarding
- **slug:** `bed-breakfast-mafi-orsogna`
- **città:** Orsogna
- **indirizzo:** Via Ortonese, 97, 66036 Orsogna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mafi-orsogna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10870963638133354532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mafi-orsogna.it.html

### 24. LA COSTA affittacamere ristorante b&b
- **id:** `23d879c2-8791-4acf-8452-0edbc875157f`
- **source:** onboarding
- **slug:** `la-costa-affittacamere-ristorante-b-b-orsomarso`
- **città:** Orsomarso
- **indirizzo:** Località Costa Del Mulino, 87020 Orsomarso CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-costa-affittacamere-ristorante-b-b-orsomarso
- **sito:** https://www.affittacamerelacosta.com/
- **Google Maps:** https://maps.google.com/?cid=3895514940171729592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-costa-affittacamere-ristorante-b-b-orsomarso.it.html

### 25. Rifugio Montano
- **id:** `66809175-e526-48c9-a121-53a27a54a5b7`
- **source:** onboarding
- **slug:** `rifugio-montano-orsomarso`
- **città:** Orsomarso
- **indirizzo:** Valle del Fiume Argentino, 87020 Orsomarso CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-montano-orsomarso
- **sito:** http://www.rifugiomontano.it/
- **Google Maps:** https://maps.google.com/?cid=4438742352513688898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-montano-orsomarso.it.html

### 26. Agriturismo Masseria Mascitelli
- **id:** `fbe3d7b1-4593-4425-baa1-dbb7bfa78974`
- **source:** onboarding
- **slug:** `agriturismo-masseria-mascitelli-orta-nova`
- **città:** Orta Nova
- **indirizzo:** S.P. 110 km 29+100, 71045 Orta Nova FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-mascitelli-orta-nova
- **sito:** https://www.facebook.com/agriturismomasseriamascitelli
- **Google Maps:** https://maps.google.com/?cid=12448745804313078818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-mascitelli-orta-nova.it.html

### 27. B&B Delle Rose
- **id:** `5b9a1275-327a-43b6-a333-81eedfbe9db4`
- **source:** onboarding
- **slug:** `b-b-delle-rose-orta-nova`
- **città:** Orta Nova
- **indirizzo:** Via delle Rose, 39, 71045 Orta Nova FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delle-rose-orta-nova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15049201250597887520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delle-rose-orta-nova.it.html

### 28. GAPO Rooms
- **id:** `f87ffa68-3ebf-4449-b45f-b244e7112fbb`
- **source:** onboarding
- **slug:** `gapo-rooms-orta-nova`
- **città:** Orta Nova
- **indirizzo:** Via Paolo VI, 54, 71045 Orta Nova FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gapo-rooms-orta-nova
- **sito:** http://gapoart.it/
- **Google Maps:** https://maps.google.com/?cid=14278674826097872942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gapo-rooms-orta-nova.it.html

### 29. Hotel Resort Novelli
- **id:** `5496e49a-af0d-4a2e-a382-30f9c2735a5d`
- **source:** onboarding
- **slug:** `hotel-resort-novelli-orta-nova`
- **città:** Orta Nova
- **indirizzo:** SS16, 71045 Orta Nova FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-resort-novelli-orta-nova
- **sito:** https://www.hotelresortnovelli.it/
- **Google Maps:** https://maps.google.com/?cid=12369938858124756208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-resort-novelli-orta-nova.it.html

### 30. B&B Il giardino sul lago
- **id:** `f79bcc88-8014-452b-81d2-645baf1ce6d7`
- **source:** onboarding
- **slug:** `b-b-il-giardino-sul-lago-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Giovanetti, 52, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-sul-lago-orta-san-giulio
- **sito:** http://www.ilgiardinosullago.info/
- **Google Maps:** https://maps.google.com/?cid=16471991274694371784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-sul-lago-orta-san-giulio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
