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

## Batch 515 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Borgo di Cortolla
- **id:** `8daeae67-807d-40db-9991-bd2da2320f90`
- **source:** onboarding
- **slug:** `agriturismo-borgo-di-cortolla-apecchio`
- **città:** PERUGIA
- **indirizzo:** Vocabolo Cortolla, 105, 06026 PERUGIA PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-di-cortolla-apecchio
- **sito:** http://www.cortolla.it/
- **Google Maps:** https://maps.google.com/?cid=571818562071667553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-di-cortolla-apecchio.it.html

### 2. B&B Albergo Della Corte L'Aquila
- **id:** `2bc41925-1d08-46df-a32e-0d514c907e41`
- **source:** onboarding
- **slug:** `b-b-albergo-della-corte-l-aquila-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Via Oppieto, 11/A, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-albergo-della-corte-l-aquila-pescasseroli
- **sito:** http://www.albergodellacorte.it/
- **Google Maps:** https://maps.google.com/?cid=4491220371004002345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-albergo-della-corte-l-aquila-pescasseroli.it.html

### 3. B&B Via Della Piazza
- **id:** `e26bad93-27d7-4a04-8b12-0aec3e2684c6`
- **source:** onboarding
- **slug:** `b-b-via-della-piazza-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Via della Piazza, 52, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-della-piazza-pescasseroli
- **sito:** http://www.bebviadellapiazza.it/
- **Google Maps:** https://maps.google.com/?cid=2381684481667863196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-della-piazza-pescasseroli.it.html

### 4. Grand Hotel del Parco
- **id:** `0dca0bff-73c7-4b33-a873-6d22362dc853`
- **source:** onboarding
- **slug:** `grand-hotel-del-parco-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Viale Santa Lucia, 3, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-del-parco-pescasseroli
- **sito:** http://www.grandhoteldelparcoabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=10870349403523738856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-del-parco-pescasseroli.it.html

### 5. Hotel Garnì Posta
- **id:** `c9e1999b-d491-4707-8465-96aa0bc1f952`
- **source:** onboarding
- **slug:** `hotel-garni-posta-campoli-appennino`
- **città:** Pescasseroli
- **indirizzo:** Largo Molinari, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-posta-campoli-appennino
- **sito:** http://www.garniposta.it/
- **Google Maps:** https://maps.google.com/?cid=5808867828700877106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-posta-campoli-appennino.it.html

### 6. Hotel Iris
- **id:** `48cd116e-d9b1-4eeb-b74a-fda0411fbcc7`
- **source:** onboarding
- **slug:** `hotel-iris-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Via Fontana della Difesa, 1, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-iris-pescasseroli
- **sito:** http://www.irispescasseroli.it/
- **Google Maps:** https://maps.google.com/?cid=1665717773467742207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-iris-pescasseroli.it.html

### 7. Hotel Sport Daniel
- **id:** `ca887e28-e118-418c-a2e1-b426fa8dfcac`
- **source:** onboarding
- **slug:** `hotel-sport-daniel-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Viale Fausto Grassi, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sport-daniel-pescasseroli
- **sito:** http://www.hoteldaniel.it/
- **Google Maps:** https://maps.google.com/?cid=3083961820398245968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sport-daniel-pescasseroli.it.html

### 8. Hotel Valle del Lupo
- **id:** `cddfd0f7-e86c-45e6-bf0d-9f8f8f6279ad`
- **source:** onboarding
- **slug:** `hotel-valle-del-lupo-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Localita, Via Collacchi, 3, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-del-lupo-pescasseroli
- **sito:** https://hotel-valle-del-lupo.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=8175766894428388898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-del-lupo-pescasseroli.it.html

