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

## Batch 464 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Da Giò - B&B a Modena vicino all'Hesperia e al centro storico-Case Vacanze A Modena
- **id:** `acf3d01b-1fd0-44f5-ab39-3cb5cea7c67e`
- **source:** onboarding
- **slug:** `residence-da-gio-b-b-a-modena-vicino-all-hesperi-modena`
- **città:** Modena
- **indirizzo:** Via Archirola, 29, 41124 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-da-gio-b-b-a-modena-vicino-all-hesperi-modena
- **sito:** http://www.residencedagio.it/
- **Google Maps:** https://maps.google.com/?cid=15885708219617040247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-da-gio-b-b-a-modena-vicino-all-hesperi-modena.it.html

### 2. RMH Modena Raffaello - Hotel
- **id:** `d4a9c7cb-6dbf-4065-a1ee-909794c4b8ff`
- **source:** onboarding
- **slug:** `rmh-modena-raffaello-hotel-modena`
- **città:** Modena
- **indirizzo:** Str. Cognento, 5, 41126 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rmh-modena-raffaello-hotel-modena
- **sito:** http://www.hotelraffaellomodena.it/
- **Google Maps:** https://maps.google.com/?cid=2711668646639306265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rmh-modena-raffaello-hotel-modena.it.html

### 3. Room & breakfast canalino 21
- **id:** `d840e457-1929-43c2-bba8-183d080a3bdc`
- **source:** onboarding
- **slug:** `room-breakfast-canalino-21-modena`
- **città:** Modena
- **indirizzo:** Via Canalino, 21, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-canalino-21-modena
- **sito:** http://www.bbcanalino21.com/
- **Google Maps:** https://maps.google.com/?cid=7085823992790797254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-canalino-21-modena.it.html

### 4. Salotto delle Arti
- **id:** `4cc1e1ee-b896-47ba-ac26-ce5aba19d103`
- **source:** onboarding
- **slug:** `salotto-delle-arti-modena`
- **città:** Modena
- **indirizzo:** Rua del Muro, 86, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salotto-delle-arti-modena
- **sito:** http://www.salottodellearti.it/
- **Google Maps:** https://maps.google.com/?cid=7703604379666300884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salotto-delle-arti-modena.it.html

### 5. Villa Argiolas Bed & Breakfast
- **id:** `eddb106c-c740-442a-93ca-6fe1c0835945`
- **source:** onboarding
- **slug:** `villa-argiolas-bed-breakfast-modena`
- **città:** Modena
- **indirizzo:** Via Alessandro Argiolas, 34, 41126 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-argiolas-bed-breakfast-modena
- **sito:** https://villargiolas.it/
- **Google Maps:** https://maps.google.com/?cid=13697146669588193597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-argiolas-bed-breakfast-modena.it.html

### 6. villa sofia b&b
- **id:** `4048e6bf-d55f-479e-8491-08f2093f0217`
- **source:** onboarding
- **slug:** `villa-sofia-b-b-modena`
- **città:** Modena
- **indirizzo:** Via M. Bonacini, 6, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sofia-b-b-modena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7091522609916425825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sofia-b-b-modena.it.html

### 7. Arcu de Chelu B&B
- **id:** `90119796-e611-4fe1-8c91-9f80219b0549`
- **source:** onboarding
- **slug:** `arcu-de-chelu-b-b-bonorva`
- **città:** Modolo
- **indirizzo:** Via Roma, 42, 09090 Modolo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcu-de-chelu-b-b-bonorva
- **sito:** https://arcudechelu.info/
- **Google Maps:** https://maps.google.com/?cid=1010310691986717732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcu-de-chelu-b-b-bonorva.it.html

### 8. Bed & Breakfast by mARTina
- **id:** `8d6ce102-92df-40b3-9662-bd2c53d3ed6f`
- **source:** onboarding
- **slug:** `bed-breakfast-by-martina-modugno`
- **città:** Modugno
- **indirizzo:** Via Sant'Eligio, 3/5, 70026 Modugno BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-by-martina-modugno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4876432525865827428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-by-martina-modugno.it.html

### 9. Hotel Giardino
- **id:** `6d589aef-a2d1-4090-86fc-5fb6b99cadf9`
- **source:** onboarding
- **slug:** `hotel-giardino-modugno`
- **città:** Modugno
- **indirizzo:** Strada Statale 96, Km 118, 70026 Modugno BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-modugno
- **sito:** http://www.hotelgiardinobari.it/
- **Google Maps:** https://maps.google.com/?cid=11490626183564669994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-modugno.it.html

### 10. Vuelo
- **id:** `4da8d32a-c448-4863-8818-fc430ed43876`
- **source:** onboarding
- **slug:** `vuelo-modugno`
- **città:** Modugno
- **indirizzo:** Via Cagliari, 19, 70026 Modugno BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vuelo-modugno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9807959022101914712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vuelo-modugno.it.html

