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

## Batch 167 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ostello Bello Assisi Bevagna
- **id:** `c3a042bb-f832-4f84-b6a1-1329784e3cd4`
- **source:** onboarding
- **slug:** `ostello-bello-assisi-bevagna-bevagna`
- **città:** Bevagna
- **indirizzo:** Via di Mezzo, 12, 06031 Torre del Colle PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-bello-assisi-bevagna-bevagna
- **sito:** https://ostellobello.com/en/hostel/assisi-bevagna/?utm_source=google&utm_medium=local&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=11463546994575661854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-bello-assisi-bevagna-bevagna.it.html

### 2. Palazzo Brunamonti Boutique Hotel
- **id:** `66f85598-d6da-411f-80b0-3bd78eeeab9c`
- **source:** onboarding
- **slug:** `palazzo-brunamonti-boutique-hotel-bevagna`
- **città:** Bevagna
- **indirizzo:** Corso Giacomo Matteotti, 79, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-brunamonti-boutique-hotel-bevagna
- **sito:** http://www.brunamonti.com/
- **Google Maps:** https://maps.google.com/?cid=3632803753433954880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-brunamonti-boutique-hotel-bevagna.it.html

### 3. Residenza Porta Guelfa
- **id:** `c7f757a7-b24a-4d52-99ba-cabc13a86a5e`
- **source:** onboarding
- **slug:** `residenza-porta-guelfa-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Ponte delle Tavole, 2, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-porta-guelfa-bevagna
- **sito:** https://www.residenzaportaguelfa.com/it/
- **Google Maps:** https://maps.google.com/?cid=7764790682515982772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-porta-guelfa-bevagna.it.html

### 4. A Casa di Gaia
- **id:** `fac6e686-ea0e-431b-ad9d-ebc53180359b`
- **source:** onboarding
- **slug:** `a-casa-di-gaia-beverino`
- **città:** Beverino
- **indirizzo:** Via Montetenero, 5, 19020 Riccò del Golfo di Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-gaia-beverino
- **sito:** http://www.acasadigaia.com/
- **Google Maps:** https://maps.google.com/?cid=17284283360511040089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-gaia-beverino.it.html

### 5. Affittacamere Casa di Campagna La Scortica, camere di charme, ristorantino tipico
- **id:** `55d1f9ad-6915-405c-957f-0da44c74136c`
- **source:** onboarding
- **slug:** `affittacamere-casa-di-campagna-la-scortica-camer-beverino`
- **città:** Beverino
- **indirizzo:** Via Marco Federici, 25, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casa-di-campagna-la-scortica-camer-beverino
- **sito:** http://www.lascortica.com/
- **Google Maps:** https://maps.google.com/?cid=1837740811379395855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casa-di-campagna-la-scortica-camer-beverino.it.html

### 6. Agriturismo Angiò nel Ceré
- **id:** `60b725e4-7e13-4b5a-9fb3-58f650dffaae`
- **source:** onboarding
- **slug:** `agriturismo-angio-nel-cere-beverino`
- **città:** Beverino
- **indirizzo:** Via Cerè, 13, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-angio-nel-cere-beverino
- **sito:** http://www.angionelcere.eu/
- **Google Maps:** https://maps.google.com/?cid=17168769415615293792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-angio-nel-cere-beverino.it.html

### 7. Agriturismo Casalino
- **id:** `65be149b-2e3f-4223-aa22-d661d36f5eab`
- **source:** onboarding
- **slug:** `agriturismo-casalino-beverino`
- **città:** Beverino
- **indirizzo:** Via Trezzo, 61, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casalino-beverino
- **sito:** https://amandastraveltips.com/agriturismo-casalino-italy
- **Google Maps:** https://maps.google.com/?cid=8339287499295362323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casalino-beverino.it.html

### 8. Agriturismo L'Erba Persa
- **id:** `46871bb5-f462-437c-b304-cdda287b9c15`
- **source:** onboarding
- **slug:** `agriturismo-l-erba-persa-beverino`
- **città:** Beverino
- **indirizzo:** Via Castagnarossa, 8, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-erba-persa-beverino
- **sito:** http://erbapersa.com/
- **Google Maps:** https://maps.google.com/?cid=15155319061533243360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-erba-persa-beverino.it.html

### 9. Agriturismo La Corte di Candido Beverino
- **id:** `929e5379-3769-42d2-a36a-08cd3dc1a712`
- **source:** onboarding
- **slug:** `agriturismo-la-corte-di-candido-beverino-beverino`
- **città:** Beverino
- **indirizzo:** Via Serrapiana, 4, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-corte-di-candido-beverino-beverino
- **sito:** https://agriturismo-la-corte-di-candido-beverino.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=4117350964688774438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-corte-di-candido-beverino-beverino.it.html

### 10. Agriturismo La Giara
- **id:** `771235f3-d95c-4fbb-a618-5658f600b162`
- **source:** onboarding
- **slug:** `agriturismo-la-giara-beverino`
- **città:** Beverino
- **indirizzo:** Via M. Federici, 15, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-giara-beverino
- **sito:** http://www.agriturismolagiara.it/
- **Google Maps:** https://maps.google.com/?cid=7393717311749191732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-giara-beverino.it.html

### 11. Al Castello Da Annamaria
- **id:** `dd2be9de-86f1-429e-96b7-d03f6757560d`
- **source:** onboarding
- **slug:** `al-castello-da-annamaria-beverino`
- **città:** Beverino
- **indirizzo:** Via Roma, 1, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-castello-da-annamaria-beverino
- **sito:** https://amandastraveltips.com/al-castello-da-annamaria-italy
- **Google Maps:** https://maps.google.com/?cid=11730429596488508887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-castello-da-annamaria-beverino.it.html

### 12. B&B Oasi Verde
- **id:** `3f153216-942f-4279-9faf-06327dcac2de`
- **source:** onboarding
- **slug:** `b-b-oasi-verde-beverino`
- **città:** Beverino
- **indirizzo:** Via Trezzo, 147 19020, di Corvara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-verde-beverino
- **sito:** http://www.oasi5terre.it/
- **Google Maps:** https://maps.google.com/?cid=4880629228634420698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-verde-beverino.it.html

### 13. Bed and breakfast "La Casa del Sole"
- **id:** `ec3f2c0a-ba69-4b16-be29-5f965d83eded`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-del-sole-beverino`
- **città:** Beverino
- **indirizzo:** Via Trezzo, 58, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-del-sole-beverino
- **sito:** http://www.lacasadelsolebb.it/
- **Google Maps:** https://maps.google.com/?cid=7302149777477379675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-del-sole-beverino.it.html

