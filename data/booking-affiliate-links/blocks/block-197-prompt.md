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

## Batch 197 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Al Portico
- **id:** `48e7180a-a6e9-43d0-90a0-e96c7c5b69cb`
- **source:** onboarding
- **slug:** `b-b-al-portico-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Località Pialdier, 101, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-portico-borgo-valbelluna
- **sito:** https://beb.it/bebalportico
- **Google Maps:** https://maps.google.com/?cid=11636018639267766584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-portico-borgo-valbelluna.it.html

### 2. B&B AL VECCHIO CARPINO
- **id:** `1b051aca-2703-4a4e-b794-7a3657498f61`
- **source:** onboarding
- **slug:** `b-b-al-vecchio-carpino-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Farra, 9, 32026 Mel BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vecchio-carpino-borgo-valbelluna
- **sito:** https://alvecchiocarpino.com/
- **Google Maps:** https://maps.google.com/?cid=2520157674879632991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vecchio-carpino-borgo-valbelluna.it.html

### 3. b&b alla Lanterna
- **id:** `58efc350-3f00-4135-a815-655794ed43c9`
- **source:** onboarding
- **slug:** `b-b-alla-lanterna-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Frazione Casteldardo, 50A Trichiana, 32026 Niccia BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-lanterna-borgo-valbelluna
- **sito:** https://www.allalanterna.it/
- **Google Maps:** https://maps.google.com/?cid=11092537517862979938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-lanterna-borgo-valbelluna.it.html

### 4. B&B CasaVerde Belluno
- **id:** `0f210095-d554-475f-b972-84418bdd416c`
- **source:** onboarding
- **slug:** `b-b-casaverde-belluno-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Rive di Villa, 37, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casaverde-belluno-borgo-valbelluna
- **sito:** https://casaverdebelluno.wixsite.com/info
- **Google Maps:** https://maps.google.com/?cid=16306530706829510819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casaverde-belluno-borgo-valbelluna.it.html

### 5. Bed and Breakfast la Colombera
- **id:** `d4dcfff3-f1bb-4fc8-8e74-0e7d02f06720`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-colombera-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Frontin, 116/A, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-colombera-borgo-valbelluna
- **sito:** http://www.bblacolomberatrichiana.it/
- **Google Maps:** https://maps.google.com/?cid=16220629824255740919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-colombera-borgo-valbelluna.it.html

### 6. Casa Rosetta
- **id:** `57185bf1-2631-47e1-8bd3-b19de458439c`
- **source:** onboarding
- **slug:** `casa-rosetta-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Rive di Villa, 62, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-rosetta-borgo-valbelluna
- **sito:** https://hotelstays.eu/casa-rosetta-mel-italy
- **Google Maps:** https://maps.google.com/?cid=16925603266494125600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-rosetta-borgo-valbelluna.it.html

### 7. Hotel Ristorante Pizzeria Al Cavallino Rosso
- **id:** `b49348bf-d0f1-4039-a1a7-c590de2836a8`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-al-cavallino-rosso-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Bardies, 65, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-al-cavallino-rosso-borgo-valbelluna
- **sito:** http://www.hotelcavallinorosso.it/
- **Google Maps:** https://maps.google.com/?cid=11769843639154158580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-al-cavallino-rosso-borgo-valbelluna.it.html

### 8. Il Fontego - B&B
- **id:** `a562e716-f630-4221-aa20-5951a7e7ef53`
- **source:** onboarding
- **slug:** `il-fontego-b-b-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Corso 31 Ottobre, 6d, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fontego-b-b-borgo-valbelluna
- **sito:** http://www.dimoredolomiti.it/dimore-storiche/il-fontego
- **Google Maps:** https://maps.google.com/?cid=14955435636572791383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fontego-b-b-borgo-valbelluna.it.html

### 9. La Polluce bed and breakfast
- **id:** `deb9310b-1f4c-404f-9ac7-04cf6c0cf382`
- **source:** onboarding
- **slug:** `la-polluce-bed-and-breakfast-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via, Località Confos, 79, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-polluce-bed-and-breakfast-borgo-valbelluna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5606533659075210400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-polluce-bed-and-breakfast-borgo-valbelluna.it.html

### 10. Panorama Dolomiti
- **id:** `be41ccef-1050-4418-bce1-db60dfe32af7`
- **source:** onboarding
- **slug:** `panorama-dolomiti-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Galliano, 9, 32026 Mel BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panorama-dolomiti-borgo-valbelluna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12716642461968867941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panorama-dolomiti-borgo-valbelluna.it.html

