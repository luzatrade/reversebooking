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

## Batch 040 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo E Ristorante Delle Rose Di Mancuso Mario Xa7 C.
- **id:** `45725ead-cf85-4881-ad32-4bf04864e699`
- **source:** onboarding
- **slug:** `albergo-e-ristorante-delle-rose-di-mancuso-mario-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Achille Grandi, 5, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-e-ristorante-delle-rose-di-mancuso-mario-alessandria
- **sito:** http://www.albergodellerose.com/
- **Google Maps:** https://maps.google.com/?cid=2795896557568273298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-e-ristorante-delle-rose-di-mancuso-mario-alessandria.it.html

### 2. Albergo Keiko
- **id:** `cfe7e41d-e3fd-47df-81a6-ffd2602ffca4`
- **source:** onboarding
- **slug:** `albergo-keiko-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Marengo, 130, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-keiko-alessandria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11565616324072041752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-keiko-alessandria.it.html

### 3. Alli Due Buoi Rossi
- **id:** `92d6cf0f-15fe-4ca4-b1d9-ff59ddcbd747`
- **source:** onboarding
- **slug:** `alli-due-buoi-rossi-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Camillo Cavour, 32, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alli-due-buoi-rossi-alessandria
- **sito:** http://www.hotelalliduebuoirossi.com/
- **Google Maps:** https://maps.google.com/?cid=5214362610828736971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alli-due-buoi-rossi-alessandria.it.html

### 4. B&B Arcobaleno
- **id:** `8fe43d21-55f8-4287-8917-86138d8610bd`
- **source:** onboarding
- **slug:** `b-b-arcobaleno-alessandria`
- **città:** Alessandria
- **indirizzo:** V.Verona, 102, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcobaleno-alessandria
- **sito:** http://www.bbarcobalenoalessandria.it/
- **Google Maps:** https://maps.google.com/?cid=17732654081004156950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcobaleno-alessandria.it.html

### 5. B&B LA CASCINA
- **id:** `fdef89c9-4e05-4d46-8ec5-c62058652ab6`
- **source:** onboarding
- **slug:** `b-b-la-cascina-alessandria`
- **città:** Alessandria
- **indirizzo:** Via S. Giuliano Nuovo, 97, 15122 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cascina-alessandria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15805853782342520324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cascina-alessandria.it.html

### 6. CasaSport Alessandria
- **id:** `87d6a27c-a18e-44cf-88e2-d56a0abeae55`
- **source:** onboarding
- **slug:** `casasport-alessandria-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Colombo, zona Orti, 8, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casasport-alessandria-alessandria
- **sito:** http://casasportalessandria.it/camere-bb-alessandria
- **Google Maps:** https://maps.google.com/?cid=7902816716076831366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casasport-alessandria-alessandria.it.html

### 7. Hotel Diamante Alessandria
- **id:** `2c739eac-9035-49b5-91d9-34c0addf15dc`
- **source:** onboarding
- **slug:** `hotel-diamante-alessandria-alessandria`
- **città:** Alessandria
- **indirizzo:** Viale della Valletta, 180, 15100 Spinetta Marengo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diamante-alessandria-alessandria
- **sito:** http://www.hoteldiamantealessandria.it/
- **Google Maps:** https://maps.google.com/?cid=8327686083362428820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diamante-alessandria-alessandria.it.html

### 8. Hotel Domus
- **id:** `7c71aac4-6254-408d-b9af-e1943a677d9a`
- **source:** onboarding
- **slug:** `hotel-domus-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Teresa Castellani, 12, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-domus-alessandria
- **sito:** https://domus.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=94924082698449036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-domus-alessandria.it.html

### 9. Hotel Europa
- **id:** `3380f688-8c21-4380-977e-edae4a7b8bc4`
- **source:** onboarding
- **slug:** `hotel-europa-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Palestro, 1, 15100 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-alessandria
- **sito:** http://www.hoteleuropaal.it/
- **Google Maps:** https://maps.google.com/?cid=2344995592736746859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-alessandria.it.html

