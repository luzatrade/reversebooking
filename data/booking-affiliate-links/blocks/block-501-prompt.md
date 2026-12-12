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

## Batch 501 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cà Trieste
- **id:** `757d3a04-bdeb-43c8-9c4f-b19d65ebb491`
- **source:** onboarding
- **slug:** `ca-trieste-padova`
- **città:** Padova
- **indirizzo:** Via Gaspara Stampa, 6, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-trieste-padova
- **sito:** http://www.catriesteresidence.it/
- **Google Maps:** https://maps.google.com/?cid=13116861818954773242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-trieste-padova.it.html

### 2. Camera Tua ®
- **id:** `47db4342-a23d-4c51-a97f-1a155d1bdf91`
- **source:** onboarding
- **slug:** `camera-tua-padova`
- **città:** Padova
- **indirizzo:** Via Gabriele Falloppio, 44, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-tua-padova
- **sito:** https://www.cameratua.com/
- **Google Maps:** https://maps.google.com/?cid=10892994198873539055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-tua-padova.it.html

### 3. Camera Tua ® | Affittacamere Paccagnella
- **id:** `3cbbbe6f-5edf-4c39-b100-b7aa9c226094`
- **source:** onboarding
- **slug:** `camera-tua-affittacamere-paccagnella-padova`
- **città:** Padova
- **indirizzo:** Via Ospedale Civile, 79, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-tua-affittacamere-paccagnella-padova
- **sito:** https://www.cameratua.com/
- **Google Maps:** https://maps.google.com/?cid=2646905787447905360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-tua-affittacamere-paccagnella-padova.it.html

### 4. Camera Tua ® | Jappelli Rooms
- **id:** `7bd3fbf8-eba3-4d44-9d32-dc6255f342ad`
- **source:** onboarding
- **slug:** `camera-tua-jappelli-rooms-padova`
- **città:** Padova
- **indirizzo:** Via Giuseppe Jappelli, 6, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-tua-jappelli-rooms-padova
- **sito:** http://www.cameratua.com/
- **Google Maps:** https://maps.google.com/?cid=618423812284058420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-tua-jappelli-rooms-padova.it.html

### 5. Canton del Gallo
- **id:** `d4ba8b1c-eb47-4c5a-9c20-e756d488459c`
- **source:** onboarding
- **slug:** `canton-del-gallo-padova`
- **città:** Padova
- **indirizzo:** Via Roma, n.3, 35122 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/canton-del-gallo-padova
- **sito:** https://www.cantondelgallo.it/
- **Google Maps:** https://maps.google.com/?cid=10121014056332321985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/canton-del-gallo-padova.it.html

### 6. Casa a Colori Padova
- **id:** `9848866e-faf2-45a3-96ec-6104a97a1052`
- **source:** onboarding
- **slug:** `casa-a-colori-padova-padova`
- **città:** Padova
- **indirizzo:** Via del Commissario, 42, 35124 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-a-colori-padova-padova
- **sito:** http://www.casaacoloripadova.org/
- **Google Maps:** https://maps.google.com/?cid=11538522311330549800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-a-colori-padova-padova.it.html

### 7. Casa al Carmine
- **id:** `9584bb86-ef36-467b-aafb-b9830cb72265`
- **source:** onboarding
- **slug:** `casa-al-carmine-padova`
- **città:** Padova
- **indirizzo:** Via E. Vendramini, 1, 35137 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-al-carmine-padova
- **sito:** https://www.casaalcarmine.it/it/
- **Google Maps:** https://maps.google.com/?cid=16747478614964995717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-al-carmine-padova.it.html

### 8. Casa Battisti
- **id:** `49c8dd75-fd8a-4192-abb6-7c6fb5cddf7e`
- **source:** onboarding
- **slug:** `casa-battisti-padova`
- **città:** Padova
- **indirizzo:** Via Cesare Battisti, 227, 35121 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-battisti-padova
- **sito:** https://www.casabattisti.it/
- **Google Maps:** https://maps.google.com/?cid=17603989274422179422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-battisti-padova.it.html

### 9. Casa del Pellegrino
- **id:** `121040d8-185c-420e-831f-37ca3495a16d`
- **source:** onboarding
- **slug:** `casa-del-pellegrino-cadoneghe`
- **città:** Padova
- **indirizzo:** Via M. Cesarotti, 21, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-pellegrino-cadoneghe
- **sito:** http://www.casadelpellegrino.com/it/
- **Google Maps:** https://maps.google.com/?cid=11644794405346650633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-pellegrino-cadoneghe.it.html

### 10. Casa di Accoglienza Lucia Valentini Terrani
- **id:** `a14086e3-55d6-442e-8108-85caee61ff91`
- **source:** onboarding
- **slug:** `casa-di-accoglienza-lucia-valentini-terrani-campodarsego`
- **città:** Padova
- **indirizzo:** Via Giusto de' Menabuoi, 64, 35132 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-accoglienza-lucia-valentini-terrani-campodarsego
- **sito:** http://www.casavalentiniterrani.org/
- **Google Maps:** https://maps.google.com/?cid=8507360392814530580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-accoglienza-lucia-valentini-terrani-campodarsego.it.html

