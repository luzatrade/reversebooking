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

## Batch 203 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Mannu
- **id:** `5a7207fb-8e6e-4d48-8934-108d401bc8bd`
- **source:** onboarding
- **slug:** `hotel-ristorante-mannu-bosa`
- **città:** Bosa
- **indirizzo:** Viale Alghero, 28, 08013 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-mannu-bosa
- **sito:** https://www.mannuhotel.it/
- **Google Maps:** https://maps.google.com/?cid=12885839338589833819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-mannu-bosa.it.html

### 2. La Terrazza del Sole Guest House
- **id:** `6bfd68f4-b040-4133-b456-b80a4c14962f`
- **source:** onboarding
- **slug:** `la-terrazza-del-sole-guest-house-bosa`
- **città:** Bosa
- **indirizzo:** Viale della Repubblica, 2, 09080 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-del-sole-guest-house-bosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=269113132492910454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-del-sole-guest-house-bosa.it.html

### 3. Madalen Guest House
- **id:** `e09867e2-79b3-4c0b-b5a0-c400fb196a6d`
- **source:** onboarding
- **slug:** `madalen-guest-house-bosa`
- **città:** Bosa
- **indirizzo:** Corso Vittorio Emanuele II, Piazza Costituzione, 69, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/madalen-guest-house-bosa
- **sito:** https://www.madalenbosa.com/
- **Google Maps:** https://maps.google.com/?cid=7803243070780825044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/madalen-guest-house-bosa.it.html

### 4. Osa rooms
- **id:** `27994905-9790-42da-b4e2-aac7e311014b`
- **source:** onboarding
- **slug:** `osa-rooms-bosa`
- **città:** Bosa
- **indirizzo:** Via Chiassuolo, 15, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osa-rooms-bosa
- **sito:** https://bb-osa.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10924467524590514686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osa-rooms-bosa.it.html

### 5. Park Garden Guest House
- **id:** `4a00d3a4-fe8a-41a9-a7be-23a1d7eb5446`
- **source:** onboarding
- **slug:** `park-garden-guest-house-bosa`
- **città:** Bosa
- **indirizzo:** Via degli Artigiani, 3, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-garden-guest-house-bosa
- **sito:** http://www.parkgardenbosa.com/
- **Google Maps:** https://maps.google.com/?cid=9259037852916938096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-garden-guest-house-bosa.it.html

### 6. Pessighette Dimora di Campagna Bosa
- **id:** `2b45af7f-b725-4aff-ba0b-12e0a8bc6247`
- **source:** onboarding
- **slug:** `pessighette-dimora-di-campagna-bosa-bosa`
- **città:** Bosa
- **indirizzo:** Loc. Pessighette, Strada Provinciale 35, KM 5, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pessighette-dimora-di-campagna-bosa-bosa
- **sito:** http://www.pessighette.it/
- **Google Maps:** https://maps.google.com/?cid=4756040827776335819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pessighette-dimora-di-campagna-bosa-bosa.it.html

### 7. Regnos Altos Boutique Rooms
- **id:** `875239a7-a19f-47bb-8387-82212d0dbf36`
- **source:** onboarding
- **slug:** `regnos-altos-boutique-rooms-bosa`
- **città:** Bosa
- **indirizzo:** Via del Carmine, 99, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regnos-altos-boutique-rooms-bosa
- **sito:** http://www.regnosaltos.it/
- **Google Maps:** https://maps.google.com/?cid=12042320915668016887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regnos-altos-boutique-rooms-bosa.it.html

### 8. Sporting Hotel Stella Maris
- **id:** `ee9858bf-5179-4bbc-8f6d-e93da87b442d`
- **source:** onboarding
- **slug:** `sporting-hotel-stella-maris-bosa`
- **città:** Bosa
- **indirizzo:** Via C. Colombo, 9, 09089 Bosa Marina OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporting-hotel-stella-maris-bosa
- **sito:** https://www.hotelstellamarisbosa.it/
- **Google Maps:** https://maps.google.com/?cid=4184484572917904225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporting-hotel-stella-maris-bosa.it.html

### 9. Albergo Ristorante Leso 1815
- **id:** `d7a4bea3-78a5-4611-8ba6-11ffe2873d34`
- **source:** onboarding
- **slug:** `albergo-ristorante-leso-1815-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Piazza XIII Comuni, 32, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-leso-1815-bosco-chiesanuova
- **sito:** http://www.albergoleso.it/
- **Google Maps:** https://maps.google.com/?cid=18398748611588951847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-leso-1815-bosco-chiesanuova.it.html

### 10. Araldo Eco-Lodge
- **id:** `37abb045-c0ed-4659-91fb-5960b000b4f4`
- **source:** onboarding
- **slug:** `araldo-eco-lodge-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via Carcereri, 22, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/araldo-eco-lodge-bosco-chiesanuova
- **sito:** https://booking.hotelincloud.com/show/561847
- **Google Maps:** https://maps.google.com/?cid=12186329764504105390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/araldo-eco-lodge-bosco-chiesanuova.it.html

