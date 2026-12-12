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

## Batch 352 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Albero Fiorito
- **id:** `c058ec03-d0df-444c-8e8e-91bb0c2f9e52`
- **source:** onboarding
- **slug:** `albergo-ristorante-albero-fiorito-chialamberto`
- **città:** Chialamberto
- **indirizzo:** Via Valnera, 53, 10070 Chialamberto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-albero-fiorito-chialamberto
- **sito:** https://albergo-ristorante-albero-fiorito.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17213049197425116724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-albero-fiorito-chialamberto.it.html

### 2. Hotel Zenari
- **id:** `82562493-53a9-454b-a5e2-804596b689f1`
- **source:** onboarding
- **slug:** `hotel-zenari-chiampo`
- **città:** Chiampo
- **indirizzo:** Via B. Isnardo, 15/17, 36072 Chiampo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zenari-chiampo
- **sito:** http://www.hotelristorantezenari.it/
- **Google Maps:** https://maps.google.com/?cid=17191859575143071449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zenari-chiampo.it.html

### 3. La Pieve Hotel
- **id:** `3177b948-d98d-4f5d-a154-6e51f05e3073`
- **source:** onboarding
- **slug:** `la-pieve-hotel-chiampo`
- **città:** Chiampo
- **indirizzo:** Via Pieve, 69, 36072 Chiampo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pieve-hotel-chiampo
- **sito:** http://www.lapievehotel.it/
- **Google Maps:** https://maps.google.com/?cid=15010974737366364025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pieve-hotel-chiampo.it.html

### 4. Hotel Arno
- **id:** `8c264805-a0a0-4781-a42a-c8884759a452`
- **source:** onboarding
- **slug:** `hotel-arno-armo-4`
- **città:** Chianciano Terme
- **indirizzo:** Viale G. Baccelli, 210, 53042 Chianciano Terme SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arno-armo-4
- **sito:** http://www.hotelarnochianciano.it/
- **Google Maps:** https://maps.google.com/?cid=5658684045185253644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arno-armo-4.it.html

### 5. B&B Scòla Vèja
- **id:** `6908121e-87b5-4d98-a0ef-5b664283c134`
- **source:** onboarding
- **slug:** `b-b-scola-veja-chianocco`
- **città:** Chianocco
- **indirizzo:** Borgata Pavaglione, 174, 10050 Chianocco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-scola-veja-chianocco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9795192216576914950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-scola-veja-chianocco.it.html

### 6. Agriturismo Valle Di Chiaramonte
- **id:** `470bd125-a978-4e1f-912f-f0935720ba0e`
- **source:** onboarding
- **slug:** `agriturismo-valle-di-chiaramonte-buccheri`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Piano Zacchi Pantanelli, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-di-chiaramonte-buccheri
- **sito:** https://www.valledichiaramonte.it/
- **Google Maps:** https://maps.google.com/?cid=12765895959736590345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-di-chiaramonte-buccheri.it.html

### 7. Albergo Villa Nobile
- **id:** `7251b20e-e9a5-4a5b-9192-20cca6acbe23`
- **source:** onboarding
- **slug:** `albergo-villa-nobile-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Corso Umberto I, 168, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-nobile-chiaramonte-gulfi
- **sito:** http://www.albergovillanobile.com/
- **Google Maps:** https://maps.google.com/?cid=3219614643922895569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-nobile-chiaramonte-gulfi.it.html

### 8. Casa filu’
- **id:** `ec44cf22-090b-457a-a1a7-dd2870074516`
- **source:** onboarding
- **slug:** `casa-filu-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** C.da Giglia -Francesco, 2, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-filu-chiaramonte-gulfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15163721071322373592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-filu-chiaramonte-gulfi.it.html

### 9. CATANIA - Historic B&B | Apartments | Home
- **id:** `b89a5ef0-322e-430c-936a-f7b289ee2bfc`
- **source:** onboarding
- **slug:** `catania-historic-b-b-apartments-home-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Piazzetta Cutello, 18, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/catania-historic-b-b-apartments-home-chiaramonte-gulfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12381175538570485919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/catania-historic-b-b-apartments-home-chiaramonte-gulfi.it.html

### 10. Dimora di Dante
- **id:** `0cfc7268-28b5-4970-8d59-aeae4cbb08c5`
- **source:** onboarding
- **slug:** `dimora-di-dante-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Serravalle, sn, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-di-dante-chiaramonte-gulfi
- **sito:** http://www.dimoradidante.com/
- **Google Maps:** https://maps.google.com/?cid=9707451133155273969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-di-dante-chiaramonte-gulfi.it.html

