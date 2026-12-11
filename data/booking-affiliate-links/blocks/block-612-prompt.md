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

## Batch 612 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Stefania
- **id:** `48b529b5-b82b-4b69-80f1-a22ecce065aa`
- **source:** onboarding
- **slug:** `casa-stefania-torino`
- **città:** Torino
- **indirizzo:** Via Bernardino Drovetti, 6, 10138 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-stefania-torino
- **sito:** https://www.booking.com/hotel/it/casa-stefania-torino.it.html?aid=304142&label=gen173nr-1FCAEoggI46AdIM1gEaHGIAQKYARS4AQfIAQ3YAQHoAQH4AQuIAgGoAgO4AoWj4Z0GwAIB0gIkMWQ0MWU0NzQtOWM2OC00OGUzLWJkMGMtYjYzMzlkYWYwOWM22AIG4AIB&sid=1e526565aa93d9e0e5cc73c13d25fddf&all_sr_blocks=945023501_366949347_2_0_0;checkin=2023-01-13;checkout=2023-01-15;dist=0;group_adults=2;group_children=0;hapos=2;highlighted_blocks=945023501_366949347_2_0_0;hpos=2;matching_block_id=945023501_366949347_2_0_0;no_rooms=1;req_adults=2;req_children=0;room1=A,A;sb_price_type=total;sr_order=distance_from_search;sr_pri_blocks=945023501_366949347_2_0_0__14543;srepoch=1673024009;srpvid=b81b76c421270078;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=7484954399637848045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-stefania-torino.it.html

### 2. Corte delle Camelie Bed and breakfast
- **id:** `d9c496c1-d312-4b11-94ee-4564ac3ed32a`
- **source:** onboarding
- **slug:** `corte-delle-camelie-bed-and-breakfast-torino`
- **città:** Torino
- **indirizzo:** Via Giuseppe Barbaroux, 14, 10122 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-delle-camelie-bed-and-breakfast-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8175607044071746801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-delle-camelie-bed-and-breakfast-torino.it.html

### 3. CXTurin | Vanchiglia Campus & Hotel
- **id:** `9b7cdfe0-f051-4ed6-ae17-405332a8f4b8`
- **source:** onboarding
- **slug:** `cxturin-vanchiglia-campus-hotel-torino`
- **città:** Torino
- **indirizzo:** Corso Regina Margherita, 2, 10153 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cxturin-vanchiglia-campus-hotel-torino
- **sito:** http://www.cx-place.com/
- **Google Maps:** https://maps.google.com/?cid=15135012637204147960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cxturin-vanchiglia-campus-hotel-torino.it.html

### 4. Duca's Guest House
- **id:** `8f33e054-fbe1-407b-9936-7b75e25bf74d`
- **source:** onboarding
- **slug:** `duca-s-guest-house-torino`
- **città:** Torino
- **indirizzo:** Corso Duca degli Abruzzi, 94, 10129 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duca-s-guest-house-torino
- **sito:** https://www.ducasguesthousetorino.com/
- **Google Maps:** https://maps.google.com/?cid=16929463062558543128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duca-s-guest-house-torino.it.html

### 5. Eco Art Hotel Torino
- **id:** `cce2e8bc-03f2-44ba-ba03-2cc7825e67de`
- **source:** onboarding
- **slug:** `eco-art-hotel-torino-torino`
- **città:** Torino
- **indirizzo:** Via Principi d'Acaja, 17, 10138 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-art-hotel-torino-torino
- **sito:** https://www.facebook.com/share/1B24MEAMAh/
- **Google Maps:** https://maps.google.com/?cid=7665998812258997324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-art-hotel-torino-torino.it.html

