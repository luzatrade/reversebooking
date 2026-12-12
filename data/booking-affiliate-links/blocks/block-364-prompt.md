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

## Batch 364 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. döit - Turismo e Cultura
- **id:** `549b7b23-fcca-4b67-aa86-51701f7a229d`
- **source:** onboarding
- **slug:** `doit-turismo-e-cultura-coniolo`
- **città:** Coniolo
- **indirizzo:** Via Fratelli Bandiera, 1, 15030 Coniolo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doit-turismo-e-cultura-coniolo
- **sito:** http://www.doit-piemonte.com/
- **Google Maps:** https://maps.google.com/?cid=12254897881610544999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doit-turismo-e-cultura-coniolo.it.html

### 2. Cà Sagredo Alloggi
- **id:** `6d3509f6-1cac-48e2-9ec1-00e9188ffaad`
- **source:** onboarding
- **slug:** `ca-sagredo-alloggi-conselve`
- **città:** Conselve
- **indirizzo:** Via Matteotti, 179, 35026 Conselve PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-sagredo-alloggi-conselve
- **sito:** http://www.ca-sagredo.it/
- **Google Maps:** https://maps.google.com/?cid=3598057598199190129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-sagredo-alloggi-conselve.it.html

### 3. Il giardino di Camilla
- **id:** `64103e6f-1354-42a2-9842-b706ddcd6e5e`
- **source:** onboarding
- **slug:** `il-giardino-di-camilla-conselve`
- **città:** Conselve
- **indirizzo:** Via G. Marconi, 6, 35026 Conselve PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-camilla-conselve
- **sito:** https://directstayer.eu/il-giardino-di-camilla-conselve
- **Google Maps:** https://maps.google.com/?cid=671732234587427586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-camilla-conselve.it.html

### 4. IL TRENO DEI SOGNI BED & RELAIS
- **id:** `cdb4e634-4727-494b-a421-7b9852c61bbc`
- **source:** onboarding
- **slug:** `il-treno-dei-sogni-bed-relais-conselve`
- **città:** Conselve
- **indirizzo:** Via Padova, 41, 35026 Conselve PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-treno-dei-sogni-bed-relais-conselve
- **sito:** http://www.iltrenodeisogni.it/
- **Google Maps:** https://maps.google.com/?cid=12162209311216736932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-treno-dei-sogni-bed-relais-conselve.it.html

### 5. Point Hotel Conselve
- **id:** `8aeb89a2-0859-4214-88ac-dcbaf27686a2`
- **source:** onboarding
- **slug:** `point-hotel-conselve-adria`
- **città:** Conselve
- **indirizzo:** Viale dell'Industria, 2, 35026 Conselve PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/point-hotel-conselve-adria
- **sito:** http://www.pointhotelconselve.it/
- **Google Maps:** https://maps.google.com/?cid=4463907181882541476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/point-hotel-conselve-adria.it.html

### 6. Abbazia Santa Maria Del Bosco
- **id:** `f4a286f2-4284-4c6b-beea-999eb5370b43`
- **source:** onboarding
- **slug:** `abbazia-santa-maria-del-bosco-contessa-entellina`
- **città:** Contessa Entellina
- **indirizzo:** SP35, 90030 Contessa Entellina PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbazia-santa-maria-del-bosco-contessa-entellina
- **sito:** http://www.abbaziasantamariadelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=10782143115542924024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbazia-santa-maria-del-bosco-contessa-entellina.it.html

### 7. La Regina di Adrano
- **id:** `5f7ae239-fcdb-4d94-b289-c88b24895c8b`
- **source:** onboarding
- **slug:** `la-regina-di-adrano-contessa-entellina`
- **città:** Contessa Entellina
- **indirizzo:** Contrada Adragna, 92017 Sambuca di Sicilia AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-regina-di-adrano-contessa-entellina
- **sito:** http://www.lareginadiadrano.it/
- **Google Maps:** https://maps.google.com/?cid=11068910845319975844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-regina-di-adrano-contessa-entellina.it.html

