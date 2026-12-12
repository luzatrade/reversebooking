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

## Batch 080 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Col delle Rane
- **id:** `7ce2de68-a569-4ee2-8e8d-2e357ca04bae`
- **source:** onboarding
- **slug:** `col-delle-rane-arcade`
- **città:** Arcade
- **indirizzo:** Via Mercato Vecchio, 18, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/col-delle-rane-arcade
- **sito:** http://www.coldellerane.it/
- **Google Maps:** https://maps.google.com/?cid=4401331012058569566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/col-delle-rane-arcade.it.html

### 2. Villa Della Zonca
- **id:** `e271b9d5-3c69-437b-be61-51511b31c3e4`
- **source:** onboarding
- **slug:** `villa-della-zonca-arcade`
- **città:** Arcade
- **indirizzo:** Via Madonnetta, 51, 31030 Arcade TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-della-zonca-arcade
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10500197600753179261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-della-zonca-arcade.it.html

### 3. B&B Belvedere
- **id:** `eb870132-6ae1-453a-8266-03d6e39bab52`
- **source:** onboarding
- **slug:** `b-b-belvedere-arce`
- **città:** Arce
- **indirizzo:** Via Costarelle, 29, 03032 Arce FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-belvedere-arce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8412998849873666559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-belvedere-arce.it.html

### 4. b&b da Natalina
- **id:** `818ae645-59b8-423a-9a24-dbff40defedb`
- **source:** onboarding
- **slug:** `b-b-da-natalina-arce`
- **città:** Arce
- **indirizzo:** Via di Mezzo, 6, 03032 Arce FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-natalina-arce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7097679052950751088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-natalina-arce.it.html

### 5. B&B Le Viole
- **id:** `23bebf61-516b-44b0-a4fa-855fc4f882f3`
- **source:** onboarding
- **slug:** `b-b-le-viole-arce`
- **città:** Arce
- **indirizzo:** Via Milite Ignoto, 23, 03032 Arce FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-viole-arce
- **sito:** https://surilovestotravel.com/b-amp-b-le-viole-italy
- **Google Maps:** https://maps.google.com/?cid=4253389918517761558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-viole-arce.it.html

### 6. Casale dei ricordi B&B, Home restaurant
- **id:** `e1cc00d1-6152-4549-96c0-8dde7253ee1e`
- **source:** onboarding
- **slug:** `casale-dei-ricordi-b-b-home-restaurant-arce`
- **città:** Arce
- **indirizzo:** Via Fontanelle, 03032 Arce FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-dei-ricordi-b-b-home-restaurant-arce
- **sito:** https://beb.it/casaledeiricordi/it/?fbclid=PAAaY3Ef3I3D99kSRyLjdyR0yMaHgDDEuZyTmkzWcs5M3wrtNuahmanBZdUh8
- **Google Maps:** https://maps.google.com/?cid=3313586905907910488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-dei-ricordi-b-b-home-restaurant-arce.it.html

### 7. Palazzo Tronconi bed & breakfast
- **id:** `ee34bcbc-57c9-47c7-8e75-f89c8f22c617`
- **source:** onboarding
- **slug:** `palazzo-tronconi-bed-breakfast-arce`
- **città:** Arce
- **indirizzo:** Palazzo Tronconi, Via Corte Vecchia, 44, 03032 Arce FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-tronconi-bed-breakfast-arce
- **sito:** http://www.palazzotronconi.com/
- **Google Maps:** https://maps.google.com/?cid=14932371441764274139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-tronconi-bed-breakfast-arce.it.html

### 8. Villa Fenix Osio Sotto
- **id:** `027e0181-86e5-4b2c-a973-9ddb9e10f22c`
- **source:** onboarding
- **slug:** `villa-fenix-osio-sotto-arcene`
- **città:** Arcene
- **indirizzo:** Via Michelangelo Buonarroti, 16, 24046 Rio Isolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fenix-osio-sotto-arcene
- **sito:** http://www.villafenix.it/
- **Google Maps:** https://maps.google.com/?cid=5034602578112170406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fenix-osio-sotto-arcene.it.html

