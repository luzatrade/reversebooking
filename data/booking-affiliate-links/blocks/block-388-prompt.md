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

## Batch 388 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa francesca e cristina
- **id:** `7de9f05f-a34c-4cad-9f3b-71028bbf5896`
- **source:** onboarding
- **slug:** `villa-francesca-e-cristina-ferruzzano`
- **città:** Ferruzzano
- **indirizzo:** 89030 Ferruzzano RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-francesca-e-cristina-ferruzzano
- **sito:** https://francesca.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=12216449073571962392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-francesca-e-cristina-ferruzzano.it.html

### 2. Floating Dream
- **id:** `5a89d80f-fef6-4329-b28b-432dd095cd2e`
- **source:** onboarding
- **slug:** `floating-dream-fiano`
- **città:** Fiano
- **indirizzo:** Via Lanzo, 1, 10070 Fiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/floating-dream-fiano
- **sito:** http://www.floatingdream.it/
- **Google Maps:** https://maps.google.com/?cid=6553421175988451273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/floating-dream-fiano.it.html

### 3. Antica Corte del Castello
- **id:** `f6938f77-c16b-4131-af7e-f71ba453b9b3`
- **source:** onboarding
- **slug:** `antica-corte-del-castello-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** Via Umberto I, 2, 00065 Fiano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-corte-del-castello-fiano-romano
- **sito:** https://travelling-to.eu/antica-corte-del-castello-italy
- **Google Maps:** https://maps.google.com/?cid=1169561082811611540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-corte-del-castello-fiano-romano.it.html

### 4. B&B Al Laghetto
- **id:** `8c24097e-c167-46f4-ba5a-24da2e6cd674`
- **source:** onboarding
- **slug:** `b-b-al-laghetto-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** Via Del Sassone, 51, 00065 Fiano Romano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-laghetto-fiano-romano
- **sito:** http://www.beb-laghetto.it/
- **Google Maps:** https://maps.google.com/?cid=9830901236416733205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-laghetto-fiano-romano.it.html

### 5. B&B L'Albero del Pepe
- **id:** `1e11b2f0-b940-43cd-9252-e352695f96eb`
- **source:** onboarding
- **slug:** `b-b-l-albero-del-pepe-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** 14, Seconda Str. Via di Pratalata, 2, 00065 Fiano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albero-del-pepe-fiano-romano
- **sito:** http://www.alberodelpepe.it/
- **Google Maps:** https://maps.google.com/?cid=6452407479683372090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albero-del-pepe-fiano-romano.it.html

### 6. Best Western Park Hotel
- **id:** `b4531c2d-35db-4c2a-81e8-c1e52484448a`
- **source:** onboarding
- **slug:** `best-western-park-hotel-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** Via Variante Tiberina, 21, 00065 Fiano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-park-hotel-fiano-romano
- **sito:** http://www.parkhotelromanord.it/
- **Google Maps:** https://maps.google.com/?cid=2498348595135643350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-park-hotel-fiano-romano.it.html

### 7. Hotel Fiano
- **id:** `2da32265-a6ad-4529-b5b5-1e69bcb8694a`
- **source:** onboarding
- **slug:** `hotel-fiano-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** Piazza Federico Fellini, 9, 00065 Fiano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fiano-fiano-romano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9798324093609047441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fiano-fiano-romano.it.html

### 8. Hotel Relax Roma Nord
- **id:** `23dbf16f-12ba-4779-a9c1-f0cb391d5371`
- **source:** onboarding
- **slug:** `hotel-relax-roma-nord-fiano-romano`
- **città:** Fiano Romano
- **indirizzo:** Via Milano, 19, 00065 Fiano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relax-roma-nord-fiano-romano
- **sito:** http://www.hotelrelaxgroup.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=9671907779591122837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relax-roma-nord-fiano-romano.it.html

### 9. B&B La Villa - Lago di Fiastra
- **id:** `0f430a9b-9d15-4d68-9481-bf345193b9fd`
- **source:** onboarding
- **slug:** `b-b-la-villa-lago-di-fiastra-fiastra`
- **città:** Fiastra
- **indirizzo:** Via Villa, 1, 62035 Fiastra MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villa-lago-di-fiastra-fiastra
- **sito:** https://www.bblavilla.it/
- **Google Maps:** https://maps.google.com/?cid=3805280616260376005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villa-lago-di-fiastra-fiastra.it.html

### 10. Meriggio Agriturismo
- **id:** `b3535d2c-ad1f-4e51-a300-476ce20e07ac`
- **source:** onboarding
- **slug:** `meriggio-agriturismo-fiastra`
- **città:** Fiastra
- **indirizzo:** Frazione Meriggio, 11/bis, 62035 Fiastra MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meriggio-agriturismo-fiastra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9982547569322516423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meriggio-agriturismo-fiastra.it.html

### 11. AMARE' CASA VACANZE
- **id:** `e12746da-31a1-436d-9238-b3017a84d262`
- **source:** onboarding
- **slug:** `amare-casa-vacanze-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Corso Umberto I, 157, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amare-casa-vacanze-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15521419505982668750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amare-casa-vacanze-ficarazzi.it.html

