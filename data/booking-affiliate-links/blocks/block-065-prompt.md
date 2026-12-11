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

## Batch 065 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel I Due Gabbiani
- **id:** `708d4fdc-38c3-449c-b761-aeae5f8e8d77`
- **source:** onboarding
- **slug:** `hotel-i-due-gabbiani-andora`
- **città:** Andora
- **indirizzo:** Via Mezzacqua, 2, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-due-gabbiani-andora
- **sito:** http://www.duegabbianihp.com/
- **Google Maps:** https://maps.google.com/?cid=3978649284679134333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-due-gabbiani-andora.it.html

### 2. Hotel Lungomare
- **id:** `65c73a53-8ee1-4dae-8272-967f585a4ff0`
- **source:** onboarding
- **slug:** `hotel-lungomare-andora`
- **città:** Andora
- **indirizzo:** Via Capri, 10, 17020 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lungomare-andora
- **sito:** http://www.hotellungomare.it/
- **Google Maps:** https://maps.google.com/?cid=17510173112643214381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lungomare-andora.it.html

### 3. Hotel Moresco
- **id:** `74d1c362-4430-4868-aeb3-02ce0834d54c`
- **source:** onboarding
- **slug:** `hotel-moresco-andora`
- **città:** Andora
- **indirizzo:** Via Aurelia, 96, 17020 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moresco-andora
- **sito:** http://www.hotelmoresco.com/
- **Google Maps:** https://maps.google.com/?cid=2448404067651454393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moresco-andora.it.html

### 4. Residence La Palma
- **id:** `4fb60311-1dfe-4624-9deb-4c59e462a4d6`
- **source:** onboarding
- **slug:** `residence-la-palma-andora`
- **città:** Andora
- **indirizzo:** Viale Giuseppe Mazzini, 36, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-palma-andora
- **sito:** https://www.lapalmaresidence.it/it/home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=17357620593193696581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-palma-andora.it.html

### 5. Villaggio Turistico Colombo
- **id:** `7bb0847c-e809-440c-a0ee-854b3b653556`
- **source:** onboarding
- **slug:** `villaggio-turistico-colombo-andora`
- **città:** Andora
- **indirizzo:** Via Marchese Maglioni, 17020 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-turistico-colombo-andora
- **sito:** http://www.villaggiocolombo.com/
- **Google Maps:** https://maps.google.com/?cid=195364645742579831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-turistico-colombo-andora.it.html

### 6. B&B Gli Eremiti
- **id:** `74fabe91-36ae-4f56-881e-196d23ab5322`
- **source:** onboarding
- **slug:** `b-b-gli-eremiti-andorno-micca`
- **città:** Andorno Micca
- **indirizzo:** Str. degli Eremiti, 44, 13811 San Giuseppe di Casto, Andorno Micca BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-eremiti-andorno-micca
- **sito:** http://bbglieremiti.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=16143693327933769433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-eremiti-andorno-micca.it.html

### 7. Villa Bernardino Galliari
- **id:** `1ba5bf26-e9af-4a39-8fcc-735ef869e4a0`
- **source:** onboarding
- **slug:** `villa-bernardino-galliari-andorno-micca`
- **città:** Andorno Micca
- **indirizzo:** Via Bernardino Galliari, 309, 13811 Andorno Micca BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bernardino-galliari-andorno-micca
- **sito:** http://www.villa-bernardino-galliari.it/
- **Google Maps:** https://maps.google.com/?cid=7911426787126743283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bernardino-galliari-andorno-micca.it.html

### 8. Aia di San Giorgio
- **id:** `82c314f7-adda-4d0c-8646-27b0c8394357`
- **source:** onboarding
- **slug:** `aia-di-san-giorgio-andrano`
- **città:** Andrano
- **indirizzo:** Via Vecchia Ortelle, 73030 Vignacastrisi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aia-di-san-giorgio-andrano
- **sito:** https://www.aiadisangiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=3687615331762523809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aia-di-san-giorgio-andrano.it.html

### 9. Azienda Agrituristica B&B La Torre
- **id:** `d7fef41c-b625-47d5-8e83-ed71df27d465`
- **source:** onboarding
- **slug:** `azienda-agrituristica-b-b-la-torre-andrano`
- **città:** Andrano
- **indirizzo:** Via Umberto I, 73030 Vignacastrisi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-b-b-la-torre-andrano
- **sito:** https://aziendaagrituristicabblatorre.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=861306848152136993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-b-b-la-torre-andrano.it.html

### 10. Ciddini
- **id:** `39308046-82e8-4017-9a13-296012f816fc`
- **source:** onboarding
- **slug:** `ciddini-andrano`
- **città:** Andrano
- **indirizzo:** Via Aldo Moro, 1, 73032 Andrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciddini-andrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6636588489004684918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciddini-andrano.it.html

