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

## Batch 603 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. The View Luxury Apartments Taormina
- **id:** `83a42658-6c25-4582-a331-17c0b8cbd4b1`
- **source:** onboarding
- **slug:** `the-view-luxury-apartments-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Leonardo Da Vinci, 97c, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-view-luxury-apartments-taormina-taormina
- **sito:** https://theviewtaormina.it/
- **Google Maps:** https://maps.google.com/?cid=9153867749124446812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-view-luxury-apartments-taormina-taormina.it.html

### 2. U Palmentu
- **id:** `4f5f61ce-2fe7-4030-92a8-637ee03f30d5`
- **source:** onboarding
- **slug:** `u-palmentu-taormina`
- **città:** Taormina
- **indirizzo:** Tra l'Hotel Sole Castello e il Ristorante Al Saraceno, Via Madonna della Rocca, 14, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/u-palmentu-taormina
- **sito:** http://www.bbpalmentu.com/
- **Google Maps:** https://maps.google.com/?cid=15622931293218677705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/u-palmentu-taormina.it.html

### 3. Villa Le Terrazze Charming Rooms
- **id:** `799a0755-d5eb-478d-abdb-2587eecfd24a`
- **source:** onboarding
- **slug:** `villa-le-terrazze-charming-rooms-taormina`
- **città:** Taormina
- **indirizzo:** Via Leonardo Da Vinci, 71, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-terrazze-charming-rooms-taormina
- **sito:** https://villaleterrazzetaormina.com/
- **Google Maps:** https://maps.google.com/?cid=12072267725578933650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-terrazze-charming-rooms-taormina.it.html

### 4. Villa Mabel Boutique Hotel
- **id:** `4e9f9a5e-8698-4bf2-adc6-a1466833d5a3`
- **source:** onboarding
- **slug:** `villa-mabel-boutique-hotel-taormina`
- **città:** Taormina
- **indirizzo:** Salita Acropoli, 11, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mabel-boutique-hotel-taormina
- **sito:** https://villamabel.com/
- **Google Maps:** https://maps.google.com/?cid=303147204780155303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mabel-boutique-hotel-taormina.it.html

### 5. Agriturismo Nociquerceto
- **id:** `12982229-283e-4186-bb9c-0c041e9c313b`
- **source:** onboarding
- **slug:** `agriturismo-nociquerceto-tarano`
- **città:** Tarano
- **indirizzo:** Contrada Noci Querceto, 02040 Tarano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nociquerceto-tarano
- **sito:** http://www.nociquerceto.com/
- **Google Maps:** https://maps.google.com/?cid=7587545940552437314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nociquerceto-tarano.it.html

### 6. Relais Borgo Gentile
- **id:** `1a0e0a98-8331-4eae-848c-57a2829ddd89`
- **source:** onboarding
- **slug:** `relais-borgo-gentile-tarano`
- **città:** Tarano
- **indirizzo:** Via dei tre colli SP, 53/N. 8, 02040 Tarano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-borgo-gentile-tarano
- **sito:** http://www.relaisborgogentile.it/
- **Google Maps:** https://maps.google.com/?cid=970933147306681066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-borgo-gentile-tarano.it.html

### 7. B&B Tre Fiori
- **id:** `77e2e157-cbf9-42e0-9a4c-39bfddfdd9dc`
- **source:** onboarding
- **slug:** `b-b-tre-fiori-taranta-peligna`
- **città:** Taranta Peligna
- **indirizzo:** V. Castello, 2, 66018 Taranta Peligna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tre-fiori-taranta-peligna
- **sito:** http://www.bbtrefiori.it/
- **Google Maps:** https://maps.google.com/?cid=7550417823231732825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tre-fiori-taranta-peligna.it.html

### 8. Ara Solis Hotel
- **id:** `b079cb20-d83c-4d0b-a2bd-ffdc03e26b03`
- **source:** onboarding
- **slug:** `ara-solis-hotel-taranto`
- **città:** Taranto
- **indirizzo:** Via Calata Penna Dritta, 2, 74123 Taranto TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ara-solis-hotel-taranto
- **sito:** http://www.arasolishotel.com/
- **Google Maps:** https://maps.google.com/?cid=5764294497710937637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ara-solis-hotel-taranto.it.html

### 9. Albergo Centrale
- **id:** `756a3f4f-fbe2-4b0b-9781-a137a9d4b7e0`
- **source:** onboarding
- **slug:** `albergo-centrale-tarcento`
- **città:** Tarcento
- **indirizzo:** Via Giuseppe Garibaldi, 1, 33017 Tarcento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centrale-tarcento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12032349907760892450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centrale-tarcento.it.html

### 10. B&B Scaccia Pensieri
- **id:** `cc6b1970-651a-4f97-881e-6caba0d8841a`
- **source:** onboarding
- **slug:** `b-b-scaccia-pensieri-tarcento`
- **città:** Tarcento
- **indirizzo:** Via Angelo Angeli, 128, 33017 Tarcento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-scaccia-pensieri-tarcento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3940516656169882166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-scaccia-pensieri-tarcento.it.html

### 11. Hotel Al Tarcentino
- **id:** `a0f0625d-7fc8-4839-a9a7-86f1e4071619`
- **source:** onboarding
- **slug:** `hotel-al-tarcentino-tarcento`
- **città:** Tarcento
- **indirizzo:** Via Dante Alighieri, 18, 33017 Tarcento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-tarcentino-tarcento
- **sito:** http://www.altarcentino.com/
- **Google Maps:** https://maps.google.com/?cid=10823700077709196979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-tarcentino-tarcento.it.html

### 12. bed and breakfast Casale Fernando
- **id:** `64fae6ff-7f30-4515-9484-963484c66c11`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casale-fernando-allumiere`
- **città:** Tarquinia
- **indirizzo:** Località Pianbovaro, snc, 01016 Tarquinia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casale-fernando-allumiere
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11906661696117187036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casale-fernando-allumiere.it.html

