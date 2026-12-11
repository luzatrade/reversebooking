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

## Batch 457 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Giardino
- **id:** `82b18620-757f-4281-933a-d5d6d0af037f`
- **source:** onboarding
- **slug:** `b-b-il-giardino-milano`
- **città:** Milano
- **indirizzo:** Via Privata Pienza, 1, 20142 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-milano
- **sito:** https://www.giardinobb.it/
- **Google Maps:** https://maps.google.com/?cid=15545629469814710836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-milano.it.html

### 2. B&B La Casa del Nespolo di... Niguarda
- **id:** `d2a51e95-cf69-4980-bd4b-5e82b657ba59`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-nespolo-di-niguarda-milano`
- **città:** Milano
- **indirizzo:** Via Paulucci di Calboli Fulcieri, 32, 20162 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-nespolo-di-niguarda-milano
- **sito:** http://www.bblacasadelnespolo.com/
- **Google Maps:** https://maps.google.com/?cid=16816813308758027603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-nespolo-di-niguarda-milano.it.html

### 3. Baviera Mokinba Hotels
- **id:** `aac9e350-bf9e-4da1-bb5b-265d80ab7851`
- **source:** onboarding
- **slug:** `baviera-mokinba-hotels-milano`
- **città:** Milano
- **indirizzo:** Via Panfilo Castaldi, 7, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baviera-mokinba-hotels-milano
- **sito:** http://www.hotelbaviera.com/
- **Google Maps:** https://maps.google.com/?cid=9502528459672318654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baviera-mokinba-hotels-milano.it.html

### 4. BB Hotels Smarthotel Duomo
- **id:** `039e5557-03dc-4ad5-a7b8-5defea5d0ef4`
- **source:** onboarding
- **slug:** `bb-hotels-smarthotel-duomo-milano`
- **città:** Milano
- **indirizzo:** Piazza Santa Maria Beltrade, 4, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-hotels-smarthotel-duomo-milano
- **sito:** https://bbhotels.it/smarthotel-duomo/
- **Google Maps:** https://maps.google.com/?cid=4776812098865369760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-hotels-smarthotel-duomo-milano.it.html

### 5. Bed & Breakfast da Mara
- **id:** `746712c3-250a-4b7d-847b-b0bd553be74a`
- **source:** onboarding
- **slug:** `bed-breakfast-da-mara-milano`
- **città:** Milano
- **indirizzo:** Viale Emilio Caldara, 22, 20122 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-da-mara-milano
- **sito:** http://bedinmilanodamara.it/
- **Google Maps:** https://maps.google.com/?cid=18015210949609920138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-da-mara-milano.it.html

### 6. BED & BREAKFAST SAKURA
- **id:** `4dc78486-e3c0-4b7a-ac9a-7e02d0f204bd`
- **source:** onboarding
- **slug:** `bed-breakfast-sakura-milano`
- **città:** Milano
- **indirizzo:** Via Gerolamo Forni, 70, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sakura-milano
- **sito:** https://bnbsakurami.mydirectstay.com/
- **Google Maps:** https://maps.google.com/?cid=13567654585021514320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sakura-milano.it.html

### 7. Best Western Plus The Hub Hotel
- **id:** `651112f7-690c-494e-851d-983abd6229fe`
- **source:** onboarding
- **slug:** `best-western-plus-the-hub-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Privata Polonia, 10, 20157 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-the-hub-hotel-milano
- **sito:** https://www.thehubhotel.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=14201289406790409106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-the-hub-hotel-milano.it.html

### 8. Boutique Hotel Borgo Nuovo
- **id:** `de70044b-a3eb-4029-9f40-9afed51f8906`
- **source:** onboarding
- **slug:** `boutique-hotel-borgo-nuovo-borgo-san-giovanni`
- **città:** Milano
- **indirizzo:** Via S. Bernardo, 16/7, 20139 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-borgo-nuovo-borgo-san-giovanni
- **sito:** http://www.borgo-nuovo.it/
- **Google Maps:** https://maps.google.com/?cid=8878590007225831145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-borgo-nuovo-borgo-san-giovanni.it.html

### 9. Breda Suites Hotel Milano
- **id:** `f07cd079-b933-4b85-a15b-ad0b0b78f550`
- **source:** onboarding
- **slug:** `breda-suites-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Viale Sarca, 336, 20126 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/breda-suites-hotel-milano-milano
- **sito:** https://bredasuiteshotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=18346272673180066260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/breda-suites-hotel-milano-milano.it.html

### 10. Bulgari Hotel Milano
- **id:** `c29a8822-3b42-43db-a234-0e6a21183792`
- **source:** onboarding
- **slug:** `bulgari-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via Privata Fratelli Gabba 7b, 20121 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bulgari-hotel-milano-milano
- **sito:** https://www.bulgarihotels.com/en_US/milan
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Bulgari%20Hotel%20Milano%20Via%20Privata%20Fratelli%20Gabba%207b%2C%2020121%20Milano%20(MI)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bulgari-hotel-milano-milano.it.html

