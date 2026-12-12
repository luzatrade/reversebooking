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

## Batch 483 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta Albachiara
- **id:** `8ee16b09-1e10-4720-a63e-5572ddad350a`
- **source:** onboarding
- **slug:** `tenuta-albachiara-naso`
- **città:** Naso
- **indirizzo:** Contrada, Piano S. Cono, 534, 98074 Naso ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-albachiara-naso
- **sito:** https://www.prenotatenutalbachiara.it/
- **Google Maps:** https://maps.google.com/?cid=9009040673763341688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-albachiara-naso.it.html

### 2. Abruzzo Segreto bed & breakfast
- **id:** `09463fc8-32fa-4966-a5d0-acc559b13c5b`
- **source:** onboarding
- **slug:** `abruzzo-segreto-bed-breakfast-navelli`
- **città:** Navelli
- **indirizzo:** Via S. Girolamo, 3, 67020 Navelli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abruzzo-segreto-bed-breakfast-navelli
- **sito:** https://www.abruzzo-segreto.it/
- **Google Maps:** https://maps.google.com/?cid=1843258310666283722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abruzzo-segreto-bed-breakfast-navelli.it.html

### 3. B&B Sotto Le Volte
- **id:** `ccadbd61-7c89-4b77-9c6b-c6df8ee9b44a`
- **source:** onboarding
- **slug:** `b-b-sotto-le-volte-navelli`
- **città:** Navelli
- **indirizzo:** 15bis, Via del Municipio, 67020 Navelli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sotto-le-volte-navelli
- **sito:** https://bb-sotto-le-volte.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=2672822941833976483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sotto-le-volte-navelli.it.html

### 4. Agriturismo Carlincarlota Ss Di Voghera Roberta & C.
- **id:** `204c46c1-9a77-45d0-9e2f-283d660653c1`
- **source:** onboarding
- **slug:** `agriturismo-carlincarlota-ss-di-voghera-roberta-balangero`
- **città:** Neive
- **indirizzo:** via Borio, 6, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-carlincarlota-ss-di-voghera-roberta-balangero
- **sito:** http://www.carlincarlota.it/
- **Google Maps:** https://maps.google.com/?cid=7901765273107747692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-carlincarlota-ss-di-voghera-roberta-balangero.it.html

### 5. B&B CASA MARGOT
- **id:** `93b6dc40-26c3-4dba-b9d8-94952730df2f`
- **source:** onboarding
- **slug:** `b-b-casa-margot-neive`
- **città:** Neive
- **indirizzo:** Via Roma, 9, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-margot-neive
- **sito:** https://www.bbcasamargot.com/
- **Google Maps:** https://maps.google.com/?cid=4551293518683827772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-margot-neive.it.html

### 6. Borgese Camere e Suites
- **id:** `20e892d9-d5f7-418b-a45f-ab3409c6d2e5`
- **source:** onboarding
- **slug:** `borgese-camere-e-suites-neive`
- **città:** Neive
- **indirizzo:** attenzione cxambio viabilità via Demaria fino, Via Circonvallazione, 1, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgese-camere-e-suites-neive
- **sito:** http://www.hotelborgeseneive.com/
- **Google Maps:** https://maps.google.com/?cid=1421045411593013332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgese-camere-e-suites-neive.it.html

### 7. Ca dei Currà
- **id:** `e9ebe805-2033-455d-9ecd-bfeba596d98b`
- **source:** onboarding
- **slug:** `ca-dei-curra-neive`
- **città:** Neive
- **indirizzo:** Via Currà, 6, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dei-curra-neive
- **sito:** http://www.cadeicurra.com/
- **Google Maps:** https://maps.google.com/?cid=8765795845282743743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dei-curra-neive.it.html

### 8. I Quattro Grappoli
- **id:** `252127cf-f541-4546-951a-8791c529db2d`
- **source:** onboarding
- **slug:** `i-quattro-grappoli-neive`
- **città:** Neive
- **indirizzo:** Pastura 2, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-quattro-grappoli-neive
- **sito:** http://www.iquattrograppoli.it/
- **Google Maps:** https://maps.google.com/?cid=11490655091054240217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-quattro-grappoli-neive.it.html

### 9. Langhe Wine & Accommodation
- **id:** `8e54b490-a93f-4483-ab53-1792b592150e`
- **source:** onboarding
- **slug:** `langhe-wine-accommodation-neive`
- **città:** Neive
- **indirizzo:** via tetti, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/langhe-wine-accommodation-neive
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15484871807664754300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/langhe-wine-accommodation-neive.it.html

### 10. Villa Gallina
- **id:** `087a79c4-bbcf-4a6f-8537-62691c546087`
- **source:** onboarding
- **slug:** `villa-gallina-castagnole-delle-lanze`
- **città:** Neive
- **indirizzo:** Via Gallina, 24, 12052 Neive CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gallina-castagnole-delle-lanze
- **sito:** http://villagallina.com/
- **Google Maps:** https://maps.google.com/?cid=15452787993387813074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gallina-castagnole-delle-lanze.it.html

