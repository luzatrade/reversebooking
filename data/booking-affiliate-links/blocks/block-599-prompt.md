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

## Batch 599 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Quercia
- **id:** `d10f9a44-b4ab-4f4f-a484-a324240eafc7`
- **source:** onboarding
- **slug:** `agriturismo-la-quercia-strongoli`
- **città:** Strongoli
- **indirizzo:** ctr. Foresta, 88815 Strongoli KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quercia-strongoli
- **sito:** https://www.hotelscheck-in.com/agriturismolaquerciakr/it/
- **Google Maps:** https://maps.google.com/?cid=15200645727025327670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quercia-strongoli.it.html

### 2. Fattoria San Sebastiano
- **id:** `e9e7054c-cd19-4188-bc7e-b652ee4080a5`
- **source:** onboarding
- **slug:** `fattoria-san-sebastiano-strongoli`
- **città:** Strongoli
- **indirizzo:** Contrada Piè della Scala, 88816 Strongoli KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-san-sebastiano-strongoli
- **sito:** https://www.fattoriasansebastiano.it/
- **Google Maps:** https://maps.google.com/?cid=7246540789538081755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-san-sebastiano-strongoli.it.html

### 3. Locanda Lou Subric Osteria e Camere
- **id:** `fb2ea84a-c68b-40fb-b6a0-d601ed428b05`
- **source:** onboarding
- **slug:** `locanda-lou-subric-osteria-e-camere-stroppo`
- **città:** Stroppo
- **indirizzo:** Borgata San MARTINO superiore 109, 12020 Stroppo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-lou-subric-osteria-e-camere-stroppo
- **sito:** http://www.lousubric.it/
- **Google Maps:** https://maps.google.com/?cid=5321725858154106275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-lou-subric-osteria-e-camere-stroppo.it.html

### 4. Al 17
- **id:** `da50d6b1-2875-42e5-b5ca-c7c7e10df0e6`
- **source:** onboarding
- **slug:** `al-17-sturno`
- **città:** Sturno
- **indirizzo:** Via Cesare Battisti, 17, 83055 Sturno AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-17-sturno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8783191315487255652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-17-sturno.it.html

### 5. Casina della Burraia
- **id:** `02156309-7a7d-41d0-b7da-976e5b5f761e`
- **source:** onboarding
- **slug:** `casina-della-burraia-subbiano`
- **città:** Subbiano
- **indirizzo:** loc La casina 46, 52010 Subbiano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casina-della-burraia-subbiano
- **sito:** http://www.casinadellaburraia.it/
- **Google Maps:** https://maps.google.com/?cid=3467778041771797164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casina-della-burraia-subbiano.it.html

### 6. Castello di Valenzano
- **id:** `537eb240-1e4a-4155-993a-c639e3adab4c`
- **source:** onboarding
- **slug:** `castello-di-valenzano-subbiano`
- **città:** Subbiano
- **indirizzo:** Località Valenzano, 97, 52010 Subbiano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-valenzano-subbiano
- **sito:** https://castellodivalenzano.it/
- **Google Maps:** https://maps.google.com/?cid=12438591544683264737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-valenzano-subbiano.it.html

### 7. Palazzo Deca MANCINI
- **id:** `acddac08-31a1-488c-bc66-1b363d344362`
- **source:** onboarding
- **slug:** `palazzo-deca-mancini-subbiano`
- **città:** Subbiano
- **indirizzo:** Località Ponte Caliano, 118, 52010 Subbiano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-deca-mancini-subbiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1988562590208122520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-deca-mancini-subbiano.it.html

### 8. Villa La Ginestra - Casa vacanze / Bed & breakfast
- **id:** `24e98a41-9931-4fb7-9059-a260f6f3b4a0`
- **source:** onboarding
- **slug:** `villa-la-ginestra-casa-vacanze-bed-breakfast-subbiano`
- **città:** Subbiano
- **indirizzo:** Località Castelnuovo, 74, 52010 Subbiano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-ginestra-casa-vacanze-bed-breakfast-subbiano
- **sito:** http://www.villalaginestratuscany.com/
- **Google Maps:** https://maps.google.com/?cid=5110474439004503933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-ginestra-casa-vacanze-bed-breakfast-subbiano.it.html

### 9. Agriturismo Colle Tocci Subiaco
- **id:** `8fa039a7-fd9d-4df6-a3a7-78d9421d083e`
- **source:** onboarding
- **slug:** `agriturismo-colle-tocci-subiaco-subiaco`
- **città:** Subiaco
- **indirizzo:** Contrada Castagnola, 8, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-tocci-subiaco-subiaco
- **sito:** http://www.agriturismocolletocci.it/
- **Google Maps:** https://maps.google.com/?cid=15965020274479369049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-tocci-subiaco-subiaco.it.html

