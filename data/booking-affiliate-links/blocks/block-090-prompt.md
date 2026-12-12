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

## Batch 090 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b Ètoile
- **id:** `60baa516-0620-4b1f-8e80-03e8651089d8`
- **source:** onboarding
- **slug:** `b-b-etoile-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Giuseppe Garibaldi, 8, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-etoile-arnesano
- **sito:** https://www.bedetoilesalento.com/
- **Google Maps:** https://maps.google.com/?cid=3959099249672524604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-etoile-arnesano.it.html

### 2. Dimora del Duca Lecce B&B
- **id:** `02e4dcaf-cbef-417f-8ebc-d1e535f1e583`
- **source:** onboarding
- **slug:** `dimora-del-duca-lecce-b-b-arnesano`
- **città:** Arnesano
- **indirizzo:** SP6, 10, 73047 Monteroni di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-duca-lecce-b-b-arnesano
- **sito:** http://www.dimoradelduca.it/
- **Google Maps:** https://maps.google.com/?cid=2866074718369233164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-duca-lecce-b-b-arnesano.it.html

### 3. Dimora La Cupa
- **id:** `331c8d82-e709-4021-a043-816b6cad290f`
- **source:** onboarding
- **slug:** `dimora-la-cupa-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Michelangelo, 1, 73047 Monteroni di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-la-cupa-arnesano
- **sito:** http://www.dimoralacupa.com/
- **Google Maps:** https://maps.google.com/?cid=7027999970230449060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-la-cupa-arnesano.it.html

### 4. Le Chiese
- **id:** `e0aa3d84-8747-4f01-baf0-3dc3c5d5e9b5`
- **source:** onboarding
- **slug:** `le-chiese-arnesano`
- **città:** Arnesano
- **indirizzo:** SC Lamia Russa, 73010 San Pietro in Lama LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-chiese-arnesano
- **sito:** https://www.lechiese.com/
- **Google Maps:** https://maps.google.com/?cid=460982678383484413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-chiese-arnesano.it.html

### 5. Le Pentume
- **id:** `81072bbf-f638-4f85-80ba-ee267b63820f`
- **source:** onboarding
- **slug:** `le-pentume-arnesano`
- **città:** Arnesano
- **indirizzo:** 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pentume-arnesano
- **sito:** https://le-pentume.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=5135229459149893815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pentume-arnesano.it.html

### 6. Lo Scacciapensieri Hotel & Restaurant
- **id:** `40676af7-2781-4971-9a8c-8dac15947e78`
- **source:** onboarding
- **slug:** `lo-scacciapensieri-hotel-restaurant-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Alcide de Gasperi, 73047 Monteroni di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scacciapensieri-hotel-restaurant-arnesano
- **sito:** https://www.hotelloscacciapensieri.com/
- **Google Maps:** https://maps.google.com/?cid=11890724395404646114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scacciapensieri-hotel-restaurant-arnesano.it.html

### 7. Mattandrè B&B
- **id:** `8f02d408-a455-4ddb-bab9-e3e78ef67b1b`
- **source:** onboarding
- **slug:** `mattandre-b-b-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Gorizia, 9, 73047 Monteroni di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mattandre-b-b-arnesano
- **sito:** https://www.mattandre.it/
- **Google Maps:** https://maps.google.com/?cid=2617420852230126963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mattandre-b-b-arnesano.it.html

### 8. Relais il Melograno
- **id:** `55286f0f-7c42-4ba6-a87a-759327e591a6`
- **source:** onboarding
- **slug:** `relais-il-melograno-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Mallacca-Zummari, 8, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-melograno-arnesano
- **sito:** https://www.airbnb.it/rooms/17196439
- **Google Maps:** https://maps.google.com/?cid=10289280331875071386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-melograno-arnesano.it.html

### 9. Villa Di Noi
- **id:** `9fbe2404-1508-469c-a6b6-227dccbd8211`
- **source:** onboarding
- **slug:** `villa-di-noi-arnesano`
- **città:** Arnesano
- **indirizzo:** Via dei Monti, 4, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-noi-arnesano
- **sito:** http://www.fammadi.it/
- **Google Maps:** https://maps.google.com/?cid=15217446758773064438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-noi-arnesano.it.html

### 10. Villa Kepos
- **id:** `54ece38e-6766-4bac-bee3-582ce21256c4`
- **source:** onboarding
- **slug:** `villa-kepos-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Cavalieri, 8, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-kepos-arnesano
- **sito:** http://www.bebkepos.com/
- **Google Maps:** https://maps.google.com/?cid=12650808875187465343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-kepos-arnesano.it.html

