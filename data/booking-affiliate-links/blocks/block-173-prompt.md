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

## Batch 173 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Samarè Bisceglie
- **id:** `b961cd63-9a8c-4775-a41f-d2f660fb24a6`
- **source:** onboarding
- **slug:** `samare-bisceglie-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Sergio Sasso, 37, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/samare-bisceglie-bisceglie
- **sito:** https://www.samarebisceglie.it/
- **Google Maps:** https://maps.google.com/?cid=16754582069048222427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/samare-bisceglie-bisceglie.it.html

### 2. TerraCielo
- **id:** `3173b2e4-2542-4b9b-9003-479241555119`
- **source:** onboarding
- **slug:** `terracielo-bisceglie`
- **città:** Bisceglie
- **indirizzo:** via Arco Azzella, 6/8, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terracielo-bisceglie
- **sito:** http://terracielobnb.it/
- **Google Maps:** https://maps.google.com/?cid=18004857257185512489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terracielo-bisceglie.it.html

### 3. Torre Bianca Bisceglie B&B vicino al mare
- **id:** `d2061774-1242-4592-b856-da6bafe70b65`
- **source:** onboarding
- **slug:** `torre-bianca-bisceglie-b-b-vicino-al-mare-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Giovanni Bovio, 408, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-bianca-bisceglie-b-b-vicino-al-mare-bisceglie
- **sito:** https://torrebiancabisceglie.com/
- **Google Maps:** https://maps.google.com/?cid=663940655967073208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-bianca-bisceglie-b-b-vicino-al-mare-bisceglie.it.html

