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

## Batch 247 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Mazzamurello B&B
- **id:** `d5d253fb-551f-43e5-a700-89ac88c59559`
- **source:** onboarding
- **slug:** `mazzamurello-b-b-caldarola`
- **città:** Caldarola
- **indirizzo:** Contrada Acquaviva, 62020 Caldarola MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mazzamurello-b-b-caldarola
- **sito:** http://www.mazzamurello.it/
- **Google Maps:** https://maps.google.com/?cid=15015504449440286458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mazzamurello-b-b-caldarola.it.html

### 2. Ristorante HotelTesoro
- **id:** `55880f2e-547e-443e-a690-f8b3456b6a1e`
- **source:** onboarding
- **slug:** `ristorante-hoteltesoro-caldarola`
- **città:** Caldarola
- **indirizzo:** Via Annibal Caro, 62020 Caldarola MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hoteltesoro-caldarola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8119287806351657717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hoteltesoro-caldarola.it.html

### 3. B&B Il Borghetto di DURAZZO Paola Calderara di Reno (Bo)
- **id:** `7a5c5899-43fc-4398-9552-69c68f1819d2`
- **source:** onboarding
- **slug:** `b-b-il-borghetto-di-durazzo-paola-calderara-di-r-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Longarola, 84, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borghetto-di-durazzo-paola-calderara-di-r-calderara-di-reno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6675065095426902730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borghetto-di-durazzo-paola-calderara-di-r-calderara-di-reno.it.html

### 4. B&B Il Giardino
- **id:** `533c0ccd-e33a-4db9-8f7c-4a2ec64cf5a6`
- **source:** onboarding
- **slug:** `b-b-il-giardino-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Aldina, 45, 40012 San Vitale Grande BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-calderara-di-reno
- **sito:** http://beb.it/ilgiardinolippo
- **Google Maps:** https://maps.google.com/?cid=4530618320452281573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-calderara-di-reno.it.html

### 5. B&B SANTA CECILIA
- **id:** `efc7816f-a6a0-4edb-873b-a3e57b954158`
- **source:** onboarding
- **slug:** `b-b-santa-cecilia-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Prati, 23, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-cecilia-calderara-di-reno
- **sito:** https://bb-santa-cecilia.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13159012012860956587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-cecilia-calderara-di-reno.it.html

### 6. Bianca Room&Breakfast
- **id:** `7c4f6892-bce2-4057-abd0-6052cf59f6da`
- **source:** onboarding
- **slug:** `bianca-room-breakfast-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Surrogazione, 52, 40012 Lippo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bianca-room-breakfast-calderara-di-reno
- **sito:** https://beb.it/p.cfm?s=5-69866
- **Google Maps:** https://maps.google.com/?cid=14646700708386733574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bianca-room-breakfast-calderara-di-reno.it.html

### 7. Giardino di Mia
- **id:** `99a5d303-be91-4238-95c4-0e0d8f218b2c`
- **source:** onboarding
- **slug:** `giardino-di-mia-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Roma, 108, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-di-mia-calderara-di-reno
- **sito:** http://www.giardinodimia.com/
- **Google Maps:** https://maps.google.com/?cid=15425524604712590323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-di-mia-calderara-di-reno.it.html

### 8. Hotel Brianza
- **id:** `a451dde8-a135-4284-8e5a-5c2b456cf40e`
- **source:** onboarding
- **slug:** `hotel-brianza-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Don Minzoni, 16, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brianza-calderara-di-reno
- **sito:** https://www.hotel-brianza.it/
- **Google Maps:** https://maps.google.com/?cid=8417769782111188136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brianza-calderara-di-reno.it.html

### 9. HP Fly Hotel Bologna
- **id:** `5a6d846f-ce8c-4a97-8d49-759faa1eb760`
- **source:** onboarding
- **slug:** `hp-fly-hotel-bologna-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Don Minzoni, 16, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hp-fly-hotel-bologna-calderara-di-reno
- **sito:** https://www.hpflyhotelbologna.com/
- **Google Maps:** https://maps.google.com/?cid=15636204268018016003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hp-fly-hotel-bologna-calderara-di-reno.it.html

### 10. La Torre di Longara
- **id:** `16d2eaed-c261-425e-848a-234485ef5a68`
- **source:** onboarding
- **slug:** `la-torre-di-longara-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** V. Valli, 44, 40012 Longara BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-di-longara-calderara-di-reno
- **sito:** https://www.latorredilongara.it/
- **Google Maps:** https://maps.google.com/?cid=8170035839195796457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-di-longara-calderara-di-reno.it.html

