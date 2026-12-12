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

## Batch 445 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo al Luogo del Giulio
- **id:** `c6d63413-a65b-493b-9c5b-d5bfc88aa2c1`
- **source:** onboarding
- **slug:** `agriturismo-al-luogo-del-giulio-maniago`
- **città:** Maniago
- **indirizzo:** Via Pordenone, 155, 33085 Maniago PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-luogo-del-giulio-maniago
- **sito:** http://www.luogodelgiulio.it/
- **Google Maps:** https://maps.google.com/?cid=6218089916098895115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-luogo-del-giulio-maniago.it.html

### 2. Amelie Hotel Manila
- **id:** `202346c5-aa55-4adc-833a-2ba4e75d5779`
- **source:** onboarding
- **slug:** `amelie-hotel-manila-manila`
- **città:** Manila
- **indirizzo:** 1667 Bocobo St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amelie-hotel-manila-manila
- **sito:** https://www.ameliehotelmanila.com/
- **Google Maps:** https://maps.google.com/?cid=1388924810988095252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amelie-hotel-manila-manila.it.html

### 3. Bayview Park Hotel Manila
- **id:** `6b14188e-83a3-43d5-a06d-f0d91b741995`
- **source:** onboarding
- **slug:** `bayview-park-hotel-manila-manila`
- **città:** Manila
- **indirizzo:** 1118 Roxas Boulevard, corner United Nations Avenue, Ermita, Manila, 1000 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bayview-park-hotel-manila-manila
- **sito:** http://www.bayviewparkhotel.com/?utm_source=GooglePlusLocal&utm_medium=Local&utm_campaign=GooglePlusInitiative
- **Google Maps:** https://maps.google.com/?cid=14366422245973977890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bayview-park-hotel-manila-manila.it.html

### 4. City Garden Suites Manila
- **id:** `08fcd9d6-25de-43df-b750-f62bad090e72`
- **source:** onboarding
- **slug:** `city-garden-suites-manila-manila`
- **città:** Manila
- **indirizzo:** 1158 A. Mabini St, Ermita, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-garden-suites-manila-manila
- **sito:** http://citygardensuites.com/?utm_source=google+my+business&utm_medium=gmb&utm_campaign=gmb+organic+traffic
- **Google Maps:** https://maps.google.com/?cid=17911024415187018340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-garden-suites-manila-manila.it.html

### 5. Diamond Hotel Philippines
- **id:** `635d99a3-0d15-4951-9cd9-29826d103ab9`
- **source:** onboarding
- **slug:** `diamond-hotel-philippines-manila`
- **città:** Manila
- **indirizzo:** Roxas Boulevard, Corner Dr. J. Quintos Street, Malate, Manila, 1000 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/diamond-hotel-philippines-manila
- **sito:** http://www.diamondhotel.com/
- **Google Maps:** https://maps.google.com/?cid=14340054394466893811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/diamond-hotel-philippines-manila.it.html

### 6. Executive Hotel Manila
- **id:** `db9a0143-17f7-4300-88c9-826be4319a97`
- **source:** onboarding
- **slug:** `executive-hotel-manila-manila`
- **città:** Manila
- **indirizzo:** 1630 A. Mabini St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/executive-hotel-manila-manila
- **sito:** https://www.executivehotel.com.ph/
- **Google Maps:** https://maps.google.com/?cid=7895038446990330845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/executive-hotel-manila-manila.it.html

### 7. Las Palmas Hotel de Manila
- **id:** `d452ea98-62b7-4e19-a8a9-51302892cd03`
- **source:** onboarding
- **slug:** `las-palmas-hotel-de-manila-manila`
- **città:** Manila
- **indirizzo:** 1616 A. Mabini St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/las-palmas-hotel-de-manila-manila
- **sito:** http://www.laspalmashotel.com.ph/
- **Google Maps:** https://maps.google.com/?cid=16585888318585145035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/las-palmas-hotel-de-manila-manila.it.html