### 11. Active Alm Hotel Moena
- **id:** `438e0028-e6cf-467a-bc90-36a2a49dca90`
- **source:** onboarding
- **slug:** `active-alm-hotel-moena-alm`
- **città:** Moena
- **indirizzo:** Via de S. Pellegrino, 11, 38035 Moena TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/active-alm-hotel-moena-alm
- **sito:** http://www.almhotel.it/
- **Google Maps:** https://maps.google.com/?cid=1260850678255327375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/active-alm-hotel-moena-alm.it.html

### 12. Hotel Cristallo
- **id:** `b7ac795d-3468-4293-85fc-1bc01bc112c9`
- **source:** onboarding
- **slug:** `hotel-cristallo-canale-d-agordo`
- **città:** Moena
- **indirizzo:** Strada Statale 346 del Passo di S. Pellegrino, 22, 38035 Moena TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-canale-d-agordo
- **sito:** http://www.hotel-cristallo.com/
- **Google Maps:** https://maps.google.com/?cid=18221232020147107706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-canale-d-agordo.it.html

### 13. Hotel Duca D'Aosta
- **id:** `e589a7d3-25c3-4aec-b314-7478bbfac592`
- **source:** onboarding
- **slug:** `hotel-duca-d-aosta-mogliano-veneto`
- **città:** Mogliano Veneto
- **indirizzo:** Piazza Duca D'Aosta, 31, 31021 Mogliano Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duca-d-aosta-mogliano-veneto
- **sito:** http://www.dahotel.it/
- **Google Maps:** https://maps.google.com/?cid=46921659896017593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duca-d-aosta-mogliano-veneto.it.html

### 14. Hotel Villa Braida
- **id:** `d4fdfda3-cdbd-4c13-9368-2f74a3229ae2`
- **source:** onboarding
- **slug:** `hotel-villa-braida-mogliano-veneto`
- **città:** Mogliano Veneto
- **indirizzo:** Via Bonisiolo, 16b, 31021 Mogliano Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-braida-mogliano-veneto
- **sito:** http://www.villabraida.it/
- **Google Maps:** https://maps.google.com/?cid=7078519377363550358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-braida-mogliano-veneto.it.html

### 15. Laerte Palace Hotel
- **id:** `1d153129-3309-4dbb-b552-33acd4ea94e0`
- **source:** onboarding
- **slug:** `laerte-palace-hotel-mogliano-veneto`
- **città:** Mogliano Veneto
- **indirizzo:** Via Monte Grappa, 2, 31021 Mogliano Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laerte-palace-hotel-mogliano-veneto
- **sito:** https://www.laertepalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=9644924954108009228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laerte-palace-hotel-mogliano-veneto.it.html

### 16. Move Hotels Venezia Nord
- **id:** `a35324e9-7175-4f39-87bf-759be1de264f`
- **source:** onboarding
- **slug:** `move-hotels-venezia-nord-mogliano-veneto`
- **città:** Mogliano Veneto
- **indirizzo:** Via Bonfadini, 1, 31021 Mogliano Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/move-hotels-venezia-nord-mogliano-veneto
- **sito:** https://www.movehotels.com/
- **Google Maps:** https://maps.google.com/?cid=11605703352176977808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/move-hotels-venezia-nord-mogliano-veneto.it.html

### 17. The Foscarini
- **id:** `e7098a3e-22d2-49bb-aac5-05503e336fcf`
- **source:** onboarding
- **slug:** `the-foscarini-mogliano-veneto`
- **città:** Mogliano Veneto
- **indirizzo:** Via Terraglio, 4, 31021 Mogliano Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-foscarini-mogliano-veneto
- **sito:** https://www.thefoscarini.com/
- **Google Maps:** https://maps.google.com/?cid=9105235552656536509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-foscarini-mogliano-veneto.it.html

