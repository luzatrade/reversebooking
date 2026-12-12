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

## Batch 287 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Puerto Seguro B&B a Pizzo
- **id:** `8238ee0e-6444-4d21-ad8f-989e1410c6d8`
- **source:** onboarding
- **slug:** `puerto-seguro-b-b-a-pizzo-capistrano`
- **città:** Capistrano
- **indirizzo:** VII deviazione, Via Riviera Prangi, 89812 Loc. Marinella VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/puerto-seguro-b-b-a-pizzo-capistrano
- **sito:** http://www.puertoseguro.it/
- **Google Maps:** https://maps.google.com/?cid=260492765585058069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/puerto-seguro-b-b-a-pizzo-capistrano.it.html

### 2. Hotel De Meis
- **id:** `060fc0c3-4ad4-4647-9acb-77c76920ae14`
- **source:** onboarding
- **slug:** `hotel-de-meis-capistrello`
- **città:** Capistrello
- **indirizzo:** Via Roma, 202, 67053 Capistrello AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-meis-capistrello
- **sito:** http://www.hoteldemeis.com/
- **Google Maps:** https://maps.google.com/?cid=5291928584490189150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-meis-capistrello.it.html

### 3. Il Tesoro Del Lago
- **id:** `58d1991a-dd0d-491a-a402-5f05e6643842`
- **source:** onboarding
- **slug:** `il-tesoro-del-lago-capistrello`
- **città:** Capistrello
- **indirizzo:** Via Carlo Pisacane, 9-11, 67053 Capistrello AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tesoro-del-lago-capistrello
- **sito:** http://www.iltesorodellago.it/
- **Google Maps:** https://maps.google.com/?cid=18366946435346556043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tesoro-del-lago-capistrello.it.html

### 4. Locanda 3 scalini
- **id:** `bd4bf8ce-6943-469b-8d6c-6575a42c4f3f`
- **source:** onboarding
- **slug:** `locanda-3-scalini-capistrello`
- **città:** Capistrello
- **indirizzo:** Via SS, Palentina, 9, 67050 Capistrello AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-3-scalini-capistrello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3763985515182875568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-3-scalini-capistrello.it.html

### 5. Agriturismo La Canestra - cucina tipica, fattoria didattica, camere
- **id:** `ade04de7-cc83-481c-90f3-4f4167d49a4f`
- **source:** onboarding
- **slug:** `agriturismo-la-canestra-cucina-tipica-fattoria-d-capitignano`
- **città:** Capitignano
- **indirizzo:** Via S. Rocco, 7, 67014 Capitignano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-canestra-cucina-tipica-fattoria-d-capitignano
- **sito:** http://www.lacanestra.it/
- **Google Maps:** https://maps.google.com/?cid=1659285643745421005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-canestra-cucina-tipica-fattoria-d-capitignano.it.html

### 6. B&B La perla dei casali
- **id:** `ee321abe-05c5-463d-bb4f-3ed393d3c296`
- **source:** onboarding
- **slug:** `b-b-la-perla-dei-casali-acerno`
- **città:** Capitignano
- **indirizzo:** Via Tito Zaniboni, 4, 84090 Capitignano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-perla-dei-casali-acerno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2754263589654409882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-perla-dei-casali-acerno.it.html

### 7. La Pennichella
- **id:** `690ae2a4-3789-4099-8dba-a3bf2ce29ca3`
- **source:** onboarding
- **slug:** `la-pennichella-capitignano`
- **città:** Capitignano
- **indirizzo:** Via della Molinella, SNC 67015, 67015 Piedicolle AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pennichella-capitignano
- **sito:** https://la-pennichella.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=3821110246252876952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pennichella-capitignano.it.html

### 8. Affittacamere nebrodi
- **id:** `84b875b9-187c-47d1-b39f-5fd85f7c597a`
- **source:** onboarding
- **slug:** `affittacamere-nebrodi-capizzi`
- **città:** Capizzi
- **indirizzo:** V. Vespri, 140, 98031 Capizzi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-nebrodi-capizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6716580988515458114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-nebrodi-capizzi.it.html

### 9. B&B Da Piro
- **id:** `36d26e62-7b21-41b9-a717-de1d40062d76`
- **source:** onboarding
- **slug:** `b-b-da-piro-capizzi`
- **città:** Capizzi
- **indirizzo:** V. Vespri, 20, 98031 Capizzi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-piro-capizzi
- **sito:** https://sardait.cyou/da-piro-place-m0pamk
- **Google Maps:** https://maps.google.com/?cid=7488920214849505336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-piro-capizzi.it.html

