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

## Batch 362 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Terrazzani Suite
- **id:** `d21c06ae-20c1-45ea-81be-b0e808c3ae30`
- **source:** onboarding
- **slug:** `terrazzani-suite-comiso`
- **città:** Comiso
- **indirizzo:** Via Matrice, 24, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazzani-suite-comiso
- **sito:** http://www.terrazzanisuite.com/
- **Google Maps:** https://maps.google.com/?cid=3976066954016746312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazzani-suite-comiso.it.html

### 2. Thomas'home Comiso
- **id:** `42896a82-06e4-4cfb-9a83-476827a25e12`
- **source:** onboarding
- **slug:** `thomas-home-comiso-comiso`
- **città:** Comiso
- **indirizzo:** Via Spallanzani, 66, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thomas-home-comiso-comiso
- **sito:** http://comiso.com.es/
- **Google Maps:** https://maps.google.com/?cid=4587197186350427187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thomas-home-comiso-comiso.it.html

### 3. Villa Orchidea
- **id:** `fb406e24-8805-48c4-85e9-1edd2bbd0794`
- **source:** onboarding
- **slug:** `villa-orchidea-comiso`
- **città:** Comiso
- **indirizzo:** Contrada Boscorotondo, SP5, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-orchidea-comiso
- **sito:** https://www.villaorchidea.it/
- **Google Maps:** https://maps.google.com/?cid=13890263394521460684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-orchidea-comiso.it.html

### 4. Yhomisus
- **id:** `4c6f4f57-5af7-4968-a7c5-e26a66792ff9`
- **source:** onboarding
- **slug:** `yhomisus-comiso`
- **città:** Comiso
- **indirizzo:** Via Papa Giovanni XXIII, 75, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yhomisus-comiso
- **sito:** https://yhomisus.it/
- **Google Maps:** https://maps.google.com/?cid=14449898183083298694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yhomisus-comiso.it.html

### 5. B&B Holiday Home Zolfare
- **id:** `7ff04dce-be24-4a57-adca-a45aafe606c3`
- **source:** onboarding
- **slug:** `b-b-holiday-home-zolfare-comitini`
- **città:** Comitini
- **indirizzo:** Via Vittorio Emanuele II, 90, 92020 Comitini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-holiday-home-zolfare-comitini
- **sito:** https://admin.booking.com/hotel/hoteladmin/extranet_ng/manage/home.html?hotel_id=5047068&lang=it&hotel_account_id=2684904&ses=1b35bd7063f2fc9b34f12f6b71c19f56
- **Google Maps:** https://maps.google.com/?cid=15774265064959999815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-holiday-home-zolfare-comitini.it.html

### 6. holiday home
- **id:** `a16cf0b5-3891-4307-87c9-26909d416aa9`
- **source:** onboarding
- **slug:** `holiday-home-comitini`
- **città:** Comitini
- **indirizzo:** Via Andrea Costa, 90, 92020 Comitini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-home-comitini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17970027385200297724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-home-comitini.it.html

### 7. Sulfurea B&B ***
- **id:** `daa94599-e437-41ac-8bc0-13cab2868d70`
- **source:** onboarding
- **slug:** `sulfurea-b-b-comitini`
- **città:** Comitini
- **indirizzo:** Via Apollo XI, 52, 92020 Comitini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sulfurea-b-b-comitini
- **sito:** https://sulfurea.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=15229057734989655289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sulfurea-b-b-comitini.it.html

### 8. Alessia’s Place
- **id:** `252255e7-f176-46d9-a176-e9f6f6ed9240`
- **source:** onboarding
- **slug:** `alessia-s-place-como`
- **città:** Como
- **indirizzo:** Via Giuseppe Garibaldi, 24, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alessia-s-place-como
- **sito:** http://www.alessiasplace.com/
- **Google Maps:** https://maps.google.com/?cid=10781736116412931539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alessia-s-place-como.it.html

### 9. B&B Como A casa di Maria
- **id:** `38e03185-202b-4494-a078-afb2db2f0c8b`
- **source:** onboarding
- **slug:** `b-b-como-a-casa-di-maria-como`
- **città:** Como
- **indirizzo:** Largo G. Silo, 15, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-como-a-casa-di-maria-como
- **sito:** http://caclerici.it/
- **Google Maps:** https://maps.google.com/?cid=14912990904967049312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-como-a-casa-di-maria-como.it.html

### 10. B&B Confine
- **id:** `241b62de-db9d-439c-837d-c16cfa922c86`
- **source:** onboarding
- **slug:** `b-b-confine-como`
- **città:** Como
- **indirizzo:** Via Mario Bertolone, 9, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-confine-como
- **sito:** https://bebconfine.com/
- **Google Maps:** https://maps.google.com/?cid=437145927989230000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-confine-como.it.html

