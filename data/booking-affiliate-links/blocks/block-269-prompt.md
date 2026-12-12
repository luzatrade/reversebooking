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

## Batch 269 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Terra e Sapori
- **id:** `478355ea-a517-44a7-b316-73cb761c68ba`
- **source:** onboarding
- **slug:** `agriturismo-terra-e-sapori-campodipietra`
- **città:** Campodipietra
- **indirizzo:** Contrada Soglioni, 12, 86010 Campodipietra CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-e-sapori-campodipietra
- **sito:** https://agriterraesapori.it/
- **Google Maps:** https://maps.google.com/?cid=13109813736257426710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-e-sapori-campodipietra.it.html

### 2. Albergo Ristorante Stella Alpina
- **id:** `50178022-63a1-4952-b749-89bc7e468256`
- **source:** onboarding
- **slug:** `albergo-ristorante-stella-alpina-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Fraciscio, 62, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-stella-alpina-campodolcino
- **sito:** http://www.stellalp.com/
- **Google Maps:** https://maps.google.com/?cid=16820665826998343540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-stella-alpina-campodolcino.it.html

### 3. Alps Oriental Wellness Hotel
- **id:** `8e021f7b-f0a7-49bf-8fc5-952883806454`
- **source:** onboarding
- **slug:** `alps-oriental-wellness-hotel-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Prestone, 91, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alps-oriental-wellness-hotel-campodolcino
- **sito:** http://www.hoteloriental.com/
- **Google Maps:** https://maps.google.com/?cid=18062637031227680543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alps-oriental-wellness-hotel-campodolcino.it.html

### 4. Appartamenti Sky Express
- **id:** `7c6de6bf-f8bf-47b2-aeba-81b5cf80c890`
- **source:** onboarding
- **slug:** `appartamenti-sky-express-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Luciano Leonardi, 7, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-sky-express-campodolcino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8593250816054620473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-sky-express-campodolcino.it.html

### 5. B&B Cristo Rè
- **id:** `e90dce59-4305-49de-81fd-8fa027ae4237`
- **source:** onboarding
- **slug:** `b-b-cristo-re-campodolcino`
- **città:** Campodolcino
- **indirizzo:** 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cristo-re-campodolcino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16276921088412401526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cristo-re-campodolcino.it.html

### 6. B&B Lo Scoiattolo
- **id:** `99169dc1-6932-4f0a-9d6e-a515592aa224`
- **source:** onboarding
- **slug:** `b-b-lo-scoiattolo-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Fraciscio, 103, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-scoiattolo-campodolcino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=933438753196178060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-scoiattolo-campodolcino.it.html

### 7. B&B Portarezza
- **id:** `94a2189b-5903-43f5-9987-067868a699c8`
- **source:** onboarding
- **slug:** `b-b-portarezza-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Portarezza, 42, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-portarezza-campodolcino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12059073762289230999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-portarezza-campodolcino.it.html

### 8. Ca De Val
- **id:** `bae7b62d-9f2a-4068-b39e-51c932715275`
- **source:** onboarding
- **slug:** `ca-de-val-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Don Romeo Ballerini, 3, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-de-val-campodolcino
- **sito:** http://www.cadeval.com/
- **Google Maps:** https://maps.google.com/?cid=16109066033567444839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-de-val-campodolcino.it.html

### 9. Campodolcino Camping
- **id:** `daebbfdc-42b3-4a96-90db-103401c56748`
- **source:** onboarding
- **slug:** `campodolcino-camping-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via x Starleggia, 2, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campodolcino-camping-campodolcino
- **sito:** https://campodolcinocamping.top/
- **Google Maps:** https://maps.google.com/?cid=9558649160470152582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campodolcino-camping-campodolcino.it.html

### 10. Casa Alpina San Luigi
- **id:** `a7990f4d-af1e-4608-a420-e53fc693ddba`
- **source:** onboarding
- **slug:** `casa-alpina-san-luigi-campodolcino`
- **città:** Campodolcino
- **indirizzo:** via gualdera, 75, 23021 Gualdera, SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alpina-san-luigi-campodolcino
- **sito:** https://casaalpinasanluigi.it/
- **Google Maps:** https://maps.google.com/?cid=1020789265671298028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alpina-san-luigi-campodolcino.it.html

### 11. Hotel Bucaneve
- **id:** `faa8117a-89d3-4430-b21a-e8eb1b884a70`
- **source:** onboarding
- **slug:** `hotel-bucaneve-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Loc. Alpe Motta, Via Motta, 45, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bucaneve-campodolcino
- **sito:** http://www.albergobucaneve.it/
- **Google Maps:** https://maps.google.com/?cid=10443446637736192477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bucaneve-campodolcino.it.html