### 6. Golden Palace Hotel
- **id:** `9dc01045-e7c6-4719-a927-b1454662d6cc`
- **source:** onboarding
- **slug:** `golden-palace-hotel-torino`
- **città:** Torino
- **indirizzo:** Via dell'Arcivescovado 18, 10121 Torino (TO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golden-palace-hotel-torino
- **sito:** https://www.goldenpalaceweb.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Golden%20Palace%20Hotel%20Via%20dell'Arcivescovado%2018%2C%2010121%20Torino%20(TO)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golden-palace-hotel-torino.it.html

### 7. Grand Hotel Sitea
- **id:** `2c2ecc0a-0618-48cf-9eed-6a4bbabc1fe2`
- **source:** onboarding
- **slug:** `grand-hotel-sitea-torino`
- **città:** Torino
- **indirizzo:** Via Carlo Alberto, 35, 10123 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-sitea-torino
- **sito:** http://www.grandhotelsitea.it/
- **Google Maps:** https://maps.google.com/?cid=15770329062731636697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-sitea-torino.it.html

### 8. Hilton Turin Centre
- **id:** `5f0bd188-12a1-49e1-b324-ca065bd2457b`
- **source:** onboarding
- **slug:** `hilton-turin-centre-torino`
- **città:** Torino
- **indirizzo:** Via dell'Arcivescovado, 18, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hilton-turin-centre-torino
- **sito:** https://www.hilton.com/en/hotels/trnithi-hilton-turin-centre/?SEO_id=GMB-EMEA-HI-TRNITHI
- **Google Maps:** https://maps.google.com/?cid=5539339658795549997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hilton-turin-centre-torino.it.html

### 9. Hotel Adalesia
- **id:** `e9760c5a-994c-47da-86db-48a62694f90b`
- **source:** onboarding
- **slug:** `hotel-adalesia-torino`
- **città:** Torino
- **indirizzo:** Via XX Settembre, 7a, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adalesia-torino
- **sito:** https://www.hoteladalesia.it/
- **Google Maps:** https://maps.google.com/?cid=15086217014087389438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adalesia-torino.it.html

### 10. Hotel Astor
- **id:** `76f8c9c2-8241-4775-814d-9f85a2e210f3`
- **source:** onboarding
- **slug:** `hotel-astor-torino`
- **città:** Torino
- **indirizzo:** Piazza Tancredi Galimberti, 12, 10134 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astor-torino
- **sito:** http://www.hotelastortorino.it/
- **Google Maps:** https://maps.google.com/?cid=18199273715863573323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astor-torino.it.html

### 11. Hotel Concord Torino
- **id:** `4d501b3b-e593-43f2-8b55-40e5d1e575c4`
- **source:** onboarding
- **slug:** `hotel-concord-torino-torino`
- **città:** Torino
- **indirizzo:** Via Giuseppe Luigi Lagrange, 47, 10123 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concord-torino-torino
- **sito:** https://www.hotelconcordtorino.com/
- **Google Maps:** https://maps.google.com/?cid=12409837034442967631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concord-torino-torino.it.html

### 12. Hotel Galimberti
- **id:** `64f130f2-e07b-4e13-ae7d-bee5f3790c99`
- **source:** onboarding
- **slug:** `hotel-galimberti-torino`
- **città:** Torino
- **indirizzo:** Via Taggia, 67, 10134 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galimberti-torino
- **sito:** http://www.hotelgalimberti.it/
- **Google Maps:** https://maps.google.com/?cid=4680619683329656572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galimberti-torino.it.html

### 13. Hotel Indigo Turin
- **id:** `93a06ca8-e431-4114-bcd7-7246225e8cb4`
- **source:** onboarding
- **slug:** `hotel-indigo-turin-torino`
- **città:** Torino
- **indirizzo:** Via XX Settembre, 70, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indigo-turin-torino
- **sito:** https://www.ihg.com/hotelindigo/hotels/us/en/turin/miltu/hoteldetail
- **Google Maps:** https://maps.google.com/?cid=9698724955857457771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indigo-turin-torino.it.html

