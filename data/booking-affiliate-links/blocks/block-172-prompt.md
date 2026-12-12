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

## Batch 172 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Rendez-Vous
- **id:** `cfc6ba13-229b-42ac-bd36-d22aaa798b53`
- **source:** onboarding
- **slug:** `hotel-rendez-vous-bionaz`
- **città:** Bionaz
- **indirizzo:** Località Soleil, 3, 11024 Châtillon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rendez-vous-bionaz
- **sito:** https://www.hotel-rendezvous.com/
- **Google Maps:** https://maps.google.com/?cid=14472644045215704842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rendez-vous-bionaz.it.html

### 2. La Batise
- **id:** `8bf7495a-5cd8-4213-8fcd-d38dadcc86a1`
- **source:** onboarding
- **slug:** `la-batise-bionaz`
- **città:** Bionaz
- **indirizzo:** Località, Frazione Plan de Veyne Chef Lieu, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-batise-bionaz
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=182814434469062256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-batise-bionaz.it.html

### 3. Locanda Lac Place Moulin
- **id:** `66889d7a-6dce-4385-b956-8015e0d40fbc`
- **source:** onboarding
- **slug:** `locanda-lac-place-moulin-bionaz`
- **città:** Bionaz
- **indirizzo:** localita place moulin, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-lac-place-moulin-bionaz
- **sito:** http://www.locanda-lacplacemoulin.it/
- **Google Maps:** https://maps.google.com/?cid=4254286987012053257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-lac-place-moulin-bionaz.it.html

### 4. Maison Constance B&B
- **id:** `7218dd52-118f-406f-b3ab-986c59d7cf41`
- **source:** onboarding
- **slug:** `maison-constance-b-b-bionaz`
- **città:** Bionaz
- **indirizzo:** Dzovennoz, 12, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-constance-b-b-bionaz
- **sito:** https://www.maisonconstance.eu/
- **Google Maps:** https://maps.google.com/?cid=10747818948135754729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-constance-b-b-bionaz.it.html

### 5. Restaurant e B&B Alpe Rebelle Mountain Lodge
- **id:** `7df34f4b-dd2b-4619-a77f-1e9784403698`
- **source:** onboarding
- **slug:** `restaurant-e-b-b-alpe-rebelle-mountain-lodge-bionaz`
- **città:** Bionaz
- **indirizzo:** Fraz. Loc. Chez-Chenoux, 1, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/restaurant-e-b-b-alpe-rebelle-mountain-lodge-bionaz
- **sito:** http://www.alperebelle.com/
- **Google Maps:** https://maps.google.com/?cid=10560192793163090893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/restaurant-e-b-b-alpe-rebelle-mountain-lodge-bionaz.it.html

### 6. Affittacamere Oscata
- **id:** `199fb6fd-51f9-4fcf-8061-be598ae64bf0`
- **source:** onboarding
- **slug:** `affittacamere-oscata-ascoli-satriano`
- **città:** Bisaccia
- **indirizzo:** Via Contrada Oscata, 15 (AV), 83044 Bisaccia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-oscata-ascoli-satriano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17780074758440423936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-oscata-ascoli-satriano.it.html

### 7. Agriturismo "Angelo Cela"
- **id:** `d2ed7997-b9e7-4887-a510-9c5bd88dff50`
- **source:** onboarding
- **slug:** `agriturismo-angelo-cela-bisaccia`
- **città:** Bisaccia
- **indirizzo:** c/d Taccarelli, 83044 Bisaccia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-angelo-cela-bisaccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2793456588608741063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-angelo-cela-bisaccia.it.html

### 8. Agriturismo Radici Contadine
- **id:** `7cf7112c-cc21-48d7-ac90-2a4df3244713`
- **source:** onboarding
- **slug:** `agriturismo-radici-contadine-anzano-di-puglia`
- **città:** Bisaccia
- **indirizzo:** 28RR+RV, 83044 Bisaccia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-radici-contadine-anzano-di-puglia
- **sito:** https://www.radicicontadine.it/
- **Google Maps:** https://maps.google.com/?cid=15623907173997108079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-radici-contadine-anzano-di-puglia.it.html

### 9. Domus Romulea Albergo Locanda
- **id:** `4618f13d-c9ac-45f1-950a-7e3eefc44e01`
- **source:** onboarding
- **slug:** `domus-romulea-albergo-locanda-bisaccia`
- **città:** Bisaccia
- **indirizzo:** Via XXIII Luglio, 303, 83044 Bisaccia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-romulea-albergo-locanda-bisaccia
- **sito:** https://www.domusromulea.it/
- **Google Maps:** https://maps.google.com/?cid=5072384009702959346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-romulea-albergo-locanda-bisaccia.it.html

