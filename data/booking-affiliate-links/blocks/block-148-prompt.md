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

## Batch 148 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Issicoro
- **id:** `9719f022-7523-4e3f-8f8b-04fe8b4d49b2`
- **source:** onboarding
- **slug:** `b-b-issicoro-baunei`
- **città:** Baunei
- **indirizzo:** Via Bitzicoro, 30, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-issicoro-baunei
- **sito:** http://www.bbissicoro.it/
- **Google Maps:** https://maps.google.com/?cid=11236473009289873668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-issicoro-baunei.it.html

### 2. B&B Selvaggio Blu
- **id:** `6b189456-a197-40b6-8e4a-09691d18b0d1`
- **source:** onboarding
- **slug:** `b-b-selvaggio-blu-baunei`
- **città:** Baunei
- **indirizzo:** Via Galileo Galilei, 23, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-selvaggio-blu-baunei
- **sito:** http://www.bbselvaggioblu.com/
- **Google Maps:** https://maps.google.com/?cid=12330178068381572482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-selvaggio-blu-baunei.it.html

### 3. bedandclimbing
- **id:** `0179f912-564c-4dba-a72a-dac7efc6d235`
- **source:** onboarding
- **slug:** `bedandclimbing-baunei`
- **città:** Baunei
- **indirizzo:** Via Giuseppe Garibaldi, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedandclimbing-baunei
- **sito:** http://www.bedandclimbing.it/
- **Google Maps:** https://maps.google.com/?cid=13482165404599030191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedandclimbing-baunei.it.html

### 4. Drommire In Plassa E Clesia
- **id:** `55ebbaf4-dc6b-41bd-9621-6ec982412d90`
- **source:** onboarding
- **slug:** `drommire-in-plassa-e-clesia-baunei`
- **città:** Baunei
- **indirizzo:** Piazza Indipendenza, 1, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/drommire-in-plassa-e-clesia-baunei
- **sito:** https://guestarea.eu/drommire-in-plassa-e-clesia-baunei
- **Google Maps:** https://maps.google.com/?cid=9676325382305276555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/drommire-in-plassa-e-clesia-baunei.it.html

### 5. Elune B&B
- **id:** `0f9866c1-6910-41ef-bd92-9c8732be80c9`
- **source:** onboarding
- **slug:** `elune-b-b-baunei`
- **città:** Baunei
- **indirizzo:** Via Roma, 52, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elune-b-b-baunei
- **sito:** https://www.elunebb.it/
- **Google Maps:** https://maps.google.com/?cid=514175707922816617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elune-b-b-baunei.it.html

### 6. Giaminera Rooms & Art Studio
- **id:** `f18f568b-0d79-4bc4-856f-5fe1fe446140`
- **source:** onboarding
- **slug:** `giaminera-rooms-art-studio-baunei`
- **città:** Baunei
- **indirizzo:** Via S. Pietro, 12, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giaminera-rooms-art-studio-baunei
- **sito:** https://www.facebook.com/giaminerabbartstudio/
- **Google Maps:** https://maps.google.com/?cid=2919950976504674964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giaminera-rooms-art-studio-baunei.it.html

### 7. Goloritzè Room and Breakfast
- **id:** `724db3b7-258b-4a93-982a-3dac43aa0d5c`
- **source:** onboarding
- **slug:** `goloritze-room-and-breakfast-baunei`
- **città:** Baunei
- **indirizzo:** Via Orientale Sarda, 133, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/goloritze-room-and-breakfast-baunei
- **sito:** http://www.coopgoloritze.com/goloritze-room-and-breakfast/
- **Google Maps:** https://maps.google.com/?cid=10954311572029910292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/goloritze-room-and-breakfast-baunei.it.html

### 8. Hotel Agugliastra
- **id:** `983e8eeb-0860-492c-aa63-d2294500041e`
- **source:** onboarding
- **slug:** `hotel-agugliastra-baunei`
- **città:** Baunei
- **indirizzo:** Piazza Principessa di Navarra, 27, 08040 Santa Maria Navarrese OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agugliastra-baunei
- **sito:** http://www.hotelagugliastra.it/
- **Google Maps:** https://maps.google.com/?cid=766525537918861001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agugliastra-baunei.it.html

### 9. Hotel Bia Maore
- **id:** `3cea24cc-0949-4cbd-98f1-18bab7062ee1`
- **source:** onboarding
- **slug:** `hotel-bia-maore-baunei`
- **città:** Baunei
- **indirizzo:** Via S. Pietro, 19, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bia-maore-baunei
- **sito:** http://www.biamaore.it/
- **Google Maps:** https://maps.google.com/?cid=2457707745070331292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bia-maore-baunei.it.html

