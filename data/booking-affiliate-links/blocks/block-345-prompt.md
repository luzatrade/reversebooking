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

## Batch 345 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Cavezzo
- **id:** `2d3b307a-152c-4108-93c9-a9adb63fe731`
- **source:** onboarding
- **slug:** `hotel-cavezzo-cavezzo`
- **città:** Cavezzo
- **indirizzo:** Via Camillo Benso Conte di Cavour, 373, 41032 Cavezzo MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavezzo-cavezzo
- **sito:** https://gratis-4710721.webadorsite.com/
- **Google Maps:** https://maps.google.com/?cid=17562501391151225124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavezzo-cavezzo.it.html

### 2. B&B i 99 ulivi
- **id:** `9a202890-2972-45c5-bf01-dd2a29a53a95`
- **source:** onboarding
- **slug:** `b-b-i-99-ulivi-barge`
- **città:** Cavour
- **indirizzo:** Via Macello, 25, 10061 Cavour TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-99-ulivi-barge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7679297347144692559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-99-ulivi-barge.it.html

### 3. B&B L'Orto del Geo
- **id:** `9cbcd598-bbc0-4038-930f-d05b12770227`
- **source:** onboarding
- **slug:** `b-b-l-orto-del-geo-cavour`
- **città:** Cavour
- **indirizzo:** Via Castellani, 79, 10061 Cavour TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-orto-del-geo-cavour
- **sito:** http://www.lortodelgeo.com/
- **Google Maps:** https://maps.google.com/?cid=3617213408653430527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-orto-del-geo-cavour.it.html

### 4. B&B, Hotel La Vià di Bertone Piergiorgio
- **id:** `e8d722fb-be37-4072-b355-1aff02a0fb40`
- **source:** onboarding
- **slug:** `b-b-hotel-la-via-di-bertone-piergiorgio-cavour`
- **città:** Cavour
- **indirizzo:** Via Rimembranza, 9, 10061 Cavour TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-la-via-di-bertone-piergiorgio-cavour
- **sito:** http://www.la-via.it/
- **Google Maps:** https://maps.google.com/?cid=13986788063998314281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-la-via-di-bertone-piergiorgio-cavour.it.html

### 5. VILLA LE ROSE
- **id:** `9bfe7d29-ecf1-4789-8c02-9a4256e4b582`
- **source:** onboarding
- **slug:** `villa-le-rose-bagnolo-piemonte`
- **città:** Cavour
- **indirizzo:** Via S. Michele, 1, 10061 Cavour TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-rose-bagnolo-piemonte
- **sito:** https://recommendedbygertrud.eu/villa-le-rose-cavour-italy
- **Google Maps:** https://maps.google.com/?cid=7152632192536259140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-rose-bagnolo-piemonte.it.html

### 6. Albergo Paradise
- **id:** `426e2db3-4414-4182-a85c-6c1265662a56`
- **source:** onboarding
- **slug:** `albergo-paradise-cavriago`
- **città:** Cavriago
- **indirizzo:** Via Ernesto Arduini, 6, 42025 Cavriago RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-paradise-cavriago
- **sito:** https://albergo-paradise.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=12628726859190151495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-paradise-cavriago.it.html

### 7. Osteria con Locanda Rossodivino
- **id:** `5511c5f0-ef32-4450-9d6c-4d7f090d02e0`
- **source:** onboarding
- **slug:** `osteria-con-locanda-rossodivino-cavriago`
- **città:** Cavriago
- **indirizzo:** Piazza Angelo Zanti, 11, 42025 Cavriago RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-con-locanda-rossodivino-cavriago
- **sito:** https://www.osteriarossodivino.it/
- **Google Maps:** https://maps.google.com/?cid=392000276735176191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-con-locanda-rossodivino-cavriago.it.html