### 11. B&B Convento Sant'Antonio
- **id:** `7f770633-d086-4be5-8f59-ca08989e6948`
- **source:** onboarding
- **slug:** `b-b-convento-sant-antonio-como`
- **città:** Como
- **indirizzo:** Via Rezzonico, 23, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-convento-sant-antonio-como
- **sito:** https://conventosantantonio.it/en
- **Google Maps:** https://maps.google.com/?cid=14407959862002621577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-convento-sant-antonio-como.it.html

### 12. B&B HOTEL Como Baradello
- **id:** `f1be54bd-3cc9-4b92-aecc-68fba44dda75`
- **source:** onboarding
- **slug:** `b-b-hotel-como-baradello-como`
- **città:** Como
- **indirizzo:** Piazzale Camerlata, 9/a, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-como-baradello-como
- **sito:** https://www.hotel-bb.com/it/hotel/como-baradello
- **Google Maps:** https://maps.google.com/?cid=8335882630871605884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-como-baradello-como.it.html

### 13. B&B HOTEL Como Camerlata
- **id:** `1db6fcc2-2df3-45de-8d79-76b2f3404574`
- **source:** onboarding
- **slug:** `b-b-hotel-como-camerlata-como`
- **città:** Como
- **indirizzo:** Via Pasquale Paoli, 21, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-como-camerlata-como
- **sito:** https://www.hotel-bb.com/it/hotel/como-camerlata?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=6433973141993775521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-como-camerlata-como.it.html

### 14. B&B La Canarina
- **id:** `4e24ed6d-c718-4c50-a8e2-8e43967f47d7`
- **source:** onboarding
- **slug:** `b-b-la-canarina-como`
- **città:** Como
- **indirizzo:** Via Alessandro Manzoni, 22, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-canarina-como
- **sito:** http://www.bed-and-breakfast-como.it/
- **Google Maps:** https://maps.google.com/?cid=16460519688940363783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-canarina-como.it.html

### 15. B&B La Darsena
- **id:** `0dcabae6-d809-4541-b29b-fc5ea9a17444`
- **source:** onboarding
- **slug:** `b-b-la-darsena-como`
- **città:** Como
- **indirizzo:** Piazza Roma, 14, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-darsena-como
- **sito:** https://www.bed-and-breakfast.it/it/booking/lombardia/la-darsena-como/7248?utm_source=google&hotelid=6104&checkin=2024-03-01&checkout=2024-03-03&ospiti=2&roomid=31436
- **Google Maps:** https://maps.google.com/?cid=15456612347797447104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-darsena-como.it.html

### 16. B&B Residenza Cavour
- **id:** `e4bb4cb5-a010-4cc9-94f2-20cb3ffafecf`
- **source:** onboarding
- **slug:** `b-b-residenza-cavour-como`
- **città:** Como
- **indirizzo:** Via Caio Plinio Secondo, 3, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-cavour-como
- **sito:** http://www.residenzacavour.it/
- **Google Maps:** https://maps.google.com/?cid=13577115390756627310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-cavour-como.it.html

### 17. B&B Villa Olmo
- **id:** `b2f35d6d-afef-4f49-a3df-e773cf8cd67f`
- **source:** onboarding
- **slug:** `b-b-villa-olmo-como`
- **città:** Como
- **indirizzo:** Via Ludovico Zamenhof, 4, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-olmo-como
- **sito:** https://www.bbvillaolmo.com/
- **Google Maps:** https://maps.google.com/?cid=3149161372238915288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-olmo-como.it.html

### 18. B&B Vista Lago
- **id:** `1da34a5c-16ab-481e-ba3d-da27bc10fbc5`
- **source:** onboarding
- **slug:** `b-b-vista-lago-como`
- **città:** Como
- **indirizzo:** Via Massardi Francesco, 28, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vista-lago-como
- **sito:** https://www.bbvistalago.it/
- **Google Maps:** https://maps.google.com/?cid=3685308900923271345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vista-lago-como.it.html

### 19. Bed & Breakfast Brenna
- **id:** `308767a5-4a67-4e4b-9b8b-296928886863`
- **source:** onboarding
- **slug:** `bed-breakfast-brenna-como`
- **città:** Como
- **indirizzo:** Via Cardano, 77, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-brenna-como
- **sito:** https://bed-breakfast-brenna.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=2287237414222255935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-brenna-como.it.html

### 20. Bed and Breakfast Storico
- **id:** `c3f1c7da-c1ed-449e-8fa5-b18f98153388`
- **source:** onboarding
- **slug:** `bed-and-breakfast-storico-como`
- **città:** Como
- **indirizzo:** Via Giovio, 28, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-storico-como
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13753199452581585292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-storico-como.it.html

