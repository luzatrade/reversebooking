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

## Batch 387 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Fornetta
- **id:** `5d137e58-a75e-4d35-8b28-c2d0bd25333f`
- **source:** onboarding
- **slug:** `agriturismo-la-fornetta-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Ladino, 283, 44124 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fornetta-bagnolo-di-po
- **sito:** https://sites.google.com/view/lafornetta
- **Google Maps:** https://maps.google.com/?cid=17010086929014414535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fornetta-bagnolo-di-po.it.html

### 2. Al Saraceno - Antica Dimora
- **id:** `c72e4e15-b2b6-43ea-b89b-ab8bfb89a887`
- **source:** onboarding
- **slug:** `al-saraceno-antica-dimora-canaro`
- **città:** Ferrara
- **indirizzo:** Via della Paglia, 26/A, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-saraceno-antica-dimora-canaro
- **sito:** https://www.alsaracenoferrara.com/
- **Google Maps:** https://maps.google.com/?cid=4383450405735689328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-saraceno-antica-dimora-canaro.it.html

### 3. Astra Hotel
- **id:** `791ad64e-2118-4942-afa8-9c305c7d6b0b`
- **source:** onboarding
- **slug:** `astra-hotel-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Viale Cavour, 55, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astra-hotel-bagnolo-di-po
- **sito:** http://www.astrahotel.info/
- **Google Maps:** https://maps.google.com/?cid=3699741571734000929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astra-hotel-bagnolo-di-po.it.html

### 4. Avanguardia Art Club
- **id:** `01510a73-5ed8-46cf-b3bd-dde6fe68932b`
- **source:** onboarding
- **slug:** `avanguardia-art-club-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Borgo dei Leoni, 99, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/avanguardia-art-club-bagnolo-di-po
- **sito:** https://avanguardiaart-club.it/
- **Google Maps:** https://maps.google.com/?cid=16740397950104201027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/avanguardia-art-club-bagnolo-di-po.it.html

### 5. B&B HOTEL Ferrara
- **id:** `d8348867-6906-4c98-99fb-ea75fd062005`
- **source:** onboarding
- **slug:** `b-b-hotel-ferrara-ferrara`
- **città:** Ferrara
- **indirizzo:** Via Giovan Battista Pigna, 5/7, 44100 Ferrara FE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-ferrara-ferrara
- **sito:** https://www.hotel-bb.com/it/hotel/ferrara?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=17938617379117292824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-ferrara-ferrara.it.html

### 6. B&B IL GIRAMONDO FERRARA
- **id:** `ec0044eb-be08-4268-bdb4-618ca7fa274d`
- **source:** onboarding
- **slug:** `b-b-il-giramondo-ferrara-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Viale Cavour, 10, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giramondo-ferrara-bagnolo-di-po
- **sito:** https://giramondoferrara.com/
- **Google Maps:** https://maps.google.com/?cid=13445102411650793935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giramondo-ferrara-bagnolo-di-po.it.html

### 7. B&B La Chance CIN IT038008B45PRASR8Q
- **id:** `36eb1767-8d9b-4401-9dcb-0ccee9756030`
- **source:** onboarding
- **slug:** `b-b-la-chance-cin-it038008b45prasr8q-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Guglielmo Marconi, 162, 44122 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-chance-cin-it038008b45prasr8q-bagnolo-di-po
- **sito:** https://www.booking.com/hotel/it/la-chance-ferrara.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=6024363965641547004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-chance-cin-it038008b45prasr8q-bagnolo-di-po.it.html

### 8. Bed and Breakfast Al Fluviale
- **id:** `c313a713-50cb-4ced-934d-700411161696`
- **source:** onboarding
- **slug:** `bed-and-breakfast-al-fluviale-ferrara`
- **città:** Ferrara
- **indirizzo:** Via Darsena, 4, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-al-fluviale-ferrara
- **sito:** https://www.hotelsandiamo.com/al-fluviale/
- **Google Maps:** https://maps.google.com/?cid=11767361366268379619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-al-fluviale-ferrara.it.html

### 9. Best Western Palace Inn Hotel
- **id:** `79d586b6-4882-46ef-8cf4-d753f324f715`
- **source:** onboarding
- **slug:** `best-western-palace-inn-hotel-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Eridano, 2, 44122 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-palace-inn-hotel-bagnolo-di-po
- **sito:** http://www.palaceinnferrara.it/
- **Google Maps:** https://maps.google.com/?cid=4187905412277164056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-palace-inn-hotel-bagnolo-di-po.it.html

### 10. Boutique Hotel Ferrara
- **id:** `e8cc312f-a486-4e01-b896-ed6d815492d4`
- **source:** onboarding
- **slug:** `boutique-hotel-ferrara-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Piazzale della Castellina, 1, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-ferrara-bagnolo-di-po
- **sito:** http://www.boutiquehotelferrara.it/
- **Google Maps:** https://maps.google.com/?cid=10581092851987995101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-ferrara-bagnolo-di-po.it.html

### 11. CameraCafè Ferrara
- **id:** `0ddb7a84-7f68-41f3-b6f8-df152c64a23a`
- **source:** onboarding
- **slug:** `cameracafe-ferrara-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Borgo dei Leoni, 91, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cameracafe-ferrara-bagnolo-di-po
- **sito:** https://www.cameracafeferrara.com/
- **Google Maps:** https://maps.google.com/?cid=4389805160356566262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cameracafe-ferrara-bagnolo-di-po.it.html