### 9. Hotel Valle Dell'Oro
- **id:** `99c6b75a-2933-402e-aeb2-5efcf31855d9`
- **source:** onboarding
- **slug:** `hotel-valle-dell-oro-pescasseroli`
- **città:** Pescasseroli
- **indirizzo:** Viale Fausto Grassi, 20, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-dell-oro-pescasseroli
- **sito:** http://www.valledelloro.com/
- **Google Maps:** https://maps.google.com/?cid=11891717242435599504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-dell-oro-pescasseroli.it.html

### 10. Monte Marsicano Hotel
- **id:** `b192b03e-8be8-4584-86ca-34d0e2a4ba46`
- **source:** onboarding
- **slug:** `monte-marsicano-hotel-campoli-appennino`
- **città:** Pescasseroli
- **indirizzo:** Via della Piazza, 1, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-marsicano-hotel-campoli-appennino
- **sito:** https://www.hotelmontemarsicano.it/
- **Google Maps:** https://maps.google.com/?cid=499106348479891998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-marsicano-hotel-campoli-appennino.it.html

### 11. Ristorante Hotel Plistia
- **id:** `9273e091-d70c-4363-ac3c-d7129774f34e`
- **source:** onboarding
- **slug:** `ristorante-hotel-plistia-campoli-appennino`
- **città:** Pescasseroli
- **indirizzo:** Viale Principe di Napoli, 28, 67032 Pescasseroli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-plistia-campoli-appennino
- **sito:** https://plistia.it/
- **Google Maps:** https://maps.google.com/?cid=15096468307605519776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-plistia-campoli-appennino.it.html

### 12. Hotel Ristorante Parco Belvedere
- **id:** `efb6f7bc-f792-4afe-8392-37f1e69d6310`
- **source:** onboarding
- **slug:** `hotel-ristorante-parco-belvedere-pescate`
- **città:** Pescate
- **indirizzo:** Via Belvedere, 50, 23855 Pescate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-parco-belvedere-pescate
- **sito:** http://www.parcobelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=2639707126638643632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-parco-belvedere-pescate.it.html

### 13. b&b il medioevo
- **id:** `05a82f03-b8bc-4abc-bca5-c1709c5ef5c0`
- **source:** onboarding
- **slug:** `b-b-il-medioevo-pesche`
- **città:** Pesche
- **indirizzo:** Via Alto Volta, 12, 86090 Pesche IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-medioevo-pesche
- **sito:** https://our-stay-experience.eu/b-amp-b-il-medioevo-italy
- **Google Maps:** https://maps.google.com/?cid=8975579682634454190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-medioevo-pesche.it.html

### 14. Hotel S. Maria del Bagno
- **id:** `f4f97f18-aeeb-44d4-9681-6dc89c2b97a7`
- **source:** onboarding
- **slug:** `hotel-s-maria-del-bagno-pesche`
- **città:** Pesche
- **indirizzo:** Via Santa Maria del Bagno, 1, 86090 Pesche IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-s-maria-del-bagno-pesche
- **sito:** https://www.booking.com/hotel/it/santa-maria-del-bagno.it.html?aid=2327613
- **Google Maps:** https://maps.google.com/?cid=6707707293159717096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-s-maria-del-bagno-pesche.it.html

### 15. Residence Borromeo Service
- **id:** `8a490db3-2908-4d5d-a525-e581629fd602`
- **source:** onboarding
- **slug:** `residence-borromeo-service-casalmaiocco`
- **città:** Peschiera Borromeo
- **indirizzo:** Via Edmondo de Amicis, 6, 20068 Peschiera Borromeo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borromeo-service-casalmaiocco
- **sito:** http://www.residenceborromeo.com/
- **Google Maps:** https://maps.google.com/?cid=9639383134706057885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borromeo-service-casalmaiocco.it.html

### 16. B&B Alma Garda Lake (Boutique Villa Sara)
- **id:** `ef8bef83-98a6-47ea-bd7f-2ce4ecd038e6`
- **source:** onboarding
- **slug:** `b-b-alma-garda-lake-boutique-villa-sara-alm`
- **città:** Peschiera del Garda
- **indirizzo:** Località Casa Otello, 1, 37019 Peschiera del Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alma-garda-lake-boutique-villa-sara-alm
- **sito:** https://www.bbalmagardalake.it/
- **Google Maps:** https://maps.google.com/?cid=9593110280354436717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alma-garda-lake-boutique-villa-sara-alm.it.html

