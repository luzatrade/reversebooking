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

## Batch 082 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Antico Borgo Arcola
- **id:** `4ea2a3f8-0e36-4a53-a337-63f4c2b2c09e`
- **source:** onboarding
- **slug:** `affittacamere-antico-borgo-arcola-arcola`
- **città:** Arcola
- **indirizzo:** Via Perroni, 15, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-antico-borgo-arcola-arcola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8084921579289139818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-antico-borgo-arcola-arcola.it.html

### 2. Albergo La Mimosa
- **id:** `78bdccb8-bb37-48d3-bddc-4a2052c896d2`
- **source:** onboarding
- **slug:** `albergo-la-mimosa-arcola`
- **città:** Arcola
- **indirizzo:** Via Provinciale, 586, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-mimosa-arcola
- **sito:** http://www.albergolamimosa.com/
- **Google Maps:** https://maps.google.com/?cid=14925146939266582107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-mimosa-arcola.it.html

### 3. B&B Al chiaro di Luna
- **id:** `6c846ffa-9c3e-4f53-b2a0-36ff0551522c`
- **source:** onboarding
- **slug:** `b-b-al-chiaro-di-luna-arcola`
- **città:** Arcola
- **indirizzo:** Via Aurelia Sud, 62, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-chiaro-di-luna-arcola
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?id=30177&idregione=8
- **Google Maps:** https://maps.google.com/?cid=3591973997562307349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-chiaro-di-luna-arcola.it.html

### 4. B&B Borgo degli Angeli Arcola
- **id:** `3e9560bd-ab1e-4d88-a7d3-989b316fc6da`
- **source:** onboarding
- **slug:** `b-b-borgo-degli-angeli-arcola-arcola`
- **città:** Arcola
- **indirizzo:** Via Indipendenza, 8, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-degli-angeli-arcola-arcola
- **sito:** https://www.borgodegliangeliarcola.it/
- **Google Maps:** https://maps.google.com/?cid=13996134235947105713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-degli-angeli-arcola-arcola.it.html

### 5. B&B Casa Lisa
- **id:** `742c0655-a8f0-426f-b670-4a6708a7068c`
- **source:** onboarding
- **slug:** `b-b-casa-lisa-arcola`
- **città:** Arcola
- **indirizzo:** Via Bruno Buozzi, 40, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-lisa-arcola
- **sito:** https://casalisa.it/
- **Google Maps:** https://maps.google.com/?cid=17612104725603908418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-lisa-arcola.it.html

### 6. B&B Da Giusè
- **id:** `d492327b-b916-49f6-8e5c-7231b1bd10d8`
- **source:** onboarding
- **slug:** `b-b-da-giuse-arcola`
- **città:** Arcola
- **indirizzo:** Via Vico Porta, 4, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-giuse-arcola
- **sito:** https://www.bbdagiuselerici.it/
- **Google Maps:** https://maps.google.com/?cid=13549973576788712063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-giuse-arcola.it.html

### 7. B&B Gli Aceri
- **id:** `e9be08aa-2b05-4935-a3eb-aa4be4933ea8`
- **source:** onboarding
- **slug:** `b-b-gli-aceri-arcola`
- **città:** Arcola
- **indirizzo:** Via Pitelli, 10, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-aceri-arcola
- **sito:** https://gli-aceri.it/
- **Google Maps:** https://maps.google.com/?cid=3898244408797978427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-aceri-arcola.it.html

### 8. B&B Il Cielo in una Casa
- **id:** `3b2c7435-1eaf-4446-82c1-b71f1d070e78`
- **source:** onboarding
- **slug:** `b-b-il-cielo-in-una-casa-arcola`
- **città:** Arcola
- **indirizzo:** Piazza II Giugno, 15, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cielo-in-una-casa-arcola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11418645278375955023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cielo-in-una-casa-arcola.it.html

### 9. B&B La Pergola
- **id:** `a6036c18-ec17-4c36-965b-10b16c7d4ad3`
- **source:** onboarding
- **slug:** `b-b-la-pergola-arcola`
- **città:** Arcola
- **indirizzo:** Via G. Emanueli, 36, 19020 Piano di Valeriano-bottagna SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pergola-arcola
- **sito:** http://lapergolalaspezia.com/
- **Google Maps:** https://maps.google.com/?cid=13464715161023461696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pergola-arcola.it.html

### 10. B&B Podere Morucciola
- **id:** `b4a87030-81c3-45dc-85e2-4a208104e9b2`
- **source:** onboarding
- **slug:** `b-b-podere-morucciola-arcola`
- **città:** Arcola
- **indirizzo:** Via Aurelia Nord, 133, 19021 Arcola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-podere-morucciola-arcola
- **sito:** http://www.poderemorucciola.com/
- **Google Maps:** https://maps.google.com/?cid=13685158086657699056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-podere-morucciola-arcola.it.html