### 13. Locanda Villa Naumanni
- **id:** `2866ecd8-8fb7-44e8-9bea-d90255bf6725`
- **source:** onboarding
- **slug:** `locanda-villa-naumanni-allumiere`
- **città:** Tarquinia
- **indirizzo:** SP Valle del Mignone snc, 01016 Tarquinia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-villa-naumanni-allumiere
- **sito:** https://villanaumanni.it/
- **Google Maps:** https://maps.google.com/?cid=1733559556357299947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-villa-naumanni-allumiere.it.html

### 14. Antico Borgo B&B
- **id:** `3e4dbb59-ba25-4acb-921e-9aeb58df44c6`
- **source:** onboarding
- **slug:** `antico-borgo-b-b-tarsia`
- **città:** Tarsia
- **indirizzo:** Via Olivella, 122, 87040 Tarsia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-b-b-tarsia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2945192281010292632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-b-b-tarsia.it.html

### 15. Hotel Ferramonti
- **id:** `f9a16489-0cd9-416a-bd6c-b51cf4208797`
- **source:** onboarding
- **slug:** `hotel-ferramonti-tarsia`
- **città:** Tarsia
- **indirizzo:** Contrada Ferramonti, 32, 87040 Tarsia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferramonti-tarsia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6009627420938607135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferramonti-tarsia.it.html

### 16. Hotel Toscano
- **id:** `e1437966-3264-4eb0-a769-2cc50fe49e2e`
- **source:** onboarding
- **slug:** `hotel-toscano-tarsia`
- **città:** Tarsia
- **indirizzo:** Contrada Canna, 29, 87040 Tarsia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-toscano-tarsia
- **sito:** http://www.hoteltoscano.com/
- **Google Maps:** https://maps.google.com/?cid=10654611186216484598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-toscano-tarsia.it.html

