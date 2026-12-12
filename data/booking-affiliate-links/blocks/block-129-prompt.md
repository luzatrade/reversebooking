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

## Batch 129 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel La Gondola
- **id:** `693b677e-bd35-4a66-bfdc-a8c6ab956156`
- **source:** onboarding
- **slug:** `hotel-la-gondola-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 57, 80072 Barano D'ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-gondola-barano-d-ischia
- **sito:** http://www.hotellagondola.it/
- **Google Maps:** https://maps.google.com/?cid=8759124835580118699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-gondola-barano-d-ischia.it.html

### 2. Hotel La Luna
- **id:** `a04b7856-6b56-46dc-a6fb-1763ed87a7d3`
- **source:** onboarding
- **slug:** `hotel-la-luna-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Provinciale, Via Croce Testaccio, 27, 80072 Barano D'ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-luna-barano-d-ischia
- **sito:** http://www.hotellalunaischia.it/
- **Google Maps:** https://maps.google.com/?cid=686959010689715601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-luna-barano-d-ischia.it.html

### 3. Hotel la Mandorla
- **id:** `19e5ca97-fa28-4172-a093-31d6411e4661`
- **source:** onboarding
- **slug:** `hotel-la-mandorla-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Provinciale Maronti, 57, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-mandorla-barano-d-ischia
- **sito:** https://www.hotel-lamandorla.it/
- **Google Maps:** https://maps.google.com/?cid=6965011668690683477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-mandorla-barano-d-ischia.it.html

### 4. Hotel Maronti
- **id:** `040a9ddd-a0e3-4cdc-8e20-44b6bae54842`
- **source:** onboarding
- **slug:** `hotel-maronti-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 18, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maronti-barano-d-ischia
- **sito:** https://www.hotelmaronti.it/
- **Google Maps:** https://maps.google.com/?cid=10653585425905392210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maronti-barano-d-ischia.it.html

### 5. Hotel Olmitello
- **id:** `89a916d3-0e7a-4b5f-b736-b80186f16a27`
- **source:** onboarding
- **slug:** `hotel-olmitello-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Spiaggia dei Maronti - Ischia, 80072 Barano D'ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olmitello-barano-d-ischia
- **sito:** http://www.hotelolmitello.it/
- **Google Maps:** https://maps.google.com/?cid=18145029786444188955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olmitello-barano-d-ischia.it.html

### 6. Hotel Parco Smeraldo Terme and Residence
- **id:** `63a78ea5-5610-4ec8-bfd6-06eef3cb4bda`
- **source:** onboarding
- **slug:** `hotel-parco-smeraldo-terme-and-residence-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 42, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-smeraldo-terme-and-residence-barano-d-ischia
- **sito:** http://www.hotelparcosmeraldo.com/
- **Google Maps:** https://maps.google.com/?cid=10705832402824403733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-smeraldo-terme-and-residence-barano-d-ischia.it.html

### 7. Hotel Regina Del Mare
- **id:** `e989040f-1969-433d-b5e5-97b2317d5146`
- **source:** onboarding
- **slug:** `hotel-regina-del-mare-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 70, 80070 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-del-mare-barano-d-ischia
- **sito:** http://www.reginadelmare.com/
- **Google Maps:** https://maps.google.com/?cid=10978510403950286644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-del-mare-barano-d-ischia.it.html

### 8. Hotel San Giorgio Terme
- **id:** `85c76fde-f001-46e9-bb27-210190a2cf7b`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-terme-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 42, 80077 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-terme-barano-d-ischia
- **sito:** https://www.hotelsangiorgio.com/
- **Google Maps:** https://maps.google.com/?cid=18134592644369069940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-terme-barano-d-ischia.it.html

### 9. Hotel Sunset Green Ischia
- **id:** `30ad9dfd-2ee8-4e07-9984-9e49df54acbd`
- **source:** onboarding
- **slug:** `hotel-sunset-green-ischia-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 58, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sunset-green-ischia-barano-d-ischia
- **sito:** https://www.hotelsunsetgreen.it/
- **Google Maps:** https://maps.google.com/?cid=14890637961210086465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sunset-green-ischia-barano-d-ischia.it.html

### 10. Hotel Terme Saint Raphael, Dimhotels
- **id:** `8cdf29b9-1c1a-45ff-a289-f4603c9dcfe3`
- **source:** onboarding
- **slug:** `hotel-terme-saint-raphael-dimhotels-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 5, 80072 Barano D'ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-saint-raphael-dimhotels-barano-d-ischia
- **sito:** https://www.hotelsaintraphaelischia.it/
- **Google Maps:** https://maps.google.com/?cid=9491845567481062162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-saint-raphael-dimhotels-barano-d-ischia.it.html

### 11. Hotel Villa al Mare
- **id:** `faf05d82-4f45-4da3-85e0-04d6c4903f2a`
- **source:** onboarding
- **slug:** `hotel-villa-al-mare-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 66, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-al-mare-barano-d-ischia
- **sito:** http://www.hotelvillaalmare.it/
- **Google Maps:** https://maps.google.com/?cid=8330576526121055211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-al-mare-barano-d-ischia.it.html

