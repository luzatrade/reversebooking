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

## Batch 032 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albavilla Hotel & Co.
- **id:** `2c719b8a-2295-49c5-8230-94dd02b9b3fa`
- **source:** onboarding
- **slug:** `albavilla-hotel-co-albavilla`
- **città:** Albavilla
- **indirizzo:** Via per Carcano, 6, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albavilla-hotel-co-albavilla
- **sito:** http://www.albavillahotel.it/
- **Google Maps:** https://maps.google.com/?cid=2256542316508042105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albavilla-hotel-co-albavilla.it.html

### 2. AQUARELLE Bed and Breakfast
- **id:** `34870155-44c9-4207-bff6-86da4e40026b`
- **source:** onboarding
- **slug:** `aquarelle-bed-and-breakfast-albavilla`
- **città:** Albavilla
- **indirizzo:** Via Pisciola, 16, 22020 Palanzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aquarelle-bed-and-breakfast-albavilla
- **sito:** http://www.aquarellebeb.it/
- **Google Maps:** https://maps.google.com/?cid=4712153183409834816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aquarelle-bed-and-breakfast-albavilla.it.html

### 3. ARMONIA B & B
- **id:** `9ae8f784-fe58-4b46-9af6-845add9564e2`
- **source:** onboarding
- **slug:** `armonia-b-b-albavilla`
- **città:** Albavilla
- **indirizzo:** Via XXV Aprile, 13, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/armonia-b-b-albavilla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14441785815288351188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/armonia-b-b-albavilla.it.html

### 4. B&B CA' MONETA
- **id:** `e35df1c9-e511-47c1-bc71-b8c9c9f092d5`
- **source:** onboarding
- **slug:** `b-b-ca-moneta-albavilla`
- **città:** Albavilla
- **indirizzo:** Via P. Porro, 8, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-moneta-albavilla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13079309179673699975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-moneta-albavilla.it.html

### 5. B&B Cristalli di Luce
- **id:** `a21c7d1c-0023-42fe-a1d5-1f8c41cd3df2`
- **source:** onboarding
- **slug:** `b-b-cristalli-di-luce-albavilla`
- **città:** Albavilla
- **indirizzo:** Piazza Comunale, 7/15, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cristalli-di-luce-albavilla
- **sito:** http://www.cristallidilucecomo.com/
- **Google Maps:** https://maps.google.com/?cid=10384070377585205043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cristalli-di-luce-albavilla.it.html

### 6. B&B Il Castellaccio - Albavilla
- **id:** `99473467-3c71-4a02-848c-ad4e1547a3e3`
- **source:** onboarding
- **slug:** `b-b-il-castellaccio-albavilla-albavilla`
- **città:** Albavilla
- **indirizzo:** 50mt a destra dopo il tornante n.1 salendo verso l’Alpe del Viceré In collina a circa 2km dal paese, Via Partigiana, 10, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-castellaccio-albavilla-albavilla
- **sito:** http://www.ilcastellaccioalbavilla.com/
- **Google Maps:** https://maps.google.com/?cid=3127497468085949076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-castellaccio-albavilla-albavilla.it.html

### 7. B&B Le Lanterne
- **id:** `31d23b74-dd4d-4418-880b-f5a8adf68906`
- **source:** onboarding
- **slug:** `b-b-le-lanterne-albavilla`
- **città:** Albavilla
- **indirizzo:** Via Stretta, 8, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-lanterne-albavilla
- **sito:** https://www.allogi-lombardia.it/le-lanterne/
- **Google Maps:** https://maps.google.com/?cid=6690641553161631835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-lanterne-albavilla.it.html

### 8. B&B Margot
- **id:** `a5a61beb-da25-404d-8564-35807e89baff`
- **source:** onboarding
- **slug:** `b-b-margot-albavilla`
- **città:** Albavilla
- **indirizzo:** Via Cesare Cantù, 42, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margot-albavilla
- **sito:** https://www.allogi-lombardia.it/bb-margot/
- **Google Maps:** https://maps.google.com/?cid=6672398996922756832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margot-albavilla.it.html

### 9. B&B Shabby Chic
- **id:** `f80d5609-e4ae-4dcb-aee1-b1bbd999c3fd`
- **source:** onboarding
- **slug:** `b-b-shabby-chic-albavilla`
- **città:** Albavilla
- **indirizzo:** Piazza Roma, 9, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-shabby-chic-albavilla
- **sito:** https://www.allogi-lombardia.it/shabby-chic/
- **Google Maps:** https://maps.google.com/?cid=15239273907929631626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-shabby-chic-albavilla.it.html

### 10. Heidi Bed and Breakfast
- **id:** `f1b85182-38a7-44be-8193-0baa35327ce7`
- **source:** onboarding
- **slug:** `heidi-bed-and-breakfast-albavilla`
- **città:** Albavilla
- **indirizzo:** Via Angelo Bassi, 1, 22031 Albavilla CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/heidi-bed-and-breakfast-albavilla
- **sito:** http://www.heidibedandbreakfast.it/welcome.php
- **Google Maps:** https://maps.google.com/?cid=11684789156303020460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/heidi-bed-and-breakfast-albavilla.it.html

