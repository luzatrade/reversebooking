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

## Batch 271 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'altro tempo
- **id:** `2f97da8d-11ea-4825-9874-a24b78d54065`
- **source:** onboarding
- **slug:** `l-altro-tempo-campoli-appennino`
- **città:** Campoli Appennino
- **indirizzo:** Via Spinalva, Snc, 03030 Campoli Appennino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-altro-tempo-campoli-appennino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12063369178163089890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-altro-tempo-campoli-appennino.it.html

### 2. Rifugio Orsa Maggiore
- **id:** `ce2e3035-f723-41de-bd65-8b0ab0a78700`
- **source:** onboarding
- **slug:** `rifugio-orsa-maggiore-campoli-appennino`
- **città:** Campoli Appennino
- **indirizzo:** SR666, 03030 Campoli Appennino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-orsa-maggiore-campoli-appennino
- **sito:** https://www.csorsamaggiore.com/
- **Google Maps:** https://maps.google.com/?cid=4813713842815851144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-orsa-maggiore-campoli-appennino.it.html

### 3. B&B Le Vecchie Cantine
- **id:** `86e209d4-beaa-424d-8f8c-adef6ff25986`
- **source:** onboarding
- **slug:** `b-b-le-vecchie-cantine-campoli-del-monte-taburno`
- **città:** Campoli del Monte Taburno
- **indirizzo:** Via Aurilli, 82030 Campoli del Monte Taburno BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-vecchie-cantine-campoli-del-monte-taburno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15239535999830445292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-vecchie-cantine-campoli-del-monte-taburno.it.html

### 4. Bed & Breakfast Magico Riposo Telese Terme
- **id:** `2069bcb7-f17e-4665-bc56-147465490496`
- **source:** onboarding
- **slug:** `bed-breakfast-magico-riposo-telese-terme-campoli-del-monte-taburno`
- **città:** Campoli del Monte Taburno
- **indirizzo:** Via Roma, 9, 82037 Telese BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-magico-riposo-telese-terme-campoli-del-monte-taburno
- **sito:** http://www.dormireincampania.it/
- **Google Maps:** https://maps.google.com/?cid=9400859922244700398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-magico-riposo-telese-terme-campoli-del-monte-taburno.it.html

### 5. La Chiazzolla
- **id:** `80e46d3e-a937-45dc-9823-ffcd029fd56f`
- **source:** onboarding
- **slug:** `la-chiazzolla-campoli-del-monte-taburno`
- **città:** Campoli del Monte Taburno
- **indirizzo:** Via Vittorio Emanuele, 3, 82030 Campoli del Monte Taburno BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-chiazzolla-campoli-del-monte-taburno
- **sito:** http://la-chiazzolla.com.es/
- **Google Maps:** https://maps.google.com/?cid=1571454268765716636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-chiazzolla-campoli-del-monte-taburno.it.html

### 6. B & B Barco 41
- **id:** `0e6669aa-9114-4151-b3b2-49464950edaf`
- **source:** onboarding
- **slug:** `b-b-barco-41-campolongo-maggiore`
- **città:** Campolongo Maggiore
- **indirizzo:** Via Enrico Mattei, 41, 35020 Sant'Angelo di Piove di Sacco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-barco-41-campolongo-maggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5097402521973301887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-barco-41-campolongo-maggiore.it.html

### 7. Hotel Da Regina
- **id:** `415a977b-51bc-48f5-adc3-f9570887ebd0`
- **source:** onboarding
- **slug:** `hotel-da-regina-brugine`
- **città:** Campolongo Maggiore
- **indirizzo:** Via Alto Adige, 73, 30010 Campolongo Maggiore VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-regina-brugine
- **sito:** http://www.daregina.com/
- **Google Maps:** https://maps.google.com/?cid=17769588005605085676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-regina-brugine.it.html