### 4. Torre Elisa - Luxury Room
- **id:** `ec5bcefe-8f2f-468b-b643-41096cb9ea62`
- **source:** onboarding
- **slug:** `torre-elisa-luxury-room-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Forno Nuovo, 15, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-elisa-luxury-room-bisceglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12756666271038899874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-elisa-luxury-room-bisceglie.it.html

### 5. Hotel gemma
- **id:** `e331b64d-24ad-4296-abf7-d59d7c6244af`
- **source:** onboarding
- **slug:** `hotel-gemma-bisegna`
- **città:** Bisegna
- **indirizzo:** Via Giuseppe Garibaldi, 52, 67050 Bisegna AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gemma-bisegna
- **sito:** http://www.hotel-gemma.it/
- **Google Maps:** https://maps.google.com/?cid=12156970623962944001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gemma-bisegna.it.html

### 6. VILLA PENSIERI Bed & Brekfast
- **id:** `daf3f887-93c3-4ffa-9754-5a92f5980185`
- **source:** onboarding
- **slug:** `villa-pensieri-bed-brekfast-bisenti`
- **città:** Bisenti
- **indirizzo:** strada, SP34b, 61, 64033 Bisenti TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pensieri-bed-brekfast-bisenti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12405563697161032639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pensieri-bed-brekfast-bisenti.it.html

### 7. Agriturismo Albachiara
- **id:** `ae15c711-d678-4130-b05f-9d22fc116a37`
- **source:** onboarding
- **slug:** `agriturismo-albachiara-bisignano`
- **città:** Bisignano
- **indirizzo:** Contrada Arena, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-albachiara-bisignano
- **sito:** https://www.facebook.com/agr.albachiara
- **Google Maps:** https://maps.google.com/?cid=14423933422342917139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-albachiara-bisignano.it.html

### 8. Best Western Premier Villa Fabiano Palace Hotel
- **id:** `34e7b72c-1d1a-4c43-8fcb-6eac5fa09b1c`
- **source:** onboarding
- **slug:** `best-western-premier-villa-fabiano-palace-hotel-bisignano`
- **città:** Bisignano
- **indirizzo:** Via C. Colombo, 70, 87036 Quattromiglia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-premier-villa-fabiano-palace-hotel-bisignano
- **sito:** https://www.villafabiano.it/
- **Google Maps:** https://maps.google.com/?cid=6997211112703092339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-premier-villa-fabiano-palace-hotel-bisignano.it.html

### 9. Foresteria di Serracavallo
- **id:** `1597306d-ae4d-423e-97ed-b8787d225c74`
- **source:** onboarding
- **slug:** `foresteria-di-serracavallo-bisignano`
- **città:** Bisignano
- **indirizzo:** Contrada Serracavallo, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-di-serracavallo-bisignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15495234634180029338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-di-serracavallo-bisignano.it.html

### 10. Gusto West
- **id:** `6211ec77-d193-48ee-8780-cd5cd42b7e55`
- **source:** onboarding
- **slug:** `gusto-west-bisignano`
- **città:** Bisignano
- **indirizzo:** Cittadella Mediocrati, Piazza C.A. Dalla Chiesa, 26, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gusto-west-bisignano
- **sito:** https://www.gustowest.it/
- **Google Maps:** https://maps.google.com/?cid=12207810501741503530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gusto-west-bisignano.it.html

### 11. kabbala club
- **id:** `b8f9bc39-90b4-47eb-a098-29e0cca5a1b0`
- **source:** onboarding
- **slug:** `kabbala-club-bisignano`
- **città:** Bisignano
- **indirizzo:** Via, 87010 Campo di Fieno CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kabbala-club-bisignano
- **sito:** http://bb-kabbala-club.com.es/
- **Google Maps:** https://maps.google.com/?cid=9105937784259208095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kabbala-club-bisignano.it.html

### 12. La collinettabeb
- **id:** `6b4af6b4-2ab6-4e05-9b04-e12c9080f54e`
- **source:** onboarding
- **slug:** `la-collinettabeb-bisignano`
- **città:** Bisignano
- **indirizzo:** Viale P. Piemonte, 157, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collinettabeb-bisignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2352595957684077609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collinettabeb-bisignano.it.html

### 13. Motel Kratos
- **id:** `7e8b2c39-85b8-4a6b-9126-51a04d134980`
- **source:** onboarding
- **slug:** `motel-kratos-bisignano`
- **città:** Bisignano
- **indirizzo:** Via Torre Grande, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-kratos-bisignano
- **sito:** http://www.motelkratos.it/
- **Google Maps:** https://maps.google.com/?cid=17727653055159673325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-kratos-bisignano.it.html

### 14. Villa Inkanto Resort & SPA
- **id:** `b81948ea-cc5b-4bc2-af7a-609617af5357`
- **source:** onboarding
- **slug:** `villa-inkanto-resort-spa-bisignano`
- **città:** Bisignano
- **indirizzo:** G783+38, 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-inkanto-resort-spa-bisignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9346443724698636097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-inkanto-resort-spa-bisignano.it.html

### 15. Villa Piero
- **id:** `738c9595-16bd-4048-939e-60e6096890b0`
- **source:** onboarding
- **slug:** `villa-piero-bisignano`
- **città:** Bisignano
- **indirizzo:** 87043 Bisignano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-piero-bisignano
- **sito:** https://villa-piero.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=3791377085208361732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-piero-bisignano.it.html

### 16. B&B Al Sentiero
- **id:** `a0e2ea96-afa0-4df7-a33a-280dc04e52f2`
- **source:** onboarding
- **slug:** `b-b-al-sentiero-bistagno`
- **città:** Bistagno
- **indirizzo:** Regione Giovisio, 11, 15012 Bistagno AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-sentiero-bistagno
- **sito:** https://www.alsentiero.net/
- **Google Maps:** https://maps.google.com/?cid=16364537465862649696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-sentiero-bistagno.it.html

### 17. Casa Levi
- **id:** `398922df-bc7a-4a20-b140-30915e73cc49`
- **source:** onboarding
- **slug:** `casa-levi-bistagno`
- **città:** Bistagno
- **indirizzo:** Regione Nausano, 4, 15012 Bistagno AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-levi-bistagno
- **sito:** https://casalevi.it/
- **Google Maps:** https://maps.google.com/?cid=4093076511551939076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-levi-bistagno.it.html

### 18. HOTEL MONTEVERDE
- **id:** `bad967ee-0a1f-4da7-8db4-0152df42d2a1`
- **source:** onboarding
- **slug:** `hotel-monteverde-bistagno`
- **città:** Bistagno
- **indirizzo:** Corso Italia, 17, 15012 Bistagno AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monteverde-bistagno
- **sito:** http://www.monteverde-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=17640549573451615488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monteverde-bistagno.it.html

### 19. MONTEVERDE APPARTAMENTI
- **id:** `e5463320-b32b-44e7-8c31-df963591f5ba`
- **source:** onboarding
- **slug:** `monteverde-appartamenti-bistagno`
- **città:** Bistagno
- **indirizzo:** Corso Italia, 16, 15012 Bistagno AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monteverde-appartamenti-bistagno
- **sito:** https://www.monteverdeappartamenti.it/
- **Google Maps:** https://maps.google.com/?cid=16762270525466822640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monteverde-appartamenti-bistagno.it.html

### 20. B&B Agorà
- **id:** `4389bca7-b35b-450c-aced-c328e5f4c9db`
- **source:** onboarding
- **slug:** `b-b-agora-bitetto`
- **città:** Bitetto
- **indirizzo:** Piazza Aldo Moro, 19, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agora-bitetto
- **sito:** http://www.agorabitetto.com/
- **Google Maps:** https://maps.google.com/?cid=5499091750148136187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agora-bitetto.it.html

### 21. B&b dei Nobili
- **id:** `8756bca6-46e1-48f3-a0f0-cd805d510b19`
- **source:** onboarding
- **slug:** `b-b-dei-nobili-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Generale Palmiotti Michele, 39e, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-nobili-bitetto
- **sito:** https://bb-dei-nobili.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=7635174011595546650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-nobili-bitetto.it.html

