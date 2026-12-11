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

## Batch 334 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Luce del golfo
- **id:** `109203fe-e7ec-4332-a442-f340505f99b6`
- **source:** onboarding
- **slug:** `luce-del-golfo-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Ferrantelli, 8, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luce-del-golfo-castellammare-del-golfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11491122872329800677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luce-del-golfo-castellammare-del-golfo.it.html

### 2. Luxmarì Hotel & Spa
- **id:** `bf2ba79f-884a-40d0-919d-9277415aaa96`
- **source:** onboarding
- **slug:** `luxmari-hotel-spa-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Vittor Pisani, 26, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxmari-hotel-spa-castellammare-del-golfo
- **sito:** https://www.luxmari.it/
- **Google Maps:** https://maps.google.com/?cid=8262665633628101997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxmari-hotel-spa-castellammare-del-golfo.it.html

### 3. Marina di Petrolo Hotel & SPA
- **id:** `76e610a1-a955-4602-be4f-49b8fd554ad6`
- **source:** onboarding
- **slug:** `marina-di-petrolo-hotel-spa-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Marina di Petrolo, 16, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marina-di-petrolo-hotel-spa-castellammare-del-golfo
- **sito:** https://www.marinadipetrolo.it/
- **Google Maps:** https://maps.google.com/?cid=1175484115918678386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marina-di-petrolo-hotel-spa-castellammare-del-golfo.it.html

### 4. Oasi del Golfo Premium Guest House
- **id:** `57f67a1f-ccaf-4500-bfc9-1eb0cda32495`
- **source:** onboarding
- **slug:** `oasi-del-golfo-premium-guest-house-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Costantino, 90, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-del-golfo-premium-guest-house-castellammare-del-golfo
- **sito:** http://www.oasidelgolfo.com/
- **Google Maps:** https://maps.google.com/?cid=7489046978763229153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-del-golfo-premium-guest-house-castellammare-del-golfo.it.html

### 5. SOL Y MAR
- **id:** `4c43361d-35cb-48c5-993a-402a44248521`
- **source:** onboarding
- **slug:** `sol-y-mar-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** V. Guglielmo Marconi, 217, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sol-y-mar-castellammare-del-golfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8924493113124641972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sol-y-mar-castellammare-del-golfo.it.html

### 6. White
- **id:** `bbeff0fe-a3be-4db9-b847-51eb9d41787d`
- **source:** onboarding
- **slug:** `white-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Segesta, 46, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-castellammare-del-golfo
- **sito:** https://goo.gl/AnU1WP
- **Google Maps:** https://maps.google.com/?cid=1144467519771623706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-castellammare-del-golfo.it.html

### 7. Il Pettirosso
- **id:** `8d3c892a-be7e-479d-aa57-e63f3a2451f9`
- **source:** onboarding
- **slug:** `il-pettirosso-castellamonte`
- **città:** Castellamonte
- **indirizzo:** Str. Filia, 71, 10081 Castellamonte TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pettirosso-castellamonte
- **sito:** http://www.vivietico.it/
- **Google Maps:** https://maps.google.com/?cid=11474763339335751320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pettirosso-castellamonte.it.html

### 8. Ristorante Albergo Tre Re
- **id:** `31e01903-1a1a-4609-ab79-c73a2a173e43`
- **source:** onboarding
- **slug:** `ristorante-albergo-tre-re-castellamonte`
- **città:** Castellamonte
- **indirizzo:** Piazza Martiri Della Liberta', 27, 10181 Castellamonte TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-tre-re-castellamonte
- **sito:** http://trerecastellamonte.it/
- **Google Maps:** https://maps.google.com/?cid=2063866031676879348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-tre-re-castellamonte.it.html

