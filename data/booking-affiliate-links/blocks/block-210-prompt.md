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

## Batch 210 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Appennino Pavese Albergo Ristorante
- **id:** `1b7ca378-0c7e-4aae-8843-df1ae4300b73`
- **source:** onboarding
- **slug:** `appennino-pavese-albergo-ristorante-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** Piazza Municipio, 1/5, 27050 Brallo di Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appennino-pavese-albergo-ristorante-brallo-di-pregola
- **sito:** https://monzy.top/albergo-ristorante-appennino-pavese
- **Google Maps:** https://maps.google.com/?cid=8485255347010317394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appennino-pavese-albergo-ristorante-brallo-di-pregola.it.html

### 2. B&B Gli Acini
- **id:** `8b8f1a99-f307-41ef-b8ae-4499e356143c`
- **source:** onboarding
- **slug:** `b-b-gli-acini-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** Piazza Case Nuove, 20, 27040 Pietra De' Giorgi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-acini-brallo-di-pregola
- **sito:** http://www.antoniodellabianca.it/
- **Google Maps:** https://maps.google.com/?cid=16279548290119212850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-acini-brallo-di-pregola.it.html

### 3. B&B La Casa nel Bosco
- **id:** `5ff0b389-8ef2-44a0-aecf-23c33e6d20b4`
- **source:** onboarding
- **slug:** `b-b-la-casa-nel-bosco-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** 27050 Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-nel-bosco-brallo-di-pregola
- **sito:** https://bnb.brallo.it/
- **Google Maps:** https://maps.google.com/?cid=9823909609096069941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-nel-bosco-brallo-di-pregola.it.html

### 4. B&B Surus
- **id:** `d223c0f6-d695-4ebd-af8f-834dc78a77fd`
- **source:** onboarding
- **slug:** `b-b-surus-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** SP186, 27050 Brallo di Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-surus-brallo-di-pregola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=294691546807347996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-surus-brallo-di-pregola.it.html

### 5. Sport Hotel Prodongo
- **id:** `68a1c736-4f78-42b4-9cae-89aca166eeae`
- **source:** onboarding
- **slug:** `sport-hotel-prodongo-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** Loc. Piani di Lesima, 1, 27050 Prodongo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sport-hotel-prodongo-brallo-di-pregola
- **sito:** http://www.hotelprodongo.com/
- **Google Maps:** https://maps.google.com/?cid=8540985243432529301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sport-hotel-prodongo-brallo-di-pregola.it.html

### 6. Sunny House
- **id:** `ef1f2c48-b6d0-4072-a368-b8f8767d0009`
- **source:** onboarding
- **slug:** `sunny-house-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** 55, 27050 Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunny-house-brallo-di-pregola
- **sito:** https://airbnb.com/h/pregola-sunny-house
- **Google Maps:** https://maps.google.com/?cid=12388144932850512403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunny-house-brallo-di-pregola.it.html

### 7. Bed and Breakfast Sunrise
- **id:** `7a9e1813-d004-45f7-925e-70c6108c9acd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sunrise-brancaleone`
- **città:** Brancaleone
- **indirizzo:** Via Lungomare, snc, 89036 Brancaleone RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sunrise-brancaleone
- **sito:** https://francescastraveltips.com/bed-amp-breakfast-sunrise-italy
- **Google Maps:** https://maps.google.com/?cid=12845956148928096114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sunrise-brancaleone.it.html

### 8. Pensione Ristorante Bar 2001
- **id:** `f6df5998-3aaa-40e3-b1cc-4b68deecab97`
- **source:** onboarding
- **slug:** `pensione-ristorante-bar-2001-brancaleone`
- **città:** Brancaleone
- **indirizzo:** Via Zelante, 89036 Brancaleone Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-ristorante-bar-2001-brancaleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14042402678563650909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-ristorante-bar-2001-brancaleone.it.html

### 9. Villa Beatrice
- **id:** `53974864-98a1-4171-8664-eb663906f898`
- **source:** onboarding
- **slug:** `villa-beatrice-brancaleone`
- **città:** Brancaleone
- **indirizzo:** Via Zelante, 50, 89036 Brancaleone RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-beatrice-brancaleone
- **sito:** http://bb-villabeatrice.it/
- **Google Maps:** https://maps.google.com/?cid=16241939537718021842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-beatrice-brancaleone.it.html

### 10. Villa Spaia
- **id:** `45baa4cf-bea7-4d3b-b906-be43ca9e9445`
- **source:** onboarding
- **slug:** `villa-spaia-brancaleone`
- **città:** Brancaleone
- **indirizzo:** Via Zelante, 89036 Brancaleone RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-spaia-brancaleone
- **sito:** https://www.booking.com/hotel/it/villa-spaia.it.html
- **Google Maps:** https://maps.google.com/?cid=12658021628278625601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-spaia-brancaleone.it.html

