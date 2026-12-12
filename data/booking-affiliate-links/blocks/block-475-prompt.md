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

## Batch 475 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Delta
- **id:** `deff7611-84aa-4954-b12c-551124fd3de8`
- **source:** onboarding
- **slug:** `hotel-delta-montevarchi`
- **città:** Montevarchi
- **indirizzo:** Via G. Puccini, 30, 52025 Montevarchi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delta-montevarchi
- **sito:** https://www.hoteldelta.it/
- **Google Maps:** https://maps.google.com/?cid=12468367994282867209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delta-montevarchi.it.html

### 2. 039 Maggioni B&B
- **id:** `31ca8d35-9b3a-43c3-b106-c2513bbd5b69`
- **source:** onboarding
- **slug:** `039-maggioni-b-b-aicurzio`
- **città:** Montevecchia
- **indirizzo:** Via Belvedere, 28, 23874 Montevecchia LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/039-maggioni-b-b-aicurzio
- **sito:** https://www.maggioni039.it/
- **Google Maps:** https://maps.google.com/?cid=1533063792522072607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/039-maggioni-b-b-aicurzio.it.html

### 3. Il Colombee
- **id:** `de9e680c-6c09-4af2-8570-e55fef06bdd5`
- **source:** onboarding
- **slug:** `il-colombee-arcore`
- **città:** Montevecchia
- **indirizzo:** Via Colombe´, 14, 23874 Montevecchia LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colombee-arcore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13049863883517471533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colombee-arcore.it.html

### 4. Maggioni 039 Ristorante B&B
- **id:** `c3687ec1-023c-4e93-b130-a642cc8243e4`
- **source:** onboarding
- **slug:** `maggioni-039-ristorante-b-b-montevecchia`
- **città:** Montevecchia
- **indirizzo:** Via Belvedere, 28, 23874 Montevecchia LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maggioni-039-ristorante-b-b-montevecchia
- **sito:** https://www.maggioni039.it/
- **Google Maps:** https://maps.google.com/?cid=1399817819127358148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maggioni-039-ristorante-b-b-montevecchia.it.html

### 5. B&B Il rifugio del viandante
- **id:** `e5ec5ea5-8a62-4e8e-8c75-a787c9091906`
- **source:** onboarding
- **slug:** `b-b-il-rifugio-del-viandante-monteverde`
- **città:** Monteverde
- **indirizzo:** Via Matteotti 6, Via Dante Alighieri, 60, 83049 Monteverde AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rifugio-del-viandante-monteverde
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3223267826648613783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rifugio-del-viandante-monteverde.it.html

### 6. B&B Il tramonte
- **id:** `616d99ef-3e90-4ceb-9861-98bf3bcd4216`
- **source:** onboarding
- **slug:** `b-b-il-tramonte-baranello`
- **città:** Monteverde
- **indirizzo:** Contrada Monteverde, 60, 86019 Monteverde CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tramonte-baranello
- **sito:** https://www.iltramonte.it/
- **Google Maps:** https://maps.google.com/?cid=1513829489141802384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tramonte-baranello.it.html

### 7. B&B Relais Villa Patrizia
- **id:** `15c21ce8-b508-4a28-a3cf-acaa7dc67d47`
- **source:** onboarding
- **slug:** `b-b-relais-villa-patrizia-monteverde`
- **città:** Monteverde
- **indirizzo:** Corso Europa, 13, 83049 Monteverde AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-villa-patrizia-monteverde
- **sito:** http://www.bbamonteverde.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=16804367655773682357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-villa-patrizia-monteverde.it.html

### 8. Agriturismo I Graniti
- **id:** `b683084f-df27-4f90-a673-50645901ba5b`
- **source:** onboarding
- **slug:** `agriturismo-i-graniti-monti`
- **città:** Monti
- **indirizzo:** Via nuoro2, 07020 Monti OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-graniti-monti
- **sito:** http://www.igraniti.com/
- **Google Maps:** https://maps.google.com/?cid=8111237157011999407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-graniti-monti.it.html

### 9. B&B Cadrecca Tra Terra Luna e Mare
- **id:** `120bbc10-ca84-45e1-a01f-cd3e993f679a`
- **source:** onboarding
- **slug:** `b-b-cadrecca-tra-terra-luna-e-mare-aulla`
- **città:** Monti
- **indirizzo:** Via Cadrecca, 13, 54016 Monti MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cadrecca-tra-terra-luna-e-mare-aulla
- **sito:** https://bedandbreakfastcadrecca.it/
- **Google Maps:** https://maps.google.com/?cid=12145335982207488704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cadrecca-tra-terra-luna-e-mare-aulla.it.html

