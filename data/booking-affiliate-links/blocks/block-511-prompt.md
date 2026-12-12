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

## Batch 511 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Baglio Carta
- **id:** `ae327961-ad96-4df0-9f4c-8ee56bef8a81`
- **source:** onboarding
- **slug:** `baglio-carta-partinico`
- **città:** Partinico
- **indirizzo:** C.da bosco Falconeria, SP17, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-carta-partinico
- **sito:** http://www.bagliocartaruffino.it/
- **Google Maps:** https://maps.google.com/?cid=13666898347367265277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-carta-partinico.it.html

### 2. Borgo degli Angeli Wellness & Resort
- **id:** `83e238ea-b651-4472-9c99-c43559262e7e`
- **source:** onboarding
- **slug:** `borgo-degli-angeli-wellness-resort-partinico`
- **città:** Partinico
- **indirizzo:** SS 113 Settentrionale Sicula, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-degli-angeli-wellness-resort-partinico
- **sito:** http://ilborgodegliangeliresort.com/
- **Google Maps:** https://maps.google.com/?cid=4263852252033845049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-degli-angeli-wellness-resort-partinico.it.html

### 3. ciuri ciuri b&b - via livatino 16
- **id:** `df90b0e2-0045-42ca-b69f-b8a5cf1695cf`
- **source:** onboarding
- **slug:** `ciuri-ciuri-b-b-via-livatino-16-partinico`
- **città:** Partinico
- **indirizzo:** Via Livatino, 16, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciuri-ciuri-b-b-via-livatino-16-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7504581838671862369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciuri-ciuri-b-b-via-livatino-16-partinico.it.html

### 4. Da rosy
- **id:** `57b88fcd-44be-47b0-a025-53abb3976ee6`
- **source:** onboarding
- **slug:** `da-rosy-partinico`
- **città:** Partinico
- **indirizzo:** Via Frisella, 57/57, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-rosy-partinico
- **sito:** https://da-rosy.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=6878653495333693629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-rosy-partinico.it.html

### 5. Fattoria Manostalla - Villa Chiarelli
- **id:** `12663de5-b46f-40d6-9a05-2701748ff036`
- **source:** onboarding
- **slug:** `fattoria-manostalla-villa-chiarelli-partinico`
- **città:** Partinico
- **indirizzo:** Via Manostalla, snc, 90047, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-manostalla-villa-chiarelli-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16571585421918032046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-manostalla-villa-chiarelli-partinico.it.html

### 6. Il Baglio della Luna
- **id:** `e240eaac-981e-453a-a18e-b3fdc608824a`
- **source:** onboarding
- **slug:** `il-baglio-della-luna-partinico`
- **città:** Partinico
- **indirizzo:** SS 113 Settentrionale Sicula, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-baglio-della-luna-partinico
- **sito:** http://www.ilbagliodellaluna.it/
- **Google Maps:** https://maps.google.com/?cid=7061564515779109933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-baglio-della-luna-partinico.it.html

### 7. Kalsa sicilian rooms
- **id:** `236b99c6-6175-4257-9bc8-5b0e1ad49a5d`
- **source:** onboarding
- **slug:** `kalsa-sicilian-rooms-partinico`
- **città:** Partinico
- **indirizzo:** Via Vittorio Emanuele Orlando, 7, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalsa-sicilian-rooms-partinico
- **sito:** http://kalsasicilianrooms.com/
- **Google Maps:** https://maps.google.com/?cid=4573576551020803444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalsa-sicilian-rooms-partinico.it.html

### 8. Villa lo verde
- **id:** `7e0574cc-244d-43d8-a223-d984e2a3a975`
- **source:** onboarding
- **slug:** `villa-lo-verde-partinico`
- **città:** Partinico
- **indirizzo:** 24QP+G7, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lo-verde-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10853274112076391448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lo-verde-partinico.it.html

### 9. B&B Il Borgo Agnello
- **id:** `6a8871e7-e96b-4b0e-8cda-287c595450f2`
- **source:** onboarding
- **slug:** `b-b-il-borgo-agnello-paruzzaro`
- **città:** Paruzzaro
- **indirizzo:** Via Borgomanero, 38, 28040 Paruzzaro NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-agnello-paruzzaro
- **sito:** https://ilborgoagnello.it/
- **Google Maps:** https://maps.google.com/?cid=7608721795433214844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-agnello-paruzzaro.it.html

### 10. B&B Corte Sant’Angelo
- **id:** `c9036944-041f-4f26-8fc6-d8e4adce033a`
- **source:** onboarding
- **slug:** `b-b-corte-sant-angelo-passirano`
- **città:** Passirano
- **indirizzo:** Via Sant' Angelo, 25050 Passirano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-sant-angelo-passirano
- **sito:** http://b-b-corte-sant-angelo.org.es/
- **Google Maps:** https://maps.google.com/?cid=185680262994437795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-sant-angelo-passirano.it.html

