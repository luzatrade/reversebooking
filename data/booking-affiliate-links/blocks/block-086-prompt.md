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

## Batch 086 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda Posta
- **id:** `714495e3-4335-4346-b029-f17b10f174bc`
- **source:** onboarding
- **slug:** `locanda-posta-argegno`
- **città:** Argegno
- **indirizzo:** Via Cacciatori delle Alpi, 32, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-posta-argegno
- **sito:** https://www.laposteria1817.it/
- **Google Maps:** https://maps.google.com/?cid=13119161284482030415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-posta-argegno.it.html

### 2. Locanda Sant'Anna
- **id:** `4b3b80b2-9c9d-4bf2-8222-07b1cf8adfcf`
- **source:** onboarding
- **slug:** `locanda-sant-anna-argegno`
- **città:** Argegno
- **indirizzo:** Via Schignano, 22010 Sant'Anna CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sant-anna-argegno
- **sito:** http://www.locandasantanna.it/
- **Google Maps:** https://maps.google.com/?cid=6249429631276959711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sant-anna-argegno.it.html

### 3. Terrazza Del Borgo Argegno
- **id:** `d7acbf60-8a63-4547-9c60-3e6e6b856fe3`
- **source:** onboarding
- **slug:** `terrazza-del-borgo-argegno-argegno`
- **città:** Argegno
- **indirizzo:** Via Giuseppe Garibaldi, 35, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-del-borgo-argegno-argegno
- **sito:** http://www.cometocomo.it/terrazzadelborgo
- **Google Maps:** https://maps.google.com/?cid=16063438105154411594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-del-borgo-argegno-argegno.it.html

### 4. Una finestra sul lago
- **id:** `bddd95f1-0c1e-4684-a533-b408a5da2ceb`
- **source:** onboarding
- **slug:** `una-finestra-sul-lago-argegno`
- **città:** Argegno
- **indirizzo:** Via Cacciatori delle Alpi, 22 2nd Floor, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-finestra-sul-lago-argegno
- **sito:** https://www.booking.com/hotel/it/una-finestra-sul-lago-argegno.it.html?aid=356980&label=gog235jc-1DCAsoFUIVdW5hLWZpbmVzdHJhLXN1bC1sYWdvSBRYA2j7AYgBAZgBFLgBGMgBDdgBA-gBAfgBAogCAagCBLgCuLb0swbAAgHSAiQxOTRiMWI3Ni01M2ZmLTRlMjktYmQyOS03NjgyZjI2OGFmM2bYAgTgAgE&sid=165b178a2ede99ed902816a534a5d6e7&checkin=2024-07-08&checkout=2024-07-10&dest_id=-110640&dest_type=city&dist=0&do_availability_check=1&group_adults=2&group_children=0&hp_avform=1&hp_group_set=0&no_rooms=1&origin=hp&sb_price_type=total&src=hotel&type=total&#availability_target
- **Google Maps:** https://maps.google.com/?cid=7043018545744514862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-finestra-sul-lago-argegno.it.html

### 5. Villa Belvedere Como lake Relais e Le Restaurant in Villa
- **id:** `dae537f7-44fe-4378-a035-35906bbe26aa`
- **source:** onboarding
- **slug:** `villa-belvedere-como-lake-relais-e-le-restaurant-argegno`
- **città:** Argegno
- **indirizzo:** Via Milano, 1, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-belvedere-como-lake-relais-e-le-restaurant-argegno
- **sito:** http://www.villabelvedererelais.it/
- **Google Maps:** https://maps.google.com/?cid=16054109780245145834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-belvedere-como-lake-relais-e-le-restaurant-argegno.it.html

### 6. Vista Dolce Isola
- **id:** `92fe33a4-f404-49b0-8c42-d47ea2257eb7`
- **source:** onboarding
- **slug:** `vista-dolce-isola-argegno`
- **città:** Argegno
- **indirizzo:** Via Carlo Dotti, 1, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-dolce-isola-argegno
- **sito:** https://www.cometocomo.it/vistadolceisola
- **Google Maps:** https://maps.google.com/?cid=7446791373364564035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-dolce-isola-argegno.it.html