### 11. Relais Poggio Pagnan Agriturismo 5 Girasoli
- **id:** `b85704eb-9678-47f5-a25b-2d8eaea0dbe7`
- **source:** onboarding
- **slug:** `relais-poggio-pagnan-agriturismo-5-girasoli-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Zottier, 35, 32026 Zottier BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-poggio-pagnan-agriturismo-5-girasoli-borgo-valbelluna
- **sito:** https://www.poggiopagnan.it/gli-alloggi/relais/
- **Google Maps:** https://maps.google.com/?cid=3006397280672373620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-poggio-pagnan-agriturismo-5-girasoli-borgo-valbelluna.it.html

### 12. Agritur Maso Valli
- **id:** `e266dd77-d6a6-4b81-9773-6f44ac7a8572`
- **source:** onboarding
- **slug:** `agritur-maso-valli-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Via Per Telve, 3, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-maso-valli-borgo-valsugana
- **sito:** https://www.masovalli.it/
- **Google Maps:** https://maps.google.com/?cid=378496152281773411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-maso-valli-borgo-valsugana.it.html

### 13. B&B AL GATTO NERO
- **id:** `abf5f10a-61f0-4612-939e-ae2a64f021b8`
- **source:** onboarding
- **slug:** `b-b-al-gatto-nero-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Via Mazzini, 6, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-gatto-nero-borgo-valsugana
- **sito:** https://bb-al-gatto-nero.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=4247631661209409797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-gatto-nero-borgo-valsugana.it.html

### 14. B&B Piagaro Borgo Valsugana
- **id:** `d0337e5b-87c8-4e2a-ba64-72bc2b0b4d10`
- **source:** onboarding
- **slug:** `b-b-piagaro-borgo-valsugana-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Località Piagaro, 1, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piagaro-borgo-valsugana-borgo-valsugana
- **sito:** http://bandbpiagaro.it/
- **Google Maps:** https://maps.google.com/?cid=6936432655687559958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piagaro-borgo-valsugana-borgo-valsugana.it.html

### 15. La Tana del Lupo
- **id:** `40a0aabf-997c-4b95-9ce7-18eed0e24e2f`
- **source:** onboarding
- **slug:** `la-tana-del-lupo-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** V. Fonde, n. 30, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-lupo-borgo-valsugana
- **sito:** http://latanadellupobb.it/
- **Google Maps:** https://maps.google.com/?cid=5373700584894473224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-lupo-borgo-valsugana.it.html

### 16. La Villa degli Orti
- **id:** `b4a1e4b7-91ee-4eb4-8271-a90c3ec02b4d`
- **source:** onboarding
- **slug:** `la-villa-degli-orti-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Via per Torcegno, 05, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-degli-orti-borgo-valsugana
- **sito:** http://www.lavilladegliorti.it/
- **Google Maps:** https://maps.google.com/?cid=10778873262019095736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-degli-orti-borgo-valsugana.it.html

### 17. Locanda in Borgo Garni&Wellness
- **id:** `80c824dc-a523-4def-a986-dac8a07f13fc`
- **source:** onboarding
- **slug:** `locanda-in-borgo-garni-wellness-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Corso Ausugum, 90, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-in-borgo-garni-wellness-borgo-valsugana
- **sito:** http://www.locandainborgo.it/
- **Google Maps:** https://maps.google.com/?cid=13850880725092972957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-in-borgo-garni-wellness-borgo-valsugana.it.html

### 18. Ostello Sportivo di Borgo Valsugana
- **id:** `18299cf9-451f-432a-889a-57d2a6ab4586`
- **source:** onboarding
- **slug:** `ostello-sportivo-di-borgo-valsugana-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Via Piccola, 31, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-sportivo-di-borgo-valsugana-borgo-valsugana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12781506137109900816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-sportivo-di-borgo-valsugana-borgo-valsugana.it.html

### 19. San Giorgio Affittacamere Rent a Room
- **id:** `7cd21ff3-f292-43d8-bed5-39493b7ba27b`
- **source:** onboarding
- **slug:** `san-giorgio-affittacamere-rent-a-room-borgo-valsugana`
- **città:** Borgo Valsugana
- **indirizzo:** Via Fratelli, 6, 38051 Borgo Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giorgio-affittacamere-rent-a-room-borgo-valsugana
- **sito:** https://www.sangiorgiovalsuganarooms.it/
- **Google Maps:** https://maps.google.com/?cid=1938040766667869351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giorgio-affittacamere-rent-a-room-borgo-valsugana.it.html

### 20. Albergo-Ristorante"Parco alle Noci"tra la Cascata delle Marmore,Labro e valle Santa di S Francesco
- **id:** `5ebf1da1-1d2a-4438-be9a-4240ab51b795`
- **source:** onboarding
- **slug:** `albergo-ristorante-parco-alle-noci-tra-la-cascat-borgo-velino`
- **città:** Borgo Velino
- **indirizzo:** Via S. Susanna, 21, 02010 Piedicolle RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-parco-alle-noci-tra-la-cascat-borgo-velino
- **sito:** https://www.parcoallenoci.it/
- **Google Maps:** https://maps.google.com/?cid=2218045152326098470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-parco-alle-noci-tra-la-cascat-borgo-velino.it.html

