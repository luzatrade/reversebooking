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

## Batch 553 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo borghetto la radice
- **id:** `0764f910-502c-4af3-b96d-d99fc7d080b2`
- **source:** onboarding
- **slug:** `agriturismo-borghetto-la-radice-cartosio`
- **città:** Roccaverano
- **indirizzo:** Regione piandonne, 23, 14050 Roccaverano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borghetto-la-radice-cartosio
- **sito:** https://www.borghettolaradice.it/
- **Google Maps:** https://maps.google.com/?cid=4965165629168926248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borghetto-la-radice-cartosio.it.html

### 2. Taverna del Dolmen
- **id:** `06a872ff-ea28-4593-99f7-be2631653603`
- **source:** onboarding
- **slug:** `taverna-del-dolmen-bagnasco`
- **città:** Roccavignale
- **indirizzo:** Località Le Gere, Snc, 17017 Roccavignale SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/taverna-del-dolmen-bagnasco
- **sito:** https://tavernadeldolmen.top/
- **Google Maps:** https://maps.google.com/?cid=201056487220573019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/taverna-del-dolmen-bagnasco.it.html

### 3. Bellavista
- **id:** `c0a2bb86-e75e-430c-9470-9da26a1353f6`
- **source:** onboarding
- **slug:** `bellavista-agnone`
- **città:** Roccavivara
- **indirizzo:** Via Vittorio Veneto, 46, 86020 Roccavivara CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-agnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6478714157020507167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-agnone.it.html

### 4. Hotel Lo Smeraldo | Sala Ricevimenti
- **id:** `ec7d3dff-b548-4913-97ad-9bdacc33e43b`
- **source:** onboarding
- **slug:** `hotel-lo-smeraldo-sala-ricevimenti-belmonte-del-sannio`
- **città:** Roccavivara
- **indirizzo:** Contrada Canneto, 1, 86020 Roccavivara CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lo-smeraldo-sala-ricevimenti-belmonte-del-sannio
- **sito:** https://hotelricevimentilosmeraldo.it/
- **Google Maps:** https://maps.google.com/?cid=16504919793342376244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lo-smeraldo-sala-ricevimenti-belmonte-del-sannio.it.html