### 8. Trattoria la Busa e alloggi
- **id:** `9066c351-c490-49f6-8898-4375bb0d2f0b`
- **source:** onboarding
- **slug:** `trattoria-la-busa-e-alloggi-campolongo-maggiore`
- **città:** Campolongo Maggiore
- **indirizzo:** Via G. Boccaccio, 4, 35020 Ponte San Nicolò PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-la-busa-e-alloggi-campolongo-maggiore
- **sito:** http://www.trattorialabusa.com/
- **Google Maps:** https://maps.google.com/?cid=6397736232115533168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-la-busa-e-alloggi-campolongo-maggiore.it.html

### 9. Affittacamere - La Corte Dell'Ulivo
- **id:** `b3f7b647-cf8e-4ff2-9d4a-ce2925082880`
- **source:** onboarding
- **slug:** `affittacamere-la-corte-dell-ulivo-campolongo-tapogliano`
- **città:** Campolongo Tapogliano
- **indirizzo:** Via Ulivi, 30, 34070 Polazzo GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-corte-dell-ulivo-campolongo-tapogliano
- **sito:** http://affittocamerelacortedellulivo.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=10796941236343082117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-corte-dell-ulivo-campolongo-tapogliano.it.html

### 10. Agriturismo Villa Chiopris
- **id:** `8c3a4cec-21dd-4214-9661-8c32f74ecfd9`
- **source:** onboarding
- **slug:** `agriturismo-villa-chiopris-campolongo-tapogliano`
- **città:** Campolongo Tapogliano
- **indirizzo:** Via C. Battisti, 6, 33048 Chiopris Viscone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-chiopris-campolongo-tapogliano
- **sito:** https://www.villachiopris.it/
- **Google Maps:** https://maps.google.com/?cid=15592541815280627890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-chiopris-campolongo-tapogliano.it.html

### 11. Green Quiet Place
- **id:** `0fc000d4-30bf-4e48-b092-c973a709f747`
- **source:** onboarding
- **slug:** `green-quiet-place-campolongo-tapogliano`
- **città:** Campolongo Tapogliano
- **indirizzo:** Via IX giugno, 7 Sotto il portico, primo cancello a sinistra, 33040 Tapogliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-quiet-place-campolongo-tapogliano
- **sito:** https://www.facebook.com/profile.php?id=61563953782796
- **Google Maps:** https://maps.google.com/?cid=17313905692379377402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-quiet-place-campolongo-tapogliano.it.html

### 12. B&B da Rosario
- **id:** `7f11c231-3816-484e-8839-ed3829294f8d`
- **source:** onboarding
- **slug:** `b-b-da-rosario-accettura`
- **città:** Campomaggiore
- **indirizzo:** Via della Pineta n. 4, 85010 Campomaggiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-rosario-accettura
- **sito:** http://bnb-darosario.com.es/
- **Google Maps:** https://maps.google.com/?cid=9712095184783854618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-rosario-accettura.it.html

### 13. La Gregna Inn
- **id:** `f2c04a10-6a72-4d80-98d8-cc0db9b0ec1f`
- **source:** onboarding
- **slug:** `la-gregna-inn-campomaggiore`
- **città:** Campomaggiore
- **indirizzo:** Corso Umberto I, 1, 85010 Campomaggiore PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gregna-inn-campomaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15071012692085411798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gregna-inn-campomaggiore.it.html

### 14. Le Carabattole Bed & Breakfast
- **id:** `f881cb36-03f8-4051-af98-15f320248412`
- **source:** onboarding
- **slug:** `le-carabattole-bed-breakfast-calcinaia`
- **città:** Campomaggiore
- **indirizzo:** Via Butese, 1, 56010 Campomaggiore PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-carabattole-bed-breakfast-calcinaia
- **sito:** https://www.lecarabattole.com/
- **Google Maps:** https://maps.google.com/?cid=10148274502509249748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-carabattole-bed-breakfast-calcinaia.it.html