### 12. Bed & Breakfast Marina d’Aspra
- **id:** `ef71a843-26ab-4a14-bdc6-4a3fa8ab64fa`
- **source:** onboarding
- **slug:** `bed-breakfast-marina-d-aspra-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Via Concordia Mediterranea, 6b, 90011 Aspra PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-marina-d-aspra-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15152074345921530393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-marina-d-aspra-ficarazzi.it.html

### 13. bed and breakfast le palme
- **id:** `66f4c895-87c5-43fe-9ad2-957c983c0d96`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-palme-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Corso Umberto I, 540, 90010 Ficarazzi (PA)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-palme-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7235975432285735948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-palme-ficarazzi.it.html

### 14. Casa del mare mely
- **id:** `2aaf2338-ca2d-4463-b156-49f21926cc0b`
- **source:** onboarding
- **slug:** `casa-del-mare-mely-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Via Mare, 65, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-mare-mely-ficarazzi
- **sito:** https://casadelmaremely.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=4096118161687854071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-mare-mely-ficarazzi.it.html

### 15. La Martinica Casa Vacanze
- **id:** `3dd98f9c-c778-4564-951a-3bf3d1cbe2fd`
- **source:** onboarding
- **slug:** `la-martinica-casa-vacanze-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Via Marco Polo, 1, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-martinica-casa-vacanze-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8646425386881189620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-martinica-casa-vacanze-ficarazzi.it.html

### 16. La Martinica Srl
- **id:** `d71c6d9c-1392-4123-9879-52908473798f`
- **source:** onboarding
- **slug:** `la-martinica-srl-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Viale Europa, 9, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-martinica-srl-ficarazzi
- **sito:** http://www.lamartinica.it/
- **Google Maps:** https://maps.google.com/?cid=10707637032697604712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-martinica-srl-ficarazzi.it.html

### 17. M’ama apartment
- **id:** `f2a7910d-d620-461d-af9b-5b24ed96d13f`
- **source:** onboarding
- **slug:** `m-ama-apartment-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Corso Umberto I, 527, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-ama-apartment-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1027080525219475153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-ama-apartment-ficarazzi.it.html

### 18. Villa Flavia Eco B&B
- **id:** `cad2a843-472e-4106-88fc-c3868b596a9b`
- **source:** onboarding
- **slug:** `villa-flavia-eco-b-b-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Contrada Urio, 13, 90017 Capo Zafferano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-flavia-eco-b-b-ficarazzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2941948112550721321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-flavia-eco-b-b-ficarazzi.it.html

