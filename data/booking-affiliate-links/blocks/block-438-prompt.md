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

## Batch 438 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ogliastra
- **id:** `cb18faa7-8500-48c9-a171-b38f53bf10d6`
- **source:** onboarding
- **slug:** `hotel-ogliastra-lotzorai`
- **città:** Lotzorai
- **indirizzo:** Via Dante Alighieri, 47, 08040 Lotzorai OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ogliastra-lotzorai
- **sito:** https://www.hotelogliastra.com/
- **Google Maps:** https://maps.google.com/?cid=12149698688920847545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ogliastra-lotzorai.it.html

### 2. Hotel Belvedere
- **id:** `b8638d6f-981a-42f0-ac65-dee5fc812388`
- **source:** onboarding
- **slug:** `hotel-belvedere-lovere`
- **città:** Lovere
- **indirizzo:** Via G. Marconi, 69, 24065 Lovere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-lovere
- **sito:** http://www.hotel-belvedere-lovere.it/
- **Google Maps:** https://maps.google.com/?cid=14155770857332819360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-lovere.it.html

### 3. Hotel Lovere Resort & Spa
- **id:** `1728c499-f667-404b-bc8c-d62c7c65638d`
- **source:** onboarding
- **slug:** `hotel-lovere-resort-spa-lovere`
- **città:** Lovere
- **indirizzo:** Via G. Marconi, 97, 24065 Lovere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lovere-resort-spa-lovere
- **sito:** http://www.hotellovere.it/
- **Google Maps:** https://maps.google.com/?cid=5404681215357586491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lovere-resort-spa-lovere.it.html

### 4. Le Torri Lovere
- **id:** `3b21a926-0635-44ca-8c62-742d6cfead16`
- **source:** onboarding
- **slug:** `le-torri-lovere-lovere`
- **città:** Lovere
- **indirizzo:** Via Mazzini, 8, 24065 Lovere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-torri-lovere-lovere
- **sito:** https://www.letorrilovere.it/
- **Google Maps:** https://maps.google.com/?cid=8361470295345107500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-torri-lovere-lovere.it.html

### 5. Ostello del Porto
- **id:** `278ac5c3-7f39-41b5-bbf7-7b55b6af8397`
- **source:** onboarding
- **slug:** `ostello-del-porto-artogne`
- **città:** Lovere
- **indirizzo:** Via G. Paglia, 70, 24065 Lovere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-del-porto-artogne
- **sito:** http://www.lakeiseohostel.com/
- **Google Maps:** https://maps.google.com/?cid=3965933319811961373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-del-porto-artogne.it.html

### 6. Agriturismo San Matteo - Lozzo Atestino
- **id:** `6f0c4bbe-50a2-4239-96eb-99270609c0c2`
- **source:** onboarding
- **slug:** `agriturismo-san-matteo-lozzo-atestino-agugliaro`
- **città:** Lozzo Atestino
- **indirizzo:** Via Roneghetto, 38, 35034 Lozzo Atestino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-matteo-lozzo-atestino-agugliaro
- **sito:** https://www.bbsanmatteo.com/
- **Google Maps:** https://maps.google.com/?cid=2031253018726619620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-matteo-lozzo-atestino-agugliaro.it.html

### 7. Domus Amica
- **id:** `3e909fc7-ffcd-4f87-a849-fe006354b478`
- **source:** onboarding
- **slug:** `domus-amica-lu-e-cuccaro-monferrato`
- **città:** Lu e Cuccaro Monferrato
- **indirizzo:** Via Marconi, 101, 15037 Lu e Cuccaro Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-amica-lu-e-cuccaro-monferrato
- **sito:** http://www.domusamica.it/
- **Google Maps:** https://maps.google.com/?cid=5893960969994121168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-amica-lu-e-cuccaro-monferrato.it.html

