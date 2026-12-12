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

## Batch 549 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Capezzagna
- **id:** `05d958e7-8723-4c71-8abb-4a9d2696cb00`
- **source:** onboarding
- **slug:** `agriturismo-la-capezzagna-ripa-teatina`
- **città:** Ripa Teatina
- **indirizzo:** Via Madonna del Rosario, 15, 66010 Ripa Teatina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-capezzagna-ripa-teatina
- **sito:** http://www.lacapezzagna.com/
- **Google Maps:** https://maps.google.com/?cid=6967905259479778462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-capezzagna-ripa-teatina.it.html

### 2. Ristorante Hotel IL Dito E la Luna
- **id:** `447af0f3-f70e-409d-94fe-682358aa25b1`
- **source:** onboarding
- **slug:** `ristorante-hotel-il-dito-e-la-luna-ripa-teatina`
- **città:** Ripa Teatina
- **indirizzo:** Via Alento, n3, 66010 Ripa Teatina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-il-dito-e-la-luna-ripa-teatina
- **sito:** http://www.hotelilditoelaluna.com/
- **Google Maps:** https://maps.google.com/?cid=3329469138111110106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-il-dito-e-la-luna-ripa-teatina.it.html

### 3. Villa Costanza
- **id:** `79935728-4df5-4f7a-8674-03bdac5f55bd`
- **source:** onboarding
- **slug:** `villa-costanza-ripa-teatina`
- **città:** Ripa Teatina
- **indirizzo:** Via Iconicella, 19, 66010 Ripa Teatina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-costanza-ripa-teatina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4703824820548253142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-costanza-ripa-teatina.it.html

### 4. Casa Cristina
- **id:** `eaad51c7-219d-4ec6-8b4b-979b13c1c4c9`
- **source:** onboarding
- **slug:** `casa-cristina-ripabottoni`
- **città:** Ripabottoni
- **indirizzo:** Via Matteo R. Imbriani, 22, 86040 Ripabottoni CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cristina-ripabottoni
- **sito:** http://www.molisepromotions.nl/
- **Google Maps:** https://maps.google.com/?cid=3064884182823497189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cristina-ripabottoni.it.html

### 5. Agriturismo La Masseria di Proserpina
- **id:** `29b00bdc-963a-4515-a4a0-d6b501cc9fe1`
- **source:** onboarding
- **slug:** `agriturismo-la-masseria-di-proserpina-ripacandida`
- **città:** Ripacandida
- **indirizzo:** Contrada piano delle spine snc, 85020 Ripacandida PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-masseria-di-proserpina-ripacandida
- **sito:** http://www.lamasseriadiproserpina.it/
- **Google Maps:** https://maps.google.com/?cid=7336179917819962320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-masseria-di-proserpina-ripacandida.it.html

### 6. Affittacamere Le Quercigliole
- **id:** `aa2d05a7-0ac5-4372-baf4-2bac67a2d39f`
- **source:** onboarding
- **slug:** `affittacamere-le-quercigliole-bagnoli-del-trigno`
- **città:** Ripalimosani
- **indirizzo:** Contrada Quercigliole, 2, 86025 Ripalimosani CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-quercigliole-bagnoli-del-trigno
- **sito:** http://booking.com/%20Airbnb
- **Google Maps:** https://maps.google.com/?cid=14586625203926260474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-quercigliole-bagnoli-del-trigno.it.html

### 7. B&B Villa Carmen Resort B&B
- **id:** `756bf6a9-a195-474e-a468-3c388d0c0657`
- **source:** onboarding
- **slug:** `b-b-villa-carmen-resort-b-b-bagnoli-del-trigno`
- **città:** Ripalimosani
- **indirizzo:** Via Padre Abramo, 7, 86025 Ripalimosani CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-carmen-resort-b-b-bagnoli-del-trigno
- **sito:** https://amandastraveltips.com/villa-carmen-resort-italy
- **Google Maps:** https://maps.google.com/?cid=17913946656554360730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-carmen-resort-b-b-bagnoli-del-trigno.it.html

