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

## Batch 497 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast "Sa Rosa e su trapperi"
- **id:** `86870860-fb48-4155-b108-aafeffe99528`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sa-rosa-e-su-trapperi-oschiri`
- **città:** Oschiri
- **indirizzo:** Via Pola, 11, 07027 Oschiri OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sa-rosa-e-su-trapperi-oschiri
- **sito:** http://sarosaesutrapperi.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=15309044586763425680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sa-rosa-e-su-trapperi-oschiri.it.html

### 2. Ristorante S'Iscopalzu
- **id:** `37ac99d0-a1c0-4957-b234-a1b827e1a6bf`
- **source:** onboarding
- **slug:** `ristorante-s-iscopalzu-osidda`
- **città:** Osidda
- **indirizzo:** Loc. S'Icopalzu, 08020 Osidda NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-s-iscopalzu-osidda
- **sito:** https://www.facebook.com/siscopalzu
- **Google Maps:** https://maps.google.com/?cid=16402009029922232003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-s-iscopalzu-osidda.it.html

### 3. Affittacamere Bellafiora
- **id:** `9401d87c-a28e-4cea-a74f-cd59c7752311`
- **source:** onboarding
- **slug:** `affittacamere-bellafiora-bresimo`
- **città:** Osimo
- **indirizzo:** Via Bellafiora, 18, 60027 Osimo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bellafiora-bresimo
- **sito:** http://www.bellafiora.it/
- **Google Maps:** https://maps.google.com/?cid=16532435601277974382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bellafiora-bresimo.it.html

### 4. G Hotel Ancona
- **id:** `008dfcc2-14bd-465e-affc-796473458dff`
- **source:** onboarding
- **slug:** `g-hotel-ancona-osimo`
- **città:** Osimo
- **indirizzo:** V. della Sbrozzola, 26, 60027 Osimo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/g-hotel-ancona-osimo
- **sito:** http://www.ghotelancona.it/
- **Google Maps:** https://maps.google.com/?cid=17745007727016147945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/g-hotel-ancona-osimo.it.html

### 5. Hotel Cristoforo Colombo
- **id:** `19bec706-8543-4453-a4be-12543790c00d`
- **source:** onboarding
- **slug:** `hotel-cristoforo-colombo-osimo`
- **città:** Osimo
- **indirizzo:** Strada Statale Adriatica, km 310, 400, 60027 Osimo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristoforo-colombo-osimo
- **sito:** http://www.cristoforo-colombo.com/
- **Google Maps:** https://maps.google.com/?cid=4184674658852618844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristoforo-colombo-osimo.it.html

### 6. Hotel La Fonte
- **id:** `9303a55a-c4e4-4f38-a894-4aedcf4bff7f`
- **source:** onboarding
- **slug:** `hotel-la-fonte-osimo`
- **città:** Osimo
- **indirizzo:** Via Fonte Magna, 33, 60027 Osimo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fonte-osimo
- **sito:** http://www.hotellafonte.it/
- **Google Maps:** https://maps.google.com/?cid=17178398994816522805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fonte-osimo.it.html

### 7. Agriturismo S'Orgiola
- **id:** `7a0d1097-f058-4bfe-a668-17c1fc91120b`
- **source:** onboarding
- **slug:** `agriturismo-s-orgiola-osini`
- **città:** Osini
- **indirizzo:** Località, Via is Carcuris, 08040 Osini OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-orgiola-osini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1441682196258963865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-orgiola-osini.it.html

### 8. Hotel Dei Tacchi
- **id:** `23e608e2-544d-4370-b0a1-44ab24218e2d`
- **source:** onboarding
- **slug:** `hotel-dei-tacchi-osini`
- **città:** Osini
- **indirizzo:** Vico III' Dante, 7, 08040 Osini NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-tacchi-osini
- **sito:** https://hoteldeitacchi.it/
- **Google Maps:** https://maps.google.com/?cid=11951462122748012022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-tacchi-osini.it.html

### 9. Hotel del Brembo
- **id:** `1741e2ea-26c0-4fd1-8011-b878de503d63`
- **source:** onboarding
- **slug:** `hotel-del-brembo-osio-sotto`
- **città:** Osio Sotto
- **indirizzo:** Stada Provinciale 184 Snc, SP184, Snc, 24046 Osio Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-brembo-osio-sotto
- **sito:** http://www.hoteldelbrembo.com/
- **Google Maps:** https://maps.google.com/?cid=16539464310891651988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-brembo-osio-sotto.it.html

### 10. Hotel Eden
- **id:** `58667fbe-d44f-4e28-bb12-9dd1696f8397`
- **source:** onboarding
- **slug:** `hotel-eden-osio-sotto`
- **città:** Osio Sotto
- **indirizzo:** Via Milano, 16, 24046 Osio Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-osio-sotto
- **sito:** http://www.hoteledenosio.it/
- **Google Maps:** https://maps.google.com/?cid=795515149975554013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-osio-sotto.it.html

### 11. Hotel Ristorante Continental
- **id:** `9fb74335-1040-4620-a713-1f4b53e98ec0`
- **source:** onboarding
- **slug:** `hotel-ristorante-continental-osio-sotto`
- **città:** Osio Sotto
- **indirizzo:** Via Milano, 1, 24046 Osio Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-continental-osio-sotto
- **sito:** http://www.hotelristorantecontinental.com/
- **Google Maps:** https://maps.google.com/?cid=10840935083095158412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-continental-osio-sotto.it.html

### 12. La Braseria
- **id:** `93726b21-d43c-4ffa-8af5-2d094659c616`
- **source:** onboarding
- **slug:** `la-braseria-osio-sotto`
- **città:** Osio Sotto
- **indirizzo:** Via Risorgimento, 17, 24046 Osio Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-braseria-osio-sotto
- **sito:** https://www.la-braseria.com/
- **Google Maps:** https://maps.google.com/?cid=2497227492838334155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-braseria-osio-sotto.it.html

### 13. Ristorante Albergo Papa
- **id:** `30b0c747-6c8a-4d86-b99b-58fb9dc3d837`
- **source:** onboarding
- **slug:** `ristorante-albergo-papa-osio-sotto`
- **città:** Osio Sotto
- **indirizzo:** Corso Vittorio Veneto, 57, 24046 Osio Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-papa-osio-sotto
- **sito:** http://www.albergoristorantepapa.it/
- **Google Maps:** https://maps.google.com/?cid=3822128163505517757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-papa-osio-sotto.it.html

### 14. Hotel Pittis
- **id:** `553002bb-bb15-48d4-8f86-f6c000e31e10`
- **source:** onboarding
- **slug:** `hotel-pittis-osoppo`
- **città:** Osoppo
- **indirizzo:** Via Andervolti, 2, 33010 Osoppo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pittis-osoppo
- **sito:** http://booking.hotelpittis.com/
- **Google Maps:** https://maps.google.com/?cid=17982454451438398100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pittis-osoppo.it.html

### 15. Anthemis
- **id:** `b686573b-461e-440a-8613-26a4108c0e85`
- **source:** onboarding
- **slug:** `anthemis-arpaise`
- **città:** Ospedaletto d'Alpinolo
- **indirizzo:** Via Principe di Napoli, 12, 83014 Ospedaletto d'Alpinolo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anthemis-arpaise
- **sito:** https://alisastraveltips.com/bed-amp-breakfast-anthemis-ospedaletto-d-alpinolo-italy
- **Google Maps:** https://maps.google.com/?cid=15018229845236795678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anthemis-arpaise.it.html

### 16. Royal Hotel Montevergine
- **id:** `c1d5166d-16bb-48e7-9602-5f8a12ab4f3c`
- **source:** onboarding
- **slug:** `royal-hotel-montevergine-ospedaletto-d-alpinolo`
- **città:** Ospedaletto D'alpinolo
- **indirizzo:** Via Cerreto, 6, 83014 Ospedaletto D'alpinolo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-hotel-montevergine-ospedaletto-d-alpinolo
- **sito:** http://www.royalhotelmontevergine.it/
- **Google Maps:** https://maps.google.com/?cid=7070064254260424151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-hotel-montevergine-ospedaletto-d-alpinolo.it.html

### 17. Villa Altura Srl
- **id:** `53d87354-e67f-41ed-a94d-88ede8aed80f`
- **source:** onboarding
- **slug:** `villa-altura-srl-ospedaletto-euganeo`
- **città:** Ospedaletto Euganeo
- **indirizzo:** Via Altura, 4, 35045 Ospedaletto Euganeo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-altura-srl-ospedaletto-euganeo
- **sito:** http://www.villaaltura.it/
- **Google Maps:** https://maps.google.com/?cid=5500033644011475395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-altura-srl-ospedaletto-euganeo.it.html

### 18. Break Hotel
- **id:** `5be851e0-4efe-4417-819f-483b692c4596`
- **source:** onboarding
- **slug:** `break-hotel-ospedaletto-lodigiano`
- **città:** Ospedaletto Lodigiano
- **indirizzo:** Via Marconi, 5, 26864 Ospedaletto Lodigiano LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/break-hotel-ospedaletto-lodigiano
- **sito:** http://www.breakhotel.it/
- **Google Maps:** https://maps.google.com/?cid=15372892308320408220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/break-hotel-ospedaletto-lodigiano.it.html

### 19. Trattoria Del Cristo
- **id:** `804781d3-020f-490f-94e7-eef9a3ca7de0`
- **source:** onboarding
- **slug:** `trattoria-del-cristo-ospedaletto-lodigiano`
- **città:** Ospedaletto Lodigiano
- **indirizzo:** Via del Cristo, 40, 26864 Ospedaletto Lodigiano LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-del-cristo-ospedaletto-lodigiano
- **sito:** https://affittacamere-trattoria-del-cristo.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=4648271360025557097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-del-cristo-ospedaletto-lodigiano.it.html

### 20. B & B Al Centro - Ossi
- **id:** `abf16b17-d5af-44b6-9c32-5c19cf360d99`
- **source:** onboarding
- **slug:** `b-b-al-centro-ossi-ossi`
- **città:** Ossi
- **indirizzo:** Via Statuto, 6, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-centro-ossi-ossi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15691454973079873847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-centro-ossi-ossi.it.html

### 21. B & B La Grotta delle Fate
- **id:** `4db7d594-6303-412d-96cb-ab7d4dbde9d6`
- **source:** onboarding
- **slug:** `b-b-la-grotta-delle-fate-ossi`
- **città:** Ossi
- **indirizzo:** SP3, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grotta-delle-fate-ossi
- **sito:** https://lagrottadellefateossi.it/
- **Google Maps:** https://maps.google.com/?cid=8777347240439985981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grotta-delle-fate-ossi.it.html

### 22. B&B Via Garibaldi
- **id:** `edc2f961-67b7-4601-ace4-b898f7f648ea`
- **source:** onboarding
- **slug:** `b-b-via-garibaldi-ossi`
- **città:** Ossi
- **indirizzo:** Via Giuseppe Garibaldi, 27, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-garibaldi-ossi
- **sito:** http://www.tregonaja.it/
- **Google Maps:** https://maps.google.com/?cid=6073110914727055777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-garibaldi-ossi.it.html

### 23. Bed & Breakfast Sara Di Pinna Gavina
- **id:** `eb2952de-f831-4aec-a9d5-f2eb15cae1f4`
- **source:** onboarding
- **slug:** `bed-breakfast-sara-di-pinna-gavina-ossi`
- **città:** Ossi
- **indirizzo:** Via Nuraghe, 5, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sara-di-pinna-gavina-ossi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16520943599424437758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sara-di-pinna-gavina-ossi.it.html

### 24. Guest House Tzia Udroni
- **id:** `087fe6b2-08db-4ab7-bdeb-2e5f7e0bcf54`
- **source:** onboarding
- **slug:** `guest-house-tzia-udroni-ossi`
- **città:** Ossi
- **indirizzo:** Via Litterai, 28, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-tzia-udroni-ossi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5166726128688031326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-tzia-udroni-ossi.it.html

### 25. Memento
- **id:** `d7c54dfa-4bea-4236-8ed5-cf1eefba80c9`
- **source:** onboarding
- **slug:** `memento-ossi`
- **città:** Ossi
- **indirizzo:** Regione Luzzanas, 07045 Ossi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/memento-ossi
- **sito:** https://sofierecommends.eu/country-cottage-ossi-italy
- **Google Maps:** https://maps.google.com/?cid=13517120119281526197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/memento-ossi.it.html

### 26. Motel Europa
- **id:** `1c83a88a-5517-4d75-92b7-aea0d75f3bcc`
- **source:** onboarding
- **slug:** `motel-europa-ossona`
- **città:** Ossona
- **indirizzo:** Via Toscana, 18, 20002 Ossona MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-europa-ossona
- **sito:** https://hotelmoteleuropa.it/
- **Google Maps:** https://maps.google.com/?cid=6988438079082562434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-europa-ossona.it.html

### 27. Unico Hotel
- **id:** `9fff3a8a-7612-4f00-a3e3-47049b3182d0`
- **source:** onboarding
- **slug:** `unico-hotel-ossona`
- **città:** Ossona
- **indirizzo:** SP34, 20002 Ossona MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/unico-hotel-ossona
- **sito:** https://unico-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=6656336192068704992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/unico-hotel-ossona.it.html

### 28. Agriturismo A Nostro Mizoun
- **id:** `afbccc0e-6950-4651-b23b-474832e589ad`
- **source:** onboarding
- **slug:** `agriturismo-a-nostro-mizoun-ostana`
- **città:** Ostana
- **indirizzo:** Località Durandin, 39, 12030 Ostana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-nostro-mizoun-ostana
- **sito:** http://www.anostromizoun.it/
- **Google Maps:** https://maps.google.com/?cid=18192160857229299604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-nostro-mizoun-ostana.it.html

### 29. Sacripante
- **id:** `682067a5-eff2-4807-b44c-c71d2e03e888`
- **source:** onboarding
- **slug:** `sacripante-ostellato`
- **città:** Ostellato
- **indirizzo:** Str. Bordocchia, 160, 44020 Ostellato FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sacripante-ostellato
- **sito:** http://www.ilsacripante.it/
- **Google Maps:** https://maps.google.com/?cid=9688686610573001742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sacripante-ostellato.it.html

### 30. Villa Belfiore Hotel
- **id:** `54f23fd9-5429-42c2-a17b-5ce5d310bced`
- **source:** onboarding
- **slug:** `villa-belfiore-hotel-belfiore`
- **città:** Ostellato
- **indirizzo:** Via Pioppa, 27, 44020 Ostellato FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-belfiore-hotel-belfiore
- **sito:** http://www.villabelfiore.com/
- **Google Maps:** https://maps.google.com/?cid=3148524432494559519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-belfiore-hotel-belfiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
