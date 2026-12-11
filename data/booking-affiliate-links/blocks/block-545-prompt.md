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

## Batch 545 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Courtyard by Marriott Regina Downtown
- **id:** `98223914-b045-4d3d-9628-5e9d303122a6`
- **source:** onboarding
- **slug:** `courtyard-by-marriott-regina-downtown-regina`
- **città:** Regina
- **indirizzo:** 1717 Victoria Avenue, Regina, SK S4P 0P9, Canada
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/courtyard-by-marriott-regina-downtown-regina
- **sito:** https://www.marriott.com/en-us/hotels/yqrcy-courtyard-regina-downtown/overview/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Courtyard%20by%20Marriott%20Regina%20Downtown%2050.4438%20-104.6195
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/courtyard-by-marriott-regina-downtown-regina.it.html

### 2. Delta Hotels by Marriott Regina
- **id:** `4b4edd18-2ae9-4c0e-b535-d5196f064e9c`
- **source:** onboarding
- **slug:** `delta-hotels-by-marriott-regina-regina`
- **città:** Regina
- **indirizzo:** 1919 Saskatchewan Drive, Regina, SK S4P 4H2, Canada
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delta-hotels-by-marriott-regina-regina
- **sito:** https://www.marriott.com/en-us/hotels/yqrak-delta-hotels-regina/overview/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Delta%20Hotels%20by%20Marriott%20Regina%2050.4076%20-104.5869
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delta-hotels-by-marriott-regina-regina.it.html

### 3. The Hotel Saskatchewan, Autograph Collection
- **id:** `a2a1dfbc-c232-4cbe-b2b0-2a349fe1f86e`
- **source:** onboarding
- **slug:** `the-hotel-saskatchewan-autograph-collection-regina`
- **città:** Regina
- **indirizzo:** 2125 Victoria Avenue, Regina, SK S4P 0S3, Canada
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-hotel-saskatchewan-autograph-collection-regina
- **sito:** https://www.marriott.com/en-us/hotels/yqrak-the-hotel-saskatchewan-autograph-collection/overview/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=The%20Hotel%20Saskatchewan%2C%20Autograph%20Collection%2050.4422%20-104.6107
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-hotel-saskatchewan-autograph-collection-regina.it.html

### 4. Agriturismo L'Uliveto
- **id:** `cf890d65-ce81-4ff9-97ac-c23c9f930075`
- **source:** onboarding
- **slug:** `agriturismo-l-uliveto-reitano`
- **città:** Reitano
- **indirizzo:** C.da Drago Lucida, 98070 Reitano ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-uliveto-reitano
- **sito:** http://www.luliveto.net/
- **Google Maps:** https://maps.google.com/?cid=8421257791409859416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-uliveto-reitano.it.html

### 5. B&B 3 Medaglie
- **id:** `18e05f6f-c3d7-4026-881e-3e945c7389a8`
- **source:** onboarding
- **slug:** `b-b-3-medaglie-rende`
- **città:** Rende
- **indirizzo:** Via Alessandro Volta, 14, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-3-medaglie-rende
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17312066618863354080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-3-medaglie-rende.it.html

### 6. Bed & Breakfast Lufra
- **id:** `10138943-5f95-44e3-b167-0f4d5b9998e1`
- **source:** onboarding
- **slug:** `bed-breakfast-lufra-rende`
- **città:** Rende
- **indirizzo:** Via G. Marconi, 80, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-lufra-rende
- **sito:** https://www.facebook.com/pg/Bed-breakfast-Lufra-328301317971833/about/?ref=page_internal
- **Google Maps:** https://maps.google.com/?cid=12903526038372375078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-lufra-rende.it.html

### 7. Domus Grand Hotel
- **id:** `8b95d04d-8b9c-40ef-ba4c-3522f20ced78`
- **source:** onboarding
- **slug:** `domus-grand-hotel-rende`
- **città:** Rende
- **indirizzo:** Via G. L. Bernini, 6, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-grand-hotel-rende
- **sito:** http://www.grandhoteldomus.it/
- **Google Maps:** https://maps.google.com/?cid=16758233931814208857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-grand-hotel-rende.it.html

### 8. Floris Hotel
- **id:** `9535cc13-518c-4483-b721-1f67a5f36b41`
- **source:** onboarding
- **slug:** `floris-hotel-rende`
- **città:** Rende
- **indirizzo:** Via E. Maiorana, 22, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/floris-hotel-rende
- **sito:** https://hotelflorisrende.com/
- **Google Maps:** https://maps.google.com/?cid=6499682927329281450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/floris-hotel-rende.it.html

### 9. Hotel Europa
- **id:** `690ca5c9-2e43-4375-821f-7743fc1855a4`
- **source:** onboarding
- **slug:** `hotel-europa-rende`
- **città:** Rende
- **indirizzo:** Via Kennedy, 29L, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-rende
- **sito:** https://www.europahotelcosenza.it/
- **Google Maps:** https://maps.google.com/?cid=16812222691609888161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-rende.it.html