### 14. Hotel Italia
- **id:** `2d79853e-5149-4d03-8ad6-e78ce403942a`
- **source:** onboarding
- **slug:** `hotel-italia-torino`
- **città:** Torino
- **indirizzo:** Corso Stati Uniti, 9/bis, 10128 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-torino
- **sito:** http://www.hotelitaliatorino.it/
- **Google Maps:** https://maps.google.com/?cid=9719512429737516075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-torino.it.html

### 15. Hotel Miramonti
- **id:** `0dcd64ec-13c2-4b0a-acbb-be9f67e41165`
- **source:** onboarding
- **slug:** `hotel-miramonti-torino`
- **città:** Torino
- **indirizzo:** P.za Derna, 238, 10154 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-torino
- **sito:** http://www.hotelmiramontitorino.it/
- **Google Maps:** https://maps.google.com/?cid=9962829371153254725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-torino.it.html

### 16. Hotel Montevecchio
- **id:** `505d9968-de4c-4988-9a04-25a1592b08ff`
- **source:** onboarding
- **slug:** `hotel-montevecchio-torino`
- **città:** Torino
- **indirizzo:** Via Rodolfo Montevecchio, 13 Bis, 10128 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montevecchio-torino
- **sito:** https://www.hotelmontevecchio.com/
- **Google Maps:** https://maps.google.com/?cid=6350800356992056312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montevecchio-torino.it.html

### 17. Hotel NH Torino Centro
- **id:** `0dc4ea64-7332-462d-8fe6-4dcb087f9ba5`
- **source:** onboarding
- **slug:** `hotel-nh-torino-centro-torino`
- **città:** Torino
- **indirizzo:** C.so Vittorio Emanuele II, 104, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-torino-centro-torino
- **sito:** https://www.nh-hotels.com/en/hotel/nh-torino-centro?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=9412541473711726520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-torino-centro-torino.it.html

### 18. Hotel Original
- **id:** `cfb14572-2db9-4812-b1d5-381b1f68e860`
- **source:** onboarding
- **slug:** `hotel-original-torino`
- **città:** Torino
- **indirizzo:** Via Arturo Farinelli, 4, 10135 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-original-torino
- **sito:** http://www.hoteloriginal.it/
- **Google Maps:** https://maps.google.com/?cid=10087463873395329737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-original-torino.it.html

### 19. Hotel Plaza Torino
- **id:** `54278ae1-62ac-4d14-97a4-5c0f08387d0a`
- **source:** onboarding
- **slug:** `hotel-plaza-torino-torino`
- **città:** Torino
- **indirizzo:** Via Ilarione Petitti, 18, 10126 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-torino-torino
- **sito:** http://www.hotelplazatorino.it/
- **Google Maps:** https://maps.google.com/?cid=12769487914878806572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-torino-torino.it.html

### 20. Hotel Ponte Sassi
- **id:** `f6fd2833-071a-47ae-8762-2c3be1ca2819`
- **source:** onboarding
- **slug:** `hotel-ponte-sassi-torino`
- **città:** Torino
- **indirizzo:** Piazza Alberto Pasini, 3, 10132 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ponte-sassi-torino
- **sito:** http://www.hotelpontesassi.com/
- **Google Maps:** https://maps.google.com/?cid=18339038887203434723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ponte-sassi-torino.it.html

### 21. Hotel Residence
- **id:** `ce4508c0-9cf6-42f2-839e-58f1415b63ae`
- **source:** onboarding
- **slug:** `hotel-residence-torino`
- **città:** Torino
- **indirizzo:** Via Ribordone, 12, 10156 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-torino
- **sito:** http://www.sharing.to.it/
- **Google Maps:** https://maps.google.com/?cid=6435927576979719567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-torino.it.html

### 22. Hotel Residence d'Azeglio Torino
- **id:** `374d0a94-e1de-4c93-9698-3e26d09a350f`
- **source:** onboarding
- **slug:** `hotel-residence-d-azeglio-torino-torino`
- **città:** Torino
- **indirizzo:** Via Federico Menabrea, 20, 10126 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-d-azeglio-torino-torino
- **sito:** http://www.hoteldazegliotorino.com/
- **Google Maps:** https://maps.google.com/?cid=3930753421240822683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-d-azeglio-torino-torino.it.html

