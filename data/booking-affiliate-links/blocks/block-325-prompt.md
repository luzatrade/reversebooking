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

## Batch 325 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel e Ristorante Miramonti
- **id:** `d8249eb0-a33c-4141-b095-0c91d6fed550`
- **source:** onboarding
- **slug:** `hotel-e-ristorante-miramonti-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Nicolò Rusca, 20, 23023 Chiesa in Valmalenco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-e-ristorante-miramonti-caspoggio
- **sito:** https://www.miramontichiesa.it/
- **Google Maps:** https://maps.google.com/?cid=978704466879596335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-e-ristorante-miramonti-caspoggio.it.html

### 2. Hotel Fior di Monte
- **id:** `217b71ba-2081-4a33-8e1a-96a6692de8fb`
- **source:** onboarding
- **slug:** `hotel-fior-di-monte-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Pizzo Scalino, 2, 23020 Caspoggio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fior-di-monte-caspoggio
- **sito:** http://www.fiordimonte.it/
- **Google Maps:** https://maps.google.com/?cid=6121146560569405514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fior-di-monte-caspoggio.it.html

### 3. Hotel La Lanterna
- **id:** `b98cb2a8-a0e4-4bb5-8b03-a1f8749f451d`
- **source:** onboarding
- **slug:** `hotel-la-lanterna-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Bernina, 88, 23023 Chiesa In Valmalenco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-lanterna-caspoggio
- **sito:** https://www.hotellanterna.it/
- **Google Maps:** https://maps.google.com/?cid=620997524907986331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-lanterna-caspoggio.it.html

### 4. Hotel Tremoggia
- **id:** `e9c5d624-01e2-4aab-99de-0c32a0a07f8d`
- **source:** onboarding
- **slug:** `hotel-tremoggia-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Bernina, 4, 23023 Chiesa In Valmalenco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tremoggia-caspoggio
- **sito:** http://www.tremoggia.it/
- **Google Maps:** https://maps.google.com/?cid=3603413516282993070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tremoggia-caspoggio.it.html

### 5. Ristorante Albergo Colombo
- **id:** `f0e05f43-d551-43c2-afd3-d62e6640d60f`
- **source:** onboarding
- **slug:** `ristorante-albergo-colombo-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Don Bosco, 3, 23020 Caspoggio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-colombo-caspoggio
- **sito:** http://albergocolombo.it/
- **Google Maps:** https://maps.google.com/?cid=1596413618756466091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-colombo-caspoggio.it.html

### 6. Albergo Ristorante Pizzeria Bar Sottocastello
- **id:** `44cea514-ccb2-479f-99c2-f89ce7495681`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-bar-sottocastello-cassacco`
- **città:** Cassacco
- **indirizzo:** Viale Udine, 15, 33010 Cassacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-bar-sottocastello-cassacco
- **sito:** https://www.ristorantesottocastello.it/
- **Google Maps:** https://maps.google.com/?cid=13036629246608549707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-bar-sottocastello-cassacco.it.html

### 7. B&B Casa Gamberini
- **id:** `b6441feb-8feb-4752-aa12-5db99d0d2169`
- **source:** onboarding
- **slug:** `b-b-casa-gamberini-cassacco`
- **città:** Cassacco
- **indirizzo:** Via Giuseppe Ellero, 14, 33010 Cassacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-gamberini-cassacco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8221886637725603150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-gamberini-cassacco.it.html

### 8. Bed and breakfast
- **id:** `0f6ceba1-5095-44d9-9f0e-bb33f9362fec`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cassacco`
- **città:** Cassacco
- **indirizzo:** Via Borgo di Sopra, 21, 33010 Cassacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cassacco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16705261319957087390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cassacco.it.html

### 9. Cjase Paola
- **id:** `b06d0d48-f088-4eac-9402-824a785cbd8f`
- **source:** onboarding
- **slug:** `cjase-paola-cassacco`
- **città:** Cassacco
- **indirizzo:** Via Primo Maggio, 10, 33010 Cassacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cjase-paola-cassacco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15806786966556349533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cjase-paola-cassacco.it.html

### 10. .
- **id:** `4e7698ff-ebff-4e0a-ba14-297e2ec0a2cd`
- **source:** onboarding
- **slug:** `struttura-cassago-brianza`
- **città:** Cassago Brianza
- **indirizzo:** Via Manzoni 25, Loc, 23886 Giovenzana LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/struttura-cassago-brianza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=567116614401637914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/struttura-cassago-brianza.it.html

### 11. C-HOTEL&SPA
- **id:** `106c4262-3942-4681-b906-657a8ed32c66`
- **source:** onboarding
- **slug:** `c-hotel-spa-cassago-brianza`
- **città:** Cassago Brianza
- **indirizzo:** Via N. Sauro, 47, 23893 Cassago Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-hotel-spa-cassago-brianza
- **sito:** https://www.c-hotel.it/en
- **Google Maps:** https://maps.google.com/?cid=15471070558015584693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-hotel-spa-cassago-brianza.it.html

### 12. Cascina Costa
- **id:** `c41ebf1a-3443-462e-8d3e-f52d4f6c385f`
- **source:** onboarding
- **slug:** `cascina-costa-agrate-brianza`
- **città:** Cassago Brianza
- **indirizzo:** località Costa, 12, 23893 Cassago Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-costa-agrate-brianza
- **sito:** https://www.cascinacosta.net/
- **Google Maps:** https://maps.google.com/?cid=16834847642684328754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-costa-agrate-brianza.it.html

### 13. Agriturismo Colle degli Ulivi
- **id:** `b9d98c68-ed77-433b-8617-dae59a68cc21`
- **source:** onboarding
- **slug:** `agriturismo-colle-degli-ulivi-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Contrada Caccianova, 87011 Cassano all'Ionio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-degli-ulivi-cassano-all-ionio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17126775386664624466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-degli-ulivi-cassano-all-ionio.it.html