### 11. Delle Antiche Rotte
- **id:** `ffd21542-4fce-4b86-8403-d2841b635b45`
- **source:** onboarding
- **slug:** `delle-antiche-rotte-andrano`
- **città:** Andrano
- **indirizzo:** Via Comunale Saccuddi, 25 ex contrada madonna del lattarico, 73032 Marina di Andrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delle-antiche-rotte-andrano
- **sito:** https://complessodelleanticherotte.beddy.io/
- **Google Maps:** https://maps.google.com/?cid=15213352458663381683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delle-antiche-rotte-andrano.it.html

### 12. La Balaustra B&B
- **id:** `c194cb31-3513-4457-ade7-0e4c46396150`
- **source:** onboarding
- **slug:** `la-balaustra-b-b-andrano`
- **città:** Andrano
- **indirizzo:** Via Provinciale, 282, 73032 Andrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-balaustra-b-b-andrano
- **sito:** http://www.labalaustra.it/
- **Google Maps:** https://maps.google.com/?cid=809216982531792464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-balaustra-b-b-andrano.it.html

### 13. Le Due Capanne
- **id:** `d2d3b9b2-7154-4c2b-bb3b-097aa29cab8b`
- **source:** onboarding
- **slug:** `le-due-capanne-andrano`
- **città:** Andrano
- **indirizzo:** via Italia, 3, 73030 Castiglione dʼOtranto LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-due-capanne-andrano
- **sito:** https://fernandostravelexperience.eu/le-due-capanne-italy
- **Google Maps:** https://maps.google.com/?cid=12322737783072551313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-due-capanne-andrano.it.html

### 14. Le Rose
- **id:** `e0405edd-a0a9-47db-9049-63d8f63739fa`
- **source:** onboarding
- **slug:** `le-rose-andrano`
- **città:** Andrano
- **indirizzo:** Via Giuseppe Verdi, 73030 Vignacastrisi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-rose-andrano
- **sito:** https://le-rose.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4234390381592703843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-rose-andrano.it.html

### 15. Palazzo Vecchio B&B
- **id:** `e154580c-c93a-4384-a60e-088015fe418f`
- **source:** onboarding
- **slug:** `palazzo-vecchio-b-b-andrano`
- **città:** Andrano
- **indirizzo:** Via Benvenuto Cellini, 38, 73030 Marittima LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-vecchio-b-b-andrano
- **sito:** http://www.bebpalazzovecchio.it/
- **Google Maps:** https://maps.google.com/?cid=8600424156461435081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-vecchio-b-b-andrano.it.html

### 16. Tre Pajare
- **id:** `e1849cce-41dd-43df-ae16-b16290f0dbc4`
- **source:** onboarding
- **slug:** `tre-pajare-andrano`
- **città:** Andrano
- **indirizzo:** via comunale esterna masseria nuova, snc, 73032 Andrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tre-pajare-andrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13919380368101440632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tre-pajare-andrano.it.html

### 17. Vignavecchia
- **id:** `6c2eb339-e737-448d-b099-5bdd3dbe09c8`
- **source:** onboarding
- **slug:** `vignavecchia-andrano`
- **città:** Andrano
- **indirizzo:** Via Umberto Giordano, 30, 73030 Vignacastrisi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vignavecchia-andrano
- **sito:** https://www.vignavecchia.net/
- **Google Maps:** https://maps.google.com/?cid=15257884642770355077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vignavecchia-andrano.it.html

### 18. Xenia Salento
- **id:** `29259ce9-ea19-4132-9735-f54cef24a14e`
- **source:** onboarding
- **slug:** `xenia-salento-andrano`
- **città:** Andrano
- **indirizzo:** Via Ariosto, 28, 73032 Andrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/xenia-salento-andrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13985557661514996337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/xenia-salento-andrano.it.html

### 19. Agriturismo la Ca' d'Amelio
- **id:** `9afab9bf-2ae5-46c8-b3c8-58df66cfdc4d`
- **source:** onboarding
- **slug:** `agriturismo-la-ca-d-amelio-andrate`
- **città:** Andrate
- **indirizzo:** Via Sibia n. 46/A, 10010 Calea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ca-d-amelio-andrate
- **sito:** http://agriturismolacadamelio.it/
- **Google Maps:** https://maps.google.com/?cid=9110188473358852979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ca-d-amelio-andrate.it.html

### 20. Al Vecje For
- **id:** `809947b0-4f2e-499e-8949-3312cfdff4df`
- **source:** onboarding
- **slug:** `al-vecje-for-andreis`
- **città:** Andreis
- **indirizzo:** Via Centrale, 43, 33080 Andreis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecje-for-andreis
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6094589411927889655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecje-for-andreis.it.html

### 21. Cjasa Celeste Andreis
- **id:** `542cf46a-ffdd-4ba2-84eb-7fe4603bec82`
- **source:** onboarding
- **slug:** `cjasa-celeste-andreis-andreis`
- **città:** Andreis
- **indirizzo:** Via Centrale, 16, 33080 Andreis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cjasa-celeste-andreis-andreis
- **sito:** https://www.appartamenti.andreis.it/
- **Google Maps:** https://maps.google.com/?cid=2418726689846676521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cjasa-celeste-andreis-andreis.it.html

