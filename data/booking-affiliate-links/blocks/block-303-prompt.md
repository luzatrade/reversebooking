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

## Batch 303 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo La Solitaria
- **id:** `e8e2d3bf-df48-4453-bfe2-af2bd339884b`
- **source:** onboarding
- **slug:** `albergo-la-solitaria-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Statale Regina, 333, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-solitaria-carlazzo
- **sito:** http://www.albergolasolitaria.it/
- **Google Maps:** https://maps.google.com/?cid=4685173028444786486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-solitaria-carlazzo.it.html

### 2. Camping Ranocchio
- **id:** `db2da3ef-ad30-408f-a9cb-556cc3c55400`
- **source:** onboarding
- **slug:** `camping-ranocchio-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Al Lago, 139 A, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-ranocchio-carlazzo
- **sito:** http://www.campingranocchio.com/
- **Google Maps:** https://maps.google.com/?cid=16973437791672522222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-ranocchio-carlazzo.it.html

### 3. Fiore Gottro
- **id:** `91ca100b-7c38-4d4f-9baf-234bc13139c2`
- **source:** onboarding
- **slug:** `fiore-gottro-carlazzo`
- **città:** Carlazzo
- **indirizzo:** 143, Via S. Giorgio, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiore-gottro-carlazzo
- **sito:** https://romeit.cyou/fiore-gottro-t80sed
- **Google Maps:** https://maps.google.com/?cid=1172395856488499948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiore-gottro-carlazzo.it.html

### 4. GLI ULIVI
- **id:** `27aa2935-aaae-453b-8432-7c95bb7ac90f`
- **source:** onboarding
- **slug:** `gli-ulivi-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Panoramica, 58, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-ulivi-carlazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16470812549571149579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-ulivi-carlazzo.it.html

### 5. La Cascina
- **id:** `e05359c4-3fa6-4a79-9a1f-bee88c21f808`
- **source:** onboarding
- **slug:** `la-cascina-carlazzo`
- **città:** Carlazzo
- **indirizzo:** 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-carlazzo
- **sito:** https://vacationrentalsinspect.com/la-cascina-carlazzo-italy
- **Google Maps:** https://maps.google.com/?cid=12212007585518083576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-carlazzo.it.html

### 6. Villa Isella Loggio
- **id:** `b1c31762-3189-42ae-ab99-a893a141eef6`
- **source:** onboarding
- **slug:** `villa-isella-loggio-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Cadreglio, 29, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-isella-loggio-carlazzo
- **sito:** https://alisastraveltips.com/villa-isella-loggio-italy
- **Google Maps:** https://maps.google.com/?cid=3156687835967638417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-isella-loggio-carlazzo.it.html

