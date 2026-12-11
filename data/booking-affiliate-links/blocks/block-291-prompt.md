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

## Batch 291 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B BiancaNeve
- **id:** `9000da72-6b07-4bc0-8ec0-276c06bdbb62`
- **source:** onboarding
- **slug:** `b-b-biancaneve-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Giovanni Paolo II', snc, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-biancaneve-capracotta
- **sito:** http://www.biancaneve.info/
- **Google Maps:** https://maps.google.com/?cid=11964134734219350115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-biancaneve-capracotta.it.html

### 2. B&B La Camia
- **id:** `5ac82fd0-fdcc-4b9d-a556-6dc2ffb7399a`
- **source:** onboarding
- **slug:** `b-b-la-camia-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Del Lavoro, 40, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-camia-capracotta
- **sito:** https://www.lacamia.com/
- **Google Maps:** https://maps.google.com/?cid=933287992661043699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-camia-capracotta.it.html

### 3. Bed & Breakfast 1421
- **id:** `35fc9fec-81f8-492c-a902-fe1416340f77`
- **source:** onboarding
- **slug:** `bed-breakfast-1421-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Nicola Mosca, 2, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-1421-capracotta
- **sito:** http://1421.it/
- **Google Maps:** https://maps.google.com/?cid=11149241601647894160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-1421-capracotta.it.html

### 4. DIMORAME CAPRACOTTA
- **id:** `1af9096f-b166-4188-8bd8-4b052e178d7d`
- **source:** onboarding
- **slug:** `dimorame-capracotta-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Carfagna, 7, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimorame-capracotta-capracotta
- **sito:** https://www.dimorame.it/
- **Google Maps:** https://maps.google.com/?cid=2203580816728143201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimorame-capracotta-capracotta.it.html

### 5. Hotel Monte Campo
- **id:** `8072be53-3a76-4a40-9cdb-dbe407ed6a88`
- **source:** onboarding
- **slug:** `hotel-monte-campo-capracotta`
- **città:** Capracotta
- **indirizzo:** C.da Santa Lucia, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-campo-capracotta
- **sito:** http://www.hotelmontecampo.com/
- **Google Maps:** https://maps.google.com/?cid=6407136238514851012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-campo-capracotta.it.html

### 6. La Blu
- **id:** `e1cc2ccc-f80e-4ae0-b9df-d54e833788c9`
- **source:** onboarding
- **slug:** `la-blu-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Roma, 70, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-blu-capracotta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15869125466455747420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-blu-capracotta.it.html

### 7. Palumba' Di Giuliano Cesare & C. Snc
- **id:** `8faa8120-fddc-4b7a-9e8a-f34a99b69706`
- **source:** onboarding
- **slug:** `palumba-di-giuliano-cesare-c-snc-capracotta`
- **città:** Capracotta
- **indirizzo:** Via Giovanni Paolo II', 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palumba-di-giuliano-cesare-c-snc-capracotta
- **sito:** https://www.biancaneve.info/
- **Google Maps:** https://maps.google.com/?cid=10920015720683463875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palumba-di-giuliano-cesare-c-snc-capracotta.it.html

### 8. Agriturismo Tenuta Cantagallo
- **id:** `51f8b487-0e65-45a3-8753-1d702c23638f`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-cantagallo-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** Via Valicarda, 35/A, 50050 Capraia e Limite FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-cantagallo-capraia-e-limite
- **sito:** https://www.cantagallolefarnete.it/
- **Google Maps:** https://maps.google.com/?cid=1862985407527677163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-cantagallo-capraia-e-limite.it.html

### 9. B&B La Casa di Zefiro
- **id:** `5208f4fe-ede5-4c9f-850b-902e3dd0e007`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-zefiro-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** Via Castra, 58/A, 50050 Limite Sull'Arno FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-zefiro-capraia-e-limite
- **sito:** http://www.lacasadizefiro.it/
- **Google Maps:** https://maps.google.com/?cid=10594850887275372946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-zefiro-capraia-e-limite.it.html

### 10. Casa Ercoli - B&B VINCI
- **id:** `b33a7121-c4c6-409c-a6df-7d82e503a993`
- **source:** onboarding
- **slug:** `casa-ercoli-b-b-vinci-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** Via g. Verdi, 20, 50059 Spicchio-Sovigliana FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ercoli-b-b-vinci-capraia-e-limite
- **sito:** https://www.casaercoli.it/
- **Google Maps:** https://maps.google.com/?cid=10626057279631807210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ercoli-b-b-vinci-capraia-e-limite.it.html

