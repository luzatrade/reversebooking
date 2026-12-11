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

## Batch 085 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Aretium - B&B
- **id:** `6b18cd7f-7f8b-4685-b8da-e9a9fcd522e1`
- **source:** onboarding
- **slug:** `aretium-b-b-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Benedetto Varchi, 4, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aretium-b-b-arezzo
- **sito:** https://www.booking.com/hotel/it/aretium-b-amp-b.it.html
- **Google Maps:** https://maps.google.com/?cid=16076275235129470970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aretium-b-b-arezzo.it.html

### 2. ASC Hotel
- **id:** `3d30a023-10f2-4c05-89b3-68a6ed50aa3b`
- **source:** onboarding
- **slug:** `asc-hotel-agli`
- **città:** Arezzo
- **indirizzo:** V. di Castelsecco, 8H, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asc-hotel-agli
- **sito:** https://www.aschotel.com/
- **Google Maps:** https://maps.google.com/?cid=5682102898589165054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asc-hotel-agli.it.html

### 3. B&B Arezzo Allegra Toscana - bed&breakfast Apartments & Short lets
- **id:** `22c17b08-7bff-46a8-a699-b6a3516e49e1`
- **source:** onboarding
- **slug:** `b-b-arezzo-allegra-toscana-bed-breakfast-apartme-arezzo`
- **città:** Arezzo
- **indirizzo:** Corso Italia, 108, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arezzo-allegra-toscana-bed-breakfast-apartme-arezzo
- **sito:** https://www.granducatocollection.com/allegratoscana/
- **Google Maps:** https://maps.google.com/?cid=14157227680011867668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arezzo-allegra-toscana-bed-breakfast-apartme-arezzo.it.html

### 4. B&B HOTEL Arezzo
- **id:** `baca38cc-a5ec-4647-a97c-76d258de7403`
- **source:** onboarding
- **slug:** `b-b-hotel-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Einstein, 4, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-arezzo-arezzo
- **sito:** https://www.hotel-bb.com/it/hotel/arezzo?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14166903486700506644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-arezzo-arezzo.it.html

### 5. Bibi Boutique Arezzo
- **id:** `c9c3360f-c530-427a-93a9-6ac374e1a96f`
- **source:** onboarding
- **slug:** `bibi-boutique-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Fontanella, 9, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bibi-boutique-arezzo-arezzo
- **sito:** https://www.bibiarezzo.com/
- **Google Maps:** https://maps.google.com/?cid=7365105338749277793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bibi-boutique-arezzo-arezzo.it.html

### 6. BioBenessere B&B
- **id:** `19e8bf2f-ce70-4c97-be61-f57db22acd48`
- **source:** onboarding
- **slug:** `biobenessere-b-b-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Nazario Sauro, n.18, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/biobenessere-b-b-arezzo
- **sito:** https://www.biobenesserebnb.bio/
- **Google Maps:** https://maps.google.com/?cid=3055371072210302281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/biobenessere-b-b-arezzo.it.html

### 7. Casa Volpi
- **id:** `c1d6690f-fcad-4a00-85c6-23d64e9a5039`
- **source:** onboarding
- **slug:** `casa-volpi-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Simone Martini, 29, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-volpi-arezzo
- **sito:** http://www.residencecasavolpi.it/
- **Google Maps:** https://maps.google.com/?cid=6573276093691216679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-volpi-arezzo.it.html

### 8. Etrusco Arezzo Hotel, Sure Hotel Collection by Best Western
- **id:** `a5336bf2-8d4b-4c6e-805c-f61dd1b7fecb`
- **source:** onboarding
- **slug:** `etrusco-arezzo-hotel-sure-hotel-collection-by-be-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Alessandro Fleming, 39, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etrusco-arezzo-hotel-sure-hotel-collection-by-be-arezzo
- **sito:** http://www.etruscohotel.it/
- **Google Maps:** https://maps.google.com/?cid=16468789803645109238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etrusco-arezzo-hotel-sure-hotel-collection-by-be-arezzo.it.html

### 9. Garden Hotel
- **id:** `ba024f63-2585-4e67-8ea1-05cbd1929a4b`
- **source:** onboarding
- **slug:** `garden-hotel-arezzo`
- **città:** Arezzo
- **indirizzo:** Loc, SS679, 36/b, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-arezzo
- **sito:** http://www.gardenhotelarezzo.it/
- **Google Maps:** https://maps.google.com/?cid=17799523052860095978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-arezzo.it.html

