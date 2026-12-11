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

## Batch 084 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Barbieri
- **id:** `9dd5876c-3316-4a18-b22c-bb90439464c6`
- **source:** onboarding
- **slug:** `hotel-barbieri-arena`
- **città:** Arena
- **indirizzo:** Via del Pescatore, 29, 89900 Vibo Marina VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barbieri-arena
- **sito:** http://www.hotelbarbieri.com/
- **Google Maps:** https://maps.google.com/?cid=1823383134179761847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barbieri-arena.it.html

### 2. Hotel Diavin
- **id:** `c1b38dbb-e966-4265-8c3f-ac90f2212456`
- **source:** onboarding
- **slug:** `hotel-diavin-arena`
- **città:** Arena
- **indirizzo:** Via Palermo, 11, 89900 Vibo Marina VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diavin-arena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16464229068430456152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diavin-arena.it.html

### 3. Antica Cascina di Borghetto
- **id:** `0ed16e21-d9c0-4fe2-b05c-30cb7f44723f`
- **source:** onboarding
- **slug:** `antica-cascina-di-borghetto-arena-po`
- **città:** Arena Po
- **indirizzo:** Frazione Fornaci, 27, 26812 Fornaci LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-cascina-di-borghetto-arena-po
- **sito:** http://anticacascina-ostello.com.es/
- **Google Maps:** https://maps.google.com/?cid=2358048871836208156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-cascina-di-borghetto-arena-po.it.html

### 4. Museo Grillo Camere d'Arte
- **id:** `f11a22fe-322e-4ab6-aee3-d3e36c0b2a14`
- **source:** onboarding
- **slug:** `museo-grillo-camere-d-arte-arena-po`
- **città:** Arena Po
- **indirizzo:** Via G. Marconi, 4, 27040 Arena Po PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/museo-grillo-camere-d-arte-arena-po
- **sito:** https://www.gaetanogrillo.com/cameredarte
- **Google Maps:** https://maps.google.com/?cid=6775150966360043734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/museo-grillo-camere-d-arte-arena-po.it.html

### 5. Affittacamere Onda Chiara
- **id:** `dab5d064-8fe2-4381-8362-5c95dc8f0a03`
- **source:** onboarding
- **slug:** `affittacamere-onda-chiara-arenzano`
- **città:** Arenzano
- **indirizzo:** Piazza Zembi, 3, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-onda-chiara-arenzano
- **sito:** https://ondachiara.com/
- **Google Maps:** https://maps.google.com/?cid=16056169294536618116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-onda-chiara-arenzano.it.html

### 6. Affittacamere Tanin Giulia Cav Tanin
- **id:** `eb929400-10e5-4c6b-a6e4-ed3fde474363`
- **source:** onboarding
- **slug:** `affittacamere-tanin-giulia-cav-tanin-arenzano`
- **città:** Arenzano
- **indirizzo:** Corso Giacomo Matteotti, 22/24, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-tanin-giulia-cav-tanin-arenzano
- **sito:** http://www.tanin.it/
- **Google Maps:** https://maps.google.com/?cid=2586801925186473142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-tanin-giulia-cav-tanin-arenzano.it.html

### 7. B&B Arcobaleno
- **id:** `74a1a13b-c6eb-4fdb-84e8-03208186309a`
- **source:** onboarding
- **slug:** `b-b-arcobaleno-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Manni, 37, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcobaleno-arenzano
- **sito:** https://www.arcobaleno.arenzano.it/
- **Google Maps:** https://maps.google.com/?cid=10111272570974437962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcobaleno-arenzano.it.html

### 8. Câ da Muntà
- **id:** `fd342e92-1cd2-4d40-a3be-e1ded5024957`
- **source:** onboarding
- **slug:** `ca-da-munta-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Montà, 2, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-da-munta-arenzano
- **sito:** http://www.cadamunta.com/
- **Google Maps:** https://maps.google.com/?cid=10409597598992360494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-da-munta-arenzano.it.html

### 9. Dimore di Mare affittacamere
- **id:** `d06a9089-c68d-4d36-922a-035e4d174c8e`
- **source:** onboarding
- **slug:** `dimore-di-mare-affittacamere-arenzano`
- **città:** Arenzano
- **indirizzo:** Corso Giacomo Matteotti, 104, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-di-mare-affittacamere-arenzano
- **sito:** http://dimoremare.com/
- **Google Maps:** https://maps.google.com/?cid=16640473469970251022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-di-mare-affittacamere-arenzano.it.html

