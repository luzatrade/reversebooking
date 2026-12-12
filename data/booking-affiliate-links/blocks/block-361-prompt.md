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

## Batch 361 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Giallo Siena
- **id:** `59c7efa2-1d71-4df6-ba62-73295564aa0c`
- **source:** onboarding
- **slug:** `b-b-giallo-siena-colli-a-volturno`
- **città:** Colli a Volturno
- **indirizzo:** Via Casali, 86073 Colli a Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giallo-siena-colli-a-volturno
- **sito:** https://localsmalltour.com/b-b-giallo-siena-rocchetta-a-volturno/
- **Google Maps:** https://maps.google.com/?cid=3572559031031847744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giallo-siena-colli-a-volturno.it.html

### 2. Agriturismo Alla Solagna
- **id:** `f36fb39e-e76b-4e3d-b904-acbb4fb9456b`
- **source:** onboarding
- **slug:** `agriturismo-alla-solagna-colli-del-tronto`
- **città:** Colli del Tronto
- **indirizzo:** Contrada la Rocca, 29, 63079 Colli del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alla-solagna-colli-del-tronto
- **sito:** http://www.allasolagna.it/
- **Google Maps:** https://maps.google.com/?cid=8835499305069731429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alla-solagna-colli-del-tronto.it.html

### 3. Hotel Casale
- **id:** `06482a67-340d-40b5-968e-6df12e699422`
- **source:** onboarding
- **slug:** `hotel-casale-colli-del-tronto`
- **città:** Colli del Tronto
- **indirizzo:** via Casale Superiore, 146, 63079 Colli del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casale-colli-del-tronto
- **sito:** https://www.hotelcasale.it/
- **Google Maps:** https://maps.google.com/?cid=14373816304369083380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casale-colli-del-tronto.it.html

### 4. Tartufo Hotel
- **id:** `d226fa45-3ec0-4e38-87c8-fb4bce552beb`
- **source:** onboarding
- **slug:** `tartufo-hotel-calabritto`
- **città:** Colliano
- **indirizzo:** Piazza Iannarella, 84020 Colliano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tartufo-hotel-calabritto
- **sito:** http://www.tartufohotel.it/
- **Google Maps:** https://maps.google.com/?cid=10751950023840893973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tartufo-hotel-calabritto.it.html

### 5. Albergo Al Ponte
- **id:** `0b5c2537-0049-43d8-a0df-acd70c7f1a96`
- **source:** onboarding
- **slug:** `albergo-al-ponte-collio`
- **città:** Collio
- **indirizzo:** Via Maniva, 37, 25060 Collio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-ponte-collio
- **sito:** https://albergo-al-ponte-di-bruni-ermes.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=18070832961683387051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-ponte-collio.it.html

