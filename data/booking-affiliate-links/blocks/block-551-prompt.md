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

## Batch 551 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. WineBikeHostel
- **id:** `74ce0465-805f-4028-b74b-01e530c2d577`
- **source:** onboarding
- **slug:** `winebikehostel-rocca-grimalda`
- **città:** Rocca Grimalda
- **indirizzo:** Piazza Senatore Borgatta, 4, 15078 Rocca Grimalda AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/winebikehostel-rocca-grimalda
- **sito:** http://www.roccarondinaria.com/
- **Google Maps:** https://maps.google.com/?cid=15839683923537611123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/winebikehostel-rocca-grimalda.it.html

### 2. B&B Ristorante Pizzeria Villhour
- **id:** `9fc80c19-ccad-4808-8b79-87171f820dcf`
- **source:** onboarding
- **slug:** `b-b-ristorante-pizzeria-villhour-rocca-imperiale`
- **città:** Rocca Imperiale
- **indirizzo:** Contrada Montemilone, 87074 Rocca Imperiale CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ristorante-pizzeria-villhour-rocca-imperiale
- **sito:** https://www.facebook.com/BedAndBreakfastVillhour/
- **Google Maps:** https://maps.google.com/?cid=7587124740196655281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ristorante-pizzeria-villhour-rocca-imperiale.it.html

### 3. Casa castello
- **id:** `6288cbf5-560f-42e9-a441-e7a9ae583037`
- **source:** onboarding
- **slug:** `casa-castello-rocca-imperiale`
- **città:** Rocca Imperiale
- **indirizzo:** Via Federico Svevo, 29, 87074 Rocca Imperiale CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-castello-rocca-imperiale
- **sito:** http://casa-castello.com.es/
- **Google Maps:** https://maps.google.com/?cid=18122489017943283778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-castello-rocca-imperiale.it.html

### 4. il borgo del benessere
- **id:** `155a1261-872c-4e32-b490-386a45ab35a1`
- **source:** onboarding
- **slug:** `il-borgo-del-benessere-rocca-imperiale`
- **città:** Rocca Imperiale
- **indirizzo:** V. Mercato, 39, 87074 Rocca Imperiale CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-del-benessere-rocca-imperiale
- **sito:** https://ilborgodelbenessere.it/
- **Google Maps:** https://maps.google.com/?cid=12148436848061943581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-del-benessere-rocca-imperiale.it.html

### 5. B&B IL Falco e l'Ulivo
- **id:** `90072333-27cd-47af-bdac-8f34ca2b4147`
- **source:** onboarding
- **slug:** `b-b-il-falco-e-l-ulivo-artena`
- **città:** Rocca Massima
- **indirizzo:** Via Boschetto, 21, 04010 Rocca Massima LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-falco-e-l-ulivo-artena
- **sito:** http://www.falcoeulivo.it/
- **Google Maps:** https://maps.google.com/?cid=10675678779353096361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-falco-e-l-ulivo-artena.it.html

### 6. Il Borgo Antico B&B Rocca Massima
- **id:** `4b42d96d-cb4f-4e70-81dd-b78f0edf4d35`
- **source:** onboarding
- **slug:** `il-borgo-antico-b-b-rocca-massima-rocca-massima`
- **città:** Rocca Massima
- **indirizzo:** Via S. Giuliano, 10, 04010 Rocca Massima LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-antico-b-b-rocca-massima-rocca-massima
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12761141855609559203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-antico-b-b-rocca-massima-rocca-massima.it.html

### 7. Locanda dell' Arcangelo
- **id:** `e9ed802c-fffa-48cb-8cd0-356a6a728320`
- **source:** onboarding
- **slug:** `locanda-dell-arcangelo-artena`
- **città:** Rocca Massima
- **indirizzo:** Via della Marina, terrazze panoramiche, Via Vittorio Emanuele III', 57, 04010 Rocca Massima LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dell-arcangelo-artena
- **sito:** http://www.locandadellarcangelo.it/
- **Google Maps:** https://maps.google.com/?cid=13277632008643332394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dell-arcangelo-artena.it.html