### 11. Casa Genny
- **id:** `462a4711-7515-4ca2-a2f6-4b5aebc11069`
- **source:** onboarding
- **slug:** `casa-genny-padova`
- **città:** Padova
- **indirizzo:** Via Monte Cengio, 28A, 35138 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-genny-padova
- **sito:** http://www.casagennypadova.com/
- **Google Maps:** https://maps.google.com/?cid=9044257202356440873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-genny-padova.it.html

### 12. Casa Giotto | Urban Luxury
- **id:** `44e54ea7-a057-4418-88d9-6f4af18489d8`
- **source:** onboarding
- **slug:** `casa-giotto-urban-luxury-padova`
- **città:** Padova
- **indirizzo:** Via Porciglia, 15, 35100 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giotto-urban-luxury-padova
- **sito:** https://www.casagiotto.it/
- **Google Maps:** https://maps.google.com/?cid=10389335627165478536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giotto-urban-luxury-padova.it.html

### 13. Casa Locatelli
- **id:** `f7a04502-3558-4aea-ab30-93d4e76d2d0d`
- **source:** onboarding
- **slug:** `casa-locatelli-padova`
- **città:** Padova
- **indirizzo:** Via Antonio Locatelli, 19, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-locatelli-padova
- **sito:** http://www.casalocatelli.it/
- **Google Maps:** https://maps.google.com/?cid=13327092888602777007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-locatelli-padova.it.html

### 14. Casa Patavina
- **id:** `a51b6d2e-a6d2-4261-b871-50e449e6298d`
- **source:** onboarding
- **slug:** `casa-patavina-padova`
- **città:** Padova
- **indirizzo:** Via Guido Reni, 162, 35133 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-patavina-padova
- **sito:** http://www.casapatavina.it/
- **Google Maps:** https://maps.google.com/?cid=11968565393699195019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-patavina-padova.it.html

### 15. Casa Santa Caterina
- **id:** `406f8815-9cd6-476c-a145-aaa492424064`
- **source:** onboarding
- **slug:** `casa-santa-caterina-padova`
- **città:** Padova
- **indirizzo:** via Cesare Battisti, Casa Santa Caterina, 247, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-santa-caterina-padova
- **sito:** https://casasantacaterinapadova.it/
- **Google Maps:** https://maps.google.com/?cid=6339861563504193843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-santa-caterina-padova.it.html

### 16. CIVICO 57 Al Santo - PADOVA
- **id:** `d0684b49-44ef-415b-af02-b546dd54c3b8`
- **source:** onboarding
- **slug:** `civico-57-al-santo-padova-padova`
- **città:** Padova
- **indirizzo:** Via M. Cesarotti, N.57, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-57-al-santo-padova-padova
- **sito:** https://padova-aicivici-locazionituristiche.lovable.app/
- **Google Maps:** https://maps.google.com/?cid=13146066759412421265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-57-al-santo-padova-padova.it.html

### 17. Dadi Home
- **id:** `6a5fd8de-74cb-4e7c-87e2-299b0b4dd95d`
- **source:** onboarding
- **slug:** `dadi-home-padova`
- **città:** Padova
- **indirizzo:** Via Santa Sofia, 100, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dadi-home-padova
- **sito:** http://www.dadihome.it/
- **Google Maps:** https://maps.google.com/?cid=25476286005300265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dadi-home-padova.it.html

### 18. DC Hotel International
- **id:** `f1504760-09b4-41be-afe1-478e79f096cb`
- **source:** onboarding
- **slug:** `dc-hotel-international-albignasego`
- **città:** Padova
- **indirizzo:** Corso Stati Uniti, 14/B, 35127 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dc-hotel-international-albignasego
- **sito:** https://www.dchotel.it/
- **Google Maps:** https://maps.google.com/?cid=8231736601637423221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dc-hotel-international-albignasego.it.html

### 19. DIMORA IN PRATO | Affittacamere in Prato della Valle
- **id:** `83cb71bb-9f5e-4905-8748-e905f2ecf42a`
- **source:** onboarding
- **slug:** `dimora-in-prato-affittacamere-in-prato-della-val-padova`
- **città:** Padova
- **indirizzo:** Via Michele Sanmicheli, 54, 35126 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-in-prato-affittacamere-in-prato-della-val-padova
- **sito:** https://dimorainprato.bandj.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=17115399268550988496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-in-prato-affittacamere-in-prato-della-val-padova.it.html