### 11. Hotel Antica Stazione
- **id:** `e9dda335-5792-4aa7-b923-18c20e8e4814`
- **source:** onboarding
- **slug:** `hotel-antica-stazione-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** SP8, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-stazione-chiaramonte-gulfi
- **sito:** https://www.anticastazione.com/
- **Google Maps:** https://maps.google.com/?cid=18011795586412656299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-stazione-chiaramonte-gulfi.it.html

### 12. Hotel Grel
- **id:** `a52fc590-876b-4274-b1bf-5cdea2505b3a`
- **source:** onboarding
- **slug:** `hotel-grel-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Pezze, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grel-chiaramonte-gulfi
- **sito:** http://www.hotelgrel.com/
- **Google Maps:** https://maps.google.com/?cid=8740737019795700533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grel-chiaramonte-gulfi.it.html

### 13. Iblea Hotel
- **id:** `81ffcd5c-8acb-42b0-882f-d81aacf5db7f`
- **source:** onboarding
- **slug:** `iblea-hotel-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Coffa, snc, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iblea-hotel-chiaramonte-gulfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12958916091417295077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iblea-hotel-chiaramonte-gulfi.it.html

### 14. La Bella Vita Agriturismo
- **id:** `ffd0b9c1-6095-45fe-9907-695b19b3f444`
- **source:** onboarding
- **slug:** `la-bella-vita-agriturismo-buccheri`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Pantanelle, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bella-vita-agriturismo-buccheri
- **sito:** http://www.labellavita.online/
- **Google Maps:** https://maps.google.com/?cid=10989455017613712917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bella-vita-agriturismo-buccheri.it.html

### 15. Locanda Gulfi
- **id:** `06a8b889-3336-472a-89bc-7ea832efeb4e`
- **source:** onboarding
- **slug:** `locanda-gulfi-buccheri`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Patrìa, sn, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-gulfi-buccheri
- **sito:** http://www.gulfi.it/
- **Google Maps:** https://maps.google.com/?cid=7996630233550272701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-gulfi-buccheri.it.html

### 16. Ronnavona Casa Vacanze B&B
- **id:** `bcf1a52d-84e4-43e9-8f8f-b764c7bc5a89`
- **source:** onboarding
- **slug:** `ronnavona-casa-vacanze-b-b-mazzarrone`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Donnagona, 122, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ronnavona-casa-vacanze-b-b-mazzarrone
- **sito:** http://www.ronnavona.it/
- **Google Maps:** https://maps.google.com/?cid=9368635361522572956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ronnavona-casa-vacanze-b-b-mazzarrone.it.html

### 17. Ta' Marie B&B
- **id:** `534e36e2-d8e0-4166-90a7-2040098eaa2b`
- **source:** onboarding
- **slug:** `ta-marie-b-b-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Ta' Marie, Contrada Piante, 27, 97012 Roccazzo RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ta-marie-b-b-chiaramonte-gulfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8299760348704045831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ta-marie-b-b-chiaramonte-gulfi.it.html

### 18. Terraeventi
- **id:** `9a85abdd-14dd-40a6-8ae4-485ba0d6c61e`
- **source:** onboarding
- **slug:** `terraeventi-francofonte`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Contrada Patrìa, 6, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terraeventi-francofonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2685491089018775996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terraeventi-francofonte.it.html

### 19. TERRE IBLEE RESORT
- **id:** `64b21f28-7879-4f4a-93c1-24f8723346d4`
- **source:** onboarding
- **slug:** `terre-iblee-resort-chiaramonte-gulfi`
- **città:** Chiaramonte Gulfi
- **indirizzo:** C/da sperlinga, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terre-iblee-resort-chiaramonte-gulfi
- **sito:** http://www.terreibleeresort.it/
- **Google Maps:** https://maps.google.com/?cid=10794500361123041676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terre-iblee-resort-chiaramonte-gulfi.it.html

### 20. Vento del Sud
- **id:** `c48cd452-aff3-4981-9b06-6cb0d129e150`
- **source:** onboarding
- **slug:** `vento-del-sud-buccheri`
- **città:** Chiaramonte Gulfi
- **indirizzo:** S.S 514, km 8, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vento-del-sud-buccheri
- **sito:** https://vento-del-sud.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14628161056329731909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vento-del-sud-buccheri.it.html

### 21. Villa Cutrera
- **id:** `af443c31-fb8b-4265-bb26-0c48c850051e`
- **source:** onboarding
- **slug:** `villa-cutrera-francofonte`
- **città:** Chiaramonte Gulfi
- **indirizzo:** Piano dell’Acqua, 4, 97012 Chiaramonte Gulfi RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cutrera-francofonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3926284257871426640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cutrera-francofonte.it.html

