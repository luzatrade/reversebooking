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

## Batch 607 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel del Lago 1934 & SPA Piediluco- il Bosco nel Bosco
- **id:** `a489397e-fd5c-42b7-a00e-cb29e54624cd`
- **source:** onboarding
- **slug:** `hotel-del-lago-1934-spa-piediluco-il-bosco-nel-b-terni`
- **città:** Terni
- **indirizzo:** Strada del Porto, 71, 05100 Terni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-lago-1934-spa-piediluco-il-bosco-nel-b-terni
- **sito:** https://www.hoteldellago.com/
- **Google Maps:** https://maps.google.com/?cid=3796971508097315157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-lago-1934-spa-piediluco-il-bosco-nel-b-terni.it.html

### 2. Hotel Michelangelo Palace & SPA
- **id:** `2ddd98cf-5125-4148-9728-3926cb1817de`
- **source:** onboarding
- **slug:** `hotel-michelangelo-palace-spa-terni`
- **città:** Terni
- **indirizzo:** Viale della Stazione, 63, 05100 Terni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-michelangelo-palace-spa-terni
- **sito:** http://www.michelangelohotelumbria.it/
- **Google Maps:** https://maps.google.com/?cid=17184229290367508108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-michelangelo-palace-spa-terni.it.html

### 3. Il Casolare della Cascata
- **id:** `87430ce6-4424-4e01-b463-1f07e234c8df`
- **source:** onboarding
- **slug:** `il-casolare-della-cascata-terni`
- **città:** Terni
- **indirizzo:** Via Strada Statale Valnerina, 72, 05100 Terni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casolare-della-cascata-terni
- **sito:** http://www.ilcasolaredellacascata.com/
- **Google Maps:** https://maps.google.com/?cid=14964637604074809709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casolare-della-cascata-terni.it.html

### 4. la casa dei nonni
- **id:** `a5c3de93-1fd1-4738-ad40-cb3c9f38cfae`
- **source:** onboarding
- **slug:** `la-casa-dei-nonni-terni`
- **città:** Terni
- **indirizzo:** Via Collestatte, 1, 05100 Terni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-nonni-terni
- **sito:** https://www.hotelspretorian.com/la-casa-dei-nonni/
- **Google Maps:** https://maps.google.com/?cid=11508113672044126486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-nonni-terni.it.html

### 5. Oasi la Cascata
- **id:** `baec8c7b-14ef-4ed9-9a87-f2decf475141`
- **source:** onboarding
- **slug:** `oasi-la-cascata-terni`
- **città:** Terni
- **indirizzo:** Via Strada Statale Valnerina, 28, 05100 Terni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-la-cascata-terni
- **sito:** http://www.oasilacascata.it/
- **Google Maps:** https://maps.google.com/?cid=6888300664296135722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-la-cascata-terni.it.html

### 6. Albergo Mura
- **id:** `a46258a6-7cf8-4bd5-b15e-9f21e3c55d66`
- **source:** onboarding
- **slug:** `albergo-mura-terralba`
- **città:** Terralba
- **indirizzo:** Via F. Porcella, 125, 09098 Terralba OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mura-terralba
- **sito:** https://bookingit.cyou/albergo-mura-ba2rt0
- **Google Maps:** https://maps.google.com/?cid=14975099963842876987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mura-terralba.it.html

### 7. Domo Achenza Guesthouse
- **id:** `9b220b68-e687-4aa1-b7fc-caefad53dfa4`
- **source:** onboarding
- **slug:** `domo-achenza-guesthouse-terralba`
- **città:** Terralba
- **indirizzo:** Via Roma, 70, 09098 Terralba OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-achenza-guesthouse-terralba
- **sito:** http://www.domoachenza.it/
- **Google Maps:** https://maps.google.com/?cid=737113405094171227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-achenza-guesthouse-terralba.it.html

### 8. B&B Alba
- **id:** `8c29596d-4ac1-413d-aa95-e29799980aea`
- **source:** onboarding
- **slug:** `b-b-alba-terrasini`
- **città:** Terrasini
- **indirizzo:** SS 113 Settentrionale Sicula, 209, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alba-terrasini
- **sito:** http://www.bebalba.com/
- **Google Maps:** https://maps.google.com/?cid=5596802612445435720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alba-terrasini.it.html

### 9. B&B Il Mare di Terrasini
- **id:** `fae12a17-a1d9-4c6e-ad4e-0c4be71d2371`
- **source:** onboarding
- **slug:** `b-b-il-mare-di-terrasini-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Giuseppe Mazzini, 4, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mare-di-terrasini-terrasini
- **sito:** http://www.bnbilmarediterrasini.com/
- **Google Maps:** https://maps.google.com/?cid=14135120261554151890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mare-di-terrasini-terrasini.it.html

### 10. B&B La Trinacria
- **id:** `62429ffd-bfbd-4f03-b8cb-1e3efdf10853`
- **source:** onboarding
- **slug:** `b-b-la-trinacria-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Giuseppe Pitrè, 146, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-trinacria-terrasini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2615507905613165988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-trinacria-terrasini.it.html