### 9. Bed & Breakfast Villa Cassandra
- **id:** `0f2cdce2-2092-4484-b5bb-e9e0ea9c0e38`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-cassandra-card`
- **città:** Castellana Grotte
- **indirizzo:** Via Turi, 54, 70013 Castellana Grotte BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-cassandra-card
- **sito:** http://www.villacassandra.com/
- **Google Maps:** https://maps.google.com/?cid=239224260108798130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-cassandra-card.it.html

### 10. Agriturismo Gelso
- **id:** `116dddf9-3d6e-479b-95ad-853d2841b852`
- **source:** onboarding
- **slug:** `agriturismo-gelso-castellana-sicula`
- **città:** Castellana Sicula
- **indirizzo:** Loc. catalani Castellana Sicula, 90020 Castellana Sicula PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gelso-castellana-sicula
- **sito:** https://agriturismogelsoit.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=8711250955507612373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gelso-castellana-sicula.it.html

### 11. Masseria Xireni
- **id:** `6900499f-980c-49f0-ad40-f43fa7a8d7d7`
- **source:** onboarding
- **slug:** `masseria-xireni-castellana-sicula`
- **città:** Castellana Sicula
- **indirizzo:** Contrada Xireni, 90020 Contrada Xireni, PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-xireni-castellana-sicula
- **sito:** http://www.masseriaxireni.it/
- **Google Maps:** https://maps.google.com/?cid=1072690608251913718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-xireni-castellana-sicula.it.html

### 12. TWENTY MILES Apartments
- **id:** `6d5b5c50-b962-4e08-9877-63c5d328dbe8`
- **source:** onboarding
- **slug:** `twenty-miles-apartments-castellana-sicula`
- **città:** Castellana Sicula
- **indirizzo:** Via Monte S. Salvatore, 85, 90020 Castellana Sicula PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/twenty-miles-apartments-castellana-sicula
- **sito:** http://www.bbmilesparcodellemadonie.com/
- **Google Maps:** https://maps.google.com/?cid=16748135495023396737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/twenty-miles-apartments-castellana-sicula.it.html

### 13. Hotel Montecarlo 3 Stelle
- **id:** `95caeb75-80cc-445e-affd-37bfe572ac9f`
- **source:** onboarding
- **slug:** `hotel-montecarlo-3-stelle-arconate`
- **città:** Castellanza
- **indirizzo:** Via Saronno, 4, 21053 Castellanza VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montecarlo-3-stelle-arconate
- **sito:** https://www.montecarlohotel.it/
- **Google Maps:** https://maps.google.com/?cid=5375170459719476835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montecarlo-3-stelle-arconate.it.html

### 14. Il Piccolo Mondo Antico
- **id:** `468dd283-2b38-4b5f-b93d-c906473b097e`
- **source:** onboarding
- **slug:** `il-piccolo-mondo-antico-buscate`
- **città:** Castellanza
- **indirizzo:** Via G. Giusti, 24, 21053 Castellanza VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-piccolo-mondo-antico-buscate
- **sito:** http://www.nelpiccolomondoantico.it/
- **Google Maps:** https://maps.google.com/?cid=7881510185139646468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-piccolo-mondo-antico-buscate.it.html

### 15. Agriturismo San Valentino
- **id:** `5a41fe55-7114-4f5b-94b9-b74cbd643635`
- **source:** onboarding
- **slug:** `agriturismo-san-valentino-castellarano`
- **città:** Castellarano
- **indirizzo:** Via Rontano, 35, 42014 Castellarano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-valentino-castellarano
- **sito:** http://www.agriturismosanvalentino.it/
- **Google Maps:** https://maps.google.com/?cid=4875366620101246396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-valentino-castellarano.it.html

### 16. IL Golfino
- **id:** `61db43b9-1dd4-473e-92a9-b579b0904a5f`
- **source:** onboarding
- **slug:** `il-golfino-castellarano`
- **città:** Castellarano
- **indirizzo:** Via Telarolo, 12, 42014 Castellarano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-golfino-castellarano
- **sito:** http://www.sanvalentino.it/il-ristorante
- **Google Maps:** https://maps.google.com/?cid=18176454455331661029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-golfino-castellarano.it.html

### 17. B&B La Vista del Poggio
- **id:** `5fe832ea-ac82-4e3e-840f-0292a9e2f7cb`
- **source:** onboarding
- **slug:** `b-b-la-vista-del-poggio-castellaro`
- **città:** Castellaro
- **indirizzo:** Via Poggio, 10, 18011 Castellaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vista-del-poggio-castellaro
- **sito:** http://www.lavistadelpoggio.com/
- **Google Maps:** https://maps.google.com/?cid=9767392724721270342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vista-del-poggio-castellaro.it.html

### 18. B&B Ti Vengo a Cercare
- **id:** `ba4bb3ec-df49-475e-a877-2846f4c745e0`
- **source:** onboarding
- **slug:** `b-b-ti-vengo-a-cercare-castellaro`
- **città:** Castellaro
- **indirizzo:** Via Principe Amedeo, 14, 18011 Castellaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ti-vengo-a-cercare-castellaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4184113244939109249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ti-vengo-a-cercare-castellaro.it.html

### 19. Castellaro Golf Resort Hotel
- **id:** `a89f22f7-40c6-4bcb-b05a-547c6bbace79`
- **source:** onboarding
- **slug:** `castellaro-golf-resort-hotel-castellaro`
- **città:** Castellaro
- **indirizzo:** Str. per i Piani, 1, 18011 Castellaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castellaro-golf-resort-hotel-castellaro
- **sito:** https://www.castellarogolf.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5800991479400494934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castellaro-golf-resort-hotel-castellaro.it.html

### 20. HM MotelHotel
- **id:** `0aa509f9-4e9d-4709-ada9-37b823e4f2de`
- **source:** onboarding
- **slug:** `hm-motelhotel-castellazzo-bormida`
- **città:** Castellazzo Bormida
- **indirizzo:** Via Carlo Mussa, 694, 15073 Castellazzo Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hm-motelhotel-castellazzo-bormida
- **sito:** http://www.motelhotel.it/
- **Google Maps:** https://maps.google.com/?cid=14883278081988590326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hm-motelhotel-castellazzo-bormida.it.html

### 21. ALBERGO RISTORANTE "BELLUCCI"
- **id:** `a39d4af3-c21d-4021-9f97-b1587bf2017d`
- **source:** onboarding
- **slug:** `albergo-ristorante-bellucci-barbara`
- **città:** Castelleone
- **indirizzo:** Corso G. Marconi, 7, 60010 Castelleone di Suasa AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bellucci-barbara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1808708117131040003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bellucci-barbara.it.html

### 22. Hotel Vecchio Casello
- **id:** `cae7c9bb-f216-477c-b5f7-eebe7e473264`
- **source:** onboarding
- **slug:** `hotel-vecchio-casello-castelleone`
- **città:** Castelleone
- **indirizzo:** Via Solferino, 164, 26012 Castelleone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vecchio-casello-castelleone
- **sito:** http://www.hotelilvecchiocasello.it/
- **Google Maps:** https://maps.google.com/?cid=3345104357505114681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vecchio-casello-castelleone.it.html

### 23. Residenza i Portici
- **id:** `15c2667c-fbc2-4d9c-983d-6d02fc148020`
- **source:** onboarding
- **slug:** `residenza-i-portici-abbadia-cerreto`
- **città:** Castelleone
- **indirizzo:** Via Roma, 5, 26012 Castelleone (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-i-portici-abbadia-cerreto
- **sito:** https://www.residenzaiportici.com/
- **Google Maps:** https://maps.google.com/?cid=9483881190248055793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-i-portici-abbadia-cerreto.it.html

### 24. Cascina Gardina
- **id:** `4ff82df3-15ee-4e07-a2e2-c39e8e5388a5`
- **source:** onboarding
- **slug:** `cascina-gardina-castellero`
- **città:** Castellero
- **indirizzo:** Via Bricco Gardina, 1, 14013 Castellero AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-gardina-castellero
- **sito:** https://donstravelexperience.eu/cascina-gardina-italy
- **Google Maps:** https://maps.google.com/?cid=6864646948168633884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-gardina-castellero.it.html

### 25. Villa Carolina Resort
- **id:** `ed68898e-7cdd-4059-a69e-869fcbaa6f58`
- **source:** onboarding
- **slug:** `villa-carolina-resort-castelletto-d-orba`
- **città:** Castelletto d'Orba
- **indirizzo:** Località Montone, 1, 15060 Castelletto d'Orba AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-carolina-resort-castelletto-d-orba
- **sito:** http://www.villacarolinaresort.com/
- **Google Maps:** https://maps.google.com/?cid=10403047009406203048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-carolina-resort-castelletto-d-orba.it.html

### 26. Cascina Fazioli
- **id:** `51e431c4-8653-4616-8d6f-bbe827753540`
- **source:** onboarding
- **slug:** `cascina-fazioli-castelletto-merli`
- **città:** Castelletto Merli
- **indirizzo:** Via Case Sparse, 23, 15020 Castelletto Merli AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-fazioli-castelletto-merli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6466849002241942123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-fazioli-castelletto-merli.it.html

### 27. Camping Italia Lido
- **id:** `3e3c9b46-d5b1-4711-8ac1-9fb76a362c29`
- **source:** onboarding
- **slug:** `camping-italia-lido-castelletto-sopra-ticino`
- **città:** Castelletto sopra Ticino
- **indirizzo:** Via Cicognola, 104, 28053 Castelletto sopra Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-italia-lido-castelletto-sopra-ticino
- **sito:** https://www.campingitalialido.it/
- **Google Maps:** https://maps.google.com/?cid=12961326942014894068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-italia-lido-castelletto-sopra-ticino.it.html

### 28. Hotel Blue Relais Maggiore
- **id:** `d041e1bc-04b0-4cc8-9e03-c58678022937`
- **source:** onboarding
- **slug:** `hotel-blue-relais-maggiore-castelletto-sopra-ticino`
- **città:** Castelletto sopra Ticino
- **indirizzo:** Via Sempione, 182, 28053 Castelletto sopra Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-blue-relais-maggiore-castelletto-sopra-ticino
- **sito:** https://www.bluerelais-maggiore.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=11738886829675141001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-blue-relais-maggiore-castelletto-sopra-ticino.it.html

### 29. Lido Verbano Camping Village
- **id:** `72000654-0561-4d1a-94a2-dbbef5b16950`
- **source:** onboarding
- **slug:** `lido-verbano-camping-village-castelletto-sopra-ticino`
- **città:** Castelletto sopra Ticino
- **indirizzo:** Via Sempione, 100, 28053 Castelletto sopra Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lido-verbano-camping-village-castelletto-sopra-ticino
- **sito:** https://www.campinglidoverbano.com/
- **Google Maps:** https://maps.google.com/?cid=17991836264362352978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lido-verbano-camping-village-castelletto-sopra-ticino.it.html

### 30. LVG Hotel Collection - CasAlbergo
- **id:** `c0109c62-a70b-4435-a203-e1b6c08bccd4`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-casalbergo-castelletto-sopra-ticino`
- **città:** Castelletto sopra Ticino
- **indirizzo:** Via Cicognola, 15, 28053 Castelletto sopra Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-casalbergo-castelletto-sopra-ticino
- **sito:** https://www.aparthotelcasalbergo.it/
- **Google Maps:** https://maps.google.com/?cid=3431014964908168037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-casalbergo-castelletto-sopra-ticino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
