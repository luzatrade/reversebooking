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

## Batch 007 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Scogliera In - Bed & Breakfast
- **id:** `747f89bc-a7e6-4935-b43f-6cf460c1cdd1`
- **source:** onboarding
- **slug:** `la-scogliera-in-bed-breakfast-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Domenico Tempio, 8, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scogliera-in-bed-breakfast-aci-castello
- **sito:** https://lascoglierain.it/
- **Google Maps:** https://maps.google.com/?cid=16307458946171426627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scogliera-in-bed-breakfast-aci-castello.it.html

### 2. La Terrazza sul Mare
- **id:** `5ae13f7a-a39b-4dc1-b13f-c265634e7735`
- **source:** onboarding
- **slug:** `la-terrazza-sul-mare-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Fornace, 20, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-mare-aci-castello
- **sito:** https://www.hotelscheck-in.com/la-terrazza-dei-normanni-catania/it/
- **Google Maps:** https://maps.google.com/?cid=9082917751252721151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-mare-aci-castello.it.html

### 3. Lachea Hotel
- **id:** `c613ad80-64a8-466d-ae2a-a7e487a6f911`
- **source:** onboarding
- **slug:** `lachea-hotel-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Cardinale Dusmet, 4, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lachea-hotel-aci-castello
- **sito:** http://www.lacheahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16008443588401638235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lachea-hotel-aci-castello.it.html

### 4. Oasi Perla del Mare - Bed&Breakfast
- **id:** `c8ee9504-64d6-4737-bb15-2578006ceb3f`
- **source:** onboarding
- **slug:** `oasi-perla-del-mare-bed-breakfast-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Sciarelli, 55, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-perla-del-mare-bed-breakfast-aci-castello
- **sito:** http://www.oasiperlamare.it/
- **Google Maps:** https://maps.google.com/?cid=16369265952220945367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-perla-del-mare-bed-breakfast-aci-castello.it.html

### 5. President Park Hotel
- **id:** `cc6b6f43-5951-486a-bb1f-a168ae09000d`
- **source:** onboarding
- **slug:** `president-park-hotel-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Vampolieri, 49, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/president-park-hotel-aci-castello
- **sito:** http://www.presidentparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=6343689203458547963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/president-park-hotel-aci-castello.it.html

### 6. SicItaly Acicastello
- **id:** `0e6effb2-b488-47c4-a54f-1f757d31799f`
- **source:** onboarding
- **slug:** `sicitaly-acicastello-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Piave, 23, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicitaly-acicastello-aci-castello
- **sito:** https://www.sicitaly.eu/
- **Google Maps:** https://maps.google.com/?cid=4295803283531357912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicitaly-acicastello-aci-castello.it.html

### 7. Villa Delle Palme
- **id:** `07c5e406-176a-4c1c-a2e6-3dd24dc8c93e`
- **source:** onboarding
- **slug:** `villa-delle-palme-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Livorno, 143, 95026 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-palme-aci-castello
- **sito:** http://www.villadellepalme.it/
- **Google Maps:** https://maps.google.com/?cid=9568995328746158465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-palme-aci-castello.it.html

### 8. Zeus Residence Hotel - Aparthotel - Meeting & Congress Catania
- **id:** `bf31ca78-7559-4573-81c2-7269521bab0d`
- **source:** onboarding
- **slug:** `zeus-residence-hotel-aparthotel-meeting-congress-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Antonello da Messina, 8, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zeus-residence-hotel-aparthotel-meeting-congress-aci-castello
- **sito:** http://zeusresidencehotel.it/
- **Google Maps:** https://maps.google.com/?cid=14445780452330905124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zeus-residence-hotel-aparthotel-meeting-congress-aci-castello.it.html

### 9. B&B Il Vulcano
- **id:** `1c050dea-1a35-4117-b8ab-a30504be11e6`
- **source:** onboarding
- **slug:** `b-b-il-vulcano-aci-catena`
- **città:** Aci Catena
- **indirizzo:** 4, Via M.llo Alfredo Agosta, 95022 Aci Catena CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vulcano-aci-catena
- **sito:** http://bb-il-vulcano.com.es/
- **Google Maps:** https://maps.google.com/?cid=8388846604677383522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vulcano-aci-catena.it.html

### 10. B&B Sotto l'eremo
- **id:** `fccb56ad-7fee-419d-8208-f4f1424030c0`
- **source:** onboarding
- **slug:** `b-b-sotto-l-eremo-aci-catena`
- **città:** Aci Catena
- **indirizzo:** Via Eremo Sant'Anna, 29, 95022 Aci Catena CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sotto-l-eremo-aci-catena
- **sito:** http://www.sottoleremo.it/
- **Google Maps:** https://maps.google.com/?cid=14921366650131982853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sotto-l-eremo-aci-catena.it.html

