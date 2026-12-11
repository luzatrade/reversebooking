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

## Batch 229 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. White Lion Surf & Mine Guesthouse Buggerru
- **id:** `354590d9-3d56-4f52-817e-c4ef08f167c1`
- **source:** onboarding
- **slug:** `white-lion-surf-mine-guesthouse-buggerru-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Pietro Nenni, 2, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-lion-surf-mine-guesthouse-buggerru-buggerru
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7390293571470750828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-lion-surf-mine-guesthouse-buggerru-buggerru.it.html

### 2. Affittacamere Come a casa
- **id:** `2ea55b43-2908-4032-aab9-abe9e8d0bc05`
- **source:** onboarding
- **slug:** `affittacamere-come-a-casa-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Mazzini, 62, 51011 Borgo A Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-come-a-casa-buggiano
- **sito:** https://comeacasatoscana.com/
- **Google Maps:** https://maps.google.com/?cid=15817924933908600596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-come-a-casa-buggiano.it.html

### 3. Agriturismo Da Nonna Argia Buggiano
- **id:** `3e48500b-ac99-455a-bef7-ee87cff64d99`
- **source:** onboarding
- **slug:** `agriturismo-da-nonna-argia-buggiano-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Agnanello, 5, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-nonna-argia-buggiano-buggiano
- **sito:** https://agriturismodanonnaargia.it/
- **Google Maps:** https://maps.google.com/?cid=14005640138997610478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-nonna-argia-buggiano-buggiano.it.html

### 4. Albergo Ercolini e Savi
- **id:** `c4fea458-00f1-4f8e-917d-03a7b69fc0a0`
- **source:** onboarding
- **slug:** `albergo-ercolini-e-savi-buggiano`
- **città:** Buggiano
- **indirizzo:** Via S. Martino, 18, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ercolini-e-savi-buggiano
- **sito:** https://www.ercoliniesavi.it/
- **Google Maps:** https://maps.google.com/?cid=18198870711320413140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ercolini-e-savi-buggiano.it.html

### 5. Antica Casa
- **id:** `43b68c8a-8a94-4542-be30-acb4741c5b10`
- **source:** onboarding
- **slug:** `antica-casa-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Pierucci, 21, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-buggiano
- **sito:** http://www.anticacasa.it/
- **Google Maps:** https://maps.google.com/?cid=11817844075906803790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-buggiano.it.html

### 6. Casa del Pino Bed and Breakfast
- **id:** `982569a0-427d-457c-a195-578c430163f3`
- **source:** onboarding
- **slug:** `casa-del-pino-bed-and-breakfast-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Falciano, 34, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-pino-bed-and-breakfast-buggiano
- **sito:** http://www.casadelpino.com/
- **Google Maps:** https://maps.google.com/?cid=10715723377984574524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-pino-bed-and-breakfast-buggiano.it.html

### 7. Da Poldino
- **id:** `3782b71c-6285-42cf-a0ff-fbcdcc8c40d7`
- **source:** onboarding
- **slug:** `da-poldino-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Acquavivola, 36, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-poldino-buggiano
- **sito:** http://airbnb.it/h/dapoldino
- **Google Maps:** https://maps.google.com/?cid=13080568962831190513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-poldino-buggiano.it.html

### 8. Hotel Alba
- **id:** `8b12b671-1e76-455f-ab2d-9518939b54e1`
- **source:** onboarding
- **slug:** `hotel-alba-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Palestro, 16, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alba-buggiano
- **sito:** http://www.hotelalba.org/
- **Google Maps:** https://maps.google.com/?cid=13656193579705432388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alba-buggiano.it.html

### 9. Hotel Columbia Wellness & Spa
- **id:** `f44ca22d-c11c-4a18-aaea-a2cc3c302b8c`
- **source:** onboarding
- **slug:** `hotel-columbia-wellness-spa-buggiano`
- **città:** Buggiano
- **indirizzo:** Corso Roma, 19, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-columbia-wellness-spa-buggiano
- **sito:** https://www.hotelcolumbia.it/
- **Google Maps:** https://maps.google.com/?cid=14968245679464457683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-columbia-wellness-spa-buggiano.it.html

### 10. hotel Tarabaralla
- **id:** `e2e2856e-19dd-45ce-80fa-77f0b464ca8a`
- **source:** onboarding
- **slug:** `hotel-tarabaralla-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Circonvallazione, 150, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tarabaralla-buggiano
- **sito:** http://www.hotelristorantetarabaralla.it/
- **Google Maps:** https://maps.google.com/?cid=3009906461440222592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tarabaralla-buggiano.it.html