### 11. Hotel Le Stele
- **id:** `7d80a9a3-20a3-4eda-aaa8-03bdc6cebfe3`
- **source:** onboarding
- **slug:** `hotel-le-stele-arcola`
- **città:** Arcola
- **indirizzo:** Strada Comunale Romito Trebiano, 19021 Romito Magra SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-stele-arcola
- **sito:** https://www.lestele.com/
- **Google Maps:** https://maps.google.com/?cid=14662229898925103791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-stele-arcola.it.html

### 12. RTA La Pineta
- **id:** `8ad21732-357d-43a6-8652-d9ad79814859`
- **source:** onboarding
- **slug:** `rta-la-pineta-arcola`
- **città:** Arcola
- **indirizzo:** Via Cisa Sud, 472, 19037 Santo Stefano di Magra SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rta-la-pineta-arcola
- **sito:** https://rta-la-pineta.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13287073055912328248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rta-la-pineta-arcola.it.html

### 13. B&B Artemide
- **id:** `2869c92c-ee32-4cab-8622-5427d30b26d7`
- **source:** onboarding
- **slug:** `b-b-artemide-arcole`
- **città:** Arcole
- **indirizzo:** Via Motte Crosaron, 41, 37040 Arcole VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-artemide-arcole
- **sito:** https://www.bbartemide.it/
- **Google Maps:** https://maps.google.com/?cid=7490746072814558464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-artemide-arcole.it.html

### 14. Ca’Melia B&B
- **id:** `80a19c26-80c6-4f36-b396-b3a45c33e1e0`
- **source:** onboarding
- **slug:** `ca-melia-b-b-arconate`
- **città:** Arconate
- **indirizzo:** Via Giovanni Boccaccio, 2, 20020 Arconate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-melia-b-b-arconate
- **sito:** http://www.casadiamelia.it/
- **Google Maps:** https://maps.google.com/?cid=11660791337785684584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-melia-b-b-arconate.it.html

### 15. Albergo Platani
- **id:** `f995d70e-9a74-4a5a-9977-b7d3b0e401dc`
- **source:** onboarding
- **slug:** `albergo-platani-arcore`
- **città:** Arcore
- **indirizzo:** Via A. Casati, 49, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-platani-arcore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16136327748861227936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-platani-arcore.it.html

### 16. BEST WESTERN Plus BorgoLecco Hotel
- **id:** `11d53651-eb51-486c-a01b-9d28d3aba559`
- **source:** onboarding
- **slug:** `best-western-plus-borgolecco-hotel-arcore`
- **città:** Arcore
- **indirizzo:** Via Giacomo Matteotti, 2, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-borgolecco-hotel-arcore
- **sito:** http://www.borgoleccohotel.it/
- **Google Maps:** https://maps.google.com/?cid=12891574959397248890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-borgolecco-hotel-arcore.it.html

### 17. Conte Durini Apartments & Rooms
- **id:** `2a05b6a0-d149-4033-bd50-5f847063e3a1`
- **source:** onboarding
- **slug:** `conte-durini-apartments-rooms-arcore`
- **città:** Arcore
- **indirizzo:** P.zza Durini Conte, 1, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/conte-durini-apartments-rooms-arcore
- **sito:** http://www.contedurini.it/
- **Google Maps:** https://maps.google.com/?cid=12649476231433178224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/conte-durini-apartments-rooms-arcore.it.html

### 18. Hotel la bergamina
- **id:** `7fa96e58-1709-46fc-8a57-c3a2f5067279`
- **source:** onboarding
- **slug:** `hotel-la-bergamina-arcore`
- **città:** Arcore
- **indirizzo:** Via Bergamina, 64, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bergamina-arcore
- **sito:** http://www.hotelbergamina.it/
- **Google Maps:** https://maps.google.com/?cid=14596072137159476548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bergamina-arcore.it.html

### 19. La Casa di Elena
- **id:** `63e277dd-ac38-4082-b98d-4433ecf4e333`
- **source:** onboarding
- **slug:** `la-casa-di-elena-arcore`
- **città:** Arcore
- **indirizzo:** Viale Brianza, 80, 20862 Cacciatori MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-elena-arcore
- **sito:** http://www.lacasadielena.com/
- **Google Maps:** https://maps.google.com/?cid=2325848153345454999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-elena-arcore.it.html

