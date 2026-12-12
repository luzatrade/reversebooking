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

## Batch 123 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. SerranoRoom
- **id:** `77b8cd2a-0b84-46f8-b53e-bcbeb6961d24`
- **source:** onboarding
- **slug:** `serranoroom-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Corso Margherita, 108, 73020 Serrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serranoroom-bagnolo-del-salento
- **sito:** https://www.instagram.com/serranoroomrelax?igsh=djVvaWVmZHpqNm81
- **Google Maps:** https://maps.google.com/?cid=14554645691320559818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serranoroom-bagnolo-del-salento.it.html

### 2. Sunflower Salento
- **id:** `e0d1bd0f-849c-4a1d-bae2-41d9233fe8fa`
- **source:** onboarding
- **slug:** `sunflower-salento-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Giovanni Falcone, 1, 73020 Serrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunflower-salento-bagnolo-del-salento
- **sito:** https://www.sunflowersalento.it/
- **Google Maps:** https://maps.google.com/?cid=3623659592883736856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunflower-salento-bagnolo-del-salento.it.html

### 3. Tenuta Pigliano Hotel
- **id:** `2671d431-a586-4934-a577-b1dac3f0e9b5`
- **source:** onboarding
- **slug:** `tenuta-pigliano-hotel-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Castriota, c.s. n. 45, 73020 Bagnolo del Salento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-pigliano-hotel-bagnolo-del-salento
- **sito:** http://www.tenutapigliano.it/
- **Google Maps:** https://maps.google.com/?cid=11499975250418927148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-pigliano-hotel-bagnolo-del-salento.it.html

### 4. Villa Papaleo B&B
- **id:** `ab48ea83-f8bd-487e-a49c-c50eda56ca33`
- **source:** onboarding
- **slug:** `villa-papaleo-b-b-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** V. Vincenzo Papaleo, 52, 73020 Bagnolo del Salento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-papaleo-b-b-bagnolo-del-salento
- **sito:** https://www.villapapaleo.it/
- **Google Maps:** https://maps.google.com/?cid=13490581036267905378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-papaleo-b-b-bagnolo-del-salento.it.html

### 5. Bed&Breakfast Mawa
- **id:** `0547dd1c-00cf-4cb5-8c2f-3305f8888862`
- **source:** onboarding
- **slug:** `bed-breakfast-mawa-bagnolo-di-po`
- **città:** Bagnolo di Po
- **indirizzo:** Via Pontegradella, 413, 44123 Pontegradella FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mawa-bagnolo-di-po
- **sito:** https://www.bebmawa.it/
- **Google Maps:** https://maps.google.com/?cid=15126573803882153642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mawa-bagnolo-di-po.it.html

### 6. Airone Hotel
- **id:** `fa727e92-4730-4654-b0ad-c3f565c21a34`
- **source:** onboarding
- **slug:** `airone-hotel-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via dell'Aeronautica, 20, 42124 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airone-hotel-bagnolo-in-piano
- **sito:** https://www.hotelaironereggioemilia.com/
- **Google Maps:** https://maps.google.com/?cid=3005811914163506142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airone-hotel-bagnolo-in-piano.it.html

### 7. Albergo Ristorante Pizzeria Le Rotte
- **id:** `1022c1c7-56db-44ad-b01b-226c2ed86551`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-le-rotte-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Provinciale Sud, 9, 42011 Bagnolo in Piano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-le-rotte-bagnolo-in-piano
- **sito:** https://albergo-ristorante-pizzeria-le-rotte.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=2291581494664703794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-le-rotte-bagnolo-in-piano.it.html

### 8. Albergo Stazione
- **id:** `644f7b24-d4b7-4599-9b27-ba94a047545f`
- **source:** onboarding
- **slug:** `albergo-stazione-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Giuseppe Turri, 1, 42121 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stazione-bagnolo-in-piano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7748583128764540040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stazione-bagnolo-in-piano.it.html

### 9. Arcobaleno Stanze - Bed & Breakfast, B&B vicino centro storico,vicino stazione Reggio Emilia
- **id:** `2989b11f-b1cb-4ca9-9edb-fe1c9267c3b5`
- **source:** onboarding
- **slug:** `arcobaleno-stanze-bed-breakfast-b-b-vicino-centr-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Nicomede Bianchi, 17, 42122 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcobaleno-stanze-bed-breakfast-b-b-vicino-centr-bagnolo-in-piano
- **sito:** http://bbarcobalenostanze.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=9763834361313605266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcobaleno-stanze-bed-breakfast-b-b-vicino-centr-bagnolo-in-piano.it.html

### 10. Hotel Motel Galaxy Reggio Emilia
- **id:** `f957df1c-8772-425e-a64c-4fa09fc69226`
- **source:** onboarding
- **slug:** `hotel-motel-galaxy-reggio-emilia-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Ludwig Van Beethoven, 110/A, 42122 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-galaxy-reggio-emilia-bagnolo-in-piano
- **sito:** http://www.hotelmotelgalaxy.it/
- **Google Maps:** https://maps.google.com/?cid=4569934631600187924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-galaxy-reggio-emilia-bagnolo-in-piano.it.html