### 11. Hotel Villa Sermolli
- **id:** `b04c42b9-4280-475c-a89e-c65845616e46`
- **source:** onboarding
- **slug:** `hotel-villa-sermolli-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Umberto I, 2/8, 51011 Buggiano Castello PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-sermolli-buggiano
- **sito:** https://www.villa-sermolli.com/
- **Google Maps:** https://maps.google.com/?cid=1022354036965847460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-sermolli-buggiano.it.html

### 12. Il Giglio Rosso
- **id:** `467cb427-8037-4ab3-b3cb-1b541d839874`
- **source:** onboarding
- **slug:** `il-giglio-rosso-buggiano`
- **città:** Buggiano
- **indirizzo:** Via XXIV Maggio, 103, 51011 Borgo A Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-rosso-buggiano
- **sito:** https://alisastraveltips.com/il-giglio-rosso-borgo-a-buggiano-italy
- **Google Maps:** https://maps.google.com/?cid=17795513124028624881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-rosso-buggiano.it.html

### 13. la piana
- **id:** `a9922467-c71f-44a8-90af-3be7bb39bcab`
- **source:** onboarding
- **slug:** `la-piana-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Buggiano Colle, 8, 51011 Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piana-buggiano
- **sito:** http://www.beblapiana.com/
- **Google Maps:** https://maps.google.com/?cid=1001093813454437690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piana-buggiano.it.html