### 9. Agriturismo Acquasalata
- **id:** `7dd655ed-c5d6-41f7-9d45-8e9d9a46b291`
- **source:** onboarding
- **slug:** `agriturismo-acquasalata-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione Montale, 116, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-acquasalata-arcevia
- **sito:** https://www.agriturismoacquasalata.it/
- **Google Maps:** https://maps.google.com/?cid=10847126349863149659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-acquasalata-arcevia.it.html

### 10. Agriturismo Borgo Belfiore
- **id:** `6a28a3e4-8d43-4734-a1c7-2d08ca0f00bd`
- **source:** onboarding
- **slug:** `agriturismo-borgo-belfiore-arcevia`
- **città:** Arcevia
- **indirizzo:** Via Santo Apollinare, 70, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-belfiore-arcevia
- **sito:** https://belfiore-italia.com/
- **Google Maps:** https://maps.google.com/?cid=17528815812216049534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-belfiore-arcevia.it.html

### 11. Agriturismo Bosimano
- **id:** `c93c1fa8-62b9-44eb-bee3-427740ef43cc`
- **source:** onboarding
- **slug:** `agriturismo-bosimano-arcevia`
- **città:** Arcevia
- **indirizzo:** Via Prosano, 60, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bosimano-arcevia
- **sito:** https://agriturismo-bosimano.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=13682700176174944018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bosimano-arcevia.it.html

### 12. Agriturismo il Boschetto
- **id:** `a7392dbe-bc4a-4b68-937e-fbf83400f68e`
- **source:** onboarding
- **slug:** `agriturismo-il-boschetto-arcevia`
- **città:** Arcevia
- **indirizzo:** Sp 360 km 33, 200, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-boschetto-arcevia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11018087822876380939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-boschetto-arcevia.it.html

### 13. Agriturismo la Cantina di Bacco
- **id:** `52b4610e-22b8-45cc-9cfa-34736664fae8`
- **source:** onboarding
- **slug:** `agriturismo-la-cantina-di-bacco-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione Ripalta, 90, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cantina-di-bacco-arcevia
- **sito:** http://www.lacantinadibacco.it/
- **Google Maps:** https://maps.google.com/?cid=4297747596970349414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cantina-di-bacco-arcevia.it.html

### 14. Agriturismo Le Betulle
- **id:** `5300e38d-12f3-44ed-a277-af21dc22315f`
- **source:** onboarding
- **slug:** `agriturismo-le-betulle-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione Avacelli, 260, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-betulle-arcevia
- **sito:** http://www.agrituristlebetulle.com/
- **Google Maps:** https://maps.google.com/?cid=9601925167512816625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-betulle-arcevia.it.html

### 15. B&B Brunamonti
- **id:** `d5bbd003-0878-40cc-bdc7-5de24782b354`
- **source:** onboarding
- **slug:** `b-b-brunamonti-arcevia`
- **città:** Arcevia
- **indirizzo:** Via F. Brunamonti, 49, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brunamonti-arcevia
- **sito:** https://brunamonti.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=15360211427872951001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brunamonti-arcevia.it.html

### 16. b&b da Alberto
- **id:** `eed17c9a-bbd6-42be-89f1-5ad9fd18bf54`
- **source:** onboarding
- **slug:** `b-b-da-alberto-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione S. Giovanni Battista, 110, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-alberto-arcevia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2573115348343455938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-alberto-arcevia.it.html

### 17. B&B IN VINO VERITAS
- **id:** `83c4fcd0-7330-454a-b902-d2431860c0b7`
- **source:** onboarding
- **slug:** `b-b-in-vino-veritas-arcevia`
- **città:** Arcevia
- **indirizzo:** Fraz, Frazione Prosano, 31, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-vino-veritas-arcevia
- **sito:** https://bbinvinoveritas.com/
- **Google Maps:** https://maps.google.com/?cid=3254699503119059014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-vino-veritas-arcevia.it.html

### 18. Il Leccio
- **id:** `5e69ab88-3516-4b77-ae1f-7ea024807daa`
- **source:** onboarding
- **slug:** `il-leccio-arcevia`
- **città:** Arcevia
- **indirizzo:** Località Colleaprico, 16, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-leccio-arcevia
- **sito:** http://agriturismoilleccio.jimdo.com/
- **Google Maps:** https://maps.google.com/?cid=10764509987661965914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-leccio-arcevia.it.html

### 19. Il Paradiso del Re - Ristorantino esclusivo e Camere
- **id:** `a85e65fe-b25d-4b15-bc90-7fc472202f0a`
- **source:** onboarding
- **slug:** `il-paradiso-del-re-ristorantino-esclusivo-e-came-barbara`
- **città:** Arcevia
- **indirizzo:** Frazione S. Pietro, 6, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paradiso-del-re-ristorantino-esclusivo-e-came-barbara
- **sito:** http://www.ilparadisodelre.com/
- **Google Maps:** https://maps.google.com/?cid=11436041471300807642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paradiso-del-re-ristorantino-esclusivo-e-came-barbara.it.html

### 20. La casa di Odessa
- **id:** `fd3a0a97-d311-4b94-80f7-160c52502cb9`
- **source:** onboarding
- **slug:** `la-casa-di-odessa-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione Montale, 66, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-odessa-arcevia
- **sito:** http://lacasadiodessa.com/
- **Google Maps:** https://maps.google.com/?cid=8473597806059174661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-odessa-arcevia.it.html

### 21. La Cerqua Agriturismo - Arcevia
- **id:** `1e5df5fb-68b7-4f0f-89ce-eb340170087f`
- **source:** onboarding
- **slug:** `la-cerqua-agriturismo-arcevia-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione S. Stefano, 50/A, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cerqua-agriturismo-arcevia-arcevia
- **sito:** https://www.lacerquaagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=5316138576804635168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cerqua-agriturismo-arcevia-arcevia.it.html

