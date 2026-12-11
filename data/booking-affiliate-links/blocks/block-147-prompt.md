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

## Batch 147 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Azienda Agricola Agriturismo Villa Egizia
- **id:** `4456ec2c-410f-4000-8207-50452741f8b5`
- **source:** onboarding
- **slug:** `azienda-agricola-agriturismo-villa-egizia-padova`
- **città:** Battaglia Terme
- **indirizzo:** Via Galzignana, 40, 35041 Battaglia Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-agriturismo-villa-egizia-padova
- **sito:** https://www.villaegizia.com/
- **Google Maps:** https://maps.google.com/?cid=7693231855101362735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-agriturismo-villa-egizia-padova.it.html

### 2. Hotel Ostello Battaglia
- **id:** `9d304727-c1fb-4db3-b1ab-844e38e840dd`
- **source:** onboarding
- **slug:** `hotel-ostello-battaglia-battaglia-terme`
- **città:** Battaglia Terme
- **indirizzo:** Via Galzignana, 18, 35041 Battaglia Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ostello-battaglia-battaglia-terme
- **sito:** https://menu.tillersystems.com/51430/ostello-battaglia/catalog
- **Google Maps:** https://maps.google.com/?cid=9177698207715872092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ostello-battaglia-battaglia-terme.it.html

### 3. CA' LUNA GUEST HOUSE
- **id:** `5162b170-8ded-4415-98e7-afc639fba973`
- **source:** onboarding
- **slug:** `ca-luna-guest-house-battifollo`
- **città:** Battifollo
- **indirizzo:** Str. Robé Giusta, 5a, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-luna-guest-house-battifollo
- **sito:** https://www.ca-luna.it/
- **Google Maps:** https://maps.google.com/?cid=7809056288467382069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-luna-guest-house-battifollo.it.html

### 4. Albergo Riviera Spineta
- **id:** `fa908960-171e-4fa7-a401-a786c51de45f`
- **source:** onboarding
- **slug:** `albergo-riviera-spineta-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Spineta, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-riviera-spineta-battipaglia
- **sito:** http://www.rivieraspineta.it/
- **Google Maps:** https://maps.google.com/?cid=7310973912982881305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-riviera-spineta-battipaglia.it.html

### 5. B&B a Casa Vostra
- **id:** `cf4ddc82-f5a7-4514-9012-59e1bf665ad0`
- **source:** onboarding
- **slug:** `b-b-a-casa-vostra-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Piazza Farina, 12/scala b, 2 piano, interno 5, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-vostra-battipaglia
- **sito:** https://www.acasavostrabattipaglia.it/
- **Google Maps:** https://maps.google.com/?cid=12409612589608238167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-vostra-battipaglia.it.html

### 6. B&B Costa D’Amalfi
- **id:** `839e11ed-042d-42da-b5e1-65a41ec43611`
- **source:** onboarding
- **slug:** `b-b-costa-d-amalfi-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Campo Eminente, 14, 84092 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-costa-d-amalfi-battipaglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1356628492896455623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-costa-d-amalfi-battipaglia.it.html

### 7. B&B Da Nonno Mario
- **id:** `b73c726f-e9b7-45ab-b84f-6930dcb6a0fa`
- **source:** onboarding
- **slug:** `b-b-da-nonno-mario-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Giuseppe Mazzini, 110H, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonno-mario-battipaglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1172334458083910339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonno-mario-battipaglia.it.html

### 8. B&B dal Gallo
- **id:** `4f56e918-0dda-4405-99c5-fbd75a0a2feb`
- **source:** onboarding
- **slug:** `b-b-dal-gallo-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Strada Statale N. 19, 84091 Battipaglia SA civico 45, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-gallo-battipaglia
- **sito:** http://bnb-dalgallo.com.es/
- **Google Maps:** https://maps.google.com/?cid=519371492325678247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-gallo-battipaglia.it.html

### 9. B&B Mazzini
- **id:** `b823a81f-d256-456a-9aa1-2e8a4e5d6112`
- **source:** onboarding
- **slug:** `b-b-mazzini-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Giuseppe Mazzini, 116, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mazzini-battipaglia
- **sito:** https://www.facebook.com/BeBMazziniBattipaglia/
- **Google Maps:** https://maps.google.com/?cid=14948569445386902064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mazzini-battipaglia.it.html

