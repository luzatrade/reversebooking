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

## Batch 622 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Nuovo Albergo Centro
- **id:** `80dd26cc-5d00-481e-9d05-5a5056a4a362`
- **source:** onboarding
- **slug:** `nuovo-albergo-centro-trieste`
- **città:** Trieste
- **indirizzo:** V. Roma, 13, 34132 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-albergo-centro-trieste
- **sito:** http://www.hotelcentrotrieste.it/
- **Google Maps:** https://maps.google.com/?cid=151134129514063601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-albergo-centro-trieste.it.html

### 2. Ponterosso Suite
- **id:** `291ccb55-213b-4d6b-81e1-929c9c56f571`
- **source:** onboarding
- **slug:** `ponterosso-suite-trieste`
- **città:** Trieste
- **indirizzo:** P.za Sant'Antonio Nuovo, 6, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ponterosso-suite-trieste
- **sito:** https://www.ponterossosuite.com/
- **Google Maps:** https://maps.google.com/?cid=6365100993555635723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ponterosso-suite-trieste.it.html

### 3. Savoia Excelsior Palace Trieste - Starhotels Collezione
- **id:** `9f2e6de5-db07-4f69-b852-f671929c099a`
- **source:** onboarding
- **slug:** `savoia-excelsior-palace-trieste-starhotels-colle-trieste`
- **città:** Trieste
- **indirizzo:** Riva del Mandracchio, 4, 34124 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savoia-excelsior-palace-trieste-starhotels-colle-trieste
- **sito:** https://collezione.starhotels.com/en/our-hotels/savoia-excelsior-palace-trieste/
- **Google Maps:** https://maps.google.com/?cid=12144152726500690940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savoia-excelsior-palace-trieste-starhotels-colle-trieste.it.html

### 4. The Gallery Boutique Rooms
- **id:** `63be61c7-7a04-4f6e-9a9d-bb6f38893e2d`
- **source:** onboarding
- **slug:** `the-gallery-boutique-rooms-trieste`
- **città:** Trieste
- **indirizzo:** Galleria Arrigo Protti, 3, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-gallery-boutique-rooms-trieste
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17829190714069462424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-gallery-boutique-rooms-trieste.it.html

### 5. Trieste 411
- **id:** `6bd19d06-73a8-4106-854c-312f201544fd`
- **source:** onboarding
- **slug:** `trieste-411-trieste`
- **città:** Trieste
- **indirizzo:** Via Martiri della Libertà, 7, 34134 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trieste-411-trieste
- **sito:** https://www.trieste411.it/
- **Google Maps:** https://maps.google.com/?cid=9627515587024118743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trieste-411-trieste.it.html

### 6. YouMe Design Place Hotel
- **id:** `788761e4-1182-4921-8a1e-13381e5f78ab`
- **source:** onboarding
- **slug:** `youme-design-place-hotel-trieste`
- **città:** Trieste
- **indirizzo:** Via Mazzini, 3, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/youme-design-place-hotel-trieste
- **sito:** https://www.youmehotel.it/
- **Google Maps:** https://maps.google.com/?cid=14851028256452893002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/youme-design-place-hotel-trieste.it.html

### 7. Lovely Rooms - Guest House Suites
- **id:** `19652b98-0bb9-450a-b19a-9398373ef70f`
- **source:** onboarding
- **slug:** `lovely-rooms-guest-house-suites-triggiano`
- **città:** Triggiano
- **indirizzo:** Via Maria Callas, 8, 70019 Triggiano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lovely-rooms-guest-house-suites-triggiano
- **sito:** https://lovelyrooms.it/
- **Google Maps:** https://maps.google.com/?cid=4139595455974302460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lovely-rooms-guest-house-suites-triggiano.it.html

### 8. Tenuta San Francesco
- **id:** `1d456bff-866b-4a9f-b621-6e7c8b9f4793`
- **source:** onboarding
- **slug:** `tenuta-san-francesco-trinitapoli`
- **città:** Trinitapoli
- **indirizzo:** S.S. 16 km. 736, 76015 Trinitapoli BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-francesco-trinitapoli
- **sito:** http://www.tenutasanfrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=16346039591222030881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-francesco-trinitapoli.it.html