### 10. Truni Farm Country House
- **id:** `bd9041ef-64b2-47c2-89e4-7b3ceb71d90d`
- **source:** onboarding
- **slug:** `truni-farm-country-house-bisaccia`
- **città:** Bisaccia
- **indirizzo:** c.da Truni, 83044 Bisaccia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/truni-farm-country-house-bisaccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=685628855486129628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/truni-farm-country-house-bisaccia.it.html

### 11. Agriturismo Montalbano
- **id:** `fda1dda7-e170-49b6-aafd-ea34ce0d2ed6`
- **source:** onboarding
- **slug:** `agriturismo-montalbano-bisacquino`
- **città:** Bisacquino
- **indirizzo:** 92019 Località Scunchipani I AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-montalbano-bisacquino
- **sito:** http://www.aziendamontalbano.com/
- **Google Maps:** https://maps.google.com/?cid=15352436354463309918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-montalbano-bisacquino.it.html

### 12. Antico Frantoio Sas / Cantina Murgia Lamanno
- **id:** `4c278664-b8a9-4d7e-b608-7e051c1686d6`
- **source:** onboarding
- **slug:** `antico-frantoio-sas-cantina-murgia-lamanno-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Contrada Purcaria Mendolazza, Sambuca Di Sicilia, AG 92017, SP44, 92017 Sambuca di Sicilia AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-frantoio-sas-cantina-murgia-lamanno-bisacquino
- **sito:** https://www.anticofrantoiosas.com/
- **Google Maps:** https://maps.google.com/?cid=15617011898219693637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-frantoio-sas-cantina-murgia-lamanno-bisacquino.it.html

### 13. B&B Benjamas
- **id:** `c3e49044-63ec-4cd5-a478-936c826e8335`
- **source:** onboarding
- **slug:** `b-b-benjamas-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Largo Madonna Dell'aiuto 1bisacquino, 90032 Bisacquino PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benjamas-bisacquino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5062713698097125068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benjamas-bisacquino.it.html

### 14. Casa Vacanze Prezioso
- **id:** `6892a9da-f7a9-4e7a-8a88-6290c8db26b4`
- **source:** onboarding
- **slug:** `casa-vacanze-prezioso-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Cortile Vetrano, 7, 90032 Bisacquino PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-prezioso-bisacquino
- **sito:** https://joshuarecommends.com/casa-vacanze-prezioso-italy
- **Google Maps:** https://maps.google.com/?cid=499679484202171309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-prezioso-bisacquino.it.html

### 15. Fattoria Fratelli Marsolo
- **id:** `8141e26b-3d12-489f-b3b2-18d49a00db75`
- **source:** onboarding
- **slug:** `fattoria-fratelli-marsolo-bisacquino`
- **città:** Bisacquino
- **indirizzo:** M7Q7+X2, 90032 Bisacquino PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-fratelli-marsolo-bisacquino
- **sito:** https://resvit.cyou/fattoria-fratelli-marsolo-geb13s
- **Google Maps:** https://maps.google.com/?cid=8192108331491244940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-fratelli-marsolo-bisacquino.it.html

### 16. L'Antico Casale
- **id:** `1e4b7b05-6ddb-4403-a9e7-5e5ddea99d21`
- **source:** onboarding
- **slug:** `l-antico-casale-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Contrada Sacramento, 90032 Bisacquino PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-casale-bisacquino
- **sito:** https://amandastraveltips.com/l-39-antico-casale-bisacquino-italy
- **Google Maps:** https://maps.google.com/?cid=9998569076968235275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-casale-bisacquino.it.html

### 17. mamarita
- **id:** `4521e124-0a25-4bf6-bf81-33457b4d34e4`
- **source:** onboarding
- **slug:** `mamarita-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Via Indipendenza, 5, 92017 Sambuca di Sicilia AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mamarita-bisacquino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=340031889171848468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mamarita-bisacquino.it.html

### 18. Rosa's House Bed & Breakfast
- **id:** `917c5dd6-2ab7-4cff-8222-48410325e7e9`
- **source:** onboarding
- **slug:** `rosa-s-house-bed-breakfast-bisacquino`
- **città:** Bisacquino
- **indirizzo:** Via Genova, 22, 92018 Santa Margherita di Belice AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-s-house-bed-breakfast-bisacquino
- **sito:** https://rosas-house.it/
- **Google Maps:** https://maps.google.com/?cid=10534590120758764236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-s-house-bed-breakfast-bisacquino.it.html

### 19. APARTHOTEL LE MARINE
- **id:** `cec08445-d85a-4a0a-bab4-c3e711d551f6`
- **source:** onboarding
- **slug:** `aparthotel-le-marine-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Maggiore la Notte, 15, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-le-marine-bisceglie
- **sito:** https://aparthotellemarine.it/
- **Google Maps:** https://maps.google.com/?cid=13801328655509565653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-le-marine-bisceglie.it.html