### 10. B&B Villa Napoli
- **id:** `0dd059ca-e3d3-48f2-b7f6-3231e3543e69`
- **source:** onboarding
- **slug:** `b-b-villa-napoli-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Guglielmo Noschese, 7, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-napoli-battipaglia
- **sito:** https://bebvillanapolibattipaglia.netlify.app/
- **Google Maps:** https://maps.google.com/?cid=8627424361474583278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-napoli-battipaglia.it.html

### 11. Hotel Commercio
- **id:** `7687d67d-e5f5-48b8-a275-3341ef31586b`
- **source:** onboarding
- **slug:** `hotel-commercio-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Variante, SS 18 Tirrena Inferiore, 54, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-commercio-battipaglia
- **sito:** http://www.commerciohotel.it/
- **Google Maps:** https://maps.google.com/?cid=3833183977628550558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-commercio-battipaglia.it.html

### 12. Hotel Happy
- **id:** `330aa880-2fa9-4af9-88b5-dd7382654b94`
- **source:** onboarding
- **slug:** `hotel-happy-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Istituto Orientale, 31, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-happy-battipaglia
- **sito:** http://www.hotelhappy.eu/
- **Google Maps:** https://maps.google.com/?cid=11160452725661302703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-happy-battipaglia.it.html

### 13. Hotel Palace
- **id:** `81b17617-0501-4c83-9915-18f54963aea0`
- **source:** onboarding
- **slug:** `hotel-palace-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Napoli, 29, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-battipaglia
- **sito:** https://www.hotelpalaceonline.it/
- **Google Maps:** https://maps.google.com/?cid=11520100595560882166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-battipaglia.it.html

### 14. Hotel Rosy Lido Lago Salerno
- **id:** `8b0cc4f7-b09b-46c9-ac7b-ccce0f669f37`
- **source:** onboarding
- **slug:** `hotel-rosy-lido-lago-salerno-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Lido Lago, 5, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosy-lido-lago-salerno-battipaglia
- **sito:** http://www.hotelrosysalerno.it/
- **Google Maps:** https://maps.google.com/?cid=12698284745730289998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosy-lido-lago-salerno-battipaglia.it.html

### 15. Hotel San Luca
- **id:** `4b6613a5-e782-4301-9e7e-44ce980e8753`
- **source:** onboarding
- **slug:** `hotel-san-luca-battipaglia`
- **città:** Battipaglia
- **indirizzo:** SS 18 Tirrena Inferiore, 18, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-luca-battipaglia
- **sito:** https://www.sanlucahotel.it/
- **Google Maps:** https://maps.google.com/?cid=15400735806120952838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-luca-battipaglia.it.html

### 16. Lamberti Boutique Hotel
- **id:** `1948381d-bfbf-4b28-ad57-6a3e142f567d`
- **source:** onboarding
- **slug:** `lamberti-boutique-hotel-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Belvedere, 108, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lamberti-boutique-hotel-battipaglia
- **sito:** http://lambertihotel.it/
- **Google Maps:** https://maps.google.com/?cid=1643304589213476522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lamberti-boutique-hotel-battipaglia.it.html

### 17. Le comprese - B&B experience
- **id:** `efe8627d-5254-4df5-9eff-67f24cb2688a`
- **source:** onboarding
- **slug:** `le-comprese-b-b-experience-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Vincenzo Bellini, 4, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-comprese-b-b-experience-battipaglia
- **sito:** http://www.lecomprese.it/
- **Google Maps:** https://maps.google.com/?cid=8448045267852534131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-comprese-b-b-experience-battipaglia.it.html

### 18. Radici 24
- **id:** `36c91079-7261-41ac-87c0-c2fadbc2d368`
- **source:** onboarding
- **slug:** `radici-24-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Fosso Pioppo, 18Q, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radici-24-battipaglia
- **sito:** http://www.radici24.it/
- **Google Maps:** https://maps.google.com/?cid=12896110412755966144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radici-24-battipaglia.it.html

### 19. Shamika Luxury Rooms
- **id:** `705f1014-1661-4eb4-9949-1b059a731ba5`
- **source:** onboarding
- **slug:** `shamika-luxury-rooms-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Giosuè Carducci, 49, 84090 Pagliarone SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shamika-luxury-rooms-battipaglia
- **sito:** https://www.shamika.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7224787092167738359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shamika-luxury-rooms-battipaglia.it.html

### 20. Suite123
- **id:** `563ee38f-a835-491d-a373-a9caf9c62ba6`
- **source:** onboarding
- **slug:** `suite123-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Giuseppe Mazzini, 116, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite123-battipaglia
- **sito:** https://suite123.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=745436208546033279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite123-battipaglia.it.html