### 10. Bed and Breakfast - La Panarda
- **id:** `70fbd2dc-6760-41c3-afa2-1c80b5b35e16`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-panarda-subiaco`
- **città:** Subiaco
- **indirizzo:** W3FV+QV, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-panarda-subiaco
- **sito:** https://www.lapanardasubiaco.it/
- **Google Maps:** https://maps.google.com/?cid=894082173755619812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-panarda-subiaco.it.html

### 11. Belvedere Ristorante B&B
- **id:** `b18109f7-9ab4-487d-bf30-72734c357291`
- **source:** onboarding
- **slug:** `belvedere-ristorante-b-b-subiaco`
- **città:** Subiaco
- **indirizzo:** Via dei Monasteri, 33, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-ristorante-b-b-subiaco
- **sito:** http://www.belvederesubiaco.com/
- **Google Maps:** https://maps.google.com/?cid=16483305488332732767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-ristorante-b-b-subiaco.it.html

### 12. Civico69 - Bar Pasticceria Bed&Breakfast
- **id:** `ffd4ae09-152c-4ef8-8daa-217381b89f61`
- **source:** onboarding
- **slug:** `civico69-bar-pasticceria-bed-breakfast-subiaco`
- **città:** Subiaco
- **indirizzo:** Corso Cesare Battisti, 69, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico69-bar-pasticceria-bed-breakfast-subiaco
- **sito:** http://www.civico69.com/
- **Google Maps:** https://maps.google.com/?cid=1838210744166398877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico69-bar-pasticceria-bed-breakfast-subiaco.it.html

### 13. Foresteria del Monastero di S. Scolastica
- **id:** `6b044175-c81e-4698-bbea-43ab27ab3999`
- **source:** onboarding
- **slug:** `foresteria-del-monastero-di-s-scolastica-subiaco`
- **città:** Subiaco
- **indirizzo:** Piazzale Santa Scolastica, 1, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-del-monastero-di-s-scolastica-subiaco
- **sito:** https://www.foresteria-subiaco.com/
- **Google Maps:** https://maps.google.com/?cid=944983576362558921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-del-monastero-di-s-scolastica-subiaco.it.html

### 14. Palazzo Moraschi
- **id:** `053b39ff-df8b-48c3-a99b-d2907334522d`
- **source:** onboarding
- **slug:** `palazzo-moraschi-subiaco`
- **città:** Subiaco
- **indirizzo:** Viale della Repubblica, 75, 00028 Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-moraschi-subiaco
- **sito:** http://www.palazzomoraschisubiaco.it/
- **Google Maps:** https://maps.google.com/?cid=13425172099078303782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-moraschi-subiaco.it.html

### 15. B&B Big Family
- **id:** `5aa1fe27-be5f-4d2f-9291-e9db3e13a69d`
- **source:** onboarding
- **slug:** `b-b-big-family-asso`
- **città:** Suello
- **indirizzo:** Via Boschetto, 6, 23867 Suello LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-big-family-asso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12594021089833363134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-big-family-asso.it.html

### 16. Cornizzolo Bed Breakfast
- **id:** `c02fc985-13db-4625-bdff-541e286225cd`
- **source:** onboarding
- **slug:** `cornizzolo-bed-breakfast-suello`
- **città:** Suello
- **indirizzo:** Via Boschetto, 6, 23867 Suello LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cornizzolo-bed-breakfast-suello
- **sito:** https://www.facebook.com/profile.php?id=100092640198323
- **Google Maps:** https://maps.google.com/?cid=17554295206538477214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cornizzolo-bed-breakfast-suello.it.html

### 17. FondoBrugarolo
- **id:** `bd1f37c4-f18d-4478-9914-ce8361b16eba`
- **source:** onboarding
- **slug:** `fondobrugarolo-sulbiate`
- **città:** Sulbiate
- **indirizzo:** Via A Manzoni, 15, 20884 Sulbiate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fondobrugarolo-sulbiate
- **sito:** https://www.fondobrugarolo.it/
- **Google Maps:** https://maps.google.com/?cid=14418287096559424891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fondobrugarolo-sulbiate.it.html

### 18. Agriturismo COSTA DEL GALLO B&B
- **id:** `edc73e81-c549-46c3-bb40-161d8777f0d8`
- **source:** onboarding
- **slug:** `agriturismo-costa-del-gallo-b-b-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Provinciale per Pacentro Km 4+400, 67030 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costa-del-gallo-b-b-sulmona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1463983947524467738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costa-del-gallo-b-b-sulmona.it.html

### 19. B&B La Dimora
- **id:** `cef7d939-261d-4cea-a70a-f65fba76d3b4`
- **source:** onboarding
- **slug:** `b-b-la-dimora-sulmona`
- **città:** Sulmona
- **indirizzo:** Corso Ovidio, 238, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-sulmona
- **sito:** http://www.bandbladimora.com/it
- **Google Maps:** https://maps.google.com/?cid=14448110360799873419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-sulmona.it.html