### 7. Villaggio turistico lago dorato
- **id:** `7a2b1747-1282-48ec-9740-94f10a634dfb`
- **source:** onboarding
- **slug:** `villaggio-turistico-lago-dorato-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Al Lago, 139, 22010 Carlazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-turistico-lago-dorato-carlazzo
- **sito:** https://www.lagodorato.com/it
- **Google Maps:** https://maps.google.com/?cid=7594295694863060304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-turistico-lago-dorato-carlazzo.it.html

### 8. Workation Castle
- **id:** `8aedd93d-6cb8-4430-a40d-58fd6085497e`
- **source:** onboarding
- **slug:** `workation-castle-carlazzo`
- **città:** Carlazzo
- **indirizzo:** Via Castello, 10, 22010 Castello CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/workation-castle-carlazzo
- **sito:** https://workationcastle.com/
- **Google Maps:** https://maps.google.com/?cid=15964110284496484400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/workation-castle-carlazzo.it.html

### 9. Agriturismo Le Chiuse
- **id:** `58b77d2a-6730-48b4-9800-3df8d6fa5524`
- **source:** onboarding
- **slug:** `agriturismo-le-chiuse-carlentini`
- **città:** Carlentini
- **indirizzo:** Contrada Contado, snc, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-chiuse-carlentini
- **sito:** http://www.lechiuse.net/
- **Google Maps:** https://maps.google.com/?cid=7877721924532394039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-chiuse-carlentini.it.html

### 10. Agriturismo Roccadia
- **id:** `a3f2538a-24f2-4603-b6ac-6d6a4500af7a`
- **source:** onboarding
- **slug:** `agriturismo-roccadia-carlentini`
- **città:** Carlentini
- **indirizzo:** C.Da Roccadia Sn, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-roccadia-carlentini
- **sito:** https://www.roccadia.com/
- **Google Maps:** https://maps.google.com/?cid=5634498094175274462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-roccadia-carlentini.it.html

### 11. B.& B. Cavour
- **id:** `ab93d837-0d23-4289-874e-88742c1b14db`
- **source:** onboarding
- **slug:** `b-b-cavour-carlentini`
- **città:** Carlentini
- **indirizzo:** Via Cavour, 53, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cavour-carlentini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3982822589236236439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cavour-carlentini.it.html

### 12. B&B Vittoria House
- **id:** `50b501eb-8b96-4c8b-ab07-2f1426d77d59`
- **source:** onboarding
- **slug:** `b-b-vittoria-house-carlentini`
- **città:** Carlentini
- **indirizzo:** Contrada Madonna Marcellino, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vittoria-house-carlentini
- **sito:** https://timrecommends.com/vittoria-house-carlentini-italy
- **Google Maps:** https://maps.google.com/?cid=10618855176467185180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vittoria-house-carlentini.it.html

### 13. Borgo Nocchiara
- **id:** `c895ba73-faec-4951-8338-88667a94dc4a`
- **source:** onboarding
- **slug:** `borgo-nocchiara-carlentini`
- **città:** Carlentini
- **indirizzo:** SP95, 96010 Villasmundo SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-nocchiara-carlentini
- **sito:** https://borgonocchiara.com/
- **Google Maps:** https://maps.google.com/?cid=14837240974546460275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-nocchiara-carlentini.it.html

### 14. i Santuzzi BeB
- **id:** `9ae038d4-44f7-4131-892a-8f89c79672ba`
- **source:** onboarding
- **slug:** `i-santuzzi-beb-carlentini`
- **città:** Carlentini
- **indirizzo:** V. Antonio Gramsci, 52, 96013 Carlentini Nord SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-santuzzi-beb-carlentini
- **sito:** http://www.isantuzzi.com/
- **Google Maps:** https://maps.google.com/?cid=3049225237607507269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-santuzzi-beb-carlentini.it.html

### 15. Il Giardino del Sole
- **id:** `65c8ed15-a8d2-40d6-8173-9d1d2298207f`
- **source:** onboarding
- **slug:** `il-giardino-del-sole-carlentini`
- **città:** Carlentini
- **indirizzo:** Contrada San Demetrio, sn, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-del-sole-carlentini
- **sito:** http://www.ilgiardinodelsole.it/
- **Google Maps:** https://maps.google.com/?cid=10435879826466703894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-del-sole-carlentini.it.html

### 16. La Terrazza di Cirico'
- **id:** `32d34b7a-176d-4f19-be40-3ae7518f7f08`
- **source:** onboarding
- **slug:** `la-terrazza-di-cirico-carlentini`
- **città:** Carlentini
- **indirizzo:** Contrada "Ciricò, snc, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-cirico-carlentini
- **sito:** https://laterrazzadicirico.com/
- **Google Maps:** https://maps.google.com/?cid=2016738578344241573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-cirico-carlentini.it.html

### 17. Le Terre Di San Domenico
- **id:** `0b7556b7-4403-465f-ab60-93db48c82548`
- **source:** onboarding
- **slug:** `le-terre-di-san-domenico-carlentini`
- **città:** Carlentini
- **indirizzo:** contrada san domenico sp.57 km 4 Carlentini, 96010 Brucoli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terre-di-san-domenico-carlentini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1614885896857016994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terre-di-san-domenico-carlentini.it.html

### 18. Villa Rea Comfort & Relax
- **id:** `ff7df23c-5758-41c0-be6e-e6c6ded49770`
- **source:** onboarding
- **slug:** `villa-rea-comfort-relax-carlentini`
- **città:** Carlentini
- **indirizzo:** Via Padre Luciano Aletta, 6, 96013 Carlentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rea-comfort-relax-carlentini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11293484503831234473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rea-comfort-relax-carlentini.it.html

### 19. Agriturismo I Guardiani
- **id:** `07c288f4-5215-4686-9920-0caf6c9fa420`
- **source:** onboarding
- **slug:** `agriturismo-i-guardiani-carlino`
- **città:** Carlino
- **indirizzo:** Via Levaduzza, 30, 33050 Carlino UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-guardiani-carlino
- **sito:** http://www.iguardiani.it/
- **Google Maps:** https://maps.google.com/?cid=3137413492898248052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-guardiani-carlino.it.html

### 20. Agriturismo il Picchio - Az.vinicola CASALI AURELIA
- **id:** `4c81036e-a108-4f2e-902b-1a908a2febd7`
- **source:** onboarding
- **slug:** `agriturismo-il-picchio-az-vinicola-casali-aureli-carlino`
- **città:** Carlino
- **indirizzo:** Via Nazionale, 3, 33050 Castions di Strada UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-picchio-az-vinicola-casali-aureli-carlino
- **sito:** http://www.agriturismoilpicchio.it/
- **Google Maps:** https://maps.google.com/?cid=13314644560355753443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-picchio-az-vinicola-casali-aureli-carlino.it.html

### 21. Alla Posta - Albergo - Camere - Affittacamere
- **id:** `26e00473-fc2a-48d6-9308-4b3d1ffc7adf`
- **source:** onboarding
- **slug:** `alla-posta-albergo-camere-affittacamere-carlino`
- **città:** Carlino
- **indirizzo:** Via Roma, 30, 33058 San Giorgio di Nogaro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-posta-albergo-camere-affittacamere-carlino
- **sito:** http://www.allapostabeb.com/
- **Google Maps:** https://maps.google.com/?cid=8615350886008722603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-posta-albergo-camere-affittacamere-carlino.it.html

### 22. Hotel Trieste
- **id:** `f76ceb82-aee1-46c3-9c0d-dcb4908d03e3`
- **source:** onboarding
- **slug:** `hotel-trieste-carlino`
- **città:** Carlino
- **indirizzo:** Via Terza Armata, 40, 33058 San Giorgio di Nogaro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trieste-carlino
- **sito:** http://www.hoteltrieste.biz/
- **Google Maps:** https://maps.google.com/?cid=4599341950284253783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trieste-carlino.it.html

### 23. AQUAMADRE Suites
- **id:** `cec5aa41-723e-4961-984d-3104d9799e9d`
- **source:** onboarding
- **slug:** `aquamadre-suites-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Armando Diaz, 34, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aquamadre-suites-carloforte
- **sito:** https://carlofortesuites.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=17974845572092193284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aquamadre-suites-carloforte.it.html