### 8. Hotel Natros
- **id:** `f141f947-8bce-471e-a918-ce17540386ff`
- **source:** onboarding
- **slug:** `hotel-natros-rocca-pia`
- **città:** Rocca Pia
- **indirizzo:** Piazza Municipio, 4, 67030 Rocca Pia AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-natros-rocca-pia
- **sito:** http://www.hotelnatros.it/
- **Google Maps:** https://maps.google.com/?cid=7347375528092484956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-natros-rocca-pia.it.html

### 9. Hotel Albe
- **id:** `41586d02-7de1-43a9-8377-bde868af181b`
- **source:** onboarding
- **slug:** `hotel-albe-rocca-pietore`
- **città:** Rocca Pietore
- **indirizzo:** Via Marmolada, Località Bosco Verde, 31, 32023 Rocca Pietore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albe-rocca-pietore
- **sito:** http://www.hotelalbe.com/
- **Google Maps:** https://maps.google.com/?cid=2231721030267863580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albe-rocca-pietore.it.html

### 10. Hotel Garni Roberta
- **id:** `4aed6653-0b9e-4da1-94eb-209d29b823a5`
- **source:** onboarding
- **slug:** `hotel-garni-roberta-rocca-pietore`
- **città:** Rocca Pietore
- **indirizzo:** Località Malga Ciapela, 68, 32023 Rocca Pietore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-roberta-rocca-pietore
- **sito:** https://www.garniroberta.com/?utm_source=googlelocal&utm_medium=organic&utm_campaign=localtab
- **Google Maps:** https://maps.google.com/?cid=6733226124421645873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-roberta-rocca-pietore.it.html

### 11. Hotel Marianna
- **id:** `b28769af-6844-4dfd-b0ed-84cf7da23aee`
- **source:** onboarding
- **slug:** `hotel-marianna-rocca-pietore`
- **città:** Rocca Pietore
- **indirizzo:** Via Pian, 28, 32020 Rocca Pietore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marianna-rocca-pietore
- **sito:** http://www.hotelmarianna.it/
- **Google Maps:** https://maps.google.com/?cid=10066086713653493811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marianna-rocca-pietore.it.html

### 12. Hotel Tyrolia Valverde
- **id:** `b4d8a432-7404-4545-8a3e-7e489a952f30`
- **source:** onboarding
- **slug:** `hotel-tyrolia-valverde-rocca-pietore`
- **città:** Rocca Pietore
- **indirizzo:** Snc, Località Malga Ciapela, 32020 Rocca Pietore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tyrolia-valverde-rocca-pietore
- **sito:** http://www.tyroliahotel.com/
- **Google Maps:** https://maps.google.com/?cid=991913533212758961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tyrolia-valverde-rocca-pietore.it.html

### 13. Pineta Pastry Hotel
- **id:** `a59c8e14-a281-41d0-b80b-e719c95d54fa`
- **source:** onboarding
- **slug:** `pineta-pastry-hotel-rocca-pietore`
- **città:** Rocca Pietore
- **indirizzo:** Via Marmolada, 13, 32023 Rocca Pietore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pineta-pastry-hotel-rocca-pietore
- **sito:** http://www.hotelpineta.net/
- **Google Maps:** https://maps.google.com/?cid=487333565158501342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pineta-pastry-hotel-rocca-pietore.it.html

### 14. Hotel Grazia Ristorante la Capricciosa
- **id:** `77cbb3bc-3394-4a03-88c9-9db0877f7e95`
- **source:** onboarding
- **slug:** `hotel-grazia-ristorante-la-capricciosa-antrodoco`
- **città:** Rocca Santo Stefano
- **indirizzo:** Via delle Conserve, 14, 67049 Rocca Santo Stefano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grazia-ristorante-la-capricciosa-antrodoco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10939795952702987503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grazia-ristorante-la-capricciosa-antrodoco.it.html

### 15. Agriturismo Mondo Antico
- **id:** `c9feb452-a971-4053-a226-76da94407674`
- **source:** onboarding
- **slug:** `agriturismo-mondo-antico-rocca-susella`
- **città:** Rocca Susella
- **indirizzo:** Località Casazza, 3, 27052 Rocca Susella PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mondo-antico-rocca-susella
- **sito:** http://www.agriturismo-mondoantico.it/
- **Google Maps:** https://maps.google.com/?cid=1728625167323554514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mondo-antico-rocca-susella.it.html