### 10. Ena Hotel
- **id:** `7b565a59-3280-454b-8df6-879305928cff`
- **source:** onboarding
- **slug:** `ena-hotel-arenzano`
- **città:** Arenzano
- **indirizzo:** Corso Giacomo Matteotti, 12, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ena-hotel-arenzano
- **sito:** http://www.enahotel.it/
- **Google Maps:** https://maps.google.com/?cid=9364972328188721147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ena-hotel-arenzano.it.html

### 11. Glem Rooms and Breakfast
- **id:** `25ac060b-1cfe-4041-b22c-8f89170307f9`
- **source:** onboarding
- **slug:** `glem-rooms-and-breakfast-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Sauli Pallavicino, 27/4, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glem-rooms-and-breakfast-arenzano
- **sito:** https://www.glemrooms.com/
- **Google Maps:** https://maps.google.com/?cid=3328912828738340886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glem-rooms-and-breakfast-arenzano.it.html

### 12. Grand Hotel Arenzano
- **id:** `9145e15c-3e96-4ec4-ba48-5c844238a3d7`
- **source:** onboarding
- **slug:** `grand-hotel-arenzano-arenzano`
- **città:** Arenzano
- **indirizzo:** Lungomare Stati Uniti, 2, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-arenzano-arenzano
- **sito:** https://www.grandhotelarenzano.it/it/Home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=16106541358751332018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-arenzano-arenzano.it.html

### 13. Hotel Eden Di Iovine Patrizia
- **id:** `c7a94306-9bda-4131-bba3-b0b5a8cb6bc1`
- **source:** onboarding
- **slug:** `hotel-eden-di-iovine-patrizia-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Trieste, 15, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-di-iovine-patrizia-arenzano
- **sito:** http://hotel-eden-arenzano.com.es/
- **Google Maps:** https://maps.google.com/?cid=7296900764243197194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-di-iovine-patrizia-arenzano.it.html

### 14. Hotel Poggio
- **id:** `775dc82f-f269-45fa-90c9-c0b35e23949d`
- **source:** onboarding
- **slug:** `hotel-poggio-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Francia, 24, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-poggio-arenzano
- **sito:** http://www.poggiohotel.it/
- **Google Maps:** https://maps.google.com/?cid=17805779651391888264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-poggio-arenzano.it.html

### 15. Hotel Punta San Martino
- **id:** `4e620208-7682-4e4a-98d6-587673145355`
- **source:** onboarding
- **slug:** `hotel-punta-san-martino-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Punta S. Martino, 4, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-punta-san-martino-arenzano
- **sito:** https://www.hotelpsm.it/it/Home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=18050376027064450893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-punta-san-martino-arenzano.it.html

### 16. Hotel Riviera
- **id:** `f1236c93-02cc-4e48-ab31-c38988998d77`
- **source:** onboarding
- **slug:** `hotel-riviera-arenzano`
- **città:** Arenzano
- **indirizzo:** Piazza Antonio Gramsci, 10, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-arenzano
- **sito:** http://www.hotelriviera-arenzano.it/
- **Google Maps:** https://maps.google.com/?cid=13175048286652186932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-arenzano.it.html

### 17. Hotel Serena
- **id:** `b7d1521f-1702-4f02-8b69-2c08ac95931e`
- **source:** onboarding
- **slug:** `hotel-serena-arenzano`
- **città:** Arenzano
- **indirizzo:** Corso Giacomo Matteotti, 146/1, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serena-arenzano
- **sito:** https://www.hotelserena-ge.it/
- **Google Maps:** https://maps.google.com/?cid=9687790098411836160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serena-arenzano.it.html

### 18. Hotel Ulivi
- **id:** `1406c691-1e3e-4265-b57d-4cf8ca8eb5c9`
- **source:** onboarding
- **slug:** `hotel-ulivi-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Olivete, 12, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ulivi-arenzano
- **sito:** http://www.hoteluliviarenzano.it/
- **Google Maps:** https://maps.google.com/?cid=5975652068843906492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ulivi-arenzano.it.html

### 19. Hotel Vittoria
- **id:** `f095a339-42be-4d6c-a084-4f2d29206b70`
- **source:** onboarding
- **slug:** `hotel-vittoria-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Sauli Pallavicino, 84, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-arenzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3525150480487999145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-arenzano.it.html