### 11. Villa le more
- **id:** `713bd046-381c-459c-ab32-ed68661a8fb2`
- **source:** onboarding
- **slug:** `villa-le-more-arnesano`
- **città:** Arnesano
- **indirizzo:** Via Mallacca-Zummari, 6, 73010 Arnesano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-more-arnesano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14155931751146056146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-more-arnesano.it.html

### 12. B&B Casa di Arola
- **id:** `9b521952-ca68-4bfd-8b23-094a04952f5b`
- **source:** onboarding
- **slug:** `b-b-casa-di-arola-calestano`
- **città:** Arola
- **indirizzo:** Strada Provinciale per Torrechiara, 22, 43013 Arola PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-arola-calestano
- **sito:** http://www.casadiarola.it/
- **Google Maps:** https://maps.google.com/?cid=12434868339763543597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-arola-calestano.it.html

### 13. Aparthotel Arona
- **id:** `07c05130-b6dd-47c6-8a22-56d878d864ba`
- **source:** onboarding
- **slug:** `aparthotel-arona-arona`
- **città:** Arona
- **indirizzo:** Piazza del Popolo, 36, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-arona-arona
- **sito:** http://www.aparthotelarona.com/
- **Google Maps:** https://maps.google.com/?cid=6326185400495631366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-arona-arona.it.html

### 14. Arona Palace
- **id:** `5092b58e-7281-442f-a202-f88dff052a5d`
- **source:** onboarding
- **slug:** `arona-palace-angera`
- **città:** Arona
- **indirizzo:** Piazza S. Graziano, 31, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arona-palace-angera
- **sito:** https://www.aronapalace.com/
- **Google Maps:** https://maps.google.com/?cid=5121799378128563709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arona-palace-angera.it.html

### 15. B&B White Lilac, Arona, Lago Maggiore
- **id:** `4b91b56d-499e-4b37-b07c-5f8ee93fd784`
- **source:** onboarding
- **slug:** `b-b-white-lilac-arona-lago-maggiore-arona`
- **città:** Arona
- **indirizzo:** Via Verbano, 70, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-white-lilac-arona-lago-maggiore-arona
- **sito:** http://www.whitelilac.it/
- **Google Maps:** https://maps.google.com/?cid=4871537464524735388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-white-lilac-arona-lago-maggiore-arona.it.html

### 16. Cavaedium Guest House
- **id:** `f45309c2-9b47-4134-b24b-c070102ceea5`
- **source:** onboarding
- **slug:** `cavaedium-guest-house-arona`
- **città:** Arona
- **indirizzo:** Vicolo Renò, 6, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cavaedium-guest-house-arona
- **sito:** https://www.cavaediumarona.it/
- **Google Maps:** https://maps.google.com/?cid=9613626919221869761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cavaedium-guest-house-arona.it.html

### 17. Hotel Atlantic
- **id:** `e02d162d-fda7-42a8-bf2f-de31ec896d28`
- **source:** onboarding
- **slug:** `hotel-atlantic-arona`
- **città:** Arona
- **indirizzo:** Corso Repubblica, 124, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantic-arona
- **sito:** https://www.atlanticarona.com/
- **Google Maps:** https://maps.google.com/?cid=14552776841637425337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantic-arona.it.html

### 18. Hotel Concorde
- **id:** `3e3d0d41-b38b-4b46-bb62-3fa221fc3074`
- **source:** onboarding
- **slug:** `hotel-concorde-angera`
- **città:** Arona
- **indirizzo:** Via Verbano, 1, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concorde-angera
- **sito:** http://www.concordearona.com/
- **Google Maps:** https://maps.google.com/?cid=9624475177951207724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concorde-angera.it.html

### 19. Hotel Florida
- **id:** `0c90e7db-0d95-450c-a846-57e71b7d5243`
- **source:** onboarding
- **slug:** `hotel-florida-angera`
- **città:** Arona
- **indirizzo:** Piazza del Popolo, 32, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-florida-angera
- **sito:** https://hotel-florida.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=10686595230879222538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-florida-angera.it.html

### 20. Hotel Giardino
- **id:** `7fcb43e7-ef6e-472f-9930-6ab78ac17caf`
- **source:** onboarding
- **slug:** `hotel-giardino-angera`
- **città:** Arona
- **indirizzo:** Corso Repubblica, 1, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-angera
- **sito:** https://www.giardinoarona.com/
- **Google Maps:** https://maps.google.com/?cid=8711293075994763855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-angera.it.html