### 21. Civico29 rooms&breakfast
- **id:** `e969cc5a-86ce-4535-9578-e78c9eb1d9c5`
- **source:** onboarding
- **slug:** `civico29-rooms-breakfast-como`
- **città:** Como
- **indirizzo:** Via Giuseppe Brambilla, 29, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico29-rooms-breakfast-como
- **sito:** http://www.civico29como.it/
- **Google Maps:** https://maps.google.com/?cid=12743380524183132063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico29-rooms-breakfast-como.it.html

### 22. Como 3 B&B
- **id:** `5097c57b-aa6c-48ff-ab9c-adffec3f58d1`
- **source:** onboarding
- **slug:** `como-3-b-b-como`
- **città:** Como
- **indirizzo:** Via Tettamanti Battista, 14, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-3-b-b-como
- **sito:** https://como3bandb.top/
- **Google Maps:** https://maps.google.com/?cid=10405077373724363217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-3-b-b-como.it.html

### 23. Como Luxury Rooms
- **id:** `6ec9365b-31df-4757-ae36-9eb10b0e191e`
- **source:** onboarding
- **slug:** `como-luxury-rooms-como`
- **città:** Como
- **indirizzo:** Via Bernardino Luini, 7, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-luxury-rooms-como
- **sito:** http://www.comoluxuryrooms.com/
- **Google Maps:** https://maps.google.com/?cid=15077378058732115965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-luxury-rooms-como.it.html

### 24. Convo Al Lago
- **id:** `0790a1d3-689a-4b49-89f6-b18dae192236`
- **source:** onboarding
- **slug:** `convo-al-lago-como`
- **città:** Como
- **indirizzo:** Via Benedetto e Antonio Maria Crespi, 4, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convo-al-lago-como
- **sito:** https://hotels.cloudbeds.com/reservation/7tvNmb
- **Google Maps:** https://maps.google.com/?cid=3920862690240933206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convo-al-lago-como.it.html

### 25. Downtown Rooms
- **id:** `bb1c22aa-bc37-4639-9507-33b2b8290e9c`
- **source:** onboarding
- **slug:** `downtown-rooms-como`
- **città:** Como
- **indirizzo:** Via Giuseppe Brambilla, 35, 22100 Como CO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/downtown-rooms-como
- **sito:** http://www.comolakeholidayhome.com/
- **Google Maps:** https://maps.google.com/?cid=1739517711442966850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/downtown-rooms-como.it.html

### 26. Hotel Marco'S
- **id:** `4a16e0cb-4d80-4b73-9b57-f2fb166c60e4`
- **source:** onboarding
- **slug:** `hotel-marco-s-como`
- **città:** Como
- **indirizzo:** Via Coloniola, 43, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marco-s-como
- **sito:** https://www.hotelmarcos.it/
- **Google Maps:** https://maps.google.com/?cid=7464046228033421060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marco-s-como.it.html

### 27. Hotel RossoVino
- **id:** `3e5e6857-2bc7-46ba-8edb-1e2a4ab6d789`
- **source:** onboarding
- **slug:** `hotel-rossovino-como`
- **città:** Como
- **indirizzo:** V.le Risorgimento, 18/A, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rossovino-como
- **sito:** http://www.hotelrossovino.it/
- **Google Maps:** https://maps.google.com/?cid=11340626871000494532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rossovino-como.it.html

### 28. Il Cortile B&B da Manu, Maggy & Hope
- **id:** `7a22ab78-066e-4e2b-b333-266d93d32db3`
- **source:** onboarding
- **slug:** `il-cortile-b-b-da-manu-maggy-hope-como`
- **città:** Como
- **indirizzo:** Via Buschi Attilio, 1, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-b-b-da-manu-maggy-hope-como
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12740587024065240064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-b-b-da-manu-maggy-hope-como.it.html

### 29. Il Melograno Holiday
- **id:** `4e4665d0-b486-4de3-8b77-d4591949a408`
- **source:** onboarding
- **slug:** `il-melograno-holiday-como`
- **città:** Como
- **indirizzo:** Via Giustizia e Libertà, 8, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-holiday-como
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14612557095864180168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-holiday-como.it.html

### 30. Il Vecchio Borgo
- **id:** `2da3a2d3-f6af-4e53-b422-2b7979ac71f4`
- **source:** onboarding
- **slug:** `il-vecchio-borgo-como`
- **città:** Como
- **indirizzo:** Piazza Giacomo Matteotti, 1, 22100 Como CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-borgo-como
- **sito:** http://www.ilvecchioborgorelais.it/
- **Google Maps:** https://maps.google.com/?cid=12789262024818309173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-borgo-como.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