### 11. Country Hotel Borgo Sant'Ippolito - Ginestra Fiorentina
- **id:** `f28f2efe-63ec-48ef-9f1f-3bd8f5864b63`
- **source:** onboarding
- **slug:** `country-hotel-borgo-sant-ippolito-ginestra-fiore-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** Via Chiantigiana, 268, 50055 Ginestra Fiorentina FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-borgo-sant-ippolito-ginestra-fiore-capraia-e-limite
- **sito:** http://www.borgosantippolito.it/
- **Google Maps:** https://maps.google.com/?cid=15987211857525048105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-borgo-sant-ippolito-ginestra-fiore-capraia-e-limite.it.html

### 12. Hotel I'Fiorino
- **id:** `46522624-e9ea-4845-91f6-d95baef7fac6`
- **source:** onboarding
- **slug:** `hotel-i-fiorino-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** S. Allende, 97 A/B, 50050 Capraia E Limite FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-fiorino-capraia-e-limite
- **sito:** http://www.hotelifiorino.it/
- **Google Maps:** https://maps.google.com/?cid=634103604693601405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-fiorino-capraia-e-limite.it.html

### 13. Villa Le Farnete - Relais and Events
- **id:** `f2c7e405-bae0-47e5-89de-a78656421748`
- **source:** onboarding
- **slug:** `villa-le-farnete-relais-and-events-capraia-e-limite`
- **città:** Capraia e Limite
- **indirizzo:** Via Macia, 140, 59015 Comeana PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-farnete-relais-and-events-capraia-e-limite
- **sito:** http://www.villalefarnete.com/
- **Google Maps:** https://maps.google.com/?cid=10837664762750706935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-farnete-relais-and-events-capraia-e-limite.it.html

### 14. Albergo Ristorante Beppone
- **id:** `c280380c-cb6c-4f89-abeb-2489fed87e2f`
- **source:** onboarding
- **slug:** `albergo-ristorante-beppone-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Assunzione, 78, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-beppone-capraia-isola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12077602069502642794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-beppone-capraia-isola.it.html

### 15. Azienda Agricola Biologica Valle Di Portovecchio
- **id:** `22b00819-2372-4c7d-91d5-3d4f437dbfc6`
- **source:** onboarding
- **slug:** `azienda-agricola-biologica-valle-di-portovecchio-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Localita' Il Pollaio, 1, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-biologica-valle-di-portovecchio-capraia-isola
- **sito:** https://www.isoladicapraia.it/vallediportovecchio/
- **Google Maps:** https://maps.google.com/?cid=4432524575942760059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-biologica-valle-di-portovecchio-capraia-isola.it.html

### 16. Capraia isola
- **id:** `2164e71d-4611-4ee5-ad10-59529143369a`
- **source:** onboarding
- **slug:** `capraia-isola-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Vittorio Emanuele, 23, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capraia-isola-capraia-isola
- **sito:** https://youtu.be/4gWO_xLxaEI
- **Google Maps:** https://maps.google.com/?cid=14319600757991303163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capraia-isola-capraia-isola.it.html

### 17. Caratteristica Casa Isola Capraia
- **id:** `cb13ffc9-7d9a-47e3-b9ea-b946701680cd`
- **source:** onboarding
- **slug:** `caratteristica-casa-isola-capraia-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Casa, Via Carlo Alberto, 70, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caratteristica-casa-isola-capraia-capraia-isola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3337915470667452769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caratteristica-casa-isola-capraia-capraia-isola.it.html

### 18. eco-locazione turistica affitti brevi
- **id:** `8b463d7b-01b7-4815-80af-7760ac85a1fd`
- **source:** onboarding
- **slug:** `eco-locazione-turistica-affitti-brevi-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Carlo Alberto, 6, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-locazione-turistica-affitti-brevi-capraia-isola
- **sito:** https://www.casamia-capraia.com/
- **Google Maps:** https://maps.google.com/?cid=14601315189881866560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-locazione-turistica-affitti-brevi-capraia-isola.it.html

### 19. Gamberino
- **id:** `c1629a1b-fef8-4e6d-a2ae-3534b6164375`
- **source:** onboarding
- **slug:** `gamberino-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Cavo Nero, SNC, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gamberino-capraia-isola
- **sito:** https://review-hotel-stay.eu/gamberino-italy
- **Google Maps:** https://maps.google.com/?cid=9209979743927759443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gamberino-capraia-isola.it.html

### 20. Il Campo di Margherita Azienda Agricola
- **id:** `b4eda232-fad7-49c1-a035-b579ffe48740`
- **source:** onboarding
- **slug:** `il-campo-di-margherita-azienda-agricola-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Loc Semaforo, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-campo-di-margherita-azienda-agricola-capraia-isola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2638971962660582655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-campo-di-margherita-azienda-agricola-capraia-isola.it.html

### 21. Il Saracino boutique suites
- **id:** `1112f754-9044-49b6-99d7-f71281313fd7`
- **source:** onboarding
- **slug:** `il-saracino-boutique-suites-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Lamberto Cibo, 30, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-saracino-boutique-suites-capraia-isola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8643638158829804949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-saracino-boutique-suites-capraia-isola.it.html