### 8. Il Cortile di Greta
- **id:** `dd8bf999-59da-4b5e-8449-39579ccdfce3`
- **source:** onboarding
- **slug:** `il-cortile-di-greta-breme`
- **città:** Lu e Cuccaro Monferrato
- **indirizzo:** Frazione Trisogli 5 Cuccaro Monferrato AL IT, e, 15037 Lu e Cuccaro Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-di-greta-breme
- **sito:** https://www.hotelsitalic.com/il-cortile-di-greta/
- **Google Maps:** https://maps.google.com/?cid=17267911788488535604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-di-greta-breme.it.html

### 9. Relais Palazzo Paleologi - Secolo XIV
- **id:** `c654817a-b458-4bd6-be92-d5a382dcdd0a`
- **source:** onboarding
- **slug:** `relais-palazzo-paleologi-secolo-xiv-lu-e-cuccaro-monferrato`
- **città:** Lu e Cuccaro Monferrato
- **indirizzo:** Via Cardinale Bobba, 4, Via Antico Monastero, 8, 15037 Lu e Cuccaro Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-palazzo-paleologi-secolo-xiv-lu-e-cuccaro-monferrato
- **sito:** http://www.palazzopaleologi.com/
- **Google Maps:** https://maps.google.com/?cid=12835825509594990507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-palazzo-paleologi-secolo-xiv-lu-e-cuccaro-monferrato.it.html

### 10. ...."dopo il settimo cielo"
- **id:** `18ec6f51-03fb-4b8a-bc74-6a4f4e84aacf`
- **source:** onboarding
- **slug:** `dopo-il-settimo-cielo-lubriano`
- **città:** Lubriano
- **indirizzo:** Località Santa Caterina, 40, 01020 Lubriano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dopo-il-settimo-cielo-lubriano
- **sito:** http://www.dopoilsettimocielo.com/
- **Google Maps:** https://maps.google.com/?cid=4184629843484124883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dopo-il-settimo-cielo-lubriano.it.html

### 11. Agriturismo Buriano by Bellaluce
- **id:** `683d973f-e53d-4406-9871-8b9d8513a06b`
- **source:** onboarding
- **slug:** `agriturismo-buriano-by-bellaluce-baschi`
- **città:** Lubriano
- **indirizzo:** Localita' Camporena, 01020 Lubriano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-buriano-by-bellaluce-baschi
- **sito:** http://www.buriano.it/
- **Google Maps:** https://maps.google.com/?cid=5791770963515654463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-buriano-by-bellaluce-baschi.it.html

### 12. Alloggio turistico MiraCivita
- **id:** `212c2a05-7944-4df2-a0de-919520e80ae4`
- **source:** onboarding
- **slug:** `alloggio-turistico-miracivita-baschi`
- **città:** Lubriano
- **indirizzo:** Via G. Marconi, 17, 01020 Lubriano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-turistico-miracivita-baschi
- **sito:** http://www.miracivita.com/
- **Google Maps:** https://maps.google.com/?cid=3083884913054186376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-turistico-miracivita-baschi.it.html

### 13. Affittacamere L'Arancio
- **id:** `b7ee21e1-5d64-4d3b-9a52-f8b416be1cad`
- **source:** onboarding
- **slug:** `affittacamere-l-arancio-lucca`
- **città:** Lucca
- **indirizzo:** Via Romana, 57/59, 55110 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-arancio-lucca
- **sito:** http://www.arancio2.it/
- **Google Maps:** https://maps.google.com/?cid=14086014874343429933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-arancio-lucca.it.html

### 14. Agriturismo La Grotta Della Faina
- **id:** `859bb548-a93e-4072-adf7-83a30c6bd7bd`
- **source:** onboarding
- **slug:** `agriturismo-la-grotta-della-faina-lucca`
- **città:** Lucca
- **indirizzo:** Villa Collemandina, Località Bosco, 55030 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-grotta-della-faina-lucca
- **sito:** http://lagrottadellafaina.it/
- **Google Maps:** https://maps.google.com/?cid=2582298925967584530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-grotta-della-faina-lucca.it.html

