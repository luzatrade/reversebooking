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

## Batch 342 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Romeo
- **id:** `68712abc-986e-41fd-9f6e-ef2dfaa53d83`
- **source:** onboarding
- **slug:** `hotel-villa-romeo-catania`
- **città:** Catania
- **indirizzo:** Via Platamone, 8, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-romeo-catania
- **sito:** http://www.hotelvillaromeo.it/
- **Google Maps:** https://maps.google.com/?cid=1565199076428444857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-romeo-catania.it.html

### 2. Il Principe Hotel
- **id:** `cfa16d2f-db22-495e-a93d-dbf3988ef128`
- **source:** onboarding
- **slug:** `il-principe-hotel-catania`
- **città:** Catania
- **indirizzo:** Via Alessi, 24, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-principe-hotel-catania
- **sito:** http://www.ilprincipehotel.com/
- **Google Maps:** https://maps.google.com/?cid=10962272164996820018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-principe-hotel-catania.it.html

### 3. Katane Palace Hotel
- **id:** `5e064e20-71d9-4338-9757-e1dc405ba3d8`
- **source:** onboarding
- **slug:** `katane-palace-hotel-catania`
- **città:** Catania
- **indirizzo:** Via Camillo Finocchiaro Aprile, 110, 95129 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/katane-palace-hotel-catania
- **sito:** http://www.katanepalace.it/
- **Google Maps:** https://maps.google.com/?cid=528664020939510924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/katane-palace-hotel-catania.it.html

### 4. Katania Secret
- **id:** `18f3addc-dc82-4595-a9a2-24793a2a6480`
- **source:** onboarding
- **slug:** `katania-secret-catania`
- **città:** Catania
- **indirizzo:** C.so Sicilia, 24, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/katania-secret-catania
- **sito:** https://kataniasecret.top/
- **Google Maps:** https://maps.google.com/?cid=1924060851356905833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/katania-secret-catania.it.html

### 5. Liberty Hotel
- **id:** `f3d28303-01d7-4b27-838a-c9dfd1035151`
- **source:** onboarding
- **slug:** `liberty-hotel-catania`
- **città:** Catania
- **indirizzo:** Via S. Vito, 40, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liberty-hotel-catania
- **sito:** http://www.libertyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=4804628806358800476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liberty-hotel-catania.it.html

### 6. Manganelli Palace Hotel
- **id:** `dd1a782f-6297-4fa5-9bf2-555e0cc1b9cb`
- **source:** onboarding
- **slug:** `manganelli-palace-hotel-catania`
- **città:** Catania
- **indirizzo:** Via Recalcaccia, 2, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manganelli-palace-hotel-catania
- **sito:** http://www.manganellipalace.it/
- **Google Maps:** https://maps.google.com/?cid=16552057004608617858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manganelli-palace-hotel-catania.it.html

### 7. Ottomood Ala Ovest B&B
- **id:** `21c274e0-5f34-43ba-b951-070da3bf9cf0`
- **source:** onboarding
- **slug:** `ottomood-ala-ovest-b-b-catania`
- **città:** Catania
- **indirizzo:** Viale XX Settembre, 18, 95129 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ottomood-ala-ovest-b-b-catania
- **sito:** http://www.ottomood.it/
- **Google Maps:** https://maps.google.com/?cid=7889425218014240710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ottomood-ala-ovest-b-b-catania.it.html

### 8. Palace Catania | UNA Esperienze
- **id:** `104659ad-2412-4b93-9dba-4cd1282cb582`
- **source:** onboarding
- **slug:** `palace-catania-una-esperienze-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 218, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-catania-una-esperienze-catania
- **sito:** https://www.unaitalianhospitality.com/it/soggiorni/palace-catania-una-esperienze
- **Google Maps:** https://maps.google.com/?cid=4867685984049857626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-catania-una-esperienze-catania.it.html

### 9. Palazzo Bruca Catania
- **id:** `25e37825-5723-4e30-b4a0-5d2a78b3ccba`
- **source:** onboarding
- **slug:** `palazzo-bruca-catania-catania`
- **città:** Catania
- **indirizzo:** Via Vittorio Emanuele II, 201, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bruca-catania-catania
- **sito:** http://www.brucaroomhotelcatania.it/
- **Google Maps:** https://maps.google.com/?cid=10565883636824867637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bruca-catania-catania.it.html

### 10. Palazzo Costarelli B&B
- **id:** `3a6ee618-7521-4b43-842f-5803e53a224f`
- **source:** onboarding
- **slug:** `palazzo-costarelli-b-b-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 196, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-costarelli-b-b-catania
- **sito:** https://palazzocostarelli.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=8609963675926633059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-costarelli-b-b-catania.it.html

