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

## Batch 005 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'Antico Monastero
- **id:** `89d94a6c-d18f-489a-976e-e48011d4bb75`
- **source:** onboarding
- **slug:** `l-antico-monastero-accadia`
- **città:** Accadia
- **indirizzo:** Via Santa Maria delle Grazie, 18, 71028 Sant'Agata di Puglia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-monastero-accadia
- **sito:** http://www.lanticomonastero.com/
- **Google Maps:** https://maps.google.com/?cid=12602622111017151072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-monastero-accadia.it.html

### 2. Maison Antoinette, Accadia (FG), Italia
- **id:** `b9d04902-3cd5-4e03-baa1-d3fba6348767`
- **source:** onboarding
- **slug:** `maison-antoinette-accadia-fg-italia-accadia`
- **città:** Accadia
- **indirizzo:** Piazza SS. Pietro e Paolo, 71021 Accadia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-antoinette-accadia-fg-italia-accadia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15097319895041556422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-antoinette-accadia-fg-italia-accadia.it.html

### 3. VIENIACASACCADIA
- **id:** `45f468f7-5c2e-4b09-8796-93dbd34a93c4`
- **source:** onboarding
- **slug:** `vieniacasaccadia-accadia`
- **città:** Accadia
- **indirizzo:** Contrada rochiano, 71021 Accadia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vieniacasaccadia-accadia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6965653953089591279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vieniacasaccadia-accadia.it.html

### 4. Albergo Ristorante Le Marmotte
- **id:** `494d1a49-4b72-4807-8d72-bebbc7b76032`
- **source:** onboarding
- **slug:** `albergo-ristorante-le-marmotte-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgo Frere, 53, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-le-marmotte-acceglio
- **sito:** http://www.lemarmotte.com/
- **Google Maps:** https://maps.google.com/?cid=7529474428774545118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-le-marmotte-acceglio.it.html

### 5. Albergo Roburent
- **id:** `ccba3ea3-2704-46a4-afcf-a2f7e4bf2f42`
- **source:** onboarding
- **slug:** `albergo-roburent-acceglio`
- **città:** Acceglio
- **indirizzo:** Via Nazionale, 15, 12010 Villaggio Primavera CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-roburent-acceglio
- **sito:** https://albergo-roburent.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=16869177157773732811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-roburent-acceglio.it.html

### 6. Hotel Alpi Cozie
- **id:** `68f351af-c270-4094-9a5c-9b79ec206028`
- **source:** onboarding
- **slug:** `hotel-alpi-cozie-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgo Villa, 109, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpi-cozie-acceglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15653448466992475906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpi-cozie-acceglio.it.html

### 7. HOTEL LONDRA - Locanda Occitana - Quality Hotels
- **id:** `1fdea6ae-a1d5-4e8d-82f6-aad36c29fc13`
- **source:** onboarding
- **slug:** `hotel-londra-locanda-occitana-quality-hotels-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgo Villa, 39, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-londra-locanda-occitana-quality-hotels-acceglio
- **sito:** http://www.hotel-londra.eu/
- **Google Maps:** https://maps.google.com/?cid=17282652050201154126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-londra-locanda-occitana-quality-hotels-acceglio.it.html

### 8. La Locanda di Chialvetta
- **id:** `793bcdec-0382-40d2-94d2-82c1c5f770f1`
- **source:** onboarding
- **slug:** `la-locanda-di-chialvetta-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgo Chialvetta, 18, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-chialvetta-acceglio
- **sito:** http://www.locandadichialvetta.com/
- **Google Maps:** https://maps.google.com/?cid=18327205233313614907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-chialvetta-acceglio.it.html

### 9. Locanda Mistral
- **id:** `ad7baa51-98c2-43e5-91d0-94a42ea38fb3`
- **source:** onboarding
- **slug:** `locanda-mistral-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgata Ponte Maira, 26, 12021 Ponte Maira CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-mistral-acceglio
- **sito:** http://www.locandamistral.com/
- **Google Maps:** https://maps.google.com/?cid=564991278781202825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-mistral-acceglio.it.html

### 10. Oronaye Bed and Breakfast Acceglio - Valle Maira
- **id:** `543c05d2-0608-421c-ab98-be96b7b60723`
- **source:** onboarding
- **slug:** `oronaye-bed-and-breakfast-acceglio-valle-maira-acceglio`
- **città:** Acceglio
- **indirizzo:** Frazione Chiappera 72, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oronaye-bed-and-breakfast-acceglio-valle-maira-acceglio
- **sito:** https://www.oronaye.com/
- **Google Maps:** https://maps.google.com/?cid=10476481161158804977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oronaye-bed-and-breakfast-acceglio-valle-maira-acceglio.it.html

### 11. Rifugio di Viviere
- **id:** `517e33ad-627d-469a-b3dd-a7f047479606`
- **source:** onboarding
- **slug:** `rifugio-di-viviere-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgata Viviere, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-di-viviere-acceglio
- **sito:** http://www.rifugiodiviviere.com/
- **Google Maps:** https://maps.google.com/?cid=13816167956529556311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-di-viviere-acceglio.it.html