### 15. A Tre Piani Sul Mare
- **id:** `b4a9fa0b-66ba-431d-a096-5e243a9b9d8f`
- **source:** onboarding
- **slug:** `a-tre-piani-sul-mare-campomarino`
- **città:** Campomarino
- **indirizzo:** Via E. Vanoni, 270/3, 86042 Campomarino Lido (CB)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-tre-piani-sul-mare-campomarino
- **sito:** https://trepiani.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=16047605194135271850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-tre-piani-sul-mare-campomarino.it.html

### 16. Albadido B&B
- **id:** `54ade01b-5f88-4a03-acac-3010e4bdbecb`
- **source:** onboarding
- **slug:** `albadido-b-b-campomarino`
- **città:** Campomarino
- **indirizzo:** Via Papa Giovanni XXIII, 9, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albadido-b-b-campomarino
- **sito:** https://albadido.it/
- **Google Maps:** https://maps.google.com/?cid=13151985001158501206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albadido-b-b-campomarino.it.html

### 17. Aloha Park Hotel
- **id:** `5be5bd3d-9282-4d46-9403-9af1d734edfa`
- **source:** onboarding
- **slug:** `aloha-park-hotel-campomarino`
- **città:** Campomarino
- **indirizzo:** Via Giustino D'Uva, 5, 86042 Campomarino Lido CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aloha-park-hotel-campomarino
- **sito:** http://www.alohaparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=17688913352628862795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aloha-park-hotel-campomarino.it.html

### 18. B&B La Dolce Vita
- **id:** `86c5fd62-dcaf-4cd7-b60f-f2d4bb27ca16`
- **source:** onboarding
- **slug:** `b-b-la-dolce-vita-campomarino`
- **città:** Campomarino
- **indirizzo:** Via Alcide De Gasperi, 85, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dolce-vita-campomarino
- **sito:** https://dolcevita.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=1741726218975131046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dolce-vita-campomarino.it.html

### 19. Hotel Acquario
- **id:** `cf6f40eb-67d5-46ee-ad04-b0bd60b00ee8`
- **source:** onboarding
- **slug:** `hotel-acquario-campomarino`
- **città:** Campomarino
- **indirizzo:** Via E. Vanoni, 300, 86042 Campomarino Lido CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acquario-campomarino
- **sito:** http://www.hotelacquario.it/
- **Google Maps:** https://maps.google.com/?cid=3105038444292602472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acquario-campomarino.it.html

### 20. La Casa del Nonno
- **id:** `5c6807b3-5b64-4358-8bdc-12ffd769828a`
- **source:** onboarding
- **slug:** `la-casa-del-nonno-campomarino`
- **città:** Campomarino
- **indirizzo:** Via Municipio, 1, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-nonno-campomarino
- **sito:** http://www.lacasadelnonno.com/
- **Google Maps:** https://maps.google.com/?cid=12237276392735088170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-nonno-campomarino.it.html

### 21. Masseria Le Piane
- **id:** `9cca118b-5d4f-44aa-99dc-72dbd9a18a5e`
- **source:** onboarding
- **slug:** `masseria-le-piane-campomarino`
- **città:** Campomarino
- **indirizzo:** Via Colloredo, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-le-piane-campomarino
- **sito:** http://www.borgodicolloredo.com/wp/masseria-le-piane-en/
- **Google Maps:** https://maps.google.com/?cid=17815734190101476423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-le-piane-campomarino.it.html

### 22. Rambling Rooms
- **id:** `1e9dd12b-2114-4b65-8d47-258bb9c40d98`
- **source:** onboarding
- **slug:** `rambling-rooms-campomarino`
- **città:** Campomarino
- **indirizzo:** Via G. Di Vittorio, 29, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rambling-rooms-campomarino
- **sito:** http://campomarino.com.es/
- **Google Maps:** https://maps.google.com/?cid=13145174804855813877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rambling-rooms-campomarino.it.html