### 14. Casa Lilly
- **id:** `c7b101db-5ce6-46b3-a720-0e8d9357e917`
- **source:** onboarding
- **slug:** `casa-lilly-beverino`
- **città:** Beverino
- **indirizzo:** Via Alessandro Corradi, 30, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lilly-beverino
- **sito:** https://ronlovestotravel.com/casa-lilly-olbia-italy
- **Google Maps:** https://maps.google.com/?cid=12286997290376588543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lilly-beverino.it.html

### 15. Hotel Palazzo Costa
- **id:** `cf10ac5d-ec69-4996-a33f-32ec429ad12b`
- **source:** onboarding
- **slug:** `hotel-palazzo-costa-beverino`
- **città:** Beverino
- **indirizzo:** Via Castagnarossa, 15, 19020 Beverino SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-costa-beverino
- **sito:** https://hotelpalazzocosta.it/
- **Google Maps:** https://maps.google.com/?cid=5976577372279779322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-costa-beverino.it.html

### 16. La Cascina di Anna
- **id:** `822da5dc-0c29-43cb-90ca-64b8d16f065e`
- **source:** onboarding
- **slug:** `la-cascina-di-anna-beverino`
- **città:** Beverino
- **indirizzo:** Via della Chiesa, 1, 19020 Castiglione Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-di-anna-beverino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5854627404397984229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-di-anna-beverino.it.html