### 11. Affittacamere Archivolto del Teatro
- **id:** `200d9e7a-d0a8-42d5-99f9-d9597952da32`
- **source:** onboarding
- **slug:** `affittacamere-archivolto-del-teatro-albenga`
- **città:** Albenga
- **indirizzo:** Via Archivolto del Teatro, 3, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-archivolto-del-teatro-albenga
- **sito:** https://www.ingauniahub.com/
- **Google Maps:** https://maps.google.com/?cid=17075167856547794755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-archivolto-del-teatro-albenga.it.html

### 12. Affittacamere San Teodoro
- **id:** `69e29174-5ade-43eb-84ea-e6fb5095bd6e`
- **source:** onboarding
- **slug:** `affittacamere-san-teodoro-albenga`
- **città:** Albenga
- **indirizzo:** Via Gian Maria Oddo, 5, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-san-teodoro-albenga
- **sito:** http://www.santeodoro-albenga.it/
- **Google Maps:** https://maps.google.com/?cid=7970176176906881938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-san-teodoro-albenga.it.html

### 13. Agriturismo alla Mal Parata
- **id:** `52e499f4-2065-4255-978d-05586a6d3e88`
- **source:** onboarding
- **slug:** `agriturismo-alla-mal-parata-albenga`
- **città:** Albenga
- **indirizzo:** Regione Fieré, 1, 17031 Bastia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alla-mal-parata-albenga
- **sito:** http://allamalparata.it/
- **Google Maps:** https://maps.google.com/?cid=14646812349279232782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alla-mal-parata-albenga.it.html

### 14. Agriturismo Il Melograno
- **id:** `2c502f1e-bd23-4d18-a576-0a84ae825222`
- **source:** onboarding
- **slug:** `agriturismo-il-melograno-albenga`
- **città:** Albenga
- **indirizzo:** Regione Pontelungo Inferiore, 20, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-melograno-albenga
- **sito:** https://sites.google.com/view/agriturismo-il-melograno/home
- **Google Maps:** https://maps.google.com/?cid=4884537050662341289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-melograno-albenga.it.html

### 15. Agriturismo Nonna Merj
- **id:** `00d5c0f9-19bb-4b40-be46-15b6aad80637`
- **source:** onboarding
- **slug:** `agriturismo-nonna-merj-albenga`
- **città:** Albenga
- **indirizzo:** Regione Pontelungo Inferiore, 19, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonna-merj-albenga
- **sito:** http://www.agriturismononnamerj.it/
- **Google Maps:** https://maps.google.com/?cid=4312348244371742133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonna-merj-albenga.it.html

### 16. Albergo Magnolia
- **id:** `b87d1617-add2-4121-a7d4-1eef4d68aa1e`
- **source:** onboarding
- **slug:** `albergo-magnolia-albenga`
- **città:** Albenga
- **indirizzo:** Via Nazario Sauro, 90, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-magnolia-albenga
- **sito:** http://magnolia-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=7183575397174980676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-magnolia-albenga.it.html

### 17. Albergo Marisa Snc dei Fratelli Ancona
- **id:** `939a8131-358e-47d9-bb3d-e96c8d2e987e`
- **source:** onboarding
- **slug:** `albergo-marisa-snc-dei-fratelli-ancona-albenga`
- **città:** Albenga
- **indirizzo:** Via Pisa, 28, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-marisa-snc-dei-fratelli-ancona-albenga
- **sito:** http://www.marisahotel.com/
- **Google Maps:** https://maps.google.com/?cid=7217471382650605912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-marisa-snc-dei-fratelli-ancona-albenga.it.html

### 18. Albergo Ristorante Torino
- **id:** `d64c9bd2-04a4-4e50-b7fa-3feb7df61752`
- **source:** onboarding
- **slug:** `albergo-ristorante-torino-albenga`
- **città:** Albenga
- **indirizzo:** Viale Italia, 25, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-torino-albenga
- **sito:** http://albergoristorantetorino.it/
- **Google Maps:** https://maps.google.com/?cid=12670640614813859237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-torino-albenga.it.html

### 19. Albium Hotel
- **id:** `1de162c7-02a2-480d-92b9-858a7abfde11`
- **source:** onboarding
- **slug:** `albium-hotel-albenga`
- **città:** Albenga
- **indirizzo:** Lungomare Cristoforo Colombo, 1, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albium-hotel-albenga
- **sito:** https://albium.it/
- **Google Maps:** https://maps.google.com/?cid=13742296435246646376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albium-hotel-albenga.it.html

### 20. B&B Elisir
- **id:** `464588d0-67d9-46ed-aef0-49a4b3c0b823`
- **source:** onboarding
- **slug:** `b-b-elisir-albenga`
- **città:** Albenga
- **indirizzo:** Via Leonardo Da Vinci, 28, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elisir-albenga
- **sito:** http://www.elisiralbenga.it/
- **Google Maps:** https://maps.google.com/?cid=7236368423764334539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elisir-albenga.it.html