### 8. Agriturismo Dondino
- **id:** `f655a836-2280-4ac5-84f3-f8e59c536748`
- **source:** onboarding
- **slug:** `agriturismo-dondino-cavriana`
- **città:** Cavriana
- **indirizzo:** Strada Cavallara, 4, 46040 Cavriana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dondino-cavriana
- **sito:** http://www.agriturismodondino.com/
- **Google Maps:** https://maps.google.com/?cid=13646865910643623776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dondino-cavriana.it.html

### 9. B&B Conca Verde
- **id:** `d4e23535-5a2b-4b09-9a1d-5e893d2750fc`
- **source:** onboarding
- **slug:** `b-b-conca-verde-cavriana`
- **città:** Cavriana
- **indirizzo:** Via Bagatino, 16, 46040 Cavriana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-conca-verde-cavriana
- **sito:** http://www.bebconcaverde.com/
- **Google Maps:** https://maps.google.com/?cid=14899630674215972839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-conca-verde-cavriana.it.html

### 10. Hotel Ristorante Alla Corte dei Bicchi
- **id:** `13ecbdcc-3f63-499c-9633-b5f3abbafd1b`
- **source:** onboarding
- **slug:** `hotel-ristorante-alla-corte-dei-bicchi-cavriana`
- **città:** Cavriana
- **indirizzo:** Via Guidizzolo, 10, 46040 Cavriana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-alla-corte-dei-bicchi-cavriana
- **sito:** http://www.allacortedeibicchi.com/?utm_source=gbp&utm_medium=none&utm_campaign=bs
- **Google Maps:** https://maps.google.com/?cid=7841483722237792906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-alla-corte-dei-bicchi-cavriana.it.html

### 11. Oasi Borghetto Verde
- **id:** `8ae53eb3-2191-4c44-912e-681d8c808b10`
- **source:** onboarding
- **slug:** `oasi-borghetto-verde-cavriana`
- **città:** Cavriana
- **indirizzo:** Via Cervo, 46040 Cavriana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-borghetto-verde-cavriana
- **sito:** http://oasiborghettoverde.com/
- **Google Maps:** https://maps.google.com/?cid=1679915919586753409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-borghetto-verde-cavriana.it.html

### 12. Albergo Hotel Papillon
- **id:** `00e07320-1c34-4179-801f-ce9924319c81`
- **source:** onboarding
- **slug:** `albergo-hotel-papillon-cazzago-san-martino`
- **città:** Cazzago San Martino
- **indirizzo:** Via Padana Superiore, 100, 25046 Cazzago San Martino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-papillon-cazzago-san-martino
- **sito:** http://www.albergopapillon.it/
- **Google Maps:** https://maps.google.com/?cid=4294470576840888348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-papillon-cazzago-san-martino.it.html

### 13. il Glicine B&B e RISTORANTE
- **id:** `bd8858b8-ee7c-41bf-8117-f57e4ce22883`
- **source:** onboarding
- **slug:** `il-glicine-b-b-e-ristorante-cazzago-san-martino`
- **città:** Cazzago San Martino
- **indirizzo:** Via Calchera, 32, 25046 Cazzago San Martino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glicine-b-b-e-ristorante-cazzago-san-martino
- **sito:** http://www.ilglicinefranciacorta.com/
- **Google Maps:** https://maps.google.com/?cid=13739706074790145246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glicine-b-b-e-ristorante-cazzago-san-martino.it.html

### 14. Amber Hotel - Cebu
- **id:** `0e24a00a-ee5b-4769-94fd-e63ff18c6210`
- **source:** onboarding
- **slug:** `amber-hotel-cebu-cebu`
- **città:** Cebu
- **indirizzo:** Don Julio Llorente St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amber-hotel-cebu-cebu
- **sito:** https://amberhotelcebu.com/
- **Google Maps:** https://maps.google.com/?cid=13645652043650966525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amber-hotel-cebu-cebu.it.html