### 7. Affittacamere levante
- **id:** `2291263a-1ad3-43b7-949d-b0da4f77551b`
- **source:** onboarding
- **slug:** `affittacamere-levante-argelato`
- **città:** Argelato
- **indirizzo:** Via Stelloni Levante, 23, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-levante-argelato
- **sito:** https://www.affittacamerelevante.com/
- **Google Maps:** https://maps.google.com/?cid=12165770262380290969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-levante-argelato.it.html

### 8. Affittacamere Villa Tigli
- **id:** `72942207-c719-4407-bd4a-9acb17578ace`
- **source:** onboarding
- **slug:** `affittacamere-villa-tigli-argelato`
- **città:** Argelato
- **indirizzo:** Via dei Tigli, 42, 40050 Argelato BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-villa-tigli-argelato
- **sito:** https://www.villatigliargelato.it/
- **Google Maps:** https://maps.google.com/?cid=9535220401019660482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-villa-tigli-argelato.it.html

### 9. Antica Locanda Il Sole Hotel
- **id:** `f64fd040-bdf7-48c6-b414-f6474b350dd0`
- **source:** onboarding
- **slug:** `antica-locanda-il-sole-hotel-argelato`
- **città:** Argelato
- **indirizzo:** Via Lame, 65, 40013 Trebbo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-il-sole-hotel-argelato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8216733534717682142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-il-sole-hotel-argelato.it.html

### 10. B&B OASI
- **id:** `d1276caa-fc97-44f9-b2e9-fc3c5467bee7`
- **source:** onboarding
- **slug:** `b-b-oasi-argelato`
- **città:** Argelato
- **indirizzo:** Via Centese, 8, 40016 San Giorgio di Piano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-argelato
- **sito:** https://bb-oasi.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=3159825165195447658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-argelato.it.html

### 11. B&B Villa Pace D'Oro
- **id:** `da8ef13e-a7ed-4432-940b-6c757e6ce137`
- **source:** onboarding
- **slug:** `b-b-villa-pace-d-oro-argelato`
- **città:** Argelato
- **indirizzo:** Via Centese, 209, 40050 Argelato BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-pace-d-oro-argelato
- **sito:** https://www.villapacedoro.it/
- **Google Maps:** https://maps.google.com/?cid=11958431439378969148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-pace-d-oro-argelato.it.html

### 12. Hotel Pamela
- **id:** `ba885040-8dfb-45f5-85a1-5851d878ded8`
- **source:** onboarding
- **slug:** `hotel-pamela-argelato`
- **città:** Argelato
- **indirizzo:** Via Galliera Sud, 74, 40018 San Pietro In Casale BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pamela-argelato
- **sito:** http://www.hotelpamela.it/
- **Google Maps:** https://maps.google.com/?cid=3259579507434757748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pamela-argelato.it.html

### 13. Hotel SABO'
- **id:** `7439eacd-c199-401c-9b37-29fe47d4b748`
- **source:** onboarding
- **slug:** `hotel-sabo-argelato`
- **città:** Argelato
- **indirizzo:** Via Galliera, 80, 40050 Funo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sabo-argelato
- **sito:** http://www.hotelsabo.it/
- **Google Maps:** https://maps.google.com/?cid=17030871813697131722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sabo-argelato.it.html

### 14. JR Hotel Gate7
- **id:** `a6915269-0c94-4e2a-a2d5-1eed56593fd1`
- **source:** onboarding
- **slug:** `jr-hotel-gate7-argelato`
- **città:** Argelato
- **indirizzo:** Via G. Garibaldi, 4, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-hotel-gate7-argelato
- **sito:** https://www.jr-hotels.com/it/collection/jr-hotels-gate-7-bologna
- **Google Maps:** https://maps.google.com/?cid=9728081785295286231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-hotel-gate7-argelato.it.html