### 6. Albergo Ristorante Belvedere
- **id:** `9be00c62-b126-4531-ae9c-126cb4141fd0`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-collio`
- **città:** Collio
- **indirizzo:** Via Maniva, 75, 25060 Collio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-collio
- **sito:** https://albergobelvederecollio.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=6752013722669470590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-collio.it.html

### 7. Hotel Bonardi
- **id:** `50ec5a38-30a4-4cfb-ba41-6a492d6474c2`
- **source:** onboarding
- **slug:** `hotel-bonardi-collio`
- **città:** Collio
- **indirizzo:** Via Maniva, 256, 25060 Collio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonardi-collio
- **sito:** https://www.hotelbonardi.it/
- **Google Maps:** https://maps.google.com/?cid=18289331789774845375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonardi-collio.it.html

### 8. Casa Tre Querce Italy
- **id:** `a815b94d-6328-4783-913e-aad3946259f7`
- **source:** onboarding
- **slug:** `casa-tre-querce-italy-colmurano`
- **città:** Colmurano
- **indirizzo:** Contrada Cete, 37, 62020 Colmurano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-tre-querce-italy-colmurano
- **sito:** http://www.casatrequerceitaly.com/
- **Google Maps:** https://maps.google.com/?cid=12882444416196217391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-tre-querce-italy-colmurano.it.html

### 9. Girastrittue, Rooms for Rent
- **id:** `dca20c0a-4447-4d92-b70e-98fbbc2002e9`
- **source:** onboarding
- **slug:** `girastrittue-rooms-for-rent-colobraro`
- **città:** Colobraro
- **indirizzo:** Via Conte di Salemi, 2, 75021 Colobraro MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/girastrittue-rooms-for-rent-colobraro
- **sito:** https://girastrittue.colobraro.com/
- **Google Maps:** https://maps.google.com/?cid=13617801342810212413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/girastrittue-rooms-for-rent-colobraro.it.html

### 10. La Casa dei Panorami
- **id:** `88dde99b-7fe3-4224-aa43-8daaa63de910`
- **source:** onboarding
- **slug:** `la-casa-dei-panorami-colobraro`
- **città:** Colobraro
- **indirizzo:** Viale Vittorio Veneto, 19, 75021 Colobraro MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-panorami-colobraro
- **sito:** http://lacasadeipanorami.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=17199484677344744649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-panorami-colobraro.it.html

### 11. Bed & Breakfast la Casa delle Zie
- **id:** `c7e9f99d-87b3-4caf-b890-e87ba46ad04f`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-delle-zie-cologna-veneta`
- **città:** Cologna Veneta
- **indirizzo:** Via N. Vecchietti, 16, 37044 Cologna Veneta VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-delle-zie-cologna-veneta
- **sito:** http://www.lacasadellezie.it/
- **Google Maps:** https://maps.google.com/?cid=18326363700578104423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-delle-zie-cologna-veneta.it.html

### 12. Corte delle Giuggiole
- **id:** `85c23b5c-5e37-4772-a2f3-3a26a8c37340`
- **source:** onboarding
- **slug:** `corte-delle-giuggiole-asigliano-veneto`
- **città:** Cologna Veneta
- **indirizzo:** Via Casino, 2/a, 37044 Cologna Veneta VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-delle-giuggiole-asigliano-veneto
- **sito:** https://www.cortedellegiuggiole.com/
- **Google Maps:** https://maps.google.com/?cid=14628856274516673986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-delle-giuggiole-asigliano-veneto.it.html