### 11. Palazzo Marletta Luxury House Hotel
- **id:** `b52594fa-92c8-4ed7-a4cb-62e58e9559c2`
- **source:** onboarding
- **slug:** `palazzo-marletta-luxury-house-hotel-catania`
- **città:** Catania
- **indirizzo:** Via Erasmo Merletta, 7, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-marletta-luxury-house-hotel-catania
- **sito:** http://www.palazzomarletta.it/
- **Google Maps:** https://maps.google.com/?cid=4246127548632175033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-marletta-luxury-house-hotel-catania.it.html

### 12. Palazzo Sangiorgio
- **id:** `9b646b6c-7e87-4e04-bb99-7906cf5f72fa`
- **source:** onboarding
- **slug:** `palazzo-sangiorgio-catania`
- **città:** Catania
- **indirizzo:** Piazza Cardinale Pappalardo, 1, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sangiorgio-catania
- **sito:** https://www.palazzosangiorgiocatania.it/
- **Google Maps:** https://maps.google.com/?cid=9992479188413987474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sangiorgio-catania.it.html

### 13. Palazzo Sant'Alfano - B&B Catania centro storico
- **id:** `797bf6a6-7695-455c-9e9a-e0a2ee1c706e`
- **source:** onboarding
- **slug:** `palazzo-sant-alfano-b-b-catania-centro-storico-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 28, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sant-alfano-b-b-catania-centro-storico-catania
- **sito:** https://bbpalazzosantalfano.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=10266981598924267926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sant-alfano-b-b-catania-centro-storico-catania.it.html

### 14. Romano House
- **id:** `da934cf8-6559-43ca-94b4-c00b0b693cc3`
- **source:** onboarding
- **slug:** `romano-house-catania`
- **città:** Catania
- **indirizzo:** Via Giovanni di Prima, 20, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romano-house-catania
- **sito:** http://www.romanohouse.it/
- **Google Maps:** https://maps.google.com/?cid=10031269445472682593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romano-house-catania.it.html

### 15. Rooms alcentro Catania
- **id:** `4993b2ae-8df2-4bbf-a812-c3461467ddbd`
- **source:** onboarding
- **slug:** `rooms-alcentro-catania-catania`
- **città:** Catania
- **indirizzo:** Via Passo di Aci, 30, 95128 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-alcentro-catania-catania
- **sito:** http://www.roomsalcentro.it/
- **Google Maps:** https://maps.google.com/?cid=8911052765127006763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-alcentro-catania-catania.it.html

### 16. Santuzza Hotel Catania
- **id:** `ac2b3598-7e54-426a-a67c-d2b64ccd1154`
- **source:** onboarding
- **slug:** `santuzza-hotel-catania-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 270, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santuzza-hotel-catania-catania
- **sito:** http://santuzzahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5811009236163475177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santuzza-hotel-catania-catania.it.html