### 5. Hotel Mediterraneo
- **id:** `28496af4-2015-4d4a-b205-cf3e69dbd7c5`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-roccella-ionica`
- **città:** Roccella Ionica
- **indirizzo:** Viale XXV Aprile, 5, 89047 Roccella Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-roccella-ionica
- **sito:** http://www.mediterraneoroccella.it/
- **Google Maps:** https://maps.google.com/?cid=11026648036167957468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-roccella-ionica.it.html

### 6. Parco dei Principi Hotel Roccella Jonica
- **id:** `db0e64d7-106e-4a30-b4cf-394770884493`
- **source:** onboarding
- **slug:** `parco-dei-principi-hotel-roccella-jonica-roccella-ionica`
- **città:** Roccella Ionica
- **indirizzo:** Loc. Badessa, S.da Statale 106 Jonica, Km 111, 89047 Roccella Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-dei-principi-hotel-roccella-jonica-roccella-ionica
- **sito:** http://www.parcodeiprincipi-roccella.com/
- **Google Maps:** https://maps.google.com/?cid=3701316368151561104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-dei-principi-hotel-roccella-jonica-roccella-ionica.it.html

### 7. Park Hotel Roccella
- **id:** `298dc8e8-1ed6-4971-8f31-3d23a0b1d9ec`
- **source:** onboarding
- **slug:** `park-hotel-roccella-roccella-ionica`
- **città:** Roccella Ionica
- **indirizzo:** Contrada Lacchi, 30, 89047 Roccella Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-roccella-roccella-ionica
- **sito:** https://park-gianfranco.calabriahotelspage.com/it/
- **Google Maps:** https://maps.google.com/?cid=6804033896294598328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-roccella-roccella-ionica.it.html

### 8. B&B Noce Spagnola
- **id:** `3fa3eb1d-924f-4c2d-b892-5de046ac2563`
- **source:** onboarding
- **slug:** `b-b-noce-spagnola-rocchetta-a-volturno`
- **città:** Rocchetta a Volturno
- **indirizzo:** Via Garibaldi, 9, 86070 Rocchetta a Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-noce-spagnola-rocchetta-a-volturno
- **sito:** http://www.nocespagnola.com/
- **Google Maps:** https://maps.google.com/?cid=3982434101676189754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-noce-spagnola-rocchetta-a-volturno.it.html

### 9. Bactaria - Bed and Breakfast
- **id:** `dc54a39a-829d-4ba9-bf39-da6df58c9367`
- **source:** onboarding
- **slug:** `bactaria-bed-and-breakfast-rocchetta-a-volturno`
- **città:** Rocchetta a Volturno
- **indirizzo:** Via Madonna delle Grotte, 86070 Rocchetta a Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bactaria-bed-and-breakfast-rocchetta-a-volturno
- **sito:** https://bactariabb.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=875430681021377270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bactaria-bed-and-breakfast-rocchetta-a-volturno.it.html

### 10. La Foresteria
- **id:** `b34ce370-e61a-4dc0-8d17-c7bfefa61d93`
- **source:** onboarding
- **slug:** `la-foresteria-rocchetta-a-volturno`
- **città:** Rocchetta a Volturno
- **indirizzo:** SS158, 86073 Rocchetta a Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-foresteria-rocchetta-a-volturno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9493135431874368673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-foresteria-rocchetta-a-volturno.it.html

### 11. Lago Bin
- **id:** `78639f70-c7e8-464e-a51c-a860871493c8`
- **source:** onboarding
- **slug:** `lago-bin-rocchetta-nervina`
- **città:** Rocchetta Nervina
- **indirizzo:** Regione Morga, 18030 Rocchetta Nervina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lago-bin-rocchetta-nervina
- **sito:** http://www.lagobin.it/
- **Google Maps:** https://maps.google.com/?cid=2209244236003989358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lago-bin-rocchetta-nervina.it.html

### 12. Osteria e Camere La Pecora Nera
- **id:** `6b41cd33-a30f-4759-9403-8fa389cf7af9`
- **source:** onboarding
- **slug:** `osteria-e-camere-la-pecora-nera-rocchetta-nervina`
- **città:** Rocchetta Nervina
- **indirizzo:** Via degli Ulivi, 18, 18030 Rocchetta Nervina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-e-camere-la-pecora-nera-rocchetta-nervina
- **sito:** https://www.lapecoranera.eu/
- **Google Maps:** https://maps.google.com/?cid=345177793616682434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-e-camere-la-pecora-nera-rocchetta-nervina.it.html

### 13. B&B Cascina Malinverni
- **id:** `c1681078-c95d-4395-93c2-34bd69968805`
- **source:** onboarding
- **slug:** `b-b-cascina-malinverni-bistagno`
- **città:** Rocchetta Palafea
- **indirizzo:** Regione Marenco, 13, 14042 Rocchetta Palafea AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-malinverni-bistagno
- **sito:** http://www.cascinamalinverni.com/
- **Google Maps:** https://maps.google.com/?cid=11494981562357437485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-malinverni-bistagno.it.html

### 14. Vigna Rocchetta
- **id:** `f10b554e-a320-4b33-8208-63a2392b0ea4`
- **source:** onboarding
- **slug:** `vigna-rocchetta-rocchetta-palafea`
- **città:** Rocchetta Palafea
- **indirizzo:** Regione Fleisa 1/2, 14042 Rocchetta Palafea AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vigna-rocchetta-rocchetta-palafea
- **sito:** http://www.vignarocchetta.com/
- **Google Maps:** https://maps.google.com/?cid=5459640669883146889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vigna-rocchetta-rocchetta-palafea.it.html

### 15. B&B Giulimà
- **id:** `fe6f13d0-4645-488d-b341-84af3ca2f788`
- **source:** onboarding
- **slug:** `b-b-giulima-bisaccia`
- **città:** Rocchetta Sant'Antonio
- **indirizzo:** Via A. Pertini, 35, 71020 Rocchetta Sant'Antonio FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giulima-bisaccia
- **sito:** http://www.giulima.it/
- **Google Maps:** https://maps.google.com/?cid=276953093276806086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giulima-bisaccia.it.html

### 16. Albergo Fattoria Della Roceta
- **id:** `3fe37bdb-c806-4dbf-b078-460245e3e643`
- **source:** onboarding
- **slug:** `albergo-fattoria-della-roceta-rocchetta-tanaro`
- **città:** Rocchetta Tanaro
- **indirizzo:** Piazza Italia, 11, 14030 Rocchetta Tanaro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-fattoria-della-roceta-rocchetta-tanaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14418075369105763250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-fattoria-della-roceta-rocchetta-tanaro.it.html

### 17. Bed and breakfast dog and Friends
- **id:** `3e863383-a21e-42b2-9119-e66b40437e6d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-dog-and-friends-rocchetta-tanaro`
- **città:** Rocchetta Tanaro
- **indirizzo:** Frazione Gatti, 17, 14030 Rocchetta Tanaro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-dog-and-friends-rocchetta-tanaro
- **sito:** https://dogandfriend.jimdofree.com/
- **Google Maps:** https://maps.google.com/?cid=7040354615328982761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-dog-and-friends-rocchetta-tanaro.it.html

### 18. B&B Tra Cielo e Terra
- **id:** `6939dd9d-f4db-4679-9131-1b6c30f7ee79`
- **source:** onboarding
- **slug:** `b-b-tra-cielo-e-terra-roddino`
- **città:** Roddino
- **indirizzo:** Località Molinari, 3, 12050 Roddino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tra-cielo-e-terra-roddino
- **sito:** https://bebtracieloeterra.it/
- **Google Maps:** https://maps.google.com/?cid=6993297623934755432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tra-cielo-e-terra-roddino.it.html

### 19. Ciabot Langhe
- **id:** `f791f1c5-87d9-46f7-b8a7-8c7d798ae087`
- **source:** onboarding
- **slug:** `ciabot-langhe-roddino`
- **città:** Roddino
- **indirizzo:** Località Chiabotto, 3, 12050 Roddino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciabot-langhe-roddino
- **sito:** https://ciabotlanghe.it/
- **Google Maps:** https://maps.google.com/?cid=2165166673549086738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciabot-langhe-roddino.it.html

### 20. Locanda San Lorenzo
- **id:** `1d2966af-6744-4d25-87ac-d7df58f431c3`
- **source:** onboarding
- **slug:** `locanda-san-lorenzo-roddino`
- **città:** Roddino
- **indirizzo:** frazione S.Lorenzo, 9, 12050 Roddino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-san-lorenzo-roddino
- **sito:** https://locandasanlorenzo.eu/
- **Google Maps:** https://maps.google.com/?cid=10401222174301558166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-san-lorenzo-roddino.it.html

### 21. B&B La Fontana nelle Langhe
- **id:** `1f864d63-39e5-4acc-9457-c69fb6cd5996`
- **source:** onboarding
- **slug:** `b-b-la-fontana-nelle-langhe-rodello`
- **città:** Rodello
- **indirizzo:** Via della Fontana, 4, 12050 Rodello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fontana-nelle-langhe-rodello
- **sito:** https://lafontananellelanghe.it/
- **Google Maps:** https://maps.google.com/?cid=16950531387330454750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fontana-nelle-langhe-rodello.it.html

### 22. La Sismonda B&B
- **id:** `9329aafe-0988-45a7-8fab-a830bb31c0eb`
- **source:** onboarding
- **slug:** `la-sismonda-b-b-rodello`
- **città:** Rodello
- **indirizzo:** Str. Tagliata, 8, 12050 Rodello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sismonda-b-b-rodello
- **sito:** http://www.lasismonda.it/
- **Google Maps:** https://maps.google.com/?cid=8947211462600962463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sismonda-b-b-rodello.it.html

### 23. Affittacamere Mary
- **id:** `dc8667a9-96d9-4eb2-9d06-c6bab1386c13`
- **source:** onboarding
- **slug:** `affittacamere-mary-rodengo-saiano`
- **città:** Rodengo Saiano
- **indirizzo:** Via Castello, 9/A, 25050 Rodengo Saiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-mary-rodengo-saiano
- **sito:** https://www.affittacamere-maryfranciacorta.it/
- **Google Maps:** https://maps.google.com/?cid=13075382471058339023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-mary-rodengo-saiano.it.html

### 24. Albergo Locanda Primavera
- **id:** `1e4f0e58-59c3-44cf-bbf6-8a065dcc8726`
- **source:** onboarding
- **slug:** `albergo-locanda-primavera-rodengo-saiano`
- **città:** Rodengo Saiano
- **indirizzo:** Via Brescia, 18, 25050 Rodengo Saiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-locanda-primavera-rodengo-saiano
- **sito:** http://www.locandaprimavera.it/
- **Google Maps:** https://maps.google.com/?cid=927889065905037398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-locanda-primavera-rodengo-saiano.it.html

### 25. B&B Franciacorta Rodengo Saiano
- **id:** `3f751861-0701-4edf-af6d-24d0aacce7a1`
- **source:** onboarding
- **slug:** `b-b-franciacorta-rodengo-saiano-rodengo-saiano`
- **città:** Rodengo Saiano
- **indirizzo:** Via Privata Stretta, 5, 25050 Rodengo Saiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-franciacorta-rodengo-saiano-rodengo-saiano
- **sito:** https://www.bed-and-breakfast.it/it/lombardia/bb-franciacorta-rodengo-saiano/67508?refresh
- **Google Maps:** https://maps.google.com/?cid=5387489024226583102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-franciacorta-rodengo-saiano-rodengo-saiano.it.html

### 26. Riarel | B&B - Rooms and hospitality
- **id:** `5373a54f-6efb-48dc-8bbf-48830d47be45`
- **source:** onboarding
- **slug:** `riarel-b-b-rooms-and-hospitality-rodero`
- **città:** Rodero
- **indirizzo:** Via S. Maffeo, 17, 22070 Rodero CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riarel-b-b-rooms-and-hospitality-rodero
- **sito:** https://www.riarel.com/
- **Google Maps:** https://maps.google.com/?cid=11366102252172820400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riarel-b-b-rooms-and-hospitality-rodero.it.html

### 27. Albergo Il Giardino I Rodi Garganico
- **id:** `9754561d-b359-4aa0-a319-4dd232a85a80`
- **source:** onboarding
- **slug:** `albergo-il-giardino-i-rodi-garganico-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Contrada Scopparone, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-giardino-i-rodi-garganico-rodi-garganico
- **sito:** http://www.albergoilgiardino.com/
- **Google Maps:** https://maps.google.com/?cid=13474609036465606779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-giardino-i-rodi-garganico-rodi-garganico.it.html

