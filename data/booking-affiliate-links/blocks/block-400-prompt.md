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

## Batch 400 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Luce Boutique Hotel
- **id:** `3285d37e-15a3-4a6e-b7c8-c2acf04b67a4`
- **source:** onboarding
- **slug:** `luce-boutique-hotel-alta-val-tidone`
- **città:** Fortunago
- **indirizzo:** Via della Rocchetta, 1, 27040 Fortunago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luce-boutique-hotel-alta-val-tidone
- **sito:** https://www.luceboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=9510117161089650086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luce-boutique-hotel-alta-val-tidone.it.html

### 2. Villa Auditorium
- **id:** `5e0a107a-b63d-4c70-8f89-ee03be5dc4a8`
- **source:** onboarding
- **slug:** `villa-auditorium-alta-val-tidone`
- **città:** Fortunago
- **indirizzo:** Via Roma, 3, 27040 Fortunago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-auditorium-alta-val-tidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6346635094246254837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-auditorium-alta-val-tidone.it.html

### 3. Al Vicoletto House
- **id:** `a18d5ebd-6bc5-4853-82f5-53120a6b83a6`
- **source:** onboarding
- **slug:** `al-vicoletto-house-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** Via dei Normanni, 10, 98030 Forza d'Agrò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vicoletto-house-forza-d-agr
- **sito:** https://alvicolettohouse.wixsite.com/alvicolettohouse
- **Google Maps:** https://maps.google.com/?cid=5074090369121529203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vicoletto-house-forza-d-agr.it.html

### 4. B&B MareAgró
- **id:** `42962689-0bc3-4fd7-a199-02e2f8e54ba5`
- **source:** onboarding
- **slug:** `b-b-mareagro-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** V. Agrò, 18, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mareagro-forza-d-agr
- **sito:** http://www.bbmareagro.com/
- **Google Maps:** https://maps.google.com/?cid=1101145765014837260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mareagro-forza-d-agr.it.html

### 5. Casa Francesco
- **id:** `b5e22cee-a74a-4d1e-a681-ba722de890fd`
- **source:** onboarding
- **slug:** `casa-francesco-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** Vico I di, Via Spitalio, 1, 98030 Forza d'Agrò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-francesco-forza-d-agr
- **sito:** https://casa-francesco.italytrips.top/
- **Google Maps:** https://maps.google.com/?cid=6571524812112840937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-francesco-forza-d-agr.it.html

### 6. Casa Vacanza La Rocca
- **id:** `77923468-9781-457a-ba8d-d8fa2d91ebfc`
- **source:** onboarding
- **slug:** `casa-vacanza-la-rocca-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** Via Rocca, 1, 98030 Forza d'Agrò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-la-rocca-forza-d-agr
- **sito:** https://www.booking.com/hotel/it/casa-vacanza-la-rocca-forza-d-39-agro.it.html
- **Google Maps:** https://maps.google.com/?cid=9942117486216400233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-la-rocca-forza-d-agr.it.html