### 12. Hotel Villa Maria Sant'Angelo d'Ischia
- **id:** `5ff544ed-4db7-4091-8cec-97fc5c68a1a5`
- **source:** onboarding
- **slug:** `hotel-villa-maria-sant-angelo-d-ischia-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Quadro, 29, 80081 Sant'Angelo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-maria-sant-angelo-d-ischia-barano-d-ischia
- **sito:** https://www.villamariasantangelo.it/
- **Google Maps:** https://maps.google.com/?cid=13511376563881808626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-maria-sant-angelo-d-ischia-barano-d-ischia.it.html

### 13. Hotel Vittorio
- **id:** `5666b163-5a19-48ce-afc7-65db4d843bae`
- **source:** onboarding
- **slug:** `hotel-vittorio-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 166, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittorio-barano-d-ischia
- **sito:** https://www.hotelvittorio.com/
- **Google Maps:** https://maps.google.com/?cid=1115262508206842077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittorio-barano-d-ischia.it.html

### 14. Lemon Tree Rooms
- **id:** `79c39360-31f8-4f5c-b793-43e38a4b2aa4`
- **source:** onboarding
- **slug:** `lemon-tree-rooms-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Corsa Regina Elena, 77, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lemon-tree-rooms-barano-d-ischia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2134367043181754808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lemon-tree-rooms-barano-d-ischia.it.html

### 15. B&B Cort di Quèla
- **id:** `1a6c19e8-703c-4e2b-b022-971a3ba69841`
- **source:** onboarding
- **slug:** `b-b-cort-di-quela-baranzate`
- **città:** Baranzate
- **indirizzo:** Via Alessandro Manzoni, 7, 20021 Baranzate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cort-di-quela-baranzate
- **sito:** https://beb.it/cortdiquela/it/
- **Google Maps:** https://maps.google.com/?cid=7406180096776823907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cort-di-quela-baranzate.it.html

### 16. FrenzHouse Baranzate
- **id:** `a0cfefee-5718-4e8f-8df5-47dc0915733a`
- **source:** onboarding
- **slug:** `frenzhouse-baranzate-baranzate`
- **città:** Baranzate
- **indirizzo:** Via Nazario Sauro, 132, 20021 Baranzate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/frenzhouse-baranzate-baranzate
- **sito:** https://www.booking.com/hotel/it/frenzhouse-baranzate.it.html?label=gen173nr-1FCAsocUIUZnJlbnpob3VzZS1iYXJhbnphdGVIFFgEaHGIAQGYARS4ARjIAQzYAQHoAQH4AQOIAgGoAgS4Atu7l6AGwAIB0gIkNDA1ZDdjM2EtZDUyNC00NDQ4LWI2YjctMTNhYzk1YjAzOThi2AIF4AIB&sid=c37b9cd8b174baf48b907f53e20929ad&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=9901292987755322269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/frenzhouse-baranzate-baranzate.it.html

### 17. Hotel Forum
- **id:** `f2653840-9e0d-4b79-88a6-693a72359992`
- **source:** onboarding
- **slug:** `hotel-forum-baranzate`
- **città:** Baranzate
- **indirizzo:** Via Fiume, 7, 20021 Baranzate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-forum-baranzate
- **sito:** http://www.hotelforummilano.it/
- **Google Maps:** https://maps.google.com/?cid=16234431210150875331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-forum-baranzate.it.html

### 18. Phi Hotel Milano
- **id:** `eb81d08d-d4bd-4334-ba84-d285c61186bf`
- **source:** onboarding
- **slug:** `phi-hotel-milano-baranzate`
- **città:** Baranzate
- **indirizzo:** Via Falzarego, 1, 20021 Baranzate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-milano-baranzate
- **sito:** http://www.phihotelmilano.com/
- **Google Maps:** https://maps.google.com/?cid=17482967317299488508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-milano-baranzate.it.html

### 19. B&B Orchidea
- **id:** `6106821e-7aba-4782-b817-bf6745e4aaaa`
- **source:** onboarding
- **slug:** `b-b-orchidea-barasso`
- **città:** Barasso
- **indirizzo:** Via del Colle, 25, 21020 Barasso VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-orchidea-barasso
- **sito:** https://www.booking.com/hotel/it/b-amp-b-orchidea-barasso.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=5459145487404150562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-orchidea-barasso.it.html

### 20. Los Perros Hermanos
- **id:** `6cc19368-cb43-404a-a6e3-25258e431c65`
- **source:** onboarding
- **slug:** `los-perros-hermanos-barasso`
- **città:** Barasso
- **indirizzo:** Via Luigi Galvani, 16, 21028 Villaggio Ignis VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/los-perros-hermanos-barasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15668040703992774676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/los-perros-hermanos-barasso.it.html

### 21. Agriturismo La Cantina
- **id:** `015a3ee2-797b-4a66-b298-01faf03c4094`
- **source:** onboarding
- **slug:** `agriturismo-la-cantina-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** Via Chiesa, 54, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cantina-baratili-san-pietro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17525705786304718083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cantina-baratili-san-pietro.it.html

