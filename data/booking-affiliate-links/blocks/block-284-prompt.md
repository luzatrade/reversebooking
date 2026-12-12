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

## Batch 284 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Crystal
- **id:** `a6683ecd-4439-42d5-8352-e8d8719baa67`
- **source:** onboarding
- **slug:** `hotel-crystal-caorle`
- **città:** Caorle
- **indirizzo:** Via del Quadrante, 9, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-crystal-caorle
- **sito:** https://www.hotelcrystalcaorle.it/
- **Google Maps:** https://maps.google.com/?cid=12091115679097011279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-crystal-caorle.it.html

### 2. Hotel Danieli
- **id:** `7082630f-e6fb-4fcc-a8fb-5b6345e3d1b0`
- **source:** onboarding
- **slug:** `hotel-danieli-caorle`
- **città:** Caorle
- **indirizzo:** Piazza Marco Polo, 5, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-danieli-caorle
- **sito:** http://www.hoteldanieli.it/
- **Google Maps:** https://maps.google.com/?cid=12634816082413599640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-danieli-caorle.it.html

### 3. Hotel Delfino
- **id:** `066a913c-d272-4961-b249-0bed6b40190e`
- **source:** onboarding
- **slug:** `hotel-delfino-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 11, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delfino-caorle
- **sito:** http://www.delfinohotel.com/
- **Google Maps:** https://maps.google.com/?cid=16931978365376649408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delfino-caorle.it.html

### 4. Hotel Gardenia
- **id:** `e79f873d-9549-4227-866b-c888fdf64fdf`
- **source:** onboarding
- **slug:** `hotel-gardenia-caorle`
- **città:** Caorle
- **indirizzo:** Via Nicesolo, 7, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardenia-caorle
- **sito:** http://www.hotelgardeniacaorle.com/
- **Google Maps:** https://maps.google.com/?cid=16542754254453938141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardenia-caorle.it.html

### 5. Hotel Helen
- **id:** `e928c339-04dc-4756-b6ee-f4dc4ec68b0e`
- **source:** onboarding
- **slug:** `hotel-helen-caorle`
- **città:** Caorle
- **indirizzo:** Via Milano, 8, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-helen-caorle
- **sito:** http://www.hotelhelen.com/
- **Google Maps:** https://maps.google.com/?cid=9251174827657474716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-helen-caorle.it.html

### 6. Hotel Helga
- **id:** `7c82ca23-8e5a-45cf-b884-db00d705841c`
- **source:** onboarding
- **slug:** `hotel-helga-caorle`
- **città:** Caorle
- **indirizzo:** Via dei Calamari, 7, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-helga-caorle
- **sito:** http://www.hotelhelga.it/
- **Google Maps:** https://maps.google.com/?cid=10699810870950678929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-helga-caorle.it.html

### 7. Hotel Karinzia
- **id:** `f7649761-f535-4aa0-91b4-6786934e46fa`
- **source:** onboarding
- **slug:** `hotel-karinzia-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 32/33, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-karinzia-caorle
- **sito:** http://www.hotelkarinziacaorle.it/
- **Google Maps:** https://maps.google.com/?cid=9997749436414731447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-karinzia-caorle.it.html

### 8. Hotel Lux
- **id:** `ca89bec3-79b2-4332-9198-a0986e036773`
- **source:** onboarding
- **slug:** `hotel-lux-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 56, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lux-caorle
- **sito:** http://www.luxhotel.it/
- **Google Maps:** https://maps.google.com/?cid=1825438014908905258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lux-caorle.it.html

### 9. Hotel Marco Polo
- **id:** `647e7662-c64a-4be1-8333-ab44e75aae91`
- **source:** onboarding
- **slug:** `hotel-marco-polo-caorle`
- **città:** Caorle
- **indirizzo:** Via della Serenissima, 22, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marco-polo-caorle
- **sito:** https://www.hotelmarcopolocaorle.it/
- **Google Maps:** https://maps.google.com/?cid=14059050523564308279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marco-polo-caorle.it.html

### 10. Hotel Marzia Holiday Queen
- **id:** `5ffabd33-faae-4bae-9ae2-f1718715eae6`
- **source:** onboarding
- **slug:** `hotel-marzia-holiday-queen-caorle`
- **città:** Caorle
- **indirizzo:** Viale Dante Alighieri, 2, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marzia-holiday-queen-caorle
- **sito:** http://www.hotelmarzia.it/
- **Google Maps:** https://maps.google.com/?cid=11469675648486682415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marzia-holiday-queen-caorle.it.html

### 11. Hotel Monaco
- **id:** `45233269-0bb0-4cb1-8fde-c2cc594ca667`
- **source:** onboarding
- **slug:** `hotel-monaco-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 58, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monaco-caorle
- **sito:** http://www.hotelmonacocaorle.it/
- **Google Maps:** https://maps.google.com/?cid=9188982555548918768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monaco-caorle.it.html

