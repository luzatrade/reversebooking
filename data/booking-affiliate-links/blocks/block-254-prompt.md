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

## Batch 254 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Casale Piè D'eco
- **id:** `65375b71-7d35-499d-85f7-fde646daf2f4`
- **source:** onboarding
- **slug:** `agriturismo-casale-pie-d-eco-calvanico`
- **città:** Calvanico
- **indirizzo:** Via Vicinale Costa, Snc, 84080 Calvanico SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-pie-d-eco-calvanico
- **sito:** https://www.casalepiedeco.com/
- **Google Maps:** https://maps.google.com/?cid=15974591740246698167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-pie-d-eco-calvanico.it.html

### 2. B&B Al Vicoletto
- **id:** `ccb47444-8cee-4340-8cf6-c50a112bd9f2`
- **source:** onboarding
- **slug:** `b-b-al-vicoletto-calvanico`
- **città:** Calvanico
- **indirizzo:** Vicolo dei Serraturai, 84084 Penta SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vicoletto-calvanico
- **sito:** https://bb-al-vicoletto.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=5947346979762919387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vicoletto-calvanico.it.html

### 3. B&B Il Glicine
- **id:** `a4e9871a-d3c8-451c-96a8-15237dc1cdc3`
- **source:** onboarding
- **slug:** `b-b-il-glicine-calvanico`
- **città:** Calvanico
- **indirizzo:** Via Tenente Farina, 9, 84080 Coperchia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-calvanico
- **sito:** https://www.ilglicinebeb.it/
- **Google Maps:** https://maps.google.com/?cid=3560352507169634335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-calvanico.it.html

### 4. B&B Nonna Lella
- **id:** `0961b766-6c78-4f41-b49e-d2126b22b4c6`
- **source:** onboarding
- **slug:** `b-b-nonna-lella-calvanico`
- **città:** Calvanico
- **indirizzo:** Via Leonardo Da Vinci, 1, 84080 Calvanico SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-lella-calvanico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15256512137996651717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-lella-calvanico.it.html

### 5. Casa Vacanze FioreStella
- **id:** `fdea5bb8-a013-496b-8725-ddb7e5f01786`
- **source:** onboarding
- **slug:** `casa-vacanze-fiorestella-calvanico`
- **città:** Calvanico
- **indirizzo:** Via Matteo Angelo Galdi, 55, 84080 Coperchia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-fiorestella-calvanico
- **sito:** https://casa-vacanze-fiorestella9.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=3622954424292256368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-fiorestella-calvanico.it.html

### 6. Agriturismo Riviera Oglio
- **id:** `e80e189e-dd8e-4f6e-88ea-e3237ce14bb9`
- **source:** onboarding
- **slug:** `agriturismo-riviera-oglio-calvatone`
- **città:** Calvatone
- **indirizzo:** Via Maggiore, 6, 26034 Piadena CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riviera-oglio-calvatone
- **sito:** http://www.rivieraoglio.com/
- **Google Maps:** https://maps.google.com/?cid=5606977762565006477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riviera-oglio-calvatone.it.html

### 7. CASA MIA GUESTHOUSE - AFFITTA CAMERE - FORESTERIA
- **id:** `0905aa2c-90a8-4bc1-93be-d98dc9ad1f0e`
- **source:** onboarding
- **slug:** `casa-mia-guesthouse-affitta-camere-foresteria-calvatone`
- **città:** Calvatone
- **indirizzo:** Via Favorita, 6, 26034 San Lorenzo Guazzone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mia-guesthouse-affitta-camere-foresteria-calvatone
- **sito:** https://casa-mia50.webnode.it/?_gl=1*8qn6q0*_gcl_au*MTI0MjU5MzQ0My4xNzU1MDY0MzI5LjYxODMxOTAyMS4xNzU1MDY0MzUxLjE3NTUwNjU4ODc.
- **Google Maps:** https://maps.google.com/?cid=9972508214063486064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mia-guesthouse-affitta-camere-foresteria-calvatone.it.html