### 9. Borgo Ramezzana Country House
- **id:** `63421500-ea3e-4035-bcc8-d7cb19c10d53`
- **source:** onboarding
- **slug:** `borgo-ramezzana-country-house-trino`
- **città:** Trino
- **indirizzo:** SP7, 3, 13039 Trino VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-ramezzana-country-house-trino
- **sito:** https://www.borgoramezzana.it/
- **Google Maps:** https://maps.google.com/?cid=7423199594508618793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-ramezzana-country-house-trino.it.html

### 10. Hotel Il Convento
- **id:** `83783dcd-003a-4221-9f04-b635c1d635c7`
- **source:** onboarding
- **slug:** `hotel-il-convento-trino`
- **città:** Trino
- **indirizzo:** Via Hermada, 3/A, 13039 Trino VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-convento-trino
- **sito:** https://www.ilconventoditrino.com/
- **Google Maps:** https://maps.google.com/?cid=2781001518612744914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-convento-trino.it.html

### 11. Borgo Abacena Country Resort
- **id:** `b394a600-ebe7-4bec-b723-00e02b719905`
- **source:** onboarding
- **slug:** `borgo-abacena-country-resort-tripi`
- **città:** Tripi
- **indirizzo:** SP116, 98060 Tripi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-abacena-country-resort-tripi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16687925202381554217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-abacena-country-resort-tripi.it.html

### 12. Agriturismo Montebi
- **id:** `e7036441-55ed-4158-9e9a-7127e5ab85c3`
- **source:** onboarding
- **slug:** `agriturismo-montebi-trisobbio`
- **città:** Trisobbio
- **indirizzo:** Cascina Montebi, 113, 15070 Trisobbio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-montebi-trisobbio
- **sito:** https://www.montebi.it/
- **Google Maps:** https://maps.google.com/?cid=16177886597215191909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-montebi-trisobbio.it.html

### 13. B&B è chiuso definitivamente
- **id:** `300ef6ff-057b-440d-bae0-d4e5e33e1992`
- **source:** onboarding
- **slug:** `b-b-e-chiuso-definitivamente-trisobbio`
- **città:** Trisobbio
- **indirizzo:** Via Italia, 7, 15070 Trisobbio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-chiuso-definitivamente-trisobbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9933057908155385169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-chiuso-definitivamente-trisobbio.it.html

### 14. Cascina Madonnina
- **id:** `a65f6f33-261c-488d-b8ed-745691f2dde9`
- **source:** onboarding
- **slug:** `cascina-madonnina-trisobbio`
- **città:** Trisobbio
- **indirizzo:** Cascina Madonnina, 55, 15070 Trisobbio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-madonnina-trisobbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2809510608997304248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-madonnina-trisobbio.it.html

### 15. B&B ALLE SCALETTE - Bed and Breakfast Trissino (Vicenza)
- **id:** `a0727f49-9770-4761-ab35-055735191cc4`
- **source:** onboarding
- **slug:** `b-b-alle-scalette-bed-and-breakfast-trissino-vic-trissino`
- **città:** Trissino
- **indirizzo:** Via 4 Novembre, 37, 36070 Trissino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alle-scalette-bed-and-breakfast-trissino-vic-trissino
- **sito:** http://www.bblescalette.it/
- **Google Maps:** https://maps.google.com/?cid=16608822495458284385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alle-scalette-bed-and-breakfast-trissino-vic-trissino.it.html

### 16. Hotel Ca Masieri
- **id:** `0d43fc1e-8310-4196-a201-19a678f54ee4`
- **source:** onboarding
- **slug:** `hotel-ca-masieri-trissino`
- **città:** Trissino
- **indirizzo:** Via Masieri, 16, 36070 Trissino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-masieri-trissino
- **sito:** https://www.camasieri.com/
- **Google Maps:** https://maps.google.com/?cid=12637734758656152032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-masieri-trissino.it.html