### 22. Agriturismo Pentuma
- **id:** `5287c628-a632-403a-af23-bc80094ac9d9`
- **source:** onboarding
- **slug:** `agriturismo-pentuma-chiaramonti`
- **città:** Chiaramonti
- **indirizzo:** Località Sassu Altu, 07030 Chiaramonti SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pentuma-chiaramonti
- **sito:** https://www.agriturismopentuma.it/
- **Google Maps:** https://maps.google.com/?cid=16531666897584379280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pentuma-chiaramonti.it.html

### 23. Affittacamere La Locomotiva
- **id:** `971dbcf4-7001-4fdb-bc30-2c2dc18870c9`
- **source:** onboarding
- **slug:** `affittacamere-la-locomotiva-chiaravalle`
- **città:** Chiaravalle
- **indirizzo:** Via Don Minzoni, 31, 60033 Chiaravalle AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-locomotiva-chiaravalle
- **sito:** http://www.affittacamerelalocomotiva.it/
- **Google Maps:** https://maps.google.com/?cid=3555958063521578073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-locomotiva-chiaravalle.it.html

### 24. Albergo Luminari
- **id:** `e671fd22-09a0-4a2b-9ea6-33dcff5f02d2`
- **source:** onboarding
- **slug:** `albergo-luminari-chiaravalle`
- **città:** Chiaravalle
- **indirizzo:** Corso Giacomo Matteotti, 10, 60033 Chiaravalle AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-luminari-chiaravalle
- **sito:** https://www.albergoluminari.it/
- **Google Maps:** https://maps.google.com/?cid=18086580847312269610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-luminari-chiaravalle.it.html

### 25. Country house Casale Del Gufo
- **id:** `d43a92c7-08ea-4929-b9de-e0a11f0068d5`
- **source:** onboarding
- **slug:** `country-house-casale-del-gufo-chiaravalle`
- **città:** Chiaravalle
- **indirizzo:** Via Alberici, 6, 60033 Chiaravalle AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-casale-del-gufo-chiaravalle
- **sito:** https://www.casaledelgufo.it/
- **Google Maps:** https://maps.google.com/?cid=4925226233873235513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-casale-del-gufo-chiaravalle.it.html

### 26. Agriturismo Due Torri
- **id:** `458d55be-e2e8-4955-ab43-a2fc3b9fa9af`
- **source:** onboarding
- **slug:** `agriturismo-due-torri-chiaravalle-centrale`
- **città:** Chiaravalle Centrale
- **indirizzo:** Localita' Feudo, 88064 Chiaravalle Centrale CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-due-torri-chiaravalle-centrale
- **sito:** http://www.agricoladuetorri.it/
- **Google Maps:** https://maps.google.com/?cid=15318857697979163010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-due-torri-chiaravalle-centrale.it.html

### 27. Imperial Hotel
- **id:** `c82e2e37-34db-410f-bc57-df0e424f3f0a`
- **source:** onboarding
- **slug:** `imperial-hotel-chiaravalle-centrale`
- **città:** Chiaravalle Centrale
- **indirizzo:** Via Nazionale, 52, 88064 Chiaravalle Centrale CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/imperial-hotel-chiaravalle-centrale
- **sito:** https://imperial-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=9069546264181984611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/imperial-hotel-chiaravalle-centrale.it.html

### 28. I Pioppi Bed & Breakfast
- **id:** `02f3fc02-96b5-4842-bd57-93bd79cadea8`
- **source:** onboarding
- **slug:** `i-pioppi-bed-breakfast-antegnate`
- **città:** Chiari
- **indirizzo:** Via Milano, 37, 25032 Chiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-pioppi-bed-breakfast-antegnate
- **sito:** https://thehotelinspection.com/i-pioppi-bed-amp-breakfast-italy
- **Google Maps:** https://maps.google.com/?cid=12912101001876252701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-pioppi-bed-breakfast-antegnate.it.html

### 29. La Fenice
- **id:** `f8103fb1-341b-4bc1-b2c5-8ddddb5a0dad`
- **source:** onboarding
- **slug:** `la-fenice-calcio`
- **città:** Chiari
- **indirizzo:** Via G. Matteotti, 28, 25032 Chiari BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fenice-calcio
- **sito:** https://lafenicechiari.top/
- **Google Maps:** https://maps.google.com/?cid=6896969649703475841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fenice-calcio.it.html

### 30. Azienda Agrituristica CaRa Terra Lucana
- **id:** `351ac09c-32c7-4760-9b13-6ba03bd16145`
- **source:** onboarding
- **slug:** `azienda-agrituristica-cara-terra-lucana-chiaromonte`
- **città:** Chiaromonte
- **indirizzo:** Contrada Mancuoso,, 85032 Chiaromonte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-cara-terra-lucana-chiaromonte
- **sito:** http://www.caraterralucana.it/
- **Google Maps:** https://maps.google.com/?cid=16601504415844609783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-cara-terra-lucana-chiaromonte.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
