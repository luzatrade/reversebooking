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

## Batch 327 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta Miranda
- **id:** `89208948-ae75-41b0-a326-0c09b5313752`
- **source:** onboarding
- **slug:** `tenuta-miranda-cassinasco`
- **città:** Cassinasco
- **indirizzo:** Regione Pelazzi, 189, 14050 Cassinasco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-miranda-cassinasco
- **sito:** http://tenuta-miranda.com/
- **Google Maps:** https://maps.google.com/?cid=10658007327371141060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-miranda-cassinasco.it.html

### 2. Affittacamere la Chicca di Sartoris Lorenzo Giovanni
- **id:** `a833d85e-5fd4-48e7-bac1-a1e1a1dae229`
- **source:** onboarding
- **slug:** `affittacamere-la-chicca-di-sartoris-lorenzo-giov-bruno`
- **città:** Cassine
- **indirizzo:** Via Sticca, 16, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-chicca-di-sartoris-lorenzo-giov-bruno
- **sito:** http://www.chiccahotel.it/
- **Google Maps:** https://maps.google.com/?cid=3764678565252745524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-chicca-di-sartoris-lorenzo-giov-bruno.it.html

### 3. Agriturismo Da.matra'
- **id:** `a124cd24-2047-49e2-aa2b-efdabf80db14`
- **source:** onboarding
- **slug:** `agriturismo-da-matra-cassine`
- **città:** Cassine
- **indirizzo:** Str. Pizio, 16, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-matra-cassine
- **sito:** http://www.damatracassine.com/
- **Google Maps:** https://maps.google.com/?cid=12847463259615117393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-matra-cassine.it.html

### 4. Agriturismo il Buonvicino
- **id:** `b655749b-ebf7-4e16-8bb1-28f2fdced39e`
- **source:** onboarding
- **slug:** `agriturismo-il-buonvicino-cassine`
- **città:** Cassine
- **indirizzo:** Strada Ricaldone di Sotto, 64, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-buonvicino-cassine
- **sito:** https://www.ilbuonvicinoagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=1307933393426525223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-buonvicino-cassine.it.html

### 5. Agriturismo La.ti.mi.da
- **id:** `db2d75d4-07bc-4cd5-9ce3-420945700995`
- **source:** onboarding
- **slug:** `agriturismo-la-ti-mi-da-cassine`
- **città:** Cassine
- **indirizzo:** Strada Ricaldone Di Sotto, 28, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ti-mi-da-cassine
- **sito:** https://travellingmark.com/agriturismo-la-ti-mi-da-italy
- **Google Maps:** https://maps.google.com/?cid=11252625055545765801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ti-mi-da-cassine.it.html

### 6. Casa Pizio
- **id:** `43df3a8b-c297-408f-992f-376b64b6cd64`
- **source:** onboarding
- **slug:** `casa-pizio-cassine`
- **città:** Cassine
- **indirizzo:** Str. Pizio, 6, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-pizio-cassine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3784292845429130108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-pizio-cassine.it.html

### 7. Cascina Valtignosa - camere con vigna
- **id:** `9bd2ef74-755b-4380-b0d7-7ec1177f11e6`
- **source:** onboarding
- **slug:** `cascina-valtignosa-camere-con-vigna-cassine`
- **città:** Cassine
- **indirizzo:** SP233, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-valtignosa-camere-con-vigna-cassine
- **sito:** http://www.marencovini.com/
- **Google Maps:** https://maps.google.com/?cid=3452925331463588043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-valtignosa-camere-con-vigna-cassine.it.html