### 23. Residence Nettuno
- **id:** `a087edc7-e5ed-4564-a971-419a9944109d`
- **source:** onboarding
- **slug:** `residence-nettuno-campomarino`
- **città:** Campomarino
- **indirizzo:** Via E. Vanoni, 248, 86042 Campomarino Lido CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-nettuno-campomarino
- **sito:** https://residence-nettuno.com/
- **Google Maps:** https://maps.google.com/?cid=6029894934214604580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-nettuno-campomarino.it.html

### 24. Residenza Glave - Affittacamere vicino Termoli
- **id:** `ad12a742-6ab9-4820-8362-478e5f2ab9de`
- **source:** onboarding
- **slug:** `residenza-glave-affittacamere-vicino-termoli-campomarino`
- **città:** Campomarino
- **indirizzo:** Via XXIV Maggio, 7, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-glave-affittacamere-vicino-termoli-campomarino
- **sito:** https://www.residenzaglave.it/
- **Google Maps:** https://maps.google.com/?cid=6561445318576217924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-glave-affittacamere-vicino-termoli-campomarino.it.html

### 25. Villa del Mare, Campomarino, CB
- **id:** `7176be95-6f34-4270-8ada-bc13a8b4235a`
- **source:** onboarding
- **slug:** `villa-del-mare-campomarino-cb-campomarino`
- **città:** Campomarino
- **indirizzo:** via Palmiro Togliatti, 22, 86042 Campomarino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-del-mare-campomarino-cb-campomarino
- **sito:** https://ourstayexperience.eu/villa-del-mare-campomarino-italy
- **Google Maps:** https://maps.google.com/?cid=2819059164834052902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-del-mare-campomarino-cb-campomarino.it.html

### 26. B&B La Casa di Ada
- **id:** `7b183acc-782a-4f28-8ca1-abb2abe3bfa8`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-ada-campomorone`
- **città:** Campomorone
- **indirizzo:** Via alla Caffarella, 20, 16014 Campomorone GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-ada-campomorone
- **sito:** http://www.lacasadiada.com/
- **Google Maps:** https://maps.google.com/?cid=5516430433790598077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-ada-campomorone.it.html

### 27. Casa Torre
- **id:** `5bd5ef2e-6a8d-4287-988d-a03e092e7bdc`
- **source:** onboarding
- **slug:** `casa-torre-campomorone`
- **città:** Campomorone
- **indirizzo:** Via Pizzorni, 128, 16014 Campomorone GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-torre-campomorone
- **sito:** http://www.casatorre.info/
- **Google Maps:** https://maps.google.com/?cid=8901953123756042156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-torre-campomorone.it.html

### 28. AGRITURISMO CAMPOVERDE
- **id:** `0e240129-7da3-43fd-8279-105d117f7296`
- **source:** onboarding
- **slug:** `agriturismo-campoverde-camponogara`
- **città:** Camponogara
- **indirizzo:** Via Silvio Pellico, 67, 30010 Camponogara VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campoverde-camponogara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17498306631681944569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campoverde-camponogara.it.html

### 29. Hotel Il Burchiello
- **id:** `9c3a091a-0c91-4410-9485-a117ec9d45d3`
- **source:** onboarding
- **slug:** `hotel-il-burchiello-camponogara`
- **città:** Camponogara
- **indirizzo:** Via Venezia, 19, 30034 Oriago VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-burchiello-camponogara
- **sito:** http://www.burchiello.it/
- **Google Maps:** https://maps.google.com/?cid=2137574469869744249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-burchiello-camponogara.it.html

### 30. B&B La Rosa
- **id:** `5fd7997f-9101-41a0-90c9-9f9b00f1e097`
- **source:** onboarding
- **slug:** `b-b-la-rosa-campora`
- **città:** Campora
- **indirizzo:** Via delle Rose, 21, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rosa-campora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=505326852719040311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rosa-campora.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