### 11. Ca' Monteggia Guest House
- **id:** `7c89d659-0079-4935-a701-88239081bc09`
- **source:** onboarding
- **slug:** `ca-monteggia-guest-house-milano`
- **città:** Milano
- **indirizzo:** Via Sant'Antonio, 9, 20122 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-monteggia-guest-house-milano
- **sito:** http://www.camonteggia.it/
- **Google Maps:** https://maps.google.com/?cid=2968193495234969929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-monteggia-guest-house-milano.it.html

### 12. Casa Baglioni - Milan
- **id:** `471667cf-4e51-44ee-a659-025f528d73c2`
- **source:** onboarding
- **slug:** `casa-baglioni-milan-milano`
- **città:** Milano
- **indirizzo:** Via dei Giardini, 21, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-baglioni-milan-milano
- **sito:** https://milan.baglionihotels.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing
- **Google Maps:** https://maps.google.com/?cid=14599137954078362562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-baglioni-milan-milano.it.html

### 13. Casa Cipriani Milano
- **id:** `45b07e15-a352-45b0-acd8-3a24c70f20f5`
- **source:** onboarding
- **slug:** `casa-cipriani-milano-milano`
- **città:** Milano
- **indirizzo:** Via Palestro, 24, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cipriani-milano-milano
- **sito:** https://www.casaciprianimilano.com/
- **Google Maps:** https://maps.google.com/?cid=1362329009708221716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cipriani-milano-milano.it.html

### 14. CasaTitta Bed & Breakfast
- **id:** `26104b10-6043-4b9b-b0bc-3b117948d167`
- **source:** onboarding
- **slug:** `casatitta-bed-breakfast-milano`
- **città:** Milano
- **indirizzo:** Via Giulio Belinzaghi, 21, 20159 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casatitta-bed-breakfast-milano
- **sito:** https://www.casatitta.it/
- **Google Maps:** https://maps.google.com/?cid=3777306503597233223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casatitta-bed-breakfast-milano.it.html

### 15. Castello Sforzesco Suites by Brera Apartments
- **id:** `ee818c0b-51b5-4acd-80d8-aa6b88fe2579`
- **source:** onboarding
- **slug:** `castello-sforzesco-suites-by-brera-apartments-milano`
- **città:** Milano
- **indirizzo:** Via Cusani, 10, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-sforzesco-suites-by-brera-apartments-milano
- **sito:** https://www.brerapartments.com/
- **Google Maps:** https://maps.google.com/?cid=397846879753430060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-sforzesco-suites-by-brera-apartments-milano.it.html

### 16. Casual Eclettico Milano
- **id:** `16f9a641-0dfa-44e6-98a9-c11dd137854c`
- **source:** onboarding
- **slug:** `casual-eclettico-milano-milano`
- **città:** Milano
- **indirizzo:** Via Plinio, 2, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casual-eclettico-milano-milano
- **sito:** https://www.casualhoteles.com/casual-eclettico-milano.html?utm_source=gbp&utm_medium=organic&utm_term=sp&utm_id=casual-eclettico-milano
- **Google Maps:** https://maps.google.com/?cid=6582864334690778494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casual-eclettico-milano-milano.it.html

### 17. CiaoMi Long & Short Stay - Training & Events - Niguarda Bicocca
- **id:** `dbdb02cf-e65b-4992-855c-3c4f635081e0`
- **source:** onboarding
- **slug:** `ciaomi-long-short-stay-training-events-niguarda-milano`
- **città:** Milano
- **indirizzo:** Via Adriatico, 8, 20162 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciaomi-long-short-stay-training-events-niguarda-milano
- **sito:** https://www.ciaomilanohostel.it/
- **Google Maps:** https://maps.google.com/?cid=14591176942621439554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciaomi-long-short-stay-training-events-niguarda-milano.it.html