### 8. Ristorante Pizzeria B & B Passeggeri ampio dehor estivo
- **id:** `5e98e108-f651-48a5-a9b5-2e85c63b6277`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-b-b-passeggeri-ampio-dehor-e-cassine`
- **città:** Cassine
- **indirizzo:** Corso Guglielmo Marconi, 14, 15016 Cassine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-b-b-passeggeri-ampio-dehor-e-cassine
- **sito:** http://passeggericlubhouse.it/
- **Google Maps:** https://maps.google.com/?cid=13153306737417403031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-b-b-passeggeri-ampio-dehor-e-cassine.it.html

### 9. Agriturismo Aia
- **id:** `86e7c6eb-54c5-4e0c-8006-b7ac833a7dc7`
- **source:** onboarding
- **slug:** `agriturismo-aia-cassinetta-di-lugagnano`
- **città:** Cassinetta di Lugagnano
- **indirizzo:** ALZAIA NAVIGLIO GRANDE N. 1, Cascina dei Piatti, 20081 Cassinetta di Lugagnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aia-cassinetta-di-lugagnano
- **sito:** http://www.agriturismoaia.it/
- **Google Maps:** https://maps.google.com/?cid=14825925328240253177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aia-cassinetta-di-lugagnano.it.html

### 10. Agriturismo Il Pioppeto
- **id:** `39ad49ab-87a8-42ba-8203-fa7233047658`
- **source:** onboarding
- **slug:** `agriturismo-il-pioppeto-cassino`
- **città:** Cassino
- **indirizzo:** Strada Provinciale 81, 44, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-pioppeto-cassino
- **sito:** http://www.pioppetocassino.com/
- **Google Maps:** https://maps.google.com/?cid=15047917579138026757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-pioppeto-cassino.it.html

### 11. Aria di casa Experience
- **id:** `472b777e-d6db-49ac-950e-bdc0b53f5af5`
- **source:** onboarding
- **slug:** `aria-di-casa-experience-cassino`
- **città:** Cassino
- **indirizzo:** Via degli Eroi, 6, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aria-di-casa-experience-cassino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3012992234413041241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aria-di-casa-experience-cassino.it.html

### 12. B&B L'EDEN
- **id:** `1e995cef-d3bf-4174-bd5b-5374ce4ad579`
- **source:** onboarding
- **slug:** `b-b-l-eden-cassino`
- **città:** Cassino
- **indirizzo:** Via Sant'Angelo, 13, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-eden-cassino
- **sito:** http://www.bbleden.it/
- **Google Maps:** https://maps.google.com/?cid=6545022518305944533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-eden-cassino.it.html

### 13. B&B La Costa
- **id:** `d17181b6-8dd4-49fb-a09f-661d1915a242`
- **source:** onboarding
- **slug:** `b-b-la-costa-cassino`
- **città:** Cassino
- **indirizzo:** Via Caira, 35, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-costa-cassino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9952854540779905363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-costa-cassino.it.html

### 14. B&B Le Camerette di Edda cin:IT060019C1CYQMM9U3
- **id:** `21ae921f-f8e5-4c6f-ab18-b67599097f71`
- **source:** onboarding
- **slug:** `b-b-le-camerette-di-edda-cin-it060019c1cyqmm9u3-cassino`
- **città:** Cassino
- **indirizzo:** Via Raccordo Ausonia, 8, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camerette-di-edda-cin-it060019c1cyqmm9u3-cassino
- **sito:** https://wa.me/393388741148
- **Google Maps:** https://maps.google.com/?cid=551782802949949925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camerette-di-edda-cin-it060019c1cyqmm9u3-cassino.it.html

### 15. B&B Le Palme
- **id:** `8ef87355-fe6f-42d4-ab03-f7758ea52297`
- **source:** onboarding
- **slug:** `b-b-le-palme-cassino`
- **città:** Cassino
- **indirizzo:** Via Sant'Antonino, 63, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-palme-cassino
- **sito:** http://www.lepalmebnb.com/
- **Google Maps:** https://maps.google.com/?cid=2355630752225247015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-palme-cassino.it.html

### 16. Best Western Hotel Rocca
- **id:** `adeb1f84-eaf6-4d10-9fee-6b3d25a360ce`
- **source:** onboarding
- **slug:** `best-western-hotel-rocca-cassino`
- **città:** Cassino
- **indirizzo:** Via Sferracavalli, 105, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-rocca-cassino
- **sito:** http://www.hotelrocca.it/
- **Google Maps:** https://maps.google.com/?cid=16464648500979540271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-rocca-cassino.it.html

### 17. Domus Cassino Centro
- **id:** `a83e6ea4-e5f0-4237-9f60-61b62a38cdd7`
- **source:** onboarding
- **slug:** `domus-cassino-centro-cassino`
- **città:** Cassino
- **indirizzo:** Viale Dante, 6, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-cassino-centro-cassino
- **sito:** https://03043.it/
- **Google Maps:** https://maps.google.com/?cid=4144637930900089001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-cassino-centro-cassino.it.html

### 18. Edra Palace Hotel
- **id:** `2c4892b7-87b4-41db-b7dd-e0805887805b`
- **source:** onboarding
- **slug:** `edra-palace-hotel-cassino`
- **città:** Cassino
- **indirizzo:** Via Ausonia, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edra-palace-hotel-cassino
- **sito:** http://www.edrapalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2630722415211621737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edra-palace-hotel-cassino.it.html

### 19. Grand Hotel Pavone
- **id:** `bda3eab8-4987-41f9-8d2b-6eef1b8c25bf`
- **source:** onboarding
- **slug:** `grand-hotel-pavone-cassino`
- **città:** Cassino
- **indirizzo:** Via Ausonia, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-pavone-cassino
- **sito:** http://www.ghpavone.com/
- **Google Maps:** https://maps.google.com/?cid=6717728461228737185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-pavone-cassino.it.html

### 20. Hotel Continental Cassino
- **id:** `0a3f35ed-3ded-4bfa-b390-620311b3e672`
- **source:** onboarding
- **slug:** `hotel-continental-cassino-cassino`
- **città:** Cassino
- **indirizzo:** Piazza Alcide De Gasperi, 4, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-cassino-cassino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13201430935576294281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-cassino-cassino.it.html

### 21. Hotel Diana
- **id:** `7cb05665-e6da-49a8-bc65-e0da3ae0db7e`
- **source:** onboarding
- **slug:** `hotel-diana-cassino`
- **città:** Cassino
- **indirizzo:** Via Ausonia, 22, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diana-cassino
- **sito:** http://facebook.com/hoteldianacassino
- **Google Maps:** https://maps.google.com/?cid=708654793980415042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diana-cassino.it.html

### 22. Hotel Forum Palace Cassino
- **id:** `2caf6be9-6595-40f8-8c6e-f3b6e67eac51`
- **source:** onboarding
- **slug:** `hotel-forum-palace-cassino-cassino`
- **città:** Cassino
- **indirizzo:** Via Casilina Nord, km. 136,500/180, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-forum-palace-cassino-cassino
- **sito:** http://www.hotelforumpalace.it/
- **Google Maps:** https://maps.google.com/?cid=11902497349415467053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-forum-palace-cassino-cassino.it.html

### 23. Hotel La Pace - Experience
- **id:** `69367b5f-da42-4596-99e1-b014f07ce4e9`
- **source:** onboarding
- **slug:** `hotel-la-pace-experience-cassino`
- **città:** Cassino
- **indirizzo:** Via Abruzzi, 16, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-experience-cassino
- **sito:** http://www.hotellapacecassino.it/
- **Google Maps:** https://maps.google.com/?cid=8375045401551997003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-experience-cassino.it.html

### 24. Hotel Piazza Marconi
- **id:** `42ce8fb8-68b0-46b4-b488-9c9a5c82ff6d`
- **source:** onboarding
- **slug:** `hotel-piazza-marconi-cassino`
- **città:** Cassino
- **indirizzo:** Via Guglielmo Marconi, 25, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piazza-marconi-cassino
- **sito:** https://www.hotelpiazzamarconi.it/public/index.php/it/camere
- **Google Maps:** https://maps.google.com/?cid=4298311491028164685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piazza-marconi-cassino.it.html

### 25. Hotel Ristorante Al Boschetto Cassino
- **id:** `1b355aeb-3900-4e2b-8170-3ae190ef955a`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-boschetto-cassino-cassino`
- **città:** Cassino
- **indirizzo:** Via Ausonia, 54, SR, 630 KM 0/300, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-boschetto-cassino-cassino
- **sito:** http://www.hotelristorantealboschetto.it/
- **Google Maps:** https://maps.google.com/?cid=10181301974334745989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-boschetto-cassino-cassino.it.html