### 17. Albergo Ristorante VALLUNGA - NEGOZIO ALIMENTARI E PRODOTTI TIPICI
- **id:** `18cf5af2-955d-4f6e-91da-558d7e159cfb`
- **source:** onboarding
- **slug:** `albergo-ristorante-vallunga-negozio-alimentari-e-tartano`
- **città:** Tartano
- **indirizzo:** Via Roma, 12, 23010 Tartano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-vallunga-negozio-alimentari-e-tartano
- **sito:** https://www.hotelvallunga.it/
- **Google Maps:** https://maps.google.com/?cid=1736630635161226344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-vallunga-negozio-alimentari-e-tartano.it.html

### 18. LA VIGNA FIORITA
- **id:** `39d22f78-5617-4583-8888-0ac391ca0ed5`
- **source:** onboarding
- **slug:** `la-vigna-fiorita-tarzo`
- **città:** Tarzo
- **indirizzo:** Via Col de Mar, 8, 31020 Tarzo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigna-fiorita-tarzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10235984025292788399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigna-fiorita-tarzo.it.html

### 19. Stanze Don Gesualdo Alloggio Turistico
- **id:** `2d06c76a-2541-4b5e-86a0-ffaa922327c2`
- **source:** onboarding
- **slug:** `stanze-don-gesualdo-alloggio-turistico-taurasi`
- **città:** Taurasi
- **indirizzo:** Via Italia, 8, 83030 Taurasi AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanze-don-gesualdo-alloggio-turistico-taurasi
- **sito:** https://stayoly.eu/stanze-don-gesualdo-alloggio-turistico-taurasi/
- **Google Maps:** https://maps.google.com/?cid=6441508514431621198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanze-don-gesualdo-alloggio-turistico-taurasi.it.html

### 20. B&B Bed and breakfast Campo Sportivo
- **id:** `b3c0b6b7-a211-4b2f-9226-73e64d12eeb4`
- **source:** onboarding
- **slug:** `b-b-bed-and-breakfast-campo-sportivo-taurianova`
- **città:** Taurianova
- **indirizzo:** V. Giacomo Matteotti, 27, 89029 Taurianova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bed-and-breakfast-campo-sportivo-taurianova
- **sito:** https://www.bebcamposportivo.it/
- **Google Maps:** https://maps.google.com/?cid=6718451802679850792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bed-and-breakfast-campo-sportivo-taurianova.it.html

### 21. Albergo Ristorante Pizzeria Al Parco
- **id:** `7382befe-0f37-464c-8ea2-3fc9b5364ab9`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-al-parco-tavagnacco`
- **città:** Tavagnacco
- **indirizzo:** Piazza B. di Prampero, 1, 33010 Tavagnacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-al-parco-tavagnacco
- **sito:** https://albergo-al-parco.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=13816896225391104838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-al-parco-tavagnacco.it.html

### 22. Meditur Hotel Udine Nord
- **id:** `7176e722-e1c6-4333-acea-3a7a754e3f09`
- **source:** onboarding
- **slug:** `meditur-hotel-udine-nord-tavagnacco`
- **città:** Tavagnacco
- **indirizzo:** Via Alpe Adria, 10, 33010 Tavagnacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meditur-hotel-udine-nord-tavagnacco
- **sito:** http://www.hoteludinenord.it/
- **Google Maps:** https://maps.google.com/?cid=15325506052851766447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meditur-hotel-udine-nord-tavagnacco.it.html

### 23. Agriturismo Rosita
- **id:** `b8c3c563-608d-47c3-9432-695f8750d66b`
- **source:** onboarding
- **slug:** `agriturismo-rosita-tavazzano-con-villavesco`
- **città:** Tavazzano con Villavesco
- **indirizzo:** Via XX Settembre, nr.11, 26838 Tavazzano con Villavesco LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rosita-tavazzano-con-villavesco
- **sito:** http://www.agriturismorosita.it/
- **Google Maps:** https://maps.google.com/?cid=14333343001720401307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rosita-tavazzano-con-villavesco.it.html

### 24. Air Bag
- **id:** `c32c8743-fb02-4da4-8546-fe838399a949`
- **source:** onboarding
- **slug:** `air-bag-tavazzano-con-villavesco`
- **città:** Tavazzano con Villavesco
- **indirizzo:** SS 9 Via Emilia, 26838 Tavazzano con Villavesco LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/air-bag-tavazzano-con-villavesco
- **sito:** http://www.hotelmotelairbag.it/
- **Google Maps:** https://maps.google.com/?cid=823901910256852615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/air-bag-tavazzano-con-villavesco.it.html

### 25. Hotel San Giorgio Lodi
- **id:** `ca835e2a-4b99-4675-a0be-3fc81ea39d21`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-lodi-tavazzano-con-villavesco`
- **città:** Tavazzano con Villavesco
- **indirizzo:** Strada Statale 9 Via Emilia, 58, 26838 Tavazzano con Villavesco LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-lodi-tavazzano-con-villavesco
- **sito:** https://hotelsangiorgio.lodi.it/
- **Google Maps:** https://maps.google.com/?cid=1491854241223541581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-lodi-tavazzano-con-villavesco.it.html

