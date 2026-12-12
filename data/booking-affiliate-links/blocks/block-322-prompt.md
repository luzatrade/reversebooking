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

## Batch 322 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Ca del Lago
- **id:** `7fc36b58-af0c-4b83-82d1-e4a71ac1e293`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-lago-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via alla Poncia, 12, 22015 Gravedona CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-lago-casnate-con-bernate
- **sito:** http://www.agriturismocadellago.com/
- **Google Maps:** https://maps.google.com/?cid=3381042014603798353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-lago-casnate-con-bernate.it.html

### 2. Agriturismo Shakei
- **id:** `6cab319f-0b7c-4402-a2dd-f7e23a62031c`
- **source:** onboarding
- **slug:** `agriturismo-shakei-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via Monte Rosa, 1, 22070 Zappa CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-shakei-casnate-con-bernate
- **sito:** http://agriturismo-como.com/
- **Google Maps:** https://maps.google.com/?cid=9538165608597795190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-shakei-casnate-con-bernate.it.html

### 3. Albergo La Collina
- **id:** `c23bf7d0-7316-4452-84cf-6c2d954bad99`
- **source:** onboarding
- **slug:** `albergo-la-collina-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via S. Elia, 5, 22070 Casnate con Bernate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-collina-casnate-con-bernate
- **sito:** http://www.albergolacollinacomo.it/
- **Google Maps:** https://maps.google.com/?cid=2684082747837170407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-collina-casnate-con-bernate.it.html

### 4. B&B Alciliegio
- **id:** `e945514e-4a57-4f5d-8c57-5e8733fd4079`
- **source:** onboarding
- **slug:** `b-b-alciliegio-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via Caio Plinio, 30, 22070 Casnate Con Bernate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alciliegio-casnate-con-bernate
- **sito:** http://www.alciliegio.com/
- **Google Maps:** https://maps.google.com/?cid=1970351865944574593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alciliegio-casnate-con-bernate.it.html

### 5. Casa vacanze CASA PLINIO
- **id:** `6b0c4106-5fe0-43a9-92d9-28e47741e6b5`
- **source:** onboarding
- **slug:** `casa-vacanze-casa-plinio-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via Caio Plinio, 10, 22070 Casnate con Bernate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-casa-plinio-casnate-con-bernate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14223690601626572626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-casa-plinio-casnate-con-bernate.it.html

### 6. Villa Mirella
- **id:** `b5fd882c-8808-4aea-a36b-d97f704a2427`
- **source:** onboarding
- **slug:** `villa-mirella-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via Monte Grappa, 3, 22070 Casnate con Bernate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mirella-casnate-con-bernate
- **sito:** https://sites.google.com/view/villa-mirella/home
- **Google Maps:** https://maps.google.com/?cid=4549219639334667834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mirella-casnate-con-bernate.it.html

### 7. Villa Patrizia B&B
- **id:** `d6b3d198-b718-4f83-9281-2842dbeadcba`
- **source:** onboarding
- **slug:** `villa-patrizia-b-b-casnate-con-bernate`
- **città:** Casnate con Bernate
- **indirizzo:** Via L. Manara, 12A, 22070 Casnate Con Bernate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-patrizia-b-b-casnate-con-bernate
- **sito:** https://www.booking.com/hotel/it/villa-patrizia-b.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=2049177245698557617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-patrizia-b-b-casnate-con-bernate.it.html

### 8. Albergo Belvedere
- **id:** `9b7b64f1-2fe5-439d-bbe7-eaa6684a2885`
- **source:** onboarding
- **slug:** `albergo-belvedere-casnigo`
- **città:** Casnigo
- **indirizzo:** Via Don Luigi Sturzo, 1, 24025 Orezzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-casnigo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=206093885479960874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-casnigo.it.html

### 9. B&B L' Abbraccio
- **id:** `28b6dba2-125e-4c16-a023-92c6c362d617`
- **source:** onboarding
- **slug:** `b-b-l-abbraccio-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via Tuoro, 11, 80050 Casola di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-abbraccio-casola-di-napoli
- **sito:** http://abbraccio.org.es/
- **Google Maps:** https://maps.google.com/?cid=5673579369454960407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-abbraccio-casola-di-napoli.it.html

### 10. B&b MicAnTo
- **id:** `fabee9ff-2fc0-4530-9366-c2ac3cca7aa7`
- **source:** onboarding
- **slug:** `b-b-micanto-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via Cevane, 3, 80050 Casola di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-micanto-casola-di-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3103970302501237216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-micanto-casola-di-napoli.it.html

### 11. Europa Stabia Hotel
- **id:** `bddb6d05-730f-4167-b41a-34858eb9375b`
- **source:** onboarding
- **slug:** `europa-stabia-hotel-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via Pasquale Moscogiuri, 7, 80053 Castellammare di Stabia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/europa-stabia-hotel-casola-di-napoli
- **sito:** http://europahotel.biz/
- **Google Maps:** https://maps.google.com/?cid=4573692707078124112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/europa-stabia-hotel-casola-di-napoli.it.html