### 22. Agriturismo S'Omu
- **id:** `6e9db698-be15-4fc4-b110-a315cd6a2719`
- **source:** onboarding
- **slug:** `agriturismo-s-omu-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** Via Roma, 49-51, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-omu-baratili-san-pietro
- **sito:** https://www.agriturismosomu.com/
- **Google Maps:** https://maps.google.com/?cid=18038810750079721195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-omu-baratili-san-pietro.it.html

### 23. Agriturismo Sa Pramma
- **id:** `6d9f7494-d9af-44a5-be9f-1a2c8445f7e7`
- **source:** onboarding
- **slug:** `agriturismo-sa-pramma-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** Via Chiesa, 49, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-pramma-baratili-san-pietro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17751787064926861883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-pramma-baratili-san-pietro.it.html

### 24. B&B Marino E Lily
- **id:** `0f67f95f-ad32-44b4-97b0-b1ed018d6931`
- **source:** onboarding
- **slug:** `b-b-marino-e-lily-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** Via Grazia Deledda, 26, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marino-e-lily-baratili-san-pietro
- **sito:** http://bnbmarinoelily.com.es/
- **Google Maps:** https://maps.google.com/?cid=17028504647002980038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marino-e-lily-baratili-san-pietro.it.html

### 25. Il Giglio
- **id:** `55b498d6-2f5b-4dd0-bd65-a0db6bed44a4`
- **source:** onboarding
- **slug:** `il-giglio-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** SP9, 09170 Massama OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-baratili-san-pietro
- **sito:** https://www.agriturismoilgiglio.com/
- **Google Maps:** https://maps.google.com/?cid=6762694625567866963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-baratili-san-pietro.it.html

### 26. La Casa di Desideria
- **id:** `f78ee816-c06d-48e5-842b-fc5cd0be6af3`
- **source:** onboarding
- **slug:** `la-casa-di-desideria-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** Via S. Pietro, 6, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-desideria-baratili-san-pietro
- **sito:** https://www.hotel-sardegna24.it/la-casa-di-desideria/
- **Google Maps:** https://maps.google.com/?cid=7200411479993792452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-desideria-baratili-san-pietro.it.html

### 27. Sa Doa
- **id:** `58b856bf-49c3-4fbf-bd36-e4b238780b87`
- **source:** onboarding
- **slug:** `sa-doa-baratili-san-pietro`
- **città:** Baratili San Pietro
- **indirizzo:** via Sebastiano Satta, Via Alessandro Manzoni, 3, 09070 Baratili San Pietro OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-doa-baratili-san-pietro
- **sito:** https://www.hotel-sardegna24.it/sa-doa/
- **Google Maps:** https://maps.google.com/?cid=5566887792269685117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-doa-baratili-san-pietro.it.html

### 28. Best Western Plus Hotel Le Rondini
- **id:** `147dc582-98ce-4c8e-981e-b6bce4c9cb78`
- **source:** onboarding
- **slug:** `best-western-plus-hotel-le-rondini-barbania`
- **città:** Barbania
- **indirizzo:** Via Parrocchia, 5, 10070 San Francesco Al Campo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-hotel-le-rondini-barbania
- **sito:** http://www.hotellerondini.it/
- **Google Maps:** https://maps.google.com/?cid=13110420637768461848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-hotel-le-rondini-barbania.it.html

### 29. Anna Rita B&B
- **id:** `80d78773-86c6-42b7-9fb7-344fb872adeb`
- **source:** onboarding
- **slug:** `anna-rita-b-b-barbara`
- **città:** Barbara
- **indirizzo:** Via II Giugno, 23, 60031 Moie AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anna-rita-b-b-barbara
- **sito:** https://annarita.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=5923279825232311176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anna-rita-b-b-barbara.it.html

### 30. Il Pozzo di Vivalpa
- **id:** `32893a90-b1b1-4ded-a459-2be03611901b`
- **source:** onboarding
- **slug:** `il-pozzo-di-vivalpa-barbara`
- **città:** Barbara
- **indirizzo:** Via S. Sebastiano, 6, 60030 Serra de' Conti AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pozzo-di-vivalpa-barbara
- **sito:** http://www.ilpozzodivivalpa.com/
- **Google Maps:** https://maps.google.com/?cid=3481708540815332360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pozzo-di-vivalpa-barbara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
