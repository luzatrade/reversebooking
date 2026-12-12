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

## Batch 450 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Italia Matera
- **id:** `c864eaba-488f-49d5-9f45-3c3af38173e4`
- **source:** onboarding
- **slug:** `albergo-italia-matera-matera`
- **città:** Matera
- **indirizzo:** Via Domenico Ridola, 5, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-matera-matera
- **sito:** http://www.albergoitalia.com
- **Google Maps:** https://maps.google.com/?cid=5267320212312104513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-matera-matera.it.html

### 2. Antica Mateola Rooms & Suites
- **id:** `40a4ea17-b380-4340-b1e9-9b69c09e8d2c`
- **source:** onboarding
- **slug:** `antica-mateola-rooms-suites-matera`
- **città:** Matera
- **indirizzo:** Via Gaetano Salvemini, 24, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-mateola-rooms-suites-matera
- **sito:** http://www.anticamateola.it/
- **Google Maps:** https://maps.google.com/?cid=8170896539106098428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-mateola-rooms-suites-matera.it.html

### 3. B&b "Le Sorbole"
- **id:** `1dd7e522-58ee-4b11-9b9e-ffa4703f2a93`
- **source:** onboarding
- **slug:** `b-b-le-sorbole-matera`
- **città:** Matera
- **indirizzo:** Via E. Manicone, 17, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-sorbole-matera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15943634772166052019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-sorbole-matera.it.html

### 4. B&B Del Castelvecchio
- **id:** `1c6527e0-d470-4444-bd31-0298218b1dd5`
- **source:** onboarding
- **slug:** `b-b-del-castelvecchio-matera`
- **città:** Matera
- **indirizzo:** Salita Castelvecchio, 23, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-castelvecchio-matera
- **sito:** https://www.delcastelvecchio.it/
- **Google Maps:** https://maps.google.com/?cid=4575614631796532848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-castelvecchio-matera.it.html

### 5. B&B Slow Living
- **id:** `ac09ec56-d766-4fe9-9c9c-b4c92a3062a4`
- **source:** onboarding
- **slug:** `b-b-slow-living-matera`
- **città:** Matera
- **indirizzo:** Via S. Francesco da Paola Vecchio, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-slow-living-matera
- **sito:** http://slow-living.com.es/
- **Google Maps:** https://maps.google.com/?cid=776158214035661758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-slow-living-matera.it.html

### 6. Caveoso Hotel
- **id:** `91a38a9f-41a3-4b4b-8589-9a9ad5d1b268`
- **source:** onboarding
- **slug:** `caveoso-hotel-matera`
- **città:** Matera
- **indirizzo:** Piazza S. Pietro Caveoso, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caveoso-hotel-matera
- **sito:** http://www.caveosohotel.com/
- **Google Maps:** https://maps.google.com/?cid=6648050913269430733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caveoso-hotel-matera.it.html

### 7. Cenobio Hotel & Spa Matera
- **id:** `044d96af-72f7-4668-8d34-1ac4c96608a4`
- **source:** onboarding
- **slug:** `cenobio-hotel-spa-matera-basic`
- **città:** Matera
- **indirizzo:** Via Civita, 10, 75100 Matera MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cenobio-hotel-spa-matera-basic
- **sito:** https://www.cenobiohotelmatera.it/
- **Google Maps:** https://maps.google.com/?cid=4686933664392637988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cenobio-hotel-spa-matera-basic.it.html

### 8. Donna Lina B&B Matera
- **id:** `a523c19c-ef87-4265-9070-75d5d2cad701`
- **source:** onboarding
- **slug:** `donna-lina-b-b-matera-matera`
- **città:** Matera
- **indirizzo:** Vico Fornaci Vecchie, 8, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-lina-b-b-matera-matera
- **sito:** http://www.donnalinabeb.it/
- **Google Maps:** https://maps.google.com/?cid=16536298545984307506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-lina-b-b-matera-matera.it.html