### 15. Melograno Hotel
- **id:** `e30793dd-306e-4ff8-9f4f-c2a836a31ee3`
- **source:** onboarding
- **slug:** `melograno-hotel-argelato`
- **città:** Argelato
- **indirizzo:** Via Altedo, 4419, 40018 San Pietro in Casale BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/melograno-hotel-argelato
- **sito:** http://www.melograno-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=7738771380208664343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/melograno-hotel-argelato.it.html

### 16. R&B Dalla Licia
- **id:** `5da4f316-67b1-48a2-b62f-fb6f3009060f`
- **source:** onboarding
- **slug:** `r-b-dalla-licia-argelato`
- **città:** Argelato
- **indirizzo:** Via Boves, 2, 40016 San Giorgio di Piano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/r-b-dalla-licia-argelato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=534798319912457737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/r-b-dalla-licia-argelato.it.html

### 17. Agrilocanda Val Campotto
- **id:** `49845af4-45f8-498d-b808-a33bcbe8acfe`
- **source:** onboarding
- **slug:** `agrilocanda-val-campotto-argenta`
- **città:** Argenta
- **indirizzo:** Via Maria Margotti, 2, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrilocanda-val-campotto-argenta
- **sito:** http://www.agrilocandavalcampotto.it/
- **Google Maps:** https://maps.google.com/?cid=3247218394438529917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrilocanda-val-campotto-argenta.it.html

### 18. Agriturismo Ai Due Laghi del Verginese
- **id:** `19ca2ca2-7dc5-4374-9339-fe0c1ed3f589`
- **source:** onboarding
- **slug:** `agriturismo-ai-due-laghi-del-verginese-argenta`
- **città:** Argenta
- **indirizzo:** Via Bargellesi, 2, 44015 Gambulaga FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-due-laghi-del-verginese-argenta
- **sito:** http://www.duelaghi.com/
- **Google Maps:** https://maps.google.com/?cid=6783016712004180058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-due-laghi-del-verginese-argenta.it.html

### 19. Agriturismo Bassara Le Capanne
- **id:** `0c096dc6-6fc7-476e-a788-a6cca6762046`
- **source:** onboarding
- **slug:** `agriturismo-bassara-le-capanne-argenta`
- **città:** Argenta
- **indirizzo:** Via Cardinala, 2, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bassara-le-capanne-argenta
- **sito:** http://www.agriturismobassara.com/
- **Google Maps:** https://maps.google.com/?cid=8302445918438736745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bassara-le-capanne-argenta.it.html

### 20. B&B La Salghè
- **id:** `65d2582f-4d07-4993-b336-c553b11e5ca5`
- **source:** onboarding
- **slug:** `b-b-la-salghe-argenta`
- **città:** Argenta
- **indirizzo:** Via Borgo Seliciata, 1, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-salghe-argenta
- **sito:** https://directstayer.eu/bnb-la-salghe-argenta
- **Google Maps:** https://maps.google.com/?cid=6792491433987645334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-salghe-argenta.it.html

### 21. Bed & Breakfast Ciliegio Felice Argenta
- **id:** `acd06509-d2f0-44a8-a9aa-66cbcb6458bc`
- **source:** onboarding
- **slug:** `bed-breakfast-ciliegio-felice-argenta-argenta`
- **città:** Argenta
- **indirizzo:** Str. Valletta, 31, 44011 Traghetto FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-ciliegio-felice-argenta-argenta
- **sito:** https://fernandostraveltips.com/b-b-ciliegio-felice-italy
- **Google Maps:** https://maps.google.com/?cid=8331248902498510164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-ciliegio-felice-argenta-argenta.it.html

### 22. Boni Room & Breakfast/SMART ROOMS ARGENTA
- **id:** `deb16159-1576-474d-891a-913f08da1326`
- **source:** onboarding
- **slug:** `boni-room-breakfast-smart-rooms-argenta-argenta`
- **città:** Argenta
- **indirizzo:** Via Imperiale, 8/B, 44011 Traghetto FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boni-room-breakfast-smart-rooms-argenta-argenta
- **sito:** https://smartroomsargenta.icalu.com/
- **Google Maps:** https://maps.google.com/?cid=11301568389165946210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boni-room-breakfast-smart-rooms-argenta-argenta.it.html