### 20. La Raffa House - Location per eventi privati e Casa Vacanze
- **id:** `8ff4dd0f-7c7d-4a92-a5be-49966e41f2ba`
- **source:** onboarding
- **slug:** `la-raffa-house-location-per-eventi-privati-e-cas-arcore`
- **città:** Arcore
- **indirizzo:** Via Gran Sasso, 46, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-raffa-house-location-per-eventi-privati-e-cas-arcore
- **sito:** http://www.laraffahouse.com/
- **Google Maps:** https://maps.google.com/?cid=17822456437123719884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-raffa-house-location-per-eventi-privati-e-cas-arcore.it.html

### 21. Residence Cascina San Giovanni
- **id:** `3f5c8f44-c3e1-4771-be55-5c899e0c012d`
- **source:** onboarding
- **slug:** `residence-cascina-san-giovanni-arcore`
- **città:** Arcore
- **indirizzo:** Via Michelangelo Buonarroti, 40/b, 20043 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-cascina-san-giovanni-arcore
- **sito:** http://www.cascinasangiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=14385599926435493814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-cascina-san-giovanni-arcore.it.html

### 22. Ristorante Sant' Eustorgio
- **id:** `784636b5-b49d-4333-8931-0d4bc4c79ab7`
- **source:** onboarding
- **slug:** `ristorante-sant-eustorgio-arcore`
- **città:** Arcore
- **indirizzo:** Via F. Gilera, 1, 20862 Arcore MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-sant-eustorgio-arcore
- **sito:** http://www.santeustorgio.com/
- **Google Maps:** https://maps.google.com/?cid=13925978359223623157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-sant-eustorgio-arcore.it.html

### 23. Agriturismo Marani
- **id:** `b95b8520-7e2f-47fb-bd8f-2c1133a6195c`
- **source:** onboarding
- **slug:** `agriturismo-marani-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Zambalda, 52, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-marani-arcugnano
- **sito:** http://www.agriturismomarani.com/
- **Google Maps:** https://maps.google.com/?cid=3263663372135829428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-marani-arcugnano.it.html

### 24. Agriturismo Valchegozzo
- **id:** `33fca34d-01f3-4f3e-95a3-fc00c954371d`
- **source:** onboarding
- **slug:** `agriturismo-valchegozzo-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Lago di Fimon, 137, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valchegozzo-arcugnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7816478561005737054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valchegozzo-arcugnano.it.html

### 25. Alloggio alla Collina
- **id:** `1023defa-bb23-465a-a90d-3da3a8d358bb`
- **source:** onboarding
- **slug:** `alloggio-alla-collina-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Umberto I, n 50/52, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-alla-collina-arcugnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2356393206513009988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-alla-collina-arcugnano.it.html

### 26. B&B Il Suono del Bosco
- **id:** `aa852ce3-e9d7-4904-a039-a7d7c4150d3f`
- **source:** onboarding
- **slug:** `b-b-il-suono-del-bosco-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via S. Bernardino, 19, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-suono-del-bosco-arcugnano
- **sito:** https://www.bebilsuonodelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=1264775481303068838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-suono-del-bosco-arcugnano.it.html

### 27. B&B La Quiete
- **id:** `9cf43f75-bae1-4e81-a4fa-03da8ad5eb35`
- **source:** onboarding
- **slug:** `b-b-la-quiete-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via S. Felice, 7\a, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quiete-arcugnano
- **sito:** http://www.beb-laquiete.it/
- **Google Maps:** https://maps.google.com/?cid=783855842501641106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quiete-arcugnano.it.html

### 28. Camping e B&B Il Lago
- **id:** `abf405f0-22ee-4d6c-a7ab-4fd28e1ce346`
- **source:** onboarding
- **slug:** `camping-e-b-b-il-lago-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Monticello, 47, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-e-b-b-il-lago-arcugnano
- **sito:** http://www.agriturismoallago.it/
- **Google Maps:** https://maps.google.com/?cid=9984126511863716024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-e-b-b-il-lago-arcugnano.it.html

### 29. Casa Felice - soggiorni di relax, lavoro e gruppo ad Arcugnano
- **id:** `9ba2bd0b-1c15-4b3d-9f3e-0c0ca46597c5`
- **source:** onboarding
- **slug:** `casa-felice-soggiorni-di-relax-lavoro-e-gruppo-a-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Paoloni, 23, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-felice-soggiorni-di-relax-lavoro-e-gruppo-a-arcugnano
- **sito:** https://centrogaja.wixsite.com/casafelicevicenza
- **Google Maps:** https://maps.google.com/?cid=8731312136786536602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-felice-soggiorni-di-relax-lavoro-e-gruppo-a-arcugnano.it.html

### 30. Da Pierina
- **id:** `3c9ad87e-ab58-4556-b03e-87409c869651`
- **source:** onboarding
- **slug:** `da-pierina-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Lago di Fimon, 108, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-pierina-arcugnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=67926086674404098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-pierina-arcugnano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