### 17. Hotel Bella Italia
- **id:** `ff0aa0e6-9c41-47f4-981e-bc5a013b5bc1`
- **source:** onboarding
- **slug:** `hotel-bella-italia-agli`
- **città:** Peschiera del Garda
- **indirizzo:** Via Bell'Italia, 2A, 37019 Peschiera del Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-italia-agli
- **sito:** http://www.hotel-bellaitalia.it/
- **Google Maps:** https://maps.google.com/?cid=12437802985654990139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-italia-agli.it.html

### 18. Hotel San Berardo
- **id:** `d4eacc97-d3a0-4377-b53c-4b79d36c86b1`
- **source:** onboarding
- **slug:** `hotel-san-berardo-pescina`
- **città:** Pescina
- **indirizzo:** Via Borgo Unrra Casas, snc, 67057 Pescina AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-berardo-pescina
- **sito:** https://www.hotelsanberardo.it/
- **Google Maps:** https://maps.google.com/?cid=2326333904434182805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-berardo-pescina.it.html

### 19. Agriturismo Primo Campo
- **id:** `80bc1bfa-1479-45ed-a0c2-12c00394468e`
- **source:** onboarding
- **slug:** `agriturismo-primo-campo-pescocostanzo`
- **città:** Pescocostanzo
- **indirizzo:** via Minucia, 67033 Pescocostanzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-primo-campo-pescocostanzo
- **sito:** http://www.primocampo.it/
- **Google Maps:** https://maps.google.com/?cid=12188284951661882941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-primo-campo-pescocostanzo.it.html

### 20. B&b Masseria Cerasella
- **id:** `1446ebba-8e7b-40ea-a2f2-e24892d16edc`
- **source:** onboarding
- **slug:** `b-b-masseria-cerasella-capracotta`
- **città:** Pescocostanzo
- **indirizzo:** SS84, Km 5/900, 67033 Pescocostanzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-masseria-cerasella-capracotta
- **sito:** https://beb.it/masseriacerasella
- **Google Maps:** https://maps.google.com/?cid=16998912603767600020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-masseria-cerasella-capracotta.it.html

### 21. Locanda e Ristorante Tre Frati
- **id:** `e8983189-374f-4db3-b8d1-a0354068a8a4`
- **source:** onboarding
- **slug:** `locanda-e-ristorante-tre-frati-pescocostanzo`
- **città:** Pescocostanzo
- **indirizzo:** Viale Fanzago Cosimo, 4, 67033 Pescocostanzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-e-ristorante-tre-frati-pescocostanzo
- **sito:** http://www.trefrati.it/
- **Google Maps:** https://maps.google.com/?cid=9765349228754879336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-e-ristorante-tre-frati-pescocostanzo.it.html