### 17. Agriturismo Corte dei Mori
- **id:** `a0a4b1ad-13a5-48b5-bc92-39fa815f8442`
- **source:** onboarding
- **slug:** `agriturismo-corte-dei-mori-bevilacqua`
- **città:** Bevilacqua
- **indirizzo:** Via Valpiana, 4, 48013 San Cassiano Brisighella RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-dei-mori-bevilacqua
- **sito:** https://www.cortedeimori.it/
- **Google Maps:** https://maps.google.com/?cid=222835315740463376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-dei-mori-bevilacqua.it.html

### 18. B&B Madonna Villa Baietta
- **id:** `84397c6b-58cc-48aa-bcb2-ff514e5127a0`
- **source:** onboarding
- **slug:** `b-b-madonna-villa-baietta-bevilacqua`
- **città:** Bevilacqua
- **indirizzo:** Via Mantovana, 186, 37137 Madonna di Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-madonna-villa-baietta-bevilacqua
- **sito:** http://villabaietta.com/
- **Google Maps:** https://maps.google.com/?cid=25675054300297854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-madonna-villa-baietta-bevilacqua.it.html

### 19. Castello Bevilacqua
- **id:** `0dfea8fb-1b3d-4ec5-8059-2615f53ec002`
- **source:** onboarding
- **slug:** `castello-bevilacqua-bevilacqua`
- **città:** Bevilacqua
- **indirizzo:** Via Roma, 50, 37040 Bevilacqua VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-bevilacqua-bevilacqua
- **sito:** http://www.castellobevilacqua.com/
- **Google Maps:** https://maps.google.com/?cid=18232257710680907235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-bevilacqua-bevilacqua.it.html

### 20. Agri Art Hotel Croce Vallone
- **id:** `4e5a5fcd-7bb7-4f1e-bdc8-0bbf92b54820`
- **source:** onboarding
- **slug:** `agri-art-hotel-croce-vallone-biancavilla`
- **città:** Biancavilla
- **indirizzo:** Contrada Croce Vallone, 95033 Biancavilla CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agri-art-hotel-croce-vallone-biancavilla
- **sito:** https://www.agriarthotelcrocevallone.com/
- **Google Maps:** https://maps.google.com/?cid=3158585425842611181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agri-art-hotel-croce-vallone-biancavilla.it.html

### 21. Agriturismo Travaglianti Etna's Excellence
- **id:** `f5f644a6-af4b-4d7e-9575-87717d529ef3`
- **source:** onboarding
- **slug:** `agriturismo-travaglianti-etna-s-excellence-biancavilla`
- **città:** Biancavilla
- **indirizzo:** Contrada Cavaliere - Bosco, 95038 Santa Maria di Licodia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-travaglianti-etna-s-excellence-biancavilla
- **sito:** https://travaglianti.com/
- **Google Maps:** https://maps.google.com/?cid=9192192672294581360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-travaglianti-etna-s-excellence-biancavilla.it.html

### 22. Bianca di Navarra House
- **id:** `b337d71a-952b-4cae-bdc9-759a3ed503bd`
- **source:** onboarding
- **slug:** `bianca-di-navarra-house-biancavilla`
- **città:** Biancavilla
- **indirizzo:** Via Brescia, 32, 95033 Biancavilla CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bianca-di-navarra-house-biancavilla
- **sito:** https://www.facebook.com/profile.php?id=61561497718216
- **Google Maps:** https://maps.google.com/?cid=4590953827036143782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bianca-di-navarra-house-biancavilla.it.html

