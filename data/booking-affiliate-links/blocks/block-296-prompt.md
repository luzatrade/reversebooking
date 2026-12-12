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

## Batch 296 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast SOLE e LUNA
- **id:** `a9b925b5-7753-4564-afd7-172eadb8defb`
- **source:** onboarding
- **slug:** `bed-breakfast-sole-e-luna-capurso`
- **città:** Capurso
- **indirizzo:** Via Vittorio Veneto, 46, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sole-e-luna-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15458166121635256767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sole-e-luna-capurso.it.html

### 2. casa dei nonni
- **id:** `28976215-0e22-43f0-80dc-42d2449744be`
- **source:** onboarding
- **slug:** `casa-dei-nonni-capurso`
- **città:** Capurso
- **indirizzo:** Via Roma, 19, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-nonni-capurso
- **sito:** https://casadeinonni.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=14633354580848772069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-nonni-capurso.it.html

### 3. Cecenove
- **id:** `db0a0f73-55b1-4572-bc5a-51ad346f18c1`
- **source:** onboarding
- **slug:** `cecenove-capurso`
- **città:** Capurso
- **indirizzo:** Via Caldora, 9, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cecenove-capurso
- **sito:** http://www.cecenove.com/
- **Google Maps:** https://maps.google.com/?cid=6215614277010467121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cecenove-capurso.it.html

### 4. Crystal Luxury Apartment
- **id:** `6087062f-6d42-4327-81a2-21696963b28b`
- **source:** onboarding
- **slug:** `crystal-luxury-apartment-capurso`
- **città:** Capurso
- **indirizzo:** Via S. Onofrio, 45, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crystal-luxury-apartment-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10617210540683603683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crystal-luxury-apartment-capurso.it.html

### 5. Dimora del Balì
- **id:** `067b33f5-e0fe-4525-aac9-d16faa793ebb`
- **source:** onboarding
- **slug:** `dimora-del-bali-capurso`
- **città:** Capurso
- **indirizzo:** Via Teodoro Balì, 1/A, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-bali-capurso
- **sito:** https://dimoradelbali.com/
- **Google Maps:** https://maps.google.com/?cid=16489889919911755787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-bali-capurso.it.html

### 6. Giardino Principi Dafagi Suite luxury/Jacuzzi Capurso 10 minuti da Bari
- **id:** `d03cda8c-fb7e-4e07-b652-2084662080e8`
- **source:** onboarding
- **slug:** `giardino-principi-dafagi-suite-luxury-jacuzzi-ca-capurso`
- **città:** Capurso
- **indirizzo:** Via Enrico de Nicola, 14, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-principi-dafagi-suite-luxury-jacuzzi-ca-capurso
- **sito:** https://g.page/r/CcQT1By0jEmUEBM/review
- **Google Maps:** https://maps.google.com/?cid=10685226296118875076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-principi-dafagi-suite-luxury-jacuzzi-ca-capurso.it.html

### 7. Hotel 90, Capurso Bari
- **id:** `4fafc79b-a18b-4eae-8bcd-7b9d06309a38`
- **source:** onboarding
- **slug:** `hotel-90-capurso-bari-capurso`
- **città:** Capurso
- **indirizzo:** Via Magliano, 62, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-90-capurso-bari-capurso
- **sito:** http://www.hotel90.it/
- **Google Maps:** https://maps.google.com/?cid=2040622703455510613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-90-capurso-bari-capurso.it.html

### 8. Il Borgo Antico
- **id:** `5717acd7-2402-4635-873e-832a32db6957`
- **source:** onboarding
- **slug:** `il-borgo-antico-capurso`
- **città:** Capurso
- **indirizzo:** Via Pizzoli, 27, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-antico-capurso
- **sito:** http://il-borgo-antico-b-b.com.es/
- **Google Maps:** https://maps.google.com/?cid=2345955668815226560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-antico-capurso.it.html

### 9. Il Cantico B&B
- **id:** `c5708e12-1cea-4646-80cf-00604f753aae`
- **source:** onboarding
- **slug:** `il-cantico-b-b-capurso`
- **città:** Capurso
- **indirizzo:** Via Enrico de Nicola, 35, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cantico-b-b-capurso
- **sito:** http://www.ilcanticobeb.it/
- **Google Maps:** https://maps.google.com/?cid=1638813712875668181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cantico-b-b-capurso.it.html

### 10. Le Segrete del Pozzo
- **id:** `1385e6fe-7826-4ff2-ac9b-de5115a6c3d4`
- **source:** onboarding
- **slug:** `le-segrete-del-pozzo-capurso`
- **città:** Capurso
- **indirizzo:** Via Battaglia, 18, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-segrete-del-pozzo-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10487514421066731047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-segrete-del-pozzo-capurso.it.html