### 8. Corte Airone
- **id:** `f9b90973-bb63-40ca-9350-a7af01469d95`
- **source:** onboarding
- **slug:** `corte-airone-calvatone`
- **città:** Calvatone
- **indirizzo:** Strada Comunale per Isola Dovarese, 2, 26034 Castelfranco D'oglio CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-airone-calvatone
- **sito:** https://www.corteairone.it/
- **Google Maps:** https://maps.google.com/?cid=15747990001763536871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-airone-calvatone.it.html

### 9. Hotel Locanda Ca' Rossa
- **id:** `9af9433d-423b-4454-9270-0c367b984ba1`
- **source:** onboarding
- **slug:** `hotel-locanda-ca-rossa-calvatone`
- **città:** Calvatone
- **indirizzo:** Via Palvarino, 5, 26037 San Giovanni in Croce CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-ca-rossa-calvatone
- **sito:** https://www.locandacarossa.it/
- **Google Maps:** https://maps.google.com/?cid=3386084283519871768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-ca-rossa-calvatone.it.html

### 10. La Casa nel Borgo
- **id:** `eeae846c-aaba-43f2-803d-03f7bc8d3b88`
- **source:** onboarding
- **slug:** `la-casa-nel-borgo-calvatone`
- **città:** Calvatone
- **indirizzo:** Via della Vittoria, 21, 26034 Castelfranco D'oglio CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-borgo-calvatone
- **sito:** https://www.casa-nelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=11919019365664485099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-borgo-calvatone.it.html

### 11. Bio Agriturismo Sant'Elia
- **id:** `f2a06931-5ab3-409a-bbb7-aa78f1564e5c`
- **source:** onboarding
- **slug:** `bio-agriturismo-sant-elia-anzi`
- **città:** Calvello
- **indirizzo:** C.da Sant'Elia, snc, 85010 Calvello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-agriturismo-sant-elia-anzi
- **sito:** https://www.bioagriturismosantelia.it/it/
- **Google Maps:** https://maps.google.com/?cid=18200398661688932268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-agriturismo-sant-elia-anzi.it.html