### 15. Bayfront Hotel Cebu - Capitol Site
- **id:** `ad2397dc-7748-4454-89fa-35dd92f553f2`
- **source:** onboarding
- **slug:** `bayfront-hotel-cebu-capitol-site-cebu`
- **città:** Cebu
- **indirizzo:** M.P. Yap, Corner F. Ramos Ext, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bayfront-hotel-cebu-capitol-site-cebu
- **sito:** https://www.bayfronthotelcebu.com/
- **Google Maps:** https://maps.google.com/?cid=9731854298165604961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bayfront-hotel-cebu-capitol-site-cebu.it.html

### 16. Cebu Parklane International Hotel
- **id:** `61eb1b81-00f5-48bb-97d1-890e3b117120`
- **source:** onboarding
- **slug:** `cebu-parklane-international-hotel-cebu`
- **città:** Cebu
- **indirizzo:** N Escario St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cebu-parklane-international-hotel-cebu
- **sito:** https://www.parklanehotels.com.ph/cebu-parklane-international-hotel/
- **Google Maps:** https://maps.google.com/?cid=4408432189163502252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cebu-parklane-international-hotel-cebu.it.html

### 17. Cebu R Hotel
- **id:** `e5099fb2-d461-4c07-85c3-087ccfb6f614`
- **source:** onboarding
- **slug:** `cebu-r-hotel-cebu`
- **città:** Cebu
- **indirizzo:** 101 Don Mariano Cui St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cebu-r-hotel-cebu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4202341885983302279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cebu-r-hotel-cebu.it.html

### 18. Crown Regency Hotel & Towers
- **id:** `54359a69-1520-48d1-9d64-f191c61be274`
- **source:** onboarding
- **slug:** `crown-regency-hotel-towers-cebu`
- **città:** Cebu
- **indirizzo:** Osmeña Blvd, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crown-regency-hotel-towers-cebu
- **sito:** https://crownregencyhotelandtowers.top/
- **Google Maps:** https://maps.google.com/?cid=9457436959607992552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crown-regency-hotel-towers-cebu.it.html

### 19. Cuarto Hotel Cebu
- **id:** `e4adcdb8-573d-46e4-80df-ee030bf104ca`
- **source:** onboarding
- **slug:** `cuarto-hotel-cebu-cebu`
- **città:** Cebu
- **indirizzo:** Corner J.Llorente, and G, Don Gil Garcia St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cuarto-hotel-cebu-cebu
- **sito:** https://www.facebook.com/cuartohotels/
- **Google Maps:** https://maps.google.com/?cid=244991750759940983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cuarto-hotel-cebu-cebu.it.html

### 20. Escario Central Hotel
- **id:** `4336ed75-7b7d-41ab-8554-3439e34ef165`
- **source:** onboarding
- **slug:** `escario-central-hotel-cebu`
- **città:** Cebu
- **indirizzo:** 8V9V+7JQ, N Escario St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/escario-central-hotel-cebu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11928174598821039687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/escario-central-hotel-cebu.it.html

### 21. Hamersons Hotel Cebu
- **id:** `d195cee6-ed37-4dc4-a89e-acc1d66f95cf`
- **source:** onboarding
- **slug:** `hamersons-hotel-cebu-cebu`
- **città:** Cebu
- **indirizzo:** 0337 Don Mariano Cui St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hamersons-hotel-cebu-cebu
- **sito:** https://cebu-hamersonshotels.com/
- **Google Maps:** https://maps.google.com/?cid=13275575212760452593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hamersons-hotel-cebu-cebu.it.html

### 22. Holiday Plaza Hotel - Cebu City
- **id:** `1985c412-85cc-4d7d-93e3-d40a76863dc6`
- **source:** onboarding
- **slug:** `holiday-plaza-hotel-cebu-city-cebu`
- **città:** Cebu
- **indirizzo:** F. Ramos St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-plaza-hotel-cebu-city-cebu
- **sito:** http://www.holidayplazahotel.com/
- **Google Maps:** https://maps.google.com/?cid=17138714706056593615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-plaza-hotel-cebu-city-cebu.it.html