### 11. San Nicolò
- **id:** `c539df8d-16bf-49d3-a757-209ca2477b15`
- **source:** onboarding
- **slug:** `san-nicolo-aci-catena`
- **città:** Aci Catena
- **indirizzo:** Via S. Nicolò, 151, 95022 Aci Catena CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-nicolo-aci-catena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13233403912655839292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-nicolo-aci-catena.it.html

### 12. Sicilia's - Residence Hotel - Art & Spa
- **id:** `742465bc-e68e-4ec7-9b63-43e81066e155`
- **source:** onboarding
- **slug:** `sicilia-s-residence-hotel-art-spa-aci-catena`
- **città:** Aci Catena
- **indirizzo:** Via dei Tigli, 3, 95022 Aci Catena CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicilia-s-residence-hotel-art-spa-aci-catena
- **sito:** https://www.siciliashotel.it/
- **Google Maps:** https://maps.google.com/?cid=18026453245376342097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicilia-s-residence-hotel-art-spa-aci-catena.it.html

### 13. A due passi da...
- **id:** `bb9afe6a-3be4-4452-bcd1-ad29e0e6ff40`
- **source:** onboarding
- **slug:** `a-due-passi-da-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Eugenio Montale, 35, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-due-passi-da-aci-sant-antonio
- **sito:** http://www.aduepassida.it/
- **Google Maps:** https://maps.google.com/?cid=2868301922698094965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-due-passi-da-aci-sant-antonio.it.html

### 14. B&B Antichi Ricordi
- **id:** `2687c8c9-8333-4601-b1c5-95eba41f1249`
- **source:** onboarding
- **slug:** `b-b-antichi-ricordi-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Giovanni Pascoli, 13, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antichi-ricordi-aci-sant-antonio
- **sito:** https://timothylovestotravel.com/antichi-ricordi-aci-sant-39-antonio-italy
- **Google Maps:** https://maps.google.com/?cid=994630264512801805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antichi-ricordi-aci-sant-antonio.it.html

### 15. B&B Casalotto Inn
- **id:** `1cadac70-9e87-4070-b3bd-6da29c4cec63`
- **source:** onboarding
- **slug:** `b-b-casalotto-inn-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Giovanni Pascoli, 11, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casalotto-inn-aci-sant-antonio
- **sito:** http://www.casalottoinn.com/
- **Google Maps:** https://maps.google.com/?cid=15093181153263563499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casalotto-inn-aci-sant-antonio.it.html

### 16. B&B Vicolo del Chiostro
- **id:** `a3845371-3a93-4fed-ac69-af83d68a12f7`
- **source:** onboarding
- **slug:** `b-b-vicolo-del-chiostro-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Don Giovanni Bosco, 3, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vicolo-del-chiostro-aci-sant-antonio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4733502555555563636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vicolo-del-chiostro-aci-sant-antonio.it.html

### 17. BeB Casa di Mari
- **id:** `fd1afa88-4920-4ad0-af2e-e943f5f1e4cd`
- **source:** onboarding
- **slug:** `beb-casa-di-mari-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Dante Alighieri, 16, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-casa-di-mari-aci-sant-antonio
- **sito:** http://www.bebcasadimari.it/
- **Google Maps:** https://maps.google.com/?cid=14621046689523779774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-casa-di-mari-aci-sant-antonio.it.html

### 18. Bed and Breakfast Terra e Stelle
- **id:** `b4ea31d8-12d4-461c-8f61-a632b88358e3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-terra-e-stelle-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Francesco Riso, 45, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-terra-e-stelle-aci-sant-antonio
- **sito:** http://www.terraestelle.it/
- **Google Maps:** https://maps.google.com/?cid=6215990942009077935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-terra-e-stelle-aci-sant-antonio.it.html

### 19. CASA VACANZE SOLE DELLE ACI
- **id:** `6817b94b-f911-480a-a5c0-c1ff5462ad54`
- **source:** onboarding
- **slug:** `casa-vacanze-sole-delle-aci-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Dante Alighieri, 30, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-sole-delle-aci-aci-sant-antonio
- **sito:** http://appartamenti-sole-delle-aci.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=6848875595385686446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-sole-delle-aci-aci-sant-antonio.it.html

### 20. Locanda Sant'Antonio
- **id:** `cba3663c-9b40-4b5b-8a1e-53e0bd03fc0b`
- **source:** onboarding
- **slug:** `locanda-sant-antonio-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Piazza Maggiore, 29, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sant-antonio-aci-sant-antonio
- **sito:** https://locandasantantonio.com/
- **Google Maps:** https://maps.google.com/?cid=231890236457516425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sant-antonio-aci-sant-antonio.it.html