### 10. B&B La Grande Mela
- **id:** `35d5618c-9636-4ea7-a68f-94de57d4cdc8`
- **source:** onboarding
- **slug:** `b-b-la-grande-mela-capizzi`
- **città:** Capizzi
- **indirizzo:** Via Caracciolo, 54, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grande-mela-capizzi
- **sito:** http://bnb-la-grande-mela.com.es/
- **Google Maps:** https://maps.google.com/?cid=16910408855958676201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grande-mela-capizzi.it.html

### 11. Hotel La Playa Blanca
- **id:** `8486627f-cdbe-4ad4-97d7-76a82e3906d4`
- **source:** onboarding
- **slug:** `hotel-la-playa-blanca-capizzi`
- **città:** Capizzi
- **indirizzo:** Via Nino Martoglio, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-playa-blanca-capizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8211308825598134268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-playa-blanca-capizzi.it.html

### 12. la struttura è immersa nel cuore del centro storico, tra le tante coloratissime botteghe di ceramiche artigianali
- **id:** `1b7595dc-8d08-4efe-8866-0878759913bc`
- **source:** onboarding
- **slug:** `la-struttura-e-immersa-nel-cuore-del-centro-stor-capizzi`
- **città:** Capizzi
- **indirizzo:** Via Vittorio Emanuele, 22/A, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-struttura-e-immersa-nel-cuore-del-centro-stor-capizzi
- **sito:** http://www.bebthepalace.it/
- **Google Maps:** https://maps.google.com/?cid=8958368155761436546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-struttura-e-immersa-nel-cuore-del-centro-stor-capizzi.it.html

### 13. Tus'Hotel
- **id:** `fc562346-0d24-44fe-8c50-6c5bae4ffc9c`
- **source:** onboarding
- **slug:** `tus-hotel-capizzi`
- **città:** Capizzi
- **indirizzo:** Contrada Torrazza Porto Marina Lotarello, ss113 SS 113 - Km. 163, 98079 Castel di Tusa ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tus-hotel-capizzi
- **sito:** http://www.tushotel.it/
- **Google Maps:** https://maps.google.com/?cid=831691815526928734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tus-hotel-capizzi.it.html

### 14. .
- **id:** `d9bb0178-0e73-4db9-8d9a-78b84598e0dc`
- **source:** onboarding
- **slug:** `struttura-capizzone`
- **città:** Capizzone
- **indirizzo:** Via Partigiani, 33, 24030 Caroli BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/struttura-capizzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6777303231019639351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/struttura-capizzone.it.html

### 15. AGATIRSO
- **id:** `7112a8f1-c08a-4b4f-a35e-7b7a020ee810`
- **source:** onboarding
- **slug:** `agatirso-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Saint Bon, 22, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agatirso-capo-d-orlando
- **sito:** https://www.booking.com/Share-y5q3Wde
- **Google Maps:** https://maps.google.com/?cid=1011289966416686399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agatirso-capo-d-orlando.it.html

### 16. Albergo Baia Verde
- **id:** `232775cf-0d5d-4613-a61e-633937202bae`
- **source:** onboarding
- **slug:** `albergo-baia-verde-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Nazionale, km 100+400, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-baia-verde-capo-d-orlando
- **sito:** https://www.albergobaiaverde.it/
- **Google Maps:** https://maps.google.com/?cid=2472518539748327041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-baia-verde-capo-d-orlando.it.html

### 17. AWA B&B
- **id:** `5d52910d-584e-43c1-bd5d-cb35bf5379f0`
- **source:** onboarding
- **slug:** `awa-b-b-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** via consolare antica 163, Via Raffaello, 3, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/awa-b-b-capo-d-orlando
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12130093999926284446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/awa-b-b-capo-d-orlando.it.html

### 18. B&B Il Capitano
- **id:** `e835d6aa-019c-4b4b-83fe-e66da75e5c07`
- **source:** onboarding
- **slug:** `b-b-il-capitano-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 294, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-capitano-capo-d-orlando
- **sito:** http://bbilcapitano.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=11195206880944913723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-capitano-capo-d-orlando.it.html

### 19. B&B Il Girasole
- **id:** `05454ec9-c375-49ce-bcf7-f7507363c664`
- **source:** onboarding
- **slug:** `b-b-il-girasole-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Contrada Tavola Grande, 90, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-capo-d-orlando
- **sito:** http://www.ilgirasolecapodorlando.com/
- **Google Maps:** https://maps.google.com/?cid=2758175158352224691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-capo-d-orlando.it.html

### 20. B&B Stella Marina
- **id:** `60e04c5e-256d-408d-abf9-7930e623edc3`
- **source:** onboarding
- **slug:** `b-b-stella-marina-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 296, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-marina-capo-d-orlando
- **sito:** http://www.bbstellamarina.it/2016.2/index.html
- **Google Maps:** https://maps.google.com/?cid=15542347074557988259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-marina-capo-d-orlando.it.html