### 8. Bed and breakfast Giardino Agritourist
- **id:** `ba383486-d988-4af9-a268-b4a47d9a2273`
- **source:** onboarding
- **slug:** `bed-and-breakfast-giardino-agritourist-controguerra`
- **città:** Controguerra
- **indirizzo:** Contrada San Fedele, zona Via Gabriele D'Annunzio, 2, 64010 Controguerra TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-giardino-agritourist-controguerra
- **sito:** http://www.bbabruzzo.com/
- **Google Maps:** https://maps.google.com/?cid=4776080174357755699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-giardino-agritourist-controguerra.it.html

### 9. Albergo Terme Forlenza
- **id:** `b904a3a1-d089-45d9-bc33-d7e7d1e601d2`
- **source:** onboarding
- **slug:** `albergo-terme-forlenza-contursi-terme`
- **città:** Contursi Terme
- **indirizzo:** SP429a, 84024 Contursi Terme SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-terme-forlenza-contursi-terme
- **sito:** https://www.termeforlenza.it/
- **Google Maps:** https://maps.google.com/?cid=7154468092492574721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-terme-forlenza-contursi-terme.it.html

### 10. Il Giardino
- **id:** `06bbe79a-728f-4382-871e-634e597b5520`
- **source:** onboarding
- **slug:** `il-giardino-calitri`
- **città:** Contursi Terme
- **indirizzo:** Località Prato, 84024 Contursi Terme SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-calitri
- **sito:** https://coastit.cyou/farmhouse-il-giardino-5a78wh
- **Google Maps:** https://maps.google.com/?cid=4229357693957878565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-calitri.it.html

### 11. Dameta B&B
- **id:** `51a4d2e2-f511-46e0-add9-e143b540b6ae`
- **source:** onboarding
- **slug:** `dameta-b-b-card`
- **città:** Conversano
- **indirizzo:** Via Mancini, 18, 70014 Conversano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dameta-b-b-card
- **sito:** https://www.dameta.it/
- **Google Maps:** https://maps.google.com/?cid=8961828386541798628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dameta-b-b-card.it.html

### 12. Delight Rooms
- **id:** `90591d8f-8034-434e-8e6a-ab5d10cf1812`
- **source:** onboarding
- **slug:** `delight-rooms-corbetta`
- **città:** Corbetta
- **indirizzo:** Via Roma, 4, 20011 Corbetta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delight-rooms-corbetta
- **sito:** http://www.delightrooms.com/
- **Google Maps:** https://maps.google.com/?cid=728972363083530670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delight-rooms-corbetta.it.html

### 13. B&B Casa Egle
- **id:** `29c60c9f-ab52-47cb-9e78-8d1fc8fe0e90`
- **source:** onboarding
- **slug:** `b-b-casa-egle-corbola`
- **città:** Corbola
- **indirizzo:** Via Battare, 621/149, 45015 Corbola RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-egle-corbola
- **sito:** http://www.casaegle.it/
- **Google Maps:** https://maps.google.com/?cid=1407045520711438940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-egle-corbola.it.html

### 14. Agriturismo Casale Loreto
- **id:** `3e2e5427-81cb-40a8-9fb7-fe14a4cf8b00`
- **source:** onboarding
- **slug:** `agriturismo-casale-loreto-corchiano`
- **città:** Corchiano
- **indirizzo:** Località Madonna delle Grazie, 11, 01030 Corchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-loreto-corchiano
- **sito:** http://www.casaleloreto.it/
- **Google Maps:** https://maps.google.com/?cid=1679567141794974248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-loreto-corchiano.it.html

### 15. Agriturismo Villa Amerina
- **id:** `9fe0d1e9-a295-43c1-9ec2-74de493a074c`
- **source:** onboarding
- **slug:** `agriturismo-villa-amerina-corchiano`
- **città:** Corchiano
- **indirizzo:** Contrada Cardelli, 01030 Corchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-amerina-corchiano
- **sito:** https://agriturismovillaamerina.it/
- **Google Maps:** https://maps.google.com/?cid=12010575002298418172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-amerina-corchiano.it.html