### 8. Hotel La Tavernetta - Ristorante Pizzeria
- **id:** `b0d5d64f-e9d9-439c-a11d-47cbc860bb4b`
- **source:** onboarding
- **slug:** `hotel-la-tavernetta-ristorante-pizzeria-ripalimosani`
- **città:** Ripalimosani
- **indirizzo:** Pesco Farese, 9, 86025 Ripalimosani CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-tavernetta-ristorante-pizzeria-ripalimosani
- **sito:** http://www.latavernettacb.it/
- **Google Maps:** https://maps.google.com/?cid=4843408544896649723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-tavernetta-ristorante-pizzeria-ripalimosani.it.html

### 9. Agriturismo La Boschina
- **id:** `866ddd5f-ddc9-4f4e-864c-8320c4d8abd1`
- **source:** onboarding
- **slug:** `agriturismo-la-boschina-ripalta-cremasca`
- **città:** Ripalta Cremasca
- **indirizzo:** Via Solera, 10/A, 26010 Ripalta Cremasca CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-boschina-ripalta-cremasca
- **sito:** https://laboschina.it/
- **Google Maps:** https://maps.google.com/?cid=2289041942647279219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-boschina-ripalta-cremasca.it.html

### 10. Agriturismo La Torre
- **id:** `ee064925-5a64-49e1-98c2-459d3debf2c5`
- **source:** onboarding
- **slug:** `agriturismo-la-torre-ripalta-cremasca`
- **città:** Ripalta Cremasca
- **indirizzo:** Via XXIV Maggio, 31, 26010 Ripalta Cremasca CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-torre-ripalta-cremasca
- **sito:** http://www.agriturismo-latorre.it/
- **Google Maps:** https://maps.google.com/?cid=753117650915822663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-torre-ripalta-cremasca.it.html