### 12. Hotel Ristorante Il Volturino
- **id:** `4c2ee798-8a41-44b5-a96d-e8b6285575b5`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-volturino-calvello`
- **città:** Calvello
- **indirizzo:** Via Salvatore Milito, 3, 85010 Calvello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-volturino-calvello
- **sito:** https://www.hotelristoranteilvolturino.com/
- **Google Maps:** https://maps.google.com/?cid=6810387569943014699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-volturino-calvello.it.html

### 13. Lucantò Accommodations
- **id:** `50421926-8573-4142-8456-9b6e3292c8c3`
- **source:** onboarding
- **slug:** `lucanto-accommodations-calvello`
- **città:** Calvello
- **indirizzo:** Via Marsicovetere, 2, 85010 Calvello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lucanto-accommodations-calvello
- **sito:** http://www.lucanto.net/
- **Google Maps:** https://maps.google.com/?cid=14539245774686997089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lucanto-accommodations-calvello.it.html

### 14. Pietrapanna
- **id:** `41f1475a-f6b2-4d6e-a4e4-5a54068567b0`
- **source:** onboarding
- **slug:** `pietrapanna-calvello`
- **città:** Calvello
- **indirizzo:** Contrada Potentissima, snc, 85010 Calvello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietrapanna-calvello
- **sito:** http://www.pietrapanna.it/
- **Google Maps:** https://maps.google.com/?cid=7021880532410095083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietrapanna-calvello.it.html

### 15. B&B Casa Pralunghi
- **id:** `8cdad9c2-cd3a-466f-8312-720da07a8d0f`
- **source:** onboarding
- **slug:** `b-b-casa-pralunghi-calvene`
- **città:** Calvene
- **indirizzo:** Via Pralunghi, 21, 36030 Calvene VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-pralunghi-calvene
- **sito:** http://www.casapralunghi.it/
- **Google Maps:** https://maps.google.com/?cid=18230219739632974545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-pralunghi-calvene.it.html

### 16. CalVenere
- **id:** `23cf0215-9854-4abd-9815-ae5646eaab5d`
- **source:** onboarding
- **slug:** `calvenere-calvene`
- **città:** Calvene
- **indirizzo:** Via Pozza, 5, 36030 Calvene VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calvenere-calvene
- **sito:** http://www.calvenere.com/
- **Google Maps:** https://maps.google.com/?cid=16082600065943610399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calvenere-calvene.it.html

### 17. B&B Ca' di Ae
- **id:** `6ee5eb4a-faa7-409d-9eb7-8aa28e840f25`
- **source:** onboarding
- **slug:** `b-b-ca-di-ae-calvenzano`
- **città:** Calvenzano
- **indirizzo:** Via Maestri Giacinto, 5, 24040 Misano di Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-di-ae-calvenzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15734162751047702517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-di-ae-calvenzano.it.html

### 18. Albergo Ristorante Bosco Magnano
- **id:** `4094c7b2-0ff1-4a95-9040-b1938a9e3ba4`
- **source:** onboarding
- **slug:** `albergo-ristorante-bosco-magnano-calvera`
- **città:** Calvera
- **indirizzo:** 15, 85030 Taverna Magnano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bosco-magnano-calvera
- **sito:** http://www.albergoboscomagnano.it/
- **Google Maps:** https://maps.google.com/?cid=3640115936114239812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bosco-magnano-calvera.it.html

### 19. BioAgriturismo Tenuta Montenuovo
- **id:** `af36977f-2526-4061-91f9-586e0564c993`
- **source:** onboarding
- **slug:** `bioagriturismo-tenuta-montenuovo-calvera`
- **città:** Calvera
- **indirizzo:** C.da Montenuovo, snc, 85030 Calvera PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bioagriturismo-tenuta-montenuovo-calvera
- **sito:** http://www.montenuovo.com/
- **Google Maps:** https://maps.google.com/?cid=9393526982668426826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bioagriturismo-tenuta-montenuovo-calvera.it.html

### 20. Agriturismo Villa Luisa
- **id:** `8b134f35-8d80-464f-9b71-d3fd01c59e52`
- **source:** onboarding
- **slug:** `agriturismo-villa-luisa-calvi`
- **città:** Calvi
- **indirizzo:** Via Federico II, 28, 82018 Calvi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-luisa-calvi
- **sito:** http://www.agriturismovillaluisa.com/
- **Google Maps:** https://maps.google.com/?cid=3775752207953377207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-luisa-calvi.it.html

### 21. B&B Martina
- **id:** `15e95009-5fff-45f3-a871-0e78141d4a4b`
- **source:** onboarding
- **slug:** `b-b-martina-calvi`
- **città:** Calvi
- **indirizzo:** Via Nazionale, 31, 83036 Passo di Mirabella-pianopantano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-martina-calvi
- **sito:** http://www.bebmartina.com/
- **Google Maps:** https://maps.google.com/?cid=13507140776382107395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-martina-calvi.it.html

### 22. Agriturismo Tenuta San Savino delle Rocchette
- **id:** `5e4c5be4-a2c8-42c4-beca-ee2fe1b5444d`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-san-savino-delle-rocchette-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Vocabolo S. Savino, 15, 05032 Calvi dell'Umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-san-savino-delle-rocchette-calvi-dell-umbria
- **sito:** https://www.tenutasansavinodellerocchette.it/
- **Google Maps:** https://maps.google.com/?cid=17896643159584379439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-san-savino-delle-rocchette-calvi-dell-umbria.it.html

### 23. B&B delle Erbe
- **id:** `69d732d8-2f9b-4864-a988-751c70df4f3e`
- **source:** onboarding
- **slug:** `b-b-delle-erbe-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Piazza delle Erbe 2, 05032 Calvi Dell'umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delle-erbe-calvi-dell-umbria
- **sito:** http://www.bbdellerbe.it/
- **Google Maps:** https://maps.google.com/?cid=15782094618097599419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delle-erbe-calvi-dell-umbria.it.html