### 23. Bosco Ciancio
- **id:** `5ab40382-b514-430e-8221-6d41815c4e79`
- **source:** onboarding
- **slug:** `bosco-ciancio-biancavilla`
- **città:** Biancavilla
- **indirizzo:** Strada Provinciale, 95033 Biancavilla CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosco-ciancio-biancavilla
- **sito:** http://www.boscociancio.eu/
- **Google Maps:** https://maps.google.com/?cid=8541927560859331361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosco-ciancio-biancavilla.it.html

### 24. Hotel "Casale dei Greci"
- **id:** `8996162f-3f29-45d9-8b3d-82e721cf71fa`
- **source:** onboarding
- **slug:** `hotel-casale-dei-greci-biancavilla`
- **città:** Biancavilla
- **indirizzo:** Viale C. Colombo, 95033 Biancavilla CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casale-dei-greci-biancavilla
- **sito:** http://www.hotelcasaledeigreci.it/
- **Google Maps:** https://maps.google.com/?cid=14521442587130283316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casale-dei-greci-biancavilla.it.html

### 25. La Ginestra dell'Etna
- **id:** `a3fe036d-6b27-4bc2-a8a3-e5fc9edba5d9`
- **source:** onboarding
- **slug:** `la-ginestra-dell-etna-biancavilla`
- **città:** Biancavilla
- **indirizzo:** C.da pulica, Snc, 95033 Biancavilla CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ginestra-dell-etna-biancavilla
- **sito:** https://www.beblaginestradelletna.it/
- **Google Maps:** https://maps.google.com/?cid=15194748968025788538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ginestra-dell-etna-biancavilla.it.html

### 26. Bed and breakfast, da Peppino
- **id:** `3ab698ae-5ec7-4550-aaf6-1cd943844c74`
- **source:** onboarding
- **slug:** `bed-and-breakfast-da-peppino-bianchi`
- **città:** Bianchi
- **indirizzo:** p.zza Roma, 2, 87050 Bianchi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-da-peppino-bianchi
- **sito:** https://www.dapeppinobnb.it/
- **Google Maps:** https://maps.google.com/?cid=14236070274848558559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-da-peppino-bianchi.it.html

### 27. Bed Breakfast "Castagna "
- **id:** `7971c52f-d27b-49f1-ab72-2fcfc7b73c7c`
- **source:** onboarding
- **slug:** `bed-breakfast-castagna-bianchi`
- **città:** Bianchi
- **indirizzo:** SS 109 della Piccola Sila, 31, 88040 Castagna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-castagna-bianchi
- **sito:** http://www.castagnisi.it/
- **Google Maps:** https://maps.google.com/?cid=11413059334635253601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-castagna-bianchi.it.html

### 28. Albergo San Giorgio
- **id:** `cd5bdda5-e7a8-4464-a516-cda672e93c92`
- **source:** onboarding
- **slug:** `albergo-san-giorgio-bianco`
- **città:** Bianco
- **indirizzo:** 89036 Brancaleone Marina RC, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-giorgio-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2103695612034204552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-giorgio-bianco.it.html

### 29. B & B Donna Beatrice
- **id:** `198893bb-100c-4b49-af9e-858516c80d3b`
- **source:** onboarding
- **slug:** `b-b-donna-beatrice-bianco`
- **città:** Bianco
- **indirizzo:** cda vescovado, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-donna-beatrice-bianco
- **sito:** http://agriturismo-donna-beatrice.com.es/
- **Google Maps:** https://maps.google.com/?cid=2141743425369277662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-donna-beatrice-bianco.it.html

### 30. B&B L'Oleandro Bianco
- **id:** `279f5afa-8937-47e2-8ce3-39f7a6814b5e`
- **source:** onboarding
- **slug:** `b-b-l-oleandro-bianco-bianco`
- **città:** Bianco
- **indirizzo:** Via Lungomare Contrada Straci, s.n.c, 89030 Condofuri Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-oleandro-bianco-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14843639998821222912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-oleandro-bianco-bianco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