### 11. Capo Rama Suites & Rooms
- **id:** `c9e52f2f-d7b5-440c-9fa0-8cf9b0aa0634`
- **source:** onboarding
- **slug:** `capo-rama-suites-rooms-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Ruggero Settimo, 22, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capo-rama-suites-rooms-terrasini
- **sito:** https://caporamasuitesicily.com/
- **Google Maps:** https://maps.google.com/?cid=1773050681215581793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capo-rama-suites-rooms-terrasini.it.html

### 12. CDSHotels Terrasini - Città del Mare
- **id:** `169c2c7f-7ad4-45bc-ae5e-1b3e118ea8a7`
- **source:** onboarding
- **slug:** `cdshotels-terrasini-citta-del-mare-terrasini`
- **città:** Terrasini
- **indirizzo:** SS 113, Km 301.100, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cdshotels-terrasini-citta-del-mare-terrasini
- **sito:** https://cdshotels.it/cdshotels-terrasini-citta-del-mare/
- **Google Maps:** https://maps.google.com/?cid=140386282938676462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cdshotels-terrasini-citta-del-mare-terrasini.it.html

### 13. CDSHOTELS TERRASINI CITA DEL MARE
- **id:** `6fdea024-c664-42cc-bda3-29f66580d9ce`
- **source:** onboarding
- **slug:** `cdshotels-terrasini-cita-del-mare-terrasini`
- **città:** Terrasini
- **indirizzo:** SS 113 Settentrionale Sicula, 301, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cdshotels-terrasini-cita-del-mare-terrasini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12458360272615536884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cdshotels-terrasini-cita-del-mare-terrasini.it.html

### 14. Esmaralda's House of Love
- **id:** `d4fe2f53-74a4-4977-a2ab-0bc17286b988`
- **source:** onboarding
- **slug:** `esmaralda-s-house-of-love-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Seneca, 3, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/esmaralda-s-house-of-love-terrasini
- **sito:** https://www.facebook.com/profile.php?id=100065431091667
- **Google Maps:** https://maps.google.com/?cid=12257726728268953831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/esmaralda-s-house-of-love-terrasini.it.html

### 15. Ma Gra Vi
- **id:** `e0654b39-ba2f-4f8d-adc0-b6e6cb07dd07`
- **source:** onboarding
- **slug:** `ma-gra-vi-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Santa Rosalia, 111, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ma-gra-vi-terrasini
- **sito:** http://www.magraviterrasini.com/
- **Google Maps:** https://maps.google.com/?cid=470155822744607999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ma-gra-vi-terrasini.it.html

### 16. Marina Bay
- **id:** `1fb422f4-2385-42e6-9ebf-c00a7224df68`
- **source:** onboarding
- **slug:** `marina-bay-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Leonardo da Vinci, 47, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marina-bay-terrasini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4346151281468045326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marina-bay-terrasini.it.html

