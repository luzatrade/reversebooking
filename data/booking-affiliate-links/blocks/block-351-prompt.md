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

## Batch 351 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel San Carlo
- **id:** `81921c0e-983a-43ff-9f96-dbedf77795b0`
- **source:** onboarding
- **slug:** `hotel-san-carlo-cesano-maderno`
- **città:** Cesano Maderno
- **indirizzo:** Via Friuli, 41, 20031 Cesano Maderno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-carlo-cesano-maderno
- **sito:** http://www.sancarlohotel.net/
- **Google Maps:** https://maps.google.com/?cid=10523984927211357478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-carlo-cesano-maderno.it.html

### 2. Agriturismo Borgagne "Le Scerze"
- **id:** `0145a3c1-0387-4488-ac6b-c9bb0f1ba958`
- **source:** onboarding
- **slug:** `agriturismo-borgagne-le-scerze-cesar`
- **città:** Cesarò
- **indirizzo:** Circonvallazione, 73026 Borgagne LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgagne-le-scerze-cesar
- **sito:** https://www.lescerze.it/
- **Google Maps:** https://maps.google.com/?cid=6069855664975384965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgagne-le-scerze-cesar.it.html

### 3. Dear Mary B&B
- **id:** `b3d322de-9ebd-4884-af2b-7100b9bc6e0a`
- **source:** onboarding
- **slug:** `dear-mary-b-b-cesar`
- **città:** Cesarò
- **indirizzo:** Via Cacciaventi, 10, 73016 San Cesario di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dear-mary-b-b-cesar
- **sito:** https://www.dearmarybeb.com/
- **Google Maps:** https://maps.google.com/?cid=16958134981582889997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dear-mary-b-b-cesar.it.html

### 4. Hotel Caesar Palace
- **id:** `c0f8387b-cb93-4ac9-b521-ba388cce7d87`
- **source:** onboarding
- **slug:** `hotel-caesar-palace-cesar`
- **città:** Cesarò
- **indirizzo:** Via Consolare Valeria, 130, 98035 Giardini Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caesar-palace-cesar
- **sito:** http://www.hotelcaesarpalacenaxos.it/
- **Google Maps:** https://maps.google.com/?cid=4398800526907420257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caesar-palace-cesar.it.html

### 5. Il Codirosso | Il Castello che non c'era...
- **id:** `191480b5-bea6-4911-8405-638569e4d1c3`
- **source:** onboarding
- **slug:** `il-codirosso-il-castello-che-non-c-era-caronno-pertusella`
- **città:** Cesate
- **indirizzo:** Via Monterosso, 7, 20031 Cesate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-codirosso-il-castello-che-non-c-era-caronno-pertusella
- **sito:** https://www.castellocodirosso.com/
- **Google Maps:** https://maps.google.com/?cid=14880095073915369698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-codirosso-il-castello-che-non-c-era-caronno-pertusella.it.html

### 6. Agricola - Casa, Cucina, Bottega
- **id:** `6c793ce4-602b-418d-9801-b358a98a9e38`
- **source:** onboarding
- **slug:** `agricola-casa-cucina-bottega-cesena`
- **città:** Cesena
- **indirizzo:** Via Cesuola, 901, 47521 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricola-casa-cucina-bottega-cesena
- **sito:** http://www.agricolacasacucinabottega.it/
- **Google Maps:** https://maps.google.com/?cid=16467920925448783272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricola-casa-cucina-bottega-cesena.it.html

### 7. Casa delle ginestre
- **id:** `a8c53b8d-ad43-46f4-b956-e1ef0b74b74a`
- **source:** onboarding
- **slug:** `casa-delle-ginestre-cesena`
- **città:** Cesena
- **indirizzo:** Via Tomba di Casetto, 736, 47522 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-ginestre-cesena
- **sito:** http://casadelleginestre.com/
- **Google Maps:** https://maps.google.com/?cid=15782891150737789000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-ginestre-cesena.it.html