### 22. Foresteria del Parco Naturale Regionale delle Dolomiti Friulane - Andreis
- **id:** `33d3250e-70d0-41b9-8cdf-974d891d896d`
- **source:** onboarding
- **slug:** `foresteria-del-parco-naturale-regionale-delle-do-andreis`
- **città:** Andreis
- **indirizzo:** Via Acquedotto, 1, 33080 Andreis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-del-parco-naturale-regionale-delle-do-andreis
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14016471679696603656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-del-parco-naturale-regionale-delle-do-andreis.it.html

### 23. HOTEL BELLA MORRA
- **id:** `d01fe3d5-c43f-47dc-8a09-07ec51f9245a`
- **source:** onboarding
- **slug:** `hotel-bella-morra-andretta`
- **città:** Andretta
- **indirizzo:** Via Montecalvario, 83040 Morra De Sanctis AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-morra-andretta
- **sito:** https://hotel-bella-morra.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=15631858143291166196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-morra-andretta.it.html

### 24. Albergo dei Pini
- **id:** `c0561aa0-7204-4815-b8b1-30db57cfac81`
- **source:** onboarding
- **slug:** `albergo-dei-pini-andria`
- **città:** Andria
- **indirizzo:** Via Brindisi, 3, 76013 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dei-pini-andria
- **sito:** http://www.albergodeipini.it/
- **Google Maps:** https://maps.google.com/?cid=1114039018411569251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dei-pini-andria.it.html

### 25. ARCHÈO B&B
- **id:** `02f3cefd-b519-4857-a043-463cdd148916`
- **source:** onboarding
- **slug:** `archeo-b-b-andria`
- **città:** Andria
- **indirizzo:** Via Mulini, 7, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/archeo-b-b-andria
- **sito:** https://www.airbnb.it/rooms/814315596767948492?check_in=2023-03-22&check_out=2023-03-30&guests=1&adults=1&s=67&unique_share_id=1e568a9a-7fd5-4a43-a731-76003c6d7b8b&fbclid=PAAabk0anOLnHYB9eUVjZ1fkWDGW6JHySMNwAro0lzhHHEvzjbpvn5q5hknPQ&source_impression_id=p3_1679320173_eyBB+/yyN8xz8PrW
- **Google Maps:** https://maps.google.com/?cid=5185407567815031336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/archeo-b-b-andria.it.html

### 26. Artè Andria
- **id:** `bc2e60ca-25f4-4dc0-9d40-01f730be7bd6`
- **source:** onboarding
- **slug:** `arte-andria-andria`
- **città:** Andria
- **indirizzo:** Via Mura S. Francesco, 16, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arte-andria-andria
- **sito:** http://www.arteandria.it/
- **Google Maps:** https://maps.google.com/?cid=9189372041809618455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arte-andria-andria.it.html

### 27. B&B Novilunio
- **id:** `a7b5f0b4-9147-4ac0-8ab0-466a107f3775`
- **source:** onboarding
- **slug:** `b-b-novilunio-andria`
- **città:** Andria
- **indirizzo:** Via la Corte, Via de Maioribus, 14, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-novilunio-andria
- **sito:** http://www.allogginovilunio.com/
- **Google Maps:** https://maps.google.com/?cid=10812912283047066987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-novilunio-andria.it.html

### 28. B&B Palazzo Ducale
- **id:** `ef8f915a-0ff3-4531-802e-a154e19f1088`
- **source:** onboarding
- **slug:** `b-b-palazzo-ducale-andria`
- **città:** Andria
- **indirizzo:** V. Vaglio, 30, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-ducale-andria
- **sito:** http://www.bbpalazzoducale.com/
- **Google Maps:** https://maps.google.com/?cid=1784584956103200933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-ducale-andria.it.html

### 29. Blumoon
- **id:** `aa37b249-d90d-41d1-9ed5-2d436f52dc78`
- **source:** onboarding
- **slug:** `blumoon-andria`
- **città:** Andria
- **indirizzo:** Via Ugo Foscolo, 24, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blumoon-andria
- **sito:** https://completedstay.com/blumoon-boutique-andria/
- **Google Maps:** https://maps.google.com/?cid=9065736133143012552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blumoon-andria.it.html

### 30. Borgomurgia
- **id:** `fd022aa9-4b9e-48eb-84e6-8e1bff940128`
- **source:** onboarding
- **slug:** `borgomurgia-andria`
- **città:** Andria
- **indirizzo:** Via Corrado IV di Svevia, 9, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgomurgia-andria
- **sito:** http://www.borgomurgia.it/
- **Google Maps:** https://maps.google.com/?cid=9596864229326094180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgomurgia-andria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
