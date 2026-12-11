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

## Batch 341 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Palazzo Cerami Catania
- **id:** `bcf0fca7-3c93-42af-8b6c-9276903a54bc`
- **source:** onboarding
- **slug:** `bed-breakfast-palazzo-cerami-catania-catania`
- **città:** Catania
- **indirizzo:** Via Cerami, 11, 95124 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palazzo-cerami-catania-catania
- **sito:** http://www.palazzoceramisicilia.com/
- **Google Maps:** https://maps.google.com/?cid=1162190505133418199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palazzo-cerami-catania-catania.it.html

### 2. Bed and breakfast
- **id:** `6a00e68a-b023-4f75-bee7-0328d98e5e9f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-catania`
- **città:** Catania
- **indirizzo:** Via Salvatore Paola, 13, 95125 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-catania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=571281519395640199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-catania.it.html

### 3. Bed and Breakfast Bella Stella
- **id:** `3de6644e-f010-4c9d-9045-6ad832a15249`
- **source:** onboarding
- **slug:** `bed-and-breakfast-bella-stella-catania`
- **città:** Catania
- **indirizzo:** Via Vittorio Emanuele II, 319, 95124 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-bella-stella-catania
- **sito:** https://www.bellastellaweb.com/
- **Google Maps:** https://maps.google.com/?cid=16417125810717585928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-bella-stella-catania.it.html

### 4. Bed and Breakfast City Fair
- **id:** `0ca1f70b-e863-4b1a-ac44-e2adbe9e0cc3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-city-fair-catania`
- **città:** Catania
- **indirizzo:** Via Costarelli, 23, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-city-fair-catania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14434465320022110677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-city-fair-catania.it.html

### 5. bed e breakfast - Apartment- storico 17
- **id:** `a50dda10-827f-484c-8bc6-2cd506a1368b`
- **source:** onboarding
- **slug:** `bed-e-breakfast-apartment-storico-17-catania`
- **città:** Catania
- **indirizzo:** Via Antonino di Sangiuliano, 17, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-apartment-storico-17-catania
- **sito:** https://bebstorico17.it/
- **Google Maps:** https://maps.google.com/?cid=560016813613302042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-apartment-storico-17-catania.it.html

### 6. bed-da Catania rooms
- **id:** `da9340d7-d5f5-45d0-9e9f-5cbbae267365`
- **source:** onboarding
- **slug:** `bed-da-catania-rooms-catania`
- **città:** Catania
- **indirizzo:** C.so Sicilia, 40, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-da-catania-rooms-catania
- **sito:** https://www.beddacatania.it/
- **Google Maps:** https://maps.google.com/?cid=2287103632918822118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-da-catania-rooms-catania.it.html

### 7. Best Western Hotel Mediterraneo
- **id:** `adb6a10c-fd45-4ec1-8eaf-27d6922b9771`
- **source:** onboarding
- **slug:** `best-western-hotel-mediterraneo-catania`
- **città:** Catania
- **indirizzo:** Via Dottor Consoli, 27, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-mediterraneo-catania
- **sito:** http://www.hotelmediterraneoct.com/
- **Google Maps:** https://maps.google.com/?cid=17745365472992253426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-mediterraneo-catania.it.html

### 8. Boutique Hotel 20 Miglia
- **id:** `d2bef696-bbd7-48a0-a457-072e86a8ec14`
- **source:** onboarding
- **slug:** `boutique-hotel-20-miglia-catania`
- **città:** Catania
- **indirizzo:** Via Monsignor Ventimiglia, 168, 95129 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-20-miglia-catania
- **sito:** http://www.20migliahotel.com/
- **Google Maps:** https://maps.google.com/?cid=9754507700235100648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-20-miglia-catania.it.html

### 9. Casa D'aria
- **id:** `93eba941-6b15-44bf-962e-375bba3a0168`
- **source:** onboarding
- **slug:** `casa-d-aria-catania`
- **città:** Catania
- **indirizzo:** Via Pietro Antonio Coppola, 14, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-d-aria-catania
- **sito:** https://www.casadaria.it/
- **Google Maps:** https://maps.google.com/?cid=5810170571872438179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-d-aria-catania.it.html

### 10. Catania Centro Rooms
- **id:** `3e2e00c8-d989-4bac-aeeb-bad104cb7702`
- **source:** onboarding
- **slug:** `catania-centro-rooms-catania`
- **città:** Catania
- **indirizzo:** Viale Regina Margherita, 2, 95125 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/catania-centro-rooms-catania
- **sito:** https://cataniacentrorooms.it/
- **Google Maps:** https://maps.google.com/?cid=12259321436112152845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/catania-centro-rooms-catania.it.html