### 24. B&B Mencin
- **id:** `5bbb5ab7-70f7-4af9-8501-9015c830a1a1`
- **source:** onboarding
- **slug:** `b-b-mencin-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Porta Leone, 24, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mencin-carloforte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18434292703516781916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mencin-carloforte.it.html

### 25. Domo Cicindela Boutique Rooms Centro Carloforte
- **id:** `5ee5dc56-7505-4e0b-b2e9-14181c4c225f`
- **source:** onboarding
- **slug:** `domo-cicindela-boutique-rooms-centro-carloforte-carloforte`
- **città:** Carloforte
- **indirizzo:** Piazza Carlo Emanuele III, 17, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-cicindela-boutique-rooms-centro-carloforte-carloforte
- **sito:** https://domocicindela.it/
- **Google Maps:** https://maps.google.com/?cid=3290314107222263942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-cicindela-boutique-rooms-centro-carloforte-carloforte.it.html

### 26. Garden Rooms
- **id:** `7a32ab8c-3478-4b1c-b99f-2264d7877482`
- **source:** onboarding
- **slug:** `garden-rooms-carloforte`
- **città:** Carloforte
- **indirizzo:** Strada Provinciale 102, Km 2/3, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-rooms-carloforte
- **sito:** https://gardenroomscarloforte.top/
- **Google Maps:** https://maps.google.com/?cid=12693346489454150526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-rooms-carloforte.it.html

### 27. Guardia dei Mori
- **id:** `59e5e973-e671-4713-85c6-7770d53a95ec`
- **source:** onboarding
- **slug:** `guardia-dei-mori-carloforte`
- **città:** Carloforte
- **indirizzo:** Localita' Nassetta, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guardia-dei-mori-carloforte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4278115718445727462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guardia-dei-mori-carloforte.it.html

### 28. Hotel California
- **id:** `0a5457de-3441-4f9c-ab36-023fa332637f`
- **source:** onboarding
- **slug:** `hotel-california-carloforte`
- **città:** Carloforte
- **indirizzo:** Via Giuseppe Cavallera, 15, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-california-carloforte
- **sito:** https://www.hotelcaliforniacarloforte.com/
- **Google Maps:** https://maps.google.com/?cid=2698502096282271680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-california-carloforte.it.html

### 29. Hotel Galman
- **id:** `e8be2d6a-2d05-40bd-8677-dbcf03c40e57`
- **source:** onboarding
- **slug:** `hotel-galman-carloforte`
- **città:** Carloforte
- **indirizzo:** località Bellavista, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galman-carloforte
- **sito:** http://www.hotelgalman.it/
- **Google Maps:** https://maps.google.com/?cid=8207490763702899849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galman-carloforte.it.html

### 30. Hotel Hieracon
- **id:** `d7baf299-807a-4246-b90e-b4edf3e426ad`
- **source:** onboarding
- **slug:** `hotel-hieracon-carloforte`
- **città:** Carloforte
- **indirizzo:** Corso C. Cavour, 62, 09014 Carloforte CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hieracon-carloforte
- **sito:** http://www.hotelhieracon.com/
- **Google Maps:** https://maps.google.com/?cid=11221918949876752653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hieracon-carloforte.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
