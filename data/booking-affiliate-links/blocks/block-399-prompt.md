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

## Batch 399 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. HOTEL CRISTALLO di VENFRA srl
- **id:** `28b0db95-2066-40e8-9190-9e524126a9ee`
- **source:** onboarding
- **slug:** `hotel-cristallo-di-venfra-srl-foppolo`
- **città:** Foppolo
- **indirizzo:** 53, V. Ronchi, 24010 Foppolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-di-venfra-srl-foppolo
- **sito:** http://www.htlcristallo.com/
- **Google Maps:** https://maps.google.com/?cid=6528564825548297651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-di-venfra-srl-foppolo.it.html

### 2. Hotel Des Alpes
- **id:** `44624c6c-c23d-4e5a-858b-5e671da44cb2`
- **source:** onboarding
- **slug:** `hotel-des-alpes-foppolo`
- **città:** Foppolo
- **indirizzo:** Via Cortivo, 9, 24010 Foppolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-alpes-foppolo
- **sito:** https://www.albergodesalpes.it/
- **Google Maps:** https://maps.google.com/?cid=8035187259649733702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-alpes-foppolo.it.html

### 3. K2 Hotel & Restaurant
- **id:** `83be6b00-af08-4243-9584-a15928cf5df7`
- **source:** onboarding
- **slug:** `k2-hotel-restaurant-foppolo`
- **città:** Foppolo
- **indirizzo:** Via Foppelle, 42, 24010 Foppolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/k2-hotel-restaurant-foppolo
- **sito:** http://residencek2.it/
- **Google Maps:** https://maps.google.com/?cid=480246365199050527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/k2-hotel-restaurant-foppolo.it.html

### 4. Agriturismo la collina degli ulivi
- **id:** `cbf63c42-7817-4d74-bd37-48d672ae0e10`
- **source:** onboarding
- **slug:** `agriturismo-la-collina-degli-ulivi-forano`
- **città:** Forano
- **indirizzo:** Via Selci, 72, 02044 Forano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-collina-degli-ulivi-forano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13383369270384732809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-collina-degli-ulivi-forano.it.html

### 5. La Casa del Viandante | Guest House in Sabina
- **id:** `3fba4c77-19ee-4c7a-8113-ca7cab0ce97a`
- **source:** onboarding
- **slug:** `la-casa-del-viandante-guest-house-in-sabina-forano`
- **città:** Forano
- **indirizzo:** Contrada Galantina, 1, 02044 Forano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-viandante-guest-house-in-sabina-forano
- **sito:** https://ilviandanteinsabina.com/
- **Google Maps:** https://maps.google.com/?cid=3842145152646832617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-viandante-guest-house-in-sabina-forano.it.html

### 6. Saecula Natural Village Experience
- **id:** `0fe6c559-64af-4dd3-85c0-b8924d8ebe45`
- **source:** onboarding
- **slug:** `saecula-natural-village-experience-amandola`
- **città:** Force
- **indirizzo:** Contrada Ripacorvara, 1, 63086, 63086 Force AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/saecula-natural-village-experience-amandola
- **sito:** http://www.saecula.eu/
- **Google Maps:** https://maps.google.com/?cid=18117913727216513053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/saecula-natural-village-experience-amandola.it.html

### 7. Affittacamere B&B La Dimora dei Ciliegi
- **id:** `8584df2e-5bb1-484e-b1c1-65d13cd7595a`
- **source:** onboarding
- **slug:** `affittacamere-b-b-la-dimora-dei-ciliegi-forchia`
- **città:** Forchia
- **indirizzo:** Via Misciuni, 25, 82011 Forchia BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-b-la-dimora-dei-ciliegi-forchia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11625552014045800905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-b-la-dimora-dei-ciliegi-forchia.it.html