### 8. Hotel Romagna
- **id:** `4b878f21-52ae-4ecf-8645-64d34520fa97`
- **source:** onboarding
- **slug:** `hotel-romagna-cesena`
- **città:** Cesena
- **indirizzo:** Via Zuccherificio, 215, 47521 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-romagna-cesena
- **sito:** http://www.hotelromagnacesena.com/
- **Google Maps:** https://maps.google.com/?cid=5601950114614875587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-romagna-cesena.it.html

### 9. Mondo Antico B&B E VICOLETTO Appartamento Vacanza centro storico
- **id:** `e0672223-263f-451a-82f7-a44d883a857a`
- **source:** onboarding
- **slug:** `mondo-antico-b-b-e-vicoletto-appartamento-vacanz-cesena`
- **città:** Cesena
- **indirizzo:** Via Paiuncolo, 9, 47521 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mondo-antico-b-b-e-vicoletto-appartamento-vacanz-cesena
- **sito:** http://www.mondoanticocesena.it/
- **Google Maps:** https://maps.google.com/?cid=14439415214258536910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mondo-antico-b-b-e-vicoletto-appartamento-vacanz-cesena.it.html

### 10. Respiro Glamping
- **id:** `32b0d662-b0a5-444d-b83f-8ec4f0dc8b05`
- **source:** onboarding
- **slug:** `respiro-glamping-cesena`
- **città:** Cesena
- **indirizzo:** Via Pianazze, 1879, 47522 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/respiro-glamping-cesena
- **sito:** https://www.respiroglamping.com/
- **Google Maps:** https://maps.google.com/?cid=4005333841946774735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/respiro-glamping-cesena.it.html

### 11. Romea Aparthotel Residence
- **id:** `d85fbefd-d83a-4631-8b08-2b19a46ce51b`
- **source:** onboarding
- **slug:** `romea-aparthotel-residence-cesena`
- **città:** Cesena
- **indirizzo:** Via Romea, 605, 47522 Cesena FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romea-aparthotel-residence-cesena
- **sito:** https://romeabikeaparthotel.it/
- **Google Maps:** https://maps.google.com/?cid=17120948092519833746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romea-aparthotel-residence-cesena.it.html

### 12. Hotel Arno
- **id:** `1bc9092f-736b-4533-bc5c-8203117e0560`
- **source:** onboarding
- **slug:** `hotel-arno-armo`
- **città:** Cesenatico
- **indirizzo:** Viale Venezia, 24, 47042 Cesenatico FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arno-armo
- **sito:** http://www.hotelarnocesenatico.it/
- **Google Maps:** https://maps.google.com/?cid=3037514534161502857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arno-armo.it.html

### 13. Casa Rosalie
- **id:** `e67adf9f-a33e-4482-ae48-2cb71f55dd3f`
- **source:** onboarding
- **slug:** `casa-rosalie-cesio`
- **città:** Cesio
- **indirizzo:** Via Torino, 51, 18020 Cesio IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-rosalie-cesio
- **sito:** http://www.casarosalie.de/
- **Google Maps:** https://maps.google.com/?cid=13794214399555302093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-rosalie-cesio.it.html

### 14. Agriturismo L'Olmo di Casigliano
- **id:** `442f7fe3-4b77-41df-800c-014ec44211c0`
- **source:** onboarding
- **slug:** `agriturismo-l-olmo-di-casigliano-cessapalombo`
- **città:** Cessapalombo
- **indirizzo:** c.da Casigliano snc, 62020 Cessapalombo MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-olmo-di-casigliano-cessapalombo
- **sito:** http://www.olmodicasigliano.it/
- **Google Maps:** https://maps.google.com/?cid=890656530290992390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-olmo-di-casigliano-cessapalombo.it.html