### 12. Visaisa Taverna & Foresteria
- **id:** `058e68f3-5f82-4d29-9b46-41590814312d`
- **source:** onboarding
- **slug:** `visaisa-taverna-foresteria-acceglio`
- **città:** Acceglio
- **indirizzo:** Borgo Saretto, 6, 12021 Acceglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/visaisa-taverna-foresteria-acceglio
- **sito:** https://visaisa.com/
- **Google Maps:** https://maps.google.com/?cid=14818904443173630521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/visaisa-taverna-foresteria-acceglio.it.html

### 13. Aura Glamping
- **id:** `8f4980c6-2f38-41d6-ac4b-49744a937e5b`
- **source:** onboarding
- **slug:** `aura-glamping-accettura`
- **città:** Accettura
- **indirizzo:** Contrada Montepiano, 75011 Accettura MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aura-glamping-accettura
- **sito:** https://www.auraglamping.it/
- **Google Maps:** https://maps.google.com/?cid=595807349316840292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aura-glamping-accettura.it.html

### 14. Hotel Croccia Accettura
- **id:** `b95557b9-7a17-4f09-bebe-892c2734766d`
- **source:** onboarding
- **slug:** `hotel-croccia-accettura-accettura`
- **città:** Accettura
- **indirizzo:** Via Salita Bastione, 34, 75011 Accettura MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-croccia-accettura-accettura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4116870307071536830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-croccia-accettura-accettura.it.html

### 15. Hotel Ristorante 407
- **id:** `16232138-dce0-48c4-925a-3f7b127f2514`
- **source:** onboarding
- **slug:** `hotel-ristorante-407-accettura`
- **città:** Accettura
- **indirizzo:** Via Scalo Ferroviario, 31/33, 75010 Scalo Ferroviario Grassano-garaguso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-407-accettura
- **sito:** https://www.hotelristorante407.it/
- **Google Maps:** https://maps.google.com/?cid=13807009698997944634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-407-accettura.it.html

### 16. Hotel San Giuliano
- **id:** `b815e458-681b-4250-9723-68bc500910b9`
- **source:** onboarding
- **slug:** `hotel-san-giuliano-accettura`
- **città:** Accettura
- **indirizzo:** Piazza Peppino Cartoscelli, 7, 75011 Accettura MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giuliano-accettura
- **sito:** https://sangiulianohotel.it/
- **Google Maps:** https://maps.google.com/?cid=17425608485173616882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giuliano-accettura.it.html

### 17. Albergo Ma.Re
- **id:** `1541fe20-3ce8-4a03-9f71-a65cb0e8ba89`
- **source:** onboarding
- **slug:** `albergo-ma-re-acciano`
- **città:** Acciano
- **indirizzo:** Via Nerino Fracasso, 4, 65026 Popoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ma-re-acciano
- **sito:** http://www.albergomare.net/
- **Google Maps:** https://maps.google.com/?cid=13839828145249232924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ma-re-acciano.it.html

### 18. B&B BellaVista
- **id:** `28af6aed-856a-4319-9c2d-ec3ec53f8efe`
- **source:** onboarding
- **slug:** `b-b-bellavista-acciano`
- **città:** Acciano
- **indirizzo:** Via Gran Sasso, n°4, 65026 Popoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-acciano
- **sito:** https://www.facebook.com/BellaVista-BB-Popoli-PE-852391814826336/
- **Google Maps:** https://maps.google.com/?cid=16302952898019454786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-acciano.it.html

### 19. B&B Goriano Valli
- **id:** `ba5869f9-aa33-4436-a21d-edc1a878d15e`
- **source:** onboarding
- **slug:** `b-b-goriano-valli-acciano`
- **città:** Acciano
- **indirizzo:** Via Principale, 13, 67020 Goriano Valli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-goriano-valli-acciano
- **sito:** http://gorianovalli.it/
- **Google Maps:** https://maps.google.com/?cid=12285378859479158854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-goriano-valli-acciano.it.html

### 20. Bed & Breakfast La Solagna
- **id:** `dbc04490-6754-4096-9a58-3860592d3075`
- **source:** onboarding
- **slug:** `bed-breakfast-la-solagna-acciano`
- **città:** Acciano
- **indirizzo:** Strada Interpoderale S. Lorenzo, 1, 67020 Acciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-solagna-acciano
- **sito:** http://beblasolagna.it/
- **Google Maps:** https://maps.google.com/?cid=16280905289726380954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-solagna-acciano.it.html

### 21. Charme in Perillis
- **id:** `79eab0b9-59d9-4c8f-89e4-e38732d5a007`
- **source:** onboarding
- **slug:** `charme-in-perillis-acciano`
- **città:** Acciano
- **indirizzo:** via Colle, sn, 67020 San Benedetto in Perillis AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charme-in-perillis-acciano
- **sito:** http://www.charmeinperillis.it/
- **Google Maps:** https://maps.google.com/?cid=2319988668529160464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charme-in-perillis-acciano.it.html