### 22. La Mandola eco Hostel
- **id:** `3f70bf6e-1518-48c8-91be-e8187825fa12`
- **source:** onboarding
- **slug:** `la-mandola-eco-hostel-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via della Mandola, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mandola-eco-hostel-capraia-isola
- **sito:** http://www.lamandolacapraia.com/
- **Google Maps:** https://maps.google.com/?cid=15290767557973555591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mandola-eco-hostel-capraia-isola.it.html

### 23. Maisonette Tommy
- **id:** `c757968d-55b3-4c90-8a5f-0e4aac5cd291`
- **source:** onboarding
- **slug:** `maisonette-tommy-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Vittorio Emanuele, 15, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maisonette-tommy-capraia-isola
- **sito:** https://thehoteinspect.com/maisonette-tommy-italy
- **Google Maps:** https://maps.google.com/?cid=9922570388187876930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maisonette-tommy-capraia-isola.it.html

### 24. Palazzo Renzi
- **id:** `c44c80ad-ff55-4e6b-9363-1a8ab02e7af3`
- **source:** onboarding
- **slug:** `palazzo-renzi-capraia-isola`
- **città:** Capraia Isola
- **indirizzo:** Via Genova, 46, 57032 Capraia Isola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-renzi-capraia-isola
- **sito:** https://palazzorenzi.it/
- **Google Maps:** https://maps.google.com/?cid=9115619063696067343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-renzi-capraia-isola.it.html

### 25. Al Casale Giallo B&B
- **id:** `fe1ad3fb-fa88-469e-a39d-2b426939f900`
- **source:** onboarding
- **slug:** `al-casale-giallo-b-b-capranica`
- **città:** Capranica
- **indirizzo:** Strada Campo Spinella, 01012 Capranica VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-casale-giallo-b-b-capranica
- **sito:** https://www.alcasalegiallo.it/
- **Google Maps:** https://maps.google.com/?cid=16687648839463678356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-casale-giallo-b-b-capranica.it.html

### 26. B&B Monticelli
- **id:** `a08e0b3b-f87d-4c78-ae0d-c2852e0bb5fb`
- **source:** onboarding
- **slug:** `b-b-monticelli-capranica`
- **città:** Capranica
- **indirizzo:** Località Monticelli, 1, 01012 Capranica VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monticelli-capranica
- **sito:** https://aliastraveltips.com/bad-and-breakfast-monticelli-italy
- **Google Maps:** https://maps.google.com/?cid=690608611087051369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monticelli-capranica.it.html

### 27. Hotel Capranica
- **id:** `a31d60c2-7c9a-44dd-be3d-39d98b0f168b`
- **source:** onboarding
- **slug:** `hotel-capranica-capranica`
- **città:** Capranica
- **indirizzo:** Corso Francesco Petrarca, 46, 01012 Capranica VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capranica-capranica
- **sito:** http://www.hotelcapranica.it/
- **Google Maps:** https://maps.google.com/?cid=12080525668779735750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capranica-capranica.it.html

### 28. Relais Villa La Trinità
- **id:** `ed003a82-7b7c-4a51-8e1b-bae21cb9cb98`
- **source:** onboarding
- **slug:** `relais-villa-la-trinita-capranica`
- **città:** Capranica
- **indirizzo:** Località Trinità, 2, 01012 Capranica VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-la-trinita-capranica
- **sito:** http://www.villalatrinita.com/
- **Google Maps:** https://maps.google.com/?cid=2179288127710463827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-la-trinita-capranica.it.html

### 29. B&B Il Bacio e la Nocciola
- **id:** `1fe1f4f9-8b5e-4073-9fc7-48faa7054d4a`
- **source:** onboarding
- **slug:** `b-b-il-bacio-e-la-nocciola-capranica-prenestina`
- **città:** Capranica Prenestina
- **indirizzo:** Ventiquattresima Str. Bis, 47, 00030 Colle Spina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-bacio-e-la-nocciola-capranica-prenestina
- **sito:** http://il-bacio-e-la-nocciola.org.es/
- **Google Maps:** https://maps.google.com/?cid=8978651208819221285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-bacio-e-la-nocciola-capranica-prenestina.it.html

### 30. La Curte Te Lu Pippi
- **id:** `54e334b0-9a33-4c9d-9de2-9afb28b3adb4`
- **source:** onboarding
- **slug:** `la-curte-te-lu-pippi-caprarica-di-lecce`
- **città:** Caprarica di Lecce
- **indirizzo:** Via Capece, 7, 73010 Caprarica di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-curte-te-lu-pippi-caprarica-di-lecce
- **sito:** https://ricardostravelexperience.eu/la-curte-te-lu-pippi-italy
- **Google Maps:** https://maps.google.com/?cid=4094387173046142467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-curte-te-lu-pippi-caprarica-di-lecce.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