### 11. Meteora Bed And Breakfast
- **id:** `0a4f06c5-0248-40c4-896e-aee2f0a5434d`
- **source:** onboarding
- **slug:** `meteora-bed-and-breakfast-capurso`
- **città:** Capurso
- **indirizzo:** Via Epifania Federico, 224, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meteora-bed-and-breakfast-capurso
- **sito:** https://www.facebook.com/bebmeteora
- **Google Maps:** https://maps.google.com/?cid=6909469817328498454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meteora-bed-and-breakfast-capurso.it.html

### 12. Roses Suite & Apartments
- **id:** `3e55e4e7-819f-4ab1-b601-aa3efe7aef8d`
- **source:** onboarding
- **slug:** `roses-suite-apartments-capurso`
- **città:** Capurso
- **indirizzo:** Vico Rosis, 19, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roses-suite-apartments-capurso
- **sito:** http://www.rosessuite.it/
- **Google Maps:** https://maps.google.com/?cid=3598033611190836324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roses-suite-apartments-capurso.it.html

### 13. Suite GS Luxury 27
- **id:** `74bfc18c-7008-439b-8283-6e1c33be3d06`
- **source:** onboarding
- **slug:** `suite-gs-luxury-27-capurso`
- **città:** Capurso
- **indirizzo:** Vico d'Alba, 16, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-gs-luxury-27-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6441593511639672562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-gs-luxury-27-capurso.it.html

### 14. Tenuta Barone
- **id:** `454115e4-6c7e-436f-9c32-7019df4e1d20`
- **source:** onboarding
- **slug:** `tenuta-barone-capurso`
- **città:** Capurso
- **indirizzo:** Via Triggiano, 56, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-barone-capurso
- **sito:** http://www.tenutabaroneresort.it/
- **Google Maps:** https://maps.google.com/?cid=4800700297069179030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-barone-capurso.it.html

### 15. The tower
- **id:** `4e8d11ea-c007-4ca8-a67c-cef8fc23d4f6`
- **source:** onboarding
- **slug:** `the-tower-capurso`
- **città:** Capurso
- **indirizzo:** Via S. Antonio, 9, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-tower-capurso
- **sito:** https://www.booking.com/hotel/it/the-tower-capurso.it.html
- **Google Maps:** https://maps.google.com/?cid=18047256337055830843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-tower-capurso.it.html

### 16. B&B Dolce Caraglio
- **id:** `e0ffc1af-fe35-443f-8ada-4c0d7a67b3a6`
- **source:** onboarding
- **slug:** `b-b-dolce-caraglio-caraglio`
- **città:** Caraglio
- **indirizzo:** Via Roma, 207, 12023 Caraglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolce-caraglio-caraglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8985163111406345545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolce-caraglio-caraglio.it.html

### 17. Bed & Breakfast Paradiso
- **id:** `8aa9ead7-7a19-43c4-bc20-1082245f78ec`
- **source:** onboarding
- **slug:** `bed-breakfast-paradiso-caraglio`
- **città:** Caraglio
- **indirizzo:** Via Tevere, 1, 12023 Caraglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-paradiso-caraglio
- **sito:** http://tavernaparadiso.tel/
- **Google Maps:** https://maps.google.com/?cid=8512594131952577371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-paradiso-caraglio.it.html

### 18. Cascina Rosa
- **id:** `2b51e1cb-9fd9-4c58-90de-74cab76d8b16`
- **source:** onboarding
- **slug:** `cascina-rosa-caraglio`
- **città:** Caraglio
- **indirizzo:** Via Bottonasco, 28, 12023 Caraglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-rosa-caraglio
- **sito:** http://www.cascinarosa.it/
- **Google Maps:** https://maps.google.com/?cid=6961483853321258126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-rosa-caraglio.it.html

### 19. Hotel Quadrifoglio
- **id:** `4ca46b86-8328-4bab-a706-0526530cee17`
- **source:** onboarding
- **slug:** `hotel-quadrifoglio-caraglio`
- **città:** Caraglio
- **indirizzo:** Via C L N, 20, 12023 Caraglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-quadrifoglio-caraglio
- **sito:** http://www.hotel-quadrifoglio.com/
- **Google Maps:** https://maps.google.com/?cid=12083158360475108262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-quadrifoglio-caraglio.it.html

### 20. B&B Rozafa
- **id:** `2000579e-eec0-4dcf-bfd7-33a4c781b1b2`
- **source:** onboarding
- **slug:** `b-b-rozafa-caramagna-piemonte`
- **città:** Caramagna Piemonte
- **indirizzo:** strada della grassa, 2, 12030 Caramagna Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rozafa-caramagna-piemonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5103277857887133208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rozafa-caramagna-piemonte.it.html