### 16. Agriturismo Convivio Di Montalbano
- **id:** `ebd63f66-5c95-475d-8c5c-dd4e504cb8f4`
- **source:** onboarding
- **slug:** `agriturismo-convivio-di-montalbano-roccabernarda`
- **città:** Roccabernarda
- **indirizzo:** Viale dei Bizantini, 45, 88835 Roccabernarda KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-convivio-di-montalbano-roccabernarda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11510503335964375359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-convivio-di-montalbano-roccabernarda.it.html

### 17. Albergo Ristorante La Pineta
- **id:** `23dddf5b-e849-4c21-aed3-89829aeb8e62`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pineta-roccabruna`
- **città:** Roccabruna
- **indirizzo:** Piazzale Sant'Anna, 6, 12020 Roccabruna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pineta-roccabruna
- **sito:** http://www.lapinetaalbergo.it/
- **Google Maps:** https://maps.google.com/?cid=780902623603749483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pineta-roccabruna.it.html

### 18. Albergo Ristorante Roccerè
- **id:** `27804adb-9e9d-4343-869f-6dcb657e06d5`
- **source:** onboarding
- **slug:** `albergo-ristorante-roccere-roccabruna`
- **città:** Roccabruna
- **indirizzo:** Frazione Sant'Anna, 135, 12020 Roccabruna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-roccere-roccabruna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7862681516714176871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-roccere-roccabruna.it.html

### 19. Hotel le Ginestre CIR066079ALB001
- **id:** `7125fb5e-789f-4198-ab6c-eeb0aeb1200d`
- **source:** onboarding
- **slug:** `hotel-le-ginestre-cir066079alb001-caramanico-terme`
- **città:** Roccacasale
- **indirizzo:** Via Tavernola, 1, 67030 Roccacasale AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-ginestre-cir066079alb001-caramanico-terme
- **sito:** http://www.hotel-leginestre.it/
- **Google Maps:** https://maps.google.com/?cid=6859257572752880430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-ginestre-cir066079alb001-caramanico-terme.it.html

### 20. Agriturismo Carretiello
- **id:** `1422a4de-528b-4a56-8161-2824fc602b2a`
- **source:** onboarding
- **slug:** `agriturismo-carretiello-roccadaspide`
- **città:** Roccadaspide
- **indirizzo:** Via Carretiello, 13, 84069 Roccadaspide SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-carretiello-roccadaspide
- **sito:** https://agriturismo-carretiello.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=1767636288939872595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-carretiello-roccadaspide.it.html

### 21. agriturismo Il Girasole
- **id:** `846fc7f3-32e1-4ddb-a107-c84e2153d5d4`
- **source:** onboarding
- **slug:** `agriturismo-il-girasole-roccadaspide`
- **città:** Roccadaspide
- **indirizzo:** Via Serra, 84069 Roccadaspide SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-girasole-roccadaspide
- **sito:** https://www.beb-ilgirasole.com/
- **Google Maps:** https://maps.google.com/?cid=7962403320539533692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-girasole-roccadaspide.it.html

### 22. B&B La Mortella
- **id:** `3b5243ad-1176-4cd2-9343-f5e1b129ec90`
- **source:** onboarding
- **slug:** `b-b-la-mortella-roccadaspide`
- **città:** Roccadaspide
- **indirizzo:** Via Doglie, 44, 84069 Roccadaspide SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mortella-roccadaspide
- **sito:** http://www.la-mortella.it/
- **Google Maps:** https://maps.google.com/?cid=12002691332169423098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mortella-roccadaspide.it.html

### 23. CASALE DEGLI ULIVI
- **id:** `433f22ba-1f17-4238-a2dc-c15555fd2e0e`
- **source:** onboarding
- **slug:** `casale-degli-ulivi-roccadaspide`
- **città:** Roccadaspide
- **indirizzo:** Via Carretiello, 31, 84069 Roccadaspide SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-degli-ulivi-roccadaspide
- **sito:** https://relait.cyou/casale-degli-ulivi-mbn6vs
- **Google Maps:** https://maps.google.com/?cid=3449334376838161241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-degli-ulivi-roccadaspide.it.html

### 24. Tenuta il Giardino di Eros
- **id:** `ab302837-088a-4190-9a09-258cd3bb430f`
- **source:** onboarding
- **slug:** `tenuta-il-giardino-di-eros-roccadaspide`
- **città:** Roccadaspide
- **indirizzo:** Via Chiazzino, 5, 84069 Roccadaspide SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-il-giardino-di-eros-roccadaspide
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9266812633552594103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-il-giardino-di-eros-roccadaspide.it.html

### 25. Agriturismo Alpi
- **id:** `70cc8559-05e6-40ed-85a4-135d764870d6`
- **source:** onboarding
- **slug:** `agriturismo-alpi-roccaforte-ligure`
- **città:** Roccaforte Ligure
- **indirizzo:** Frazione Borassi, 46, 15060 Roccaforte Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alpi-roccaforte-ligure
- **sito:** https://newstay.eu/agriturismo-alpi-roccaforte-ligure/
- **Google Maps:** https://maps.google.com/?cid=17044722256247173593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alpi-roccaforte-ligure.it.html

### 26. B&B Casa di Orazio
- **id:** `59976ace-b0fb-49d1-8797-9b7c90d079ee`
- **source:** onboarding
- **slug:** `b-b-casa-di-orazio-roccagiovine`
- **città:** Roccagiovine
- **indirizzo:** Via di Ponte Trave, 4, 00020 Roccagiovine RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-orazio-roccagiovine
- **sito:** http://www.casadiorazio.it/dovesiamo.asp
- **Google Maps:** https://maps.google.com/?cid=6864294877105487983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-orazio-roccagiovine.it.html

### 27. Brezza Marina
- **id:** `9fea44e2-e49c-4f27-a526-c88d74b89bcd`
- **source:** onboarding
- **slug:** `brezza-marina-roccalumera`
- **città:** Roccalumera
- **indirizzo:** Via Piccolo Torrente Pagliara, 8B, 98027 Roccalumera ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brezza-marina-roccalumera
- **sito:** http://www.brezza-marina.net/home
- **Google Maps:** https://maps.google.com/?cid=15103849265394445278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brezza-marina-roccalumera.it.html

### 28. Hotel La Piramide Di Puglisi Cosimo
- **id:** `447f4788-4898-4554-9bd0-a3f64c6f2529`
- **source:** onboarding
- **slug:** `hotel-la-piramide-di-puglisi-cosimo-roccalumera`
- **città:** Roccalumera
- **indirizzo:** Via Piccolo Torrente Pagliara, 20, 98027 Roccalumera ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-piramide-di-puglisi-cosimo-roccalumera
- **sito:** http://www.hotellapiramide.com/
- **Google Maps:** https://maps.google.com/?cid=15992803495285518327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-piramide-di-puglisi-cosimo-roccalumera.it.html

### 29. Main Palace Hotel
- **id:** `127e3f41-20d5-4a78-86ca-043819cc7701`
- **source:** onboarding
- **slug:** `main-palace-hotel-roccalumera`
- **città:** Roccalumera
- **indirizzo:** V. Lungomare Cristoforo Colombo, 15, 98027 Roccalumera ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/main-palace-hotel-roccalumera
- **sito:** https://www.mainpalacehotel.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=3763673633953306754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/main-palace-hotel-roccalumera.it.html

### 30. NUOVA AURORA Rent Rooms
- **id:** `52d17b04-225e-42d4-939d-49c1e317679d`
- **source:** onboarding
- **slug:** `nuova-aurora-rent-rooms-roccalumera`
- **città:** Roccalumera
- **indirizzo:** Corso Umberto I, 32, 98027 Roccalumera ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuova-aurora-rent-rooms-roccalumera
- **sito:** http://www.nuovaaurora.it/
- **Google Maps:** https://maps.google.com/?cid=930432259608014889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuova-aurora-rent-rooms-roccalumera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