### 15. Ristorante - Albergo Madonna della Neve
- **id:** `93a7057b-4c4d-4a52-88af-78361b247909`
- **source:** onboarding
- **slug:** `ristorante-albergo-madonna-della-neve-cessole`
- **città:** Cessole
- **indirizzo:** Regione Madonna delle Neve, 2, 14050 Cessole AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-madonna-della-neve-cessole
- **sito:** http://www.ristorantemadonnadellaneve.it/
- **Google Maps:** https://maps.google.com/?cid=9642778707521651143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-madonna-della-neve-cessole.it.html

### 16. Agriturismo San Faustino
- **id:** `5c23395c-e697-4dd5-b267-da4e95d0ed6b`
- **source:** onboarding
- **slug:** `agriturismo-san-faustino-ceto`
- **città:** Ceto
- **indirizzo:** Via San Faustino, 1, 25040 Ceto BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-faustino-ceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7356513106976000798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-faustino-ceto.it.html

### 17. B&B Locanda Toscanini
- **id:** `c31b54b3-755a-4e41-9e7a-75e950b93bac`
- **source:** onboarding
- **slug:** `b-b-locanda-toscanini-allerona`
- **città:** Cetona
- **indirizzo:** Piazza Arturo Toscanini, 3, 53040 Cetona SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-toscanini-allerona
- **sito:** http://www.locandatoscanini.it/
- **Google Maps:** https://maps.google.com/?cid=18414496785607039286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-toscanini-allerona.it.html