### 12. Hotel Sanremo & Residence La Serenissima
- **id:** `dc3d455a-bc7d-4c10-ac10-3f2b8cf54a39`
- **source:** onboarding
- **slug:** `hotel-sanremo-residence-la-serenissima-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 24, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sanremo-residence-la-serenissima-caorle
- **sito:** http://www.hotelsanremocaorle.it/
- **Google Maps:** https://maps.google.com/?cid=11635275302850497130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sanremo-residence-la-serenissima-caorle.it.html

### 13. Hotel Splendid
- **id:** `1e0d8442-b4cd-4abb-a97a-483937a49c5f`
- **source:** onboarding
- **slug:** `hotel-splendid-caorle`
- **città:** Caorle
- **indirizzo:** Viale Santa Margherita, 31, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-splendid-caorle
- **sito:** http://www.splendidhotel.it/
- **Google Maps:** https://maps.google.com/?cid=11919814853045582815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-splendid-caorle.it.html

### 14. Hotel Tizian Beach
- **id:** `051ba282-4208-4b15-b2cd-9a746dec4e50`
- **source:** onboarding
- **slug:** `hotel-tizian-beach-caorle`
- **città:** Caorle
- **indirizzo:** +39 042181266, Piazza Marco Polo, 1, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tizian-beach-caorle
- **sito:** http://hotel.tizianbeach.com/
- **Google Maps:** https://maps.google.com/?cid=17945226141301798423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tizian-beach-caorle.it.html

### 15. HOTEL VENUS BEST PRICE
- **id:** `b10df4a6-7f93-4d58-8c1a-94b66a44bb2d`
- **source:** onboarding
- **slug:** `hotel-venus-best-price-caorle`
- **città:** Caorle
- **indirizzo:** Corso G. Chiggiato, 28, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venus-best-price-caorle
- **sito:** http://www.venushotel.it/
- **Google Maps:** https://maps.google.com/?cid=7779505750936987865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venus-best-price-caorle.it.html

### 16. B&B Antica Forneria
- **id:** `378546f4-aed4-4855-a9ca-8e2de95d9710`
- **source:** onboarding
- **slug:** `b-b-antica-forneria-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Ponte Marmoreo, 57, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-forneria-capaccio-paestum
- **sito:** http://bnb-antica-forneria.com.es/
- **Google Maps:** https://maps.google.com/?cid=3218856393064888574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-forneria-capaccio-paestum.it.html

### 17. B&B Il Giardino dei Pini
- **id:** `7e324abf-0c84-4ffe-94c5-71a83d6e1603`
- **source:** onboarding
- **slug:** `b-b-il-giardino-dei-pini-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Filette, 11, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-dei-pini-capaccio-paestum
- **sito:** https://ilgiardinodeipini.it/
- **Google Maps:** https://maps.google.com/?cid=8446813652609654467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-dei-pini-capaccio-paestum.it.html

### 18. Casa degli Ulivi
- **id:** `284d533a-9796-4352-8c46-c80dec2337c4`
- **source:** onboarding
- **slug:** `casa-degli-ulivi-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Feudo Vignone, 32, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-degli-ulivi-capaccio-paestum
- **sito:** http://bbcasadegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=17888179092208067621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-degli-ulivi-capaccio-paestum.it.html

### 19. Casa Rubini
- **id:** `078694b2-0d73-4961-a79e-03a6a15aebc7`
- **source:** onboarding
- **slug:** `casa-rubini-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Tavernelle, 5, 84047 Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-rubini-capaccio-paestum
- **sito:** http://www.casarubinipaestum.com/
- **Google Maps:** https://maps.google.com/?cid=181871624909516154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-rubini-capaccio-paestum.it.html

### 20. Domus Hera
- **id:** `f103f0a7-91bf-4ed7-be73-6bf86f17886d`
- **source:** onboarding
- **slug:** `domus-hera-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Fuscillo, 702, 84047 Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-hera-capaccio-paestum
- **sito:** https://checkinstay.eu/domus-hera-paestum
- **Google Maps:** https://maps.google.com/?cid=9182576560572792907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-hera-capaccio-paestum.it.html