### 11. Phi Hotel Piajo
- **id:** `49bda447-f6e2-455d-b93a-a40a7acd4727`
- **source:** onboarding
- **slug:** `phi-hotel-piajo-nembro`
- **città:** Nembro
- **indirizzo:** Via Piajo, 1, 24027 Nembro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-piajo-nembro
- **sito:** http://phihotelpiajo.com/
- **Google Maps:** https://maps.google.com/?cid=13530284867533466513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-piajo-nembro.it.html

### 12. Villa Sant'Antonio
- **id:** `6737f3c3-9fac-485c-944c-34800f5b90fc`
- **source:** onboarding
- **slug:** `villa-sant-antonio-nembro`
- **città:** Nembro
- **indirizzo:** Via Raffaello Sanzio, 3, 24027 Nembro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sant-antonio-nembro
- **sito:** http://www.villasantantonio.eu/
- **Google Maps:** https://maps.google.com/?cid=15862322303859746451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sant-antonio-nembro.it.html

### 13. Ristorante e Albergo Diffuso Lo Specchio di Diana
- **id:** `4df8ad5b-07d6-46db-966f-872387af848f`
- **source:** onboarding
- **slug:** `ristorante-e-albergo-diffuso-lo-specchio-di-dian-nemi`
- **città:** Nemi
- **indirizzo:** Corso Vittorio Emanuele, 11, 00074 Nemi RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-albergo-diffuso-lo-specchio-di-dian-nemi
- **sito:** https://www.specchiodidiana.it/
- **Google Maps:** https://maps.google.com/?cid=6209200571134454487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-albergo-diffuso-lo-specchio-di-dian-nemi.it.html

### 14. Hotel Antico Residence Roma
- **id:** `f727b61f-d826-4cba-92ea-16e304ed2da3`
- **source:** onboarding
- **slug:** `hotel-antico-residence-roma-nepi`
- **città:** Nepi
- **indirizzo:** Via Cassia, Km 37, 01036 Nepi VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antico-residence-roma-nepi
- **sito:** http://www.hotelanticoresidenceroma.eu/
- **Google Maps:** https://maps.google.com/?cid=2056377082040263557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antico-residence-roma-nepi.it.html

### 15. Albergo Ristorante Zio Mamo
- **id:** `5785b2a1-03ad-4a48-9b4a-2631d7463076`
- **source:** onboarding
- **slug:** `albergo-ristorante-zio-mamo-nereto`
- **città:** Nereto
- **indirizzo:** Via Giuseppe Garibaldi, 8, 64015 Nereto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-zio-mamo-nereto
- **sito:** http://www.ziomamo.it/
- **Google Maps:** https://maps.google.com/?cid=3194142596924615301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-zio-mamo-nereto.it.html

### 16. Europa Hotel
- **id:** `d7eb218c-6c5e-4c0f-802b-16e5f3ad80c2`
- **source:** onboarding
- **slug:** `europa-hotel-nereto`
- **città:** Nereto
- **indirizzo:** Viale Europa, 22, 64015 Nereto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/europa-hotel-nereto
- **sito:** http://www.hotel-europa.eu/
- **Google Maps:** https://maps.google.com/?cid=1927368423422790341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/europa-hotel-nereto.it.html

### 17. Hotel dei Giardini
- **id:** `90f98977-536a-4a48-a57c-357b13906b20`
- **source:** onboarding
- **slug:** `hotel-dei-giardini-nerviano`
- **città:** Nerviano
- **indirizzo:** Via dei Giardini, 8, 20014 Nerviano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-giardini-nerviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12685175580867563875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-giardini-nerviano.it.html

### 18. Ristorante e Hotel Locanda del Villoresi
- **id:** `549d3d06-b700-494f-a68f-0b2c078ae55d`
- **source:** onboarding
- **slug:** `ristorante-e-hotel-locanda-del-villoresi-nerviano`
- **città:** Nerviano
- **indirizzo:** SS33 del Sempione, 4, 20014 Nerviano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-hotel-locanda-del-villoresi-nerviano
- **sito:** https://locandavilloresi.com/
- **Google Maps:** https://maps.google.com/?cid=13928638627103992299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-hotel-locanda-del-villoresi-nerviano.it.html

### 19. Astura Palace Hotel
- **id:** `cf0cf987-74a2-47be-a201-5704a35d1fbc`
- **source:** onboarding
- **slug:** `astura-palace-hotel-nettuno`
- **città:** Nettuno
- **indirizzo:** V.le Giacomo Matteotti, 75, 00048 Nettuno RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astura-palace-hotel-nettuno
- **sito:** http://www.asturapalace-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=5831939923876803112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astura-palace-hotel-nettuno.it.html

### 20. Favola Affittacamere
- **id:** `52dc1046-2272-4401-b266-3f97a4bc5208`
- **source:** onboarding
- **slug:** `favola-affittacamere-aprilia`
- **città:** Nettuno
- **indirizzo:** Piazza Salvatore Valeri, 4, 00048 Nettuno RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/favola-affittacamere-aprilia
- **sito:** https://favolaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=6405807560003703058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/favola-affittacamere-aprilia.it.html