### 14. B&B La Casata del Prof
- **id:** `32f9b16c-4664-44e3-b9b9-e76bf9cb58d9`
- **source:** onboarding
- **slug:** `b-b-la-casata-del-prof-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Corso Giuseppe Garibaldi, 35, 87011 Cassano all'Ionio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casata-del-prof-cassano-all-ionio
- **sito:** https://bblacasatadelprof.it/
- **Google Maps:** https://maps.google.com/?cid=9282566663381384672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casata-del-prof-cassano-all-ionio.it.html

### 15. B&B La Stazione
- **id:** `72d3de55-99e6-4296-ad21-04af86a1e360`
- **source:** onboarding
- **slug:** `b-b-la-stazione-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Piazza XV Agosto, 87011 Sibari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stazione-cassano-all-ionio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15292552104753044919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stazione-cassano-all-ionio.it.html

### 16. Hotel Club Maregolf
- **id:** `9cb5d08e-6f72-4a47-922b-a9005352e995`
- **source:** onboarding
- **slug:** `hotel-club-maregolf-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Loc, Via Salicetta, 87011 Sibari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-maregolf-cassano-all-ionio
- **sito:** https://www.minervaclubresort.it/resort/maregolf/?utm_source=google-business&utm_campaign=PromozioneLocalMaregolf&utm_medium=scheda-local
- **Google Maps:** https://maps.google.com/?cid=12140459855208184766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-maregolf-cassano-all-ionio.it.html

### 17. Laghi Room Only
- **id:** `240f6b23-84d9-4dfd-8eef-3798fcac9183`
- **source:** onboarding
- **slug:** `laghi-room-only-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Località Laghi di Sibari, Snc, 87011 Cassano all'Ionio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laghi-room-only-cassano-all-ionio
- **sito:** https://www.laghiroom.it/
- **Google Maps:** https://maps.google.com/?cid=7295289015744072886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laghi-room-only-cassano-all-ionio.it.html

### 18. Terme Sibarite
- **id:** `b9c316a3-850e-46c2-b50c-794c0687e894`
- **source:** onboarding
- **slug:** `terme-sibarite-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** Via delle Terme, 2, 87011 Cassano All’Ionio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-sibarite-cassano-all-ionio
- **sito:** https://www.termesibarite.it/
- **Google Maps:** https://maps.google.com/?cid=14163804224148644062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-sibarite-cassano-all-ionio.it.html

### 19. Villaggio Costa Sybaris
- **id:** `8cf1782a-57fe-4d96-bc1f-51496f37f810`
- **source:** onboarding
- **slug:** `villaggio-costa-sybaris-cassano-all-ionio`
- **città:** Cassano all'Ionio
- **indirizzo:** S.da Statale 106 Jonica, 98, 87011 Cassano all'Ionio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-costa-sybaris-cassano-all-ionio
- **sito:** http://costasybaris.com/
- **Google Maps:** https://maps.google.com/?cid=3203225489101833377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-costa-sybaris-cassano-all-ionio.it.html

### 20. B&B Casa Sara
- **id:** `efc005a8-2e19-40a7-b4cf-ba1299ad35cd`
- **source:** onboarding
- **slug:** `b-b-casa-sara-cassano-d-adda`
- **città:** Cassano d'Adda
- **indirizzo:** Via Bologna, 26, 20062 Cassano d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-sara-cassano-d-adda
- **sito:** http://www.bnbcasasara.com/
- **Google Maps:** https://maps.google.com/?cid=4694633678964444479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-sara-cassano-d-adda.it.html

### 21. Castello Visconteo - Hotel e Ricevimenti
- **id:** `953623c1-e81e-4a11-b47a-f62ea6042ea5`
- **source:** onboarding
- **slug:** `castello-visconteo-hotel-e-ricevimenti-arzago-d-adda`
- **città:** Cassano d'Adda
- **indirizzo:** Piazza Giuseppe, Piazza Generale Domenico Perrucchetti, 3a, 20062 Cassano d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-visconteo-hotel-e-ricevimenti-arzago-d-adda
- **sito:** http://www.castellovisconteo.it/
- **Google Maps:** https://maps.google.com/?cid=14737905920546400226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-visconteo-hotel-e-ricevimenti-arzago-d-adda.it.html

### 22. Hotel Ristorante Julia Villa Maggi Ponti
- **id:** `f6c8f5fa-6473-42e8-9521-cc7be0fe97c1`
- **source:** onboarding
- **slug:** `hotel-ristorante-julia-villa-maggi-ponti-arzago-d-adda`
- **città:** Cassano d'Adda
- **indirizzo:** Via Isola Ponti, 1, 20062 Cassano d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-julia-villa-maggi-ponti-arzago-d-adda
- **sito:** http://www.hoteljulia.info/
- **Google Maps:** https://maps.google.com/?cid=1258073342424322173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-julia-villa-maggi-ponti-arzago-d-adda.it.html

### 23. Park Hotel Cassano
- **id:** `c5b0e8c4-61b1-4191-a604-8e43c58d94b0`
- **source:** onboarding
- **slug:** `park-hotel-cassano-cassano-d-adda`
- **città:** Cassano d'Adda
- **indirizzo:** Via SP, 20062 Cassano d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-cassano-cassano-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15825673265840312974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-cassano-cassano-d-adda.it.html

### 24. A casa di Raffi
- **id:** `422bf621-47e4-46ba-8abb-acf7ecb86ef3`
- **source:** onboarding
- **slug:** `a-casa-di-raffi-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Bulach, 6, 70029 Santeramo In Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-raffi-cassano-delle-murge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7227393065030290629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-raffi-cassano-delle-murge.it.html