### 10. B&B Sa Soliana
- **id:** `87450170-79bd-42f7-b604-36b75767e1eb`
- **source:** onboarding
- **slug:** `b-b-sa-soliana-monti`
- **città:** Monti
- **indirizzo:** Via Su Piattone, 29, 07020 Monti OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-soliana-monti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4948889785680222279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-soliana-monti.it.html

### 11. B&B SAN PAOLO
- **id:** `4cca44bb-7b4e-42eb-918d-c6bb393c73de`
- **source:** onboarding
- **slug:** `b-b-san-paolo-monti`
- **città:** Monti
- **indirizzo:** Via Giuncos Marinos, 07020 Monti OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-paolo-monti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14979938460354153594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-paolo-monti.it.html

### 12. Cantina Perandria
- **id:** `62025fe2-740f-49dd-bb02-3d4f363509ba`
- **source:** onboarding
- **slug:** `cantina-perandria-monti`
- **città:** Monti
- **indirizzo:** Strada Statale 389 di Buddusò e del Correboi, 07020 Monti OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cantina-perandria-monti
- **sito:** https://recommendedbythomas.eu/cantina-perandria-italy
- **Google Maps:** https://maps.google.com/?cid=2513637009170196456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cantina-perandria-monti.it.html

### 13. B&B la Piazzetta
- **id:** `60d18dc4-87bf-4da7-89e5-5df6e40ac2bc`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-monticelli-brusati`
- **città:** Monticelli Brusati
- **indirizzo:** Via Foina, 45, 25040 Monticelli Brusati BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-monticelli-brusati
- **sito:** https://www.pizzeria-lapiazzetta.it/
- **Google Maps:** https://maps.google.com/?cid=41230512398079210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-monticelli-brusati.it.html

### 14. Hotel Rizzi
- **id:** `a1bf0bf0-de61-4073-8629-dfb2925b5230`
- **source:** onboarding
- **slug:** `hotel-rizzi-monticello-conte-otto`
- **città:** Monticello Conte Otto
- **indirizzo:** Via Revoloni, 2, 36010 Monticello Conte Otto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rizzi-monticello-conte-otto
- **sito:** http://www.hotelrizzi.it/
- **Google Maps:** https://maps.google.com/?cid=593742688969195980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rizzi-monticello-conte-otto.it.html

### 15. IL SELESE
- **id:** `80dbe344-4e5e-44e3-82c8-5104d0c15a32`
- **source:** onboarding
- **slug:** `il-selese-monticello-conte-otto`
- **città:** Monticello Conte Otto
- **indirizzo:** Via Parmesana, 1/b, 36010 Monticello Conte Otto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-selese-monticello-conte-otto
- **sito:** https://selese.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=9730395818568551536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-selese-monticello-conte-otto.it.html

### 16. La noisette B&B
- **id:** `d6d3ff0c-417b-469e-bc8e-93346aa1cfde`
- **source:** onboarding
- **slug:** `la-noisette-b-b-monticello-d-alba`
- **città:** Monticello d'Alba
- **indirizzo:** Via Stazione, 34, 12066 Monticello d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-noisette-b-b-monticello-d-alba
- **sito:** http://lanoisette.it/
- **Google Maps:** https://maps.google.com/?cid=10418771514109258360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-noisette-b-b-monticello-d-alba.it.html

### 17. Agriturismo le Fontanelle da Valente
- **id:** `b798b310-b219-4148-b11c-dc6961db5e75`
- **source:** onboarding
- **slug:** `agriturismo-le-fontanelle-da-valente-asola`
- **città:** Montichiari
- **indirizzo:** Via Rampina di S. Giorgio, 20, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-fontanelle-da-valente-asola
- **sito:** https://www.agrilefontanelle.it/
- **Google Maps:** https://maps.google.com/?cid=15359744745525696044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-fontanelle-da-valente-asola.it.html

### 18. B&B rosa mistica
- **id:** `e1c30251-6668-4164-8b7b-0746b92b0588`
- **source:** onboarding
- **slug:** `b-b-rosa-mistica-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Fornace, 34, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosa-mistica-montichiari
- **sito:** http://www.bbrosamistica.it/
- **Google Maps:** https://maps.google.com/?cid=7666797065766245195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosa-mistica-montichiari.it.html

### 19. B&B Santa Cristina
- **id:** `0b47a43a-122a-4129-b943-853de784100e`
- **source:** onboarding
- **slug:** `b-b-santa-cristina-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Bornate, 15, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-cristina-montichiari
- **sito:** https://www.bnbsantacristina.it/
- **Google Maps:** https://maps.google.com/?cid=5545971765979705545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-cristina-montichiari.it.html

### 20. Bed and Breakfast La Villetta
- **id:** `5f3fec43-06ae-4ff6-b767-511b3432d8cd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-villetta-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Felice Cavallotti, 228, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-villetta-montichiari
- **sito:** http://www.beblavilletta.net/
- **Google Maps:** https://maps.google.com/?cid=9900554265146434081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-villetta-montichiari.it.html

