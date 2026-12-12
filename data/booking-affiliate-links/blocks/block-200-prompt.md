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

## Batch 200 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo La Duchessa
- **id:** `93bcaac7-dd83-4d3f-85ad-7fec9fedf748`
- **source:** onboarding
- **slug:** `albergo-la-duchessa-borgorose`
- **città:** Borgorose
- **indirizzo:** V. Marsicana, 4/6, 02021 Corvaro RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-duchessa-borgorose
- **sito:** https://hotel-la-duchessa.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15002279891234885848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-duchessa-borgorose.it.html

### 2. Appartamenti Il Capomandro
- **id:** `c38c645e-5945-4563-bb71-c7386169902c`
- **source:** onboarding
- **slug:** `appartamenti-il-capomandro-borgorose`
- **città:** Borgorose
- **indirizzo:** Piazza Antonio e Filippo Placidi, 02021, 02021 Sant'Anatolia RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-il-capomandro-borgorose
- **sito:** https://appartamenticapomandro.it/
- **Google Maps:** https://maps.google.com/?cid=16398724806663518593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-il-capomandro-borgorose.it.html

### 3. B&B Leofreni Natura
- **id:** `bf2f854d-077e-4cec-b49d-68be8eb0a74b`
- **source:** onboarding
- **slug:** `b-b-leofreni-natura-borgorose`
- **città:** Borgorose
- **indirizzo:** 02024 Leofreni RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-leofreni-natura-borgorose
- **sito:** http://leofreninatura.it/
- **Google Maps:** https://maps.google.com/?cid=16157458426976891538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-leofreni-natura-borgorose.it.html

### 4. B&B VALLE GIO'
- **id:** `864cdfff-7ba4-4f46-8ab4-75edf10d804b`
- **source:** onboarding
- **slug:** `b-b-valle-gio-borgorose`
- **città:** Borgorose
- **indirizzo:** Via Fonte Vecchia, 32, 67062 Magliano de' Marsi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valle-gio-borgorose
- **sito:** https://bb-valle-gio.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18062448356529363131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valle-gio-borgorose.it.html

### 5. Il Casale della Biodiversità
- **id:** `ed844a14-c09d-442b-81ea-8e794ab44814`
- **source:** onboarding
- **slug:** `il-casale-della-biodiversita-borgorose`
- **città:** Borgorose
- **indirizzo:** S. P. Dorsale Palentina km 7+450, 67067 Scanzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-della-biodiversita-borgorose
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17438395661277375048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-della-biodiversita-borgorose.it.html

### 6. M'ami B&B
- **id:** `c49ee744-6ac5-4c11-af3d-fe84174fbd10`
- **source:** onboarding
- **slug:** `m-ami-b-b-borgorose`
- **città:** Borgorose
- **indirizzo:** Zona Industriale snc, 67062 Magliano de' Marsi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-ami-b-b-borgorose
- **sito:** https://francescastraveltips.com/m-39-ami-magliano-dei-marsi-italy
- **Google Maps:** https://maps.google.com/?cid=15908010501088453319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-ami-b-b-borgorose.it.html

### 7. Albergo Armida Di Scaroni Pietro
- **id:** `5039e489-a008-42b0-b22b-7bc49cd99f8a`
- **source:** onboarding
- **slug:** `albergo-armida-di-scaroni-pietro-borgosatollo`
- **città:** Borgosatollo
- **indirizzo:** V. Macina, 42, 25014 Macina BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-armida-di-scaroni-pietro-borgosatollo
- **sito:** http://www.hotel-armida.it/
- **Google Maps:** https://maps.google.com/?cid=8331127910627591895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-armida-di-scaroni-pietro-borgosatollo.it.html

### 8. Appartamenti del Borgo
- **id:** `04585100-a7d4-46c9-a5b3-c5afb05b70c7`
- **source:** onboarding
- **slug:** `appartamenti-del-borgo-borgosesia`
- **città:** Borgosesia
- **indirizzo:** Via Nicolao Sottile, 31, 13011 Borgosesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-del-borgo-borgosesia
- **sito:** https://www.appartamentidelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=1159921508018547084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-del-borgo-borgosesia.it.html

### 9. B&B Villa Naugera
- **id:** `8e572684-1207-44c2-87f3-837e1289f0d5`
- **source:** onboarding
- **slug:** `b-b-villa-naugera-borgosesia`
- **città:** Borgosesia
- **indirizzo:** regione Naugera, 1, 13011 Borgosesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-naugera-borgosesia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6949409356379088265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-naugera-borgosesia.it.html

### 10. Bilocale Vecchio Borgo
- **id:** `de64575c-fb0a-40e0-9244-c2a68488f081`
- **source:** onboarding
- **slug:** `bilocale-vecchio-borgo-borgosesia`
- **città:** Borgosesia
- **indirizzo:** Via XX Settembre, 42, 13011 Borgosesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bilocale-vecchio-borgo-borgosesia
- **sito:** https://francescadurio98.wixsite.com/vecchio-borgo
- **Google Maps:** https://maps.google.com/?cid=14162643582216492324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bilocale-vecchio-borgo-borgosesia.it.html