### 11. Hotel S.pietro
- **id:** `3247cb93-5650-44d1-a5a5-fdadbd720ac2`
- **source:** onboarding
- **slug:** `hotel-s-pietro-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Piazzale Europa, 42124 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-s-pietro-bagnolo-in-piano
- **sito:** https://getit.cyou/pietro-hotel-q7xgq0
- **Google Maps:** https://maps.google.com/?cid=13965303783831436315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-s-pietro-bagnolo-in-piano.it.html

### 12. Le Palme
- **id:** `635bf461-c46c-4853-a8a4-4aa82935802a`
- **source:** onboarding
- **slug:** `le-palme-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Roma, 27, 42011 Bagnolo in Piano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-palme-bagnolo-in-piano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16217533043701218284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-palme-bagnolo-in-piano.it.html

### 13. Residence a Reggio Emilia Pieverossa
- **id:** `9427e662-3f7c-4cf8-98d9-107853376a68`
- **source:** onboarding
- **slug:** `residence-a-reggio-emilia-pieverossa-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Str. Vecchia, 13, 42011 Bagnolo in Piano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-a-reggio-emilia-pieverossa-bagnolo-in-piano
- **sito:** https://www.pieverossa.it/
- **Google Maps:** https://maps.google.com/?cid=14347542138014849069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-a-reggio-emilia-pieverossa-bagnolo-in-piano.it.html

### 14. Silver Hotel Residence
- **id:** `939445f6-748f-4346-8a16-aa412d57e1e8`
- **source:** onboarding
- **slug:** `silver-hotel-residence-bagnolo-in-piano`
- **città:** Bagnolo in Piano
- **indirizzo:** Via Olimpia, 1/R, 42011 Bagnolo in Piano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/silver-hotel-residence-bagnolo-in-piano
- **sito:** http://silver-hotel-residence.eatbu.com/
- **Google Maps:** https://maps.google.com/?cid=18266168608235318309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/silver-hotel-residence-bagnolo-in-piano.it.html

### 15. B&B Bagnolo Mella
- **id:** `04ea3f54-9ec6-4edb-a10c-e41ddbf7fcc5`
- **source:** onboarding
- **slug:** `b-b-bagnolo-mella-bagnolo-mella`
- **città:** Bagnolo Mella
- **indirizzo:** Via Antonio Gramsci, 164, 25021 Bagnolo Mella BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bagnolo-mella-bagnolo-mella
- **sito:** http://www.bagnolomellabb.it/
- **Google Maps:** https://maps.google.com/?cid=16640699891893773564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bagnolo-mella-bagnolo-mella.it.html

### 16. Le Rondini
- **id:** `28dc5f3d-c18b-4204-a8e5-135892528419`
- **source:** onboarding
- **slug:** `le-rondini-bagnolo-mella`
- **città:** Bagnolo Mella
- **indirizzo:** Via Borgo, 3, 25021 Bagnolo Mella BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-rondini-bagnolo-mella
- **sito:** http://www.lerondini.net/
- **Google Maps:** https://maps.google.com/?cid=6606545403001293509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-rondini-bagnolo-mella.it.html

### 17. Agriturismo Ai Prüsot
- **id:** `14c3d97b-3e55-467d-a911-41d783ca15b1`
- **source:** onboarding
- **slug:** `agriturismo-ai-prusot-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Maddalena, 47, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-prusot-bagnolo-piemonte
- **sito:** http://www.agriturismoaiprusot.it/
- **Google Maps:** https://maps.google.com/?cid=8688438649292051665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-prusot-bagnolo-piemonte.it.html

### 18. Agriturismo Ca' del Clat - Azienda Agricola Dolci Bacche della me
- **id:** `91eb3fac-5807-457e-8f68-1e61d4242a4d`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-clat-azienda-agricola-dolci-b-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Bibiana, 27, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-clat-azienda-agricola-dolci-b-bagnolo-piemonte
- **sito:** http://cadelclat.it/
- **Google Maps:** https://maps.google.com/?cid=3306259043461354804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-clat-azienda-agricola-dolci-b-bagnolo-piemonte.it.html