### 7. Domus Mea
- **id:** `29dd512d-6c70-4068-9497-cfc6ea1e1c43`
- **source:** onboarding
- **slug:** `domus-mea-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** Via Belvedere, 17, 98030 Forza d'Agrò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-mea-forza-d-agr
- **sito:** https://domus-mea.it/
- **Google Maps:** https://maps.google.com/?cid=1867781101757375208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-mea-forza-d-agr.it.html

### 8. Masseria Filippo de Raho - Agri Bio Relais
- **id:** `0df59537-b9fb-4ca1-b9f6-ad652c61bb38`
- **source:** onboarding
- **slug:** `masseria-filippo-de-raho-agri-bio-relais-forza-d-agr`
- **città:** Forza d'Agrò
- **indirizzo:** in fondo, Via N. Rizzo, 15, 73100 Villa Convento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-filippo-de-raho-agri-bio-relais-forza-d-agr
- **sito:** https://www.filippoderaho.com/
- **Google Maps:** https://maps.google.com/?cid=11389173515320581789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-filippo-de-raho-agri-bio-relais-forza-d-agr.it.html

### 9. B&B i Maseri
- **id:** `31941d76-b6f8-4b98-885e-3df2e16bcd2d`
- **source:** onboarding
- **slug:** `b-b-i-maseri-fosdinovo`
- **città:** Fosdinovo
- **indirizzo:** Via dei Pini, 28, 54035 Fosdinovo SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-maseri-fosdinovo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17161993888412600966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-maseri-fosdinovo.it.html

### 10. B&B Il Girasole
- **id:** `44aa5ac0-40fb-4a8c-9eb1-e3f12a6c891e`
- **source:** onboarding
- **slug:** `b-b-il-girasole-fosdinovo`
- **città:** Fosdinovo
- **indirizzo:** Via Gignola, 3, 54035 Fosdinovo MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-fosdinovo
- **sito:** https://resvit.cyou/il-girasole-z63uf4
- **Google Maps:** https://maps.google.com/?cid=11397835737751722438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-fosdinovo.it.html

### 11. Castello Malaspina di Fosdinovo
- **id:** `dfe5e080-c9d5-474e-bdb6-5a702d01662c`
- **source:** onboarding
- **slug:** `castello-malaspina-di-fosdinovo-fosdinovo`
- **città:** Fosdinovo
- **indirizzo:** Via Papiriana, 2, 54035 Fosdinovo MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-malaspina-di-fosdinovo-fosdinovo
- **sito:** https://www.castellodifosdinovo.it/
- **Google Maps:** https://maps.google.com/?cid=648733003844966585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-malaspina-di-fosdinovo-fosdinovo.it.html

### 12. Gli Ulivi
- **id:** `0a354862-ba0a-4717-b987-b42053848a5b`
- **source:** onboarding
- **slug:** `gli-ulivi-fosdinovo`
- **città:** Fosdinovo
- **indirizzo:** Via Carignano, 70, 54035 Fosdinovo MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-ulivi-fosdinovo
- **sito:** https://chavierrestravelexperience.eu/gli-ulivi-bed-amp-breakfast-italy
- **Google Maps:** https://maps.google.com/?cid=13808683622967715760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-ulivi-fosdinovo.it.html

### 13. Cascina Belmonte B&B
- **id:** `82f46539-56d9-439c-bdfb-ad718fd747be`
- **source:** onboarding
- **slug:** `cascina-belmonte-b-b-fossano`
- **città:** Fossano
- **indirizzo:** Via Belmonte, 32, 12045 Fossano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-belmonte-b-b-fossano
- **sito:** http://www.cascinabelmonte.com/
- **Google Maps:** https://maps.google.com/?cid=8096440883675977677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-belmonte-b-b-fossano.it.html

### 14. Hotel Romanisio
- **id:** `22a9363a-ac48-46aa-9df9-5201c58707d4`
- **source:** onboarding
- **slug:** `hotel-romanisio-fossano`
- **città:** Fossano
- **indirizzo:** Via Monsignor Angelo Soracco, 1, 12045 Fossano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-romanisio-fossano
- **sito:** http://www.hotelromanisio.it/
- **Google Maps:** https://maps.google.com/?cid=6041740182005524545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-romanisio-fossano.it.html

### 15. B & B Casa Filippini
- **id:** `a3c4a130-08a8-4a89-86e1-c1fa0cfd3a90`
- **source:** onboarding
- **slug:** `b-b-casa-filippini-fossombrone`
- **città:** Fossombrone
- **indirizzo:** P.za Mercato, 3, 61034 Fossombrone PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-filippini-fossombrone
- **sito:** https://www.albergoristorantedamarcoeredi-fossombrone.it/
- **Google Maps:** https://maps.google.com/?cid=10871173351915752866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-filippini-fossombrone.it.html

### 16. B&B Camera con vista
- **id:** `b3a14ac9-4c94-4ecb-a5cf-e438b472ef7b`
- **source:** onboarding
- **slug:** `b-b-camera-con-vista-fossombrone`
- **città:** Fossombrone
- **indirizzo:** Via Umberto I, 18, 61034 Fossombrone PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camera-con-vista-fossombrone
- **sito:** https://camera.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=12023072670255772193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camera-con-vista-fossombrone.it.html

### 17. La Finestra Sul Fiume
- **id:** `61973fad-2b26-4cae-86be-2ff214fbf763`
- **source:** onboarding
- **slug:** `la-finestra-sul-fiume-fossombrone`
- **città:** Fossombrone
- **indirizzo:** Via Umberto I, 30, 61034 Fossombrone PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sul-fiume-fossombrone
- **sito:** https://hotelprovider.eu/la-finestra-sul-fiume-fossombrone
- **Google Maps:** https://maps.google.com/?cid=4791915733536067866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sul-fiume-fossombrone.it.html

### 18. Hotel Ristorante Alpi - Foza
- **id:** `21517026-c08a-4a1c-af8d-2c9ac4ed5912`
- **source:** onboarding
- **slug:** `hotel-ristorante-alpi-foza-foza`
- **città:** Foza
- **indirizzo:** Via Roma, 14, 36010 Foza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-alpi-foza-foza
- **sito:** https://hotelalpifoza.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=10091502156956925336
- **Google Maps:** https://maps.google.com/?cid=11771120873666803349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-alpi-foza-foza.it.html

### 19. Agriturismo La Meridiana
- **id:** `20da5297-4466-4765-b808-ea2a8b7adbfe`
- **source:** onboarding
- **slug:** `agriturismo-la-meridiana-frabosa-soprana`
- **città:** Frabosa Soprana
- **indirizzo:** Località Torretta, 6, 12082 Frabosa Soprana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-meridiana-frabosa-soprana
- **sito:** http://www.agriturismomeridiana.it/
- **Google Maps:** https://maps.google.com/?cid=2297294617231414259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-meridiana-frabosa-soprana.it.html

### 20. Agriturismo La Sereta
- **id:** `32b2a2f1-e469-47d0-b2ec-d3c3ddcebd31`
- **source:** onboarding
- **slug:** `agriturismo-la-sereta-fraconalto`
- **città:** Fraconalto
- **indirizzo:** Località Sereta, 47/A, 15060 Fraconalto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-sereta-fraconalto
- **sito:** http://lasereta.it/agriturismo/
- **Google Maps:** https://maps.google.com/?cid=11580190084854892751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-sereta-fraconalto.it.html

### 21. Agriturismo La Botte
- **id:** `ff79a44e-a20f-4357-a9a4-17b5f4ee427c`
- **source:** onboarding
- **slug:** `agriturismo-la-botte-fragneto-monforte`
- **città:** Fragneto Monforte
- **indirizzo:** Contrada Monterone, 14, 82020 Fragneto Monforte BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-botte-fragneto-monforte
- **sito:** http://agriturismolabotte.it/
- **Google Maps:** https://maps.google.com/?cid=4159756291354407789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-botte-fragneto-monforte.it.html

### 22. Bed and breakfast “P’a Carrera”
- **id:** `de1dedbc-7456-452f-bb56-0be475c27846`
- **source:** onboarding
- **slug:** `bed-and-breakfast-p-a-carrera-fragneto-monforte`
- **città:** Fragneto Monforte
- **indirizzo:** Via Napoli, 33, 82020 Fragneto Monforte BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-p-a-carrera-fragneto-monforte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14513525052884822792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-p-a-carrera-fragneto-monforte.it.html

### 23. Il Grottino (Fragneto Monforte) - Ristorante, Pizzeria, Hotel
- **id:** `53667d49-4be1-48fe-b3a2-82331b2ddf22`
- **source:** onboarding
- **slug:** `il-grottino-fragneto-monforte-ristorante-pizzeri-fragneto-monforte`
- **città:** Fragneto Monforte
- **indirizzo:** Contrada Celone, 82020 Fragneto Monforte BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-grottino-fragneto-monforte-ristorante-pizzeri-fragneto-monforte
- **sito:** http://www.hotelristoranteilgrottino.it/
- **Google Maps:** https://maps.google.com/?cid=1873698087916134038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-grottino-fragneto-monforte-ristorante-pizzeri-fragneto-monforte.it.html

### 24. Osteria Carlì - Pisogne
- **id:** `9211baff-ff2a-4a3e-a4bb-b65be84d2593`
- **source:** onboarding
- **slug:** `osteria-carli-pisogne-angolo-terme`
- **città:** Fraine
- **indirizzo:** Via Don Andrea Boldini, 20/A, 25055 Fraine BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-carli-pisogne-angolo-terme
- **sito:** http://www.osteria-bb-carli.de/
- **Google Maps:** https://maps.google.com/?cid=15018215628744370621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-carli-pisogne-angolo-terme.it.html

### 25. Hotel Silvia
- **id:** `c164be47-8791-49b1-a7ea-2bb8e5927891`
- **source:** onboarding
- **slug:** `hotel-silvia-framura`
- **città:** Framura
- **indirizzo:** Località Costa di Framura, 4, 19014 Framura SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-silvia-framura
- **sito:** https://www.hotelscheck-in.com/albergosilviaframura/it/
- **Google Maps:** https://maps.google.com/?cid=7974540987959316191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-silvia-framura.it.html

### 26. Ostello ninin de ma'
- **id:** `a2978062-14d7-4abc-90fe-79e26a08bfa9`
- **source:** onboarding
- **slug:** `ostello-ninin-de-ma-framura`
- **città:** Framura
- **indirizzo:** Cod citr 0011014 os 0003, Località Costa di Framura, 52, 19014 Framura SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-ninin-de-ma-framura
- **sito:** https://ostello-ninin-de-ma.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=116167666475883623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-ninin-de-ma-framura.it.html

### 27. Agriturismo San Matteo
- **id:** `a6559b15-e806-404d-ba90-c5560a9ee7ac`
- **source:** onboarding
- **slug:** `agriturismo-san-matteo-francavilla-bisio`
- **città:** Francavilla Bisio
- **indirizzo:** Cascina Roma, 15060 Francavilla Bisio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-matteo-francavilla-bisio
- **sito:** http://www.sanmatteogavi.com/
- **Google Maps:** https://maps.google.com/?cid=7146468080472023639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-matteo-francavilla-bisio.it.html

### 28. B&B Le Strade del Gavi
- **id:** `2a1fa3cc-2e0d-4070-9a24-1e448ff990d5`
- **source:** onboarding
- **slug:** `b-b-le-strade-del-gavi-francavilla-bisio`
- **città:** Francavilla Bisio
- **indirizzo:** VIA 24 MAGGIO, 15060 Francavilla Bisio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-strade-del-gavi-francavilla-bisio
- **sito:** https://www.facebook.com/lestradedelgavi
- **Google Maps:** https://maps.google.com/?cid=2046815741032167760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-strade-del-gavi-francavilla-bisio.it.html

### 29. Casavacanze Alcantara
- **id:** `fa302ed7-fcd0-49ed-8025-0658b0dbaab4`
- **source:** onboarding
- **slug:** `casavacanze-alcantara-francavilla-di-sicilia`
- **città:** Francavilla di Sicilia
- **indirizzo:** Contrada cipollati, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casavacanze-alcantara-francavilla-di-sicilia
- **sito:** https://www.casavacanzealcantara.com/
- **Google Maps:** https://maps.google.com/?cid=5899106167689179771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casavacanze-alcantara-francavilla-di-sicilia.it.html

### 30. Le Oreadi
- **id:** `7fc2795b-341e-49d2-af0e-9e21ebe2a2e4`
- **source:** onboarding
- **slug:** `le-oreadi-francavilla-di-sicilia`
- **città:** Francavilla di Sicilia
- **indirizzo:** Contrada Manuli, 98034 Francavilla di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-oreadi-francavilla-di-sicilia
- **sito:** http://www.oreadi.it/
- **Google Maps:** https://maps.google.com/?cid=11085461703939310172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-oreadi-francavilla-di-sicilia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