### 17. Perla del Golfo Resort
- **id:** `08c4d4a1-6990-410d-8bd5-8555b8653737`
- **source:** onboarding
- **slug:** `perla-del-golfo-resort-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Omero, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/perla-del-golfo-resort-terrasini
- **sito:** http://www.perladelgolforesort.it/
- **Google Maps:** https://maps.google.com/?cid=7966840965280227776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/perla-del-golfo-resort-terrasini.it.html

### 18. Sea Life Terrasini
- **id:** `48a0f7af-2533-4153-b5f2-c6665154bec4`
- **source:** onboarding
- **slug:** `sea-life-terrasini-terrasini`
- **città:** Terrasini
- **indirizzo:** Via G. Meli, 1, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-life-terrasini-terrasini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13312819831485864950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-life-terrasini-terrasini.it.html

### 19. TerraSole Bakery B&B
- **id:** `05409281-c702-4eb5-a708-744535d7da20`
- **source:** onboarding
- **slug:** `terrasole-bakery-b-b-terrasini`
- **città:** Terrasini
- **indirizzo:** Via Francesco Crispi, 90, 90049 Terrasini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrasole-bakery-b-b-terrasini
- **sito:** http://www.terrasolebb.it/
- **Google Maps:** https://maps.google.com/?cid=18338389686168605696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrasole-bakery-b-b-terrasini.it.html

### 20. Room Rent Morrona
- **id:** `9910ac2c-851a-4d19-aad5-d096fdc96ff8`
- **source:** onboarding
- **slug:** `room-rent-morrona-terricciola`
- **città:** Terricciola
- **indirizzo:** Via Andrea Baldi, 46, 56030 Terricciola PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-rent-morrona-terricciola
- **sito:** http://www.room-rent.it/
- **Google Maps:** https://maps.google.com/?cid=15189620196801494336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-rent-morrona-terricciola.it.html

### 21. Hotel Ariotto Village
- **id:** `dfbc18c9-ec90-4d63-a2e5-2719c2722eda`
- **source:** onboarding
- **slug:** `hotel-ariotto-village-terruggia`
- **città:** Terruggia
- **indirizzo:** Strada Cappelletta, 3, 15030 Terruggia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariotto-village-terruggia
- **sito:** http://www.ariotto.it/
- **Google Maps:** https://maps.google.com/?cid=675625748011170427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariotto-village-terruggia.it.html

### 22. Torre Veglio
- **id:** `84fd6867-d2fb-44e3-b4b8-ae6750ba9c0b`
- **source:** onboarding
- **slug:** `torre-veglio-terruggia`
- **città:** Terruggia
- **indirizzo:** Strada Folegna, 15030 Terruggia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-veglio-terruggia
- **sito:** https://hotelscompany.net/business/torre-veglio-imr0ow
- **Google Maps:** https://maps.google.com/?cid=17551552573866662564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-veglio-terruggia.it.html

### 23. Agriturismo Donnolu
- **id:** `1f68b747-e51c-456d-a57c-7db6f30d1442`
- **source:** onboarding
- **slug:** `agriturismo-donnolu-tertenia`
- **città:** Tertenia
- **indirizzo:** Loc. Suengiu, 08047 Tertenia OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-donnolu-tertenia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13644281093315613328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-donnolu-tertenia.it.html

### 24. Agriturismo e Agricampeggio Cirra
- **id:** `0686826a-4535-42e2-b99f-9231b27b28ca`
- **source:** onboarding
- **slug:** `agriturismo-e-agricampeggio-cirra-tertenia`
- **città:** Tertenia
- **indirizzo:** Agriturismo cirra, 08047 Tertenia OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-agricampeggio-cirra-tertenia
- **sito:** https://linktr.ee/agriturismocirra
- **Google Maps:** https://maps.google.com/?cid=17598447881087824850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-agricampeggio-cirra-tertenia.it.html

### 25. Donna Raffaela guest house
- **id:** `e6758cd6-b402-4e60-8862-7c7ed162e330`
- **source:** onboarding
- **slug:** `donna-raffaela-guest-house-armungia`
- **città:** Tertenia
- **indirizzo:** Via G.Garibaldi, 7, 08047 Tertenia OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-raffaela-guest-house-armungia
- **sito:** https://www.donnaraffaelaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=8583040675223687546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-raffaela-guest-house-armungia.it.html

### 26. B&B Laura / Villa Dionisio
- **id:** `08016fd5-f460-4e1d-bbc5-5b1b7fe92f6d`
- **source:** onboarding
- **slug:** `b-b-laura-villa-dionisio-terzigno`
- **città:** Terzigno
- **indirizzo:** Strada Provinciale Zabatta, 260, 80040 Terzigno NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-laura-villa-dionisio-terzigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9717115164619718995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-laura-villa-dionisio-terzigno.it.html

### 27. Hotel Il Castello
- **id:** `23b64d6c-6787-4c3b-ae55-f644d250138a`
- **source:** onboarding
- **slug:** `hotel-il-castello-terzigno`
- **città:** Terzigno
- **indirizzo:** Via Panoramica, 6, 80040 Terzigno NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-castello-terzigno
- **sito:** http://www.hotelilcastello.biz/
- **Google Maps:** https://maps.google.com/?cid=12683749599265484006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-castello-terzigno.it.html

### 28. Hotel Imperiale
- **id:** `14ae680a-c90a-47c4-a163-f18a78157b53`
- **source:** onboarding
- **slug:** `hotel-imperiale-terzigno`
- **città:** Terzigno
- **indirizzo:** Via Panoramica, 1, 80040 Terzigno NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-imperiale-terzigno
- **sito:** http://www.hotelimperiale.it/
- **Google Maps:** https://maps.google.com/?cid=2721802440242725920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-imperiale-terzigno.it.html

### 29. Palazzo Excelsus
- **id:** `61846b01-a772-4d5a-97d4-c83c8d63a23e`
- **source:** onboarding
- **slug:** `palazzo-excelsus-terzigno`
- **città:** Terzigno
- **indirizzo:** Via Errico Auricchio, 22, 80040 Terzigno NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-excelsus-terzigno
- **sito:** https://excelsushomes.com/
- **Google Maps:** https://maps.google.com/?cid=8789438614360725622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-excelsus-terzigno.it.html

### 30. B&B 5 Palme
- **id:** `d30e5835-fb7f-4ff0-b58c-8f215a23fc69`
- **source:** onboarding
- **slug:** `b-b-5-palme-terzo-d-aquileia`
- **città:** Terzo d'Aquileia
- **indirizzo:** Via Giuseppe Verdi, 16, 33050 Terzo d'Aquileia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-5-palme-terzo-d-aquileia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11135716686928376341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-5-palme-terzo-d-aquileia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