### 19. VILLA HEMINGWAY - LA CASA DI LEONARDO E LA CASA DI ALESSIA
- **id:** `087ac1f6-7972-45fe-9722-eeedfdab3de0`
- **source:** onboarding
- **slug:** `villa-hemingway-la-casa-di-leonardo-e-la-casa-di-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** Viale Europa, 29 B, 90010 Ficarazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-hemingway-la-casa-di-leonardo-e-la-casa-di-ficarazzi
- **sito:** https://airbnb.it/h/villahemingway-lacasadiaalessia
- **Google Maps:** https://maps.google.com/?cid=17077005422325377990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-hemingway-la-casa-di-leonardo-e-la-casa-di-ficarazzi.it.html

### 20. Villetta Ficarazzi
- **id:** `4a175e5d-c5fd-4797-80ee-f9c7b3d3a3e3`
- **source:** onboarding
- **slug:** `villetta-ficarazzi-ficarazzi`
- **città:** Ficarazzi
- **indirizzo:** 90010 Ficarazzi PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villetta-ficarazzi-ficarazzi
- **sito:** https://wonderfulitaly.eu/it/case/casa/villetta-ficarazzi-490961?utm_source=google&utm_medium=vacation_rentals
- **Google Maps:** https://maps.google.com/?cid=12398017154284275957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villetta-ficarazzi-ficarazzi.it.html

### 21. HOTEL LORY FICAROLO
- **id:** `d1175486-64ea-4116-a5bb-9a43dbe8c5c0`
- **source:** onboarding
- **slug:** `hotel-lory-ficarolo-ficarolo`
- **città:** Ficarolo
- **indirizzo:** Via delle Regioni, 880/a, 45036 Ficarolo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lory-ficarolo-ficarolo
- **sito:** http://www.hotel-lory.it/
- **Google Maps:** https://maps.google.com/?cid=8698617083363730905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lory-ficarolo-ficarolo.it.html

### 22. Antica Dimora Marinelli
- **id:** `739f4aab-a801-4f5d-b6db-8ad31d54dbe5`
- **source:** onboarding
- **slug:** `antica-dimora-marinelli-ficarra`
- **città:** Ficarra
- **indirizzo:** Via Garibaldi, 97, 98062 Ficarra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-marinelli-ficarra
- **sito:** http://anticadimoramarinelli.it/
- **Google Maps:** https://maps.google.com/?cid=12541490474088857501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-marinelli-ficarra.it.html

### 23. San Noto Antica residenza di caccia
- **id:** `8edffd4f-afd2-4829-b4ca-a6f813d09f4d`
- **source:** onboarding
- **slug:** `san-noto-antica-residenza-di-caccia-ficarra`
- **città:** Ficarra
- **indirizzo:** Contrada S. Noto, 11, 98062 Ficarra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-noto-antica-residenza-di-caccia-ficarra
- **sito:** http://www.sannoto.it/
- **Google Maps:** https://maps.google.com/?cid=4686724202094682245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-noto-antica-residenza-di-caccia-ficarra.it.html

### 24. Villa Ginevra
- **id:** `f3786aee-dadc-4cf4-856b-7ed9b8d9d30d`
- **source:** onboarding
- **slug:** `villa-ginevra-ficarra`
- **città:** Ficarra
- **indirizzo:** SP146, 98062 Ficarra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ginevra-ficarra
- **sito:** http://www.villaginevrahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16158030754452185209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ginevra-ficarra.it.html

### 25. Casale Il Ventaglio
- **id:** `dc24bde1-3140-4b84-8c3b-289acd0eca7d`
- **source:** onboarding
- **slug:** `casale-il-ventaglio-ficulle`
- **città:** Ficulle
- **indirizzo:** Strada Piani, 05016 Ficulle TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-il-ventaglio-ficulle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2837255110006831420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-il-ventaglio-ficulle.it.html

### 26. Albergo San Donnino Fidenza
- **id:** `a2fbba1a-63b0-4ad7-8c9c-f6c4e2b3a67d`
- **source:** onboarding
- **slug:** `albergo-san-donnino-fidenza-besenzone`
- **città:** Fidenza
- **indirizzo:** Via Agostino Berenini, 134, 43036 Fidenza PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-donnino-fidenza-besenzone
- **sito:** http://turismo.comune.parma.it/it/canali-tematici/ospitalita/dove-dormire/alberghi-1/albergo-san-donnino
- **Google Maps:** https://maps.google.com/?cid=13268120856469997308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-donnino-fidenza-besenzone.it.html

### 27. Belmond Villa San Michele
- **id:** `d9a18dac-2d80-4d8f-99cf-4f4d3e8ea6ff`
- **source:** onboarding
- **slug:** `belmond-villa-san-michele-fiesole`
- **città:** Fiesole
- **indirizzo:** Via Doccia, 4, 50014 Fiesole (FI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmond-villa-san-michele-fiesole
- **sito:** https://www.belmond.com/hotels/europe/italy/fiesole/belmond-villa-san-michele/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Belmond%20Villa%20San%20Michele%2043.805556%2011.296944
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmond-villa-san-michele-fiesole.it.html

### 28. Florence Country Relais
- **id:** `5bd6f0c6-1454-4655-9544-c9faeb3d8496`
- **source:** onboarding
- **slug:** `florence-country-relais-fiesole`
- **città:** Fiesole
- **indirizzo:** Pian di Mugnone, 2, 50014 Fiesole FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/florence-country-relais-fiesole
- **sito:** https://florencecountryrelais.vetrina-digitale.com/
- **Google Maps:** https://maps.google.com/?cid=6789653023407666955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/florence-country-relais-fiesole.it.html

### 29. Hotel Ristorante Magia del Brenta - Riviera del Brenta
- **id:** `8461f88c-ecdc-44cd-b130-eebed0de9fd6`
- **source:** onboarding
- **slug:** `hotel-ristorante-magia-del-brenta-riviera-del-br-fiesso-d-artico`
- **città:** Fiesso d'Artico
- **indirizzo:** Via Naviglio, 17, 30039 Fiesso d'Artico VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-magia-del-brenta-riviera-del-br-fiesso-d-artico
- **sito:** https://www.magiadelbrenta.com/
- **Google Maps:** https://maps.google.com/?cid=15579816018213247290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-magia-del-brenta-riviera-del-br-fiesso-d-artico.it.html

### 30. Park Hotel
- **id:** `0a2954ec-e8f1-467d-902e-be974b14ab48`
- **source:** onboarding
- **slug:** `park-hotel-figino-serenza`
- **città:** Figino Serenza
- **indirizzo:** Via XXV Aprile, 14, 22060 Figino Serenza CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-figino-serenza
- **sito:** http://www.hotelparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2561292845828279262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-figino-serenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