### 12. Experience Boutique Hotel - Villa Cimmino
- **id:** `658168e3-dbd8-4d9f-9fd9-911351334f88`
- **source:** onboarding
- **slug:** `experience-boutique-hotel-villa-cimmino-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Str. Panoramica, 97, 80053 Castellammare di Stabia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/experience-boutique-hotel-villa-cimmino-casola-di-napoli
- **sito:** https://www.experience-hotel.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12686747099216108481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/experience-boutique-hotel-villa-cimmino-casola-di-napoli.it.html

### 13. Hotel Stabia
- **id:** `e4893f4a-15d0-44bc-a9d0-e55a61f38627`
- **source:** onboarding
- **slug:** `hotel-stabia-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Corso Vittorio Emanuele, 101, 80053 Castellammare di Stabia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stabia-casola-di-napoli
- **sito:** https://www.stabiahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6865959099079601135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stabia-casola-di-napoli.it.html

### 14. Il Rifugio Sui Due Golfi
- **id:** `e40c05f6-4efd-458d-b867-49cd77ca6cb9`
- **source:** onboarding
- **slug:** `il-rifugio-sui-due-golfi-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via Gesini, 63, 80050 Casola di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-sui-due-golfi-casola-di-napoli
- **sito:** https://recommendedbyeli.eu/il-rifugio-sui-due-golfi-italy
- **Google Maps:** https://maps.google.com/?cid=16533298174437272928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-sui-due-golfi-casola-di-napoli.it.html

### 15. La Vigna del Vento
- **id:** `6d2a0ca1-8e4d-4abe-b4d4-43aa4595d2a2`
- **source:** onboarding
- **slug:** `la-vigna-del-vento-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via San Giorgio, 3, 80050 Casola di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigna-del-vento-casola-di-napoli
- **sito:** http://www.lavignadelvento.it/
- **Google Maps:** https://maps.google.com/?cid=9769894481227831940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigna-del-vento-casola-di-napoli.it.html

### 16. Luxury view apartment
- **id:** `d2e9e016-0df5-4a4e-bea1-aed9d3d5132a`
- **source:** onboarding
- **slug:** `luxury-view-apartment-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via Vittorio Veneto, 80050 Casola di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-view-apartment-casola-di-napoli
- **sito:** https://www.booking.com/hotel/it/luxury-view-apartment.it.html?aid=375011;label=casola-di-napoli-uBSe3bKZERJIpCDu7ZcWdASM109220703404:pl:ta:p1:p2:ac:ap1t1:neg:fi:tiaud-285284111006:kwd-292042118326:lp1008556:li:dem:dm;sid=b2a9e67529dfe4db109811b08e573504;all_sr_blocks=490281401_164362809_2_1_0;checkin=2019-05-10;checkout=2019-05-11;dest_id=-114274;dest_type=city;dist=0;group_adults=2;hapos=1;highlighted_blocks=490281401_164362809_2_1_0;hpos=1;matching_block_id=490281401_164362809_2_0_0;ref_is_wl=1;room1=A,A;sb_price_type=total;sr_order=popularity;srepoch=1555708258;srpvid=eaff94f09a3200bd;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=9734006077767657981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-view-apartment-casola-di-napoli.it.html

### 17. Villa Casola B&B
- **id:** `f4699078-bf98-49cd-9b29-5641ea0dbcee`
- **source:** onboarding
- **slug:** `villa-casola-b-b-casola-di-napoli`
- **città:** Casola di Napoli
- **indirizzo:** Via, 84017 Nocelle SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-casola-b-b-casola-di-napoli
- **sito:** http://www.villacasola.it/
- **Google Maps:** https://maps.google.com/?cid=15959705604296940562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-casola-b-b-casola-di-napoli.it.html

### 18. Agriturismo Casa Turchetti
- **id:** `bccefb14-09d5-4459-9389-77862a60827e`
- **source:** onboarding
- **slug:** `agriturismo-casa-turchetti-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Cattognano 19, 54015 Cattognano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-turchetti-casola-in-lunigiana
- **sito:** http://www.casaturchetti.it/
- **Google Maps:** https://maps.google.com/?cid=2115523453706321295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-turchetti-casola-in-lunigiana.it.html

### 19. Azienda agricola Chinca - Agriturismo "Il Melo" di Francesca Chinca
- **id:** `ec3b0099-da4d-4be8-ac35-138119c83f0f`
- **source:** onboarding
- **slug:** `azienda-agricola-chinca-agriturismo-il-melo-di-f-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Loc. Ceresola, 1 fraz, 54013 San Terenzo Monti MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-chinca-agriturismo-il-melo-di-f-casola-in-lunigiana
- **sito:** http://www.agriturismoilmelo.com/
- **Google Maps:** https://maps.google.com/?cid=4402021180653705925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-chinca-agriturismo-il-melo-di-f-casola-in-lunigiana.it.html

### 20. Ca'luni B&B
- **id:** `1bf7a5dd-e8a2-4db0-a1ab-4b61b9deff35`
- **source:** onboarding
- **slug:** `ca-luni-b-b-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Via del Carmine, 149, 54014 Casola In Lunigiana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-luni-b-b-casola-in-lunigiana
- **sito:** http://www.caluni.it/
- **Google Maps:** https://maps.google.com/?cid=4093097946560246260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-luni-b-b-casola-in-lunigiana.it.html