### 21. Fattoria Sociale Paideia - Caramagna Piemonte
- **id:** `a81b4626-2c3d-4b2d-b501-e9aec44a82c4`
- **source:** onboarding
- **slug:** `fattoria-sociale-paideia-caramagna-piemonte-caramagna-piemonte`
- **città:** Caramagna Piemonte
- **indirizzo:** Strada Vicinale Oia, 20, 12030 Caramagna Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-sociale-paideia-caramagna-piemonte-caramagna-piemonte
- **sito:** http://www.fattoriasocialepaideia.it/
- **Google Maps:** https://maps.google.com/?cid=3125041838208354105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-sociale-paideia-caramagna-piemonte-caramagna-piemonte.it.html

### 22. Hotel Terre dei Salici
- **id:** `923779e3-c207-4db3-a8ad-b033306394bd`
- **source:** onboarding
- **slug:** `hotel-terre-dei-salici-caramagna-piemonte`
- **città:** Caramagna Piemonte
- **indirizzo:** S.da Reale, 47, 12030 Caramagna Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terre-dei-salici-caramagna-piemonte
- **sito:** https://hotelterredeisalici.com/
- **Google Maps:** https://maps.google.com/?cid=16663524051465172115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terre-dei-salici-caramagna-piemonte.it.html

### 23. Agriturismo La Pagliarella
- **id:** `0e1eed1e-5ab0-4564-ad0e-69b5400a5446`
- **source:** onboarding
- **slug:** `agriturismo-la-pagliarella-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via Sant'Elia, 3, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-pagliarella-caramanico-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14240962128860481567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-pagliarella-caramanico-terme.it.html

### 24. Agriturismo Pietrantica
- **id:** `93f52967-5004-4b50-8c6b-4d3f1c6c60b8`
- **source:** onboarding
- **slug:** `agriturismo-pietrantica-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** 65023 Decontra PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pietrantica-caramanico-terme
- **sito:** http://www.decontra.it/
- **Google Maps:** https://maps.google.com/?cid=8828287337929680164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pietrantica-caramanico-terme.it.html

### 25. Albergo Di Fiore
- **id:** `42371685-571b-4b5e-aa02-6e2bb22d3974`
- **source:** onboarding
- **slug:** `albergo-di-fiore-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Viale Roma, 15, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-di-fiore-caramanico-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9137896940138722392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-di-fiore-caramanico-terme.it.html

### 26. Albergo Di Piero Di Antonio Di Piero & C. Sas
- **id:** `a542602e-9487-4c39-bb20-16ba27ea659a`
- **source:** onboarding
- **slug:** `albergo-di-piero-di-antonio-di-piero-c-sas-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Viale Roma, 64, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-di-piero-di-antonio-di-piero-c-sas-caramanico-terme
- **sito:** http://www.albergodipiero.it/
- **Google Maps:** https://maps.google.com/?cid=15991871457177795009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-di-piero-di-antonio-di-piero-c-sas-caramanico-terme.it.html

### 27. Antico Borgo Bed & Breakfast
- **id:** `7798a634-b055-4b9b-8147-60d0c465e6a6`
- **source:** onboarding
- **slug:** `antico-borgo-bed-breakfast-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via S. Maurizio, 7, 65022 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-bed-breakfast-caramanico-terme
- **sito:** http://www.anticoborgobb.it/
- **Google Maps:** https://maps.google.com/?cid=9218409891001071875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-bed-breakfast-caramanico-terme.it.html

### 28. B&B Famiglia nel vento
- **id:** `2b653db5-68e0-4bcd-a750-e413bcf24c0f`
- **source:** onboarding
- **slug:** `b-b-famiglia-nel-vento-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Contrada San Nicolao 23, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-famiglia-nel-vento-caramanico-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9139913037822008399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-famiglia-nel-vento-caramanico-terme.it.html

### 29. Hotel Arimannia
- **id:** `5812f0b0-db45-4fe3-8036-39ec2e4530c2`
- **source:** onboarding
- **slug:** `hotel-arimannia-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via Cappuccini, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arimannia-caramanico-terme
- **sito:** http://www.hotelarimannia.it/
- **Google Maps:** https://maps.google.com/?cid=966234459087430363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arimannia-caramanico-terme.it.html

### 30. Hotel Cercone
- **id:** `6b476688-db67-4281-8a2d-c5c4ce6d2e34`
- **source:** onboarding
- **slug:** `hotel-cercone-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via Torre Alta, 19, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cercone-caramanico-terme
- **sito:** http://www.hotelcercone.it/
- **Google Maps:** https://maps.google.com/?cid=8482280326404097320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cercone-caramanico-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