### 16. Ros's house
- **id:** `e9e7f88f-91c8-4be0-9db9-9ada3dabcd93`
- **source:** onboarding
- **slug:** `ros-s-house-corchiano`
- **città:** Corchiano
- **indirizzo:** Via Ugo Petrucci, 5, 01030 Corchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ros-s-house-corchiano
- **sito:** https://channelroom.eu/ros-s-house-corchiano
- **Google Maps:** https://maps.google.com/?cid=12574554681364870131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ros-s-house-corchiano.it.html

### 17. Hotel Antica Locanda
- **id:** `7e47f61c-f784-47e9-8bd2-4040848870e8`
- **source:** onboarding
- **slug:** `hotel-antica-locanda-cordenons`
- **città:** Cordenons
- **indirizzo:** Via Sclavons, 53, 33084 Cordenons PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-locanda-cordenons
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16305244660949394313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-locanda-cordenons.it.html

### 18. Hotel Naonis
- **id:** `73b6455b-715e-42fb-8df7-347fe6593a55`
- **source:** onboarding
- **slug:** `hotel-naonis-cordenons`
- **città:** Cordenons
- **indirizzo:** Via Musil, 1, 33084 Cordenons PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-naonis-cordenons
- **sito:** http://www.hotelnaonis.it/
- **Google Maps:** https://maps.google.com/?cid=4041933541990373149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-naonis-cordenons.it.html

### 19. B&B Casa Gabriele
- **id:** `b7de5d25-f8e5-4282-9f61-fac9811aca9d`
- **source:** onboarding
- **slug:** `b-b-casa-gabriele-corigliano-rossano`
- **città:** Corigliano-Rossano
- **indirizzo:** Contrada Oliveto Longo, 87064 Corigliano-Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-gabriele-corigliano-rossano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=243858452264839236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-gabriele-corigliano-rossano.it.html

### 20. B&B Domus San Pietro
- **id:** `31a451f8-3978-4ddc-a885-5b8eae79e32d`
- **source:** onboarding
- **slug:** `b-b-domus-san-pietro-corigliano-rossano`
- **città:** Corigliano-Rossano
- **indirizzo:** Via S. Pietro, 4, 87064 Corigliano-Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-san-pietro-corigliano-rossano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=82456575925055088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-san-pietro-corigliano-rossano.it.html

### 21. Hotel Scigliano
- **id:** `10cfdc6d-3fcb-4bbb-ad5a-2b9405ae08b9`
- **source:** onboarding
- **slug:** `hotel-scigliano-corigliano-rossano`
- **città:** Corigliano-Rossano
- **indirizzo:** Viale Regina Margherita, 257, 87064 Corigliano-Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scigliano-corigliano-rossano
- **sito:** http://www.hotelscigliano.it/
- **Google Maps:** https://maps.google.com/?cid=17641919838696856772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scigliano-corigliano-rossano.it.html

### 22. Piazza Salotto
- **id:** `4788a514-6aa1-484b-819c-216b927d931b`
- **source:** onboarding
- **slug:** `piazza-salotto-corigliano-rossano`
- **città:** Corigliano-Rossano
- **indirizzo:** Via F. Maradea, 14, 87064 Corigliano-Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piazza-salotto-corigliano-rossano
- **sito:** https://www.piazzasalottocorigliano.it/
- **Google Maps:** https://maps.google.com/?cid=9961065969532854505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piazza-salotto-corigliano-rossano.it.html

