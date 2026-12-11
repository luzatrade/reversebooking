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

## Batch 412 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antico Casale di Gioiosa Marea
- **id:** `45029031-70bb-42f3-baed-5d9788d8b296`
- **source:** onboarding
- **slug:** `antico-casale-di-gioiosa-marea-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada Casale, 25, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-di-gioiosa-marea-gioiosa-marea
- **sito:** https://anticocasalegioiosamarea.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=1026692365663501422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-di-gioiosa-marea-gioiosa-marea.it.html

### 2. B&B Mare Blu
- **id:** `61653e8b-1f7f-44d9-843f-a3f065c4e316`
- **source:** onboarding
- **slug:** `b-b-mare-blu-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada Mangano, 3, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mare-blu-gioiosa-marea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17791740219422103083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mare-blu-gioiosa-marea.it.html

### 3. Capo Skino Park Hotel
- **id:** `f58862f6-d4d9-4845-ae81-ae35191d8d91`
- **source:** onboarding
- **slug:** `capo-skino-park-hotel-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada Schino, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capo-skino-park-hotel-gioiosa-marea
- **sito:** http://www.hotelcaposkino.it/
- **Google Maps:** https://maps.google.com/?cid=781891829651720305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capo-skino-park-hotel-gioiosa-marea.it.html

### 4. GH Avalon Sikani Resort
- **id:** `8fff457d-1bf2-48d8-9d24-17768d24653a`
- **source:** onboarding
- **slug:** `gh-avalon-sikani-resort-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada, Via Licari, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-avalon-sikani-resort-gioiosa-marea
- **sito:** https://www.avalonsikaniresort.it/
- **Google Maps:** https://maps.google.com/?cid=12097087898680387217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-avalon-sikani-resort-gioiosa-marea.it.html