### 18. B&B La Terrazza
- **id:** `da3786cc-4d57-40e2-a11e-60c691d187c6`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-cetraro`
- **città:** Cetraro
- **indirizzo:** Piazza del Popolo, 14, 87022 Cetraro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-cetraro
- **sito:** http://www.laterrazzacetraro.it/
- **Google Maps:** https://maps.google.com/?cid=9646649315208676472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-cetraro.it.html

### 19. Grand Hotel San Michele
- **id:** `ecfcefc2-c57a-49b6-8521-39e6a1e749fd`
- **source:** onboarding
- **slug:** `grand-hotel-san-michele-cetraro`
- **città:** Cetraro
- **indirizzo:** Contrada Bosco, 8, 87022 Cetraro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-san-michele-cetraro
- **sito:** https://www.grandhotelsanmichele.it/
- **Google Maps:** https://maps.google.com/?cid=15744195083275781065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-san-michele-cetraro.it.html

### 20. B&B Il Borgo
- **id:** `c58dd938-3734-47f1-87a0-63ce7d663d11`
- **source:** onboarding
- **slug:** `b-b-il-borgo-ceva`
- **città:** Ceva
- **indirizzo:** Corso Giuseppe Garibaldi, 125, 12073 Ceva CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-ceva
- **sito:** https://bb-il-borgo.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=5183470001399586819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-ceva.it.html

### 21. Fattoria Cebon
- **id:** `73195b77-9e00-4a93-bd2b-ef4066eadae9`
- **source:** onboarding
- **slug:** `fattoria-cebon-ceva`
- **città:** Ceva
- **indirizzo:** Regione Bovina Strella, 30, 12073 Ceva CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-cebon-ceva
- **sito:** https://cebon.it/
- **Google Maps:** https://maps.google.com/?cid=5233494984502506960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-cebon-ceva.it.html

### 22. Agriturismo Valsaviore
- **id:** `f025e67a-f455-4484-af53-5254a2e564c2`
- **source:** onboarding
- **slug:** `agriturismo-valsaviore-cevo`
- **città:** Cevo
- **indirizzo:** Località Planost, 25040 Cevo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valsaviore-cevo
- **sito:** https://www.agriturvalsaviore.com/
- **Google Maps:** https://maps.google.com/?cid=7302409335899048487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valsaviore-cevo.it.html

### 23. Camping & Chalet Pian della Regina
- **id:** `063468e8-34f7-433c-87b1-7b27cf54119b`
- **source:** onboarding
- **slug:** `camping-chalet-pian-della-regina-cevo`
- **città:** Cevo
- **indirizzo:** Loc. Plà de le Egie, 25040 Cevo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-chalet-pian-della-regina-cevo
- **sito:** https://www.campingpiandellaregina.it/
- **Google Maps:** https://maps.google.com/?cid=14404907214944911436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-chalet-pian-della-regina-cevo.it.html

### 24. Foresteria Sopra le Nuvole
- **id:** `761c7b1e-3310-48e2-9756-e60b714b579d`
- **source:** onboarding
- **slug:** `foresteria-sopra-le-nuvole-cevo`
- **città:** Cevo
- **indirizzo:** Via Pineta, 10, 25040 Cevo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-sopra-le-nuvole-cevo
- **sito:** https://www.foresteriasopralenuvole.it/
- **Google Maps:** https://maps.google.com/?cid=15282748907934786255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-sopra-le-nuvole-cevo.it.html

### 25. Le Soleil
- **id:** `fe37ef45-ae32-4337-9872-afba075bec59`
- **source:** onboarding
- **slug:** `le-soleil-challand-saint-anselme`
- **città:** Challand-Saint-Anselme
- **indirizzo:** Frazione Corliod, 9, 11020 Challand-Saint-Anselme AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-soleil-challand-saint-anselme
- **sito:** http://www.hotellesoleil.net/
- **Google Maps:** https://maps.google.com/?cid=6543265812350639318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-soleil-challand-saint-anselme.it.html

### 26. Hotel Miage
- **id:** `f069f986-d6f8-48e5-86d2-7a1e9fc6350d`
- **source:** onboarding
- **slug:** `hotel-miage-charvensod`
- **città:** Charvensod
- **indirizzo:** loc, Frazione Pont Suaz, 252, 11020 Charvensod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miage-charvensod
- **sito:** http://www.hotelmiage.it/miage/index_i.asp
- **Google Maps:** https://maps.google.com/?cid=7546456322789813725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miage-charvensod.it.html

### 27. Maison Borbey Guesthouse
- **id:** `e24b7f66-0e4d-47c0-a1d9-e60b7e67d0c5`
- **source:** onboarding
- **slug:** `maison-borbey-guesthouse-charvensod`
- **città:** Charvensod
- **indirizzo:** Frazione Capoluogo, 73, 11020 Charvensod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-borbey-guesthouse-charvensod
- **sito:** http://maison-borbey-guesthouse.org.es/
- **Google Maps:** https://maps.google.com/?cid=17675278051809527506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-borbey-guesthouse-charvensod.it.html

### 28. All'Imperatore
- **id:** `c6e14f18-198b-40c3-8719-8f7e3a5dce2a`
- **source:** onboarding
- **slug:** `all-imperatore-cherasco`
- **città:** Cherasco
- **indirizzo:** Via S. Pietro, 29, 12062 Cherasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-imperatore-cherasco
- **sito:** https://allimperatorecherasco.top/
- **Google Maps:** https://maps.google.com/?cid=15163873431079549136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-imperatore-cherasco.it.html

### 29. B&B HOTEL Cherasco Langhe
- **id:** `a3239b78-9e46-4194-aac6-794e6687aba0`
- **source:** onboarding
- **slug:** `b-b-hotel-cherasco-langhe-cherasco`
- **città:** Cherasco
- **indirizzo:** Via Savigliano, 116, 12062 Cherasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-cherasco-langhe-cherasco
- **sito:** https://www.hotel-bb.com/it/hotel/cherasco-langhe?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=2719841020840374644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-cherasco-langhe-cherasco.it.html

### 30. Locanda Su mere
- **id:** `596d47c8-ab0d-46a0-864f-10da7b7ebe4d`
- **source:** onboarding
- **slug:** `locanda-su-mere-cheremule`
- **città:** Cheremule
- **indirizzo:** Strada Provinciale 30, Via Cugusi B., 10, 07040 Cheremule SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-su-mere-cheremule
- **sito:** https://www.sumere.it/
- **Google Maps:** https://maps.google.com/?cid=6566469581038105800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-su-mere-cheremule.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