### 17. Susanna Alloggio Turistico
- **id:** `14023b4b-41df-46fc-a6bd-94611f6b2f4b`
- **source:** onboarding
- **slug:** `susanna-alloggio-turistico-trissino`
- **città:** Trissino
- **indirizzo:** V. Postale Vecchia, 14/a, 36070 Trissino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/susanna-alloggio-turistico-trissino
- **sito:** https://www.booking.com/hotel/it/susanna-alloggio-turistico.it.html?aid=393655&label=msn-qyZ*gp2NZGwh6RUJoqttZA-80745385520650:tikwd-17192963200:loc-93:neo:mtp:lp1861:dec:qssusanna%20alloggio%20turistico%20booking&sid=762ff778113a9c0dee1831cbf7684f5d&dest_id=12741162;dest_type=hotel;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;req_adults=2;req_children=0;room1=A,A;sb_price_type=total;sr_order=popularity;srepoch=1726132633;srpvid=b15f4147101403d6;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=2994696582491231757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/susanna-alloggio-turistico-trissino.it.html

### 18. Hotel Fossati Di Fossati Antonio Snc
- **id:** `28d12e53-28db-4e32-bba1-d3be21a52142`
- **source:** onboarding
- **slug:** `hotel-fossati-di-fossati-antonio-snc-triuggio`
- **città:** Triuggio
- **indirizzo:** Via Conte Paolo Taverna, 20, 20844 Triuggio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fossati-di-fossati-antonio-snc-triuggio
- **sito:** http://www.hotelfossati.it/
- **Google Maps:** https://maps.google.com/?cid=14779130804835261971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fossati-di-fossati-antonio-snc-triuggio.it.html

### 19. Affittacamere Al Piano 32
- **id:** `5431132f-8a91-46a0-a88d-b720f22986af`
- **source:** onboarding
- **slug:** `affittacamere-al-piano-32-bagnoli-del-trigno`
- **città:** Trivento
- **indirizzo:** Via Piano, 32, 86029 Trivento CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-piano-32-bagnoli-del-trigno
- **sito:** https://hotelit.cyou/affittacamere-al-piano-847hae
- **Google Maps:** https://maps.google.com/?cid=13415136076784096495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-piano-32-bagnoli-del-trigno.it.html

### 20. Bed&Breakfast La Caruscia
- **id:** `993dc1ac-c5a0-4dec-abaa-856bc635bbfb`
- **source:** onboarding
- **slug:** `bed-breakfast-la-caruscia-belmonte-del-sannio`
- **città:** Trivento
- **indirizzo:** Contrada Maiella, 22, 86029 Trivento CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-caruscia-belmonte-del-sannio
- **sito:** https://www.lacaruscia.it/
- **Google Maps:** https://maps.google.com/?cid=1671257011154509995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-caruscia-belmonte-del-sannio.it.html

### 21. Campanile Affitta Camere - Trivento
- **id:** `a4af880a-8bb3-4db4-8f26-1706c0774a7a`
- **source:** onboarding
- **slug:** `campanile-affitta-camere-trivento-bagnoli-del-trigno`
- **città:** Trivento
- **indirizzo:** Salita Cattedrale, 17, 86029 Trivento CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campanile-affitta-camere-trivento-bagnoli-del-trigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7538619870952461292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campanile-affitta-camere-trivento-bagnoli-del-trigno.it.html

### 22. Hotel Damian
- **id:** `959eda75-8346-4687-823e-95f154e47ace`
- **source:** onboarding
- **slug:** `hotel-damian-trofarello`
- **città:** Trofarello
- **indirizzo:** Via Torino, 141, 10028 Trofarello TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-damian-trofarello
- **sito:** http://hoteldamian.it/
- **Google Maps:** https://maps.google.com/?cid=16032521037576069341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-damian-trofarello.it.html