### 21. Casa Vinicia
- **id:** `6e1e1767-f036-4df4-befa-bf6c54de9926`
- **source:** onboarding
- **slug:** `casa-vinicia-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Via della Stazione, 15, 54014 Equi Terme MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vinicia-casola-in-lunigiana
- **sito:** http://www.casavinicia.it/
- **Google Maps:** https://maps.google.com/?cid=2916064811847048078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vinicia-casola-in-lunigiana.it.html

### 22. Le chianine dei Tognoli
- **id:** `5da7b81a-78ff-4ee7-9db1-698330e5020c`
- **source:** onboarding
- **slug:** `le-chianine-dei-tognoli-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Via Castel dell'Aquila, 54013 Gragnola MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-chianine-dei-tognoli-casola-in-lunigiana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9868905029117539190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-chianine-dei-tognoli-casola-in-lunigiana.it.html

### 23. Spino Fiorito Stay
- **id:** `bd975eee-e3ba-417a-a16c-cdf69508da3c`
- **source:** onboarding
- **slug:** `spino-fiorito-stay-casola-in-lunigiana`
- **città:** Casola in Lunigiana
- **indirizzo:** Via Per Vedriano, 11, 54014 Casola in Lunigiana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spino-fiorito-stay-casola-in-lunigiana
- **sito:** http://www.spinofiorito.it/
- **Google Maps:** https://maps.google.com/?cid=712606159690264483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spino-fiorito-stay-casola-in-lunigiana.it.html

### 24. Agriturismo Caminata
- **id:** `223fb347-48ef-4a28-9779-8dad4b867e45`
- **source:** onboarding
- **slug:** `agriturismo-caminata-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via Olivelli, 38, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-caminata-casola-valsenio
- **sito:** http://www.agriturismocaminata.com/
- **Google Maps:** https://maps.google.com/?cid=959611406605827927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-caminata-casola-valsenio.it.html

### 25. Agriturismo Il Poggiolo
- **id:** `25e7b726-50f4-4ba4-acc9-58a2d73004da`
- **source:** onboarding
- **slug:** `agriturismo-il-poggiolo-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** via della Sintria, 9, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-poggiolo-casola-valsenio
- **sito:** https://ilpoggioloagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=8041380415983107504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-poggiolo-casola-valsenio.it.html

### 26. Agriturismo La Ca' Nova
- **id:** `92bfc277-964f-45fe-b35c-b44d381d759b`
- **source:** onboarding
- **slug:** `agriturismo-la-ca-nova-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via Breta, 29, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ca-nova-casola-valsenio
- **sito:** http://www.agriturismolacanova.it/
- **Google Maps:** https://maps.google.com/?cid=5814916296048906599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ca-nova-casola-valsenio.it.html

### 27. Agriturismo Mariano
- **id:** `1cac1da5-fc38-4c22-8d96-5845bb701b43`
- **source:** onboarding
- **slug:** `agriturismo-mariano-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via Cardello, 81, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mariano-casola-valsenio
- **sito:** http://www.agriturismomariano.it/
- **Google Maps:** https://maps.google.com/?cid=11883918297413582264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mariano-casola-valsenio.it.html

### 28. B&B Cà del Grillo
- **id:** `aabd33be-5943-400d-86d1-2a7edb31f63c`
- **source:** onboarding
- **slug:** `b-b-ca-del-grillo-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Unnamed Road,40022, Via Montanara Sud, 4175 c, 40022 Castel del Rio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-del-grillo-casola-valsenio
- **sito:** https://recommendedbyjiri.com/b-amp-b-ca-39-del-grillo-italy
- **Google Maps:** https://maps.google.com/?cid=3558451882188812349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-del-grillo-casola-valsenio.it.html

### 29. B&B Fava
- **id:** `abb63761-d923-45a5-9ff7-96a4875229ae`
- **source:** onboarding
- **slug:** `b-b-fava-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via Belfiore, 11, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fava-casola-valsenio
- **sito:** http://bnb-fava-ravena.com.es/
- **Google Maps:** https://maps.google.com/?cid=11720066369005659406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fava-casola-valsenio.it.html

### 30. Il Cardello Locanda
- **id:** `15e6ba34-6526-4e38-bfc1-b8de70116c5f`
- **source:** onboarding
- **slug:** `il-cardello-locanda-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via Cardello, 11, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cardello-locanda-casola-valsenio
- **sito:** http://www.ilcardellolocanda.it/
- **Google Maps:** https://maps.google.com/?cid=12593034598977177320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cardello-locanda-casola-valsenio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