### 21. Vittoria Guest House Battipaglia
- **id:** `64f69e15-f897-4b1b-bebf-b286ef280801`
- **source:** onboarding
- **slug:** `vittoria-guest-house-battipaglia-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Traversa, Via Italia, 20, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vittoria-guest-house-battipaglia-battipaglia
- **sito:** http://www.vittoriaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=13891503989773463310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vittoria-guest-house-battipaglia-battipaglia.it.html

### 22. Voltapensieri
- **id:** `3ff71892-e86d-4ce7-be16-2dd427230080`
- **source:** onboarding
- **slug:** `voltapensieri-battipaglia`
- **città:** Battipaglia
- **indirizzo:** Via Fosso Pioppo, 18, 84091 Battipaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/voltapensieri-battipaglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10840344959509713554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/voltapensieri-battipaglia.it.html

### 23. Agri Village Pavia
- **id:** `9f541557-cdcf-4b8e-a53e-50bd98add4e2`
- **source:** onboarding
- **slug:** `agri-village-pavia-battuda`
- **città:** Battuda
- **indirizzo:** Certosa di Pavia PV IT, Via S. Brizio, 15, 27012 Samperone PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agri-village-pavia-battuda
- **sito:** http://agri-village-pavia.it/
- **Google Maps:** https://maps.google.com/?cid=10587019188538232006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agri-village-pavia-battuda.it.html

### 24. B&B " La Casetta "
- **id:** `805b5165-eb8e-4413-a902-9c6a13a7e09d`
- **source:** onboarding
- **slug:** `b-b-la-casetta-battuda`
- **città:** Battuda
- **indirizzo:** Via Molino Nuovo, 6, 20080 Moncucco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-battuda
- **sito:** https://lacasettabnb.it/
- **Google Maps:** https://maps.google.com/?cid=8536133781228282598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-battuda.it.html

### 25. Affitta Camere b&b Al Bosco Ficuzza
- **id:** `0e8ea45d-71ee-46b9-ad49-82791aa98b18`
- **source:** onboarding
- **slug:** `affitta-camere-b-b-al-bosco-ficuzza-baucina`
- **città:** Baucina
- **indirizzo:** Via Vittorio Emanuele, 36, 90034 Ficuzza PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-b-b-al-bosco-ficuzza-baucina
- **sito:** http://www.alboscoficuzza.it/
- **Google Maps:** https://maps.google.com/?cid=7799430018644878996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-b-b-al-bosco-ficuzza-baucina.it.html

### 26. B&B da Mari N° iun E6654 Via Arruga Dominigheddu Atza,29 Bauladu OR
- **id:** `313c930f-afd5-4069-b06b-27417f130a75`
- **source:** onboarding
- **slug:** `b-b-da-mari-n-iun-e6654-via-arruga-dominigheddu-bauladu`
- **città:** Bauladu
- **indirizzo:** Via Arruga Dominigheddu Atza, 29, 09070 Bauladu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-mari-n-iun-e6654-via-arruga-dominigheddu-bauladu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10802851653246497655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-mari-n-iun-e6654-via-arruga-dominigheddu-bauladu.it.html

### 27. B&B Sa Domu de Palla
- **id:** `e985f6f7-0eb1-446a-b46f-46b86c057a79`
- **source:** onboarding
- **slug:** `b-b-sa-domu-de-palla-bauladu`
- **città:** Bauladu
- **indirizzo:** via Duminigheddu Atza, 17, 09070 Bauladu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-domu-de-palla-bauladu
- **sito:** http://www.sadomudesapalla.com/
- **Google Maps:** https://maps.google.com/?cid=1136194985631533979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-domu-de-palla-bauladu.it.html

### 28. Bed & Breakfast Florispalmas
- **id:** `d70c6f2e-1089-4d60-8c91-04203fad51dc`
- **source:** onboarding
- **slug:** `bed-breakfast-florispalmas-bauladu`
- **città:** Bauladu
- **indirizzo:** Via Giorgio Asproni, 32, 09070 Bauladu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-florispalmas-bauladu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9416985215934633916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-florispalmas-bauladu.it.html

### 29. Hotel Is Benas Country Lodge
- **id:** `66074633-d975-48d6-94b0-602bf1576b1d`
- **source:** onboarding
- **slug:** `hotel-is-benas-country-lodge-bauladu`
- **città:** Bauladu
- **indirizzo:** Loc. Benetudi, Strada Mare, Ex Strada Provinciale, 10, 09070 Putzu Idu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-is-benas-country-lodge-bauladu
- **sito:** http://www.isbenaslodge.com/
- **Google Maps:** https://maps.google.com/?cid=1435355188579364059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-is-benas-country-lodge-bauladu.it.html

### 30. B&B Dommu Agostina
- **id:** `6fcd21d3-ed71-4065-86b7-36f2b7af27ba`
- **source:** onboarding
- **slug:** `b-b-dommu-agostina-baunei`
- **città:** Baunei
- **indirizzo:** Via SS. Martiri, 19, 08040 Baunei OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dommu-agostina-baunei
- **sito:** https://bb-dommu-agostina.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=17032283143644034661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dommu-agostina-baunei.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