### 24. B&B IL CASTELLO
- **id:** `a76b6e1d-b432-41df-ab44-731125fe43e0`
- **source:** onboarding
- **slug:** `b-b-il-castello-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Centro S. Vito, 13, 05035 S. Vito di Narni (TR) TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-castello-calvi-dell-umbria
- **sito:** https://lodgit.cyou/il-castello-qpk2oe
- **Google Maps:** https://maps.google.com/?cid=11904047490412173220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-castello-calvi-dell-umbria.it.html

### 25. B&B L'Uliveto
- **id:** `e2ae83e9-71fb-4bfe-bef5-528e77b6af98`
- **source:** onboarding
- **slug:** `b-b-l-uliveto-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Via Maglianese, 22, 02040 Colleberardo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-uliveto-calvi-dell-umbria
- **sito:** https://centralstay.eu/l-uliveto-montebuono/
- **Google Maps:** https://maps.google.com/?cid=5258139412588907500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-uliveto-calvi-dell-umbria.it.html

### 26. Giardino Casa Selciata
- **id:** `3bba03e8-b27e-4376-a3d7-8688d2a57a82`
- **source:** onboarding
- **slug:** `giardino-casa-selciata-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Vocabolo Selciata, 29A, 05032 Calvi dell'Umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-casa-selciata-calvi-dell-umbria
- **sito:** https://sites.google.com/view/giardino-casa-selciata
- **Google Maps:** https://maps.google.com/?cid=9118178479742383389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-casa-selciata-calvi-dell-umbria.it.html

### 27. Hotel Ristorante La Pergola
- **id:** `8f0dd9b9-3d7c-49f8-a9d6-341b06e84651`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-pergola-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Strada Flaminia Km 63,900 Località, 02046 Frangellini RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-pergola-calvi-dell-umbria
- **sito:** http://www.lapergola.it/
- **Google Maps:** https://maps.google.com/?cid=15750091149225202397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-pergola-calvi-dell-umbria.it.html

### 28. I Montanari Agrivillage
- **id:** `3a9f6d9b-e8a8-487e-b0e3-dd3a2780bc91`
- **source:** onboarding
- **slug:** `i-montanari-agrivillage-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Strada dei Montanari, 2, 05035 Itieli TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-montanari-agrivillage-calvi-dell-umbria
- **sito:** https://www.montanariagrivillage.com/
- **Google Maps:** https://maps.google.com/?cid=2381068421918141084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-montanari-agrivillage-calvi-dell-umbria.it.html

### 29. Il Piccolo Borgo di Pezza Dario
- **id:** `3d97bf69-39b7-4a5e-8599-a85a85968391`
- **source:** onboarding
- **slug:** `il-piccolo-borgo-di-pezza-dario-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Vocabolo Passatore, 16, 05032 Calvi dell'Umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-piccolo-borgo-di-pezza-dario-calvi-dell-umbria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=36974594781299293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-piccolo-borgo-di-pezza-dario-calvi-dell-umbria.it.html

### 30. Le Residenze da Stefano e Annalisa
- **id:** `5102c336-ef45-4eed-a2aa-d0e94c171c69`
- **source:** onboarding
- **slug:** `le-residenze-da-stefano-e-annalisa-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Vocabolo S. Vito,15, 05032 Calvi Dell'umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-residenze-da-stefano-e-annalisa-calvi-dell-umbria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13005402433237609115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-residenze-da-stefano-e-annalisa-calvi-dell-umbria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