### 12. Casaforte La Bastide
- **id:** `dfa16f21-5ab4-44ef-a817-d73a8038f666`
- **source:** onboarding
- **slug:** `casaforte-la-bastide-canaro`
- **città:** Ferrara
- **indirizzo:** Via dei Calzolai, 457, 44123 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casaforte-la-bastide-canaro
- **sito:** https://www.casafortelabastide.com/
- **Google Maps:** https://maps.google.com/?cid=8006775133478803619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casaforte-la-bastide-canaro.it.html

### 13. Corte Galluresi
- **id:** `61eda8f0-60ca-4b82-b5ae-7033481d0f63`
- **source:** onboarding
- **slug:** `corte-galluresi-bb-ferrara`
- **città:** Ferrara
- **indirizzo:** Via Rampari di San Rocco, 14, 44121 Ferrara (FE), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-galluresi-bb-ferrara
- **sito:** https://www.cortegalluresi.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Corte%20Galluresi%2044.83411%2011.625412
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-galluresi-bb-ferrara.it.html

### 14. D'Elite Room & Breakfast
- **id:** `e4c72487-3e3b-46d1-a96f-a2f5bfdb37e3`
- **source:** onboarding
- **slug:** `d-elite-room-breakfast-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Francesco del Cossa, 9, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/d-elite-room-breakfast-bagnolo-di-po
- **sito:** https://www.delite.it/
- **Google Maps:** https://maps.google.com/?cid=5352556035316900817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/d-elite-room-breakfast-bagnolo-di-po.it.html

### 15. Dimora della Ghiara
- **id:** `273c4660-ccd0-453f-9a43-92bc1e1febd9`
- **source:** onboarding
- **slug:** `dimora-della-ghiara-canaro`
- **città:** Ferrara
- **indirizzo:** Via Formignana, 21, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-della-ghiara-canaro
- **sito:** https://www.bedandbreakfastferraracentro.it/
- **Google Maps:** https://maps.google.com/?cid=3605501447294991932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-della-ghiara-canaro.it.html

### 16. Eco Rooms Ferrara - Affittacamere
- **id:** `47864dd4-589e-4475-ab54-31b7eb650f7a`
- **source:** onboarding
- **slug:** `eco-rooms-ferrara-affittacamere-canaro`
- **città:** Ferrara
- **indirizzo:** Via del Gambero, 10, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-rooms-ferrara-affittacamere-canaro
- **sito:** http://www.ecoroomsferrara.it/
- **Google Maps:** https://maps.google.com/?cid=12871688044049738268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-rooms-ferrara-affittacamere-canaro.it.html

### 17. Haus Steiner
- **id:** `40c06306-e07b-40e7-a60f-2ece1668784f`
- **source:** onboarding
- **slug:** `haus-steiner-braies-prags`
- **città:** Ferrara
- **indirizzo:** Loc. Braies di Dentro, 52, 39030 Ferrara BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/haus-steiner-braies-prags
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5123531337830431630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/haus-steiner-braies-prags.it.html

### 18. Hotel Baldo
- **id:** `b62b4974-a60c-49fe-ad76-7bb34a48aba3`
- **source:** onboarding
- **slug:** `hotel-baldo-ala`
- **città:** Ferrara
- **indirizzo:** Strada Provinciale 8, 4, 37020 Ferrara di Monte Baldo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baldo-ala
- **sito:** https://www.hotelbaldo.it/
- **Google Maps:** https://maps.google.com/?cid=13015164362675741676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baldo-ala.it.html

### 19. Hotel Daniela
- **id:** `51ba3246-3305-44d1-a282-0a60b8d61b00`
- **source:** onboarding
- **slug:** `hotel-daniela-ferrara`
- **città:** Ferrara
- **indirizzo:** Via Arginone, 198, 44122 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-daniela-ferrara
- **sito:** https://hotel-daniela.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1245225260666285183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-daniela-ferrara.it.html

### 20. Hotel de Prati
- **id:** `246b88f6-8cd0-432a-ac6a-dedb99449afe`
- **source:** onboarding
- **slug:** `hotel-de-prati-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Padiglioni, 5, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-prati-bagnolo-di-po
- **sito:** http://www.hoteldeprati.com/
- **Google Maps:** https://maps.google.com/?cid=7702672123395213747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-prati-bagnolo-di-po.it.html