### 28. Appartamenti e Dimora Santucci
- **id:** `ce8827c5-209a-4add-b839-7bf3e4e0ec90`
- **source:** onboarding
- **slug:** `appartamenti-e-dimora-santucci-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** via Crocifisso, 12, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-e-dimora-santucci-rodi-garganico
- **sito:** http://rodi-garganico.com.es/
- **Google Maps:** https://maps.google.com/?cid=4571105869270330425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-e-dimora-santucci-rodi-garganico.it.html

### 29. B&B Marina Sleep and Ship (NUOVA GESTIONE 2024)
- **id:** `78abe7dd-2240-4f4e-84f8-7a423a3cb760`
- **source:** onboarding
- **slug:** `b-b-marina-sleep-and-ship-nuova-gestione-2024-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Via Scalo Marittimo, 61, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marina-sleep-and-ship-nuova-gestione-2024-rodi-garganico
- **sito:** https://sleepandship.it/
- **Google Maps:** https://maps.google.com/?cid=2738269636096147886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marina-sleep-and-ship-nuova-gestione-2024-rodi-garganico.it.html

### 30. B&b Mulino di Canneto
- **id:** `f8da29ae-33e5-4373-bc86-9290986c3c7b`
- **source:** onboarding
- **slug:** `b-b-mulino-di-canneto-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Contrada canneto chiesetta, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mulino-di-canneto-rodi-garganico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13728426609342427533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mulino-di-canneto-rodi-garganico.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