### 10. Hotel San Francesco
- **id:** `c169d657-807d-416f-a28e-89ad34d46806`
- **source:** onboarding
- **slug:** `hotel-san-francesco-rende`
- **città:** Rende
- **indirizzo:** Via Giuseppe Ungaretti, 2, 87036 Rende CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-francesco-rende
- **sito:** https://www.hsf.it/
- **Google Maps:** https://maps.google.com/?cid=11671422597457351814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-francesco-rende.it.html

### 11. Residence La Castellana
- **id:** `508b8a13-462d-46d0-9bff-fad3172740c8`
- **source:** onboarding
- **slug:** `residence-la-castellana-camposampiero`
- **città:** Resana
- **indirizzo:** Via Monte Grappa, 54U, 31023 Resana TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-castellana-camposampiero
- **sito:** https://www.facebook.com/ResidenceLaCastellanaResana/
- **Google Maps:** https://maps.google.com/?cid=13955839545240647700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-castellana-camposampiero.it.html

### 12. Agriturismo la Virginia
- **id:** `d9106b03-5c94-42e8-9568-192bf1281b58`
- **source:** onboarding
- **slug:** `agriturismo-la-virginia-balangero`
- **città:** Revello
- **indirizzo:** Via Valle Po, 70 Frazione Morra San Martino, 12036 Revello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-virginia-balangero
- **sito:** https://www.lavirginia.it/
- **Google Maps:** https://maps.google.com/?cid=13107313582284555061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-virginia-balangero.it.html

### 13. Boulevard 900
- **id:** `2305ce98-f669-488c-8663-8a11a814cdee`
- **source:** onboarding
- **slug:** `boulevard-900-revello`
- **città:** Revello
- **indirizzo:** Viale Umberto I, nr.41, 12036 Revello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boulevard-900-revello
- **sito:** http://www.boulevard900.it/
- **Google Maps:** https://maps.google.com/?cid=791297326014420759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boulevard-900-revello.it.html

### 14. Villa Maria Sole - Bed & Breakfast
- **id:** `40c16a74-ad2c-4c8a-b047-495d6644564b`
- **source:** onboarding
- **slug:** `villa-maria-sole-bed-breakfast-revello`
- **città:** Revello
- **indirizzo:** Via Traversa Barge, 4, 12036 Revello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-sole-bed-breakfast-revello
- **sito:** http://www.villamariasole.it/
- **Google Maps:** https://maps.google.com/?cid=10535614637080868639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-sole-bed-breakfast-revello.it.html

### 15. B&B Al Giardino dei Laghi
- **id:** `6d0512da-920a-43ec-853c-df8f76abc95c`
- **source:** onboarding
- **slug:** `b-b-al-giardino-dei-laghi-revine-lago`
- **città:** Revine Lago
- **indirizzo:** Via Grava Giuseppe, 1 A, 31020 Revine Lago TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-giardino-dei-laghi-revine-lago
- **sito:** https://www.algiardinodeilaghi.com/
- **Google Maps:** https://maps.google.com/?cid=1955892639640586391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-giardino-dei-laghi-revine-lago.it.html

### 16. Hotel Alla Sosta
- **id:** `d71b6137-777a-415d-8f7b-1beadb4c494c`
- **source:** onboarding
- **slug:** `hotel-alla-sosta-rezzato`
- **città:** Rezzato
- **indirizzo:** Via Alcide de Gasperi, 93, 25086 Rezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-sosta-rezzato
- **sito:** http://www.hotelallasosta.it/
- **Google Maps:** https://maps.google.com/?cid=5840614080533513452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-sosta-rezzato.it.html

### 17. Hotel La Pina
- **id:** `89575da3-a15c-4d18-a440-03f3ac561353`
- **source:** onboarding
- **slug:** `hotel-la-pina-rezzato`
- **città:** Rezzato
- **indirizzo:** Via Giuseppe Garibaldi, 98, 25086 Rezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pina-rezzato
- **sito:** http://www.lapina.it/
- **Google Maps:** https://maps.google.com/?cid=9876168891080009350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pina-rezzato.it.html

### 18. Hotel Sogno
- **id:** `9374fff6-6dcf-4798-b6cd-7a819cd24360`
- **source:** onboarding
- **slug:** `hotel-sogno-rezzato`
- **città:** Rezzato
- **indirizzo:** Via Alcide de Gasperi, 261, 25086 Rezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sogno-rezzato
- **sito:** http://www.sognohotel.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=16186598408304709469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sogno-rezzato.it.html

### 19. Villa Fenaroli Palace Hotel
- **id:** `ee51fe7f-d895-4638-8ac7-595b99b24903`
- **source:** onboarding
- **slug:** `villa-fenaroli-palace-hotel-rezzato`
- **città:** Rezzato
- **indirizzo:** Via Giuseppe Mazzini, 14, 25086 Rezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fenaroli-palace-hotel-rezzato
- **sito:** http://www.villafenaroli.it/
- **Google Maps:** https://maps.google.com/?cid=5562894200356787794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fenaroli-palace-hotel-rezzato.it.html