### 10. Hotel Goloritzè
- **id:** `b68cea70-98b9-4072-bd01-b6ab7e140381`
- **source:** onboarding
- **slug:** `hotel-goloritze-baunei`
- **città:** Baunei
- **indirizzo:** Via Dante Alighieri, 7, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-goloritze-baunei
- **sito:** http://www.hotelgoloritze.it/
- **Google Maps:** https://maps.google.com/?cid=17380852310418590943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-goloritze-baunei.it.html

### 11. Hotel Nicoletta
- **id:** `f10ace72-4162-4345-b360-69a1c9a10323`
- **source:** onboarding
- **slug:** `hotel-nicoletta-baunei`
- **città:** Baunei
- **indirizzo:** Via Lungomare, 08040 Santa Maria Navarrese OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nicoletta-baunei
- **sito:** http://www.hotelnicoletta.info/
- **Google Maps:** https://maps.google.com/?cid=16962511849929722243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nicoletta-baunei.it.html

### 12. Hotel Plammas
- **id:** `1dbb1f5f-9af2-40d3-a5e3-14bed11e8fbe`
- **source:** onboarding
- **slug:** `hotel-plammas-baunei`
- **città:** Baunei
- **indirizzo:** Viale Plammas, 59, 08040 Santa Maria Navarrese OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plammas-baunei
- **sito:** https://www.hotelplammas.com/
- **Google Maps:** https://maps.google.com/?cid=15116976578836812158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plammas-baunei.it.html

### 13. Hotel Santa Maria
- **id:** `9cb2bf6c-4c5b-4186-88b2-d09c40040f23`
- **source:** onboarding
- **slug:** `hotel-santa-maria-baunei`
- **città:** Baunei
- **indirizzo:** Viale Plammas, 30, 08040 Santa Maria Navarrese OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-maria-baunei
- **sito:** http://www.albergosantamaria.it/
- **Google Maps:** https://maps.google.com/?cid=12072487753473547002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-maria-baunei.it.html

### 14. Lanthia Resort
- **id:** `053d7e40-b298-415c-aaff-96443b836a91`
- **source:** onboarding
- **slug:** `lanthia-resort-baunei`
- **città:** Baunei
- **indirizzo:** Via Lungomare, 08040 Santa Maria Navarrese OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lanthia-resort-baunei
- **sito:** http://www.lanthiaresort.com/
- **Google Maps:** https://maps.google.com/?cid=1137099603557274273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lanthia-resort-baunei.it.html

### 15. Monte Forru Bedrooms
- **id:** `819c1fb9-cd88-4287-acbf-0fa5ace72c11`
- **source:** onboarding
- **slug:** `monte-forru-bedrooms-baunei`
- **città:** Baunei
- **indirizzo:** Via Canonico Sanna, 14, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-forru-bedrooms-baunei
- **sito:** https://www.monteforru.it/
- **Google Maps:** https://maps.google.com/?cid=15818302726590856735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-forru-bedrooms-baunei.it.html

### 16. Sa Domm'e Galleria
- **id:** `db3de045-828c-4637-9aa8-46e602d20ebb`
- **source:** onboarding
- **slug:** `sa-domm-e-galleria-baunei`
- **città:** Baunei
- **indirizzo:** 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-domm-e-galleria-baunei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9648380565749942087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-domm-e-galleria-baunei.it.html

### 17. Steddueoro
- **id:** `cae25797-b32e-4e36-bf3f-57c04703c5d2`
- **source:** onboarding
- **slug:** `steddueoro-baunei`
- **città:** Baunei
- **indirizzo:** Via Mentana, 44, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/steddueoro-baunei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3678677001426167507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/steddueoro-baunei.it.html

### 18. Tarsis Guest House
- **id:** `96fd9db2-b099-463e-b6ff-0c68df4baef7`
- **source:** onboarding
- **slug:** `tarsis-guest-house-baunei`
- **città:** Baunei
- **indirizzo:** Via della Pineta, 1, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tarsis-guest-house-baunei
- **sito:** https://www.tarsisguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=12048564288119496131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tarsis-guest-house-baunei.it.html

### 19. Via Roma Charming Rooms
- **id:** `644e99c8-bed0-4e25-b4ef-0421d95c1e6d`
- **source:** onboarding
- **slug:** `via-roma-charming-rooms-baunei`
- **città:** Baunei
- **indirizzo:** Via Roma, 91, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-roma-charming-rooms-baunei
- **sito:** http://www.viaromarooms.it/
- **Google Maps:** https://maps.google.com/?cid=9108117868240341963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-roma-charming-rooms-baunei.it.html

### 20. B&B Ori Villa Oriana
- **id:** `3e3a5a4c-c085-4d16-8b38-2ecb2b2ca175`
- **source:** onboarding
- **slug:** `b-b-ori-villa-oriana-baveno`
- **città:** Baveno
- **indirizzo:** Via Due Riviere, 83, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ori-villa-oriana-baveno
- **sito:** https://www.bborivillaoriana.it/
- **Google Maps:** https://maps.google.com/?cid=10190131730317864841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ori-villa-oriana-baveno.it.html

