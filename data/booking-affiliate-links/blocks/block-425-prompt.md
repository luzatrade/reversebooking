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

## Batch 425 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Monti
- **id:** `516cc968-7a94-44eb-9d37-12dbde4649f0`
- **source:** onboarding
- **slug:** `hotel-monti-lamporecchio`
- **città:** Lamporecchio
- **indirizzo:** Via della Chiesa, 2, 51035 Lamporecchio PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monti-lamporecchio
- **sito:** http://www.montihotel.com/
- **Google Maps:** https://maps.google.com/?cid=1483410312400556773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monti-lamporecchio.it.html

### 2. B&B La Casa di Giò
- **id:** `7013239f-3f01-427d-80b4-c5a9400cdbc6`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-gio-lanciano`
- **città:** Lanciano
- **indirizzo:** Via della Pace, 9, 66034 Lanciano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-gio-lanciano
- **sito:** https://sites.google.com/view/lacasadigiolanciano
- **Google Maps:** https://maps.google.com/?cid=18141882254505797606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-gio-lanciano.it.html

### 3. B&B La Finestra Sui Tetti
- **id:** `72316cf3-ac9d-4483-b74e-703d4a261ff5`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sui-tetti-lanciano`
- **città:** Lanciano
- **indirizzo:** Vico 7 S.M.Maggiore, 9, 66034 Lanciano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sui-tetti-lanciano
- **sito:** http://www.lafinestrasuitetti.it/
- **Google Maps:** https://maps.google.com/?cid=2419588562365956555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sui-tetti-lanciano.it.html

### 4. Gaeta Rooms
- **id:** `5c4eaa90-25b1-42a7-a90b-6139a3e39d09`
- **source:** onboarding
- **slug:** `gaeta-rooms-lanciano`
- **città:** Lanciano
- **indirizzo:** Frazione Camicie, 14, 66034 Lanciano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gaeta-rooms-lanciano
- **sito:** https://www.booking.com/hotel/it/gaeta-rooms.it.html
- **Google Maps:** https://maps.google.com/?cid=11868368891237311548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gaeta-rooms-lanciano.it.html

### 5. Lotus House Boutique B&b
- **id:** `1e19830f-f281-42a6-b13d-0bbfb908ad98`
- **source:** onboarding
- **slug:** `lotus-house-boutique-b-b-lanciano`
- **città:** Lanciano
- **indirizzo:** Contrada Villa Stanazzo, 202, 66034 Lanciano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lotus-house-boutique-b-b-lanciano
- **sito:** http://www.lotushouse.it/
- **Google Maps:** https://maps.google.com/?cid=15765174289857822381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lotus-house-boutique-b-b-lanciano.it.html

### 6. B&B Langhirano - La Ca' Vecia
- **id:** `61a26f58-432e-438a-9d61-8a07df7f492f`
- **source:** onboarding
- **slug:** `b-b-langhirano-la-ca-vecia-langhirano`
- **città:** Langhirano
- **indirizzo:** Str. per Riano, 11, 43013 Langhirano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-langhirano-la-ca-vecia-langhirano
- **sito:** https://www.lacavecia.com/
- **Google Maps:** https://maps.google.com/?cid=8369023368690178951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-langhirano-la-ca-vecia-langhirano.it.html

### 7. Casa dei cuori - B&B - Azienda agricola - Natura e Relax
- **id:** `aa8de9e6-903f-4022-a607-6bc7fdfeabff`
- **source:** onboarding
- **slug:** `casa-dei-cuori-b-b-azienda-agricola-natura-e-rel-langhirano`
- **città:** Langhirano
- **indirizzo:** Strada di Tordenaso, 39, 43013 Langhirano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-cuori-b-b-azienda-agricola-natura-e-rel-langhirano
- **sito:** https://casadeicuori.it/bed-and-breakfast-langhirano-torrechiara-parma.html
- **Google Maps:** https://maps.google.com/?cid=4724257382627140423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-cuori-b-b-azienda-agricola-natura-e-rel-langhirano.it.html

### 8. Società Agricola Isola di Carlalberto Marchetti e C. S.A.S.
- **id:** `412232b3-e572-4a65-b6a9-7b1b12fe4a01`
- **source:** onboarding
- **slug:** `societa-agricola-isola-di-carlalberto-marchetti-langosco`
- **città:** Langosco
- **indirizzo:** SC Caresana, 6, 27030 Langosco PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-isola-di-carlalberto-marchetti-langosco
- **sito:** https://isola-di-carlalberto.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10374659668685393494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-isola-di-carlalberto-marchetti-langosco.it.html

### 9. Albergo Villa Selene
- **id:** `795a1a05-1767-48e4-81ef-ae5d95f22425`
- **source:** onboarding
- **slug:** `albergo-villa-selene-lanusei`
- **città:** Lanusei
- **indirizzo:** Coroddis, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-selene-lanusei
- **sito:** http://www.hotelvillaselene.net/
- **Google Maps:** https://maps.google.com/?cid=12841185170726746934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-selene-lanusei.it.html