### 21. Zaffiro Lavico rooms Etna nature sea
- **id:** `52fff849-1d7d-4eca-8e6d-8bfff9b6c849`
- **source:** onboarding
- **slug:** `zaffiro-lavico-rooms-etna-nature-sea-aci-sant-antonio`
- **città:** Aci Sant'Antonio
- **indirizzo:** Via Giuseppe Ungaretti, 7/D, 95025 Aci Sant'Antonio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zaffiro-lavico-rooms-etna-nature-sea-aci-sant-antonio
- **sito:** http://www.zaffirolavico.it/
- **Google Maps:** https://maps.google.com/?cid=16508821520425833085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zaffiro-lavico-rooms-etna-nature-sea-aci-sant-antonio.it.html

### 22. B&B ACIREALE- il Cavalluccio Marino fronte mare
- **id:** `55aba27b-35f9-4743-ad12-eb5c6fe7793f`
- **source:** hotel
- **slug:** `b-b-acireale-il-cavalluccio-marino-fronte-mare-acireale`
- **città:** Acireale
- **indirizzo:** Via Argenta, 38, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acireale-il-cavalluccio-marino-fronte-mare-acireale
- **sito:** —
- **Google Maps:** https://maps.app.goo.gl/BV3JsCf1S9RBQ4kh6
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acireale-il-cavalluccio-marino-fronte-mare-acireale.it.html

### 23. B&B ComeinSicily - Corte dei Limoni - Charming & Relaxing Luxury Hotel
- **id:** `b3110270-86ba-4a4d-a52e-8ef37edca8a9`
- **source:** onboarding
- **slug:** `b-b-comeinsicily-corte-dei-limoni-charming-relax-acireale`
- **città:** Acireale
- **indirizzo:** Via Monsignor Genuardi, 32, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-comeinsicily-corte-dei-limoni-charming-relax-acireale
- **sito:** http://mansion-house-lemon-court.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=10734483118386088681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-comeinsicily-corte-dei-limoni-charming-relax-acireale.it.html

### 24. B&B Le Chiazzette
- **id:** `5efcfb57-ccf6-4d43-bceb-0f45706c2767`
- **source:** onboarding
- **slug:** `b-b-le-chiazzette-acireale`
- **città:** Acireale
- **indirizzo:** Via Marzulli, 67, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-chiazzette-acireale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13710180931109678607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-chiazzette-acireale.it.html

### 25. B&B THE ARTISTS ACIREALE
- **id:** `038ec5d5-3879-459a-8544-0f2e88830f1f`
- **source:** onboarding
- **slug:** `b-b-the-artists-acireale-acireale`
- **città:** Acireale
- **indirizzo:** Via Romeo, 40, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-artists-acireale-acireale
- **sito:** https://the-artists.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=9013580644759278411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-artists-acireale-acireale.it.html

### 26. baroque B&B
- **id:** `9f4d1f66-3da8-4797-95f7-2114ef18886f`
- **source:** onboarding
- **slug:** `baroque-b-b-acireale`
- **città:** Acireale
- **indirizzo:** P.za Duomo, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baroque-b-b-acireale
- **sito:** http://acireale.com.es/
- **Google Maps:** https://maps.google.com/?cid=12969130585158022843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baroque-b-b-acireale.it.html

### 27. Best Western Hotel Santa Caterina
- **id:** `92882fd6-3f7a-4799-a6cc-3e249b2521c4`
- **source:** onboarding
- **slug:** `best-western-hotel-santa-caterina-acireale`
- **città:** Acireale
- **indirizzo:** Via Santa Caterina, 42B, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-santa-caterina-acireale
- **sito:** http://www.santacaterinahotel.com/
- **Google Maps:** https://maps.google.com/?cid=10115876997634289230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-santa-caterina-acireale.it.html

### 28. Grande Albergo Maugeri
- **id:** `053e7eee-d526-4435-b1fe-9fee18697c3e`
- **source:** onboarding
- **slug:** `grande-albergo-maugeri-acireale`
- **città:** Acireale
- **indirizzo:** Piazza Giuseppe Garibaldi, 27, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grande-albergo-maugeri-acireale
- **sito:** https://www.grandealbergomaugeri.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=17966813160312002132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grande-albergo-maugeri-acireale.it.html

### 29. hotel acireale
- **id:** `6bf5ad0e-a949-4891-83df-87e324b3dfd0`
- **source:** onboarding
- **slug:** `hotel-acireale-acireale`
- **città:** Acireale
- **indirizzo:** Via Monsignor Genuardi, 28, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acireale-acireale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14146062849821983702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acireale-acireale.it.html

### 30. Hotel Capomulini Dimora Storica
- **id:** `f89a898e-38d3-4996-86dc-7f7a60f5bf17`
- **source:** onboarding
- **slug:** `hotel-capomulini-dimora-storica-acireale`
- **città:** Acireale
- **indirizzo:** Via Capomulini, 32, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capomulini-dimora-storica-acireale
- **sito:** http://www.hotelcapomulini.com/
- **Google Maps:** https://maps.google.com/?cid=4105114523016822988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capomulini-dimora-storica-acireale.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