### 12. Hotel Europa
- **id:** `878e0155-69bd-4961-a334-222d17b83881`
- **source:** onboarding
- **slug:** `hotel-europa-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Corti, 135, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-campodolcino
- **sito:** http://www.albergo-europa.com/
- **Google Maps:** https://maps.google.com/?cid=7820210026190942570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-campodolcino.it.html

### 13. Hotel Ristorante Tambò
- **id:** `633c165b-c804-483a-8818-95c8b0775453`
- **source:** onboarding
- **slug:** `hotel-ristorante-tambo-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via per Motta, 15, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-tambo-campodolcino
- **sito:** https://www.hotel-tambo.com/
- **Google Maps:** https://maps.google.com/?cid=2710845305491232070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-tambo-campodolcino.it.html

### 14. Il Cervo Mountain Apartment
- **id:** `a4425b7d-be2d-4000-a2b6-051a8449c984`
- **source:** onboarding
- **slug:** `il-cervo-mountain-apartment-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Corti, 81, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cervo-mountain-apartment-campodolcino
- **sito:** https://www.ilcervo.net/
- **Google Maps:** https://maps.google.com/?cid=15073750770518455911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cervo-mountain-apartment-campodolcino.it.html

### 15. Residence Baita dei Pini
- **id:** `b627eb27-d689-4827-8fc1-b20f666a6fb1`
- **source:** onboarding
- **slug:** `residence-baita-dei-pini-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Don Luigi Guanella, 95, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-baita-dei-pini-campodolcino
- **sito:** http://www.baitadeipini.eu/
- **Google Maps:** https://maps.google.com/?cid=130731814580801995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-baita-dei-pini-campodolcino.it.html

### 16. Residence Fior Di Roccia S.N.C. Di De Stefani Stef Snc
- **id:** `0925f437-eca6-4773-a321-7a11f9bf8851`
- **source:** onboarding
- **slug:** `residence-fior-di-roccia-s-n-c-di-de-stefani-ste-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Fraciscio, 70, 23021 Fraciscio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-fior-di-roccia-s-n-c-di-de-stefani-ste-campodolcino
- **sito:** http://www.residence-fiordiroccia.it/
- **Google Maps:** https://maps.google.com/?cid=13881528030354017584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-fior-di-roccia-s-n-c-di-de-stefani-ste-campodolcino.it.html

### 17. Residence Larice Bianco
- **id:** `e71f82dd-ecff-4a48-9c79-8f8e49fa2c0d`
- **source:** onboarding
- **slug:** `residence-larice-bianco-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via delle Soste, 33, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-larice-bianco-campodolcino
- **sito:** https://www.laricebianco.com/
- **Google Maps:** https://maps.google.com/?cid=7746014653882037649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-larice-bianco-campodolcino.it.html

### 18. San Luigi Rooms & Apartments
- **id:** `42105d22-06ca-4995-916b-10234a702875`
- **source:** onboarding
- **slug:** `san-luigi-rooms-apartments-campodolcino`
- **città:** Campodolcino
- **indirizzo:** Via Don Luigi Guanella, 2, 23021 Campodolcino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-luigi-rooms-apartments-campodolcino
- **sito:** http://www.made14.com/
- **Google Maps:** https://maps.google.com/?cid=12308001329178698046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-luigi-rooms-apartments-campodolcino.it.html

### 19. Albergo Ristorante Campanile Azzurro
- **id:** `1c41cce2-4fcf-4860-aa73-f0b1b3fc0c7f`
- **source:** onboarding
- **slug:** `albergo-ristorante-campanile-azzurro-campodoro`
- **città:** Campodoro
- **indirizzo:** Via Ronchi, 24, 35010 Ronchi di Campanile PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-campanile-azzurro-campodoro
- **sito:** http://www.albergoalcampanile.eu/
- **Google Maps:** https://maps.google.com/?cid=15855261196386998643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-campanile-azzurro-campodoro.it.html

### 20. Acacia Resort
- **id:** `44e3a592-10d6-40fb-8a0f-29b31533b55f`
- **source:** onboarding
- **slug:** `acacia-resort-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Via Imera, 6, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acacia-resort-campofelice-di-roccella
- **sito:** https://www.mangias.com/it/mclub/acacia-resort-sicily
- **Google Maps:** https://maps.google.com/?cid=7278495449796175816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acacia-resort-campofelice-di-roccella.it.html

### 21. Campeggio Praia Mare
- **id:** `3f34ef34-2321-4a51-9b10-672183d2f978`
- **source:** onboarding
- **slug:** `campeggio-praia-mare-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Via Madonnina Di Gibilmanna, 91, 90010 Piana Calzata PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-praia-mare-campofelice-di-roccella
- **sito:** http://campingpraiamare.com/
- **Google Maps:** https://maps.google.com/?cid=6856176194365855789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-praia-mare-campofelice-di-roccella.it.html