### 11. Relax
- **id:** `d35a3fb9-cbf8-482d-9903-fb08449c1894`
- **source:** onboarding
- **slug:** `relax-borgosesia`
- **città:** Borgosesia
- **indirizzo:** Frazione Caggi 22, 13011 Borgosesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-borgosesia
- **sito:** https://relax.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=7052509963715711178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-borgosesia.it.html

### 12. Villa Agnona
- **id:** `27ab0745-014b-4a21-8050-d7092d2921fb`
- **source:** onboarding
- **slug:** `villa-agnona-borgosesia`
- **città:** Borgosesia
- **indirizzo:** Via Casazza, 20, 13011 Borgosesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-agnona-borgosesia
- **sito:** https://www.villaagnona.it/
- **Google Maps:** https://maps.google.com/?cid=13931904300957021132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-agnona-borgosesia.it.html

### 13. Agriturismo Ca Du Briccu
- **id:** `5af183c8-22a7-4c06-abd9-f4d53045e6aa`
- **source:** onboarding
- **slug:** `agriturismo-ca-du-briccu-bormida`
- **città:** Bormida
- **indirizzo:** Via Costino, 68, 17020 Bardino Vecchio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-du-briccu-bormida
- **sito:** https://agriturismocadubriccu.it/
- **Google Maps:** https://maps.google.com/?cid=7309722305889241737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-du-briccu-bormida.it.html