### 11. Reno bed and breakfast
- **id:** `64c00c52-401d-49e3-a857-238a29d6baf7`
- **source:** onboarding
- **slug:** `reno-bed-and-breakfast-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Longarola, 82, 40012 Longara BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/reno-bed-and-breakfast-calderara-di-reno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14005871576801256265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/reno-bed-and-breakfast-calderara-di-reno.it.html

### 12. Ristorante Hotel Emi
- **id:** `50e5ac90-88b4-48c3-bce1-ece685f72fc0`
- **source:** onboarding
- **slug:** `ristorante-hotel-emi-calderara-di-reno`
- **città:** Calderara di Reno
- **indirizzo:** Via Surrogazione, 45, 40012 Calderara di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-emi-calderara-di-reno
- **sito:** https://www.hotelemi.it/
- **Google Maps:** https://maps.google.com/?cid=15322802160942806258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-emi-calderara-di-reno.it.html

### 13. Agriturismo Wellness IL TEMPO DELLE MELE
- **id:** `57635bcc-6cf1-472d-a7f9-294ee932cd56`
- **source:** onboarding
- **slug:** `agriturismo-wellness-il-tempo-delle-mele-caldes`
- **città:** Caldes
- **indirizzo:** Strada Provinciale, 65, 38022 Caldes TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-wellness-il-tempo-delle-mele-caldes
- **sito:** http://www.agriturdellemele.it/
- **Google Maps:** https://maps.google.com/?cid=17706640455030725866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-wellness-il-tempo-delle-mele-caldes.it.html

### 14. Albergo Alla Rocca
- **id:** `5dc65c8e-c0a5-44d2-969d-49bcc8fd983e`
- **source:** onboarding
- **slug:** `albergo-alla-rocca-caldes`
- **città:** Caldes
- **indirizzo:** V. del Tonale, 22, 38022 Caldes TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-rocca-caldes
- **sito:** http://www.allarocca.eu/
- **Google Maps:** https://maps.google.com/?cid=3071807185586593596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-rocca-caldes.it.html

### 15. B&B Soreghina Malè
- **id:** `ce574097-7b11-4131-bc1e-9414b526f134`
- **source:** onboarding
- **slug:** `b-b-soreghina-male-caldes`
- **città:** Caldes
- **indirizzo:** Via Molini, 13, 38027 Malé TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-soreghina-male-caldes
- **sito:** https://www.bebsoreghina.com/
- **Google Maps:** https://maps.google.com/?cid=11467813273145373323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-soreghina-male-caldes.it.html

### 16. Chalet ai mulini
- **id:** `15f7d819-9865-47b2-85bb-10e607ec9696`
- **source:** onboarding
- **slug:** `chalet-ai-mulini-caldes`
- **città:** Caldes
- **indirizzo:** STRADA PER LE GLARE, Località Glare, 38022 Caldes TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-ai-mulini-caldes
- **sito:** https://chaletaimulini.it/
- **Google Maps:** https://maps.google.com/?cid=10363349610468369987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-ai-mulini-caldes.it.html

### 17. Hotel Garni' Maria
- **id:** `699dd0b5-8f76-4e29-b45a-d86968c12859`
- **source:** onboarding
- **slug:** `hotel-garni-maria-caldes`
- **città:** Caldes
- **indirizzo:** V. Nazionale, 582/b Loc, 38025 Monclassico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-maria-caldes
- **sito:** http://www.hotelgarnimaria.it/
- **Google Maps:** https://maps.google.com/?cid=1238792617237813746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-maria-caldes.it.html

### 18. Hotel Henriette
- **id:** `e7bce15b-4080-4ad6-9e03-a3bcdde6f4ac`
- **source:** onboarding
- **slug:** `hotel-henriette-caldes`
- **città:** Caldes
- **indirizzo:** Via Trento, 36, 38027 Malé TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-henriette-caldes
- **sito:** http://www.hotelhenriette.it/
- **Google Maps:** https://maps.google.com/?cid=9319929914859586978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-henriette-caldes.it.html

### 19. Hotel Sole
- **id:** `55139194-7c06-44a1-b866-fc487886ad8f`
- **source:** onboarding
- **slug:** `hotel-sole-caldes`
- **città:** Caldes
- **indirizzo:** Via Guglielmo Marconi, 3, 38027 Malé TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-caldes
- **sito:** http://www.trentinohotelsole.it/
- **Google Maps:** https://maps.google.com/?cid=13253356950029166165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-caldes.it.html

### 20. Kaiserkrone Chalet & Spa
- **id:** `ef7f8b1e-d76f-4e1f-adf8-052ef6419578`
- **source:** onboarding
- **slug:** `kaiserkrone-chalet-spa-caldes`
- **città:** Caldes
- **indirizzo:** Piazza Giovanni Serra, 3, 38025 Dimaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kaiserkrone-chalet-spa-caldes
- **sito:** https://www.kaiserkronechaletspa.it/
- **Google Maps:** https://maps.google.com/?cid=5905263276395228117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kaiserkrone-chalet-spa-caldes.it.html

### 21. Lastè Nature Mountain Hotel
- **id:** `2db5f876-c205-47b9-8446-585054b5bb4a`
- **source:** onboarding
- **slug:** `laste-nature-mountain-hotel-caldes`
- **città:** Caldes
- **indirizzo:** Località Molini, 11, 38022 Caldes TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laste-nature-mountain-hotel-caldes
- **sito:** https://hotellaste.com/
- **Google Maps:** https://maps.google.com/?cid=87996618565557338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laste-nature-mountain-hotel-caldes.it.html

### 22. Park Hotel Bellevue
- **id:** `cdcb063b-a668-453b-bcdc-84ca7bdde181`
- **source:** onboarding
- **slug:** `park-hotel-bellevue-caldes`
- **città:** Caldes
- **indirizzo:** Via Campo Carlo Magno, 3, 38025 Dimaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-bellevue-caldes
- **sito:** https://parkhotelbellevue.eu/
- **Google Maps:** https://maps.google.com/?cid=1655573989532537729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-bellevue-caldes.it.html

### 23. Sporthotel Rosatti
- **id:** `f9ad5026-ca24-4795-befa-45fcaef72aba`
- **source:** onboarding
- **slug:** `sporthotel-rosatti-caldes`
- **città:** Caldes
- **indirizzo:** Via Campiglio, 14, 38025 Dimaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporthotel-rosatti-caldes
- **sito:** http://www.sporthotel.it/
- **Google Maps:** https://maps.google.com/?cid=10876885703842574721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporthotel-rosatti-caldes.it.html

### 24. Albergo Ristorante Grobberio
- **id:** `af4a13c4-1dda-4106-a3a6-e589c07f627f`
- **source:** onboarding
- **slug:** `albergo-ristorante-grobberio-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Mezzavilla, 69, 37036 Marcellise VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-grobberio-caldiero
- **sito:** https://www.albergogrobberio.com/
- **Google Maps:** https://maps.google.com/?cid=14152876369348782186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-grobberio-caldiero.it.html