### 15. Al Tuscany Bed & Breakfast
- **id:** `075e989d-60bd-4417-90f0-da03861330c2`
- **source:** onboarding
- **slug:** `al-tuscany-bed-breakfast-lucca`
- **città:** Lucca
- **indirizzo:** Via Cenami, 17, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-tuscany-bed-breakfast-lucca
- **sito:** https://al-tuscany.amenitiz.io/it/booking/room
- **Google Maps:** https://maps.google.com/?cid=5228240986701484756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-tuscany-bed-breakfast-lucca.it.html

### 16. Albergo alla Corte degli Angeli
- **id:** `e7a5f2d6-6fa0-4cba-9af0-9816c36ed631`
- **source:** onboarding
- **slug:** `albergo-alla-corte-degli-angeli-lucca`
- **città:** Lucca
- **indirizzo:** V. Degli Angeli, 23, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-corte-degli-angeli-lucca
- **sito:** http://www.allacortedegliangeli.com/
- **Google Maps:** https://maps.google.com/?cid=10189554411132491781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-corte-degli-angeli-lucca.it.html

### 17. Albergo Moderno Lucca
- **id:** `97f9141b-aec7-495c-8f63-75f537f34660`
- **source:** onboarding
- **slug:** `albergo-moderno-lucca-lucca`
- **città:** Lucca
- **indirizzo:** in, Via Vincenzo Civitali, 38, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-moderno-lucca-lucca
- **sito:** https://www.albergomoderno.top/
- **Google Maps:** https://maps.google.com/?cid=9296539369596739881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-moderno-lucca-lucca.it.html

### 18. At Home Bed and Breakfast
- **id:** `edf6674f-043f-4d10-8447-960d6eec22ff`
- **source:** onboarding
- **slug:** `at-home-bed-and-breakfast-lucca`
- **città:** Lucca
- **indirizzo:** Via dell'Anfiteatro, 32, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/at-home-bed-and-breakfast-lucca
- **sito:** http://www.athomelucca.com/
- **Google Maps:** https://maps.google.com/?cid=15092606849472916814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/at-home-bed-and-breakfast-lucca.it.html

### 19. B&B Alma
- **id:** `c2461ece-8e1b-44df-abd9-10b078908423`
- **source:** onboarding
- **slug:** `b-b-alma-alm`
- **città:** Lucca
- **indirizzo:** Viale G. Puccini, 1619, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alma-alm
- **sito:** https://almabedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=15799318327549889338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alma-alm.it.html

### 20. B&B Antica Corte dei Principi
- **id:** `ce93a233-2ec9-4fd8-807b-346a6d9193ba`
- **source:** onboarding
- **slug:** `b-b-antica-corte-dei-principi-lucca`
- **città:** Lucca
- **indirizzo:** Via Olivo, 2, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-corte-dei-principi-lucca
- **sito:** https://anticacortedeiprincipi.it/
- **Google Maps:** https://maps.google.com/?cid=5367974357972968279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-corte-dei-principi-lucca.it.html

### 21. B&B Evelina
- **id:** `abfd0aa5-27c6-434c-8a3c-a853fcea66c6`
- **source:** onboarding
- **slug:** `b-b-evelina-lucca`
- **città:** Lucca
- **indirizzo:** Via Streghi, 12, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-evelina-lucca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13059058013403666262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-evelina-lucca.it.html

### 22. B&B Franco's Villa - Bed and Breakfast Lucca - Culliness
- **id:** `31c89f03-9bac-4bd5-8589-1b98fc00c973`
- **source:** onboarding
- **slug:** `b-b-franco-s-villa-bed-and-breakfast-lucca-culli-lucca`
- **città:** Lucca
- **indirizzo:** Via del Santo, 236, 55023 Diecimo LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-franco-s-villa-bed-and-breakfast-lucca-culli-lucca
- **sito:** https://www.francosvilla.it/
- **Google Maps:** https://maps.google.com/?cid=6963598519443081053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-franco-s-villa-bed-and-breakfast-lucca-culli-lucca.it.html

