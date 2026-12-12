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

## Batch 057 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. A'mantia Hotel
- **id:** `9e3c3114-80f9-4c30-a997-207e06cdc1fe`
- **source:** onboarding
- **slug:** `a-mantia-hotel-amantea`
- **città:** Amantea
- **indirizzo:** Via Salvo D'Acquisto, 14, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-mantia-hotel-amantea
- **sito:** https://checkstay.eu/amantia-hotel-amantea
- **Google Maps:** https://maps.google.com/?cid=5701642773116253033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-mantia-hotel-amantea.it.html

### 2. Agriturismo Bio il Mandorlo
- **id:** `520d60ec-85ea-4e61-9a9c-fe205a9edacb`
- **source:** onboarding
- **slug:** `agriturismo-bio-il-mandorlo-amantea`
- **città:** Amantea
- **indirizzo:** Località chiaie 55, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bio-il-mandorlo-amantea
- **sito:** http://www.agriturismobioilmandorlo.it/
- **Google Maps:** https://maps.google.com/?cid=15643155151107759649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bio-il-mandorlo-amantea.it.html

### 3. Albergo Ristorante La Scogliera
- **id:** `9727eef4-231b-4eb6-bd80-7c09b7ea73f0`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-scogliera-amantea`
- **città:** Amantea
- **indirizzo:** Contrada Coreca, 1, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-scogliera-amantea
- **sito:** https://hotel-ristorante-la-scogliera.com.es/
- **Google Maps:** https://maps.google.com/?cid=798274293289848685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-scogliera-amantea.it.html

### 4. APRILE Bed and Breakfast
- **id:** `bb8612b9-9571-440a-b0b8-0c0bfbba4af0`
- **source:** onboarding
- **slug:** `aprile-bed-and-breakfast-campora`
- **città:** Amantea
- **indirizzo:** Via Mercato, 4, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aprile-bed-and-breakfast-campora
- **sito:** https://checkstay.eu/aprile-bnb-amantea
- **Google Maps:** https://maps.google.com/?cid=17806668429451277166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aprile-bed-and-breakfast-campora.it.html

### 5. B&B “Alla Chiazzetta”
- **id:** `0633ab27-aec7-442d-b7d0-1e9882a41316`
- **source:** onboarding
- **slug:** `b-b-alla-chiazzetta-amantea`
- **città:** Amantea
- **indirizzo:** Via Cavour, Salita S. Francesco, 41, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-chiazzetta-amantea
- **sito:** https://bb-alla-chiazzetta.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=4128030722126860596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-chiazzetta-amantea.it.html

### 6. B&B Al Castello Amantea
- **id:** `32fafb63-8513-47e9-96b8-b9232f3dc240`
- **source:** onboarding
- **slug:** `b-b-al-castello-amantea-amantea`
- **città:** Amantea
- **indirizzo:** Via del Castello, 8, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castello-amantea-amantea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8384471530390898633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castello-amantea-amantea.it.html

### 7. B&B Dimora Dante
- **id:** `fd3d05bf-74ed-4df4-8b32-caee43bc82d6`
- **source:** onboarding
- **slug:** `b-b-dimora-dante-amantea`
- **città:** Amantea
- **indirizzo:** Sopportico Piazza, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-dante-amantea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15347343626828511101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-dante-amantea.it.html

### 8. B&B La Baia del Porto
- **id:** `15bfda2a-fe9e-440a-900c-8b685df0797e`
- **source:** onboarding
- **slug:** `b-b-la-baia-del-porto-campora`
- **città:** Amantea
- **indirizzo:** Variante SS18 n°11, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-baia-del-porto-campora
- **sito:** https://www.facebook.com/profile.php?id=100063700322278
- **Google Maps:** https://maps.google.com/?cid=15492317905763723230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-baia-del-porto-campora.it.html

### 9. Dimore Morelli Amantea
- **id:** `f363b32c-9cd9-4b8b-8355-a897c45e8545`
- **source:** onboarding
- **slug:** `dimore-morelli-amantea-amantea`
- **città:** Amantea
- **indirizzo:** Via Genova, 13, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-morelli-amantea-amantea
- **sito:** http://www.dimoremorelli.it/
- **Google Maps:** https://maps.google.com/?cid=16815673421367353520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-morelli-amantea-amantea.it.html

### 10. Grand Hotel La Tonnara
- **id:** `40017912-64d9-4eaf-b7fa-629460e685d3`
- **source:** onboarding
- **slug:** `grand-hotel-la-tonnara-amantea`
- **città:** Amantea
- **indirizzo:** Via Tonnara, 9, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-la-tonnara-amantea
- **sito:** http://www.latonnaragrandhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8833658434402051059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-la-tonnara-amantea.it.html

### 11. hotel delle canne
- **id:** `0ef843e6-f45f-4b87-8eda-b0ef25a196f9`
- **source:** onboarding
- **slug:** `hotel-delle-canne-amantea`
- **città:** Amantea
- **indirizzo:** Via Stromboli, 229, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-canne-amantea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15067875340540297937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-canne-amantea.it.html

### 12. Hotel la Principessa
- **id:** `07f0f1f9-8432-450e-b442-d37aa110fdab`
- **source:** onboarding
- **slug:** `hotel-la-principessa-amantea`
- **città:** Amantea
- **indirizzo:** SS 18 Tirrena Inferiore, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-principessa-amantea
- **sito:** http://www.hotellaprincipessa.it/
- **Google Maps:** https://maps.google.com/?cid=13589734282906848820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-principessa-amantea.it.html

### 13. Hotel santa maria
- **id:** `7796f6e6-ce1f-41e0-8a71-fddcd8698a94`
- **source:** onboarding
- **slug:** `hotel-santa-maria-amantea`
- **città:** Amantea
- **indirizzo:** SS 18 Tirrena Inferiore, 207, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-maria-amantea
- **sito:** https://www.hotelsantamariacalabria.it/
- **Google Maps:** https://maps.google.com/?cid=3757905259545848989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-maria-amantea.it.html

### 14. Il Borgo della Marinella
- **id:** `43699fb5-a5fd-4174-afd9-5935531591ec`
- **source:** onboarding
- **slug:** `il-borgo-della-marinella-amantea`
- **città:** Amantea
- **indirizzo:** Via Formiciche, 35, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-della-marinella-amantea
- **sito:** http://www.ilborgodellamarinella.it/
- **Google Maps:** https://maps.google.com/?cid=15730971223634775926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-della-marinella-amantea.it.html

### 15. La Perla Amantea - Rooms & Apartaments
- **id:** `47c03460-4a32-484f-89ed-afb93743ad77`
- **source:** onboarding
- **slug:** `la-perla-amantea-rooms-apartaments-amantea`
- **città:** Amantea
- **indirizzo:** Via Monte Bianco, 27, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perla-amantea-rooms-apartaments-amantea
- **sito:** https://laperlaamantea.it/
- **Google Maps:** https://maps.google.com/?cid=3520090398132707219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perla-amantea-rooms-apartaments-amantea.it.html

### 16. La Tonnara Hotel Ristorante
- **id:** `9cc89be8-3ae2-48ee-9883-0db0fc7c36f1`
- **source:** onboarding
- **slug:** `la-tonnara-hotel-ristorante-amantea`
- **città:** Amantea
- **indirizzo:** Via Tonnara, 13, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tonnara-hotel-ristorante-amantea
- **sito:** http://www.latonnara.it
- **Google Maps:** https://maps.google.com/?cid=9575204163996498980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tonnara-hotel-ristorante-amantea.it.html

### 17. Le Mandrelle Beach Resort
- **id:** `b99b50be-9e25-4e37-9848-86d23e21eb47`
- **source:** onboarding
- **slug:** `le-mandrelle-beach-resort-amantea`
- **città:** Amantea
- **indirizzo:** SS 18 Località Marinella Olivo, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-mandrelle-beach-resort-amantea
- **sito:** https://lemandrelle.it/
- **Google Maps:** https://maps.google.com/?cid=11529563264812327828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-mandrelle-beach-resort-amantea.it.html

### 18. Mediterraneo Palace Hotel
- **id:** `ba1b287e-7e98-4938-aebc-f06c64828255`
- **source:** onboarding
- **slug:** `mediterraneo-palace-hotel-amantea`
- **città:** Amantea
- **indirizzo:** Via Stromboli, 79, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mediterraneo-palace-hotel-amantea
- **sito:** https://www.mediterraneopalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=6597587875953054462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mediterraneo-palace-hotel-amantea.it.html

### 19. Park Hotel Tyrrenian
- **id:** `25304557-cd52-4040-b972-a2bdc6b97576`
- **source:** onboarding
- **slug:** `park-hotel-tyrrenian-amantea`
- **città:** Amantea
- **indirizzo:** SS 18 Tirrena Inferiore, 227, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-tyrrenian-amantea
- **sito:** http://www.tyrrenian.it/
- **Google Maps:** https://maps.google.com/?cid=8259693497396301819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-tyrrenian-amantea.it.html

### 20. Ristorante Albergo Le Clarisse - Hotel 4 Stelle - Amantea (CS)
- **id:** `fefa003e-0450-4c14-9581-c1d42cdae49d`
- **source:** onboarding
- **slug:** `ristorante-albergo-le-clarisse-hotel-4-stelle-am-amantea`
- **città:** Amantea
- **indirizzo:** Via Indipendenza, 27, 87032 Amantea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-le-clarisse-hotel-4-stelle-am-amantea
- **sito:** http://www.palazzodelleclarisse.com/
- **Google Maps:** https://maps.google.com/?cid=10616189583720614016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-le-clarisse-hotel-4-stelle-am-amantea.it.html

### 21. Affittacamere Ai Crocus
- **id:** `33e89c69-d828-41d9-b053-4e96d01f84d6`
- **source:** onboarding
- **slug:** `affittacamere-ai-crocus-amaro`
- **città:** Amaro
- **indirizzo:** Via della Fontana, 21, 33020 Cesclans UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ai-crocus-amaro
- **sito:** https://affittacamere-ai-crocus.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5834020240210893877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ai-crocus-amaro.it.html

### 22. Alma Living Hotel al Girarrosto
- **id:** `3c8e2622-733a-4729-ae11-bb8a6488799f`
- **source:** onboarding
- **slug:** `alma-living-hotel-al-girarrosto-amaro`
- **città:** Amaro
- **indirizzo:** Via Pontebbana, 74/2, 33010 Carnia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-living-hotel-al-girarrosto-amaro
- **sito:** http://www.almalivinghotel.it/
- **Google Maps:** https://maps.google.com/?cid=14486706869446472744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-living-hotel-al-girarrosto-amaro.it.html

### 23. Casa delle Risorgive
- **id:** `fa9b9e31-b115-4f48-a595-eaac1c9a7de9`
- **source:** onboarding
- **slug:** `casa-delle-risorgive-amaro`
- **città:** Amaro
- **indirizzo:** 33010 Portis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-risorgive-amaro
- **sito:** https://travelandstay.eu/casa-delle-risorgive/
- **Google Maps:** https://maps.google.com/?cid=7878676070310895974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-risorgive-amaro.it.html

### 24. Hotel Ristorante Carnia
- **id:** `9aca3d26-7ba1-4bb7-990f-c682f03f4349`
- **source:** onboarding
- **slug:** `hotel-ristorante-carnia-amaro`
- **città:** Amaro
- **indirizzo:** Via Canal Ferro, 28, 33010 Stazione Carnia, Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-carnia-amaro
- **sito:** http://www.hotelcarnia.it/
- **Google Maps:** https://maps.google.com/?cid=7022869287860269425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-carnia-amaro.it.html

### 25. Hotel Willy - Taverna, Pizzeria, Ristorante
- **id:** `90e32339-a598-4934-ae80-100cc3704a58`
- **source:** onboarding
- **slug:** `hotel-willy-taverna-pizzeria-ristorante-amaro`
- **città:** Amaro
- **indirizzo:** Via Bariglaria, 164, 33013 Gemona UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-willy-taverna-pizzeria-ristorante-amaro
- **sito:** http://www.hotelwilly.com/
- **Google Maps:** https://maps.google.com/?cid=2087305068570380369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-willy-taverna-pizzeria-ristorante-amaro.it.html

### 26. Grand hotel Catanzaro Best Western
- **id:** `12d6f357-ce6c-4c81-8b99-8bf9b5d35737`
- **source:** onboarding
- **slug:** `grand-hotel-catanzaro-best-western-amaroni`
- **città:** Amaroni
- **indirizzo:** Contrada Difesa, Via Carrera, 7, 88050 Caraffa di Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-catanzaro-best-western-amaroni
- **sito:** https://www.grandhotelcatanzaro.it/
- **Google Maps:** https://maps.google.com/?cid=12505539183826904579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-catanzaro-best-western-amaroni.it.html

### 27. Hotel Club Poseidon
- **id:** `fe5a82bc-e333-4051-bb87-c632bfa91880`
- **source:** onboarding
- **slug:** `hotel-club-poseidon-amaroni`
- **città:** Amaroni
- **indirizzo:** Via Lido, 12, 88069 Stalettì CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-poseidon-amaroni
- **sito:** https://www.hotelresidenceposeidon.net/
- **Google Maps:** https://maps.google.com/?cid=4272873412332326118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-poseidon-amaroni.it.html

### 28. Hotel Conca D' Oro
- **id:** `d681a2a8-c914-4469-a49f-8adfd9c40e43`
- **source:** onboarding
- **slug:** `hotel-conca-d-oro-amaroni`
- **città:** Amaroni
- **indirizzo:** Via Conca d'Oro, 2/A, 88071 Copanello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-conca-d-oro-amaroni
- **sito:** http://www.hotelconcadoro.org/
- **Google Maps:** https://maps.google.com/?cid=1017704541094990719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-conca-d-oro-amaroni.it.html

### 29. Hotel Residence Pegaso
- **id:** `4952c6a3-c46b-432e-a518-b8a6ea770b1d`
- **source:** onboarding
- **slug:** `hotel-residence-pegaso-amaroni`
- **città:** Amaroni
- **indirizzo:** Via Enrico Berlinguer, 13, 88060 Montepaone Lido CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-pegaso-amaroni
- **sito:** https://www.hotelscheck-in.com/pegasohotelresidence/it/
- **Google Maps:** https://maps.google.com/?cid=6217540125010181909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-pegaso-amaroni.it.html

### 30. Hotel Ristorante Il Gabbiano
- **id:** `e331b304-abbc-455e-a3bb-fdd699282e21`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-gabbiano-amaroni`
- **città:** Amaroni
- **indirizzo:** Via Lido, 8, info@hotelilgabbiano.it, 88071 Copanello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-gabbiano-amaroni
- **sito:** http://www.hotelilgabbiano.it/
- **Google Maps:** https://maps.google.com/?cid=1773689871176863270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-gabbiano-amaroni.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