### 11. Catania Etnea Bed and breakfast
- **id:** `8d3decb7-7c1e-4827-a555-a10bf2f512ef`
- **source:** onboarding
- **slug:** `catania-etnea-bed-and-breakfast-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 196, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/catania-etnea-bed-and-breakfast-catania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3881370625091641191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/catania-etnea-bed-and-breakfast-catania.it.html

### 12. Centrum Hotel Catania
- **id:** `6fd03a69-3963-435e-a828-d5eedb248578`
- **source:** onboarding
- **slug:** `centrum-hotel-catania-catania`
- **città:** Catania
- **indirizzo:** Via Monsignor Ventimiglia, 37, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centrum-hotel-catania-catania
- **sito:** http://www.centrumhotelcatania.it/
- **Google Maps:** https://maps.google.com/?cid=6088279285029523827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centrum-hotel-catania-catania.it.html

### 13. Charme Catania Central Suites
- **id:** `00eb4569-6266-4056-b0fa-8d62707da311`
- **source:** onboarding
- **slug:** `charme-catania-central-suites-catania`
- **città:** Catania
- **indirizzo:** Via Collegiata, 5, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charme-catania-central-suites-catania
- **sito:** https://charmesuites.it/
- **Google Maps:** https://maps.google.com/?cid=10937822398973876603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charme-catania-central-suites-catania.it.html

### 14. Corso Italia 72 B&B
- **id:** `f40dca19-56f9-4414-bfc0-884ff34eabd8`
- **source:** onboarding
- **slug:** `corso-italia-72-b-b-catania`
- **città:** Catania
- **indirizzo:** Corso Italia, 72, 95129 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corso-italia-72-b-b-catania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9996511776993958842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corso-italia-72-b-b-catania.it.html

### 15. Duomo Suite & SPA
- **id:** `67dcad66-c18b-4e59-95f0-64bca7b9f47c`
- **source:** onboarding
- **slug:** `duomo-suite-spa-catania`
- **città:** Catania
- **indirizzo:** Via Giuseppe Garibaldi, 23, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duomo-suite-spa-catania
- **sito:** http://www.duomosuitesespa.it/
- **Google Maps:** https://maps.google.com/?cid=8038785239240798535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duomo-suite-spa-catania.it.html

### 16. Etna Suite
- **id:** `28bf759b-089e-48a2-81da-861313afa7a6`
- **source:** onboarding
- **slug:** `etna-suite-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 290, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-suite-catania
- **sito:** https://www.etnasuite.com/
- **Google Maps:** https://maps.google.com/?cid=7622995999476170965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-suite-catania.it.html

### 17. Four Points by Sheraton Catania
- **id:** `9eef5100-2d7f-4c98-b25b-bb9a0cae2a5d`
- **source:** onboarding
- **slug:** `four-points-by-sheraton-catania-catania`
- **città:** Catania
- **indirizzo:** Via Antonello Da Messina 45 Aci Castello, 95021 Catania, CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-points-by-sheraton-catania-catania
- **sito:** https://www.marriott.com/en-us/hotels/ctasi-four-points-catania-hotel-and-conference-center/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=5166330216941891735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-points-by-sheraton-catania-catania.it.html

### 18. Habitat Boutique Hotel
- **id:** `58cfe91f-ccd6-47e9-830a-e68eaf0a57d1`
- **source:** onboarding
- **slug:** `habitat-boutique-hotel-catania`
- **città:** Catania
- **indirizzo:** Via Teatro Massimo, 29, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/habitat-boutique-hotel-catania
- **sito:** https://www.habitatboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=14737848775835957601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/habitat-boutique-hotel-catania.it.html

### 19. Hotel & Residence | Sicilia | Catania
- **id:** `02791a3e-4288-4a1f-af94-2a9ba0ed6764`
- **source:** onboarding
- **slug:** `hotel-residence-sicilia-catania-carlentini`
- **città:** Catania
- **indirizzo:** Via Libeccio, 50, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-sicilia-catania-carlentini
- **sito:** http://costadelsolevacanze.it/
- **Google Maps:** https://maps.google.com/?cid=9519076008645217790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-sicilia-catania-carlentini.it.html

### 20. Hotel Bastiò Suites | Suite Lusso Catania
- **id:** `8b39318f-2d2d-4090-b214-010548675a95`
- **source:** onboarding
- **slug:** `hotel-bastio-suites-suite-lusso-catania-catania`
- **città:** Catania
- **indirizzo:** Via Cardinale Dusmet, 37, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bastio-suites-suite-lusso-catania-catania
- **sito:** https://www.bastiosuites.it/
- **Google Maps:** https://maps.google.com/?cid=16799240267479950929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bastio-suites-suite-lusso-catania-catania.it.html