### 20. Erik Langer Pedrocchi Suites
- **id:** `03d789f7-fc77-4583-a296-12a419369ee5`
- **source:** onboarding
- **slug:** `erik-langer-pedrocchi-suites-padova`
- **città:** Padova
- **indirizzo:** P.za della Garzeria, 2, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/erik-langer-pedrocchi-suites-padova
- **sito:** https://www.eriklanger.it/
- **Google Maps:** https://maps.google.com/?cid=11528045365649849007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/erik-langer-pedrocchi-suites-padova.it.html

### 21. Fattoria Danieletto
- **id:** `50c2a4bf-0984-4937-860a-a4bdab3d64c3`
- **source:** onboarding
- **slug:** `fattoria-danieletto-padova`
- **città:** Padova
- **indirizzo:** Via Costigliola Monticello, 3, 35037 Villa PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-danieletto-padova
- **sito:** http://www.fattoriadanieletto.it/
- **Google Maps:** https://maps.google.com/?cid=9627731137052551274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-danieletto-padova.it.html

### 22. Grace House Padova
- **id:** `686d6169-900f-457c-9e6f-1470204cefde`
- **source:** hotel
- **slug:** `grace-house-padova-padova`
- **città:** Padova
- **indirizzo:** Via Giovanni Lazara, 31, 35127 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grace-house-padova-padova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5623051772083441662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grace-house-padova-padova.it.html

### 23. HORNEL room
- **id:** `be964881-98e2-4177-bf9e-e6f67d543b34`
- **source:** onboarding
- **slug:** `hornel-room-padova`
- **città:** Padova
- **indirizzo:** Via Franzela, 3, 35135 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hornel-room-padova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7086061791553189174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hornel-room-padova.it.html

### 24. Hotel Al Cason
- **id:** `5ca20433-cac9-42ad-998f-d13ea29d3d00`
- **source:** onboarding
- **slug:** `hotel-al-cason-padova`
- **città:** Padova
- **indirizzo:** Via Fra' Paolo Sarpi, 40, 35138 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-cason-padova
- **sito:** https://www.hotelalcason.com/
- **Google Maps:** https://maps.google.com/?cid=3744782594268413625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-cason-padova.it.html

### 25. Hotel al Prato
- **id:** `2853ca64-4a05-48ee-999a-aaa8cb00e783`
- **source:** onboarding
- **slug:** `hotel-al-prato-padova`
- **città:** Padova
- **indirizzo:** Via Prato della Valle, 54, 35123 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-prato-padova
- **sito:** http://hotelalpratopadova.it/
- **Google Maps:** https://maps.google.com/?cid=15342947299210537914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-prato-padova.it.html

### 26. Hotel Autostrada
- **id:** `8adb3599-0196-40dc-abe4-55fb6d9498f8`
- **source:** onboarding
- **slug:** `hotel-autostrada-padova`
- **città:** Padova
- **indirizzo:** Via S. Marco, 5, 35129 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-autostrada-padova
- **sito:** http://www.hotelautostrada.com/
- **Google Maps:** https://maps.google.com/?cid=1421388399047335149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-autostrada-padova.it.html

### 27. Hotel Canton dell Orto
- **id:** `6382e9ea-7a55-48a2-9419-e2c143d97aa2`
- **source:** onboarding
- **slug:** `hotel-canton-dell-orto-padova`
- **città:** Padova
- **indirizzo:** Via Donatello, 21, 35123 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-canton-dell-orto-padova
- **sito:** http://www.cantondellorto.com/
- **Google Maps:** https://maps.google.com/?cid=121549791858747451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-canton-dell-orto-padova.it.html

### 28. Hotel Casanova Padova
- **id:** `9f3ec65c-4ee4-43c5-8122-40c88d5003c0`
- **source:** onboarding
- **slug:** `hotel-casanova-padova-padova`
- **città:** Padova
- **indirizzo:** Via Annibale da Bassano, 47, 35135 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casanova-padova-padova
- **sito:** https://www.hotel-casanova.it/
- **Google Maps:** https://maps.google.com/?cid=13488682196945235508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casanova-padova-padova.it.html

### 29. Hotel Europa
- **id:** `d0ee434d-b9a5-42b9-aa52-bf2ee4fb6b5e`
- **source:** onboarding
- **slug:** `hotel-europa-padova`
- **città:** Padova
- **indirizzo:** Largo Europa, 9/10, 35137 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-padova
- **sito:** http://www.hoteleuropapd.it/
- **Google Maps:** https://maps.google.com/?cid=11838114127127372948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-padova.it.html

### 30. Hotel Garibaldi
- **id:** `0fa89a06-865f-4030-9838-82a26312d101`
- **source:** onboarding
- **slug:** `hotel-garibaldi-padova`
- **città:** Padova
- **indirizzo:** Via S. Marco, 63, 35129 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garibaldi-padova
- **sito:** http://www.hotelgaribaldi.com/
- **Google Maps:** https://maps.google.com/?cid=13499104568539388622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garibaldi-padova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