### 10. Graziella Patio Hotel
- **id:** `193bdc15-860f-46d6-abab-1598220a9b58`
- **source:** onboarding
- **slug:** `graziella-patio-hotel-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Cavour, 23, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/graziella-patio-hotel-arezzo
- **sito:** https://www.hotelpatio.it/mobile/it/home.html
- **Google Maps:** https://maps.google.com/?cid=17078713951168254154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/graziella-patio-hotel-arezzo.it.html

### 11. Hotel Cecco
- **id:** `6c301795-bb80-4f64-b27b-50ba0f1b8258`
- **source:** onboarding
- **slug:** `hotel-cecco-arezzo`
- **città:** Arezzo
- **indirizzo:** Corso Italia, 215, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cecco-arezzo
- **sito:** https://www.hotelcecco.com/index.php?lang=it
- **Google Maps:** https://maps.google.com/?cid=10238053882914233718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cecco-arezzo.it.html

### 12. Hotel Continentale
- **id:** `e4022038-0349-4643-a688-80a22dd66f8c`
- **source:** onboarding
- **slug:** `hotel-continentale-arezzo`
- **città:** Arezzo
- **indirizzo:** Piazza Guido Monaco, 7, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continentale-arezzo
- **sito:** https://www.hotelcontinentale.com/
- **Google Maps:** https://maps.google.com/?cid=9615701052529694921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continentale-arezzo.it.html

### 13. Hotel Il Gentiluomo
- **id:** `c75a5eef-afc5-4f2d-ab50-b4b604d5a608`
- **source:** onboarding
- **slug:** `hotel-il-gentiluomo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Raccordo Autostradale, Accesso dal distributore Beyfin, Località S. Giuliano, 1/A, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-gentiluomo-arezzo
- **sito:** http://www.hotelgentiluomo.com/
- **Google Maps:** https://maps.google.com/?cid=12233294270478939790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-gentiluomo-arezzo.it.html

### 14. Hotel l'Aretino
- **id:** `d48f2086-fa1c-4cc8-b2d8-8865b32161f7`
- **source:** onboarding
- **slug:** `hotel-l-aretino-arezzo`
- **città:** Arezzo
- **indirizzo:** Via della Madonna del Prato, 83, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-aretino-arezzo
- **sito:** http://www.laretinohotel.com/
- **Google Maps:** https://maps.google.com/?cid=3344097394005283803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-aretino-arezzo.it.html

### 15. Hotel le Capanne
- **id:** `01f95ef7-2ddf-4cf0-87b0-23a1f4194b2b`
- **source:** onboarding
- **slug:** `hotel-le-capanne-capolona`
- **città:** Arezzo
- **indirizzo:** Località Il Matto, 44/45, 52040 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-capanne-capolona
- **sito:** http://www.hotellecapanne.net/
- **Google Maps:** https://maps.google.com/?cid=2910447646671256701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-capanne-capolona.it.html

### 16. Hotel Planet International
- **id:** `3183d4a6-49d5-4c95-b09e-4e97ee2ce727`
- **source:** onboarding
- **slug:** `hotel-planet-international-arezzo`
- **città:** Arezzo
- **indirizzo:** Località Rigutino Est, 161/162, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-planet-international-arezzo
- **sito:** http://www.hotelplanetinternational.com/
- **Google Maps:** https://maps.google.com/?cid=16792489344477917232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-planet-international-arezzo.it.html

### 17. I Portici Hotel - - residenza D'epoca-Arezzo
- **id:** `a549bdd8-1b5e-45d1-95dd-a3d398746a46`
- **source:** onboarding
- **slug:** `i-portici-hotel-residenza-d-epoca-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Roma, 18, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-portici-hotel-residenza-d-epoca-arezzo-arezzo
- **sito:** https://www.iporticiboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=17786802184024662180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-portici-hotel-residenza-d-epoca-arezzo-arezzo.it.html

### 18. Minerva Hotel Arezzo
- **id:** `2e737356-2ef6-4483-bff7-32573c427968`
- **source:** onboarding
- **slug:** `minerva-hotel-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Fiorentina, 4, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/minerva-hotel-arezzo-arezzo
- **sito:** https://www.hotel-minerva.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14388163631578226372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/minerva-hotel-arezzo-arezzo.it.html

### 19. Santantimo Tuscany Inn
- **id:** `ea651edb-ecfc-4463-b022-bf66ada762b7`
- **source:** onboarding
- **slug:** `santantimo-tuscany-inn-capolona`
- **città:** Arezzo
- **indirizzo:** Località Chiassa Vico, 90, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santantimo-tuscany-inn-capolona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16230650095168481101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santantimo-tuscany-inn-capolona.it.html