### 26. Albergo della Posta - Sila Wellness Hotel
- **id:** `ac405709-6f62-4149-817a-17ca6994fdcd`
- **source:** onboarding
- **slug:** `albergo-della-posta-sila-wellness-hotel-taverna`
- **città:** Taverna
- **indirizzo:** Via Eugenio Mancuso, 93/b, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-posta-sila-wellness-hotel-taverna
- **sito:** http://www.albergodellaposta.net/
- **Google Maps:** https://maps.google.com/?cid=11759941791204531601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-posta-sila-wellness-hotel-taverna.it.html

### 27. Chalet Lago
- **id:** `00a7a168-f879-4adf-a3ae-632291a31ab0`
- **source:** onboarding
- **slug:** `chalet-lago-bianchi`
- **città:** Taverna
- **indirizzo:** Località Carbonello All'interno del Sila Science Park 88055, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-lago-bianchi
- **sito:** https://tripit.cyou/chalet-lago-983n49
- **Google Maps:** https://maps.google.com/?cid=17208365794356036087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-lago-bianchi.it.html

### 28. Il Bivacco del Parco Sport Hotel & Residence
- **id:** `5c4e7d0b-98ff-4935-bc18-78f30aef444a`
- **source:** onboarding
- **slug:** `il-bivacco-del-parco-sport-hotel-residence-taverna`
- **città:** Taverna
- **indirizzo:** Via Eugenio Mancuso, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bivacco-del-parco-sport-hotel-residence-taverna
- **sito:** http://www.ilbivaccodelparco.it/
- **Google Maps:** https://maps.google.com/?cid=16460818949313158229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bivacco-del-parco-sport-hotel-residence-taverna.it.html

### 29. Il Semaforo Sila
- **id:** `e88fe690-aa18-48e4-bb3a-817987e476a1`
- **source:** onboarding
- **slug:** `il-semaforo-sila-taverna`
- **città:** Taverna
- **indirizzo:** Località Pantane, 13, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-semaforo-sila-taverna
- **sito:** https://ilsemaforosila.it/
- **Google Maps:** https://maps.google.com/?cid=8786580305267237306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-semaforo-sila-taverna.it.html

### 30. La Taverna Ristorante B&B
- **id:** `c7d3f7f9-7c6a-44ab-91aa-2164e9f16610`
- **source:** onboarding
- **slug:** `la-taverna-ristorante-b-b-campodimele`
- **città:** Taverna
- **indirizzo:** SR82, 29, 04020 Taverna LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-taverna-ristorante-b-b-campodimele
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9713919711321289186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-taverna-ristorante-b-b-campodimele.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