### 11. B & B Il Pettirosso
- **id:** `9bc746f5-2fe6-459b-9777-161bbf96adc8`
- **source:** onboarding
- **slug:** `b-b-il-pettirosso-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via Moron, 38, 37024 Negrar di Valpolicella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pettirosso-bosco-chiesanuova
- **sito:** http://www.ilpettirossovr.it/
- **Google Maps:** https://maps.google.com/?cid=2614125271096003341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pettirosso-bosco-chiesanuova.it.html

### 12. b&b casamia
- **id:** `98461c19-b8b2-42cb-b002-79a2c3f337c7`
- **source:** onboarding
- **slug:** `b-b-casamia-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via S. Urbano, 1G, 37024 Molina VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casamia-bosco-chiesanuova
- **sito:** http://www.bbcasamia-molina.it/
- **Google Maps:** https://maps.google.com/?cid=565660356935396332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casamia-bosco-chiesanuova.it.html

### 13. B&B dalla ELI
- **id:** `66f9a9e2-c126-43d7-96e2-e3d957a0a4d4`
- **source:** onboarding
- **slug:** `b-b-dalla-eli-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via Farinata degli Uberti, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dalla-eli-bosco-chiesanuova
- **sito:** http://www.bedandbreakfastdallaeli.it/
- **Google Maps:** https://maps.google.com/?cid=8584899655719404212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dalla-eli-bosco-chiesanuova.it.html

### 14. BBmolina
- **id:** `7d9bff74-72ec-49c9-abe0-01f657a09d0e`
- **source:** onboarding
- **slug:** `bbmolina-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via B. Bacilieri, 99, 37022 Molina VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bbmolina-bosco-chiesanuova
- **sito:** https://www.bbmolina.it/
- **Google Maps:** https://maps.google.com/?cid=13849706301094121694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bbmolina-bosco-chiesanuova.it.html

### 15. Corte Tre Vigne
- **id:** `c5567ff0-7966-4851-98b2-2a8b77a30da9`
- **source:** onboarding
- **slug:** `corte-tre-vigne-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via S. Stefano, 10, 37020 Marano di Valpolicella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-tre-vigne-bosco-chiesanuova
- **sito:** https://cortetrevigne.it/
- **Google Maps:** https://maps.google.com/?cid=9043364580692886606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-tre-vigne-bosco-chiesanuova.it.html

### 16. Hotel Lessinia
- **id:** `460672af-ba1b-440b-ae94-e0764687b75e`
- **source:** onboarding
- **slug:** `hotel-lessinia-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Piazza Alpini, 3, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lessinia-bosco-chiesanuova
- **sito:** https://www.hotellessinia.it/
- **Google Maps:** https://maps.google.com/?cid=9847039843341785151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lessinia-bosco-chiesanuova.it.html

### 17. Hotel Ristorante Casa Leon d’Oro
- **id:** `41fd55dc-9c46-4589-bc45-96f50d7d2c0f`
- **source:** onboarding
- **slug:** `hotel-ristorante-casa-leon-d-oro-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Piazza Guglielmo Marconi, 45, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-casa-leon-d-oro-bosco-chiesanuova
- **sito:** http://www.casaleondoro.com/
- **Google Maps:** https://maps.google.com/?cid=11017941922324483969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-casa-leon-d-oro-bosco-chiesanuova.it.html

### 18. Hotel Ristorante Frizzolan
- **id:** `b62df049-eaa7-49cc-a826-dd764482f34f`
- **source:** onboarding
- **slug:** `hotel-ristorante-frizzolan-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Piazza Borgo, 5, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-frizzolan-bosco-chiesanuova
- **sito:** http://www.hotelfrizzolan.it/
- **Google Maps:** https://maps.google.com/?cid=1232759964057922047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-frizzolan-bosco-chiesanuova.it.html

### 19. Hotel Ristorante Piccola Mantova
- **id:** `f896f2fe-ba5c-492f-a954-e011ac383202`
- **source:** onboarding
- **slug:** `hotel-ristorante-piccola-mantova-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via Aleardo Aleardi, 12, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-piccola-mantova-bosco-chiesanuova
- **sito:** https://www.hotelpiccolamantova.it/
- **Google Maps:** https://maps.google.com/?cid=17052528961119228834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-piccola-mantova-bosco-chiesanuova.it.html

### 20. Le Camere Della Bice
- **id:** `9abfc794-c5e1-4cd5-afc8-76d820aa249a`
- **source:** onboarding
- **slug:** `le-camere-della-bice-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Contrada Bottega, 2, 37020 Negrar di Valpolicella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-della-bice-bosco-chiesanuova
- **sito:** http://www.dallabice.it/
- **Google Maps:** https://maps.google.com/?cid=10693835917712366784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-della-bice-bosco-chiesanuova.it.html