### 21. Casa nel Vicolo
- **id:** `cf4ce15e-2198-47a4-bb38-7d5c9edeedb7`
- **source:** onboarding
- **slug:** `casa-nel-vicolo-montichiari`
- **città:** Montichiari
- **indirizzo:** Vicolo Mercato, 6, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nel-vicolo-montichiari
- **sito:** https://www.casanelvicolo.it/
- **Google Maps:** https://maps.google.com/?cid=9774757301357998091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nel-vicolo-montichiari.it.html

### 22. Garda Hotel
- **id:** `12bac6ba-c4fb-4960-bcb9-a9bce3fe8f58`
- **source:** onboarding
- **slug:** `garda-hotel-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Brescia, 128, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garda-hotel-montichiari
- **sito:** https://www.infogardahotel.it/
- **Google Maps:** https://maps.google.com/?cid=272823274372719656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garda-hotel-montichiari.it.html

### 23. Hotel Palazzo Novello
- **id:** `5b826a58-b10f-4740-9886-487bfb7b278d`
- **source:** onboarding
- **slug:** `hotel-palazzo-novello-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Tito Speri, 19, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-novello-montichiari
- **sito:** https://www.palazzonovello.it/?utm_source=googleMyBusiness&utm_medium=organic&utm_campaign=googleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=10910427775495975666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-novello-montichiari.it.html

### 24. Hotel Ristorante Pizzeria Faro
- **id:** `4651eb29-ee72-4ee3-8fd6-a3ca7074eb2f`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-faro-montichiari`
- **città:** Montichiari
- **indirizzo:** Via Mantova, 60, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-faro-montichiari
- **sito:** http://www.hotelfaro.com/
- **Google Maps:** https://maps.google.com/?cid=12110841989007534650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-faro-montichiari.it.html

### 25. Monticlaris Foresteria Self Contained
- **id:** `137ecbcc-f442-4de4-a3d5-2bce6bf1c420`
- **source:** onboarding
- **slug:** `monticlaris-foresteria-self-contained-montichiari`
- **città:** Montichiari
- **indirizzo:** Viale Europa, 6, 25018 Montichiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monticlaris-foresteria-self-contained-montichiari
- **sito:** http://www.monticlaris.it/
- **Google Maps:** https://maps.google.com/?cid=2480916383791910702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monticlaris-foresteria-self-contained-montichiari.it.html

### 26. Agriturismo La Ripa
- **id:** `f33bc3ac-c4cc-4aed-a25e-1dd8adc79fae`
- **source:** onboarding
- **slug:** `agriturismo-la-ripa-ascrea`
- **città:** Montorio Romano
- **indirizzo:** Località Santa Maria, 00010 Montorio Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ripa-ascrea
- **sito:** http://www.laripa.com/
- **Google Maps:** https://maps.google.com/?cid=7667395978891156433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ripa-ascrea.it.html

### 27. B&B Sun Garden
- **id:** `01bf4eea-3889-4487-9886-effafd8e3cd1`
- **source:** onboarding
- **slug:** `b-b-sun-garden-bracigliano`
- **città:** Montoro
- **indirizzo:** Via Biagio De Giovanni, 9, 83026 Montoro AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sun-garden-bracigliano
- **sito:** https://recommendedbyali.eu/b-amp-b-sun-garden-italy
- **Google Maps:** https://maps.google.com/?cid=14071660372913198966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sun-garden-bracigliano.it.html

### 28. Affitta Camere Arosio
- **id:** `8ee9cf3c-2268-4cbf-bf46-a73022211efc`
- **source:** onboarding
- **slug:** `affitta-camere-arosio-arosio`
- **città:** Monza
- **indirizzo:** Via Enrico Arosio, 1, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-arosio-arosio
- **sito:** http://www.affittacamerearosio.com/
- **Google Maps:** https://maps.google.com/?cid=1840252450575485876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-arosio-arosio.it.html

### 29. Al Giardino Segreto
- **id:** `9c4a2f06-6c20-43f1-bf14-9561115e5081`
- **source:** onboarding
- **slug:** `al-giardino-segreto-monza`
- **città:** Monza
- **indirizzo:** Via Luciano Manara, 21, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-giardino-segreto-monza
- **sito:** https://www.giardinosegretobb.it/
- **Google Maps:** https://maps.google.com/?cid=7418598845326138415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-giardino-segreto-monza.it.html

### 30. Antica Locanda Il Girasole
- **id:** `08d1c712-bb72-4646-8543-c814e05fa0f1`
- **source:** onboarding
- **slug:** `antica-locanda-il-girasole-monza`
- **città:** Monza
- **indirizzo:** Via Gaetano Casati, 1, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-il-girasole-monza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10870805948375725511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-il-girasole-monza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