### 18. B&b A Casa di Rut
- **id:** `02e569eb-b8e5-4596-bc50-50b38e70f828`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-rut-moiano`
- **città:** Moiano
- **indirizzo:** Via Vignali, 5, 82010 Moiano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-rut-moiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16037951000544047107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-rut-moiano.it.html

### 19. B&B Al Vulcanetto
- **id:** `b9b1a7fa-2be6-4829-a4d8-794271f30b1f`
- **source:** onboarding
- **slug:** `b-b-al-vulcanetto-bronte`
- **città:** Moio Alcantara
- **indirizzo:** Via Madre Chiesa, 14, 98030 Moio Alcantara ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vulcanetto-bronte
- **sito:** http://vulcanetto.com/
- **Google Maps:** https://maps.google.com/?cid=5524030132907135940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vulcanetto-bronte.it.html

### 20. A Casa Mia B&B
- **id:** `1f24fe3a-0fc9-419f-805d-7b765e0c87a3`
- **source:** onboarding
- **slug:** `a-casa-mia-b-b-moio-della-civitella`
- **città:** Moio della Civitella
- **indirizzo:** Via Municipio, 51, 84060 Moio della Civitella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-mia-b-b-moio-della-civitella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=484291438675130476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-mia-b-b-moio-della-civitella.it.html

### 21. Casale Degli Ulivi Ristorante e Resort
- **id:** `31015dcb-272f-4a8f-ae2a-60e220dd8a92`
- **source:** onboarding
- **slug:** `casale-degli-ulivi-ristorante-e-resort-moio-della-civitella`
- **città:** Moio della Civitella
- **indirizzo:** Via Tempone, 1, 84060 Moio della Civitella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-degli-ulivi-ristorante-e-resort-moio-della-civitella
- **sito:** http://www.casaledegliulivicilento.it/
- **Google Maps:** https://maps.google.com/?cid=17079210145480506475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-degli-ulivi-ristorante-e-resort-moio-della-civitella.it.html

### 22. A Modo Mio
- **id:** `cf3781d5-824a-4acd-869c-eae39f47990c`
- **source:** onboarding
- **slug:** `a-modo-mio-molare`
- **città:** Molare
- **indirizzo:** Via Santuario, 53A, 15074 Molare AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-modo-mio-molare
- **sito:** https://agriturismoamodomio.com/
- **Google Maps:** https://maps.google.com/?cid=15486168120017490742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-modo-mio-molare.it.html

### 23. Il Glicine B&B Molare
- **id:** `9ecaadf0-75e6-465d-bd03-e4760351be29`
- **source:** onboarding
- **slug:** `il-glicine-b-b-molare-campo-ligure`
- **città:** Molare
- **indirizzo:** Aperto da Marzo a Dicembre, CIN IT006095C1ESLCFTMZ, Via Michele Bonaria, 2, 15074 Molare AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glicine-b-b-molare-campo-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2753528140623981316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glicine-b-b-molare-campo-ligure.it.html

### 24. B & B Slapiana
- **id:** `e067e034-f899-44f8-9b8b-5feabab487dc`
- **source:** onboarding
- **slug:** `b-b-slapiana-alagna`
- **città:** Mollia
- **indirizzo:** Frazione Piana Fontana 12, 13020 Mollia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-slapiana-alagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2360867245617063638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-slapiana-alagna.it.html

### 25. Rifugio Casa Lobietti
- **id:** `8e15153c-50e0-43b6-b770-8652e4560226`
- **source:** onboarding
- **slug:** `rifugio-casa-lobietti-alagna`
- **città:** Mollia
- **indirizzo:** Otra Sesia, 4, 13020 Mollia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-casa-lobietti-alagna
- **sito:** https://casalobietti.com/
- **Google Maps:** https://maps.google.com/?cid=17572409844127565449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-casa-lobietti-alagna.it.html

### 26. Wild Side casa vacanze Valsesia
- **id:** `e420a8e1-d654-4912-a1a3-446de31cbfcd`
- **source:** onboarding
- **slug:** `wild-side-casa-vacanze-valsesia-mollia`
- **città:** Mollia
- **indirizzo:** Frazione Grampa, 4, 13020 Mollia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wild-side-casa-vacanze-valsesia-mollia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=82416540786610492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wild-side-casa-vacanze-valsesia-mollia.it.html

### 27. Darsena di Riva Grande
- **id:** `bcb23e48-f58b-4b5a-902c-b1ebbdeb9f90`
- **source:** onboarding
- **slug:** `darsena-di-riva-grande-moltrasio`
- **città:** Moltrasio
- **indirizzo:** Via Regina, 24, 22010 Moltrasio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/darsena-di-riva-grande-moltrasio
- **sito:** http://www.ladarsenadirivagrande.com/
- **Google Maps:** https://maps.google.com/?cid=5422229235038645661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/darsena-di-riva-grande-moltrasio.it.html

### 28. A Casa Guesthouse
- **id:** `213ea256-84f2-4864-8b31-5a9760a551e3`
- **source:** onboarding
- **slug:** `a-casa-guesthouse-alice-bel-colle`
- **città:** Mombaruzzo
- **indirizzo:** Via Savona, 1, 14046 Mombaruzzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-guesthouse-alice-bel-colle
- **sito:** https://www.acasaguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=6117122720297321320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-guesthouse-alice-bel-colle.it.html

### 29. Azienda Agricola I Vigneti del Mandorlo di Mottura Stefano
- **id:** `7562163e-1d52-43ef-9550-3298bde88277`
- **source:** onboarding
- **slug:** `azienda-agricola-i-vigneti-del-mandorlo-di-mottu-mombaruzzo`
- **città:** Mombaruzzo
- **indirizzo:** Via Bella Parancone, 7, 14046 Mombaruzzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-i-vigneti-del-mandorlo-di-mottu-mombaruzzo
- **sito:** http://www.ivignetidelmandorlo.it/
- **Google Maps:** https://maps.google.com/?cid=10090655075804801602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-i-vigneti-del-mandorlo-di-mottu-mombaruzzo.it.html

### 30. Bed & Breakfast Cascina Setteventi
- **id:** `4754c308-1b62-447d-82e7-9a7b4862113b`
- **source:** onboarding
- **slug:** `bed-breakfast-cascina-setteventi-alice-bel-colle`
- **città:** Mombaruzzo
- **indirizzo:** Via Leonotti, 71, 14046 Mombaruzzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-cascina-setteventi-alice-bel-colle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16870515093172262853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-cascina-setteventi-alice-bel-colle.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