### 23. Cà Morari
- **id:** `a85c0281-8051-4b9a-82c8-081880fd17fa`
- **source:** onboarding
- **slug:** `ca-morari-argenta`
- **città:** Argenta
- **indirizzo:** Via Morari, 18, 44011 San Biagio FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-morari-argenta
- **sito:** https://providerstay.com/ca-morari-san-biagio
- **Google Maps:** https://maps.google.com/?cid=15097223520697664856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-morari-argenta.it.html

### 24. Corte Dossello Ristorante - Albergo
- **id:** `3c97b3c7-206e-4fa7-85c0-2a21a7625ad4`
- **source:** onboarding
- **slug:** `corte-dossello-ristorante-albergo-argenta`
- **città:** Argenta
- **indirizzo:** Via Briccola, 7, 44027 Massa Fiscaglia FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dossello-ristorante-albergo-argenta
- **sito:** https://www.cortedossello.it/
- **Google Maps:** https://maps.google.com/?cid=4149985045791683969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dossello-ristorante-albergo-argenta.it.html

### 25. Hotel Centrale
- **id:** `dda1fd9b-dc5c-485c-a647-863fc00b2282`
- **source:** onboarding
- **slug:** `hotel-centrale-argenta`
- **città:** Argenta
- **indirizzo:** Via Gustavo Bianchi, 1, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-argenta
- **sito:** https://directstayer.eu/hotel-centrale-argenta
- **Google Maps:** https://maps.google.com/?cid=6798770507667724927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-argenta.it.html

### 26. Hotel la candela
- **id:** `167eff82-4187-4a3e-84e7-bce5e5e9671c`
- **source:** onboarding
- **slug:** `hotel-la-candela-argenta`
- **città:** Argenta
- **indirizzo:** Via San Vitale, 175, 40026 Sesto Imolese BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-candela-argenta
- **sito:** https://hotel-la-candela.solealbergo.top/
- **Google Maps:** https://maps.google.com/?cid=10895392431029074259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-candela-argenta.it.html

### 27. Hotel Villa Reale
- **id:** `39c03fb9-6c7a-4aaa-944f-7a8885c6417b`
- **source:** onboarding
- **slug:** `hotel-villa-reale-argenta`
- **città:** Argenta
- **indirizzo:** Viale Antonio Roiti, 16/A, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-reale-argenta
- **sito:** http://www.hotelvillarealeargenta.net/
- **Google Maps:** https://maps.google.com/?cid=209664894135234754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-reale-argenta.it.html

### 28. Il Correggiolo
- **id:** `eea02b0c-3fe3-46c2-8ee0-70c65a72af32`
- **source:** onboarding
- **slug:** `il-correggiolo-argenta`
- **città:** Argenta
- **indirizzo:** JRFX+J5, 44011 Argenta FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-correggiolo-argenta
- **sito:** http://correggiolo.it/
- **Google Maps:** https://maps.google.com/?cid=669130008214397842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-correggiolo-argenta.it.html

### 29. Locanda Al Cavaliere
- **id:** `cde7ec05-d9fe-446f-a0b7-9cf44fe7f5ce`
- **source:** onboarding
- **slug:** `locanda-al-cavaliere-argenta`
- **città:** Argenta
- **indirizzo:** Via Fascinata, 2, 40062 San Pietro Capofiume BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-cavaliere-argenta
- **sito:** https://amalfit.cyou/locanda-al-cavaliere-dk0y2k
- **Google Maps:** https://maps.google.com/?cid=6116851737565883429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-cavaliere-argenta.it.html

### 30. Affittacamere L'Abrì
- **id:** `3e79a424-6968-4329-8260-3f53f0e9b375`
- **source:** onboarding
- **slug:** `affittacamere-l-abri-argentera`
- **città:** Argentera
- **indirizzo:** Via Francia, 3, 12010 Pontebernardo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-abri-argentera
- **sito:** https://www.labri.it/
- **Google Maps:** https://maps.google.com/?cid=11321079468137185494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-abri-argentera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
