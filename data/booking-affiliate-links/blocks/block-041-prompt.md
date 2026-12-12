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

## Batch 041 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Corte Manfredi
- **id:** `92c3263f-ec9a-4a7c-9d02-7f1cc6162ccf`
- **source:** onboarding
- **slug:** `corte-manfredi-alessano`
- **città:** Alessano
- **indirizzo:** Corte Manfredi, 5, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-manfredi-alessano
- **sito:** https://www.cortemanfredi.it/
- **Google Maps:** https://maps.google.com/?cid=14985152795784989757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-manfredi-alessano.it.html

### 2. Hotel Colibrì
- **id:** `609bb0a2-d709-405d-a470-b31eedcb98a4`
- **source:** onboarding
- **slug:** `hotel-colibri-alessano`
- **città:** Alessano
- **indirizzo:** Via Boceti, 1/3, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colibri-alessano
- **sito:** http://hotel-colibri.org.es/
- **Google Maps:** https://maps.google.com/?cid=2109484941295927790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colibri-alessano.it.html

### 3. L'Assunta B&B
- **id:** `44241a1c-dcfd-4a57-84b8-981c2e126618`
- **source:** onboarding
- **slug:** `l-assunta-b-b-alessano`
- **città:** Alessano
- **indirizzo:** Via Alessio Comneno, 58, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-assunta-b-b-alessano
- **sito:** https://petrrecommends.com/dall-39-assuntina-italy
- **Google Maps:** https://maps.google.com/?cid=16761924820957216623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-assunta-b-b-alessano.it.html

### 4. La Natura Agriturismo e Campeggio
- **id:** `55df81bc-3a0f-4412-8dd5-cc65fd204c67`
- **source:** onboarding
- **slug:** `la-natura-agriturismo-e-campeggio-alessano`
- **città:** Alessano
- **indirizzo:** SP210, 73033 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-natura-agriturismo-e-campeggio-alessano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4978874366371833250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-natura-agriturismo-e-campeggio-alessano.it.html

### 5. Le Lantane Luxury Rooms
- **id:** `430009ce-1527-450a-a44a-3531d7edfb6d`
- **source:** onboarding
- **slug:** `le-lantane-luxury-rooms-alessano`
- **città:** Alessano
- **indirizzo:** Via Gonfalone, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-lantane-luxury-rooms-alessano
- **sito:** http://www.lelantane.com/
- **Google Maps:** https://maps.google.com/?cid=13511768922311124728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-lantane-luxury-rooms-alessano.it.html

### 6. Masseria Delle Rose
- **id:** `d3652ada-9f59-46d5-bb6e-1feee765ecfe`
- **source:** onboarding
- **slug:** `masseria-delle-rose-alessano`
- **città:** Alessano
- **indirizzo:** Contrada Trappeti, 34, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-delle-rose-alessano
- **sito:** http://www.masseriadellerose.com/
- **Google Maps:** https://maps.google.com/?cid=8585310478026911866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-delle-rose-alessano.it.html

### 7. Palazzo Ducale Sangiovanni
- **id:** `1656d191-8114-4168-bcae-045f9a88bebb`
- **source:** onboarding
- **slug:** `palazzo-ducale-sangiovanni-alessano`
- **città:** Alessano
- **indirizzo:** Piazza Castello, 26, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ducale-sangiovanni-alessano
- **sito:** http://palazzoducalesangiovanni.com.es/
- **Google Maps:** https://maps.google.com/?cid=11865323743288231641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ducale-sangiovanni-alessano.it.html

### 8. Palazzo San Giovanni
- **id:** `3aaa4e90-d03a-4f7b-9ca3-e52015f60b82`
- **source:** onboarding
- **slug:** `palazzo-san-giovanni-alessano`
- **città:** Alessano
- **indirizzo:** Vico S. Giovanni, 31, 73040 Morciano di Leuca LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-san-giovanni-alessano
- **sito:** http://www.palazzosangiovanni.com/
- **Google Maps:** https://maps.google.com/?cid=14935672409557222868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-san-giovanni-alessano.it.html

### 9. Pulia Dimore Salentine B&B
- **id:** `636167b9-2ea5-4118-909a-f731132a69a6`
- **source:** onboarding
- **slug:** `pulia-dimore-salentine-b-b-alessano`
- **città:** Alessano
- **indirizzo:** Via Francesco Storella, 27, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pulia-dimore-salentine-b-b-alessano
- **sito:** http://www.puliadimoresalentine.com/
- **Google Maps:** https://maps.google.com/?cid=13353898586753934164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pulia-dimore-salentine-b-b-alessano.it.html

### 10. Room & Breakfast Antonuccio
- **id:** `8129377d-5ccd-4771-b9d6-9712cc6b15a9`
- **source:** onboarding
- **slug:** `room-breakfast-antonuccio-alessano`
- **città:** Alessano
- **indirizzo:** Via C. Sangiovanni, 35, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-antonuccio-alessano
- **sito:** http://affittacamereroomantonuccio.com.es/
- **Google Maps:** https://maps.google.com/?cid=5961627208058482890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-antonuccio-alessano.it.html

