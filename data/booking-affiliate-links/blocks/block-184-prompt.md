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

## Batch 184 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residenza Due Torri
- **id:** `8f054a49-3024-4ad1-b5ea-c8a9db2cd41a`
- **source:** onboarding
- **slug:** `residenza-due-torri-bologna`
- **città:** Bologna
- **indirizzo:** Via degli Usberti, 6, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-due-torri-bologna
- **sito:** http://www.albergocentralebologna.it/
- **Google Maps:** https://maps.google.com/?cid=14209690589876077077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-due-torri-bologna.it.html

### 2. Santo Stefano Apartments - BolognaRooms
- **id:** `556f9912-6a29-49f4-8b59-919082f20454`
- **source:** onboarding
- **slug:** `santo-stefano-apartments-bolognarooms-bologna`
- **città:** Bologna
- **indirizzo:** Via Santo Stefano, 88, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santo-stefano-apartments-bolognarooms-bologna
- **sito:** https://www.bolognarooms.com/
- **Google Maps:** https://maps.google.com/?cid=7385231116356129842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santo-stefano-apartments-bolognarooms-bologna.it.html

### 3. Savhotel Aemilia Bologna
- **id:** `0d8f8081-eaa5-4500-ad99-d62b9df88e58`
- **source:** onboarding
- **slug:** `savhotel-aemilia-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Zaccherini Alvisi, 16, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savhotel-aemilia-bologna-bologna
- **sito:** https://www.savhotel.com/aemilia
- **Google Maps:** https://maps.google.com/?cid=15228888894096157895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savhotel-aemilia-bologna-bologna.it.html

### 4. SavHotel Fiera Bologna
- **id:** `0c176e98-ec7c-42ca-ba0f-be6a4e0cbbb3`
- **source:** onboarding
- **slug:** `savhotel-fiera-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Ferruccio Parri, 9, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savhotel-fiera-bologna-bologna
- **sito:** https://www.savhotel.com/fiera
- **Google Maps:** https://maps.google.com/?cid=1701164444762310885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savhotel-fiera-bologna-bologna.it.html

### 5. STANZE DI FRONTE OSPEDALE MAGGIORE IN MAGGIORE ROOMS
- **id:** `09eeceba-0260-494c-85e7-5dfc575e4bb8`
- **source:** onboarding
- **slug:** `stanze-di-fronte-ospedale-maggiore-in-maggiore-r-bologna`
- **città:** Bologna
- **indirizzo:** Via Francesco Baracca, 19, 40133 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanze-di-fronte-ospedale-maggiore-in-maggiore-r-bologna
- **sito:** https://www.bnbhotelospedalemaggiore.it/
- **Google Maps:** https://maps.google.com/?cid=8098357430920728954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanze-di-fronte-ospedale-maggiore-in-maggiore-r-bologna.it.html

### 6. Starhotels Excelsior
- **id:** `a6c89934-7cc9-4e7d-aa01-86b1f6345f99`
- **source:** onboarding
- **slug:** `starhotels-excelsior-bologna`
- **città:** Bologna
- **indirizzo:** V.le Pietro Pietramellara, 51, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/starhotels-excelsior-bologna
- **sito:** http://www.starhotels.com/en/our-hotels/excelsior-bologna/?utm_source=google&utm_medium=local&utm_campaign=glocal
- **Google Maps:** https://maps.google.com/?cid=3462475741107403077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/starhotels-excelsior-bologna.it.html

### 7. Steam House Room & Breakfast
- **id:** `f67bb801-5edf-4dc4-879c-1af9b70f7139`
- **source:** onboarding
- **slug:** `steam-house-room-breakfast-bologna`
- **città:** Bologna
- **indirizzo:** Via Mascarella, 26, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/steam-house-room-breakfast-bologna
- **sito:** http://www.steamhouse.it/
- **Google Maps:** https://maps.google.com/?cid=15696606431672085214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/steam-house-room-breakfast-bologna.it.html

### 8. Suite Hotel Elite
- **id:** `923a70a5-4e0f-4e38-902a-f69c4b6db3dc`
- **source:** onboarding
- **slug:** `suite-hotel-elite-bologna`
- **città:** Bologna
- **indirizzo:** Via Aurelio Saffi, 40, 40131 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-hotel-elite-bologna
- **sito:** https://www.suitehotelelite.it/
- **Google Maps:** https://maps.google.com/?cid=294286194969772196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-hotel-elite-bologna.it.html