### 21. Hotel Biscari
- **id:** `9a181bfc-ccf2-4edc-a6cf-5c5acf0346aa`
- **source:** onboarding
- **slug:** `hotel-biscari-catania`
- **città:** Catania
- **indirizzo:** Via Giovanni Anzalone, 7, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-biscari-catania
- **sito:** https://www.hotelbiscaricatania.com/
- **Google Maps:** https://maps.google.com/?cid=9070875636787328869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-biscari-catania.it.html

### 22. Hotel Catania Town
- **id:** `aca50230-85bf-4086-b3e7-bc52d54378ab`
- **source:** onboarding
- **slug:** `hotel-catania-town-catania`
- **città:** Catania
- **indirizzo:** Via Santa Maria di Betlem, 18, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-catania-town-catania
- **sito:** https://www.hotelcataniatown.com/
- **Google Maps:** https://maps.google.com/?cid=10113865369576364615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-catania-town-catania.it.html

### 23. Hotel Costanza
- **id:** `dc439860-b69f-48bc-99d8-c76b4c2a18cd`
- **source:** onboarding
- **slug:** `hotel-costanza-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 196, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costanza-catania
- **sito:** https://www.booking.com/hotel/it/costanza-catania.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=3527500241835081912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costanza-catania.it.html

### 24. Hotel Etnea 316
- **id:** `ec7f2bc3-ded8-4b76-bee4-69312ed673c0`
- **source:** onboarding
- **slug:** `hotel-etnea-316-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 316, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-etnea-316-catania
- **sito:** http://www.hoteletnea316.it/
- **Google Maps:** https://maps.google.com/?cid=3080069855775922340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-etnea-316-catania.it.html

### 25. Hotel Gresi S. N. C. di Virgillito Salvatore
- **id:** `5f39e751-09cd-4e57-a992-a42f2e4ccdc3`
- **source:** onboarding
- **slug:** `hotel-gresi-s-n-c-di-virgillito-salvatore-catania`
- **città:** Catania
- **indirizzo:** Via Pacini, 28, 95129 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gresi-s-n-c-di-virgillito-salvatore-catania
- **sito:** http://www.hotelgresicatania.com/italiano/
- **Google Maps:** https://maps.google.com/?cid=14452537812630285609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gresi-s-n-c-di-virgillito-salvatore-catania.it.html

### 26. Hotel la Ville
- **id:** `540fdd5b-67fc-49fb-9478-0fbdb2e9eb4f`
- **source:** onboarding
- **slug:** `hotel-la-ville-catania`
- **città:** Catania
- **indirizzo:** Via Claudio Monteverdi, 15, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-ville-catania
- **sito:** https://www.hotellaville.it/
- **Google Maps:** https://maps.google.com/?cid=7977660868906801088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-ville-catania.it.html

### 27. Hotel NH Catania Centro
- **id:** `2751db30-88c2-4797-abd7-cf0d852f670f`
- **source:** onboarding
- **slug:** `hotel-nh-catania-centro-catania`
- **città:** Catania
- **indirizzo:** Piazza Trento, 13, 95129 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-catania-centro-catania
- **sito:** https://www.nh-hotels.com/en/hotel/nh-catania-centro?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=6764531545330724696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-catania-centro-catania.it.html

### 28. Hotel Sofia
- **id:** `faf49ab5-b928-4816-93da-9eb12ed7ac2e`
- **source:** onboarding
- **slug:** `hotel-sofia-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 196, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sofia-catania
- **sito:** http://www.hotel-sofia.it/
- **Google Maps:** https://maps.google.com/?cid=4723857939404442206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sofia-catania.it.html

### 29. Hotel Valentino
- **id:** `0c852394-aa71-4fef-ae7e-f8f01248e640`
- **source:** onboarding
- **slug:** `hotel-valentino-catania`
- **città:** Catania
- **indirizzo:** Piazza Turi Ferro, 39, 95131 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valentino-catania
- **sito:** http://www.hotelvalentinocatania.com/
- **Google Maps:** https://maps.google.com/?cid=15623394101984575524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valentino-catania.it.html

### 30. Hotel Villa Cibele
- **id:** `f6a6b462-3dc5-43fb-845e-9d5247c2cbb1`
- **source:** onboarding
- **slug:** `hotel-villa-cibele-catania`
- **città:** Catania
- **indirizzo:** Via Francesco Marletta, 17b, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-cibele-catania
- **sito:** https://www.villacibele.it/
- **Google Maps:** https://maps.google.com/?cid=9938914649545131297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-cibele-catania.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