### 5. Hotel Corallo
- **id:** `9c6bd026-b168-4e9e-91b9-3b4244ede686`
- **source:** onboarding
- **slug:** `hotel-corallo-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada Calavà, 34, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corallo-gioiosa-marea
- **sito:** https://hotel-corallo.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=3825905879955859716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corallo-gioiosa-marea.it.html

### 6. Michelangelo's House
- **id:** `5ce66602-127b-4ffe-9d95-65ac4ce4baf0`
- **source:** onboarding
- **slug:** `michelangelo-s-house-gioiosa-marea`
- **città:** Gioiosa Marea
- **indirizzo:** Contrada Cicà, 42, 98063 Gioiosa Marea ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/michelangelo-s-house-gioiosa-marea
- **sito:** https://beb.it/michelangelohouse/it/
- **Google Maps:** https://maps.google.com/?cid=9318067503787580276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/michelangelo-s-house-gioiosa-marea.it.html

### 7. Dimora della Jana
- **id:** `60069080-ddcf-40c2-afdc-d2a5e2dcda4c`
- **source:** onboarding
- **slug:** `dimora-della-jana-giove`
- **città:** Giove
- **indirizzo:** 05024 Giove TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-della-jana-giove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7489084064408745987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-della-jana-giove.it.html

### 8. Ristorante Le Fossate
- **id:** `736e8fa2-96e2-404a-9ecc-d5f050a31688`
- **source:** onboarding
- **slug:** `ristorante-le-fossate-giove`
- **città:** Giove
- **indirizzo:** Loc. fossate 121, 05024 Giove TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-le-fossate-giove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17523327114424561339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-le-fossate-giove.it.html

### 9. Bed & Breakfast del Faro
- **id:** `0f1cf152-4ea2-4543-8ae4-9e0b0c566634`
- **source:** onboarding
- **slug:** `bed-breakfast-del-faro-giovinazzo`
- **città:** Giovinazzo
- **indirizzo:** S.S. 16 KM 788 + 300, 70054 Giovinazzo BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-del-faro-giovinazzo
- **sito:** https://www.bbdelfaro.com/
- **Google Maps:** https://maps.google.com/?cid=16705124519278545901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-del-faro-giovinazzo.it.html

### 10. Villa Palladino
- **id:** `86bee268-cf77-4369-9a2b-1cb3328b659f`
- **source:** onboarding
- **slug:** `villa-palladino-giovinazzo`
- **città:** Giovinazzo
- **indirizzo:** Via Paul Harris, 22, 70054 Giovinazzo BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-palladino-giovinazzo
- **sito:** https://instagram.com/villa_palladino?igshid=YmMyMTA2M2Y=
- **Google Maps:** https://maps.google.com/?cid=15993180145129555544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-palladino-giovinazzo.it.html

### 11. Agriturismo Arcobaleno
- **id:** `77bbe085-5fcd-48dd-af77-611f33adb04d`
- **source:** onboarding
- **slug:** `agriturismo-arcobaleno-girifalco`
- **città:** Girifalco
- **indirizzo:** Località Piano di Porro, 88024 Girifalco CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-arcobaleno-girifalco
- **sito:** http://www.agriturismoarcobaleno.it/
- **Google Maps:** https://maps.google.com/?cid=10479591400440854152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-arcobaleno-girifalco.it.html

### 12. B&B La Dimora
- **id:** `798b3bfd-0355-4470-b777-77da060c6b55`
- **source:** onboarding
- **slug:** `b-b-la-dimora-gissi`
- **città:** Gissi
- **indirizzo:** Via Terranova, 5, 66052 Gissi CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-gissi
- **sito:** https://bebladimora.com/
- **Google Maps:** https://maps.google.com/?cid=1869976606564527511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-gissi.it.html

### 13. Bella Vista B&B Gissi | Camere - Appartamenti Vacanze
- **id:** `dcde4721-85f2-4de9-8ec4-b1d08852c6e1`
- **source:** onboarding
- **slug:** `bella-vista-b-b-gissi-camere-appartamenti-vacanz-gissi`
- **città:** Gissi
- **indirizzo:** Via Italia, 158, 66052 Gissi CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-vista-b-b-gissi-camere-appartamenti-vacanz-gissi
- **sito:** https://www.bebbellavistagissi.com/
- **Google Maps:** https://maps.google.com/?cid=15426594503193621140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-vista-b-b-gissi-camere-appartamenti-vacanz-gissi.it.html

### 14. Cà Luna
- **id:** `61bd32f0-2b79-4ce0-a6bb-df2e200bbcf4`
- **source:** onboarding
- **slug:** `ca-luna-gissi`
- **città:** Gissi
- **indirizzo:** Viale Europa, 14, 66052 Gissi CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-luna-gissi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1002544744267616008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-luna-gissi.it.html

### 15. Agriturismo Fornace Certosa
- **id:** `c9885e5d-6e3f-44e1-b3ae-d5c1f8b02d98`
- **source:** onboarding
- **slug:** `agriturismo-fornace-certosa-giussago`
- **città:** Giussago
- **indirizzo:** Via Fratelli Cervi, 2/4, 27010 Giussago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fornace-certosa-giussago
- **sito:** http://www.agriturismofornacecertosa.com/
- **Google Maps:** https://maps.google.com/?cid=13807723613115903634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fornace-certosa-giussago.it.html

### 16. Hotel Monumento
- **id:** `b5253e83-d30a-4dcd-85ee-30879ad40d16`
- **source:** onboarding
- **slug:** `hotel-monumento-giussago`
- **città:** Giussago
- **indirizzo:** Via Giuseppe Di Vittorio, 29 A 300 METRI DAL MONUMENTO DELLA CERTOSA DI, 27010 Giussago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monumento-giussago
- **sito:** http://www.hotelmonumento.it/
- **Google Maps:** https://maps.google.com/?cid=4094316642518475878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monumento-giussago.it.html

### 17. B&B HOTEL Habitat Giussano
- **id:** `7a519da1-2fad-41f8-a176-7102f64bfe92`
- **source:** onboarding
- **slug:** `b-b-hotel-habitat-giussano-giussano`
- **città:** Giussano
- **indirizzo:** Viale Como, 2, 20833 Giussano MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-habitat-giussano-giussano
- **sito:** https://www.hotel-bb.com/it/hotel/giussano?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14629736137395626387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-habitat-giussano-giussano.it.html

### 18. BEPY - Hotel garni
- **id:** `8a1e706b-85c2-401e-8f8e-b1cf6cb284d7`
- **source:** onboarding
- **slug:** `bepy-hotel-garni-giustino`
- **città:** Giustino
- **indirizzo:** Via Suta Li Casi 2, Viale Dolomiti, 45, 38086 Giustino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bepy-hotel-garni-giustino
- **sito:** https://www.bepyhotelpinzolo.com/
- **Google Maps:** https://maps.google.com/?cid=8558354091266700304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bepy-hotel-garni-giustino.it.html

### 19. Fulun Mountain Lodge
- **id:** `71a4f0b4-3e87-4dea-a479-0befd7a61482`
- **source:** onboarding
- **slug:** `fulun-mountain-lodge-giustino`
- **città:** Giustino
- **indirizzo:** Viale Dolomiti, 15/D, 38086 Giustino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fulun-mountain-lodge-giustino
- **sito:** https://www.fulunmountainlodge.com/contatti
- **Google Maps:** https://maps.google.com/?cid=8113712545584125572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fulun-mountain-lodge-giustino.it.html

### 20. Hotel Miramonti
- **id:** `eba0164d-c852-4767-989f-38cc71821943`
- **source:** onboarding
- **slug:** `hotel-miramonti-giustino`
- **città:** Giustino
- **indirizzo:** Viale Dolomiti, 73, 38086 Giustino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-giustino
- **sito:** http://www.hotelmiramontipinzolo.it/
- **Google Maps:** https://maps.google.com/?cid=6428834125124110738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-giustino.it.html

### 21. Hotel Residence La Locanda
- **id:** `e9ece82c-cb9f-4d91-b819-c79f87c59f62`
- **source:** onboarding
- **slug:** `hotel-residence-la-locanda-giustino`
- **città:** Giustino
- **indirizzo:** Viale Dolomiti, 20, 38086 Giustino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-la-locanda-giustino
- **sito:** https://www.locandahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6729899975022806467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-la-locanda-giustino.it.html

### 22. La CRI Bed & Breakfast
- **id:** `7962192b-8d3b-4f0c-9513-86d847ea4217`
- **source:** onboarding
- **slug:** `la-cri-bed-breakfast-giustino`
- **città:** Giustino
- **indirizzo:** Via Suta Casi, 11, 38086 Giustino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cri-bed-breakfast-giustino
- **sito:** https://beb.it/beblacri/it/
- **Google Maps:** https://maps.google.com/?cid=8267365161700045950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cri-bed-breakfast-giustino.it.html

### 23. Hotel Clementi
- **id:** `f9f315ca-41e6-4b9e-8b00-924b48426862`
- **source:** onboarding
- **slug:** `hotel-clementi-alzano-scrivia`
- **città:** Godiasco Salice Terme
- **indirizzo:** Via Diviani, 15, 27052 Godiasco Salice Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-clementi-alzano-scrivia
- **sito:** https://www.hotelclementi.com/
- **Google Maps:** https://maps.google.com/?cid=5737997666498400252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-clementi-alzano-scrivia.it.html

### 24. Ristorante Hotel Pizzeria Italia
- **id:** `079f3a45-9813-48af-9dcf-8f151b52d0d6`
- **source:** onboarding
- **slug:** `ristorante-hotel-pizzeria-italia-godiasco-salice-terme`
- **città:** Godiasco Salice Terme
- **indirizzo:** Corso Vittorio Emanuele II, 79, 27052 Godiasco Salice Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-pizzeria-italia-godiasco-salice-terme
- **sito:** https://ristorante-hotel-italia.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=2926805723044750985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-pizzeria-italia-godiasco-salice-terme.it.html

### 25. residencemalpensa
- **id:** `d15578b1-4c58-42a3-b36d-a5c27fd4b1af`
- **source:** onboarding
- **slug:** `residencemalpensa-golasecca`
- **città:** Golasecca
- **indirizzo:** Via Cesare Battisti, 22, 21010 Golasecca VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residencemalpensa-golasecca
- **sito:** https://www.residencemalpensa.it/
- **Google Maps:** https://maps.google.com/?cid=5414467506413982891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residencemalpensa-golasecca.it.html

### 26. Borgo dei Gatti - Albergo diffuso
- **id:** `d2443dad-1355-4ed4-8217-3edf78bd28fd`
- **source:** onboarding
- **slug:** `borgo-dei-gatti-albergo-diffuso-alta-val-tidone`
- **città:** Golferenzo
- **indirizzo:** Via G. Garibaldi, 9, 27047 Golferenzo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-dei-gatti-albergo-diffuso-alta-val-tidone
- **sito:** https://relaisborgodeigatti.it/
- **Google Maps:** https://maps.google.com/?cid=972341902586374682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-dei-gatti-albergo-diffuso-alta-val-tidone.it.html

### 27. Albergo Leon Bianco
- **id:** `ed4bf6b3-5fd0-460e-bd9a-2762b474afbe`
- **source:** onboarding
- **slug:** `albergo-leon-bianco-gonars`
- **città:** Gonars
- **indirizzo:** Via IV Novembre, 41, 33050 Gonars UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-leon-bianco-gonars
- **sito:** http://www.albergoleonbianco.it/
- **Google Maps:** https://maps.google.com/?cid=3272490312998658999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-leon-bianco-gonars.it.html

### 28. BED and BREAKFAST Domus de Janas
- **id:** `abe8e865-33df-4529-8116-096095697155`
- **source:** onboarding
- **slug:** `bed-and-breakfast-domus-de-janas-gonnesa`
- **città:** Gonnesa
- **indirizzo:** Via Grazia Deledda, 59, 09010 Gonnesa CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-domus-de-janas-gonnesa
- **sito:** https://www.domusdejanas.org/
- **Google Maps:** https://maps.google.com/?cid=1893753598127270105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-domus-de-janas-gonnesa.it.html

### 29. L'Ulivo Affittacamere
- **id:** `d4dc57fb-b872-4c92-9fb1-849f9e9928cf`
- **source:** onboarding
- **slug:** `l-ulivo-affittacamere-gonnosfanadiga`
- **città:** Gonnosfanadiga
- **indirizzo:** Via Guglielmo Marconi, 1, 09035 Gonnosfanadiga VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ulivo-affittacamere-gonnosfanadiga
- **sito:** https://ulivogonnosfanadiga.it/
- **Google Maps:** https://maps.google.com/?cid=4782340562666864624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ulivo-affittacamere-gonnosfanadiga.it.html

### 30. Hotel Il Rifugio
- **id:** `88337b0a-3a2a-4ffa-a4b6-53474b5bac68`
- **source:** onboarding
- **slug:** `hotel-il-rifugio-campagnola-emilia`
- **città:** Gonzaga
- **indirizzo:** Via Chiesa Matildica, 4, 46023 Gonzaga MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-rifugio-campagnola-emilia
- **sito:** https://www.ilrifugiogonzaga.it/
- **Google Maps:** https://maps.google.com/?cid=1559481575445388075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-rifugio-campagnola-emilia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