### 22. B&B La Maison da Francy
- **id:** `1837b142-86a2-4203-82cd-f73f2f88c3de`
- **source:** onboarding
- **slug:** `b-b-la-maison-da-francy-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Giannini, 34, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-maison-da-francy-bitetto
- **sito:** https://completedstay.com/bnb-la-maison-da-francy-bitetto/
- **Google Maps:** https://maps.google.com/?cid=6805197085542341261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-maison-da-francy-bitetto.it.html

### 23. B&B Palazzo 1906
- **id:** `83bd2d73-7e90-4e5f-90cb-9fbe6cdedb9e`
- **source:** onboarding
- **slug:** `b-b-palazzo-1906-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Giuseppe Abbruzzese, 27, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-1906-bitetto
- **sito:** https://www.facebook.com/profile.php?id=61552691669757&locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=10796664852037804602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-1906-bitetto.it.html

### 24. Dimora Barone
- **id:** `5201639b-ba8c-488f-a5c1-4798f8df422f`
- **source:** onboarding
- **slug:** `dimora-barone-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Sant'Antonio, 4, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-barone-bitetto
- **sito:** https://staycentral.eu/dimora-barone-bitetto/
- **Google Maps:** https://maps.google.com/?cid=7839984455669386501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-barone-bitetto.it.html

### 25. EPOCA B&B
- **id:** `0c308188-47b5-44fb-8ac4-6f93a84ce4d4`
- **source:** onboarding
- **slug:** `epoca-b-b-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Gatti Francesco, 23, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/epoca-b-b-bitetto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15659056369132355199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/epoca-b-b-bitetto.it.html

### 26. Le segrete casa vacanze
- **id:** `620d4c89-fc9f-41dc-9788-442c1bef1f6e`
- **source:** onboarding
- **slug:** `le-segrete-casa-vacanze-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Spirito Santo, 35, 70028 Sannicandro di Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-segrete-casa-vacanze-bitetto
- **sito:** https://fernandostravelexperience.eu/le-segrete-sannicandro-di-bari-italy
- **Google Maps:** https://maps.google.com/?cid=5871022293375038590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-segrete-casa-vacanze-bitetto.it.html

### 27. Magna Domus
- **id:** `f62a5ccd-1d6e-471d-9581-c8032e79abe1`
- **source:** onboarding
- **slug:** `magna-domus-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Guglielmo Marconi, 3, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magna-domus-bitetto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2350294854426052560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magna-domus-bitetto.it.html

### 28. Pugliese16
- **id:** `9987a06c-169e-410e-8ffb-d9991b92dbfe`
- **source:** onboarding
- **slug:** `pugliese16-bitetto`
- **città:** Bitetto
- **indirizzo:** Via Pugliese Giuseppe, 16, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pugliese16-bitetto
- **sito:** https://www.pugliese16.it/
- **Google Maps:** https://maps.google.com/?cid=7105055041925777146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pugliese16-bitetto.it.html

### 29. Villa Nascente
- **id:** `4aafb429-49cd-4046-9f72-0b82d529dde6`
- **source:** onboarding
- **slug:** `villa-nascente-bitetto`
- **città:** Bitetto
- **indirizzo:** SP207, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nascente-bitetto
- **sito:** http://villa-nascente.org.es/
- **Google Maps:** https://maps.google.com/?cid=5115267149382571087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nascente-bitetto.it.html

### 30. Vitetum
- **id:** `08bc03ed-7d8f-4b1a-80a9-c868dd15af73`
- **source:** onboarding
- **slug:** `vitetum-bitetto`
- **città:** Bitetto
- **indirizzo:** Via S. Lucia, 17, 70020 Bitetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vitetum-bitetto
- **sito:** https://bnbvitetum.com/
- **Google Maps:** https://maps.google.com/?cid=10380724385295889364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vitetum-bitetto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