### 21. Hotel Almas Paestum ***
- **id:** `0d5e988c-b6c1-42f9-8031-d3e8eecbd847`
- **source:** onboarding
- **slug:** `hotel-almas-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Strada Statale, 18 km 90, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-almas-paestum-capaccio-paestum
- **sito:** https://almashotelpaestum.com/
- **Google Maps:** https://maps.google.com/?cid=16808988230893288487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-almas-paestum-capaccio-paestum.it.html

### 22. Hotel Baia del Sole
- **id:** `6a2b5c7d-1a39-4e4f-be6d-78133d9d71b7`
- **source:** onboarding
- **slug:** `hotel-baia-del-sole-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Urano, 23, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baia-del-sole-capaccio-paestum
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12030175456973736896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baia-del-sole-capaccio-paestum.it.html

### 23. Hotel Dei Templi
- **id:** `d2150909-a594-49c8-b905-d42f8a65901b`
- **source:** onboarding
- **slug:** `hotel-dei-templi-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Tavernelle, 64, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-templi-capaccio-paestum
- **sito:** http://www.hoteldeitempli.it/
- **Google Maps:** https://maps.google.com/?cid=1865608572643064549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-templi-capaccio-paestum.it.html

### 24. Hotel La Sorgente Paestum
- **id:** `011ebb95-235d-4ff1-bda4-471147b3673f`
- **source:** onboarding
- **slug:** `hotel-la-sorgente-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Licinella, 178/A, 84047 Licinella-Torre di Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-sorgente-paestum-capaccio-paestum
- **sito:** https://www.lasorgentehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2010605674346047592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-sorgente-paestum-capaccio-paestum.it.html

### 25. Hotel Parco dei Principi Paestum
- **id:** `4e776cce-8eba-4aa1-9a04-cf87bf4eb4e4`
- **source:** onboarding
- **slug:** `hotel-parco-dei-principi-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** via Poseidonia loc. Ponte di Ferro, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-dei-principi-paestum-capaccio-paestum
- **sito:** http://www.hotelparcodeiprincipipaestum.it/
- **Google Maps:** https://maps.google.com/?cid=8682836338697008173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-dei-principi-paestum-capaccio-paestum.it.html

### 26. Hotel Royal Paestum
- **id:** `d66ac84d-da72-4337-8c50-fa01060d16a3`
- **source:** onboarding
- **slug:** `hotel-royal-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Francesco Gregorio, 40, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-paestum-capaccio-paestum
- **sito:** http://www.hotelroyalpaestum.it/
- **Google Maps:** https://maps.google.com/?cid=15413933455738006300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-paestum-capaccio-paestum.it.html

### 27. Hotel Sogaris Paestum
- **id:** `0f87316c-1679-4cc2-a3d5-41b8ed61548d`
- **source:** onboarding
- **slug:** `hotel-sogaris-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via dell'Amore, 23, 84047 Licinella-Torre di Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sogaris-paestum-capaccio-paestum
- **sito:** http://www.hotelsogaris.it/
- **Google Maps:** https://maps.google.com/?cid=5182160184905076669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sogaris-paestum-capaccio-paestum.it.html

### 28. Hotel Villa Rita
- **id:** `6752e2d6-e86a-4bf9-9302-bd6bac2ce7bb`
- **source:** onboarding
- **slug:** `hotel-villa-rita-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Nettuno, 9, 84047 Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rita-capaccio-paestum
- **sito:** https://www.hotelvillarita.it/
- **Google Maps:** https://maps.google.com/?cid=13028266553368665880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rita-capaccio-paestum.it.html

### 29. Il tuffatore B&B
- **id:** `6f4c9a5a-2503-4693-933f-7ff68c3d4112`
- **source:** onboarding
- **slug:** `il-tuffatore-b-b-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Spinazzo, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tuffatore-b-b-capaccio-paestum
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4654255683270780597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tuffatore-b-b-capaccio-paestum.it.html

### 30. L',incanto di Paestum
- **id:** `e787c600-3e38-4635-97a7-c4cb8948008e`
- **source:** onboarding
- **slug:** `l-incanto-di-paestum-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Chiorbo, 63, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-incanto-di-paestum-capaccio-paestum
- **sito:** http://lincanto-dipaestum.com.es/
- **Google Maps:** https://maps.google.com/?cid=14114181051996539007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-incanto-di-paestum-capaccio-paestum.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