### 25. Brixius - CIN:IT023042C1YJLOAXV4
- **id:** `6bec6f35-d3fa-4fa7-b24c-06f85e09b1f7`
- **source:** onboarding
- **slug:** `brixius-cin-it023042c1yjloaxv4-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Alta, 5, 37030 San Briccio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brixius-cin-it023042c1yjloaxv4-caldiero
- **sito:** http://beb-brixius.com/
- **Google Maps:** https://maps.google.com/?cid=17102430444390452822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brixius-cin-it023042c1yjloaxv4-caldiero.it.html

### 26. Emerald Green Residence
- **id:** `248b3a0b-8c27-469f-9f73-640ad41626fa`
- **source:** onboarding
- **slug:** `emerald-green-residence-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Antonio Meucci, 1/A, 37042 Caldiero VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emerald-green-residence-caldiero
- **sito:** https://emerald-greenresidence.it/
- **Google Maps:** https://maps.google.com/?cid=3902248325163886092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emerald-green-residence-caldiero.it.html

### 27. Hotel Bareta
- **id:** `e9dd78d4-9293-4eba-8fde-ecf8e9722612`
- **source:** onboarding
- **slug:** `hotel-bareta-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Strà, 89, 37042 Caldiero VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bareta-caldiero
- **sito:** http://www.hotelbareta.it/
- **Google Maps:** https://maps.google.com/?cid=4667489736610076108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bareta-caldiero.it.html

### 28. Hotel Brusco
- **id:** `59b85b60-c693-479b-ab4b-e2038c4e3a87`
- **source:** onboarding
- **slug:** `hotel-brusco-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Strà, 118, 37042 Caldiero VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brusco-caldiero
- **sito:** http://www.hotelbrusco.it/
- **Google Maps:** https://maps.google.com/?cid=7212705382036307610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brusco-caldiero.it.html

### 29. Via Verdi B&B
- **id:** `c15cc10b-f2f9-4062-9d9d-a482f26698dd`
- **source:** onboarding
- **slug:** `via-verdi-b-b-caldiero`
- **città:** Caldiero
- **indirizzo:** Via Giuseppe Verdi, 3, 37030 Vago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-verdi-b-b-caldiero
- **sito:** http://www.viaverdibbverona.it/
- **Google Maps:** https://maps.google.com/?cid=16862457586775816008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-verdi-b-b-caldiero.it.html

### 30. Villa Turco Berti Luxury Apartments & SPA
- **id:** `f5477569-2e36-45d9-acff-24ea5d5196fb`
- **source:** onboarding
- **slug:** `villa-turco-berti-luxury-apartments-spa-caldiero`
- **città:** Caldiero
- **indirizzo:** Piazza Giacomo Matteotti, 23, 37042 Caldiero VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-turco-berti-luxury-apartments-spa-caldiero
- **sito:** http://www.villaturcoberti.it/
- **Google Maps:** https://maps.google.com/?cid=8084080993617687376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-turco-berti-luxury-apartments-spa-caldiero.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