### 8. Manila Grand Opera Hotel
- **id:** `62c4dc1a-652e-46e6-a9a3-544438387a79`
- **source:** onboarding
- **slug:** `manila-grand-opera-hotel-manila`
- **città:** Manila
- **indirizzo:** 925 Doroteo Jose St, Santa Cruz, Manila, 1003 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manila-grand-opera-hotel-manila
- **sito:** http://www.manilagrandopera.com/
- **Google Maps:** https://maps.google.com/?cid=17656647426302007002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manila-grand-opera-hotel-manila.it.html

### 9. New Coast Hotel Manila
- **id:** `f099247e-f465-4515-a682-c54b624e517f`
- **source:** onboarding
- **slug:** `new-coast-hotel-manila-manila`
- **città:** Manila
- **indirizzo:** 1588 Pedro Gil, corner Del Pilar St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-coast-hotel-manila-manila
- **sito:** https://www.newcoasthotels.com/
- **Google Maps:** https://maps.google.com/?cid=6533520204619902388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-coast-hotel-manila-manila.it.html

### 10. Pearl Lane Hotel Manila
- **id:** `dc4a2238-ef54-406b-bf78-0d31dad247cd`
- **source:** onboarding
- **slug:** `pearl-lane-hotel-manila-manila`
- **città:** Manila
- **indirizzo:** 1700 Ma. Orosa St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pearl-lane-hotel-manila-manila
- **sito:** http://pearl-lane.manilahotelsweb.com/en/
- **Google Maps:** https://maps.google.com/?cid=13012537720992218276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pearl-lane-hotel-manila-manila.it.html

### 11. Red Planet Manila Bay
- **id:** `dcdc2558-65d7-4181-be2e-9449e6a2d839`
- **source:** onboarding
- **slug:** `red-planet-manila-bay-manila`
- **città:** Manila
- **indirizzo:** Arquiza St. Corner, 0930 Alhambra St, Ermita, Manila, 1000 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/red-planet-manila-bay-manila
- **sito:** https://bookingengine.redplanethotels.com/878/
- **Google Maps:** https://maps.google.com/?cid=14616110200067450871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/red-planet-manila-bay-manila.it.html

### 12. Regency Grand Suites
- **id:** `c94391d1-b4a5-430c-abf2-59f9dd70777c`
- **source:** onboarding
- **slug:** `regency-grand-suites-manila`
- **città:** Manila
- **indirizzo:** Birch Tower, 1622 Bocobo St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regency-grand-suites-manila
- **sito:** http://rgsmanila.com/
- **Google Maps:** https://maps.google.com/?cid=5114270153695756695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regency-grand-suites-manila.it.html

### 13. Riviera Mansion Hotel
- **id:** `a6065061-87b6-4be8-8d31-4d1d26926483`
- **source:** onboarding
- **slug:** `riviera-mansion-hotel-manila`
- **città:** Manila
- **indirizzo:** 1638 A. Mabini St, Malate, Manila, 1004 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-mansion-hotel-manila
- **sito:** http://www.rivieramansion.com/
- **Google Maps:** https://maps.google.com/?cid=16896973017032292369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-mansion-hotel-manila.it.html

### 14. Skyloft Hotel
- **id:** `3a647c87-a7dd-4810-8baf-6797c33af1c4`
- **source:** onboarding
- **slug:** `skyloft-hotel-manila`
- **città:** Manila
- **indirizzo:** 1160 Governor Forbes, Sampaloc, Manila, 1008 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/skyloft-hotel-manila
- **sito:** https://www.thecitizenhotels.com/edit-hotel-data/skyloft-hotel
- **Google Maps:** https://maps.google.com/?cid=14392067186361731628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/skyloft-hotel-manila.it.html

### 15. Swiss-Belhotel Blulane
- **id:** `fc51c09f-9327-40cd-b1e6-7edfe0b084d7`
- **source:** onboarding
- **slug:** `swiss-belhotel-blulane-manila`
- **città:** Manila
- **indirizzo:** 609 Tomas Mapua St, Santa Cruz, Manila, 1003 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/swiss-belhotel-blulane-manila
- **sito:** https://www.swiss-belhotel.com/hotels/swiss-belhotel-blulane?utm_source=google&utm_medium=GMB&utm_campaign=SBBL
- **Google Maps:** https://maps.google.com/?cid=4182209539017788396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/swiss-belhotel-blulane-manila.it.html