### 20. B&B Solimo
- **id:** `d5875044-f908-4097-b6d6-7540d52d6b06`
- **source:** onboarding
- **slug:** `b-b-solimo-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Circonvallazione Orientale, 7, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-solimo-sulmona
- **sito:** http://www.bbsolimo.it/
- **Google Maps:** https://maps.google.com/?cid=15892691752798782854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-solimo-sulmona.it.html

### 21. Hotel Armando’s
- **id:** `5b371258-f0b4-4196-9a7f-38cf6fd7ec8f`
- **source:** onboarding
- **slug:** `hotel-armando-s-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Montenero, 15, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-armando-s-sulmona
- **sito:** http://www.hotelarmandos.it/
- **Google Maps:** https://maps.google.com/?cid=2706695133462017997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-armando-s-sulmona.it.html

### 22. Hotel Meeting Santacroce
- **id:** `2c3d050b-fb24-4fc3-807c-dba1c252673d`
- **source:** onboarding
- **slug:** `hotel-meeting-santacroce-sulmona`
- **città:** Sulmona
- **indirizzo:** Piazza Guido Ginaldi, 3, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meeting-santacroce-sulmona
- **sito:** https://hotelsantacrocemeeting.com/
- **Google Maps:** https://maps.google.com/?cid=1105976763121594445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meeting-santacroce-sulmona.it.html

### 23. Hotel Santacroce Ovidius
- **id:** `e0dfe8e1-60b3-4b51-a7e0-cc012a5b72fa`
- **source:** onboarding
- **slug:** `hotel-santacroce-ovidius-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Circonvallazione Occidentale, 177, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santacroce-ovidius-sulmona
- **sito:** https://hotelsantacroceovidius.com/
- **Google Maps:** https://maps.google.com/?cid=8182578041544637120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santacroce-ovidius-sulmona.it.html

### 24. Il viandante
- **id:** `1e473877-2381-40a8-aa43-db04f6b2902b`
- **source:** onboarding
- **slug:** `il-viandante-sulmona`
- **città:** Sulmona
- **indirizzo:** Vico dell'Ospedale, 26, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-viandante-sulmona
- **sito:** https://ilviandantesulmona.top/
- **Google Maps:** https://maps.google.com/?cid=5328528460352416631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-viandante-sulmona.it.html

### 25. La Locanda di Gino
- **id:** `3582dc65-b459-42ce-84f0-bb86a8569df0`
- **source:** onboarding
- **slug:** `la-locanda-di-gino-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Panfilo Serafini, 1, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-gino-sulmona
- **sito:** http://www.lalocandadigino.it/
- **Google Maps:** https://maps.google.com/?cid=8427353610858910757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-gino-sulmona.it.html

### 26. mela__bii
- **id:** `ab970f49-72e4-43ca-8140-4d9dbe43e649`
- **source:** onboarding
- **slug:** `mela-bii-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Torrone, 88, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mela-bii-sulmona
- **sito:** https://melabii.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=12786374723815129298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mela-bii-sulmona.it.html

### 27. Stella CasaBono
- **id:** `f2b8be6e-8587-4fa1-9433-dac55d87d6db`
- **source:** onboarding
- **slug:** `stella-casabono-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Panfilo Mazara, 18, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-casabono-sulmona
- **sito:** http://www.albergostella.info/
- **Google Maps:** https://maps.google.com/?cid=10672389498201761345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-casabono-sulmona.it.html

### 28. Vico Amato. Residenza
- **id:** `0847323e-d03d-4605-a75d-e5dfd271c5ba`
- **source:** onboarding
- **slug:** `vico-amato-residenza-sulmona`
- **città:** Sulmona
- **indirizzo:** Vico Amato, 13, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vico-amato-residenza-sulmona
- **sito:** http://www.vicoamato.it/
- **Google Maps:** https://maps.google.com/?cid=9176921088492199359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vico-amato-residenza-sulmona.it.html

### 29. Villa Del Poeta
- **id:** `049031f1-01ee-409f-9d3d-c2a641ba56c6`
- **source:** onboarding
- **slug:** `villa-del-poeta-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Montenero, 20, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-del-poeta-sulmona
- **sito:** http://www.villadelpoeta.com/
- **Google Maps:** https://maps.google.com/?cid=6726115227769602238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-del-poeta-sulmona.it.html

### 30. Villa Diana
- **id:** `0cb725c4-1675-42ee-997b-93ccfad3ac26`
- **source:** onboarding
- **slug:** `villa-diana-sulmona`
- **città:** Sulmona
- **indirizzo:** Via Giovanni, Via Granata, 1, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-diana-sulmona
- **sito:** http://www.bbvilladiana.it/
- **Google Maps:** https://maps.google.com/?cid=628227459626884186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-diana-sulmona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