### 21. Bed & Breakfast "A due Passi dal Mare"
- **id:** `c71ae7f6-ac8e-4e4b-a3eb-53641d9638dd`
- **source:** onboarding
- **slug:** `bed-breakfast-a-due-passi-dal-mare-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 105, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-a-due-passi-dal-mare-capo-d-orlando
- **sito:** http://www.aduepassidalmare.net/
- **Google Maps:** https://maps.google.com/?cid=998123952998487266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-a-due-passi-dal-mare-capo-d-orlando.it.html

### 22. Bed and Breakfast Bellavista
- **id:** `f89676ec-1095-4e07-ad34-f9612f435942`
- **source:** onboarding
- **slug:** `bed-and-breakfast-bellavista-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Contrada Vina, 14, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-bellavista-capo-d-orlando
- **sito:** http://www.bellavistabb.net/
- **Google Maps:** https://maps.google.com/?cid=13108711398399887489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-bellavista-capo-d-orlando.it.html

### 23. Bed and Breakfast Villa Dora
- **id:** `36b28b9c-6f14-4e22-a101-54c86b78d7c2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-dora-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 22, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-dora-capo-d-orlando
- **sito:** http://www.villadorabeb.it/
- **Google Maps:** https://maps.google.com/?cid=5116634650294781720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-dora-capo-d-orlando.it.html

### 24. CAMERE D'AMARE
- **id:** `aa77f617-8f9d-4dd1-946e-59a44f554317`
- **source:** onboarding
- **slug:** `camere-d-amare-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 393, 98071 Capo d'Orlando (ME)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-d-amare-capo-d-orlando
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4170442608905911322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-d-amare-capo-d-orlando.it.html

### 25. Capo Nettuno Hotel
- **id:** `4c1ce91e-5cd1-4047-8442-9197c15fb9ba`
- **source:** onboarding
- **slug:** `capo-nettuno-hotel-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 352, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capo-nettuno-hotel-capo-d-orlando
- **sito:** http://www.caponettuno.it/
- **Google Maps:** https://maps.google.com/?cid=11434620364450089907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capo-nettuno-hotel-capo-d-orlando.it.html

### 26. Hotel Ristorante Il Mulino
- **id:** `7e87971f-d815-4f40-a6a9-ec332c42e192`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-mulino-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Andrea Doria, 46, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-mulino-capo-d-orlando
- **sito:** https://www.hotelilmulino.it/
- **Google Maps:** https://maps.google.com/?cid=3065685553873769266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-mulino-capo-d-orlando.it.html

### 27. Hotel Santa Lucia Capo d'Orlando
- **id:** `cdde0917-4a5c-4488-8b0d-9608b717bdb5`
- **source:** onboarding
- **slug:** `hotel-santa-lucia-capo-d-orlando-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Consolare Antica, 161, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-lucia-capo-d-orlando-capo-d-orlando
- **sito:** http://santalucia-hotel.net/
- **Google Maps:** https://maps.google.com/?cid=8100680506098771466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-lucia-capo-d-orlando-capo-d-orlando.it.html

### 28. Il Fiore Bianco
- **id:** `59b8c5f7-3a36-464f-97b6-2d411d5c7ec9`
- **source:** onboarding
- **slug:** `il-fiore-bianco-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Contrada S. Martino, 46, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fiore-bianco-capo-d-orlando
- **sito:** http://ilfiorebianco.it/
- **Google Maps:** https://maps.google.com/?cid=16710694585926399130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fiore-bianco-capo-d-orlando.it.html

### 29. La Collina B&B
- **id:** `b24a924c-a49b-49bd-9dfe-6f32453e077f`
- **source:** onboarding
- **slug:** `la-collina-b-b-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Contrada Certari Catutè, 85f, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-b-b-capo-d-orlando
- **sito:** http://www.lacollinabb.it/
- **Google Maps:** https://maps.google.com/?cid=1300226969163419147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-b-b-capo-d-orlando.it.html

### 30. Lo Scoglio della Formica b&b Capo D'Orlando (Me)
- **id:** `733152c5-dab5-46df-87c4-caa04a855289`
- **source:** onboarding
- **slug:** `lo-scoglio-della-formica-b-b-capo-d-orlando-me-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Nino Mancari, 13, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scoglio-della-formica-b-b-capo-d-orlando-me-capo-d-orlando
- **sito:** http://www.loscogliodellaformica.it/
- **Google Maps:** https://maps.google.com/?cid=13768024791099003959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scoglio-della-formica-b-b-capo-d-orlando-me-capo-d-orlando.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