### 25. Agriturismo Tre Pini Cassano delle murge di Plantamura Felicia Antonia
- **id:** `49067812-37d8-43e0-b588-196426a2efdf`
- **source:** onboarding
- **slug:** `agriturismo-tre-pini-cassano-delle-murge-di-plan-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Vecchia per Altamura, SP79, km 16, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tre-pini-cassano-delle-murge-di-plan-cassano-delle-murge
- **sito:** http://www.agriturismotrepini.com/
- **Google Maps:** https://maps.google.com/?cid=15480003486846249025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tre-pini-cassano-delle-murge-di-plan-cassano-delle-murge.it.html

### 26. ARACOELI 20
- **id:** `e17b3177-051e-46b4-aa69-9a4c925f69e0`
- **source:** onboarding
- **slug:** `aracoeli-20-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Aracoeli, 20, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aracoeli-20-cassano-delle-murge
- **sito:** http://www.aracoeli20.it/
- **Google Maps:** https://maps.google.com/?cid=10319518935038502488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aracoeli-20-cassano-delle-murge.it.html

### 27. B&B Corte Campanile
- **id:** `08587ac0-449e-494d-9850-4e451e3f35e6`
- **source:** onboarding
- **slug:** `b-b-corte-campanile-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Viale Unità D'Italia, 37, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-campanile-cassano-delle-murge
- **sito:** https://bb-corte-campanile.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13460167624890427110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-campanile-cassano-delle-murge.it.html

### 28. B&B L’altramurgia
- **id:** `8f15ef62-81c3-4dbb-8efe-9f89cd5f0c26`
- **source:** onboarding
- **slug:** `b-b-l-altramurgia-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Beato Giacomo da Bitetto, 18, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-altramurgia-cassano-delle-murge
- **sito:** https://www.facebook.com/p/BB-Laltramurgia-100076181053428/
- **Google Maps:** https://maps.google.com/?cid=17198583995652966579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-altramurgia-cassano-delle-murge.it.html

### 29. B&B L’incontro
- **id:** `be431b66-572c-493f-be10-bdd53be5b828`
- **source:** onboarding
- **slug:** `b-b-l-incontro-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Antonio Meucci, 1, 70029 Santeramo In Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-incontro-cassano-delle-murge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1265430551784415100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-incontro-cassano-delle-murge.it.html

### 30. Cinquanta Sfumature B&b Luxury Suites
- **id:** `589d3241-0dd2-49d7-9e9c-2680e8798d74`
- **source:** onboarding
- **slug:** `cinquanta-sfumature-b-b-luxury-suites-cassano-delle-murge`
- **città:** Cassano delle Murge
- **indirizzo:** Via Ruffo Vincenzo, 1, 70020 Cassano delle Murge BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cinquanta-sfumature-b-b-luxury-suites-cassano-delle-murge
- **sito:** http://cinquanta-sfumature-luxury.com.es/
- **Google Maps:** https://maps.google.com/?cid=16636758698185628745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cinquanta-sfumature-b-b-luxury-suites-cassano-delle-murge.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