### 23. Albergo - Bar Al Casolare (numero solo per BAR e ALBERGO)
- **id:** `f3956a50-731d-426c-8c73-386cbda81122`
- **source:** onboarding
- **slug:** `albergo-bar-al-casolare-numero-solo-per-bar-e-al-corinaldo`
- **città:** Corinaldo
- **indirizzo:** Via Corinaldese, 6, 60013 Corinaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-al-casolare-numero-solo-per-bar-e-al-corinaldo
- **sito:** http://www.alcasolare.it/
- **Google Maps:** https://maps.google.com/?cid=18248399144346973879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-al-casolare-numero-solo-per-bar-e-al-corinaldo.it.html

### 24. B&B Da Roby
- **id:** `53c4bf3b-9059-43e4-b422-c2c0f23d72b8`
- **source:** onboarding
- **slug:** `b-b-da-roby-corinaldo`
- **città:** Corinaldo
- **indirizzo:** Via Ridolfi, 10, 60013 Corinaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-roby-corinaldo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9765316682896256813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-roby-corinaldo.it.html

### 25. casa di Faustina (albergo diffuso)
- **id:** `389b48d8-74d6-4bd0-879b-b52c330335f8`
- **source:** onboarding
- **slug:** `casa-di-faustina-albergo-diffuso-corinaldo`
- **città:** Corinaldo
- **indirizzo:** Via Mura del Mangano 1, Check-in at, Via del Corso, 64, 60013 Corinaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-faustina-albergo-diffuso-corinaldo
- **sito:** https://difaustina.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=17789288290642059559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-faustina-albergo-diffuso-corinaldo.it.html

### 26. La Veranda Sul Giardino
- **id:** `80a3cc41-e753-4daf-a0f0-014972f1414a`
- **source:** onboarding
- **slug:** `la-veranda-sul-giardino-corinaldo`
- **città:** Corinaldo
- **indirizzo:** Viale della Murata, 41, 60013 Corinaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-veranda-sul-giardino-corinaldo
- **sito:** https://la-veranda-sul-giardino.avventurainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4656322027361281830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-veranda-sul-giardino-corinaldo.it.html

### 27. Ma Hotel Corinaldo
- **id:** `7d0b6219-fe82-4b65-be28-6f21ef3cf8d4`
- **source:** onboarding
- **slug:** `ma-hotel-corinaldo-corinaldo`
- **città:** Corinaldo
- **indirizzo:** Via del Corso, 60013 Corinaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ma-hotel-corinaldo-corinaldo
- **sito:** https://www.mahotelcorinaldo.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=182058199321061572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ma-hotel-corinaldo-corinaldo.it.html

### 28. B&B Il riposo del guerriero.
- **id:** `2d129537-7273-4157-b058-48c2529f7876`
- **source:** onboarding
- **slug:** `b-b-il-riposo-del-guerriero-corio`
- **città:** Corio
- **indirizzo:** Frazione Ritornato, 259, 10070 Corio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-riposo-del-guerriero-corio
- **sito:** http://booking.com/
- **Google Maps:** https://maps.google.com/?cid=1562952241321560986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-riposo-del-guerriero-corio.it.html

### 29. Agriturismo Ridocco
- **id:** `405707aa-ee3c-4833-8769-cb13a530ac89`
- **source:** onboarding
- **slug:** `agriturismo-ridocco-corleone`
- **città:** Corleone
- **indirizzo:** contrada Ridocco. s.s, 188c/km 15,500, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ridocco-corleone
- **sito:** http://www.ridocco.com/
- **Google Maps:** https://maps.google.com/?cid=8324278549215482838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ridocco-corleone.it.html

### 30. B&B Chiaro di Luna - Corleone
- **id:** `f52f4aec-9db1-4437-9c60-882e7e1d02b4`
- **source:** onboarding
- **slug:** `b-b-chiaro-di-luna-corleone-corleone`
- **città:** Corleone
- **indirizzo:** Via Discesa, Via D. Oddo, 9, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chiaro-di-luna-corleone-corleone
- **sito:** https://checkinstay.eu/bnb-chiaro-di-luna-corleone
- **Google Maps:** https://maps.google.com/?cid=6535996262591095465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chiaro-di-luna-corleone-corleone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