### 14. Park Hotel Moderno
- **id:** `438860b5-531b-491a-8434-1bd46f7dbd4b`
- **source:** onboarding
- **slug:** `park-hotel-moderno-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Gorizia, 11, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-moderno-buggiano
- **sito:** http://www.parkhotelmoderno.it/
- **Google Maps:** https://maps.google.com/?cid=14198810836096116500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-moderno-buggiano.it.html

### 15. Petit Château
- **id:** `fd9f4573-4b5b-4eab-9aae-47a57380677d`
- **source:** onboarding
- **slug:** `petit-chateau-buggiano`
- **città:** Buggiano
- **indirizzo:** Viale Carlo Rosselli, 10, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petit-chateau-buggiano
- **sito:** http://www.petitchateau.it/
- **Google Maps:** https://maps.google.com/?cid=1659236960329406153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petit-chateau-buggiano.it.html

### 16. Residence Borgo Toscano
- **id:** `e7ac3d7b-c558-41c3-889f-e6ecc753cb0c`
- **source:** onboarding
- **slug:** `residence-borgo-toscano-buggiano`
- **città:** Buggiano
- **indirizzo:** Via V. Veneto, 1, 51011 Borgo A Buggiano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borgo-toscano-buggiano
- **sito:** http://residence-borgo-toscano.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=498681890800277876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borgo-toscano-buggiano.it.html

### 17. Residenza Buggiano Antica B&B - Charme Apartment in Tuscany
- **id:** `0735aa82-f303-4ab8-9d20-c658ba1e3e0a`
- **source:** onboarding
- **slug:** `residenza-buggiano-antica-b-b-charme-apartment-i-buggiano`
- **città:** Buggiano
- **indirizzo:** Piazza Pretorio, 51011 Buggiano Castello PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-buggiano-antica-b-b-charme-apartment-i-buggiano
- **sito:** http://www.lamagionedeitodaro.com/
- **Google Maps:** https://maps.google.com/?cid=9496574222444386979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-buggiano-antica-b-b-charme-apartment-i-buggiano.it.html

### 18. Villa Maria Toscana
- **id:** `61397e84-0fe7-4cba-8a7a-c440cdc77a5f`
- **source:** onboarding
- **slug:** `villa-maria-toscana-buggiano`
- **città:** Buggiano
- **indirizzo:** Via Maona, 21, 51016 Montecatini Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-toscana-buggiano
- **sito:** http://www.villamariatoscana.it/
- **Google Maps:** https://maps.google.com/?cid=8720715022620407981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-toscana-buggiano.it.html

### 19. Agriturismo Adda Vegia
- **id:** `bfb8609f-44cd-42ff-8191-575e3435bfa5`
- **source:** onboarding
- **slug:** `agriturismo-adda-vegia-buglio-in-monte`
- **città:** Buglio in Monte
- **indirizzo:** Via Pozzoni, 1, 23010 Buglio In Monte SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-adda-vegia-buglio-in-monte
- **sito:** https://www.agriturismoaddavegia.it/
- **Google Maps:** https://maps.google.com/?cid=11779126801876614686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-adda-vegia-buglio-in-monte.it.html

### 20. Agriturismo Luloc
- **id:** `9853a45c-e126-4cf7-82f9-a6ee81fb3400`
- **source:** onboarding
- **slug:** `agriturismo-luloc-buglio-in-monte`
- **città:** Buglio in Monte
- **indirizzo:** Località Reval, 23010 Buglio in Monte SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-luloc-buglio-in-monte
- **sito:** https://agriturismoluloc.com/
- **Google Maps:** https://maps.google.com/?cid=2384831395405702753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-luloc-buglio-in-monte.it.html

### 21. Albergo del Boschetto
- **id:** `8bf219ab-bb0b-4ff4-b90a-5b440b9d3421`
- **source:** onboarding
- **slug:** `albergo-del-boschetto-buglio-in-monte`
- **città:** Buglio in Monte
- **indirizzo:** Via Stelvio, 75, 23020 Poggiridenti Piano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-boschetto-buglio-in-monte
- **sito:** http://www.hoteldelboschetto.com/
- **Google Maps:** https://maps.google.com/?cid=5781562337637794538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-boschetto-buglio-in-monte.it.html

### 22. Bed & Breakfast Terre Alte
- **id:** `cd28d4e5-c2af-48e0-91be-d731bf244790`
- **source:** onboarding
- **slug:** `bed-breakfast-terre-alte-buglio-in-monte`
- **città:** Buglio in Monte
- **indirizzo:** Piazza della Libertà, 2, 23010 Buglio In Monte SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-terre-alte-buglio-in-monte
- **sito:** https://sites.google.com/view/bed-breakfast-terre-alte/
- **Google Maps:** https://maps.google.com/?cid=6284123256990846827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-terre-alte-buglio-in-monte.it.html

### 23. Il Sottobosco - B&B
- **id:** `e5a07f8e-f55b-4265-a4a4-c3965ad75900`
- **source:** onboarding
- **slug:** `il-sottobosco-b-b-buglio-in-monte`
- **città:** Buglio in Monte
- **indirizzo:** V. Folla, 19, 23010 Filorera, SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sottobosco-b-b-buglio-in-monte
- **sito:** https://www.ilsottoboscovalmasino.it/
- **Google Maps:** https://maps.google.com/?cid=8106817981661756175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sottobosco-b-b-buglio-in-monte.it.html

### 24. B&b Villa Asia
- **id:** `e16037c2-8928-4f24-a55e-4c2745411818`
- **source:** onboarding
- **slug:** `b-b-villa-asia-bugnara`
- **città:** Bugnara
- **indirizzo:** Via Bugnara, 91, 67030 Campo di Fano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-asia-bugnara
- **sito:** https://www.facebook.com/bbvillaasiasulmona
- **Google Maps:** https://maps.google.com/?cid=1613049905389134869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-asia-bugnara.it.html

### 25. Hotel Sagittario
- **id:** `066c7eea-a403-40ea-a170-ecc64b434e9f`
- **source:** onboarding
- **slug:** `hotel-sagittario-bugnara`
- **città:** Bugnara
- **indirizzo:** Via Piano Madonna di Loreto, 2, 67030 Bugnara AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sagittario-bugnara
- **sito:** http://www.hotelsagittario.it/
- **Google Maps:** https://maps.google.com/?cid=4544574037243105950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sagittario-bugnara.it.html

### 26. B&B 7 laghi
- **id:** `af80f11e-de2b-4d5a-a11d-ef958278fd84`
- **source:** onboarding
- **slug:** `b-b-7-laghi-buguggiate`
- **città:** Buguggiate
- **indirizzo:** Via Bellini, 12 D, 21020 Buguggiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-7-laghi-buguggiate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4389249634603733645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-7-laghi-buguggiate.it.html

### 27. La Selvetta
- **id:** `6e0f94a5-712d-4b0f-af71-8a30e6044dbb`
- **source:** onboarding
- **slug:** `la-selvetta-buguggiate`
- **città:** Buguggiate
- **indirizzo:** Via XXV Aprile, 88, 21020 Buguggiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-selvetta-buguggiate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3918854953826236576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-selvetta-buguggiate.it.html

### 28. B&B The Secret Garden
- **id:** `fc8a50bc-5862-4d69-a18b-f73017a84232`
- **source:** onboarding
- **slug:** `b-b-the-secret-garden-buja`
- **città:** Buja
- **indirizzo:** Via Liberazione, 27, 33030 Buja UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-secret-garden-buja
- **sito:** https://www.facebook.com/profile.php?id=100094557612471
- **Google Maps:** https://maps.google.com/?cid=1722593046316532642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-secret-garden-buja.it.html

### 29. Albergo Ristorante Arrigoni
- **id:** `bdfd0a72-d63a-4a71-a072-8bc39a401b92`
- **source:** onboarding
- **slug:** `albergo-ristorante-arrigoni-bulciago`
- **città:** Bulciago
- **indirizzo:** Via Roma, 60, 23892 Bulciago LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-arrigoni-bulciago
- **sito:** http://www.hotelarrigoni.it/
- **Google Maps:** https://maps.google.com/?cid=3553938843278540662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-arrigoni-bulciago.it.html

### 30. B&B Le Palme
- **id:** `8fa8ead7-6ee5-41b3-92f5-9eb9270d4d5c`
- **source:** onboarding
- **slug:** `b-b-le-palme-bulgarograsso`
- **città:** Bulgarograsso
- **indirizzo:** Via Ferloni, 33, 22070 Bulgarograsso CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-palme-bulgarograsso
- **sito:** http://www.bblepalme33.it/
- **Google Maps:** https://maps.google.com/?cid=13689795313324354977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-palme-bulgarograsso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