### 22. B&B La terrazza del dottore
- **id:** `ab727b3a-0d54-4209-b222-c0b4cd050c8c`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-del-dottore-pescolanciano`
- **città:** Pescolanciano
- **indirizzo:** Via Garibaldi, 64, 86097 Pescolanciano IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-del-dottore-pescolanciano
- **sito:** https://sophierecommends.com/la-terrazza-del-dottore-italy
- **Google Maps:** https://maps.google.com/?cid=11340599127134006761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-del-dottore-pescolanciano.it.html

### 23. Hotel B&B Ristorante La Cona
- **id:** `eb86983b-7b62-45eb-8438-3b6d01660025`
- **source:** onboarding
- **slug:** `hotel-b-b-ristorante-la-cona-pescolanciano`
- **città:** Pescolanciano
- **indirizzo:** Via Garibaldi, 199, 86097 Pescolanciano IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-ristorante-la-cona-pescolanciano
- **sito:** http://www.lacona.info/
- **Google Maps:** https://maps.google.com/?cid=17815761088057226091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-ristorante-la-cona-pescolanciano.it.html

### 24. Agriturismo Caperroni
- **id:** `71c3734b-6401-4485-836d-2a613b90632c`
- **source:** onboarding
- **slug:** `agriturismo-caperroni-andretta`
- **città:** Pescopagano
- **indirizzo:** C.da Caperroni - Pescopagano S.S. Ofantina km 17+300, 85020 Pescopagano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-caperroni-andretta
- **sito:** http://www.agriturismocaperroni.com/
- **Google Maps:** https://maps.google.com/?cid=16239736069474691587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-caperroni-andretta.it.html

### 25. Dimora Montagna Amica
- **id:** `58bb64da-9172-49da-911d-e5a2250b3c7c`
- **source:** onboarding
- **slug:** `dimora-montagna-amica-ateleta`
- **città:** Pescopennataro
- **indirizzo:** Via Turistica, snc, 86080 Pescopennataro IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-montagna-amica-ateleta
- **sito:** https://www.montagnamica.net/
- **Google Maps:** https://maps.google.com/?cid=10999534435857888604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-montagna-amica-ateleta.it.html

### 26. B&b La Baronata - Pescosansonesco (Pe)
- **id:** `195b65a3-264b-4d0f-a481-4872b2302af9`
- **source:** onboarding
- **slug:** `b-b-la-baronata-pescosansonesco-pe-pescosansonesco`
- **città:** Pescosansonesco
- **indirizzo:** Via Municipio, 4, 65020 Pescosansonesco PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-baronata-pescosansonesco-pe-pescosansonesco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11413548576502887563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-baronata-pescosansonesco-pe-pescosansonesco.it.html

### 27. B&B Al Colle
- **id:** `4d294f5c-6915-4e62-9db5-b0ae15e6292a`
- **source:** onboarding
- **slug:** `b-b-al-colle-pescosolido`
- **città:** Pescosolido
- **indirizzo:** Via Colle, 48, 03030 Pescosolido FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-colle-pescosolido
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16392916286105593859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-colle-pescosolido.it.html

### 28. Italy Farm Stay
- **id:** `b6b8a646-a2cf-47f5-8cf2-205db892565a`
- **source:** onboarding
- **slug:** `italy-farm-stay-pescosolido`
- **città:** Pescosolido
- **indirizzo:** VIA Colledardo, 8, 03030 Pescosolido FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italy-farm-stay-pescosolido
- **sito:** http://www.italyfarmstay.com/
- **Google Maps:** https://maps.google.com/?cid=2099732362943428082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italy-farm-stay-pescosolido.it.html

### 29. Agriturismo le Giuggiole
- **id:** `1b887005-9912-4258-a813-5caa519d33e7`
- **source:** onboarding
- **slug:** `agriturismo-le-giuggiole-agrate-brianza`
- **città:** Pessano con Bornago
- **indirizzo:** Str. per Cascina Bragosa, 20042 Pessano con Bornago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-giuggiole-agrate-brianza
- **sito:** https://agriturismolegiuggiole.it/
- **Google Maps:** https://maps.google.com/?cid=1299170794895117403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-giuggiole-agrate-brianza.it.html

### 30. Il Mondo in Valle di Simonetti Monica
- **id:** `8a97a431-05a7-49fb-a85e-d3c3fe43acd8`
- **source:** onboarding
- **slug:** `il-mondo-in-valle-di-simonetti-monica-pessinetto`
- **città:** Pessinetto
- **indirizzo:** Via Pessinetto Fuori, 41, 10070 Pessinetto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mondo-in-valle-di-simonetti-monica-pessinetto
- **sito:** https://www.ilmondoinvalle.it/
- **Google Maps:** https://maps.google.com/?cid=12075168551269939119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mondo-in-valle-di-simonetti-monica-pessinetto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