### 20. B&B Agorà Bisceglie
- **id:** `91020042-df96-440a-b695-23c778313aa7`
- **source:** onboarding
- **slug:** `b-b-agora-bisceglie-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Vico Conforti, 7, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agora-bisceglie-bisceglie
- **sito:** https://stayedhotel.com/agora-bisceglie-italy
- **Google Maps:** https://maps.google.com/?cid=12033774557457927165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agora-bisceglie-bisceglie.it.html

### 21. B&B Numero Uno
- **id:** `47d4d7cb-583b-486c-a41c-0cd4068fd61a`
- **source:** onboarding
- **slug:** `b-b-numero-uno-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via della Libertà, 92, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-numero-uno-bisceglie
- **sito:** https://bandbnumerouno.top/
- **Google Maps:** https://maps.google.com/?cid=9701479234153944023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-numero-uno-bisceglie.it.html

### 22. Bed & Breakfast Bisceglie
- **id:** `41354520-098e-48c5-b935-c17419bf76aa`
- **source:** onboarding
- **slug:** `bed-breakfast-bisceglie-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Plebiscito, 43, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-bisceglie-bisceglie
- **sito:** https://biscegliebeb.it/
- **Google Maps:** https://maps.google.com/?cid=12517356502382874293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-bisceglie-bisceglie.it.html

### 23. Bed & Breakfast Villa Garden
- **id:** `5ddf4bcd-8a6a-4421-aba5-bc2381b972cb`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-garden-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Giovanni Bovio, 308, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-garden-bisceglie
- **sito:** http://www.villagarden.it/
- **Google Maps:** https://maps.google.com/?cid=6402055591576351719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-garden-bisceglie.it.html

### 24. DONNA LUCREZIA B&B Boutique Hotel Style - Business & Relax
- **id:** `587857f3-25a6-40f3-b0ef-7f2d66ed3d96`
- **source:** onboarding
- **slug:** `donna-lucrezia-b-b-boutique-hotel-style-business-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Giovanni Bovio, 171, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-lucrezia-b-b-boutique-hotel-style-business-bisceglie
- **sito:** http://www.bebdonnalucrezia.it/
- **Google Maps:** https://maps.google.com/?cid=820727988442257507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-lucrezia-b-b-boutique-hotel-style-business-bisceglie.it.html

### 25. Hotel Salsello
- **id:** `f885d691-cc25-4112-bcd0-1e7eecd7cb18`
- **source:** onboarding
- **slug:** `hotel-salsello-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via Vito Siciliani, 42, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salsello-bisceglie
- **sito:** http://www.hotelsalsello.it/
- **Google Maps:** https://maps.google.com/?cid=17247591185217609983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salsello-bisceglie.it.html

### 26. Hotel Villa & Resort
- **id:** `a8e77dd3-39e8-48b7-a5e9-1d93e3a66df5`
- **source:** onboarding
- **slug:** `hotel-villa-resort-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Viale la Testa, 2, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-resort-bisceglie
- **sito:** http://www.hotelvilla.it/
- **Google Maps:** https://maps.google.com/?cid=5397948544884854591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-resort-bisceglie.it.html

### 27. Houseboat Floatart Experience Bisceglie
- **id:** `7453789f-79a0-4375-a0fc-56e22c6e2798`
- **source:** onboarding
- **slug:** `houseboat-floatart-experience-bisceglie-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Largo Porta Mare, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/houseboat-floatart-experience-bisceglie-bisceglie
- **sito:** https://amandastraveltips.com/houseboat-floatart-experience-bisceglie-italy
- **Google Maps:** https://maps.google.com/?cid=3325632100998165212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/houseboat-floatart-experience-bisceglie-bisceglie.it.html

### 28. Nicotel Bisceglie
- **id:** `22033bb1-80cf-4c27-afeb-85282fb75f79`
- **source:** onboarding
- **slug:** `nicotel-bisceglie-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Via della Libertà, 62, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nicotel-bisceglie-bisceglie
- **sito:** http://www.nicotelhotels.com/
- **Google Maps:** https://maps.google.com/?cid=2134942142113888417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nicotel-bisceglie-bisceglie.it.html

### 29. Olympo B&B
- **id:** `f766546c-e503-4369-9116-22ecf77f99fd`
- **source:** onboarding
- **slug:** `olympo-b-b-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Vico III Lancellotti, 16, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olympo-b-b-bisceglie
- **sito:** http://www.albergolimpo.it/
- **Google Maps:** https://maps.google.com/?cid=2646826510672148675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olympo-b-b-bisceglie.it.html

### 30. Palazzo Lamantea
- **id:** `3d24989c-8946-452d-b13d-a44584b8512b`
- **source:** onboarding
- **slug:** `palazzo-lamantea-bisceglie`
- **città:** Bisceglie
- **indirizzo:** Vico II Schiavone, 1/Piano 2°, 76011 Bisceglie BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-lamantea-bisceglie
- **sito:** https://palazzolamantea.it/
- **Google Maps:** https://maps.google.com/?cid=11350237353018061636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-lamantea-bisceglie.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