### 20. Hotiday Arenzano Pineta
- **id:** `a89bc7d8-c401-4f9f-acd5-5d5001eb83f8`
- **source:** onboarding
- **slug:** `hotiday-arenzano-pineta-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Punta S. Martino, 4, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotiday-arenzano-pineta-arenzano
- **sito:** https://hotiday.com/hotels/hotiday-arenzano-pineta
- **Google Maps:** https://maps.google.com/?cid=2587622980721452191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotiday-arenzano-pineta-arenzano.it.html

### 21. Locanda Vittoria
- **id:** `776279ea-89e1-475b-a920-7d56879c5b64`
- **source:** onboarding
- **slug:** `locanda-vittoria-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Raffaello Sanzio, 3, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-vittoria-arenzano
- **sito:** http://locanda-vittoria.com.es/
- **Google Maps:** https://maps.google.com/?cid=12843249350165805981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-vittoria-arenzano.it.html

### 22. Mirandola Suites
- **id:** `3481f663-d35f-4fe2-b48e-922c57ab9977`
- **source:** onboarding
- **slug:** `mirandola-suites-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Costa Frati, 10, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirandola-suites-arenzano
- **sito:** https://mirandolasuites.com/
- **Google Maps:** https://maps.google.com/?cid=8616683095793924899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirandola-suites-arenzano.it.html

### 23. Via di Francia Residence Arenzano
- **id:** `275cfe3b-1066-405a-8f49-82d02379378d`
- **source:** onboarding
- **slug:** `via-di-francia-residence-arenzano-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Francia, 5, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-di-francia-residence-arenzano-arenzano
- **sito:** https://residencearenzano.com/
- **Google Maps:** https://maps.google.com/?cid=5702179374895986977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-di-francia-residence-arenzano-arenzano.it.html

### 24. Villa Figoli Suites
- **id:** `b507680c-91df-4ba6-8981-218c442e6047`
- **source:** onboarding
- **slug:** `villa-figoli-suites-arenzano`
- **città:** Arenzano
- **indirizzo:** Via Grecia, 1, 16011 Arenzano GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-figoli-suites-arenzano
- **sito:** https://www.villafigoli.it/
- **Google Maps:** https://maps.google.com/?cid=6204362931560008138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-figoli-suites-arenzano.it.html

### 25. ARESE B&B
- **id:** `c805f571-e425-422a-9467-79898f84a26a`
- **source:** onboarding
- **slug:** `arese-b-b-arese`
- **città:** Arese
- **indirizzo:** Viale Alfa Romeo, 4a, 20044 Arese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arese-b-b-arese
- **sito:** http://www.aresebb.it/
- **Google Maps:** https://maps.google.com/?cid=14720157945176555470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arese-b-b-arese.it.html

### 26. Moon Palace
- **id:** `b06140a2-e1e6-4e6d-8da9-4044cd806c78`
- **source:** onboarding
- **slug:** `moon-palace-arese`
- **città:** Arese
- **indirizzo:** Giada • Centro Commerciale, Viale dei Platani, 16, 20040 Arese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moon-palace-arese
- **sito:** http://www.hotelmoonpalace.it/
- **Google Maps:** https://maps.google.com/?cid=13947322110627687664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moon-palace-arese.it.html

### 27. A Point Arezzo Park Hotel
- **id:** `608a67a7-242d-4711-a033-2e8a3c6a4753`
- **source:** onboarding
- **slug:** `a-point-arezzo-park-hotel-arezzo`
- **città:** Arezzo
- **indirizzo:** Località Battifolle, 36T, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-point-arezzo-park-hotel-arezzo
- **sito:** https://www.arezzoparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=1541617312996657408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-point-arezzo-park-hotel-arezzo.it.html

### 28. Agriturismo Albergotti
- **id:** `f9d64e29-c419-4d12-b6bc-46aba904a514`
- **source:** onboarding
- **slug:** `agriturismo-albergotti-capolona`
- **città:** Arezzo
- **indirizzo:** Località Ceciliano, 78, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-albergotti-capolona
- **sito:** http://www.villaalbergotti.com/
- **Google Maps:** https://maps.google.com/?cid=16840004124247749746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-albergotti-capolona.it.html

### 29. Agriturismo Cuprena
- **id:** `da07878b-59b0-41be-98f7-8811163de396`
- **source:** onboarding
- **slug:** `agriturismo-cuprena-capolona`
- **città:** Arezzo
- **indirizzo:** Località Marcena, 59, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cuprena-capolona
- **sito:** http://cuprena.it/
- **Google Maps:** https://maps.google.com/?cid=11369784187855217579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cuprena-capolona.it.html

### 30. Agriturismo Rossodisera
- **id:** `27ee724f-9488-4778-b32a-7091b3747c32`
- **source:** onboarding
- **slug:** `agriturismo-rossodisera-capolona`
- **città:** Arezzo
- **indirizzo:** Località Libbia, 9, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rossodisera-capolona
- **sito:** http://rossodiseragriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=2917622090450996998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rossodisera-capolona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