### 23. B&B Villa Anna
- **id:** `358a59fc-3c4b-4c10-9b55-5f9efccba0f5`
- **source:** onboarding
- **slug:** `b-b-villa-anna-lucca`
- **città:** Lucca
- **indirizzo:** Viale Luigi Cadorna, 41, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-anna-lucca
- **sito:** https://www.villannalucca.it/
- **Google Maps:** https://maps.google.com/?cid=12380903069901727778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-anna-lucca.it.html

### 24. Bed & Breakfast La Boheme
- **id:** `0fd120f6-83a6-48a4-ba93-0c671acca8d7`
- **source:** onboarding
- **slug:** `bed-breakfast-la-boheme-lucca`
- **città:** Lucca
- **indirizzo:** Via del Moro, 2, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-boheme-lucca
- **sito:** http://www.boheme.it/
- **Google Maps:** https://maps.google.com/?cid=16156910791775482297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-boheme-lucca.it.html

### 25. Bed & Breakfast La gemma di Elena
- **id:** `370ae877-27d0-447e-9379-86ad95c544b3`
- **source:** onboarding
- **slug:** `bed-breakfast-la-gemma-di-elena-lucca`
- **città:** Lucca
- **indirizzo:** Via della Zecca, 33, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-gemma-di-elena-lucca
- **sito:** http://www.lagemmadielena.it/
- **Google Maps:** https://maps.google.com/?cid=2951572902372883922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-gemma-di-elena-lucca.it.html

### 26. Bed and Breakfast Lucca Fora
- **id:** `545bb3fa-5085-49e8-8ea2-8a187d9357cb`
- **source:** onboarding
- **slug:** `bed-and-breakfast-lucca-fora-lucca`
- **città:** Lucca
- **indirizzo:** Via Pesciatina, 143, 55012 Lunata LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-lucca-fora-lucca
- **sito:** https://www.bedandbreakfastlucca.net/
- **Google Maps:** https://maps.google.com/?cid=9240891027939070295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-lucca-fora-lucca.it.html

### 27. Bed and Breakfast Stella Lucca
- **id:** `26c22493-9335-4608-8983-f92712431072`
- **source:** onboarding
- **slug:** `bed-and-breakfast-stella-lucca-lucca`
- **città:** Lucca
- **indirizzo:** Traversa II via Pisana, 74, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-stella-lucca-lucca
- **sito:** https://www.bedandbreakfaststellalucca.it/
- **Google Maps:** https://maps.google.com/?cid=17665271070626233831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-stella-lucca-lucca.it.html

### 28. Best Western Grand Hotel Guinigi
- **id:** `564ff588-224a-416e-82de-145ef84287b0`
- **source:** onboarding
- **slug:** `best-western-grand-hotel-guinigi-lucca`
- **città:** Lucca
- **indirizzo:** Via Romana, 1247, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-grand-hotel-guinigi-lucca
- **sito:** http://www.grandhotelguinigi.it/
- **Google Maps:** https://maps.google.com/?cid=2652667395388313987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-grand-hotel-guinigi-lucca.it.html

### 29. Corte dei Folletti
- **id:** `a8ecd176-a92a-48b1-b55f-b7757aeed8f0`
- **source:** onboarding
- **slug:** `corte-dei-folletti-lucca`
- **città:** Lucca
- **indirizzo:** Viale Castruccio Castracani, 1192, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-folletti-lucca
- **sito:** https://cortedeifolletti.it/it/
- **Google Maps:** https://maps.google.com/?cid=6042424276238878626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-folletti-lucca.it.html

### 30. Da Francesco
- **id:** `9d19b727-572c-4876-a50c-e74c18800094`
- **source:** onboarding
- **slug:** `da-francesco-lucca`
- **città:** Lucca
- **indirizzo:** Corte Paoli, 10, (traversa Via XX Settembre) (GPS: 43.841429, 10, 503381, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-francesco-lucca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6423335748948891954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-francesco-lucca.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