### 23. Park Hotel Villa Salzea
- **id:** `a33f384d-7693-423b-bb21-8a28454e47d2`
- **source:** onboarding
- **slug:** `park-hotel-villa-salzea-trofarello`
- **città:** Trofarello
- **indirizzo:** Via Duca degli Abruzzi, 29, 10028 Trofarello TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villa-salzea-trofarello
- **sito:** http://www.villasalzea.it/
- **Google Maps:** https://maps.google.com/?cid=6245470790871507357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villa-salzea-trofarello.it.html

### 24. Agriturismo Pirro
- **id:** `5f75c6da-04f0-49e1-9b08-c4f6be70189b`
- **source:** onboarding
- **slug:** `agriturismo-pirro-troia`
- **città:** Troia
- **indirizzo:** C.da Cuparoni - SS 160, Lucera-Troia (incrocio per Faeto), 71029 Troia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pirro-troia
- **sito:** https://www.facebook.com/profile.php?id=100063633577266
- **Google Maps:** https://maps.google.com/?cid=2460712063088664256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pirro-troia.it.html

### 25. B&B Svegliarsi nei Borghi
- **id:** `42d363e9-1e39-49d3-a640-ede42eb638e2`
- **source:** onboarding
- **slug:** `b-b-svegliarsi-nei-borghi-borghi`
- **città:** Troia
- **indirizzo:** Via M. Iamele, 12, 71029 Troia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-svegliarsi-nei-borghi-borghi
- **sito:** http://www.svegliarsineiborghi.com/
- **Google Maps:** https://maps.google.com/?cid=8700933209644361914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-svegliarsi-nei-borghi-borghi.it.html

### 26. BED & BREAKFAST PALAZZO DEL CONTESTABILE - TROIA - FOGGIA - PUGLIA
- **id:** `539afb2d-ac6b-445e-9126-4f55a6a15cba`
- **source:** onboarding
- **slug:** `bed-breakfast-palazzo-del-contestabile-troia-fog-troia`
- **città:** Troia
- **indirizzo:** Corso Umberto I, 137, 71029 Troia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palazzo-del-contestabile-troia-fog-troia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1945371804545512039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palazzo-del-contestabile-troia-fog-troia.it.html

### 27. BORA B&B
- **id:** `b804c59d-b178-425a-b9cd-8211669fed1a`
- **source:** onboarding
- **slug:** `bora-b-b-troia`
- **città:** Troia
- **indirizzo:** Via Sant'Antonio, 72, 71029 Troia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bora-b-b-troia
- **sito:** http://www.bora-troia.it/
- **Google Maps:** https://maps.google.com/?cid=18425512322738735757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bora-b-b-troia.it.html

### 28. Suitehome B&B
- **id:** `16681a0e-999e-4d85-82b2-f54936b23013`
- **source:** onboarding
- **slug:** `suitehome-b-b-troia`
- **città:** Troia
- **indirizzo:** Corso Umberto I, 75, 71029 Troia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suitehome-b-b-troia
- **sito:** https://www.suitehomebeb.it/
- **Google Maps:** https://maps.google.com/?cid=6319609647146625617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suitehome-b-b-troia.it.html

### 29. B&b San Procopio
- **id:** `d7f204dc-8789-4feb-ac62-a12383fcd70f`
- **source:** onboarding
- **slug:** `b-b-san-procopio-capizzi`
- **città:** Troina
- **indirizzo:** Via Conte Ruggero, 180, 94018 Troina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-procopio-capizzi
- **sito:** https://www.sanprocopioholiday.it/
- **Google Maps:** https://maps.google.com/?cid=13979934927038996791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-procopio-capizzi.it.html

### 30. B&B Al Vecchio Castello
- **id:** `b0f9be35-d851-473a-9629-4dedf1f43413`
- **source:** onboarding
- **slug:** `b-b-al-vecchio-castello-tropea`
- **città:** Tropea
- **indirizzo:** Via Glorizio, 3, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vecchio-castello-tropea
- **sito:** http://www.vecchiocastellotropea.it/
- **Google Maps:** https://maps.google.com/?cid=10492207151456465167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vecchio-castello-tropea.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