### 26. Hotel Ristorante La Campagnola
- **id:** `1990f68d-1c2c-4c55-b13e-5c5f9f17d0ea`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-campagnola-cassino`
- **città:** Cassino
- **indirizzo:** SR630, 24, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-campagnola-cassino
- **sito:** http://www.hotellacampagnola.it/
- **Google Maps:** https://maps.google.com/?cid=13974767675589041871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-campagnola-cassino.it.html

### 27. IL COLOSSEO B&B CASSINO
- **id:** `b8f24a45-caf7-4481-8e32-63fb0cd4e75c`
- **source:** onboarding
- **slug:** `il-colosseo-b-b-cassino-cassino`
- **città:** Cassino
- **indirizzo:** V.Gaetano di Biasio, 222, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colosseo-b-b-cassino-cassino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13639016327654915183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colosseo-b-b-cassino-cassino.it.html

### 28. La stazione di posta
- **id:** `27d64970-e06d-49bb-8455-578dcf1c1337`
- **source:** onboarding
- **slug:** `la-stazione-di-posta-cassino`
- **città:** Cassino
- **indirizzo:** Via degli Eroi, 9, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-di-posta-cassino
- **sito:** https://www.bed-and-breakfast.it/it/lazio/la-stazione-di-posta-cassino/61420
- **Google Maps:** https://maps.google.com/?cid=2825496218188839535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-di-posta-cassino.it.html

### 29. La Suite
- **id:** `48668023-4c99-4387-99bc-e1b07c0302f4`
- **source:** onboarding
- **slug:** `la-suite-cassino`
- **città:** Cassino
- **indirizzo:** Via Enrico de Nicola, 151, 03043 Cassino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-suite-cassino
- **sito:** https://mariarecommends.eu/la-suite-cassino-italy
- **Google Maps:** https://maps.google.com/?cid=10680744387425430945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-suite-cassino.it.html

### 30. Agriturismo Il Magicorto
- **id:** `a1139a4f-9928-47b8-9918-5c5bbd16951c`
- **source:** onboarding
- **slug:** `agriturismo-il-magicorto-cassola`
- **città:** Cassola
- **indirizzo:** Via Don Luigi Bressan, 46, 36022 San Zeno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-magicorto-cassola
- **sito:** http://www.ilmagicorto.com/
- **Google Maps:** https://maps.google.com/?cid=18437159777192551933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-magicorto-cassola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