### 19. Agriturismo Cascine Del Castello Di Bagnolo
- **id:** `daacd18c-7a32-4716-90ab-448e748650d5`
- **source:** onboarding
- **slug:** `agriturismo-cascine-del-castello-di-bagnolo-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Palazzo, 10, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascine-del-castello-di-bagnolo-bagnolo-piemonte
- **sito:** https://www.castellodibagnolo.it/
- **Google Maps:** https://maps.google.com/?cid=5147346073732500204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascine-del-castello-di-bagnolo-bagnolo-piemonte.it.html

### 20. B&B L'Orto di Ortensia
- **id:** `1f083e42-1caa-47ee-8b19-ee3680827069`
- **source:** onboarding
- **slug:** `b-b-l-orto-di-ortensia-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Minette, 7, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-orto-di-ortensia-bagnolo-piemonte
- **sito:** http://www.ortodiortensia.com/
- **Google Maps:** https://maps.google.com/?cid=2012934106208410313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-orto-di-ortensia-bagnolo-piemonte.it.html

### 21. CA' NOSTRA B&B
- **id:** `337c71fd-29b3-49cb-a54f-f7329aca86d3`
- **source:** onboarding
- **slug:** `ca-nostra-b-b-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Roma, 61, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-nostra-b-b-bagnolo-piemonte
- **sito:** https://canostrabeb.it/
- **Google Maps:** https://maps.google.com/?cid=953342923925431555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-nostra-b-b-bagnolo-piemonte.it.html

### 22. Castello di Bagnolo, Parco e Agriturismo
- **id:** `396c7764-9f6e-494a-bd6a-6a9368e1b8cc`
- **source:** onboarding
- **slug:** `castello-di-bagnolo-parco-e-agriturismo-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Palazzo, 9, 12032 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-bagnolo-parco-e-agriturismo-bagnolo-piemonte
- **sito:** http://www.castellodibagnolo.it/
- **Google Maps:** https://maps.google.com/?cid=396230812403501487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-bagnolo-parco-e-agriturismo-bagnolo-piemonte.it.html

### 23. Hotel Prealpina
- **id:** `ccaf8016-5791-44b9-8cd9-7433a7f5185a`
- **source:** onboarding
- **slug:** `hotel-prealpina-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Via Barge, 2, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-prealpina-bagnolo-piemonte
- **sito:** http://prealpinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=4251565324966116035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-prealpina-bagnolo-piemonte.it.html

### 24. Red White Green Violet Pink appartament
- **id:** `f428748e-af1c-4dc8-9b6d-42714e3f421d`
- **source:** onboarding
- **slug:** `red-white-green-violet-pink-appartament-bagnolo-piemonte`
- **città:** Bagnolo Piemonte
- **indirizzo:** Piazza S. Pietro, 18, 12031 Bagnolo Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/red-white-green-violet-pink-appartament-bagnolo-piemonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5601781206013266572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/red-white-green-violet-pink-appartament-bagnolo-piemonte.it.html

### 25. Al Parco b&b
- **id:** `9cacc319-55c7-4f08-ae10-cc9387bd5722`
- **source:** onboarding
- **slug:** `al-parco-b-b-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Castiglione della Pescaia, 1, 46027 San Benedetto Po MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-parco-b-b-bagnolo-san-vito
- **sito:** http://www.alparcobeb.it/
- **Google Maps:** https://maps.google.com/?cid=13186794343600338281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-parco-b-b-bagnolo-san-vito.it.html

### 26. Albergo Meuble' La Corte
- **id:** `9034b5b7-d959-4591-a538-82549a95ed99`
- **source:** onboarding
- **slug:** `albergo-meuble-la-corte-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Romana Zaita, 31, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-meuble-la-corte-bagnolo-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16944123293527428720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-meuble-la-corte-bagnolo-san-vito.it.html

### 27. B&B A Casa Mia
- **id:** `bf3c7d8d-18ff-4360-bc71-208ae626a306`
- **source:** onboarding
- **slug:** `b-b-a-casa-mia-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via II Giugno, 12/A, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-mia-bagnolo-san-vito
- **sito:** http://www.acasamiabbmantova.it/
- **Google Maps:** https://maps.google.com/?cid=5254599109134803450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-mia-bagnolo-san-vito.it.html

### 28. B&B Casa Silingardi
- **id:** `cde22554-9b69-48b7-8dd6-3cb82fbfae23`
- **source:** onboarding
- **slug:** `b-b-casa-silingardi-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Roma, 46, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-silingardi-bagnolo-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14232398040527281340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-silingardi-bagnolo-san-vito.it.html

### 29. Bed & Breakfast La Pilona
- **id:** `b1335fbd-34b3-41cc-a367-89222b28e5e1`
- **source:** onboarding
- **slug:** `bed-breakfast-la-pilona-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via P. Gobetti, 1, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-pilona-bagnolo-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10409695912686496869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-pilona-bagnolo-san-vito.it.html

### 30. Corte castella
- **id:** `dd8ab7d6-3968-41db-a956-5143e9973ba1`
- **source:** onboarding
- **slug:** `corte-castella-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Colombarotto, 73a, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-castella-bagnolo-san-vito
- **sito:** http://www.cortecastella.info/
- **Google Maps:** https://maps.google.com/?cid=6435419145635329961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-castella-bagnolo-san-vito.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