### 21. Il Giardino di Rebecca
- **id:** `6fe0a030-4562-40d0-9872-d5b3319c3d3b`
- **source:** onboarding
- **slug:** `il-giardino-di-rebecca-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Arginone, 339, 44124 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-rebecca-bagnolo-di-po
- **sito:** https://ilgiardinodirebecca.it/
- **Google Maps:** https://maps.google.com/?cid=3536854852189691771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-rebecca-bagnolo-di-po.it.html

### 22. Last Minute
- **id:** `c320283a-ea92-4797-bde8-831178d5005f`
- **source:** onboarding
- **slug:** `last-minute-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Corso Porta Po, 106, 44120 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/last-minute-bagnolo-di-po
- **sito:** http://www.lastminuteferrara.it/
- **Google Maps:** https://maps.google.com/?cid=11236456149328210966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/last-minute-bagnolo-di-po.it.html

### 23. Le stanze di LaVi
- **id:** `72516fd3-7368-465f-b8d7-9b72e4da784d`
- **source:** onboarding
- **slug:** `le-stanze-di-lavi-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Corso Porta Po, 78, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-lavi-bagnolo-di-po
- **sito:** https://roomstay.eu/le-stanze-di-lavi-ferrara
- **Google Maps:** https://maps.google.com/?cid=6348999605591118655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-lavi-bagnolo-di-po.it.html

### 24. SMART HOTEL FERRARA
- **id:** `587a302a-239c-41b0-8819-2ccbf2257be3`
- **source:** onboarding
- **slug:** `smart-hotel-ferrara-calto`
- **città:** Ferrara
- **indirizzo:** Via S. Romano, 120, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-ferrara-calto
- **sito:** https://www.smarthotelferrara.com/
- **Google Maps:** https://maps.google.com/?cid=18166580874419842448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-ferrara-calto.it.html

### 25. Stella Alpina Hotel
- **id:** `8eb6a355-a99c-4618-bb22-03120bb1d13d`
- **source:** onboarding
- **slug:** `stella-alpina-hotel-brentino-belluno`
- **città:** Ferrara
- **indirizzo:** Piazzale Giovanni Paolo Secondo, 2, 37020 Ferrara di Monte Baldo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-alpina-hotel-brentino-belluno
- **sito:** https://stellaalpinahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=17825424126692772831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-alpina-hotel-brentino-belluno.it.html

### 26. Stella De' Tolomei
- **id:** `aa5681b8-b354-4ceb-9b24-de99fe3cfda7`
- **source:** onboarding
- **slug:** `stella-de-tolomei-calto`
- **città:** Ferrara
- **indirizzo:** Via Cammello, 11, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-de-tolomei-calto
- **sito:** http://stelladetolomei.it/
- **Google Maps:** https://maps.google.com/?cid=2476972839873500915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-de-tolomei-calto.it.html

### 27. theplatformrooms
- **id:** `16687b70-cb6b-4613-9d9c-91e9763b4f8e`
- **source:** onboarding
- **slug:** `theplatformrooms-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Piazzale della Castellina, 1, 44121 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/theplatformrooms-bagnolo-di-po
- **sito:** https://theplatformrooms.it/
- **Google Maps:** https://maps.google.com/?cid=3499201192981088775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/theplatformrooms-bagnolo-di-po.it.html

### 28. B&B Castelvecchio
- **id:** `51d9b7e0-c0ba-417f-91d7-3231cad07f9c`
- **source:** onboarding
- **slug:** `b-b-castelvecchio-ferrere`
- **città:** Ferrere
- **indirizzo:** Via GAETANO GARRETTI DI FERRERE, 4, 14012 Ferrere AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castelvecchio-ferrere
- **sito:** http://www.castelvecchio-ferrere.it/
- **Google Maps:** https://maps.google.com/?cid=12104145677821747532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castelvecchio-ferrere.it.html

### 29. Cascina Monticone
- **id:** `45883f88-ebff-457d-bd89-6c8681c6b260`
- **source:** onboarding
- **slug:** `cascina-monticone-ferrere`
- **città:** Ferrere
- **indirizzo:** S.da Cisterna, 71, 14012 Ferrere AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-monticone-ferrere
- **sito:** https://www.booking.com/hotel/it/azienda-agricola-cascina-monticone.it.html?label=gen173nr-1FCAsocUIiYXppZW5kYS1hZ3JpY29sYS1jYXNjaW5hLW1vbnRpY29uZUgUWARocYgBAZgBFLgBGMgBDNgBAegBAfgBA4gCAagCBLgC6NjhnQbAAgHSAiQ5MzI3NDI5NC0zYzdkLTQ5ODctYTk0MC01YmJkYzZhNmEwNGPYAgXgAgE&sid=6ec610f463cccc4ab4611bc70157b02e&dist=0&group_adults=2&group_children=0&keep_landing=1&no_rooms=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=937478832061710954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-monticone-ferrere.it.html

### 30. Rifugio Becchi Rossi
- **id:** `d37f4039-e216-48fe-8195-9d35d50b240a`
- **source:** onboarding
- **slug:** `rifugio-becchi-rossi-argentera`
- **città:** Ferrere
- **indirizzo:** 12010 Ferrere CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-becchi-rossi-argentera
- **sito:** http://www.rifugiobecchirossi.com/
- **Google Maps:** https://maps.google.com/?cid=11955285036857549678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-becchi-rossi-argentera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