### 11. Hotel Motel Sporting
- **id:** `226697e3-49a3-4497-8c57-db9ee10eed83`
- **source:** onboarding
- **slug:** `hotel-motel-sporting-abbadia-cerreto`
- **città:** Ripalta Guerina
- **indirizzo:** Via Stradoncello, 1, 26010 Ripalta Guerina (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-sporting-abbadia-cerreto
- **sito:** https://www.hotelmotelsporting.it/it/
- **Google Maps:** https://maps.google.com/?cid=2199649634299982095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-sporting-abbadia-cerreto.it.html

### 12. Riparbella Country Suite - #maremmachevacanza Group
- **id:** `91fdd013-b325-4f2c-96f4-2aefc9efb2fa`
- **source:** onboarding
- **slug:** `riparbella-country-suite-maremmachevacanza-group-riparbella`
- **città:** Riparbella
- **indirizzo:** Località S. Martino, Snc, 56046 Riparbella PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riparbella-country-suite-maremmachevacanza-group-riparbella
- **sito:** http://www.riparbellacountrysuite.it/
- **Google Maps:** https://maps.google.com/?cid=7637046100104660919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riparbella-country-suite-maremmachevacanza-group-riparbella.it.html

### 13. Agriturismo C'era una volta
- **id:** `0b64369e-07f5-4ac3-b8a5-3a6aaee54a3d`
- **source:** onboarding
- **slug:** `agriturismo-c-era-una-volta-ripatransone`
- **città:** Ripatransone
- **indirizzo:** Contrada S. Gregorio, 34, 63065 Ripatransone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-c-era-una-volta-ripatransone
- **sito:** https://www.agriceraunavolta.it/?utm_source=Google&utm_medium=Organic&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=17814245816928611927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-c-era-una-volta-ripatransone.it.html

### 14. Agriturismo Il Podere del nonno
- **id:** `1035c0a3-c987-49fb-a05c-b1feac386bfa`
- **source:** onboarding
- **slug:** `agriturismo-il-podere-del-nonno-ripatransone`
- **città:** Ripatransone
- **indirizzo:** Via Sant'impero, 4, 63065 Ripatransone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-podere-del-nonno-ripatransone
- **sito:** http://www.ilpoderedelnonno.it/
- **Google Maps:** https://maps.google.com/?cid=5698144226459450463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-podere-del-nonno-ripatransone.it.html

### 15. Bed & breakfast geco
- **id:** `9bcd3a0f-d4b6-4200-aca1-7aa9dcba0b49`
- **source:** onboarding
- **slug:** `bed-breakfast-geco-ripatransone`
- **città:** Ripatransone
- **indirizzo:** Contrada Cabiano, 32, 63038 Ripatransone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-geco-ripatransone
- **sito:** https://www.bebgeco.com/
- **Google Maps:** https://maps.google.com/?cid=17446755316295936591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-geco-ripatransone.it.html

### 16. Colle Serrano Relais Resort
- **id:** `01355036-2ff5-49a0-8400-3aa5c2d2cd02`
- **source:** onboarding
- **slug:** `colle-serrano-relais-resort-ripatransone`
- **città:** Ripatransone
- **indirizzo:** Contrada Colle di Guardia, 63065 Ripatransone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-serrano-relais-resort-ripatransone
- **sito:** https://colleserrano.com/
- **Google Maps:** https://maps.google.com/?cid=16652817087914903304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-serrano-relais-resort-ripatransone.it.html

### 17. Country Hotel & Resort I Calanchi
- **id:** `a111370a-721b-41ac-bcc8-bf7cd4724ff9`
- **source:** onboarding
- **slug:** `country-hotel-resort-i-calanchi-ripatransone`
- **città:** Ripatransone
- **indirizzo:** Contrada Verrame, 1, 63035 Ripatransone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-resort-i-calanchi-ripatransone
- **sito:** https://www.i-calanchi.com/
- **Google Maps:** https://maps.google.com/?cid=3307113929975735546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-resort-i-calanchi-ripatransone.it.html

### 18. Hotel Campagnola
- **id:** `79b803c8-7198-484e-8558-599591288f31`
- **source:** onboarding
- **slug:** `hotel-campagnola-riva-del-garda`
- **città:** Riva del Garda
- **indirizzo:** Via S. Tomaso, 11, 38066 Riva del Garda TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campagnola-riva-del-garda
- **sito:** http://www.hotelcampagnola.com/
- **Google Maps:** https://maps.google.com/?cid=11520523505626366013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campagnola-riva-del-garda.it.html

### 19. Bed and Breakfast Il Giardino sul Mare
- **id:** `c136feab-f87e-455a-8a56-05570c1e8cf5`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-giardino-sul-mare-riva-ligure`
- **città:** Riva Ligure
- **indirizzo:** Corso Villaregia, 51, 18015 Riva Ligure IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-giardino-sul-mare-riva-ligure
- **sito:** http://il-giardino-sul-mare.org.es/
- **Google Maps:** https://maps.google.com/?cid=3810921168506595156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-giardino-sul-mare-riva-ligure.it.html

### 20. Residence del Prado
- **id:** `524338e3-d2bf-4b24-be39-a8013ee5eb00`
- **source:** onboarding
- **slug:** `residence-del-prado-riva-ligure`
- **città:** Riva Ligure
- **indirizzo:** Corso Villaregia, 120, 18015 Riva Ligure IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-del-prado-riva-ligure
- **sito:** http://www.residencedelprado.it/
- **Google Maps:** https://maps.google.com/?cid=14716528830516630863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-del-prado-riva-ligure.it.html

### 21. Agriturismo b&b La Cinciallegra
- **id:** `78b4c364-f103-4443-a33e-5b131e678b95`
- **source:** onboarding
- **slug:** `agriturismo-b-b-la-cinciallegra-riva-presso-chieri`
- **città:** Riva presso Chieri
- **indirizzo:** Cascina Serramena Bassa, 25, 10020 Riva presso Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-la-cinciallegra-riva-presso-chieri
- **sito:** http://www.agriturismolacinciallegra.it/
- **Google Maps:** https://maps.google.com/?cid=6531487610897131434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-la-cinciallegra-riva-presso-chieri.it.html

### 22. Hotel Cascina Speranza
- **id:** `3a67415b-0576-42d8-a500-6025b0540a84`
- **source:** onboarding
- **slug:** `hotel-cascina-speranza-riva-presso-chieri`
- **città:** Riva presso Chieri
- **indirizzo:** Via Alessandro Pertini, 25, 10020 Riva presso Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cascina-speranza-riva-presso-chieri
- **sito:** https://www.hotelcascinasperanza.com/it/index.html
- **Google Maps:** https://maps.google.com/?cid=6824908132524657401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cascina-speranza-riva-presso-chieri.it.html

### 23. B&B Da Levi Piana del Sole
- **id:** `722112d6-0116-412c-a6da-329878d03f17`
- **source:** onboarding
- **slug:** `b-b-da-levi-piana-del-sole-rivalta-bormida`
- **città:** Rivalta Bormida
- **indirizzo:** Regione Presa, 71, 15010 Rivalta Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-levi-piana-del-sole-rivalta-bormida
- **sito:** http://www.pianadelsole.eu/
- **Google Maps:** https://maps.google.com/?cid=18251310193985535842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-levi-piana-del-sole-rivalta-bormida.it.html

### 24. Albergo Ristorante Selvatico
- **id:** `d6beb226-4480-4fec-907c-80094ad072be`
- **source:** onboarding
- **slug:** `albergo-ristorante-selvatico-casalnoceto`
- **città:** Rivanazzano Terme
- **indirizzo:** Via S. Pellico, 19, 27055 Rivanazzano Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-selvatico-casalnoceto
- **sito:** http://www.albergoselvatico.com/
- **Google Maps:** https://maps.google.com/?cid=8895612012767162307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-selvatico-casalnoceto.it.html

### 25. DIMORA DELLA CORTE
- **id:** `ab0deba9-b81b-4fdf-a373-5366c7c55185`
- **source:** onboarding
- **slug:** `dimora-della-corte-alzano-scrivia`
- **città:** Rivanazzano Terme
- **indirizzo:** Vicolo Salvaneschi, 6, 27055 Rivanazzano Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-della-corte-alzano-scrivia
- **sito:** http://dimora-della-corte.com.es/
- **Google Maps:** https://maps.google.com/?cid=8605077519217108696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-della-corte-alzano-scrivia.it.html

### 26. La Stazione di Salice
- **id:** `003f0571-0018-4b87-a631-c993580a559c`
- **source:** onboarding
- **slug:** `la-stazione-di-salice-alzano-scrivia`
- **città:** Rivanazzano Terme
- **indirizzo:** Via Diviani, 7, 27055 Rivanazzano Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-di-salice-alzano-scrivia
- **sito:** http://www.lastazionedisalice.it/
- **Google Maps:** https://maps.google.com/?cid=15596903915676967000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-di-salice-alzano-scrivia.it.html

### 27. Residence Alleterme
- **id:** `5648fec9-9ef2-4407-a519-e806c55eff3a`
- **source:** onboarding
- **slug:** `residence-alleterme-casalnoceto`
- **città:** Rivanazzano Terme
- **indirizzo:** Corso della Repubblica, 4, 27055 Rivanazzano Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-alleterme-casalnoceto
- **sito:** http://www.termedirivanazzano.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14260355255010427707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-alleterme-casalnoceto.it.html

### 28. Agriturismo la Bedina
- **id:** `5823da91-7fd0-4b7b-b39b-8e97f034e788`
- **source:** onboarding
- **slug:** `agriturismo-la-bedina-rivara`
- **città:** Rivara
- **indirizzo:** Via Levone, 10080 Rivara TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bedina-rivara
- **sito:** http://www.agriturismocanaveselabedina.it/
- **Google Maps:** https://maps.google.com/?cid=6488191484198581146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bedina-rivara.it.html

### 29. Il Mulino B&B Rivara
- **id:** `e1e6f7fd-c9a7-4669-94c5-29d8a33001c9`
- **source:** onboarding
- **slug:** `il-mulino-b-b-rivara-rivara`
- **città:** Rivara
- **indirizzo:** Casale Molino, 1, 10080 Rivara TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-b-b-rivara-rivara
- **sito:** http://www.mulinodicamagna.it/
- **Google Maps:** https://maps.google.com/?cid=17977570827391187009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-b-b-rivara-rivara.it.html

### 30. Hotel Rivarolo
- **id:** `367d1e56-1771-409f-a5db-0188cbe4b879`
- **source:** onboarding
- **slug:** `hotel-rivarolo-rivarolo-canavese`
- **città:** Rivarolo Canavese
- **indirizzo:** C.so Indipendenza, 76, 10086 Rivarolo Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rivarolo-rivarolo-canavese
- **sito:** http://www.hotelrivarolo.it/
- **Google Maps:** https://maps.google.com/?cid=179978622469617908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rivarolo-rivarolo-canavese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