### 21. Halex Room & Food
- **id:** `9017f5af-0e77-4828-9e57-7226d990804b`
- **source:** onboarding
- **slug:** `halex-room-food-nettuno`
- **città:** Nettuno
- **indirizzo:** Via Friuli, 10, 00048 Nettuno RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/halex-room-food-nettuno
- **sito:** https://www.halex.it/it
- **Google Maps:** https://maps.google.com/?cid=5400729650464723404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/halex-room-food-nettuno.it.html

### 22. Off House Borgo Suite, Nettuno
- **id:** `f1dd59b1-e1d7-4217-b8f2-767d3ad40815`
- **source:** onboarding
- **slug:** `off-house-borgo-suite-nettuno-nettuno`
- **città:** Nettuno
- **indirizzo:** Via del Baluardo, 19, 00048 Nettuno RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/off-house-borgo-suite-nettuno-nettuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5157544338603284072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/off-house-borgo-suite-nettuno-nettuno.it.html

### 23. Salento Relax
- **id:** `b3215176-3b31-4dc6-a250-47068437c224`
- **source:** onboarding
- **slug:** `salento-relax-neviano`
- **città:** Neviano
- **indirizzo:** Via Armando Diaz, 31, 73040 Neviano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salento-relax-neviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13930534391189508083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salento-relax-neviano.it.html

### 24. Agriturismo Ercolana
- **id:** `341ddffa-78f2-490c-b875-ad6762195e59`
- **source:** onboarding
- **slug:** `agriturismo-ercolana-neviglie`
- **città:** Neviglie
- **indirizzo:** Località Tinella, 25, 12050 Neviglie CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ercolana-neviglie
- **sito:** http://www.agriturismoercolana.it/
- **Google Maps:** https://maps.google.com/?cid=11675139939526355691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ercolana-neviglie.it.html

### 25. 1 Hotel Central Park
- **id:** `02c2a75f-db61-45b6-8beb-eb25e1a6ac35`
- **source:** onboarding
- **slug:** `1-hotel-central-park-new-york`
- **città:** New York
- **indirizzo:** 1414 6th Ave, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1-hotel-central-park-new-york
- **sito:** https://www.1hotels.com/central-park?utm_source=google-gbp&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=13516660796584630854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1-hotel-central-park-new-york.it.html

### 26. Ameritania Hotel at Times Square
- **id:** `32b25fc3-0b96-468b-a856-f2aac769940a`
- **source:** onboarding
- **slug:** `ameritania-hotel-at-times-square-new-york`
- **città:** New York
- **indirizzo:** 230 W 54th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ameritania-hotel-at-times-square-new-york
- **sito:** https://www.ameritanianyc.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing
- **Google Maps:** https://maps.google.com/?cid=10854502885960922011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ameritania-hotel-at-times-square-new-york.it.html

### 27. Arlo NoMad
- **id:** `7c0885b7-aa0e-4958-be38-c51785195890`
- **source:** onboarding
- **slug:** `arlo-nomad-new-york`
- **città:** New York
- **indirizzo:** 11 E 31st St, New York, NY 10016
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arlo-nomad-new-york
- **sito:** https://arlohotels.com/nomad/
- **Google Maps:** https://maps.google.com/?cid=5701512135176532967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arlo-nomad-new-york.it.html

### 28. Arthouse Hotel New York City
- **id:** `3a7fe9e9-8313-4b01-abfa-f5607457dd36`
- **source:** onboarding
- **slug:** `arthouse-hotel-new-york-city-new-york`
- **città:** New York
- **indirizzo:** 2178 Broadway at, W 77th St, New York, NY 10024
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arthouse-hotel-new-york-city-new-york
- **sito:** https://www.arthousehotelnyc.com/
- **Google Maps:** https://maps.google.com/?cid=15122915808445215874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arthouse-hotel-new-york-city-new-york.it.html

### 29. Belvedere Hotel
- **id:** `d7552d48-cbdc-4693-bc36-1fba0f9a4328`
- **source:** onboarding
- **slug:** `belvedere-hotel-new-york`
- **città:** New York
- **indirizzo:** 319 W 48th St, New York, NY 10036
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-hotel-new-york
- **sito:** https://www.belvederehotelnyc.com/?utm_source=google&utm_medium=Local+SEO&utm_campaign=Google+Business+Profile
- **Google Maps:** https://maps.google.com/?cid=13569886834712945154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-hotel-new-york.it.html

### 30. Dream Midtown, by Hyatt
- **id:** `b795d577-4240-498a-805f-a8e0d3bd42b0`
- **source:** onboarding
- **slug:** `dream-midtown-by-hyatt-new-york`
- **città:** New York
- **indirizzo:** 210 W 55th St, New York, NY 10019
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dream-midtown-by-hyatt-new-york
- **sito:** https://www.hyatt.com/dream-hotels/en-US/nycdm-dream-midtown?src=corp_lclb_google_seo_nycdm&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=12028643320981984946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dream-midtown-by-hyatt-new-york.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