### 11. TENUTA CESARINA
- **id:** `b5feff94-115e-4b9e-8a26-47fbee948d79`
- **source:** onboarding
- **slug:** `tenuta-cesarina-cesar`
- **città:** Alessano
- **indirizzo:** Contrada Trappeti, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-cesarina-cesar
- **sito:** https://tenutacesarina.it/
- **Google Maps:** https://maps.google.com/?cid=8731478570512981427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-cesarina-cesar.it.html

### 12. Villa B&B Antiche Macine del Salento nel cuore del Salento - villetta con piscina - punto strategico spiaggia del Salento
- **id:** `f85be8fa-db6e-4d6a-84ab-51a449cdc353`
- **source:** onboarding
- **slug:** `villa-b-b-antiche-macine-del-salento-nel-cuore-d-alessano`
- **città:** Alessano
- **indirizzo:** Via Giuseppe Mazzini, 2a, 73050 Ruggiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-b-b-antiche-macine-del-salento-nel-cuore-d-alessano
- **sito:** http://www.antichemacine.com/
- **Google Maps:** https://maps.google.com/?cid=1753449499556975230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-b-b-antiche-macine-del-salento-nel-cuore-d-alessano.it.html

### 13. Villa Ciardo
- **id:** `09639f3f-be5b-4244-b6bc-372cff9218d4`
- **source:** onboarding
- **slug:** `villa-ciardo-alessano`
- **città:** Alessano
- **indirizzo:** Piazza, Via don Tonino Bello, 25, 73031 Alessano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ciardo-alessano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5319907889862313194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ciardo-alessano.it.html

### 14. Agriturismo Santa Chiara
- **id:** `cee8e219-6055-458e-92ee-74bebc59bb76`
- **source:** onboarding
- **slug:** `agriturismo-santa-chiara-alezio`
- **città:** Alezio
- **indirizzo:** Via Parabita, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santa-chiara-alezio
- **sito:** http://www.agriturismosantachiara.it/
- **Google Maps:** https://maps.google.com/?cid=6470873403941653514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santa-chiara-alezio.it.html

### 15. B&B Mandarino e Arancio by Montedelia Tour
- **id:** `ad129193-000b-4aa4-bcb0-cef03b470e8a`
- **source:** onboarding
- **slug:** `b-b-mandarino-e-arancio-by-montedelia-tour-alezio`
- **città:** Alezio
- **indirizzo:** Via Roma, 294, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mandarino-e-arancio-by-montedelia-tour-alezio
- **sito:** http://www.mandarinoarancio.it/
- **Google Maps:** https://maps.google.com/?cid=11009030520156339106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mandarino-e-arancio-by-montedelia-tour-alezio.it.html

### 16. B&B Residenza Celeste
- **id:** `9c9583fb-720e-48b5-9903-75592ed29e1e`
- **source:** onboarding
- **slug:** `b-b-residenza-celeste-alezio`
- **città:** Alezio
- **indirizzo:** Via Lizza, 57, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-celeste-alezio
- **sito:** https://pugliahotel24.it/residenza-celeste/
- **Google Maps:** https://maps.google.com/?cid=687218179720607822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-celeste-alezio.it.html

### 17. Gioia del Mare
- **id:** `1cc6ca45-5cfb-485e-a505-6eeb784f204f`
- **source:** onboarding
- **slug:** `gioia-del-mare-alezio`
- **città:** Alezio
- **indirizzo:** Via della Chiesa, 3, 73014 Baia Verde LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gioia-del-mare-alezio
- **sito:** https://gioiadelmare.com/
- **Google Maps:** https://maps.google.com/?cid=14348935716103581778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gioia-del-mare-alezio.it.html

### 18. La casa di Chloé
- **id:** `8b9e30f2-acae-4033-9a56-ded797ce0e38`
- **source:** onboarding
- **slug:** `la-casa-di-chloe-alezio`
- **città:** Alezio
- **indirizzo:** Via Leonardi, Sn, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-chloe-alezio
- **sito:** https://alistraveltips.com/la-casa-di-chloe-alezio-italy
- **Google Maps:** https://maps.google.com/?cid=12576220693234577795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-chloe-alezio.it.html

### 19. La Fenice Salentina B&B
- **id:** `d24fdcd9-280c-4e6d-ab96-e93ab03c03c2`
- **source:** onboarding
- **slug:** `la-fenice-salentina-b-b-alezio`
- **città:** Alezio
- **indirizzo:** Via Carlo Alberto dalla Chiesa, 33, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fenice-salentina-b-b-alezio
- **sito:** http://www.lafenicesalentina.com/
- **Google Maps:** https://maps.google.com/?cid=5568339592676175383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fenice-salentina-b-b-alezio.it.html

### 20. Mirage B&B Alezio
- **id:** `5081c474-5681-40fd-a414-b219f2adb5f7`
- **source:** onboarding
- **slug:** `mirage-b-b-alezio-alezio`
- **città:** Alezio
- **indirizzo:** Via Raheli, 4, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirage-b-b-alezio-alezio
- **sito:** https://www.puglia-italy.it/mirage-bb/
- **Google Maps:** https://maps.google.com/?cid=5399191651395662769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirage-b-b-alezio-alezio.it.html