### 17. Stesicoro InHabit B&B Catania - Centro Storico - Via Etnea - Piazza Stesicoro
- **id:** `d6318f38-1646-4ec5-ba34-d7a0171b6fb2`
- **source:** onboarding
- **slug:** `stesicoro-inhabit-b-b-catania-centro-storico-via-catania`
- **città:** Catania
- **indirizzo:** Ingresso ( Check-in Via Neve 7 Piazza Stesicoro 3, Via Etnea, 123, 95124 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stesicoro-inhabit-b-b-catania-centro-storico-via-catania
- **sito:** http://www.bbstesicoro.it/
- **Google Maps:** https://maps.google.com/?cid=15395060157450110988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stesicoro-inhabit-b-b-catania-centro-storico-via-catania.it.html

### 18. Taga Suites
- **id:** `ea4414a5-df88-4b34-b456-129d4f900c5f`
- **source:** onboarding
- **slug:** `taga-suites-catania`
- **città:** Catania
- **indirizzo:** Via Teocrito, 26, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/taga-suites-catania
- **sito:** https://www.tagasuites.com/it
- **Google Maps:** https://maps.google.com/?cid=4369991373004393464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/taga-suites-catania.it.html

### 19. Terra d'Amuri Hotel - Catania
- **id:** `225f0420-c27d-4b53-bf29-dbf75d05ff9e`
- **source:** onboarding
- **slug:** `terra-d-amuri-hotel-catania-catania`
- **città:** Catania
- **indirizzo:** Via Giuseppe Garibaldi, 117, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-d-amuri-hotel-catania-catania
- **sito:** https://terradamurihotel.com/
- **Google Maps:** https://maps.google.com/?cid=958304401756463131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-d-amuri-hotel-catania-catania.it.html

### 20. Umberto House Catania
- **id:** `5f919bb1-2ec6-41d0-bda5-4428a11aaf76`
- **source:** onboarding
- **slug:** `umberto-house-catania-catania`
- **città:** Catania
- **indirizzo:** Via Umberto I, 36, 95129 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/umberto-house-catania-catania
- **sito:** http://www.umbertohousecatania.it/
- **Google Maps:** https://maps.google.com/?cid=715556895053763203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/umberto-house-catania-catania.it.html

### 21. Altavilla Boutique Hotel Catanzaro
- **id:** `f25d3411-1db4-4552-89ca-e4d4140dad84`
- **source:** onboarding
- **slug:** `altavilla-boutique-hotel-catanzaro-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Italia, 33, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altavilla-boutique-hotel-catanzaro-catanzaro
- **sito:** http://www.altavillaboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7782688758308445974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altavilla-boutique-hotel-catanzaro-catanzaro.it.html

### 22. Area 19 - Bar Apartments
- **id:** `60768e1f-c911-4fda-b35c-e41414b9071b`
- **source:** onboarding
- **slug:** `area-19-bar-apartments-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Vincenzo de Filippis, 109, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/area-19-bar-apartments-catanzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8140156275098380550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/area-19-bar-apartments-catanzaro.it.html

### 23. B e B Pontepiccolo - Villa Giglio Group
- **id:** `ee93edfa-7ccf-4a90-bf55-d71af2f885c7`
- **source:** onboarding
- **slug:** `b-e-b-pontepiccolo-villa-giglio-group-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Papa, Viale Pio X, 232, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-e-b-pontepiccolo-villa-giglio-group-catanzaro
- **sito:** http://www.bbpontepiccolo.it/
- **Google Maps:** https://maps.google.com/?cid=14995441606418656449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-e-b-pontepiccolo-villa-giglio-group-catanzaro.it.html

### 24. B&B Alina
- **id:** `fd1d298c-73bb-4ece-934e-efbef4e8afbc`
- **source:** onboarding
- **slug:** `b-b-alina-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Contrada Mula, 16/A, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alina-catanzaro
- **sito:** http://www.booking.com/Share-FJIv2F
- **Google Maps:** https://maps.google.com/?cid=4816433931731362820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alina-catanzaro.it.html

### 25. B&B Catanzaro Russo Rooms
- **id:** `611cee2e-4ee0-47fc-9a46-c1027922b7d1`
- **source:** onboarding
- **slug:** `b-b-catanzaro-russo-rooms-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Luigi Rossi, 5, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-catanzaro-russo-rooms-catanzaro
- **sito:** https://www.russoroomscatanzaro.com/
- **Google Maps:** https://maps.google.com/?cid=12113111342027656537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-catanzaro-russo-rooms-catanzaro.it.html

### 26. B&B I Portici
- **id:** `c1871c70-2a98-475c-836b-1df1eb289220`
- **source:** onboarding
- **slug:** `b-b-i-portici-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Padre Antonio da Olivadi, 5, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-portici-catanzaro
- **sito:** https://www.bebiportici.it/it
- **Google Maps:** https://maps.google.com/?cid=17081138413949662506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-portici-catanzaro.it.html

### 27. B&B La Collina Dei Poeti
- **id:** `06efcc9c-fa31-4d3d-a363-2522ca24ee4b`
- **source:** onboarding
- **slug:** `b-b-la-collina-dei-poeti-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Traversa VIII Viale Crotone, 25, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-dei-poeti-catanzaro
- **sito:** https://www.googaia.it/bb-catanzaro-lido-vista-mare/
- **Google Maps:** https://maps.google.com/?cid=10819967154837017104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-dei-poeti-catanzaro.it.html

### 28. B&Bio spa Catanzaro
- **id:** `ecdeb27a-66b8-4160-8dc5-3c718148c080`
- **source:** onboarding
- **slug:** `b-bio-spa-catanzaro-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Francesco Crispi, 146, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-bio-spa-catanzaro-catanzaro
- **sito:** http://www.bebiospa.it/
- **Google Maps:** https://maps.google.com/?cid=14484950849500933195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-bio-spa-catanzaro-catanzaro.it.html

### 29. BBuSS Country Club - Country house a Catanzaro
- **id:** `7804540e-27d4-4111-b2f5-a1573e94b1d3`
- **source:** onboarding
- **slug:** `bbuss-country-club-country-house-a-catanzaro-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Guglielmo Ranieri, 34, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bbuss-country-club-country-house-a-catanzaro-catanzaro
- **sito:** http://www.bbusscountryclub.it/
- **Google Maps:** https://maps.google.com/?cid=5512782126880608229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bbuss-country-club-country-house-a-catanzaro-catanzaro.it.html

### 30. Benny Hotel
- **id:** `3f550d3c-720c-499e-9a7c-a82cc8d9e2fc`
- **source:** onboarding
- **slug:** `benny-hotel-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Gioacchino da Fiore, 2, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/benny-hotel-catanzaro
- **sito:** http://www.bennyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5009291932244826251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/benny-hotel-catanzaro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