### 13. B&B HOTEL Milano Cologno Studios
- **id:** `89f210c5-b0ef-4e95-afd1-e01fe0ff3216`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-cologno-studios-cologno-monzese`
- **città:** Cologno Monzese
- **indirizzo:** Corso Europa, 56, 20093 Cologno Monzese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-cologno-studios-cologno-monzese
- **sito:** https://www.hotel-bb.com/it/hotel/milano-cologno-studios
- **Google Maps:** https://maps.google.com/?cid=5100053999856323055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-cologno-studios-cologno-monzese.it.html

### 14. Hotel Sporting
- **id:** `2548bab2-c636-42b2-8fbb-9e53f1145547`
- **source:** onboarding
- **slug:** `hotel-sporting-cologno-monzese`
- **città:** Cologno Monzese
- **indirizzo:** Via Felice Cavallotti, 141, 20093 Cologno Monzese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-cologno-monzese
- **sito:** https://www.hotelsportingcologno.it/
- **Google Maps:** https://maps.google.com/?cid=1508518987599412807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-cologno-monzese.it.html

### 15. Antica Grancia Benedettina
- **id:** `55291efc-7ae2-4d67-ac98-e040bea39c39`
- **source:** onboarding
- **slug:** `antica-grancia-benedettina-brescello`
- **città:** Colorno
- **indirizzo:** Corte di Sanguigna Sanguigna, 136, 43052 Colorno PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-grancia-benedettina-brescello
- **sito:** https://www.anticagrancia.it/
- **Google Maps:** https://maps.google.com/?cid=18230441204267920531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-grancia-benedettina-brescello.it.html

### 16. Hotel Ristorante Bel Sit
- **id:** `b469540a-eac4-41a6-a2c9-988327387c95`
- **source:** onboarding
- **slug:** `hotel-ristorante-bel-sit-comano-terme`
- **città:** Comano Terme
- **indirizzo:** Via G. Marconi, 34, 38077 Comano Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bel-sit-comano-terme
- **sito:** http://www.hotelbelsit.eu/
- **Google Maps:** https://maps.google.com/?cid=15601063066878924874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bel-sit-comano-terme.it.html

### 17. Piccolo Hotel Orlandi
- **id:** `8b599971-acd9-47db-a548-08a59939cefd`
- **source:** onboarding
- **slug:** `piccolo-hotel-orlandi-comano-terme`
- **città:** Comano Terme
- **indirizzo:** Via Cesare Battisti, 198, 38077 Comano Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-orlandi-comano-terme
- **sito:** http://www.piccolohotelorlandi.it/
- **Google Maps:** https://maps.google.com/?cid=5081063730007300434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-orlandi-comano-terme.it.html

### 18. Cedavécia Bed & Breakfast
- **id:** `08b95dd1-a553-4446-8d03-73a0521719d3`
- **source:** onboarding
- **slug:** `cedavecia-bed-breakfast-comelico-superiore`
- **città:** Comelico Superiore
- **indirizzo:** Via Sala, 2, 32040 Comelico Superiore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cedavecia-bed-breakfast-comelico-superiore
- **sito:** https://www.cedavecia.it/
- **Google Maps:** https://maps.google.com/?cid=2267069565238149746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cedavecia-bed-breakfast-comelico-superiore.it.html

### 19. B&B il Sasso Bianco IT012055C16CJVBT5T
- **id:** `4501e0d1-42f5-4e01-8cc5-d03734ff03d5`
- **source:** onboarding
- **slug:** `b-b-il-sasso-bianco-it012055c16cjvbt5t-comerio`
- **città:** Comerio
- **indirizzo:** Via Streccione, 3, 21025 Comerio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sasso-bianco-it012055c16cjvbt5t-comerio
- **sito:** http://www.ilsassobianco.it/
- **Google Maps:** https://maps.google.com/?cid=5555306188198533022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sasso-bianco-it012055c16cjvbt5t-comerio.it.html

### 20. B&B TraMonti e Laghi
- **id:** `c9d96287-8f0e-4310-830b-ccb3737605bb`
- **source:** onboarding
- **slug:** `b-b-tramonti-e-laghi-comerio`
- **città:** Comerio
- **indirizzo:** Via Stazione, 3, 21025 Comerio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tramonti-e-laghi-comerio
- **sito:** https://www.facebook.com/profile.php?id=61577362673928
- **Google Maps:** https://maps.google.com/?cid=6145325105374969329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tramonti-e-laghi-comerio.it.html

### 21. Abraxia B&B
- **id:** `9e0d47c7-f97e-471b-8024-972443d6a0dd`
- **source:** onboarding
- **slug:** `abraxia-b-b-comiso`
- **città:** Comiso
- **indirizzo:** Piazza S. Biagio, 15, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abraxia-b-b-comiso
- **sito:** https://www.abraxia.it/
- **Google Maps:** https://maps.google.com/?cid=7068932220305164866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abraxia-b-b-comiso.it.html

### 22. Abraxia Guest House
- **id:** `9cd41f55-495d-442b-ae2f-9582425e6db3`
- **source:** onboarding
- **slug:** `abraxia-guest-house-comiso`
- **città:** Comiso
- **indirizzo:** Viale Europa, 3, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abraxia-guest-house-comiso
- **sito:** https://www.abraxia.it/
- **Google Maps:** https://maps.google.com/?cid=7843821876838170133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abraxia-guest-house-comiso.it.html

### 23. Agriturismo Tenuta Margitello
- **id:** `86cad9ea-bab2-4c71-8f7d-4e85e23e5364`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-margitello-mazzarrone`
- **città:** Comiso
- **indirizzo:** Ss 115 ((Km 310, 7, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-margitello-mazzarrone
- **sito:** http://www.tenutamargitello.com/
- **Google Maps:** https://maps.google.com/?cid=17098692670527924512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-margitello-mazzarrone.it.html

### 24. Antares
- **id:** `f8c6720b-9a39-49cb-90b7-e26f095ef314`
- **source:** onboarding
- **slug:** `antares-comiso`
- **città:** Comiso
- **indirizzo:** Via Imbriani, 10, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antares-comiso
- **sito:** https://www.bella-sicilia.it/antares/
- **Google Maps:** https://maps.google.com/?cid=1077821263683549740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antares-comiso.it.html

### 25. Cordial Hotel
- **id:** `8f5453ec-c30a-4586-baea-4dbd0eb8d731`
- **source:** onboarding
- **slug:** `cordial-hotel-comiso`
- **città:** Comiso
- **indirizzo:** S.S. 115 Comiso Km. 1, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cordial-hotel-comiso
- **sito:** http://www.cordialhotel.com/
- **Google Maps:** https://maps.google.com/?cid=2237655370069944059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cordial-hotel-comiso.it.html

### 26. El Homs Palace Hotel
- **id:** `246b6bbd-36ee-4062-a9de-acbbed9a4b77`
- **source:** onboarding
- **slug:** `el-homs-palace-hotel-comiso`
- **città:** Comiso
- **indirizzo:** Via Generale Girlando, 49, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/el-homs-palace-hotel-comiso
- **sito:** http://www.elhomspalace.it/
- **Google Maps:** https://maps.google.com/?cid=16458640243857780822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/el-homs-palace-hotel-comiso.it.html

### 27. Il Vespro
- **id:** `1839cffe-6f2b-4cb3-81be-1427943faf3f`
- **source:** onboarding
- **slug:** `il-vespro-comiso`
- **città:** Comiso
- **indirizzo:** Via Puglie, Viale della Resistenza, 43, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vespro-comiso
- **sito:** https://il-vespro.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=13702372903071396946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vespro-comiso.it.html

### 28. la TerrazzaSPA B&B
- **id:** `a473b55b-0681-4c28-984a-470adb6cb903`
- **source:** onboarding
- **slug:** `la-terrazzaspa-b-b-comiso`
- **città:** Comiso
- **indirizzo:** Via Generale Amato, 102 II° e III° Piano, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazzaspa-b-b-comiso
- **sito:** http://www.laterrazzaspa.com/
- **Google Maps:** https://maps.google.com/?cid=4981592238791508591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazzaspa-b-b-comiso.it.html

### 29. Palazzo Melfi Suite Hotel
- **id:** `7d2f2d46-dd9e-4f92-ab40-02ede5613821`
- **source:** onboarding
- **slug:** `palazzo-melfi-suite-hotel-comiso`
- **città:** Comiso
- **indirizzo:** 4, Piazza Fonte Diana, 97013 Comiso RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-melfi-suite-hotel-comiso
- **sito:** https://www.palazzomelfi.com/
- **Google Maps:** https://maps.google.com/?cid=15151249081363937256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-melfi-suite-hotel-comiso.it.html

### 30. Relais Parco Cavalonga Hotel
- **id:** `0073e203-5ad2-4668-af0b-206f9e6e8a85`
- **source:** onboarding
- **slug:** `relais-parco-cavalonga-hotel-comiso`
- **città:** Comiso
- **indirizzo:** SP80, km 3.200, 97100 Donnafugata RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-parco-cavalonga-hotel-comiso
- **sito:** http://www.parcocavalonga.it/
- **Google Maps:** https://maps.google.com/?cid=11630799665327121474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-parco-cavalonga-hotel-comiso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