### 22. Hotel Tre Monti
- **id:** `cb05de9b-e240-49a5-98f6-e94887db331b`
- **source:** onboarding
- **slug:** `hotel-tre-monti-acciano`
- **città:** Acciano
- **indirizzo:** V. Tiburtina Valeria, 1, 65026 Popoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tre-monti-acciano
- **sito:** http://www.tremontihotel.it/
- **Google Maps:** https://maps.google.com/?cid=13899450089628477608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tre-monti-acciano.it.html

### 23. Agricampeggio Alta Montagna Bio
- **id:** `9dfde8b0-738c-48ba-9058-3737b047ddb6`
- **source:** onboarding
- **slug:** `agricampeggio-alta-montagna-bio-accumoli`
- **città:** Accumoli
- **indirizzo:** Loc. Madonna delle Coste,2, 02011 Accumoli RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricampeggio-alta-montagna-bio-accumoli
- **sito:** http://www.altamontagnabio.it/
- **Google Maps:** https://maps.google.com/?cid=10501755388214537889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricampeggio-alta-montagna-bio-accumoli.it.html

### 24. Agricamping Il Casale
- **id:** `a453a1f0-b09c-4f34-aa46-b8b1123c9557`
- **source:** onboarding
- **slug:** `agricamping-il-casale-accumoli`
- **città:** Accumoli
- **indirizzo:** loc. Madonna delle Coste, 02011 Accumoli RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricamping-il-casale-accumoli
- **sito:** https://www.agricampingilcasale.it/
- **Google Maps:** https://maps.google.com/?cid=10637447484568436204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricamping-il-casale-accumoli.it.html

### 25. Agriturismo 'Coop. Grisciano'
- **id:** `e54f5894-a39b-470c-a5b7-70f323312a3a`
- **source:** onboarding
- **slug:** `agriturismo-coop-grisciano-accumoli`
- **città:** Accumoli
- **indirizzo:** Frazione Grisciano, 02011 Accumoli RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-coop-grisciano-accumoli
- **sito:** http://www.grisciano.it/
- **Google Maps:** https://maps.google.com/?cid=2631116332231736126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-coop-grisciano-accumoli.it.html

### 26. Agriturismo La Valle del Sambuco
- **id:** `f447f371-6c87-423e-93b3-65e56662fd6c`
- **source:** onboarding
- **slug:** `agriturismo-la-valle-del-sambuco-accumoli`
- **città:** Accumoli
- **indirizzo:** Via Sambuco, 44, 06046 Loc. Casali di Serravalle, Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-valle-del-sambuco-accumoli
- **sito:** http://www.agriturismodinorcia.it/
- **Google Maps:** https://maps.google.com/?cid=13366132913247473539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-valle-del-sambuco-accumoli.it.html

### 27. Camere Antico Mulino
- **id:** `976caad0-cc4a-4849-b628-1a0275a7eb61`
- **source:** onboarding
- **slug:** `camere-antico-mulino-accumoli`
- **città:** Accumoli
- **indirizzo:** Viale Cavour, 06043 Padule PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-antico-mulino-accumoli
- **sito:** https://anticomulinodicascia.it/
- **Google Maps:** https://maps.google.com/?cid=6659546470111705887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-antico-mulino-accumoli.it.html

### 28. Country House Il Casale di Ginetto
- **id:** `0cad0c95-e896-40fe-a1ea-5ef753f7ad23`
- **source:** onboarding
- **slug:** `country-house-il-casale-di-ginetto-accumoli`
- **città:** Accumoli
- **indirizzo:** Località Fogliano, 58, 06043 Fogliano PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-casale-di-ginetto-accumoli
- **sito:** http://www.ilcasalediginetto.it/
- **Google Maps:** https://maps.google.com/?cid=11948232118283423789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-casale-di-ginetto-accumoli.it.html

### 29. Country House il Vecchio Ippocastano
- **id:** `7c31f0bc-f81f-40a3-9765-3ceb1f988868`
- **source:** onboarding
- **slug:** `country-house-il-vecchio-ippocastano-accumoli`
- **città:** Accumoli
- **indirizzo:** Piazza di Avendita, 06043 Avendita PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-vecchio-ippocastano-accumoli
- **sito:** http://www.ilvecchioippocastano.it/
- **Google Maps:** https://maps.google.com/?cid=1557848365135128137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-vecchio-ippocastano-accumoli.it.html

### 30. Agriturismo La Loggia Del Monaco
- **id:** `96f89844-e2cc-43f8-9526-a106b327d492`
- **source:** onboarding
- **slug:** `agriturismo-la-loggia-del-monaco-acerenza`
- **città:** Acerenza
- **indirizzo:** Contrada Loggia del Monaco, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-loggia-del-monaco-acerenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14213200312406290282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-loggia-del-monaco-acerenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