### 21. Ostello Salento
- **id:** `2a4b8bee-7bf5-46c5-a980-c2d991ecd6d6`
- **source:** onboarding
- **slug:** `ostello-salento-alezio`
- **città:** Alezio
- **indirizzo:** Via Pirelli, 6, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-salento-alezio
- **sito:** https://ostellosalento.com/
- **Google Maps:** https://maps.google.com/?cid=18404805366919959352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-salento-alezio.it.html

### 22. Palazzo Aurora
- **id:** `957ed1c8-848d-4d2b-a288-5c4338b843ac`
- **source:** onboarding
- **slug:** `palazzo-aurora-alezio`
- **città:** Alezio
- **indirizzo:** Via Roma, 129, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-aurora-alezio
- **sito:** https://www.palazzoauroraluxury.it/
- **Google Maps:** https://maps.google.com/?cid=376450605779353713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-aurora-alezio.it.html

### 23. Palazzo Castriota Scanderberg B&B
- **id:** `aab66fab-5614-4989-b5a4-3528d9132cab`
- **source:** onboarding
- **slug:** `palazzo-castriota-scanderberg-b-b-alezio`
- **città:** Alezio
- **indirizzo:** Via Umberto I, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-castriota-scanderberg-b-b-alezio
- **sito:** http://www.palazzocastriota.com/
- **Google Maps:** https://maps.google.com/?cid=16000427404270262185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-castriota-scanderberg-b-b-alezio.it.html

### 24. Tenuta Monticelli
- **id:** `2c9728c0-4d50-47ee-802a-1acd29460034`
- **source:** onboarding
- **slug:** `tenuta-monticelli-alezio`
- **città:** Alezio
- **indirizzo:** Str, Via Vicinale Santo Stefano, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-monticelli-alezio
- **sito:** http://www.tenutamonticelli.it/
- **Google Maps:** https://maps.google.com/?cid=3354152802398402288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-monticelli-alezio.it.html

### 25. Via Gallipoli B&B
- **id:** `35881d19-2b3a-4349-b8e9-ddcebe0c56bd`
- **source:** onboarding
- **slug:** `via-gallipoli-b-b-alezio`
- **città:** Alezio
- **indirizzo:** Via Gallipoli, 86, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-gallipoli-b-b-alezio
- **sito:** http://bnb-viagallipoli.com.es/
- **Google Maps:** https://maps.google.com/?cid=15838009753645305126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-gallipoli-b-b-alezio.it.html

### 26. Villa Maria B&B
- **id:** `ab467f6a-dbfe-4791-bf65-146964b0f5bd`
- **source:** onboarding
- **slug:** `villa-maria-b-b-alezio`
- **città:** Alezio
- **indirizzo:** Via dei Garofani, 73014 Baia Verde LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-b-b-alezio
- **sito:** https://beb.it/villamariabeb/it/
- **Google Maps:** https://maps.google.com/?cid=1507094370231511445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-b-b-alezio.it.html

### 27. Villarancia B&B
- **id:** `dfa89fb7-cae4-43e1-ad67-f6e6bc1fddfe`
- **source:** onboarding
- **slug:** `villarancia-b-b-alezio`
- **città:** Alezio
- **indirizzo:** Via Giuseppe Garibaldi, 78, 73011 Alezio LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villarancia-b-b-alezio
- **sito:** http://www.villaranciasalento.it/
- **Google Maps:** https://maps.google.com/?cid=1043431469317167755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villarancia-b-b-alezio.it.html

### 28. Agriturismo Casa Giusta
- **id:** `cf730f0b-f74e-4abf-8950-1a6e6be3aa0b`
- **source:** onboarding
- **slug:** `agriturismo-casa-giusta-alfano`
- **città:** Alfano
- **indirizzo:** Via Madonna delle Grazie, 12/14, 84051 Foria SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-giusta-alfano
- **sito:** https://www.agriturismocasagiusta.com/
- **Google Maps:** https://maps.google.com/?cid=13450721663165517591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-giusta-alfano.it.html

### 29. Antico Sogno
- **id:** `8279b6e9-6b00-4fd1-923e-213deff77185`
- **source:** onboarding
- **slug:** `antico-sogno-alfano`
- **città:** Alfano
- **indirizzo:** Via Santa Sofia, 4, 84040 Alfano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-sogno-alfano
- **sito:** https://booking.inreception.com/anticosogno
- **Google Maps:** https://maps.google.com/?cid=13426029977888754746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-sogno-alfano.it.html

### 30. B&b Daniela
- **id:** `6afc86b2-4ce6-428b-a0d2-ddb65efa821d`
- **source:** onboarding
- **slug:** `b-b-daniela-alfano`
- **città:** Alfano
- **indirizzo:** Via Hangar, 25, 84067 Policastro Bussentino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-daniela-alfano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6333555166205491564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-daniela-alfano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