### 20. AB&B LEONARDO
- **id:** `b6a4c824-ccfd-4039-8545-0cb0b68c61a5`
- **source:** onboarding
- **slug:** `ab-b-leonardo-rho`
- **città:** Rho
- **indirizzo:** Via Torino, 40, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ab-b-leonardo-rho
- **sito:** http://www.leonardorhofiera.com/
- **Google Maps:** https://maps.google.com/?cid=2588136147849582440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ab-b-leonardo-rho.it.html

### 21. AdriroomsRho
- **id:** `b47e492b-5cb2-43d9-bcd5-482626d514d9`
- **source:** onboarding
- **slug:** `adriroomsrho-rho`
- **città:** Rho
- **indirizzo:** Via Bruno Buozzi, 31, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adriroomsrho-rho
- **sito:** https://www.adriroomsrho.it/
- **Google Maps:** https://maps.google.com/?cid=10170006486271511579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adriroomsrho-rho.it.html

### 22. Anjoy&Bleev Rooms - Rho Fiera
- **id:** `90a96376-5fb6-41ae-9805-adf5db6dfe07`
- **source:** onboarding
- **slug:** `anjoy-bleev-rooms-rho-fiera-rho`
- **città:** Rho
- **indirizzo:** fronte Eni Station, Via Pace, 85, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anjoy-bleev-rooms-rho-fiera-rho
- **sito:** https://www.abrooms.it/
- **Google Maps:** https://maps.google.com/?cid=16001794971179961632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anjoy-bleev-rooms-rho-fiera-rho.it.html

### 23. B&B Amelie
- **id:** `91a7dd3f-ae8d-47fc-9d77-89376a8cfa38`
- **source:** onboarding
- **slug:** `b-b-amelie-rho`
- **città:** Rho
- **indirizzo:** Via Bruno Buozzi, 27, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amelie-rho
- **sito:** https://beb.it/amelierho
- **Google Maps:** https://maps.google.com/?cid=10407341547443155700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amelie-rho.it.html

### 24. Bed
- **id:** `bf94c2aa-f67d-4d45-bc43-fa871ec7b865`
- **source:** onboarding
- **slug:** `bed-rho`
- **città:** Rho
- **indirizzo:** Piazza della Libertà, 5, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-rho
- **sito:** https://www.bedgruppo.com/it
- **Google Maps:** https://maps.google.com/?cid=7527891926154825940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-rho.it.html

### 25. Bed Rho Fiera
- **id:** `e635dee0-b4c9-4d6b-8bd4-58a7c4818eb1`
- **source:** onboarding
- **slug:** `bed-rho-fiera-rho`
- **città:** Rho
- **indirizzo:** Via Enrico Toti, 18, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-rho-fiera-rho
- **sito:** https://www.bedgruppo.com/it
- **Google Maps:** https://maps.google.com/?cid=7302490633104174568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-rho-fiera-rho.it.html

### 26. Exclusive Passion
- **id:** `a804fbc5-807f-4fcc-b764-8e2e113b43ec`
- **source:** onboarding
- **slug:** `exclusive-passion-rho`
- **città:** Rho
- **indirizzo:** Via Magenta, 85, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/exclusive-passion-rho
- **sito:** https://www.oasipassionfiera.it/
- **Google Maps:** https://maps.google.com/?cid=172242126008465517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/exclusive-passion-rho.it.html

### 27. Expo Residence Rho
- **id:** `a3c179e7-3a40-4e84-9581-d546326c1c81`
- **source:** onboarding
- **slug:** `expo-residence-rho-rho`
- **città:** Rho
- **indirizzo:** Via Pace, 23, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/expo-residence-rho-rho
- **sito:** https://www.exporesidencerho.com/
- **Google Maps:** https://maps.google.com/?cid=14014533049643811487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/expo-residence-rho-rho.it.html

### 28. Holiday Rooms Rho
- **id:** `8cb751b5-9885-455a-a688-b23719c55eb1`
- **source:** onboarding
- **slug:** `holiday-rooms-rho-rho`
- **città:** Rho
- **indirizzo:** Via Monfalcone, 5, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-rooms-rho-rho
- **sito:** https://www.holidayroomsrho.com/
- **Google Maps:** https://maps.google.com/?cid=7021531021268454033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-rooms-rho-rho.it.html

### 29. Hotel Esperia
- **id:** `06e10d31-987c-45ae-94cd-c9ae6ab69816`
- **source:** onboarding
- **slug:** `hotel-esperia-rho`
- **città:** Rho
- **indirizzo:** Piazza della Libertà, 2, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-esperia-rho
- **sito:** http://www.hotelesperiarho.com/
- **Google Maps:** https://maps.google.com/?cid=10428520012832873331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-esperia-rho.it.html

### 30. Infinity Passion
- **id:** `3c71e2f5-e299-44df-9804-02a5092ef359`
- **source:** onboarding
- **slug:** `infinity-passion-rho`
- **città:** Rho
- **indirizzo:** Via Magenta, 85 a, 20017 Rho MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/infinity-passion-rho
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5645223968642314663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/infinity-passion-rho.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