### 10. Hotel Il Torrese
- **id:** `d34e0a23-440b-430f-8263-8a59e41a5d1c`
- **source:** onboarding
- **slug:** `hotel-il-torrese-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Roma, 38, 27030 Torre Beretti PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-torrese-alessandria
- **sito:** https://hotel-il-torrese.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11683901486517916467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-torrese-alessandria.it.html

### 11. Hotel Londra Alessandria
- **id:** `922b51fa-6243-41e5-b28e-34f409aa496a`
- **source:** onboarding
- **slug:** `hotel-londra-alessandria-alessandria`
- **città:** Alessandria
- **indirizzo:** Corso Felice Cavallotti, 51, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-londra-alessandria-alessandria
- **sito:** http://www.londrahotel.info/
- **Google Maps:** https://maps.google.com/?cid=18280857938299786169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-londra-alessandria-alessandria.it.html

### 12. Hotel Lux
- **id:** `51b122da-963b-453b-b262-eea3849971f3`
- **source:** onboarding
- **slug:** `hotel-lux-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Piacenza, 72, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lux-alessandria
- **sito:** http://www.hotelluxalessandria.com/
- **Google Maps:** https://maps.google.com/?cid=5634321320182470187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lux-alessandria.it.html

### 13. Hotel Royal
- **id:** `f97b9614-7fe8-4e24-afa5-56d95e2d2e91`
- **source:** onboarding
- **slug:** `hotel-royal-alessandria`
- **città:** Alessandria
- **indirizzo:** Corso Carlo Marx, 18, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-alessandria
- **sito:** http://www.hotelroyalalessandria.it/
- **Google Maps:** https://maps.google.com/?cid=6075728782693285577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-alessandria.it.html

### 14. Il Chiostro - hostel and hotel
- **id:** `138a9672-a8cb-4388-82cc-f69ac2152062`
- **source:** onboarding
- **slug:** `il-chiostro-hostel-and-hotel-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Santa Maria di Castello, 14, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-chiostro-hostel-and-hotel-alessandria
- **sito:** http://www.ostellodialessandria.it/
- **Google Maps:** https://maps.google.com/?cid=17940456911007698205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-chiostro-hostel-and-hotel-alessandria.it.html

### 15. L'Alloro
- **id:** `db2fce4c-5ed3-47be-bbbc-c679bfc8a953`
- **source:** onboarding
- **slug:** `l-alloro-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Belletti, 53, 15010 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-alloro-alessandria
- **sito:** http://www.bballoro.it/
- **Google Maps:** https://maps.google.com/?cid=14671726039268769768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-alloro-alessandria.it.html

### 16. La Corte
- **id:** `5a8da280-6e98-4e27-a5ae-ca27bceaf538`
- **source:** onboarding
- **slug:** `la-corte-alessandria`
- **città:** Alessandria
- **indirizzo:** ingresso nel cortile, Via Sant'Ubaldo, 50, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-alessandria
- **sito:** http://www.lacortebnb.it/
- **Google Maps:** https://maps.google.com/?cid=1651986614156170099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-alessandria.it.html

### 17. La Fornace | agriturismo | holiday farmhouse
- **id:** `feec3abc-039a-443a-8721-68ef2ed9d528`
- **source:** onboarding
- **slug:** `la-fornace-agriturismo-holiday-farmhouse-alessandria`
- **città:** Alessandria
- **indirizzo:** V.le Teresa Michel, 52, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fornace-agriturismo-holiday-farmhouse-alessandria
- **sito:** http://www.lafornacedialessandria.it/
- **Google Maps:** https://maps.google.com/?cid=11785001498759926929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fornace-agriturismo-holiday-farmhouse-alessandria.it.html

### 18. LVG Hotel Collection - Al Mulino
- **id:** `805db7ee-b70e-4741-913d-cc7a9cf3bf9f`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-al-mulino-alessandria`
- **città:** Alessandria
- **indirizzo:** Via Casale, 44, 15122 San Michele AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-al-mulino-alessandria
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-al-mulino-alessandria/
- **Google Maps:** https://maps.google.com/?cid=17738532221252525226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-al-mulino-alessandria.it.html

### 19. Residence Corso Monferrato
- **id:** `27066ed7-d841-4676-b210-889cc2e68733`
- **source:** onboarding
- **slug:** `residence-corso-monferrato-alessandria`
- **città:** Alessandria
- **indirizzo:** Corso Monferrato, 99, 15121 Alessandria AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-corso-monferrato-alessandria
- **sito:** https://www.residencecorsomonferrato.it/
- **Google Maps:** https://maps.google.com/?cid=10431429599107094026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-corso-monferrato-alessandria.it.html

### 20. ambrosia hostel
- **id:** `fff72e64-2ac6-4c05-8a41-995319d97608`
- **source:** onboarding
- **slug:** `ambrosia-hostel-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Difisella, 23, 87070 Alessandria del Carretto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ambrosia-hostel-alessandria-del-carretto
- **sito:** https://ambrosia-hostel.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=5953498185953562369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ambrosia-hostel-alessandria-del-carretto.it.html