### 11. Casa 774 B&B Franciacorta
- **id:** `4f1d9e0b-58e2-4f49-ac91-0d5fa097d14d`
- **source:** onboarding
- **slug:** `casa-774-b-b-franciacorta-passirano`
- **città:** Passirano
- **indirizzo:** Via Luigi Pirandello, 34, 25050 Passirano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-774-b-b-franciacorta-passirano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17553028097724747498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-774-b-b-franciacorta-passirano.it.html

### 12. Villa Franca in Franciacorta
- **id:** `fba8e2d4-8ad9-4836-bb2d-acc832d4516d`
- **source:** onboarding
- **slug:** `villa-franca-in-franciacorta-passirano`
- **città:** Passirano
- **indirizzo:** Via IV Novembre, 5A, 25050 Passirano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-franca-in-franciacorta-passirano
- **sito:** http://www.villafrancainfranciacorta.com/
- **Google Maps:** https://maps.google.com/?cid=6147344138417644179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-franca-in-franciacorta-passirano.it.html

### 13. Hotel Del Sole
- **id:** `872c878c-613b-410f-925a-238d02d98c39`
- **source:** onboarding
- **slug:** `hotel-del-sole-pastorano`
- **città:** Pastorano
- **indirizzo:** Contrada Santa Justa, 81050 Pastorano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-sole-pastorano
- **sito:** http://hotel-del-sole.com.es/
- **Google Maps:** https://maps.google.com/?cid=2031418878461294402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-sole-pastorano.it.html

### 14. Hotel The Queen
- **id:** `5c1e23ae-da37-482e-a396-2859cffb8fda`
- **source:** onboarding
- **slug:** `hotel-the-queen-pastorano`
- **città:** Pastorano
- **indirizzo:** Via Casilina, Km. 191.300, 81050 Pastorano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-the-queen-pastorano
- **sito:** https://thequeenpastorano.com/
- **Google Maps:** https://maps.google.com/?cid=9598878335712963322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-the-queen-pastorano.it.html

### 15. La Cascina Eurhotel
- **id:** `7d7114cd-38ff-425e-961e-5af79c50ec3f`
- **source:** onboarding
- **slug:** `la-cascina-eurhotel-pastorano`
- **città:** Pastorano
- **indirizzo:** S.s. Appia, Km 194, 81050 Pastorano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-eurhotel-pastorano
- **sito:** https://www.facebook.com/La-Cascina-ristorante-1959049627713413/
- **Google Maps:** https://maps.google.com/?cid=14185554222876979535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-eurhotel-pastorano.it.html

### 16. Albergo La Carica
- **id:** `ea4e0fc9-1436-4789-98fa-48b0a877023a`
- **source:** onboarding
- **slug:** `albergo-la-carica-pastrengo`
- **città:** Pastrengo
- **indirizzo:** Via Rovereto, 42, 37010 Pastrengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-carica-pastrengo
- **sito:** https://www.lacarica.com/
- **Google Maps:** https://maps.google.com/?cid=9307204491614528936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-carica-pastrengo.it.html

### 17. B&B Il Castagneto
- **id:** `3aa8e4e3-b219-484e-8b0d-399236f4be7b`
- **source:** onboarding
- **slug:** `b-b-il-castagneto-pasturo`
- **città:** Pasturo
- **indirizzo:** Via Castagneti, 28, 23818 Pasturo LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-castagneto-pasturo
- **sito:** https://beb.it/ilcastagnetopasturo
- **Google Maps:** https://maps.google.com/?cid=2309377798425756441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-castagneto-pasturo.it.html

### 18. B&B Rocca di Bajedo
- **id:** `e5ee0687-30cc-4dfc-b7b4-f2285c2f5375`
- **source:** onboarding
- **slug:** `b-b-rocca-di-bajedo-pasturo`
- **città:** Pasturo
- **indirizzo:** Via Rocca, 14, 23818 Pasturo LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rocca-di-bajedo-pasturo
- **sito:** http://roccadibajedo.com/
- **Google Maps:** https://maps.google.com/?cid=9917494131259620807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rocca-di-bajedo-pasturo.it.html

### 19. Affittacamere Palazzo Galifi
- **id:** `097f1300-3003-4170-936f-589d16190577`
- **source:** onboarding
- **slug:** `affittacamere-palazzo-galifi-biancavilla`
- **città:** Paternò
- **indirizzo:** Piazza Armando Diaz, 1, 95047 Paternò CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-palazzo-galifi-biancavilla
- **sito:** https://www.palazzogalifi.it/
- **Google Maps:** https://maps.google.com/?cid=15200926224368573664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-palazzo-galifi-biancavilla.it.html

### 20. Agriturismo Gianferrante
- **id:** `af1b4b3f-5092-420f-bd9c-1381b19c715d`
- **source:** onboarding
- **slug:** `agriturismo-gianferrante-adrano`
- **città:** Paternò
- **indirizzo:** Contrada Gianferrante, 95047 Paternò CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gianferrante-adrano
- **sito:** http://www.gianferrante.it/
- **Google Maps:** https://maps.google.com/?cid=5044214701267050134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gianferrante-adrano.it.html