### 9. Hotel San Giorgio Matera
- **id:** `d98fa46a-8312-4c02-9392-879ad303b8fb`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-matera-matera`
- **città:** Matera
- **indirizzo:** Via Fiorentini, 259, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-matera-matera
- **sito:** http://sangiorgio.matera.it/
- **Google Maps:** https://maps.google.com/?cid=3961796594451673305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-matera-matera.it.html

### 10. Hotel Sassi
- **id:** `ea7ad684-0953-49e0-a14f-a7defd90fa00`
- **source:** onboarding
- **slug:** `hotel-sassi-basic`
- **città:** Matera
- **indirizzo:** Via S. Giovanni Vecchio, 89, 75100 Matera MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sassi-basic
- **sito:** https://www.hotelsassi.it/
- **Google Maps:** https://maps.google.com/?cid=3352989528853347330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sassi-basic.it.html

### 11. Il Re degli Scalzi - Rooms in Matera
- **id:** `092e33f0-7319-44ad-b1e6-90572ff2a833`
- **source:** onboarding
- **slug:** `il-re-degli-scalzi-rooms-in-matera-matera`
- **città:** Matera
- **indirizzo:** Via Francesco Paolo Festa, 10, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-re-degli-scalzi-rooms-in-matera-matera
- **sito:** http://www.ilredegliscalzi.it/
- **Google Maps:** https://maps.google.com/?cid=15727736720720943843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-re-degli-scalzi-rooms-in-matera-matera.it.html

### 12. Il Sorriso dei Sassi Rooms
- **id:** `d1a3dcb7-3667-409b-871b-bfaabad2d87d`
- **source:** onboarding
- **slug:** `il-sorriso-dei-sassi-rooms-matera`
- **città:** Matera
- **indirizzo:** Via Casalnuovo, 32, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sorriso-dei-sassi-rooms-matera
- **sito:** https://www.ilsorrisodeisassi.com/
- **Google Maps:** https://maps.google.com/?cid=4266621563636164690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sorriso-dei-sassi-rooms-matera.it.html

### 13. IN & OUT Matera b&b Affittacamere Residence
- **id:** `2d8ae2a1-cb85-4353-acd3-dba4bb878f2e`
- **source:** onboarding
- **slug:** `in-out-matera-b-b-affittacamere-residence-matera`
- **città:** Matera
- **indirizzo:** Via Santo Stefano, 59, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-out-matera-b-b-affittacamere-residence-matera
- **sito:** https://www.ineoutmatera.it/
- **Google Maps:** https://maps.google.com/?cid=12570079921028176587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-out-matera-b-b-affittacamere-residence-matera.it.html

### 14. La Casa dei sogni
- **id:** `5f419549-d941-475f-bb60-7fa9a7775209`
- **source:** onboarding
- **slug:** `la-casa-dei-sogni-matera`
- **città:** Matera
- **indirizzo:** Via Vincenzo Cappelluti, 39, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-sogni-matera
- **sito:** http://lacasadeisognimatera.it/
- **Google Maps:** https://maps.google.com/?cid=2631454524933555419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-sogni-matera.it.html

### 15. La Casa di Ele
- **id:** `31f7df15-017f-427a-839e-9ebfcee705d1`
- **source:** onboarding
- **slug:** `la-casa-di-ele-matera`
- **città:** Matera
- **indirizzo:** Via San Biagio, n°26, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-ele-matera
- **sito:** http://www.lacasadiele.it/
- **Google Maps:** https://maps.google.com/?cid=15642719020825331904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-ele-matera.it.html

### 16. La Pergola ai Sassi
- **id:** `a9663fdc-ab11-4d1c-90f7-5ec00e895ab0`
- **source:** onboarding
- **slug:** `la-pergola-ai-sassi-matera`
- **città:** Matera
- **indirizzo:** Vico I Casalnuovo, 49, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pergola-ai-sassi-matera
- **sito:** http://www.lapergolaisassi.it/
- **Google Maps:** https://maps.google.com/?cid=2202593437853123218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pergola-ai-sassi-matera.it.html

### 17. Livingstone b&b
- **id:** `fd00f49d-8fb8-4009-ae1e-20f56dd1d992`
- **source:** onboarding
- **slug:** `livingstone-b-b-matera`
- **città:** Matera
- **indirizzo:** Via Lucana, 107, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/livingstone-b-b-matera
- **sito:** http://www.livingstonematera.it/
- **Google Maps:** https://maps.google.com/?cid=4795383585175277844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/livingstone-b-b-matera.it.html

### 18. Myricae Affittacamere-Bed and breakfast Matera
- **id:** `271dcc68-4e5d-456b-9f4f-822ec50dceaa`
- **source:** onboarding
- **slug:** `myricae-affittacamere-bed-and-breakfast-matera-matera`
- **città:** Matera
- **indirizzo:** Vico Gramsci, 4, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/myricae-affittacamere-bed-and-breakfast-matera-matera
- **sito:** https://www.myricaematera.it/
- **Google Maps:** https://maps.google.com/?cid=9556050056780632356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/myricae-affittacamere-bed-and-breakfast-matera-matera.it.html

### 19. Palazzo Gattini Luxury Hotel
- **id:** `3eb46e61-89c6-4cbf-b077-0513039a6a8d`
- **source:** onboarding
- **slug:** `palazzo-gattini-luxury-hotel-matera`
- **città:** Matera
- **indirizzo:** Piazza Duomo 13, 75100 Matera (MT), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gattini-luxury-hotel-matera
- **sito:** https://www.palazzogattini.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Palazzo%20Gattini%20Luxury%20Hotel%20Piazza%20Duomo%2013%2C%2075100%20Matera%20(MT)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gattini-luxury-hotel-matera.it.html

### 20. Residence Del Casalnuovo
- **id:** `88444626-dff4-429d-8845-5cbae5d609c1`
- **source:** onboarding
- **slug:** `residence-del-casalnuovo-matera`
- **città:** Matera
- **indirizzo:** Via Casalnuovo, 116, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-del-casalnuovo-matera
- **sito:** http://www.hotelcasalnuovo-matera.it/
- **Google Maps:** https://maps.google.com/?cid=8485119541283579920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-del-casalnuovo-matera.it.html

### 21. stone rooms
- **id:** `793dca75-ac41-4e1c-917c-bf2ccfe90254`
- **source:** onboarding
- **slug:** `stone-rooms-matera`
- **città:** Matera
- **indirizzo:** Via T. Stigliani, 15, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stone-rooms-matera
- **sito:** http://stonerooms.it/
- **Google Maps:** https://maps.google.com/?cid=18248423902911639749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stone-rooms-matera.it.html

### 22. Dimora A Corte
- **id:** `cf94b105-4b53-403a-84c8-53a4baa3a6d3`
- **source:** onboarding
- **slug:** `dimora-a-corte-mathi`
- **città:** Mathi
- **indirizzo:** Via Torino, 2, 10075 Mathi TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-a-corte-mathi
- **sito:** https://www.dimoraacorte.it/
- **Google Maps:** https://maps.google.com/?cid=1368986020256129259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-a-corte-mathi.it.html

### 23. B&B da Mary
- **id:** `c1c672e8-10d9-4fbd-b800-2aeeb045f033`
- **source:** onboarding
- **slug:** `b-b-da-mary-matrice`
- **città:** Matrice
- **indirizzo:** SP140, 69, 86030 Matrice CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-mary-matrice
- **sito:** https://www.bbdamary.it/
- **Google Maps:** https://maps.google.com/?cid=1425783843337617668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-mary-matrice.it.html

### 24. B&B Il Borgo
- **id:** `f2869e3b-eccb-48a4-9d38-d4fe783fb1bc`
- **source:** onboarding
- **slug:** `b-b-il-borgo-matrice`
- **città:** Matrice
- **indirizzo:** Via borgo San Rocco matrice, 4, 86030 Matrice CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-matrice
- **sito:** https://www.booking.com/Share-4ajLpVY
- **Google Maps:** https://maps.google.com/?cid=14306786161875142713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-matrice.it.html

### 25. Da Nicolo
- **id:** `924f7dfa-c43b-4166-8016-0140cac7120f`
- **source:** onboarding
- **slug:** `da-nicolo-matrice`
- **città:** Matrice
- **indirizzo:** Via Scalo Ferroviario, snc, 86030 Matrice CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nicolo-matrice
- **sito:** https://my-hotel-experience.eu/da-nicolo-italy
- **Google Maps:** https://maps.google.com/?cid=9632221677964758078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nicolo-matrice.it.html

### 26. Berlingeri Resort
- **id:** `34ad7b36-f96f-43ae-b618-bf8002c501cd`
- **source:** onboarding
- **slug:** `berlingeri-resort-mazara-del-vallo`
- **città:** Mazara del Vallo
- **indirizzo:** C.Da Berlingeri, 91026 Mazara del Vallo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/berlingeri-resort-mazara-del-vallo
- **sito:** https://berlingeriresort.it/it/
- **Google Maps:** https://maps.google.com/?cid=6268778524822933374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/berlingeri-resort-mazara-del-vallo.it.html

### 27. Lu mé
- **id:** `60f9e39d-b950-460f-9504-9a005d3a7012`
- **source:** onboarding
- **slug:** `lu-me-mazara-del-vallo`
- **città:** Mazara del Vallo
- **indirizzo:** Via Paolo Borsellino, 5, 91026 Mazara del Vallo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lu-me-mazara-del-vallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=88668668662210027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lu-me-mazara-del-vallo.it.html

### 28. Mahara Hotel
- **id:** `af3ba10c-4111-4cd8-b44d-e44f1dda0f3c`
- **source:** onboarding
- **slug:** `mahara-hotel-mazara-del-vallo`
- **città:** Mazara del Vallo
- **indirizzo:** Lungomare S. Vito, 3, 91026 Mazara del Vallo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mahara-hotel-mazara-del-vallo
- **sito:** http://maharahotelwellness.com/
- **Google Maps:** https://maps.google.com/?cid=3064538982045604094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mahara-hotel-mazara-del-vallo.it.html

### 29. Hotel Michelangelo
- **id:** `3865dac2-e957-4f6c-a522-4f3d8c7f3f9e`
- **source:** onboarding
- **slug:** `hotel-michelangelo-mazzano`
- **città:** Mazzano
- **indirizzo:** Via Padana Superiore, 82/A, 25080 Mazzano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-michelangelo-mazzano
- **sito:** http://www.hmichelangelo.com/
- **Google Maps:** https://maps.google.com/?cid=13887232716224655858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-michelangelo-mazzano.it.html

### 30. AGRITURISMO LA ROSA DEI VENTI
- **id:** `41f1e07d-cfaa-46ad-a26c-9a9df558e8a8`
- **source:** onboarding
- **slug:** `agriturismo-la-rosa-dei-venti-calcata`
- **città:** Mazzano Romano
- **indirizzo:** Meterano, 13, 00060 Mazzano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-rosa-dei-venti-calcata
- **sito:** https://www.agrilarosa.it/
- **Google Maps:** https://maps.google.com/?cid=13842809276080890791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-rosa-dei-venti-calcata.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