### 9. The Boutique Houses
- **id:** `9199fad0-f481-4b5c-9e54-df6499c96537`
- **source:** onboarding
- **slug:** `the-boutique-houses-bologna`
- **città:** Bologna
- **indirizzo:** Via Castiglione, 27, 40124 Bologna (BO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-boutique-houses-bologna
- **sito:** https://www.theboutiquehouses.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=The%20Boutique%20Houses%2044.489712%2011.34589
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-boutique-houses-bologna.it.html

### 10. Triumvirato Rooms
- **id:** `d3309866-6006-42c4-a4a8-77596f9b949d`
- **source:** onboarding
- **slug:** `triumvirato-rooms-bologna`
- **città:** Bologna
- **indirizzo:** Via del Triumvirato, 123/3, 40132 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/triumvirato-rooms-bologna
- **sito:** https://www.triumviratorooms.it/
- **Google Maps:** https://maps.google.com/?cid=16830502754284004958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/triumvirato-rooms-bologna.it.html

### 11. Via Zamboni 16 Bologna
- **id:** `e56a9f44-7ee0-4c20-93b2-b21b6d5fa5f9`
- **source:** onboarding
- **slug:** `via-zamboni-16-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Zamboni, 16, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-zamboni-16-bologna-bologna
- **sito:** https://www.hotelsandonato.it/it/contatti.aspx
- **Google Maps:** https://maps.google.com/?cid=16083891098913094078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-zamboni-16-bologna-bologna.it.html

### 12. Villa Aretusi
- **id:** `17d4af09-39e8-49c4-a3c6-893ed1dc2be5`
- **source:** onboarding
- **slug:** `villa-aretusi-bologna`
- **città:** Bologna
- **indirizzo:** Via Aretusi, 5, 40132 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aretusi-bologna
- **sito:** http://www.villa-aretusi.it/
- **Google Maps:** https://maps.google.com/?cid=10919199664385899348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aretusi-bologna.it.html

### 13. Zambo Residence
- **id:** `c479043d-29e3-4380-8097-ed363d72f195`
- **source:** onboarding
- **slug:** `zambo-residence-bologna`
- **città:** Bologna
- **indirizzo:** Via Zamboni, 26, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zambo-residence-bologna
- **sito:** http://www.zamboresidence.it/
- **Google Maps:** https://maps.google.com/?cid=11183222708005205523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zambo-residence-bologna.it.html

### 14. Zanhotel Europa
- **id:** `144a3209-1198-4b55-a17c-67e857c61360`
- **source:** onboarding
- **slug:** `zanhotel-europa-bologna`
- **città:** Bologna
- **indirizzo:** Via Cesare Boldrini, 11, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zanhotel-europa-bologna
- **sito:** http://www.zanhotel.it/hotel-europa-bologna
- **Google Maps:** https://maps.google.com/?cid=126862621997363918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zanhotel-europa-bologna.it.html

### 15. Zanhotel Regina
- **id:** `e9f6f13f-86fc-4301-9b10-cc6a40520719`
- **source:** onboarding
- **slug:** `zanhotel-regina-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza, 51, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zanhotel-regina-bologna
- **sito:** http://www.zanhotel.it/hotel-regina-bologna
- **Google Maps:** https://maps.google.com/?cid=3169674497356329031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zanhotel-regina-bologna.it.html

### 16. Zanhotel Tre Vecchi
- **id:** `038385c5-ff18-49c2-935b-bec539d64a74`
- **source:** onboarding
- **slug:** `zanhotel-tre-vecchi-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza, 47, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zanhotel-tre-vecchi-bologna
- **sito:** http://www.zanhotel.it/hotel-tre-vecchi-bologna
- **Google Maps:** https://maps.google.com/?cid=13169657541881047735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zanhotel-tre-vecchi-bologna.it.html

### 17. agriturismo "Borgo Madonna degli Angeli" (Farm holidays) - Residence & Village // NO RISTORAZIONE (e NO ingressi giornalieri)
- **id:** `40ff9a70-f265-40ce-bc3b-8de78620a009`
- **source:** onboarding
- **slug:** `agriturismo-borgo-madonna-degli-angeli-farm-holi-bolognano`
- **città:** Bolognano
- **indirizzo:** Strada Provinciale Madonna degli Angeli, 13, 65028 Torre De' Passeri PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-madonna-degli-angeli-farm-holi-bolognano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17945084468391108314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-madonna-degli-angeli-farm-holi-bolognano.it.html

### 18. B&B Da Nonna Concetta
- **id:** `b2dc92ec-dd05-459f-aaf4-7f7583a7e0fc`
- **source:** onboarding
- **slug:** `b-b-da-nonna-concetta-bolognano`
- **città:** Bolognano
- **indirizzo:** Contrada Olivuccia 2, 65020 San Valentino in Abruzzo Citeriore PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-concetta-bolognano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=515790426541179256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-concetta-bolognano.it.html

### 19. B&B la cascata
- **id:** `c5ca5560-f2c0-45ca-8e12-e153d6875114`
- **source:** onboarding
- **slug:** `b-b-la-cascata-bolognano`
- **città:** Bolognano
- **indirizzo:** Viale dei Colli, 65, 65020 Bolognano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cascata-bolognano
- **sito:** https://bb-la-cascata.italytravelblog.top/
- **Google Maps:** https://maps.google.com/?cid=14486381628600417185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cascata-bolognano.it.html

### 20. B&B La Cisterna di Bolognano
- **id:** `5024c6d6-41e0-4b89-ae5d-73beee636aad`
- **source:** onboarding
- **slug:** `b-b-la-cisterna-di-bolognano-bolognano`
- **città:** Bolognano
- **indirizzo:** Via Neviera, 25/27, 65010 Bolognano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cisterna-di-bolognano-bolognano
- **sito:** http://bnblacisternadibolognano.com.es/
- **Google Maps:** https://maps.google.com/?cid=7039054435120047814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cisterna-di-bolognano-bolognano.it.html

### 21. B&B La Maison de Martine
- **id:** `efb34277-ab25-4d0f-bc1b-acc68e72306c`
- **source:** onboarding
- **slug:** `b-b-la-maison-de-martine-bolognano`
- **città:** Bolognano
- **indirizzo:** Via di Sopra, 18, 65020 Bolognano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-maison-de-martine-bolognano
- **sito:** https://www.lamaisondemartine.it/
- **Google Maps:** https://maps.google.com/?cid=1077415852477854526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-maison-de-martine-bolognano.it.html

### 22. B&B Villa Carolina
- **id:** `d31ff2ae-dfd5-4d86-8f45-e2f84a465dd3`
- **source:** onboarding
- **slug:** `b-b-villa-carolina-bolognano`
- **città:** Bolognano
- **indirizzo:** Viale della Repubblica, 84, 65029 San Valentino In Abruzzo Citeriore PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-carolina-bolognano
- **sito:** https://amalfit.cyou/carolina-inn-3qdgqi
- **Google Maps:** https://maps.google.com/?cid=3092486863525823834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-carolina-bolognano.it.html

### 23. La Casetta B&B
- **id:** `7c5c813d-2380-45d8-905f-b1a899aa9957`
- **source:** onboarding
- **slug:** `la-casetta-b-b-bolognano`
- **città:** Bolognano
- **indirizzo:** Via Umberto I, 18, 65020 Bolognano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-b-b-bolognano
- **sito:** https://hostingstay.eu/la-casetta-bnb-bolognano
- **Google Maps:** https://maps.google.com/?cid=2989514390988895511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-b-b-bolognano.it.html

### 24. Agriturismo Antica Masseria Di Salvo
- **id:** `d05e9db5-aed5-4881-8d06-0501f3e512f8`
- **source:** onboarding
- **slug:** `agriturismo-antica-masseria-di-salvo-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Contrada Tumminia, 90030 Bolognetta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-masseria-di-salvo-bolognetta
- **sito:** http://www.anticamasseriadisalvo.it/
- **Google Maps:** https://maps.google.com/?cid=9017801971195087142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-masseria-di-salvo-bolognetta.it.html

### 25. Ai Monachelli
- **id:** `dd45d65e-4d31-4ae3-a668-ca78274f9df3`
- **source:** onboarding
- **slug:** `ai-monachelli-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Via Monachelli, 8, 90030 Bolognetta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-monachelli-bolognetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3336353781231966051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-monachelli-bolognetta.it.html

### 26. B&B Puvogel
- **id:** `8da2e188-9845-4385-8048-cad44bf6dcb9`
- **source:** onboarding
- **slug:** `b-b-puvogel-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Via Pietro Sanfilippo, Via F. Crispi, snc, 90017 Porticello PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-puvogel-bolognetta
- **sito:** http://www.puvogel-sizilien.com/
- **Google Maps:** https://maps.google.com/?cid=3409775249576125185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-puvogel-bolognetta.it.html

### 27. Dormo Da Lia Srl
- **id:** `401c6e62-adf4-44dc-840f-b46c9b7ee844`
- **source:** onboarding
- **slug:** `dormo-da-lia-srl-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Via Case Nuove, 34, 90019 San Nicola l'Arena PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dormo-da-lia-srl-bolognetta
- **sito:** https://www.dormodalia.com/
- **Google Maps:** https://maps.google.com/?cid=13407564173998746503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dormo-da-lia-srl-bolognetta.it.html

### 28. Holiday StoppHouse
- **id:** `44b6a51a-549a-43f6-81aa-2c291ac0feae`
- **source:** onboarding
- **slug:** `holiday-stopphouse-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Via L.25, 15, 90036 Portella di Mare PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-stopphouse-bolognetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8679687509853638491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-stopphouse-bolognetta.it.html

### 29. Home from Home
- **id:** `b41ce175-e6d1-41d4-84ae-3d9ba5139f87`
- **source:** onboarding
- **slug:** `home-from-home-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Strada Provinciale, Contrada Scozzari, 134, 90030 Bolognetta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-from-home-bolognetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1086667097703673604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-from-home-bolognetta.it.html

### 30. Oleaster, B&B - Bolognetta
- **id:** `93f8e129-03ab-4efc-924b-fee2119c99da`
- **source:** onboarding
- **slug:** `oleaster-b-b-bolognetta-bolognetta`
- **città:** Bolognetta
- **indirizzo:** Via Roma, 145, 90030 Bolognetta PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oleaster-b-b-bolognetta-bolognetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10322156116699192406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oleaster-b-b-bolognetta-bolognetta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