### 14. Bed & Breakfast La Casa di Magalì
- **id:** `c501048d-cff3-4c1c-a9e9-653343b7e277`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-di-magali-bormida`
- **città:** Bormida
- **indirizzo:** Località Chiesa, 45, 17045 Bormida SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-di-magali-bormida
- **sito:** http://www.lacasadimagali.com/
- **Google Maps:** https://maps.google.com/?cid=7506979597201661436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-di-magali-bormida.it.html

### 15. Bed & Breakfast Lumagin
- **id:** `bb5d69ce-7c11-4d53-8f2b-fa54ab4116e9`
- **source:** onboarding
- **slug:** `bed-breakfast-lumagin-bormida`
- **città:** Bormida
- **indirizzo:** Via Benne, 59, 17020 Feglino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-lumagin-bormida
- **sito:** http://lumagin.it/
- **Google Maps:** https://maps.google.com/?cid=4719243800475618711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-lumagin-bormida.it.html

### 16. CasaCirio agriturismo
- **id:** `655aaeb2-9050-4a24-b173-fb88b46743dd`
- **source:** onboarding
- **slug:** `casacirio-agriturismo-bormida`
- **città:** Bormida
- **indirizzo:** Via Bolla, 4, 17020 Vene SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casacirio-agriturismo-bormida
- **sito:** https://www.casacirio.it/
- **Google Maps:** https://maps.google.com/?cid=8274018428293210744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casacirio-agriturismo-bormida.it.html

### 17. Il Cantoniere
- **id:** `230fa4c9-eaed-4069-851b-a3b4583bad75`
- **source:** onboarding
- **slug:** `il-cantoniere-bormida`
- **città:** Bormida
- **indirizzo:** SP490, 31, 17020 Melogno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cantoniere-bormida
- **sito:** https://www.facebook.com/BBcantoniere/
- **Google Maps:** https://maps.google.com/?cid=9909560298567648524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cantoniere-bormida.it.html

### 18. La Patataia Home
- **id:** `dd114a95-7089-4b92-aac7-01310923f0fb`
- **source:** onboarding
- **slug:** `la-patataia-home-bormida`
- **città:** Bormida
- **indirizzo:** Pallare SV IT, Loc Costa, 3/4, 17043 Bormida SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-patataia-home-bormida
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3257071446589621664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-patataia-home-bormida.it.html

### 19. Sotto il Santo
- **id:** `727f28f5-1be9-4c43-b56e-3698ed783bb4`
- **source:** onboarding
- **slug:** `sotto-il-santo-bormida`
- **città:** Bormida
- **indirizzo:** Piazza Avvocato Luigi Basso, 2, 17020 Costa-villa SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-il-santo-bormida
- **sito:** https://m.facebook.com/SottoilSanto/
- **Google Maps:** https://maps.google.com/?cid=14671456484663620155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-il-santo-bormida.it.html

### 20. Villaggio Turistico "Tecciu' di Cuppi"
- **id:** `98e4ff4d-2f16-4e61-a033-a7cf7dab95c7`
- **source:** onboarding
- **slug:** `villaggio-turistico-tecciu-di-cuppi-bormida`
- **città:** Bormida
- **indirizzo:** Via Inavecchia, 6R, 17020 Canova SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-turistico-tecciu-di-cuppi-bormida
- **sito:** https://www.tecciudicuppi.it/
- **Google Maps:** https://maps.google.com/?cid=18082667850600056694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-turistico-tecciu-di-cuppi-bormida.it.html

### 21. Albergo Dante
- **id:** `9d54066f-f040-4be4-b5e9-d174301357ba`
- **source:** onboarding
- **slug:** `albergo-dante-bormio`
- **città:** Bormio
- **indirizzo:** Via Trieste, 2, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dante-bormio
- **sito:** http://www.dantebormio.it/
- **Google Maps:** https://maps.google.com/?cid=15126338712999658911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dante-bormio.it.html

### 22. Albergo Gufo
- **id:** `c843b287-5162-4b04-b59c-96c449c4b069`
- **source:** onboarding
- **slug:** `albergo-gufo-bormio`
- **città:** Bormio
- **indirizzo:** Via Roma, 107, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-gufo-bormio
- **sito:** http://hotelgufo.com/
- **Google Maps:** https://maps.google.com/?cid=3202451472045336801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-gufo-bormio.it.html

### 23. Albergo Silene
- **id:** `c96b462a-8ad1-4447-9ade-458a481251b9`
- **source:** onboarding
- **slug:** `albergo-silene-bormio`
- **città:** Bormio
- **indirizzo:** Via Roma, 121, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-silene-bormio
- **sito:** https://hotelsilene.it/
- **Google Maps:** https://maps.google.com/?cid=12712090478622304933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-silene-bormio.it.html

### 24. Albergo Stelvio
- **id:** `7a344fd4-e0dc-40a6-b91c-5c8ced2f967b`
- **source:** onboarding
- **slug:** `albergo-stelvio-bormio`
- **città:** Bormio
- **indirizzo:** Via della Vittoria, 36, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stelvio-bormio
- **sito:** https://www.hotelstelvioabormio.com/
- **Google Maps:** https://maps.google.com/?cid=13339059532566511269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stelvio-bormio.it.html

### 25. Ambassador Bormio | Hotel Restaurant Wine bar on Stelvio Slope
- **id:** `e8d4acdd-27a1-44a8-b6a5-a317ebd67f06`
- **source:** onboarding
- **slug:** `ambassador-bormio-hotel-restaurant-wine-bar-on-s-bormio`
- **città:** Bormio
- **indirizzo:** Via Funivia, 29, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ambassador-bormio-hotel-restaurant-wine-bar-on-s-bormio
- **sito:** http://www.bormio-ambassador.it/
- **Google Maps:** https://maps.google.com/?cid=17793274074409854118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ambassador-bormio-hotel-restaurant-wine-bar-on-s-bormio.it.html

### 26. B&B Baita de Eliseo
- **id:** `c84cb217-5b69-4613-a2ff-f44a8f7934da`
- **source:** onboarding
- **slug:** `b-b-baita-de-eliseo-bormio`
- **città:** Bormio
- **indirizzo:** Via Dosso, 5/b, 23030 Santa Lucia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-baita-de-eliseo-bormio
- **sito:** https://www.baitaeliseo.com/
- **Google Maps:** https://maps.google.com/?cid=6707699191923646792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-baita-de-eliseo-bormio.it.html

### 27. Eden Hotel
- **id:** `a5e25086-870f-4ff8-a53f-37c89753111d`
- **source:** onboarding
- **slug:** `eden-hotel-bormio`
- **città:** Bormio
- **indirizzo:** Via Funivia, 3, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eden-hotel-bormio
- **sito:** http://www.edenbormio.it/
- **Google Maps:** https://maps.google.com/?cid=17902587547858565823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eden-hotel-bormio.it.html

### 28. Holiday House Erika
- **id:** `14627c8f-adb2-405a-b387-f53906bc9858`
- **source:** onboarding
- **slug:** `holiday-house-erika-bormio`
- **città:** Bormio
- **indirizzo:** Via ai Forni, 4, 23038 Premadio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-house-erika-bormio
- **sito:** http://www.holidaybormio.com/
- **Google Maps:** https://maps.google.com/?cid=2170380277545298690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-house-erika-bormio.it.html

### 29. Hotel Albergo Giardino
- **id:** `7dc7dce3-4d4e-4fe1-996e-5580f36cbdd5`
- **source:** onboarding
- **slug:** `hotel-albergo-giardino-bormio`
- **città:** Bormio
- **indirizzo:** Via Per Piatta, 11, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-giardino-bormio
- **sito:** http://www.hotelgiardinobormio.it/
- **Google Maps:** https://maps.google.com/?cid=5878249602488469753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-giardino-bormio.it.html

### 30. Hotel Capitani
- **id:** `c3c52a04-d24f-4557-9c6c-d115223b7129`
- **source:** onboarding
- **slug:** `hotel-capitani-bormio`
- **città:** Bormio
- **indirizzo:** Via Milano, 23, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capitani-bormio
- **sito:** http://alberghicapitani.com/
- **Google Maps:** https://maps.google.com/?cid=7163141038276281598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capitani-bormio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