### 21. Hotel Spagna
- **id:** `73ee223e-bca5-4440-a52b-9b4c8636643b`
- **source:** onboarding
- **slug:** `hotel-spagna-arona`
- **città:** Arona
- **indirizzo:** Via S. Carlo, 8, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spagna-arona
- **sito:** http://albergospagna.it/
- **Google Maps:** https://maps.google.com/?cid=6846610873253144960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spagna-arona.it.html

### 22. Little Square Arona
- **id:** `b03e06e2-140b-4cf5-8bbc-1e7c597bed6b`
- **source:** onboarding
- **slug:** `little-square-arona-angera`
- **città:** Arona
- **indirizzo:** Via Giacomo Matteotti, 13, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/little-square-arona-angera
- **sito:** http://www.littlesquarearona.com/
- **Google Maps:** https://maps.google.com/?cid=17817649087314494791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/little-square-arona-angera.it.html

### 23. Ristorante San Carlo
- **id:** `32e2ae4b-4503-48be-9b58-a630f32d2e36`
- **source:** onboarding
- **slug:** `ristorante-san-carlo-angera`
- **città:** Arona
- **indirizzo:** Via Verbano, 4, 28041 Arona NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-san-carlo-angera
- **sito:** https://www.hotelristorantesancarlo.com/
- **Google Maps:** https://maps.google.com/?cid=6423954183303880717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-san-carlo-angera.it.html

### 24. Arosio Hotel
- **id:** `eb78323e-2b43-49c8-b1e7-88421f91d110`
- **source:** onboarding
- **slug:** `arosio-hotel-arosio`
- **città:** Arosio
- **indirizzo:** Via ai Colli, 1, 22060 Arosio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arosio-hotel-arosio
- **sito:** http://www.gruppoplinio.it/
- **Google Maps:** https://maps.google.com/?cid=1985285521319547427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arosio-hotel-arosio.it.html

### 25. Cascina Guasto
- **id:** `4b7054b3-8207-4e7c-8fee-34f6c9bb2ba3`
- **source:** onboarding
- **slug:** `cascina-guasto-arosio`
- **città:** Arosio
- **indirizzo:** Via Guasto, 1, 22060 Arosio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-guasto-arosio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2241672083092225751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-guasto-arosio.it.html

### 26. Trattoria da Santino
- **id:** `372f2a5c-3b35-4df8-8c4e-5aaff148755a`
- **source:** onboarding
- **slug:** `trattoria-da-santino-arosio`
- **città:** Arosio
- **indirizzo:** Cascina Incasate, 9, 22060 Incasate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-da-santino-arosio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14498009392637572426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-da-santino-arosio.it.html

### 27. B&B Sant'Agata - Sant' Agata de'Goti (BN)
- **id:** `730c57cc-a06f-496c-baf2-86481cf350cc`
- **source:** onboarding
- **slug:** `b-b-sant-agata-sant-agata-de-goti-bn-arpaia`
- **città:** Arpaia
- **indirizzo:** Via Martorano, 116, 82019 Sant'Agata Dé Goti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-agata-sant-agata-de-goti-bn-arpaia
- **sito:** http://bnb-santagata.com.es/
- **Google Maps:** https://maps.google.com/?cid=9599705745467474676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-agata-sant-agata-de-goti-bn-arpaia.it.html

### 28. Villa Agata
- **id:** `a2e8a797-8c30-4d6d-8e45-30803458a54c`
- **source:** onboarding
- **slug:** `villa-agata-arpaia`
- **città:** Arpaia
- **indirizzo:** Via Palata-Pompilio, 3, 82011 Cagni BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-agata-arpaia
- **sito:** https://www.facebook.com/Agatabeb
- **Google Maps:** https://maps.google.com/?cid=12500982526613288850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-agata-arpaia.it.html

### 29. Hotel Fontaine Bleu
- **id:** `ccd95d52-7b72-425a-8f90-700cb206f34b`
- **source:** onboarding
- **slug:** `hotel-fontaine-bleu-arpaise`
- **città:** Arpaise
- **indirizzo:** Contrada Iannassi, 82010 Iannassi-bosco Perrotta BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontaine-bleu-arpaise
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6265321472810596902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontaine-bleu-arpaise.it.html

### 30. Rossi&Nero Resort
- **id:** `68b36202-ebca-41c8-941e-98e92e65a2a9`
- **source:** onboarding
- **slug:** `rossi-nero-resort-altavilla-irpina`
- **città:** Arpaise
- **indirizzo:** Via Aria Miranda, 1, 82010 Arpaise BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rossi-nero-resort-altavilla-irpina
- **sito:** http://www.rossienero.com/
- **Google Maps:** https://maps.google.com/?cid=1860267031605423215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rossi-nero-resort-altavilla-irpina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