### 16. The Manila Hotel
- **id:** `5a432940-6d7a-4976-9ab6-f542549146e6`
- **source:** onboarding
- **slug:** `the-manila-hotel-manila`
- **città:** Manila
- **indirizzo:** 1 Rizal Park, Ermita, Manila, 0913 Metro Manila
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-manila-hotel-manila
- **sito:** http://manila-hotel.com.ph/
- **Google Maps:** https://maps.google.com/?cid=2292154093204463308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-manila-hotel-manila.it.html

### 17. Hotel BelSito Avellino Est
- **id:** `60826505-e111-41f3-941e-d171cdcfe5ae`
- **source:** onboarding
- **slug:** `hotel-belsito-avellino-est-manocalzati`
- **città:** Manocalzati
- **indirizzo:** SS7, 83030 Manocalzati AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belsito-avellino-est-manocalzati
- **sito:** https://www.belsitohotelduetorri.it/
- **Google Maps:** https://maps.google.com/?cid=2634214107117761434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belsito-avellino-est-manocalzati.it.html

### 18. HOTEL CRISTAL
- **id:** `e9e00a0e-9802-46c2-9aae-d12c04de3bef`
- **source:** onboarding
- **slug:** `hotel-cristal-manocalzati`
- **città:** Manocalzati
- **indirizzo:** Via Tavernole, 35, 83030 Manocalzati AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristal-manocalzati
- **sito:** https://sites.google.com/view/cristal-hotel/
- **Google Maps:** https://maps.google.com/?cid=6816092881923884978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristal-manocalzati.it.html

### 19. Il Cavaliere
- **id:** `358f1b41-0e43-4570-80cb-50b46b7263f6`
- **source:** onboarding
- **slug:** `il-cavaliere-manocalzati`
- **città:** Manocalzati
- **indirizzo:** Via Panoramica, 20, 83030 Manocalzati AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cavaliere-manocalzati
- **sito:** https://www.facebook.com/ilcavaliere.avellino
- **Google Maps:** https://maps.google.com/?cid=8152301848568135285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cavaliere-manocalzati.it.html

### 20. VILLA MORELLIS
- **id:** `067d0a9f-752d-4eb5-925b-9762c0d06e89`
- **source:** onboarding
- **slug:** `villa-morellis-manocalzati`
- **città:** Manocalzati
- **indirizzo:** Via Campo di Fiume, 23, 83030 Manocalzati AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-morellis-manocalzati
- **sito:** https://snowboard-camp-resort.eu/villa-morellis-italy
- **Google Maps:** https://maps.google.com/?cid=1990184209722633124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-morellis-manocalzati.it.html

### 21. Agriturismo Il Casolare Di Nonno Mario.
- **id:** `eb639864-27ff-4bcf-a689-d0816c9dee1e`
- **source:** onboarding
- **slug:** `agriturismo-il-casolare-di-nonno-mario-manoppello`
- **città:** Manoppello
- **indirizzo:** Via Santa Maria Arabona, 129, 65024 Manoppello PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casolare-di-nonno-mario-manoppello
- **sito:** http://www.casolarenonnomario.it/
- **Google Maps:** https://maps.google.com/?cid=1977413517971631876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casolare-di-nonno-mario-manoppello.it.html

### 22. B&B Nonna Gina
- **id:** `00af2243-ee08-40bd-83e2-000f11049a35`
- **source:** onboarding
- **slug:** `b-b-nonna-gina-manoppello`
- **città:** Manoppello
- **indirizzo:** Piazza Castello, 65024 Manoppello PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-gina-manoppello
- **sito:** https://www.facebook.com/profile.php?id=100076476154725
- **Google Maps:** https://maps.google.com/?cid=7965477800400414963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-gina-manoppello.it.html