### 22. campofelice di roccella
- **id:** `150edcbe-a36e-42b7-9bdd-1ba0e623ae6e`
- **source:** onboarding
- **slug:** `campofelice-di-roccella-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campofelice-di-roccella-campofelice-di-roccella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11946139571665455584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campofelice-di-roccella-campofelice-di-roccella.it.html

### 23. Casa Vacanze Sosta dei Garibaldini
- **id:** `ec95e88a-526d-407a-bbc4-a34423ddacb4`
- **source:** onboarding
- **slug:** `casa-vacanze-sosta-dei-garibaldini-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Via Roma, 21, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-sosta-dei-garibaldini-campofelice-di-roccella
- **sito:** https://casa-vacanze-sosta-dei-garibaldini.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=7728116455292707512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-sosta-dei-garibaldini-campofelice-di-roccella.it.html

### 24. Grand Palladium Sicilia Resort & Spa - All Inclusive
- **id:** `7abb8aa6-9746-478a-9f47-aee5971c6d05`
- **source:** onboarding
- **slug:** `grand-palladium-sicilia-resort-spa-all-inclusive-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Viale Himera, 7, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-palladium-sicilia-resort-spa-all-inclusive-campofelice-di-roccella
- **sito:** https://www.palladiumhotelgroup.com/it/alberghi/italia/siciliacampofelice/grand-palladium-sicilia-resort-spa?partner=10214&utm_source=organic&utm_medium=mybusiness&utm_campaign=EC_ES_gpsicilia
- **Google Maps:** https://maps.google.com/?cid=16037306030126467673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-palladium-sicilia-resort-spa-all-inclusive-campofelice-di-roccella.it.html

### 25. Hotel Dolcestate
- **id:** `4fb94d13-3392-4afb-ab07-c538c9fad3e6`
- **source:** onboarding
- **slug:** `hotel-dolcestate-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Contrada Pistavecchia, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolcestate-campofelice-di-roccella
- **sito:** http://www.hoteldolcestate.com/
- **Google Maps:** https://maps.google.com/?cid=185822974617009358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolcestate-campofelice-di-roccella.it.html

### 26. Limen Wellness Hotel
- **id:** `e4f8c349-42c7-457c-bc18-0b2302237f9e`
- **source:** onboarding
- **slug:** `limen-wellness-hotel-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Contrada Pistavecchia, snc, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/limen-wellness-hotel-campofelice-di-roccella
- **sito:** https://limenhotel.it/
- **Google Maps:** https://maps.google.com/?cid=15078625001313917336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/limen-wellness-hotel-campofelice-di-roccella.it.html

### 27. Mangia's Himera Resort
- **id:** `50ef1b1a-eb88-41ca-896e-f2ef7b61b22a`
- **source:** onboarding
- **slug:** `mangia-s-himera-resort-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Viale Delle Tribune, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mangia-s-himera-resort-campofelice-di-roccella
- **sito:** https://www.mangias.com/it/resort/mangias-himera-resort-sicily?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=gbp
- **Google Maps:** https://maps.google.com/?cid=13917924192100280988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mangia-s-himera-resort-campofelice-di-roccella.it.html

### 28. MareLuna Village
- **id:** `a71269a0-e128-40a7-89fc-4ef5a15813a0`
- **source:** onboarding
- **slug:** `mareluna-village-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Contrada Pistavecchia, snc, 90010 Campofelice di Roccella (PA)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mareluna-village-campofelice-di-roccella
- **sito:** https://marelunavillage.it/
- **Google Maps:** https://maps.google.com/?cid=373827141569728848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mareluna-village-campofelice-di-roccella.it.html

### 29. PALMAR boutique hotel
- **id:** `5f691db6-52b8-4240-a197-dc5ce3d695cc`
- **source:** onboarding
- **slug:** `palmar-boutique-hotel-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Lungomare del Mediterraneo, 39, 90010 Solfarelli PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palmar-boutique-hotel-campofelice-di-roccella
- **sito:** https://palmarboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7388888304058756927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palmar-boutique-hotel-campofelice-di-roccella.it.html

### 30. Residence Privato Imperia Resort
- **id:** `161a5e74-ed94-429a-bf71-5ce07f0d366a`
- **source:** onboarding
- **slug:** `residence-privato-imperia-resort-campofelice-di-roccella`
- **città:** Campofelice di Roccella
- **indirizzo:** Contrada Pistavecchia, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-privato-imperia-resort-campofelice-di-roccella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13419775593699100239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-privato-imperia-resort-campofelice-di-roccella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