### 11. Villaggio Club Altalia
- **id:** `7da99698-8723-4a6e-8396-e1e1c5ec6ffe`
- **source:** onboarding
- **slug:** `villaggio-club-altalia-brancaleone`
- **città:** Brancaleone
- **indirizzo:** Contrada Altalia, 10-12, 89036 Brancaleone RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-club-altalia-brancaleone
- **sito:** https://villaggioaltalia.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16738710957239204174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-club-altalia-brancaleone.it.html

### 12. L'ulivo Selvatico
- **id:** `dbcae789-2119-4922-b37b-05085cb947f2`
- **source:** onboarding
- **slug:** `l-ulivo-selvatico-brandizzo`
- **città:** Brandizzo
- **indirizzo:** Via Piave, 2, 10032 Brandizzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ulivo-selvatico-brandizzo
- **sito:** https://staying-at.life/l-39-ulivo-selvatico-italy
- **Google Maps:** https://maps.google.com/?cid=6640199666640093953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ulivo-selvatico-brandizzo.it.html

### 13. Maison di Gugli
- **id:** `175dd58f-c884-41bf-bb56-61a3cf921f27`
- **source:** onboarding
- **slug:** `maison-di-gugli-brandizzo`
- **città:** Brandizzo
- **indirizzo:** Via Torino, 82, 10032 Brandizzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-di-gugli-brandizzo
- **sito:** https://francescastraveltips.com/maison-di-gugli-italy
- **Google Maps:** https://maps.google.com/?cid=6657404211482236128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-di-gugli-brandizzo.it.html

### 14. Agriturismo Alle Baite Branzi
- **id:** `6d581bed-9a3a-42d4-9d09-b9889bf07cb3`
- **source:** onboarding
- **slug:** `agriturismo-alle-baite-branzi-bagnatica`
- **città:** Branzi
- **indirizzo:** Via Rivioni, 66, 24010 Branzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alle-baite-branzi-bagnatica
- **sito:** http://www.agriturismoallebaite.com/
- **Google Maps:** https://maps.google.com/?cid=6438572153950633300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alle-baite-branzi-bagnatica.it.html

### 15. Albergo E Ristorante Da Bettina
- **id:** `2aa1aff5-306c-4f88-af5f-6ced697858da`
- **source:** onboarding
- **slug:** `albergo-e-ristorante-da-bettina-branzi`
- **città:** Branzi
- **indirizzo:** Via Zappello, 19, 24010 Branzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-e-ristorante-da-bettina-branzi
- **sito:** https://albergo-e-ristorante-da-bettina.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=431069884854130987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-e-ristorante-da-bettina-branzi.it.html

### 16. Albergo Panoramico valle brembana
- **id:** `fcc07154-a12f-45d9-ba79-e40b8e51b8b9`
- **source:** onboarding
- **slug:** `albergo-panoramico-valle-brembana-branzi`
- **città:** Branzi
- **indirizzo:** Via Foppo, 49, 24010 Moio De' Calvi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-panoramico-valle-brembana-branzi
- **sito:** http://www.albergo-panoramico.com/
- **Google Maps:** https://maps.google.com/?cid=5881891003764011685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-panoramico-valle-brembana-branzi.it.html

### 17. Hotel Corona
- **id:** `9b2eb17d-0e6c-4b96-b6b0-817b81b04b54`
- **source:** onboarding
- **slug:** `hotel-corona-branzi`
- **città:** Branzi
- **indirizzo:** Via S. Rocco, 8, 24010 Branzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-branzi
- **sito:** http://www.hotel-corona.info/
- **Google Maps:** https://maps.google.com/?cid=1883547001457345981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-branzi.it.html

### 18. Hotel Ristorante Pedretti
- **id:** `263cc5f6-3793-414a-8d6c-9e997192f68f`
- **source:** onboarding
- **slug:** `hotel-ristorante-pedretti-branzi`
- **città:** Branzi
- **indirizzo:** Via Umberto I, 23, 24010 Branzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pedretti-branzi
- **sito:** http://www.hotelpedretti.com/
- **Google Maps:** https://maps.google.com/?cid=9730348681642939111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pedretti-branzi.it.html

### 19. Locanda Ristorante Pizzeria I Riviù
- **id:** `17aaee5c-aec6-4f91-8232-964bd289023f`
- **source:** onboarding
- **slug:** `locanda-ristorante-pizzeria-i-riviu-branzi`
- **città:** Branzi
- **indirizzo:** Via Rivioni, 14, 24010 Branzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ristorante-pizzeria-i-riviu-branzi
- **sito:** http://www.facebook.com/riviubranzi/
- **Google Maps:** https://maps.google.com/?cid=7237705365368238000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ristorante-pizzeria-i-riviu-branzi.it.html

### 20. B&B Santa Cristina
- **id:** `89d8e74b-96a2-408c-bdb6-29e6b7e8a871`
- **source:** onboarding
- **slug:** `b-b-santa-cristina-braone`
- **città:** Braone
- **indirizzo:** Via S. Gregorio, 3/A, 25040 Sommaprada di Lozio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-cristina-braone
- **sito:** http://www.santacristinalozio.it/
- **Google Maps:** https://maps.google.com/?cid=11965051534779948063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-cristina-braone.it.html