### 20. Terra d'Arezzo
- **id:** `66852eee-8051-4288-8d81-c1fb6c454300`
- **source:** onboarding
- **slug:** `terra-d-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Piazza di Murello, 4, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-d-arezzo-arezzo
- **sito:** https://terra-darezzo.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=13913097318810819316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-d-arezzo-arezzo.it.html

### 21. THE HOMESTAY - Arezzo
- **id:** `f019b07a-2248-422d-81d6-cca2abe7618b`
- **source:** onboarding
- **slug:** `the-homestay-arezzo-arezzo`
- **città:** Arezzo
- **indirizzo:** Via Marco Perennio, 23/c, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-homestay-arezzo-arezzo
- **sito:** https://chimerahostel.wixsite.com/thehomestayarezzo
- **Google Maps:** https://maps.google.com/?cid=3009635372498445862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-homestay-arezzo-arezzo.it.html

### 22. Torre Santa Flora
- **id:** `c71a6b15-e8d9-49a8-a71c-e7b0cc186202`
- **source:** onboarding
- **slug:** `torre-santa-flora-capolona`
- **città:** Arezzo
- **indirizzo:** Frazione Pontecaliano, 169, 52010 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-santa-flora-capolona
- **sito:** http://www.torresantaflora.it/
- **Google Maps:** https://maps.google.com/?cid=2168443939377812000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-santa-flora-capolona.it.html

### 23. Villa Casafredda Agriturismo
- **id:** `dc16be2a-d239-463c-9968-81da7959c0cf`
- **source:** onboarding
- **slug:** `villa-casafredda-agriturismo-capolona`
- **città:** Arezzo
- **indirizzo:** Loc Ceciliano 82, 52100 Arezzo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-casafredda-agriturismo-capolona
- **sito:** https://villa-casafredda.com/
- **Google Maps:** https://maps.google.com/?cid=9656718765087598328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-casafredda-agriturismo-capolona.it.html

### 24. B&B Garzola
- **id:** `4902b653-e2ef-4c69-80cb-81dd13e1a41a`
- **source:** onboarding
- **slug:** `b-b-garzola-argegno`
- **città:** Argegno
- **indirizzo:** V. Pasquale Castelli, 24, 22010 Ossuccio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-garzola-argegno
- **sito:** http://www.locandagarzola.it/
- **Google Maps:** https://maps.google.com/?cid=17793173278365960826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-garzola-argegno.it.html

### 25. Baita Eleonora
- **id:** `100b1889-fb21-4806-b0aa-2710ecff42c0`
- **source:** onboarding
- **slug:** `baita-eleonora-brunello`
- **città:** Argegno
- **indirizzo:** via per, Vicolo Schignano, snc, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-eleonora-brunello
- **sito:** http://www.baitaeleonora.it/
- **Google Maps:** https://maps.google.com/?cid=6969040861119784386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-eleonora-brunello.it.html

### 26. Casa Vostra
- **id:** `28e1ffb4-69ca-471a-bd55-f22a46cf1db2`
- **source:** onboarding
- **slug:** `casa-vostra-argegno`
- **città:** Argegno
- **indirizzo:** Via Schignano, 3, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vostra-argegno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15342874244144262462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vostra-argegno.it.html

### 27. Fattoria dei Castagni
- **id:** `c3154395-c793-4ff8-9ad0-6698e1807b5d`
- **source:** onboarding
- **slug:** `fattoria-dei-castagni-argegno`
- **città:** Argegno
- **indirizzo:** Via Schignano, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-dei-castagni-argegno
- **sito:** http://www.fattoriadeicastagni.com/
- **Google Maps:** https://maps.google.com/?cid=6470342784662136892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-dei-castagni-argegno.it.html

### 28. Hotel Argegno
- **id:** `194e9e38-b003-4330-b581-6e55c344ce40`
- **source:** onboarding
- **slug:** `hotel-argegno-argegno`
- **città:** Argegno
- **indirizzo:** Via Milano, 4, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-argegno-argegno
- **sito:** http://www.hotelargegno.it/
- **Google Maps:** https://maps.google.com/?cid=6852017183205087724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-argegno-argegno.it.html

### 29. Hotel Ristorante La Griglia Lago Di Como
- **id:** `ee5f9a42-58bc-4eff-b8e6-553d28295dcc`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-griglia-lago-di-como-argegno`
- **città:** Argegno
- **indirizzo:** Via Schignano, 1, 22010 Sant'Anna CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-griglia-lago-di-como-argegno
- **sito:** http://www.lagriglia.it/
- **Google Maps:** https://maps.google.com/?cid=4009472733685496111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-griglia-lago-di-como-argegno.it.html

### 30. Larioview suites
- **id:** `20588c4d-4e4a-4daa-9c52-ce168dab1e15`
- **source:** onboarding
- **slug:** `larioview-suites-argegno`
- **città:** Argegno
- **indirizzo:** Via Pizzo Gordona, 33, 22010 Argegno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/larioview-suites-argegno
- **sito:** https://www.larioview.com/
- **Google Maps:** https://maps.google.com/?cid=7325596721445895072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/larioview-suites-argegno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