### 21. Hotel Ristorante Da Valerio
- **id:** `41f83748-e4e4-45d9-8eef-20e272879490`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-valerio-borgo-velino`
- **città:** Borgo Velino
- **indirizzo:** Via Salaria per Roma, 4, 02015 Santa Rufina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-valerio-borgo-velino
- **sito:** https://www.davalerio.it/
- **Google Maps:** https://maps.google.com/?cid=8162309511057257221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-valerio-borgo-velino.it.html

### 22. Agriturismo Cascina Margherita
- **id:** `eed6ac46-b022-44f4-9f0f-cf08d48bb9fb`
- **source:** onboarding
- **slug:** `agriturismo-cascina-margherita-borgo-vercelli`
- **città:** Borgo Vercelli
- **indirizzo:** Cascina Margherita, 3, 28060 Ponzana NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-margherita-borgo-vercelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15366156741367080887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-margherita-borgo-vercelli.it.html

### 23. Affittacamere Ca’ Biscòtt
- **id:** `515706d2-cd63-4f6d-b4e1-aeaff85c5dc0`
- **source:** onboarding
- **slug:** `affittacamere-ca-biscott-casalmoro`
- **città:** Borgo Virgilio
- **indirizzo:** Via San Cataldo, 97, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ca-biscott-casalmoro
- **sito:** https://beb.it/cabiscott/it/
- **Google Maps:** https://maps.google.com/?cid=13190253164159824180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ca-biscott-casalmoro.it.html

### 24. b&b Douce france
- **id:** `771e954c-6216-48fb-9c7c-680741edc865`
- **source:** onboarding
- **slug:** `b-b-douce-france-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via B. Buozzi, 7, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-douce-france-borgo-virgilio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7152723435095399513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-douce-france-borgo-virgilio.it.html

### 25. B&B Emozioni e Relax
- **id:** `b552237b-7a9f-479d-9497-b537db5e4457`
- **source:** onboarding
- **slug:** `b-b-emozioni-e-relax-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via Parma, 48, 46034 Pietole MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-emozioni-e-relax-borgo-virgilio
- **sito:** https://bb-emozioni-e-relax.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=9833745190416537650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-emozioni-e-relax-borgo-virgilio.it.html

### 26. B&B Giaciglio di Virgilio
- **id:** `05fc74ad-ba9a-4403-a9f1-1003db414323`
- **source:** onboarding
- **slug:** `b-b-giaciglio-di-virgilio-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** di Virgilio, Via Cesare Battisti, 5, 46034 Cerese MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giaciglio-di-virgilio-borgo-virgilio
- **sito:** http://www.bebvirgilio.it/
- **Google Maps:** https://maps.google.com/?cid=2239136029527960612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giaciglio-di-virgilio-borgo-virgilio.it.html

### 27. B&B HOTEL Mantova Cristallo
- **id:** `fcef5164-2efc-45da-abbe-2b0de8496249`
- **source:** onboarding
- **slug:** `b-b-hotel-mantova-cristallo-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via Cisa, 1/e, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-mantova-cristallo-borgo-virgilio
- **sito:** https://www.hotel-bb.com/it/hotel/mantova-cristallo
- **Google Maps:** https://maps.google.com/?cid=14253371468850196556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-mantova-cristallo-borgo-virgilio.it.html

### 28. B&B Il Martin Pescatore
- **id:** `b89be40f-b9ea-45fb-9bc5-719417d6d1ee`
- **source:** onboarding
- **slug:** `b-b-il-martin-pescatore-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via Virgiliana, 89, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-martin-pescatore-borgo-virgilio
- **sito:** http://www.bandbilmartinpescatore.it/
- **Google Maps:** https://maps.google.com/?cid=2593687585199331749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-martin-pescatore-borgo-virgilio.it.html

### 29. B&B La Dimora delle calendule
- **id:** `7d82ac7e-2398-4c36-bc48-cab48a04bcd0`
- **source:** onboarding
- **slug:** `b-b-la-dimora-delle-calendule-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via T.Tasso,14 Cerese di, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-delle-calendule-borgo-virgilio
- **sito:** http://www.ladimoradellecalendule.it/
- **Google Maps:** https://maps.google.com/?cid=17382458592749873350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-delle-calendule-borgo-virgilio.it.html

### 30. B&B Parco del Mincio
- **id:** `ba678eb9-e7e4-462b-8fc4-bbd47c3353fb`
- **source:** onboarding
- **slug:** `b-b-parco-del-mincio-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Strada del Corriere, 19, 46034 Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-parco-del-mincio-borgo-virgilio
- **sito:** https://bebparcodelmincio.icalu.com/
- **Google Maps:** https://maps.google.com/?cid=15970985287246482203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-parco-del-mincio-borgo-virgilio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