### 21. Agriturismo Masseria Portiere Stella
- **id:** `fceacc6c-4f8b-4144-b940-1dfc3bfd782e`
- **source:** onboarding
- **slug:** `agriturismo-masseria-portiere-stella-castel-di-iudica`
- **città:** Paternò
- **indirizzo:** Contrada Portiere Stella, 95047 Paternò CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-portiere-stella-castel-di-iudica
- **sito:** http://www.masseriaportierestella.it/
- **Google Maps:** https://maps.google.com/?cid=11532960252307070996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-portiere-stella-castel-di-iudica.it.html

### 22. Centro Benessere Acquaplanet
- **id:** `26d90c6f-d9e5-4b1b-b94c-f2797a7e93df`
- **source:** onboarding
- **slug:** `centro-benessere-acquaplanet-adrano`
- **città:** Paternò
- **indirizzo:** Via Baratta, 190, 95047 Paternò CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-benessere-acquaplanet-adrano
- **sito:** https://www.hotelcentrobenessereacquaplanet.it/
- **Google Maps:** https://maps.google.com/?cid=17022441665188622633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-benessere-acquaplanet-adrano.it.html

### 23. Agriturismo Borgo Serafino
- **id:** `1e6d6f70-2cf6-45a3-8056-e9c6b4804924`
- **source:** onboarding
- **slug:** `agriturismo-borgo-serafino-paterno-calabro`
- **città:** Paterno Calabro
- **indirizzo:** Contrada Fiumara, 22, 87040 Paterno Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-serafino-paterno-calabro
- **sito:** https://www.borgoserafino.it/
- **Google Maps:** https://maps.google.com/?cid=4427881863911188228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-serafino-paterno-calabro.it.html

### 24. Al Chiaro di Luna B&B
- **id:** `9946ad2f-e7d3-45f7-8873-b1afa1ceb053`
- **source:** onboarding
- **slug:** `al-chiaro-di-luna-b-b-paternopoli`
- **città:** Paternopoli
- **indirizzo:** Via Croce, 85, 83052 Paternopoli AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-chiaro-di-luna-b-b-paternopoli
- **sito:** https://completedstay.com/al-chiaro-di-luna-bnb-paternopoli/
- **Google Maps:** https://maps.google.com/?cid=402369271759361085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-chiaro-di-luna-b-b-paternopoli.it.html

### 25. I Tre Ulivi
- **id:** `2d9c978e-42fb-4062-a8f3-608f1c045aa8`
- **source:** onboarding
- **slug:** `i-tre-ulivi-paternopoli`
- **città:** Paternopoli
- **indirizzo:** Strada Vicinale Gaudo s/n, 83052 Paternopoli AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-ulivi-paternopoli
- **sito:** http://www.agriturismoitreulivi.it/
- **Google Maps:** https://maps.google.com/?cid=3161420725652144603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-ulivi-paternopoli.it.html

### 26. Agriturismo Lerno
- **id:** `a698b00a-e7d8-4c7d-8cc4-2498a14dcca4`
- **source:** onboarding
- **slug:** `agriturismo-lerno-pattada`
- **città:** Pattada
- **indirizzo:** Loc. Nuraghe Lerno Circumlacuale, 07016 Pattada SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lerno-pattada
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17270694274290210529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lerno-pattada.it.html

### 27. Hotel Ristorante Liberty
- **id:** `504bc656-89e9-4d7c-8e30-6c4d580aef8c`
- **source:** onboarding
- **slug:** `hotel-ristorante-liberty-pattada`
- **città:** Pattada
- **indirizzo:** Via S. Martino, 7, 07016 Pattada SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-liberty-pattada
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=416548912561805209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-liberty-pattada.it.html

### 28. Ristorante Hotel La Pineta
- **id:** `6b3e0276-6fa7-4563-b073-f04247e6de66`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-pineta-pattada`
- **città:** Pattada
- **indirizzo:** Via Belvedere, 1, 07016 Pattada SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-pineta-pattada
- **sito:** https://ristorante-accogliente-de6771.webnode.it/chi-siamo/
- **Google Maps:** https://maps.google.com/?cid=13867465832086581822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-pineta-pattada.it.html

### 29. Agriturismo Mama Lina
- **id:** `3adaa136-bcf3-4591-a967-39036e2283d0`
- **source:** onboarding
- **slug:** `agriturismo-mama-lina-patti`
- **città:** Patti
- **indirizzo:** SP119, 90, 98066 Patti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mama-lina-patti
- **sito:** http://agriturismomamalina.it/
- **Google Maps:** https://maps.google.com/?cid=9782371139131185355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mama-lina-patti.it.html

### 30. Best Western Plus Hotel Terre di Eolo
- **id:** `7e533fc3-2444-4f20-98c1-c1aadaf879aa`
- **source:** onboarding
- **slug:** `best-western-plus-hotel-terre-di-eolo-patti`
- **città:** Patti
- **indirizzo:** National Road, SS 113 Settentrionale Sicula, Km 70.920, 98066 Patti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-hotel-terre-di-eolo-patti
- **sito:** http://www.terredieolo.it/
- **Google Maps:** https://maps.google.com/?cid=2781754568648413519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-hotel-terre-di-eolo-patti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