### 23. Hotel Residence Guido Reni
- **id:** `63083aea-85ef-4092-b7dd-c0e1a98a19ce`
- **source:** onboarding
- **slug:** `hotel-residence-guido-reni-torino`
- **città:** Torino
- **indirizzo:** Via Tempio Pausania, 43, 10137 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-guido-reni-torino
- **sito:** http://www.albergoguidoreni.it/
- **Google Maps:** https://maps.google.com/?cid=18357408739958955513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-guido-reni-torino.it.html

### 24. Hotel Residence Torino Centro
- **id:** `270bc012-b1f5-4758-9a91-79c6d763497b`
- **source:** onboarding
- **slug:** `hotel-residence-torino-centro-torino`
- **città:** Torino
- **indirizzo:** C.so Inghilterra, 33, 10138 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-torino-centro-torino
- **sito:** http://www.hoteltorinocentro.it/
- **Google Maps:** https://maps.google.com/?cid=3904171183695879839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-torino-centro-torino.it.html

### 25. Hotel Ristorante Le Morge
- **id:** `c208ba1d-e17c-4914-97d8-caff2a9b2717`
- **source:** onboarding
- **slug:** `hotel-ristorante-le-morge-casalbordino`
- **città:** Torino
- **indirizzo:** Contrada Palude, 54, 66020 Torino di Sangro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-le-morge-casalbordino
- **sito:** http://www.hotelemorge.com/
- **Google Maps:** https://maps.google.com/?cid=1775631391586594329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-le-morge-casalbordino.it.html

### 26. Hotel Roma e Rocca Cavour
- **id:** `b889a50a-7736-4ac0-a1dc-ea20748d993b`
- **source:** onboarding
- **slug:** `hotel-roma-e-rocca-cavour-torino`
- **città:** Torino
- **indirizzo:** Piazza Carlo Felice, 60, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-e-rocca-cavour-torino
- **sito:** https://www.romarocca.it/
- **Google Maps:** https://maps.google.com/?cid=6552605242500181085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-e-rocca-cavour-torino.it.html

### 27. Hotel Romano
- **id:** `894c87f0-3d64-484a-a0da-5fe67b531d40`
- **source:** onboarding
- **slug:** `hotel-romano-torino`
- **città:** Torino
- **indirizzo:** Via Nizza, 17 bis, 10125 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-romano-torino
- **sito:** https://hotelromano.wbzak.net/it/
- **Google Maps:** https://maps.google.com/?cid=8682356848095055347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-romano-torino.it.html

### 28. Hotel Serenella
- **id:** `52cc1d8d-1616-408f-a321-b86a611ddede`
- **source:** onboarding
- **slug:** `hotel-serenella-torino`
- **città:** Torino
- **indirizzo:** Via Conte Luigi Tarino, 4, 10124 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serenella-torino
- **sito:** http://www.albergoserenella.com/
- **Google Maps:** https://maps.google.com/?cid=14537396693780045137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serenella-torino.it.html

### 29. HOTEL TOURIST
- **id:** `7ac572a5-15ee-4618-814d-092c760a6142`
- **source:** onboarding
- **slug:** `hotel-tourist-torino`
- **città:** Torino
- **indirizzo:** Via Alpignano, 3, 10143 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tourist-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=619023313278505228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tourist-torino.it.html

### 30. Hotel Universo
- **id:** `0d754920-b0aa-4390-a872-552bcbbb5153`
- **source:** onboarding
- **slug:** `hotel-universo-torino`
- **città:** Torino
- **indirizzo:** Corso Peschiera, 166, 10138 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-universo-torino
- **sito:** http://www.universohotel.it/
- **Google Maps:** https://maps.google.com/?cid=7800960630387466588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-universo-torino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