### 21. Casa Visnenza B&B
- **id:** `8d00a828-f260-443c-9f0f-254be8f60ef5`
- **source:** onboarding
- **slug:** `casa-visnenza-b-b-braone`
- **città:** Braone
- **indirizzo:** Via S. Faustino, 7, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-visnenza-b-b-braone
- **sito:** http://casavisnenza.com/
- **Google Maps:** https://maps.google.com/?cid=6162122114444522386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-visnenza-b-b-braone.it.html

### 22. I sei petali | Agriturismo Azienda agricola
- **id:** `9ac9ed57-2550-41c4-a624-342f2feb9f15`
- **source:** onboarding
- **slug:** `i-sei-petali-agriturismo-azienda-agricola-braone`
- **città:** Braone
- **indirizzo:** Via Strada Di Mezzo, 3, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-sei-petali-agriturismo-azienda-agricola-braone
- **sito:** https://iseipetali.com/
- **Google Maps:** https://maps.google.com/?cid=5300079011333860013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-sei-petali-agriturismo-azienda-agricola-braone.it.html

### 23. Appartamento a BREBBIA
- **id:** `7968d36a-145c-4067-ab0c-94a9ae02f7c6`
- **source:** onboarding
- **slug:** `appartamento-a-brebbia-brebbia`
- **città:** Brebbia
- **indirizzo:** Via IV Novembre, 11, 21020 Brebbia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-a-brebbia-brebbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5116727156807250842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-a-brebbia-brebbia.it.html

### 24. B&B Dei Laghi
- **id:** `67f27f6f-347a-4558-9900-dd276c8bd100`
- **source:** onboarding
- **slug:** `b-b-dei-laghi-brebbia`
- **città:** Brebbia
- **indirizzo:** Via IV Novembre, 12, 21020 Brebbia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-laghi-brebbia
- **sito:** https://beb.it/deilaghi/it/
- **Google Maps:** https://maps.google.com/?cid=333474564451815805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-laghi-brebbia.it.html

### 25. Colori del Lago
- **id:** `51ef8af0-a3d9-4a2b-bc85-b5386f52cd01`
- **source:** onboarding
- **slug:** `colori-del-lago-brebbia`
- **città:** Brebbia
- **indirizzo:** Via Trento, 9, 21020 Brebbia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colori-del-lago-brebbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12421615553952066119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colori-del-lago-brebbia.it.html

### 26. Residence Sport & Benessere
- **id:** `debd4c46-f41c-4139-9812-c3712a5e0eb5`
- **source:** onboarding
- **slug:** `residence-sport-benessere-brebbia`
- **città:** Brebbia
- **indirizzo:** Via G. Garibaldi, 21, 21020 Brebbia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-sport-benessere-brebbia
- **sito:** http://www.sport-benessere.it/
- **Google Maps:** https://maps.google.com/?cid=9075823336894791811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-sport-benessere-brebbia.it.html

### 27. Agriturismo Ca' Del Gelso
- **id:** `5ee2537d-c4f9-4857-ae01-3c0f1f4be03b`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-gelso-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Via Levada, 1, 31030 Breda di Piave TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-gelso-breda-di-piave
- **sito:** http://www.cadelgelso.com/
- **Google Maps:** https://maps.google.com/?cid=8288641567880046006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-gelso-breda-di-piave.it.html

### 28. Agriturismo Terra di Zosagna
- **id:** `e4ecfd4d-8cb7-4200-b5cc-3e473fead70d`
- **source:** onboarding
- **slug:** `agriturismo-terra-di-zosagna-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Via A. dal Vesco, 2, 31030 Breda di Piave TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-di-zosagna-breda-di-piave
- **sito:** https://it-it.facebook.com/AgriturismoTerraDiZosagna/
- **Google Maps:** https://maps.google.com/?cid=15908181407927921961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-di-zosagna-breda-di-piave.it.html

### 29. Holiday La Marca
- **id:** `8c7b4d91-18b5-4d36-9b68-4d8034f71acb`
- **source:** onboarding
- **slug:** `holiday-la-marca-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** V. Roma, 104, 31020 Lancenigo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-la-marca-breda-di-piave
- **sito:** http://www.holidaylamarca.it/
- **Google Maps:** https://maps.google.com/?cid=12953236654702689366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-la-marca-breda-di-piave.it.html

### 30. Hotel Agli Olmi
- **id:** `d3fb2a79-9d81-4723-9c73-e14c61bc4ddd`
- **source:** onboarding
- **slug:** `hotel-agli-olmi-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Via Postumia Ovest, 130, 31048 Olmi TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agli-olmi-breda-di-piave
- **sito:** http://agliolmi.com/
- **Google Maps:** https://maps.google.com/?cid=15647189242654752354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agli-olmi-breda-di-piave.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