### 18. Clerici Boutique Hotel
- **id:** `384c6d9d-6452-4fee-a939-a3a3a9103073`
- **source:** onboarding
- **slug:** `clerici-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Clerici, 11, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clerici-boutique-hotel-milano
- **sito:** http://www.clericiboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=5174401404092214977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clerici-boutique-hotel-milano.it.html

### 19. Crivi's Hotel
- **id:** `d3d0d44b-5a53-44a7-b19a-278629bd4e35`
- **source:** onboarding
- **slug:** `crivi-s-hotel-milano`
- **città:** Milano
- **indirizzo:** Corso di Porta Vigentina, 46, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crivi-s-hotel-milano
- **sito:** https://www.hotelcrivis.com/
- **Google Maps:** https://maps.google.com/?cid=8766909833496127619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crivi-s-hotel-milano.it.html

### 20. CVM 19 - Boutique Rooms Milan
- **id:** `73052d3c-784a-4df8-a053-6059d194b9cd`
- **source:** onboarding
- **slug:** `cvm-19-boutique-rooms-milan-milano`
- **città:** Milano
- **indirizzo:** Corso Ventidue Marzo, 19, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cvm-19-boutique-rooms-milan-milano
- **sito:** https://www.cvm19milan.com/
- **Google Maps:** https://maps.google.com/?cid=1030897177598675689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cvm-19-boutique-rooms-milan-milano.it.html

### 21. Della Spiga Suites by Brera Apartments
- **id:** `12772f64-3c37-4129-9a60-4091c46df1de`
- **source:** onboarding
- **slug:** `della-spiga-suites-by-brera-apartments-milano`
- **città:** Milano
- **indirizzo:** Via della Spiga, 19, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/della-spiga-suites-by-brera-apartments-milano
- **sito:** https://www.brerapartments.com/
- **Google Maps:** https://maps.google.com/?cid=14723475196646110614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/della-spiga-suites-by-brera-apartments-milano.it.html

### 22. DOMYA - Manzoni 25
- **id:** `ff843888-84f6-42f0-b691-08e83f864634`
- **source:** onboarding
- **slug:** `domya-manzoni-25-milano`
- **città:** Milano
- **indirizzo:** Via Alessandro Manzoni, 25, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domya-manzoni-25-milano
- **sito:** https://www.staydomya.com/
- **Google Maps:** https://maps.google.com/?cid=1554339706676186731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domya-manzoni-25-milano.it.html

### 23. Duomo Collection Milano
- **id:** `43984cd7-e01f-4ceb-aecb-3ad111d049b8`
- **source:** onboarding
- **slug:** `duomo-collection-milano-milano`
- **città:** Milano
- **indirizzo:** Corso Vittorio Emanuele II, 30, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duomo-collection-milano-milano
- **sito:** https://www.duomocollectionmilano.com/
- **Google Maps:** https://maps.google.com/?cid=3828879391703158987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duomo-collection-milano-milano.it.html

### 24. Duomo Hotel & Apartments
- **id:** `ef7399fd-5254-47bb-aed4-c88ab93a2833`
- **source:** onboarding
- **slug:** `duomo-hotel-apartments-milano`
- **città:** Milano
- **indirizzo:** Via S. Paolo, 13, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duomo-hotel-apartments-milano
- **sito:** https://www.duomohotel-apartments.com/
- **Google Maps:** https://maps.google.com/?cid=15669503233843289772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duomo-hotel-apartments-milano.it.html

### 25. Easy Room Italy Rogoredo
- **id:** `b059bcd8-9e8a-405f-92e0-69e15637c734`
- **source:** onboarding
- **slug:** `easy-room-italy-rogoredo-casaletto-lodigiano`
- **città:** Milano
- **indirizzo:** Via Monte Popera, 8, 20138 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/easy-room-italy-rogoredo-casaletto-lodigiano
- **sito:** http://easyroomitaly.com/
- **Google Maps:** https://maps.google.com/?cid=6627179917781115417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/easy-room-italy-rogoredo-casaletto-lodigiano.it.html

### 26. Experience Design Bed & Show
- **id:** `70e59b5d-c0de-4d86-bfb4-eb0d65e0be26`
- **source:** onboarding
- **slug:** `experience-design-bed-show-milano`
- **città:** Milano
- **indirizzo:** Via Voghera, 4, Via Tortona, 10, 20144 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/experience-design-bed-show-milano
- **sito:** http://www.experiencedesignmilano.com/
- **Google Maps:** https://maps.google.com/?cid=7995298128164111114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/experience-design-bed-show-milano.it.html

### 27. Galleria Vik Milano, an SLH Hotel
- **id:** `d23e9344-f31c-4413-8fb7-20216d697840`
- **source:** onboarding
- **slug:** `galleria-vik-milano-an-slh-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Silvio Pellico, 8, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/galleria-vik-milano-an-slh-hotel-milano
- **sito:** http://www.galleriavikmilano.com/
- **Google Maps:** https://maps.google.com/?cid=3859205335847675760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/galleria-vik-milano-an-slh-hotel-milano.it.html

### 28. Genius Hotel Downtown
- **id:** `b5321c49-03c6-436b-8f6d-2c733e676f3e`
- **source:** onboarding
- **slug:** `genius-hotel-downtown-milano`
- **città:** Milano
- **indirizzo:** Via Porlezza, 4, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/genius-hotel-downtown-milano
- **sito:** http://www.geniushoteldowntown.com/
- **Google Maps:** https://maps.google.com/?cid=10965071900712957446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/genius-hotel-downtown-milano.it.html

### 29. Glam Hotel
- **id:** `2119cc8f-ab9d-40ea-bd1e-953318baf167`
- **source:** onboarding
- **slug:** `glam-hotel-milano`
- **città:** Milano
- **indirizzo:** Piazza Duca d'Aosta, 4/6, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glam-hotel-milano
- **sito:** https://www.glamhotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=13682321036370472256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glam-hotel-milano.it.html

### 30. Guest House L'isola di Romy
- **id:** `ca486f88-27de-49bb-965d-c49040438081`
- **source:** onboarding
- **slug:** `guest-house-l-isola-di-romy-milano`
- **città:** Milano
- **indirizzo:** Via Toce, 11, 20159 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-l-isola-di-romy-milano
- **sito:** https://www.lisoladiromy.it/it/booking/room
- **Google Maps:** https://maps.google.com/?cid=1925181652332404450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-l-isola-di-romy-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