### 21. Grand Hotel Dino
- **id:** `2585bd32-22ec-4fde-a97f-12c14e9f7506`
- **source:** onboarding
- **slug:** `grand-hotel-dino-baveno`
- **città:** Baveno
- **indirizzo:** Corso Giuseppe Garibaldi, 20, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-dino-baveno
- **sito:** http://grandhoteldino.com/
- **Google Maps:** https://maps.google.com/?cid=8507038377945443497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-dino-baveno.it.html

### 22. Hotel Al Campanile - Baveno
- **id:** `b6db23a3-4ae0-4c50-af4c-d45e265bc261`
- **source:** onboarding
- **slug:** `hotel-al-campanile-baveno-baveno`
- **città:** Baveno
- **indirizzo:** Via Antonio Gramsci, 3, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-campanile-baveno-baveno
- **sito:** https://www.hotelalcampanile.it/
- **Google Maps:** https://maps.google.com/?cid=7641841952919377155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-campanile-baveno-baveno.it.html

### 23. Hotel Alpi
- **id:** `64319f8d-ebc2-4ce5-ad79-1ac5e0fb88bf`
- **source:** onboarding
- **slug:** `hotel-alpi-baveno`
- **città:** Baveno
- **indirizzo:** Via Oltrefiume, 1, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpi-baveno
- **sito:** http://www.hotelalpi.biz/
- **Google Maps:** https://maps.google.com/?cid=6611653318819154676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpi-baveno.it.html

### 24. Hotel Azalea
- **id:** `779c21b3-ee1e-42b6-9ccd-ae479cf7ab46`
- **source:** onboarding
- **slug:** `hotel-azalea-baveno`
- **città:** Baveno
- **indirizzo:** Via Domo, 6, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-azalea-baveno
- **sito:** http://www.azaleahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6288334134543679500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-azalea-baveno.it.html

### 25. Hotel Carillon
- **id:** `c2fcd7e5-021e-4fec-99ed-6fc210ec2651`
- **source:** onboarding
- **slug:** `hotel-carillon-baveno`
- **città:** Baveno
- **indirizzo:** Str. Nazionale del Sempione, 2, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carillon-baveno
- **sito:** https://www.hotelcarillon.it/
- **Google Maps:** https://maps.google.com/?cid=16988893627241185303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carillon-baveno.it.html

### 26. Hotel Rigoli
- **id:** `6acf806e-bbd7-4914-97d8-414dc1caa139`
- **source:** onboarding
- **slug:** `hotel-rigoli-baveno`
- **città:** Baveno
- **indirizzo:** Via Piave, 48, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rigoli-baveno
- **sito:** http://www.hotelrigoli.com/
- **Google Maps:** https://maps.google.com/?cid=4297301304086292019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rigoli-baveno.it.html

### 27. Hotel Ristorante Romagna
- **id:** `d2a1fd21-4dfa-41d2-a269-98b348e19f1c`
- **source:** onboarding
- **slug:** `hotel-ristorante-romagna-baveno`
- **città:** Baveno
- **indirizzo:** Via Sempione, 21, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-romagna-baveno
- **sito:** https://hotelromagnalagomaggiore.it/
- **Google Maps:** https://maps.google.com/?cid=6005580229028049307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-romagna-baveno.it.html

### 28. Hotel Rosa
- **id:** `01808e10-e7ca-43f1-a242-5fb930e01bad`
- **source:** onboarding
- **slug:** `hotel-rosa-baveno`
- **città:** Baveno
- **indirizzo:** Via Monte Grappa, 29, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosa-baveno
- **sito:** http://www.hotelrosabaveno.it/
- **Google Maps:** https://maps.google.com/?cid=4250266670252074304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosa-baveno.it.html

### 29. Hotel Simplon
- **id:** `5475097e-9564-4f6f-8185-c5ccf7a0bbbc`
- **source:** onboarding
- **slug:** `hotel-simplon-baveno`
- **città:** Baveno
- **indirizzo:** Corso Giuseppe Garibaldi, 52, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-simplon-baveno
- **sito:** http://www.zaccherahotels.com/
- **Google Maps:** https://maps.google.com/?cid=6466095801152363225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-simplon-baveno.it.html

### 30. Hotel Splendid
- **id:** `c7e3c423-efac-4155-8fb8-f2291797cbc1`
- **source:** onboarding
- **slug:** `hotel-splendid-baveno`
- **città:** Baveno
- **indirizzo:** Str. Nazionale del Sempione, 12, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-splendid-baveno
- **sito:** http://www.zaccherahotels.com/
- **Google Maps:** https://maps.google.com/?cid=12677764930062982405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-splendid-baveno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