### 23. Casa del Pellegrino
- **id:** `cc155b73-1c13-40e3-8e94-35cf3746fa3d`
- **source:** onboarding
- **slug:** `casa-del-pellegrino-manoppello`
- **città:** Manoppello
- **indirizzo:** Via Cappuccini, 26, 65024 Manoppello PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-pellegrino-manoppello
- **sito:** http://www.lacasadelpellegrinomanoppello.it/
- **Google Maps:** https://maps.google.com/?cid=17661001006541657582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-pellegrino-manoppello.it.html

### 24. Ristorante Albergo Villa Pardi
- **id:** `e445ce71-1cf4-484a-a6c7-1406640dd95a`
- **source:** onboarding
- **slug:** `ristorante-albergo-villa-pardi-manoppello`
- **città:** Manoppello
- **indirizzo:** Via Cappuccini, 65024 Manoppello PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-villa-pardi-manoppello
- **sito:** http://www.villapardi.it/
- **Google Maps:** https://maps.google.com/?cid=14927668480129581313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-villa-pardi-manoppello.it.html

### 25. B&B Il Giardino Dei Semplici
- **id:** `44083618-7922-4cde-a92e-d157393dd4be`
- **source:** onboarding
- **slug:** `b-b-il-giardino-dei-semplici-manta`
- **città:** Manta
- **indirizzo:** Via S. Giacomo, 12, 12030 Manta CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-dei-semplici-manta
- **sito:** https://www.giardinodeisemplici.eu/
- **Google Maps:** https://maps.google.com/?cid=2507560704305061941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-dei-semplici-manta.it.html

### 26. Segnavento-rooms and suites | B&b Manta
- **id:** `f436e552-a202-46cf-974c-bf41df8ca222`
- **source:** onboarding
- **slug:** `segnavento-rooms-and-suites-b-b-manta-manta`
- **città:** Manta
- **indirizzo:** V. Collina, 8, 12030 Manta CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/segnavento-rooms-and-suites-b-b-manta-manta
- **sito:** https://www.segnavento-rooms.it/
- **Google Maps:** https://maps.google.com/?cid=10446657329361344464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/segnavento-rooms-and-suites-b-b-manta-manta.it.html

### 27. A Casa dei Gonzaga
- **id:** `2c750c64-5431-403d-906d-d26305fd6dea`
- **source:** onboarding
- **slug:** `a-casa-dei-gonzaga-mantova`
- **città:** Mantova
- **indirizzo:** Via Saverio Bettinelli, 29, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-dei-gonzaga-mantova
- **sito:** https://mantegnahotels.com/a-casa-dei-gonzaga/
- **Google Maps:** https://maps.google.com/?cid=14472773452499111802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-dei-gonzaga-mantova.it.html

### 28. Abbazia
- **id:** `b3c9e6bc-c33a-48ea-bac4-1c6d63ffc2c5`
- **source:** onboarding
- **slug:** `abbazia-mantova`
- **città:** Mantova
- **indirizzo:** Via Saverio Bettinelli, 19, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbazia-mantova
- **sito:** https://mantegnahotels.com/abbazia-bb/
- **Google Maps:** https://maps.google.com/?cid=4411811991892207469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbazia-mantova.it.html

### 29. B&B 6 Porte Guesthouse
- **id:** `194bc15d-4e7b-4c13-9732-1f0e253d2d3a`
- **source:** onboarding
- **slug:** `b-b-6-porte-guesthouse-mantova`
- **città:** Mantova
- **indirizzo:** Via Arturo Frizzi, 2, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-6-porte-guesthouse-mantova
- **sito:** http://www.6porte.it/
- **Google Maps:** https://maps.google.com/?cid=15805630434164901086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-6-porte-guesthouse-mantova.it.html

### 30. B&B Casa Casari
- **id:** `05ce558c-1744-4f7c-bfe0-a1b5e40d4e12`
- **source:** onboarding
- **slug:** `b-b-casa-casari-mantova`
- **città:** Mantova
- **indirizzo:** Via Isabella D'Este, 29, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-casari-mantova
- **sito:** https://www.casacasari.com/
- **Google Maps:** https://maps.google.com/?cid=4312944789694455970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-casari-mantova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