### 21. B&B Sant'Elia
- **id:** `f8ea536f-990b-4e5a-aafd-61404baa4c3c`
- **source:** onboarding
- **slug:** `b-b-sant-elia-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Dante Alighieri, 43a, 87070 Alessandria del Carretto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-elia-alessandria-del-carretto
- **sito:** http://beb-santelia.com.es/
- **Google Maps:** https://maps.google.com/?cid=1168329908495870500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-elia-alessandria-del-carretto.it.html

### 22. Bed and Breakfast LA CASETTA
- **id:** `4e8370ac-ad1e-4a7f-8c7e-5ef814e59ea3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casetta-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Contrada Lavine, 85030 Terranova di Pollino PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casetta-alessandria-del-carretto
- **sito:** https://bed-and-breakfast-la-casetta.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=10282927463875628661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casetta-alessandria-del-carretto.it.html

### 23. Hotel Picchio Nero
- **id:** `ed3b0c39-ad20-4608-929e-158b9575a6b1`
- **source:** onboarding
- **slug:** `hotel-picchio-nero-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Mulino, 1, 85030 Terranova di Pollino PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-picchio-nero-alessandria-del-carretto
- **sito:** http://www.hotelpicchionero.com/
- **Google Maps:** https://maps.google.com/?cid=16258800673138446377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-picchio-nero-alessandria-del-carretto.it.html

### 24. Hotel Pino Loricato
- **id:** `b8ff05b7-f932-4189-a8f6-b8c1d067384b`
- **source:** onboarding
- **slug:** `hotel-pino-loricato-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Ines Zurlini, 130, 85030 Terranova di Pollino PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pino-loricato-alessandria-del-carretto
- **sito:** http://www.hotelpinoloricato.com/
- **Google Maps:** https://maps.google.com/?cid=12821562185165805261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pino-loricato-alessandria-del-carretto.it.html

### 25. L&B B&B
- **id:** `754218e3-02db-4ab3-a995-e20daee2fdf8`
- **source:** onboarding
- **slug:** `l-b-b-b-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Convento, 1, 85030 Terranova di Pollino PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-b-b-b-alessandria-del-carretto
- **sito:** http://lbpollino.com/
- **Google Maps:** https://maps.google.com/?cid=2498204672455355893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-b-b-b-alessandria-del-carretto.it.html

### 26. Maritato Hotel Villapiana Lido
- **id:** `45e05e03-e3a6-4bbb-9a03-adc55d035b5c`
- **source:** onboarding
- **slug:** `maritato-hotel-villapiana-lido-alessandria-del-carretto`
- **città:** Alessandria del Carretto
- **indirizzo:** Via Lungomare, 87076 Villapiana Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maritato-hotel-villapiana-lido-alessandria-del-carretto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11216096864426423249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maritato-hotel-villapiana-lido-alessandria-del-carretto.it.html

### 27. Il Pino
- **id:** `55889c16-d24a-41d1-9bf1-4d03bfa0c13f`
- **source:** onboarding
- **slug:** `il-pino-alessandria-della-rocca`
- **città:** Alessandria della Rocca
- **indirizzo:** Via S. Antonio, 38, 92010 Alessandria della Rocca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pino-alessandria-della-rocca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14234528952038248618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pino-alessandria-della-rocca.it.html

### 28. Agriturismo Terra di Leuca
- **id:** `8345f2a1-2151-435e-9624-d5c41744db56`
- **source:** onboarding
- **slug:** `agriturismo-terra-di-leuca-alessano`
- **città:** Alessano
- **indirizzo:** Via S. Marina, 73050 Ruggiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-di-leuca-alessano
- **sito:** http://www.terradileuca.com/
- **Google Maps:** https://maps.google.com/?cid=3542549607549122122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-di-leuca-alessano.it.html

### 29. B&B A casa di Paolo
- **id:** `5ea764d4-5951-4798-a0f0-7e82e0a3ee03`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-paolo-alessano`
- **città:** Alessano
- **indirizzo:** Contrada Terramessere, 9, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-paolo-alessano
- **sito:** http://www.acasadipaolo.it/
- **Google Maps:** https://maps.google.com/?cid=17444164527846893924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-paolo-alessano.it.html

### 30. B&B Masseria Lu Palummaru
- **id:** `f99f219d-aafd-4fe2-b3be-a1acc4303fb4`
- **source:** onboarding
- **slug:** `b-b-masseria-lu-palummaru-alessano`
- **città:** Alessano
- **indirizzo:** Via Vigna la Corte, 47, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-masseria-lu-palummaru-alessano
- **sito:** http://www.lupalummaru.it/
- **Google Maps:** https://maps.google.com/?cid=1244109651893550548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-masseria-lu-palummaru-alessano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