### 21. B&B Le Terrazze
- **id:** `0b8c4e65-1502-4f93-8dbc-c1b282191766`
- **source:** onboarding
- **slug:** `b-b-le-terrazze-albenga`
- **città:** Albenga
- **indirizzo:** Via della Chiesa, 6, 17031 Bastia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-terrazze-albenga
- **sito:** http://www.leterrazzebeb.it/
- **Google Maps:** https://maps.google.com/?cid=12345971345985111352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-terrazze-albenga.it.html

### 22. Hotel Pescetto
- **id:** `487dd533-fc74-4298-a94e-77aa3de2a5b1`
- **source:** onboarding
- **slug:** `hotel-pescetto-albenga`
- **città:** Albenga
- **indirizzo:** Via Dalmazia, 8, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pescetto-albenga
- **sito:** http://www.hotelpescetto.it/
- **Google Maps:** https://maps.google.com/?cid=10278997480531348747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pescetto-albenga.it.html

### 23. La Corte Albenga
- **id:** `0a96eea9-9747-45b8-8d27-2a35aab05c47`
- **source:** onboarding
- **slug:** `la-corte-albenga-albenga`
- **città:** Albenga
- **indirizzo:** Via Trieste, 13, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-albenga-albenga
- **sito:** https://www.lacortealbenga.it/
- **Google Maps:** https://maps.google.com/?cid=12433831032578451142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-albenga-albenga.it.html

### 24. La Dimora Del Conte Bracco B.
- **id:** `1685de6e-b749-483b-920f-ca340959a13d`
- **source:** onboarding
- **slug:** `la-dimora-del-conte-bracco-b-albenga`
- **città:** Albenga
- **indirizzo:** Piazza S. Francesco, 39, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-conte-bracco-b-albenga
- **sito:** http://www.ladimoradibracco.it/
- **Google Maps:** https://maps.google.com/?cid=10407417687761732541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-conte-bracco-b-albenga.it.html

### 25. La Gallina nel Castello citr 009002
- **id:** `94db3220-ffb7-4113-9f5a-ffee2d78ff9d`
- **source:** onboarding
- **slug:** `la-gallina-nel-castello-citr-009002-albenga`
- **città:** Albenga
- **indirizzo:** 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gallina-nel-castello-citr-009002-albenga
- **sito:** http://lagallinanelcastello.com.es/
- **Google Maps:** https://maps.google.com/?cid=17509114792035691538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gallina-nel-castello-citr-009002-albenga.it.html

### 26. Ricaroka Hotel Ristorante Pizzeria
- **id:** `36923de6-38b8-4074-b0c7-638452ac9390`
- **source:** onboarding
- **slug:** `ricaroka-hotel-ristorante-pizzeria-albenga`
- **città:** Albenga
- **indirizzo:** Viale dei Mille, 74/76, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ricaroka-hotel-ristorante-pizzeria-albenga
- **sito:** http://www.ricaroka.it/
- **Google Maps:** https://maps.google.com/?cid=16775299536555010149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ricaroka-hotel-ristorante-pizzeria-albenga.it.html

### 27. solemare
- **id:** `59ccdbfe-8a3c-48fb-8a93-892349f4696d`
- **source:** onboarding
- **slug:** `solemare-albenga`
- **città:** Albenga
- **indirizzo:** Lungomare Cristoforo Colombo, 15, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solemare-albenga
- **sito:** http://www.albergosolemare.it/
- **Google Maps:** https://maps.google.com/?cid=12276423162679978253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solemare-albenga.it.html

### 28. Stazione de Sole
- **id:** `3dd5e57d-57ed-4d1f-96ef-86c95eae6b8a`
- **source:** onboarding
- **slug:** `stazione-de-sole-albenga`
- **città:** Albenga
- **indirizzo:** Via Monsignore Belgrano, 4, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stazione-de-sole-albenga
- **sito:** https://wineit.cyou/stazione-sole-8k0zyq
- **Google Maps:** https://maps.google.com/?cid=8687546011402425764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stazione-de-sole-albenga.it.html

### 29. Villamir
- **id:** `60fcc07f-88d5-4f25-b727-92c9076838d6`
- **source:** onboarding
- **slug:** `villamir-albenga`
- **città:** Albenga
- **indirizzo:** Regione Carrai, 9, 17031 Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villamir-albenga
- **sito:** http://villamir.com.es/
- **Google Maps:** https://maps.google.com/?cid=14618604474163945516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villamir-albenga.it.html

### 30. Casa borgata
- **id:** `a3e9968b-c719-41d3-91c9-2ebed26512ed`
- **source:** onboarding
- **slug:** `casa-borgata-albera-ligure`
- **città:** Albera Ligure
- **indirizzo:** Via Borgata, 15060 Variana AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-borgata-albera-ligure
- **sito:** https://centralstay.eu/casa-borgata-grondona/
- **Google Maps:** https://maps.google.com/?cid=356833498760477832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-borgata-albera-ligure.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