### 8. Yellow Park Hotel Restaurant
- **id:** `c88931c9-c0f0-4095-8f45-59e05ecbfbc5`
- **source:** onboarding
- **slug:** `yellow-park-hotel-restaurant-forchia`
- **città:** Forchia
- **indirizzo:** Via Signorindico, 8, 82011 Forchia BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yellow-park-hotel-restaurant-forchia
- **sito:** http://www.yellow85.it/
- **Google Maps:** https://maps.google.com/?cid=1842896538292660016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yellow-park-hotel-restaurant-forchia.it.html

### 9. beb Aria di Montagna
- **id:** `8437cf4c-a7ce-4245-a713-cd0d42963a77`
- **source:** onboarding
- **slug:** `beb-aria-di-montagna-forcola`
- **città:** Forcola
- **indirizzo:** Via Somvalle, 279, 23010 Forcola SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-aria-di-montagna-forcola
- **sito:** https://www.bebariadimontagna.it/
- **Google Maps:** https://maps.google.com/?cid=10523601333171847419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-aria-di-montagna-forcola.it.html

### 10. Cà Selvetta - Holiday Houses in Valtellina
- **id:** `f8f37bab-0375-49db-bf55-d5d02247c3db`
- **source:** onboarding
- **slug:** `ca-selvetta-holiday-houses-in-valtellina-forcola`
- **città:** Forcola
- **indirizzo:** Via Piani Selvetta, 30, 23010 Forcola SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-selvetta-holiday-houses-in-valtellina-forcola
- **sito:** http://www.caselvetta.it/
- **Google Maps:** https://maps.google.com/?cid=29992253286502043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-selvetta-holiday-houses-in-valtellina-forcola.it.html

### 11. La Brace - Hotel Ristorante Bar
- **id:** `6ec2bf50-46dd-48bf-9971-585e3c4f18e1`
- **source:** onboarding
- **slug:** `la-brace-hotel-ristorante-bar-forcola`
- **città:** Forcola
- **indirizzo:** Via Piani, 1, 23010 Forcola SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-brace-hotel-ristorante-bar-forcola
- **sito:** http://www.labrace.it/
- **Google Maps:** https://maps.google.com/?cid=2598725231364067178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-brace-hotel-ristorante-bar-forcola.it.html

### 12. Sardegna Grand Hotel Terme
- **id:** `a564fe85-dc3e-4e52-b32b-a5753bdd2642`
- **source:** onboarding
- **slug:** `sardegna-grand-hotel-terme-fordongianus`
- **città:** Fordongianus
- **indirizzo:** SP23, 1, 09083 Fordongianus OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sardegna-grand-hotel-terme-fordongianus
- **sito:** https://www.termesardegna.it/
- **Google Maps:** https://maps.google.com/?cid=16155348141123186708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sardegna-grand-hotel-terme-fordongianus.it.html

### 13. B&B HOTEL Ischia San Nicola
- **id:** `37610c0f-deca-421b-b1dc-bfc134547a56`
- **source:** onboarding
- **slug:** `b-b-hotel-ischia-san-nicola-forio`
- **città:** Forio
- **indirizzo:** Via Parroco d'Abundo 69 80075 Forio, d Ischia, NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-ischia-san-nicola-forio
- **sito:** https://www.hotel-bb.com/it/hotel/ischia-san-nicola?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=1938963251795572533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-ischia-san-nicola-forio.it.html

### 14. Hotel Ischia
- **id:** `bf4ffa1a-95da-4ba4-9a2a-c7498e5dca5d`
- **source:** onboarding
- **slug:** `hotel-ischia-forio`
- **città:** Forio
- **indirizzo:** Via Cavaliere Leonardo Impagliazzo, 389, 80075 Forio NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ischia-forio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2242301443399604375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ischia-forio.it.html

### 15. Hotel Poggio del Sole
- **id:** `a7873cc4-f40a-43b6-b83e-cb340efe49cf`
- **source:** onboarding
- **slug:** `hotel-poggio-del-sole-forio`
- **città:** Forio
- **indirizzo:** Via Baiola, 269, 80075 Forio NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-poggio-del-sole-forio
- **sito:** https://www.poggiodelsoleischia.it/
- **Google Maps:** https://maps.google.com/?cid=3113681142112622008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-poggio-del-sole-forio.it.html