### 21. Locanda Alla Porchetta
- **id:** `e64b2fd9-a00a-4b47-bb49-0984b962a354`
- **source:** onboarding
- **slug:** `locanda-alla-porchetta-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via S. Peretto, 18, 37024 Negrar di Valpolicella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-alla-porchetta-bosco-chiesanuova
- **sito:** https://www.trattoriaallaporchetta.it/le-camere/
- **Google Maps:** https://maps.google.com/?cid=5083718566092527028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-alla-porchetta-bosco-chiesanuova.it.html

### 22. Ongar Relax
- **id:** `129f2e8c-0752-447e-a0b4-4e1a680d3782`
- **source:** onboarding
- **slug:** `ongar-relax-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Contrada Ongar, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ongar-relax-bosco-chiesanuova
- **sito:** http://www.ongarrelax.it/
- **Google Maps:** https://maps.google.com/?cid=17163282477317419039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ongar-relax-bosco-chiesanuova.it.html

### 23. Rosmary42
- **id:** `3a7a797d-a198-4763-b160-b0f5e807590d`
- **source:** onboarding
- **slug:** `rosmary42-bosco-chiesanuova`
- **città:** Bosco Chiesanuova
- **indirizzo:** Via Saina, 42, 37021 Bosco Chiesanuova VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosmary42-bosco-chiesanuova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12041189628333991686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosmary42-bosco-chiesanuova.it.html

### 24. Fattoria del Soul
- **id:** `372a53c3-a914-4ff6-9135-28a2ac04c8ed`
- **source:** onboarding
- **slug:** `fattoria-del-soul-bosco-marengo`
- **città:** Bosco Marengo
- **indirizzo:** Via Ovada, 111, 15072 Portanuova AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-del-soul-bosco-marengo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16169734917875670612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-del-soul-bosco-marengo.it.html

### 25. La Cascina Grossa
- **id:** `c2a41f1d-936c-41ee-afcc-0556dcb2abb7`
- **source:** onboarding
- **slug:** `la-cascina-grossa-bosco-marengo`
- **città:** Bosco Marengo
- **indirizzo:** Via Antonio Gramsci, 2 in, 15122 Cascinagrossa AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-grossa-bosco-marengo
- **sito:** http://www.lacascinagrossa.it/
- **Google Maps:** https://maps.google.com/?cid=7452214840260491536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-grossa-bosco-marengo.it.html

### 26. Lacetoliera b&b casa storica
- **id:** `33765a85-278d-47cb-949a-889e4c7232a8`
- **source:** onboarding
- **slug:** `lacetoliera-b-b-casa-storica-bosco-marengo`
- **città:** Bosco Marengo
- **indirizzo:** Via V. Ricci, 15062 Bosco Marengo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lacetoliera-b-b-casa-storica-bosco-marengo
- **sito:** https://lacetoliera.it/
- **Google Maps:** https://maps.google.com/?cid=10219746889832480558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lacetoliera-b-b-casa-storica-bosco-marengo.it.html

### 27. BLACKWOODHOME
- **id:** `02eed7d6-5799-4812-a763-fd815695ed43`
- **source:** onboarding
- **slug:** `blackwoodhome-bosconero`
- **città:** Bosconero
- **indirizzo:** Via Dante Alighieri, 29, 10080 Bosconero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blackwoodhome-bosconero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16064887284360962633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blackwoodhome-bosconero.it.html

### 28. B&B Casamì
- **id:** `10ee54e6-ff4e-4acf-bf2c-6b0c42eac7c3`
- **source:** onboarding
- **slug:** `b-b-casami-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Armando Diaz, 79, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casami-boscoreale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1809359691559667143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casami-boscoreale.it.html

### 29. Come a Casa Bed and Breakfast
- **id:** `0ffd7805-4499-4174-83fe-bfffe4bee83a`
- **source:** onboarding
- **slug:** `come-a-casa-bed-and-breakfast-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Panoramica, 36, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/come-a-casa-bed-and-breakfast-boscoreale
- **sito:** https://comeacasabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=17455454629207860039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/come-a-casa-bed-and-breakfast-boscoreale.it.html

### 30. hotel bar De Rosa
- **id:** `7dc2e045-a582-4373-9ae5-3cda4dc24406`
- **source:** onboarding
- **slug:** `hotel-bar-de-rosa-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Parrella, 2, 80040 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bar-de-rosa-boscoreale
- **sito:** https://www.facebook.com/HotelDeRosa/
- **Google Maps:** https://maps.google.com/?cid=15349846884276465900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bar-de-rosa-boscoreale.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