### 22. Le Cune Country House and Farm
- **id:** `8222d321-549b-4326-af66-cae6e8b026ec`
- **source:** onboarding
- **slug:** `le-cune-country-house-and-farm-arcevia`
- **città:** Arcevia
- **indirizzo:** Via Palazzo, 260, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cune-country-house-and-farm-arcevia
- **sito:** https://www.lecunecountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=8595955440399485843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cune-country-house-and-farm-arcevia.it.html

### 23. Park Hotel
- **id:** `a52fb27e-2710-44e0-8646-61ea6743230f`
- **source:** onboarding
- **slug:** `park-hotel-arcevia`
- **città:** Arcevia
- **indirizzo:** Via Roma, 5, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-arcevia
- **sito:** http://www.parkhotelarcevia.it/
- **Google Maps:** https://maps.google.com/?cid=12009534932572925989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-arcevia.it.html

### 24. Riserva Privata San Settimio
- **id:** `f2b06338-a7e4-4644-aee7-fe3f9fe0ab82`
- **source:** onboarding
- **slug:** `riserva-privata-san-settimio-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione Palazzo, 274, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riserva-privata-san-settimio-arcevia
- **sito:** https://www.sansettimio.it/
- **Google Maps:** https://maps.google.com/?cid=13925692676185848042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riserva-privata-san-settimio-arcevia.it.html

### 25. Ristorante Pizzeria Agriturismo Piccolo Ranch
- **id:** `cdf78fff-7387-452f-9fcd-3b577189f6da`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-agriturismo-piccolo-ranch-arcevia`
- **città:** Arcevia
- **indirizzo:** Frazione S. Pietro, 48, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-agriturismo-piccolo-ranch-arcevia
- **sito:** http://www.ristorantepiccoloranch.com/
- **Google Maps:** https://maps.google.com/?cid=6765704690395117835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-agriturismo-piccolo-ranch-arcevia.it.html

### 26. Rocca Contrada
- **id:** `f29b25c9-ce31-4c78-af67-819e0c810e2f`
- **source:** onboarding
- **slug:** `rocca-contrada-arcevia`
- **città:** Arcevia
- **indirizzo:** Piazza Giuseppe Garibaldi, 11, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rocca-contrada-arcevia
- **sito:** https://www.roccacontrada.com/
- **Google Maps:** https://maps.google.com/?cid=6963457602949265375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rocca-contrada-arcevia.it.html

### 27. VisitArcevia
- **id:** `b8038bb8-f5a3-4738-a357-727751402f1e`
- **source:** onboarding
- **slug:** `visitarcevia-arcevia`
- **città:** Arcevia
- **indirizzo:** Corso Giuseppe Mazzini, 57, 60011 Arcevia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/visitarcevia-arcevia
- **sito:** http://www.visitarcevia.com/
- **Google Maps:** https://maps.google.com/?cid=15023938777603504707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/visitarcevia-arcevia.it.html

### 28. Casa Vistaverde · B&B
- **id:** `2e150328-2b9a-4ff2-8762-e853e8a2712f`
- **source:** onboarding
- **slug:** `casa-vistaverde-b-b-archi`
- **città:** Archi
- **indirizzo:** Contrada Rascitti, 66044 Archi CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vistaverde-b-b-archi
- **sito:** http://www.casavistaverde.it/
- **Google Maps:** https://maps.google.com/?cid=4773993557820380296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vistaverde-b-b-archi.it.html

### 29. Affittacamere Le Fonti
- **id:** `789f46dc-8bd5-436d-9572-9e1847f55f5f`
- **source:** onboarding
- **slug:** `affittacamere-le-fonti-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Corso Toscana, 22, 58031 Arcidosso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-fonti-arcidosso
- **sito:** http://affittacamere-le-fonti.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=797536549710812927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-fonti-arcidosso.it.html

### 30. Agriturismo Molino del Ponte
- **id:** `64a21341-8d1f-440e-ab34-85d78a1098cd`
- **source:** onboarding
- **slug:** `agriturismo-molino-del-ponte-arcidosso`
- **città:** Arcidosso
- **indirizzo:** Strada Provinciale Cipressino, 58031 Arcidosso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-molino-del-ponte-arcidosso
- **sito:** https://www.molinodelponte.it/
- **Google Maps:** https://maps.google.com/?cid=4836763525412794800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-molino-del-ponte-arcidosso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