### 16. Mezzatorre Hotel & Thermal Spa
- **id:** `ffbbfda3-7851-47a1-b5a1-b2cf3cdca062`
- **source:** onboarding
- **slug:** `mezzatorre-hotel-thermal-spa-ischia`
- **città:** Forio
- **indirizzo:** Via Mezzatorre, 23, 80075 Forio (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mezzatorre-hotel-thermal-spa-ischia
- **sito:** https://www.mezzatorre.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Mezzatorre%20Hotel%20%26%20Thermal%20Spa%2040.758056%2013.877222
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mezzatorre-hotel-thermal-spa-ischia.it.html

### 17. Autohotel Roma
- **id:** `f9738245-2818-4a33-9f97-ee80b510e006`
- **source:** onboarding
- **slug:** `autohotel-roma-formello`
- **città:** Formello
- **indirizzo:** Via Cassia, Km 24.300, 00060 Formello RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/autohotel-roma-formello
- **sito:** http://www.autohotel.it/roma/
- **Google Maps:** https://maps.google.com/?cid=2661350794405202634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/autohotel-roma-formello.it.html

### 18. B&B Nonna Loreta Cod CIN IT058038C1ULTC5PRG
- **id:** `40dacab2-d8f1-48c6-aab6-aed254ca1f45`
- **source:** onboarding
- **slug:** `b-b-nonna-loreta-cod-cin-it058038c1ultc5prg-formello`
- **città:** Formello
- **indirizzo:** Via Delle Nocette, 6, 00060 Formello RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-loreta-cod-cin-it058038c1ultc5prg-formello
- **sito:** https://sites.google.com/view/bb-nonna-loreta/
- **Google Maps:** https://maps.google.com/?cid=17132848965460195101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-loreta-cod-cin-it058038c1ultc5prg-formello.it.html

### 19. La Meridiana Relais
- **id:** `16993081-9c8a-4b26-a063-f815571eacb2`
- **source:** onboarding
- **slug:** `la-meridiana-relais-formello`
- **città:** Formello
- **indirizzo:** Via Nazario Sauro, 42c, 00060 Formello RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meridiana-relais-formello
- **sito:** http://www.meridianarelais.it/
- **Google Maps:** https://maps.google.com/?cid=10128543301253011167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meridiana-relais-formello.it.html

### 20. affittacamere il Tulipano beach Formia
- **id:** `2b23cb54-9a9d-4719-b6b0-3fbfc77dea0c`
- **source:** onboarding
- **slug:** `affittacamere-il-tulipano-beach-formia-ausonia`
- **città:** Formia
- **indirizzo:** Via Santo Janni Pescinola, 6, 04023 Formia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-tulipano-beach-formia-ausonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18425889356547884725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-tulipano-beach-formia-ausonia.it.html

### 21. B&B Holiday Formia beach
- **id:** `160f4ed7-ef61-40e6-a1aa-250a8b0fa344`
- **source:** onboarding
- **slug:** `b-b-holiday-formia-beach-ausonia`
- **città:** Formia
- **indirizzo:** Via Santo Janni Pescinola, 8, 04023 Formia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-holiday-formia-beach-ausonia
- **sito:** http://www.bbholidayformia.it/
- **Google Maps:** https://maps.google.com/?cid=5174131374965225313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-holiday-formia-beach-ausonia.it.html

### 22. B&B Le Terrazze
- **id:** `14c9aab1-af6a-4ae1-9ca0-ad352be72cad`
- **source:** onboarding
- **slug:** `b-b-le-terrazze-ausonia`
- **città:** Formia
- **indirizzo:** Via Appia Lato Napoli, 305, 04023 Formia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-terrazze-ausonia
- **sito:** https://leterrazzeformia.it/
- **Google Maps:** https://maps.google.com/?cid=17856803487945986558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-terrazze-ausonia.it.html

### 23. Terrazza incanto
- **id:** `14eeaf17-f760-4d50-8fe8-388501be72a2`
- **source:** onboarding
- **slug:** `terrazza-incanto-ausonia`
- **città:** Formia
- **indirizzo:** Piazza Risorgimento, 8, 04023 Formia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-incanto-ausonia
- **sito:** https://incanto.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=15613955773873095453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-incanto-ausonia.it.html

### 24. Agriturismo La Volta delle Rondini
- **id:** `37d526c1-03fd-4aaa-86c1-33bcaa6575c0`
- **source:** onboarding
- **slug:** `agriturismo-la-volta-delle-rondini-formigine`
- **città:** Formigine
- **indirizzo:** Via Stradella, n°11, 41043 Formigine MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-volta-delle-rondini-formigine
- **sito:** https://www.lavoltadellerondini.it/
- **Google Maps:** https://maps.google.com/?cid=17102675498068609271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-volta-delle-rondini-formigine.it.html

### 25. Alloggio Cantalupo
- **id:** `23c8b1b9-cc0d-47ea-a47e-06cc3764e6b4`
- **source:** onboarding
- **slug:** `alloggio-cantalupo-formigine`
- **città:** Formigine
- **indirizzo:** Via Giardini Sud, 170, 41043 Formigine MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-cantalupo-formigine
- **sito:** http://www.agriturismocantalupo.it/
- **Google Maps:** https://maps.google.com/?cid=1092862579090365050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-cantalupo-formigine.it.html

### 26. B&B DOMUS VELA
- **id:** `7f7bae83-3216-44ae-b232-f1dfec20da0a`
- **source:** onboarding
- **slug:** `b-b-domus-vela-fornelli`
- **città:** Fornelli
- **indirizzo:** Piazza Umberto I, 86070 Fornelli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-vela-fornelli
- **sito:** http://domusvela.it/
- **Google Maps:** https://maps.google.com/?cid=8187610464449091155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-vela-fornelli.it.html

### 27. B&B Tenuta Belvedere
- **id:** `69752bb5-a234-446f-9ef2-130b28fe4c20`
- **source:** onboarding
- **slug:** `b-b-tenuta-belvedere-fornelli`
- **città:** Fornelli
- **indirizzo:** Via S. Rocco, 1, 86070 Fornelli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tenuta-belvedere-fornelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2214528331065333665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tenuta-belvedere-fornelli.it.html

### 28. Castello di Stefanago Organic Winery
- **id:** `079508db-0ea6-41b0-83f1-4a6a9d6a374e`
- **source:** onboarding
- **slug:** `castello-di-stefanago-organic-winery-fortunago`
- **città:** Fortunago
- **indirizzo:** Località Castello di Stefanago, 27040, 27040 Fortunago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-stefanago-organic-winery-fortunago
- **sito:** https://www.castellodistefanago.it/
- **Google Maps:** https://maps.google.com/?cid=8749425500607807534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-stefanago-organic-winery-fortunago.it.html

### 29. Il Melo Rosso
- **id:** `e61a280e-156f-478b-a24d-49fc16154b98`
- **source:** onboarding
- **slug:** `il-melo-rosso-fortunago`
- **città:** Fortunago
- **indirizzo:** Località Cà de Vecchi, 1, 27040 Fortunago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melo-rosso-fortunago
- **sito:** http://www.ilmelorosso.it
- **Google Maps:** https://maps.google.com/?cid=3843656822317938591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melo-rosso-fortunago.it.html

### 30. La Locanda del Molino Azienda Agricola Madreselva
- **id:** `2c705a52-0c2f-47c4-9ef8-6b2d5097b6c2`
- **source:** onboarding
- **slug:** `la-locanda-del-molino-azienda-agricola-madreselv-fortunago`
- **città:** Fortunago
- **indirizzo:** Località Molino della Signora, 10, 27040 Fortunago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-molino-azienda-agricola-madreselv-fortunago
- **sito:** http://www.lalocandadelmolino.it/
- **Google Maps:** https://maps.google.com/?cid=1681026047407921064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-molino-azienda-agricola-madreselv-fortunago.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