### 10. Hotel Belvedere
- **id:** `529e051f-4f67-412b-ada8-4f0c03a4d566`
- **source:** onboarding
- **slug:** `hotel-belvedere-lanusei`
- **città:** Lanusei
- **indirizzo:** Via Umberto, 22, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-lanusei
- **sito:** http://www.belvederelanusei.it/
- **Google Maps:** https://maps.google.com/?cid=13760002120325640507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-lanusei.it.html

### 11. HOTEL MARIE CLAIRE
- **id:** `8ea50552-8be0-45a6-afff-248093f8da0e`
- **source:** onboarding
- **slug:** `hotel-marie-claire-lanusei`
- **città:** Lanusei
- **indirizzo:** Via dei Ciclamini, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marie-claire-lanusei
- **sito:** https://hotelmarieclaire.com/
- **Google Maps:** https://maps.google.com/?cid=15526270401739216544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marie-claire-lanusei.it.html

### 12. Hotel Ristorante Pizzeria Bosco Selene
- **id:** `477fa357-ad32-436f-b44d-5fbca8d6a883`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-bosco-selene-lanusei`
- **città:** Lanusei
- **indirizzo:** Str. panoramica di Selene, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-bosco-selene-lanusei
- **sito:** http://hotelboscoselene.com/
- **Google Maps:** https://maps.google.com/?cid=14352007758045874790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-bosco-selene-lanusei.it.html

### 13. Locanda Sighimi
- **id:** `caf64ef2-0399-49b2-9d19-1143e07707fa`
- **source:** onboarding
- **slug:** `locanda-sighimi-lanusei`
- **città:** Lanusei
- **indirizzo:** Via Indipendenza, n°41, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sighimi-lanusei
- **sito:** https://www.locandasighimi.it/
- **Google Maps:** https://maps.google.com/?cid=7456299573233399006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sighimi-lanusei.it.html

### 14. Monti e Mare BB
- **id:** `36ec5365-0acd-4b72-8fa7-ef4b9a0a16c8`
- **source:** onboarding
- **slug:** `monti-e-mare-bb-lanusei`
- **città:** Lanusei
- **indirizzo:** Via Antonio Gramsci, 6, 08045 Lanusei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monti-e-mare-bb-lanusei
- **sito:** https://naplesit.top/montiejzX1
- **Google Maps:** https://maps.google.com/?cid=14237537385664877254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monti-e-mare-bb-lanusei.it.html

### 15. HOTEL BIANCOSPINO S.R.L.
- **id:** `2f78e240-4955-4fc3-a0b0-6acd80f980ae`
- **source:** onboarding
- **slug:** `hotel-biancospino-s-r-l-lanzada`
- **città:** Lanzada
- **indirizzo:** Via Spini, 314, 23020 Lanzada SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-biancospino-s-r-l-lanzada
- **sito:** http://www.hotelbiancospino.it/
- **Google Maps:** https://maps.google.com/?cid=16348016967454172124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-biancospino-s-r-l-lanzada.it.html

### 16. Hotel Mirage
- **id:** `9a82fe3a-04cc-4b63-b802-eac5ec68e06d`
- **source:** onboarding
- **slug:** `hotel-mirage-lanzada`
- **città:** Lanzada
- **indirizzo:** Via Ronchetti, 331, 23020 Lanzada SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirage-lanzada
- **sito:** http://www.hmirage.it/
- **Google Maps:** https://maps.google.com/?cid=6824042507496834764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirage-lanzada.it.html

### 17. Hotel Moizi
- **id:** `978d72dc-1fdd-46ba-ae9e-491f18de7d0d`
- **source:** onboarding
- **slug:** `hotel-moizi-lanzada`
- **città:** Lanzada
- **indirizzo:** Via Moizi, 214, 23020 Lanzada SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moizi-lanzada
- **sito:** http://www.moizi.it/
- **Google Maps:** https://maps.google.com/?cid=15676904280371961245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moizi-lanzada.it.html

### 18. Albergo Sangri-la'
- **id:** `d9e64e33-6eb9-46c5-8022-16237fb1302e`
- **source:** onboarding
- **slug:** `albergo-sangri-la-lanzo-torinese`
- **città:** Lanzo Torinese
- **indirizzo:** Via delle Valli, 10, 10074 Lanzo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sangri-la-lanzo-torinese
- **sito:** http://www.hotelsangrila.it/
- **Google Maps:** https://maps.google.com/?cid=16699435904137865339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sangri-la-lanzo-torinese.it.html

### 19. Hotel Ristorante Piemonte
- **id:** `4efeb34f-b566-44df-b568-b4dd6af245b9`
- **source:** onboarding
- **slug:** `hotel-ristorante-piemonte-lanzo-torinese`
- **città:** Lanzo Torinese
- **indirizzo:** Via Umberto I, 23, 10074 Lanzo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-piemonte-lanzo-torinese
- **sito:** http://www.hotelristorantepiemonte.it/
- **Google Maps:** https://maps.google.com/?cid=12805464741027263719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-piemonte-lanzo-torinese.it.html

### 20. Acquarello
- **id:** `0a55ac31-8b26-4d00-8a96-e499aff74ad8`
- **source:** onboarding
- **slug:** `acquarello-lapedona`
- **città:** Lapedona
- **indirizzo:** Contrada Acquarello, 10/11, 63868 Lapedona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquarello-lapedona
- **sito:** http://www.acquarellorestaurant.it/
- **Google Maps:** https://maps.google.com/?cid=2158551616563346050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquarello-lapedona.it.html

### 21. Bed & Breakfast Duchessa
- **id:** `56a2e744-6e5c-4079-a3ba-e84f54ee6fbf`
- **source:** onboarding
- **slug:** `bed-breakfast-duchessa-lapedona`
- **città:** Lapedona
- **indirizzo:** Via Madonna Manù, 63868 Lapedona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-duchessa-lapedona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14277270938791097558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-duchessa-lapedona.it.html

### 22. Bed and Breakfast CASAJO
- **id:** `bf3857ac-3814-47c2-99bb-ce5483de0c6b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casajo-lapedona`
- **città:** Lapedona
- **indirizzo:** Via Madonna Manù nr. 40, 63026 Lapedona AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casajo-lapedona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5645076997955454879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casajo-lapedona.it.html

### 23. Casa degli Archi
- **id:** `f8876c31-dc43-48c1-b8a9-5a71746a5036`
- **source:** onboarding
- **slug:** `casa-degli-archi-lapedona`
- **città:** Lapedona
- **indirizzo:** Via Madonna Manù, 41, 63868 Lapedona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-degli-archi-lapedona
- **sito:** http://www.agriturismocasadegliarchi.com/
- **Google Maps:** https://maps.google.com/?cid=14195009863465075499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-degli-archi-lapedona.it.html

### 24. Il nido di Alice
- **id:** `c62a92d4-e071-4fd8-86da-a9a65d58d73c`
- **source:** onboarding
- **slug:** `il-nido-di-alice-lapedona`
- **città:** Lapedona
- **indirizzo:** Via Monti di Monterubbiano, 4, 63868 Lapedona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-di-alice-lapedona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17567264887221413992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-di-alice-lapedona.it.html

### 25. Agriturismo Sorgente di Luna
- **id:** `3d2fd525-89a4-4d09-8f4f-d3e97be81ab1`
- **source:** onboarding
- **slug:** `agriturismo-sorgente-di-luna-larino`
- **città:** Larino
- **indirizzo:** Contrada Guardiola, 2, 86035 Larino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sorgente-di-luna-larino
- **sito:** http://www.sorgentediluna.it/
- **Google Maps:** https://maps.google.com/?cid=14213773746288567063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sorgente-di-luna-larino.it.html

### 26. PARK HOTEL CAMPITELLI
- **id:** `4bb62888-b4cf-45fc-a243-9ed77df337b7`
- **source:** onboarding
- **slug:** `park-hotel-campitelli-larino`
- **città:** Larino
- **indirizzo:** Via S. Benedetto, 1, 86035 Larino CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-campitelli-larino
- **sito:** https://www.parkhotelcampitelli.it/
- **Google Maps:** https://maps.google.com/?cid=14996362431067248146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-campitelli-larino.it.html

### 27. Agriturismo Le Campanelle
- **id:** `5f82dd29-2198-4692-8635-161cef1f2b33`
- **source:** onboarding
- **slug:** `agriturismo-le-campanelle-lascari`
- **città:** Lascari
- **indirizzo:** Contrada, Via Olivazza, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-campanelle-lascari
- **sito:** https://www.aziendacampanelle.com/
- **Google Maps:** https://maps.google.com/?cid=9619089367423080859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-campanelle-lascari.it.html

### 28. Agriturismo Parco Di Nonna Betty Palermo
- **id:** `0fef4bf9-3a79-4d7f-8228-516783b89b88`
- **source:** onboarding
- **slug:** `agriturismo-parco-di-nonna-betty-palermo-lascari`
- **città:** Lascari
- **indirizzo:** Via Landro, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-parco-di-nonna-betty-palermo-lascari
- **sito:** http://www.parcodinonnabetty.it/
- **Google Maps:** https://maps.google.com/?cid=17788630939665734053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-parco-di-nonna-betty-palermo-lascari.it.html

### 29. B&B "Da Nina"
- **id:** `11b62755-53b4-4cc6-b9f4-1e94be3d868f`
- **source:** onboarding
- **slug:** `b-b-da-nina-lascari`
- **città:** Lascari
- **indirizzo:** Via Libertà, 92, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nina-lascari
- **sito:** https://da-nina.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=8872499107189880736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nina-lascari.it.html

### 30. I Mori Holiday Rooms
- **id:** `f71477d1-45f0-4aa4-9c68-fb55fda4a744`
- **source:** onboarding
- **slug:** `i-mori-holiday-rooms-lascari`
- **città:** Lascari
- **indirizzo:** Via Giuseppe Mazzini, 22, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-mori-holiday-rooms-lascari
- **sito:** http://www.imoriholidayrooms.it/
- **Google Maps:** https://maps.google.com/?cid=7568704778234253667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-mori-holiday-rooms-lascari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