### 23. Hotel Elizabeth Cebu
- **id:** `98cc51cb-dd42-4c5f-b607-ce5b7f472485`
- **source:** onboarding
- **slug:** `hotel-elizabeth-cebu-cebu`
- **città:** Cebu
- **indirizzo:** 8W82+GVJ, Archbishop Reyes Ave, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elizabeth-cebu-cebu
- **sito:** http://hotelelizabethincebu.com/
- **Google Maps:** https://maps.google.com/?cid=14738266028019969671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elizabeth-cebu-cebu.it.html

### 24. Lex Hotel Cebu
- **id:** `0381a71c-45c2-4067-a868-dafc6d8d7464`
- **source:** onboarding
- **slug:** `lex-hotel-cebu-cebu`
- **città:** Cebu
- **indirizzo:** Escario St., cor. Juana Osmena, Ext Juana Osmeña Extension Rd, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lex-hotel-cebu-cebu
- **sito:** https://www.lexhotels.ph/
- **Google Maps:** https://maps.google.com/?cid=225466595506048015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lex-hotel-cebu-cebu.it.html

### 25. NS Royal Hotel
- **id:** `d70c79fd-6660-41a7-91b4-8be3d45752f0`
- **source:** onboarding
- **slug:** `ns-royal-hotel-cebu`
- **città:** Cebu
- **indirizzo:** 8V6W+R3P Uptown Business District, Juana Osmeña St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ns-royal-hotel-cebu
- **sito:** https://nsroyalhotel.com/
- **Google Maps:** https://maps.google.com/?cid=3149693431715514051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ns-royal-hotel-cebu.it.html

### 26. Pacific Pensionne House
- **id:** `cf07c77f-6efb-450c-b679-cc288d3dd465`
- **source:** onboarding
- **slug:** `pacific-pensionne-house-cebu`
- **città:** Cebu
- **indirizzo:** 313-A Jones Avenue, Osmeña Blvd, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pacific-pensionne-house-cebu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16900484120584425746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pacific-pensionne-house-cebu.it.html

### 27. Primeway Suites Cebu
- **id:** `b835f1bb-0e1f-4cb8-83e4-7c46522bddb4`
- **source:** onboarding
- **slug:** `primeway-suites-cebu-cebu`
- **città:** Cebu
- **indirizzo:** 3rd Floor, Primeway Plaza, G/F Space #3 and #4A, 176 F. Ramos St, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/primeway-suites-cebu-cebu
- **sito:** http://www.primewaysuitescebu.com/
- **Google Maps:** https://maps.google.com/?cid=18186215243814305652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/primeway-suites-cebu-cebu.it.html

### 28. Rajah Park Hotel
- **id:** `3b21f097-a99b-4bc3-83cf-a8c93f984104`
- **source:** onboarding
- **slug:** `rajah-park-hotel-cebu`
- **città:** Cebu
- **indirizzo:** Benigno DU Building, Fuente Osmeña Cir, Cebu City, 6000 Cebu
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rajah-park-hotel-cebu
- **sito:** http://www.rajahparkhotelcebu.com/
- **Google Maps:** https://maps.google.com/?cid=15155118500715958940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rajah-park-hotel-cebu.it.html

### 29. Hotel "La Villa"
- **id:** `a723d4f5-d3f6-4360-9261-f297d48127e9`
- **source:** onboarding
- **slug:** `hotel-la-villa-ceccano`
- **città:** Ceccano
- **indirizzo:** Via S. Sebastiano, 52, 03023 Ceccano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-villa-ceccano
- **sito:** http://www.lavillahotel.it/
- **Google Maps:** https://maps.google.com/?cid=4916162330190798981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-villa-ceccano.it.html

### 30. Torre Dei Venti
- **id:** `e6575bf4-b5a7-418a-b098-76e57f1395c4`
- **source:** onboarding
- **slug:** `torre-dei-venti-ceccano`
- **città:** Ceccano
- **indirizzo:** Via Santo Stefano, 56, 03023 Ceccano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-dei-venti-ceccano
- **sito:** https://www.torredeiventi.net/
- **Google Maps:** https://maps.google.com/?cid=7449262769845728496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-dei-venti-ceccano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
