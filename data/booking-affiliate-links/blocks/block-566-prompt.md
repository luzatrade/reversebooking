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

## Batch 566 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B DA PIERI
- **id:** `2fb2629b-ac2f-4150-8901-8266ee39859e`
- **source:** onboarding
- **slug:** `b-b-da-pieri-san-giovanni-bianco`
- **città:** San Giovanni Bianco
- **indirizzo:** Via Portiera, 1, 24015 San Giovanni Bianco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-pieri-san-giovanni-bianco
- **sito:** http://dapieri.it/
- **Google Maps:** https://maps.google.com/?cid=15974086489369667167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-pieri-san-giovanni-bianco.it.html

### 2. B&B Luna
- **id:** `e84f0968-37ef-44aa-b533-ce2f2c95b358`
- **source:** onboarding
- **slug:** `b-b-luna-san-giovanni-bianco`
- **città:** San Giovanni Bianco
- **indirizzo:** Via P. Boselli, 48, 24015 San Giovanni Bianco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-san-giovanni-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11558512718105291370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-san-giovanni-bianco.it.html

### 3. Affittacamere vistuta di vua
- **id:** `f7070dd1-20a8-43ae-9d00-acdcf4a8f3c0`
- **source:** onboarding
- **slug:** `affittacamere-vistuta-di-vua-san-giovanni-gemini`
- **città:** San Giovanni Gemini
- **indirizzo:** Via Teatro, 33, 92020 San Giovanni Gemini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-vistuta-di-vua-san-giovanni-gemini
- **sito:** https://villavipit.cfd/affittacamm2c16
- **Google Maps:** https://maps.google.com/?cid=13784478393389882652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-vistuta-di-vua-san-giovanni-gemini.it.html

### 4. La Tana del Lupo
- **id:** `aac84f43-7ea5-4d9f-9792-69aee8d2aede`
- **source:** onboarding
- **slug:** `la-tana-del-lupo-san-giovanni-gemini`
- **città:** San Giovanni Gemini
- **indirizzo:** Via Nuova, 1, 92020 San Giovanni Gemini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-lupo-san-giovanni-gemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1996583172402576927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-lupo-san-giovanni-gemini.it.html

### 5. Sweety House
- **id:** `3d55e3e2-1d66-4408-a36b-b924f0c3245c`
- **source:** onboarding
- **slug:** `sweety-house-san-giovanni-gemini`
- **città:** San Giovanni Gemini
- **indirizzo:** Via S. Luigi Gonzaga, 24, 92020 San Giovanni Gemini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweety-house-san-giovanni-gemini
- **sito:** http://sweety-house.com.es/
- **Google Maps:** https://maps.google.com/?cid=1188620468566371126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweety-house-san-giovanni-gemini.it.html

### 6. La Pietra Nera
- **id:** `901e1553-9e2c-4cfc-90e5-75079abe5bfc`
- **source:** onboarding
- **slug:** `la-pietra-nera-arzignano`
- **città:** San Giovanni Ilarione
- **indirizzo:** Via Ranfani, 5, 37035 San Giovanni Ilarione VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pietra-nera-arzignano
- **sito:** http://www.lapietranera.it/
- **Google Maps:** https://maps.google.com/?cid=16892941948564939659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pietra-nera-arzignano.it.html

### 7. Best Western CTC Hotel Verona
- **id:** `d395dcb5-df3f-454a-9a5a-59a8475556f7`
- **source:** onboarding
- **slug:** `best-western-ctc-hotel-verona-san-giovanni-lupatoto`
- **città:** San Giovanni Lupatoto
- **indirizzo:** Via Monte Pastello, 28, 37057 San Giovanni Lupatoto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-ctc-hotel-verona-san-giovanni-lupatoto
- **sito:** https://www.ctchotelverona.com/?utm_source=GoogleMyBusiness&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=103437882578144824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-ctc-hotel-verona-san-giovanni-lupatoto.it.html

### 8. Hotel City Verona
- **id:** `fab556d8-ad10-48e4-9881-27ea0d06a2e2`
- **source:** onboarding
- **slug:** `hotel-city-verona-san-giovanni-lupatoto`
- **città:** San Giovanni Lupatoto
- **indirizzo:** Via Madonnina, 36, 37057 San Giovanni Lupatoto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-verona-san-giovanni-lupatoto
- **sito:** https://www.hotelcityverona.com/
- **Google Maps:** https://maps.google.com/?cid=6615250231365585329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-verona-san-giovanni-lupatoto.it.html

### 9. Hotel Milano
- **id:** `0337a7bb-e8cb-4459-90a2-5ed7ce5a93eb`
- **source:** hotel
- **slug:** `hotel-milano-san-giovanni-lupatoto`
- **città:** San Giovanni Lupatoto
- **indirizzo:** Via Madonnina, 4, 37057 San Giovanni Lupatoto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-san-giovanni-lupatoto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4912489236810504995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-san-giovanni-lupatoto.it.html

### 10. Affittacamere Helios
- **id:** `f359eeff-c3c5-4ec4-9e8e-aad3c56cbe8e`
- **source:** onboarding
- **slug:** `affittacamere-helios-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Via S. Giovanni Battista, 8, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-helios-san-giovanni-rotondo
- **sito:** http://www.camerehelios.it/
- **Google Maps:** https://maps.google.com/?cid=2686137505582402291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-helios-san-giovanni-rotondo.it.html

### 11. Camere Santa Lucia
- **id:** `fe267f17-1cbf-46f5-8d69-8da6ed60e964`
- **source:** onboarding
- **slug:** `camere-santa-lucia-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Viale Cappuccini, 32, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-santa-lucia-san-giovanni-rotondo
- **sito:** https://centralstay.eu/santa-lucia-san-giovanni-rotondo/
- **Google Maps:** https://maps.google.com/?cid=11595516196215054303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-santa-lucia-san-giovanni-rotondo.it.html

### 12. Gran Paradiso Hotel Spa
- **id:** `a38441ea-67e0-4828-a722-30b37e060d41`
- **source:** onboarding
- **slug:** `gran-paradiso-hotel-spa-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Viale Aldo Moro, snc, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gran-paradiso-hotel-spa-san-giovanni-rotondo
- **sito:** https://www.hotelgranparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=6227564368337729455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gran-paradiso-hotel-spa-san-giovanni-rotondo.it.html

### 13. Hotel Colonne
- **id:** `bfe48867-31f6-42a4-947b-1740ee384dbf`
- **source:** onboarding
- **slug:** `hotel-colonne-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Viale Cappuccini, 135, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colonne-san-giovanni-rotondo
- **sito:** http://www.hotelcolonne.it/
- **Google Maps:** https://maps.google.com/?cid=2099106239111577511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colonne-san-giovanni-rotondo.it.html

### 14. Hotel Leon Ristorante Al Cavallino Rosso
- **id:** `00ecc98c-49f6-4060-b8cd-b6c6aecb7e2b`
- **source:** onboarding
- **slug:** `hotel-leon-ristorante-al-cavallino-rosso-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Via Tratturo delle Corse, 14, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leon-ristorante-al-cavallino-rosso-san-giovanni-rotondo
- **sito:** http://www.hotelleon.it/
- **Google Maps:** https://maps.google.com/?cid=3638167826929951348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leon-ristorante-al-cavallino-rosso-san-giovanni-rotondo.it.html

### 15. Hotel Sollievo
- **id:** `63e412c6-4de0-482a-bb5a-4c3ddde8c275`
- **source:** onboarding
- **slug:** `hotel-sollievo-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Viale Cappuccini, 129, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sollievo-san-giovanni-rotondo
- **sito:** http://www.hotelsollievo.it/
- **Google Maps:** https://maps.google.com/?cid=7778672179035512276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sollievo-san-giovanni-rotondo.it.html

### 16. Villa Santacroce
- **id:** `ee377f2c-4b98-4dbe-9cb1-33a9a1f22d1a`
- **source:** onboarding
- **slug:** `villa-santacroce-san-giovanni-rotondo`
- **città:** San Giovanni Rotondo
- **indirizzo:** Via Santa Croce, 21, 71013 San Giovanni Rotondo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-santacroce-san-giovanni-rotondo
- **sito:** https://villasantacroce.org/
- **Google Maps:** https://maps.google.com/?cid=6747064023407510668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-santacroce-san-giovanni-rotondo.it.html

### 17. Locanda La Cascina
- **id:** `addc2ed0-6e24-4609-9adf-56198d1443f5`
- **source:** onboarding
- **slug:** `locanda-la-cascina-borgo-san-giovanni`
- **città:** San Giuliano Milanese
- **indirizzo:** Viale Lombardia, 5, 20098 San Giuliano Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-cascina-borgo-san-giovanni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17893083417200621759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-cascina-borgo-san-giovanni.it.html

### 18. Agriturismo Masseria La Chiusa
- **id:** `15ff33b9-eaea-482b-b347-5cfd5fea5b26`
- **source:** onboarding
- **slug:** `agriturismo-masseria-la-chiusa-san-giuseppe-jato`
- **città:** San Giuseppe Jato
- **indirizzo:** Contrada Chiusa, 90048 San Giuseppe Jato PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-la-chiusa-san-giuseppe-jato
- **sito:** http://www.masserialachiusa.it/
- **Google Maps:** https://maps.google.com/?cid=12664640578329477087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-la-chiusa-san-giuseppe-jato.it.html

### 19. GLAM B&B room
- **id:** `526ce1df-3d99-42de-8068-2e1ddcdd887b`
- **source:** onboarding
- **slug:** `glam-b-b-room-san-giuseppe-vesuviano`
- **città:** San Giuseppe Vesuviano
- **indirizzo:** Via Botteghelle, 80047 San Giuseppe Vesuviano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glam-b-b-room-san-giuseppe-vesuviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13563455528509284912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glam-b-b-room-san-giuseppe-vesuviano.it.html

### 20. B&B La Gerbolina
- **id:** `b622eca1-9403-48ff-9740-47e1565f9f3d`
- **source:** onboarding
- **slug:** `b-b-la-gerbolina-san-giusto-canavese`
- **città:** San Giusto Canavese
- **indirizzo:** Via Bertot, 10, 10090 San Giusto Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-gerbolina-san-giusto-canavese
- **sito:** http://www.bblagerbolina.it/
- **Google Maps:** https://maps.google.com/?cid=5859531646092433626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-gerbolina-san-giusto-canavese.it.html

### 21. Agriturismo Antica Quercia
- **id:** `fa5d3081-6c1f-41ce-aa53-37d751c3b1d5`
- **source:** onboarding
- **slug:** `agriturismo-antica-quercia-san-gregorio-magno`
- **città:** San Gregorio Magno
- **indirizzo:** Contrada Portola, 1, 84020 San Gregorio Magno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-quercia-san-gregorio-magno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16222320077877715046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-quercia-san-gregorio-magno.it.html

### 22. Agriturismo La Sfruscià Resort
- **id:** `94ff1f8c-9fa6-42e1-bee5-b75ad4094b19`
- **source:** onboarding
- **slug:** `agriturismo-la-sfruscia-resort-san-gregorio-magno`
- **città:** San Gregorio Magno
- **indirizzo:** SP10b, 84020 San Gregorio Magno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-sfruscia-resort-san-gregorio-magno
- **sito:** https://www.agriturismolasfruscia.com/
- **Google Maps:** https://maps.google.com/?cid=11330425373798324239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-sfruscia-resort-san-gregorio-magno.it.html

### 23. Hotel Valle Verde
- **id:** `b711c023-6727-408f-816b-14b07ddf2d54`
- **source:** onboarding
- **slug:** `hotel-valle-verde-san-gregorio-magno`
- **città:** San Gregorio Magno
- **indirizzo:** Piazza Aldo Moro, 3, 84020 San Gregorio Magno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-verde-san-gregorio-magno
- **sito:** https://www.hotelvalleverde.it/
- **Google Maps:** https://maps.google.com/?cid=15177922533634770524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-verde-san-gregorio-magno.it.html

### 24. La Cantina di Bacco + Casa Vacanze Franco ed Enza
- **id:** `ee5fb495-0e54-41e1-a042-c72388725883`
- **source:** onboarding
- **slug:** `la-cantina-di-bacco-casa-vacanze-franco-ed-enza-san-gregorio-magno`
- **città:** San Gregorio Magno
- **indirizzo:** Piazza, 84020 San Gregorio Magno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cantina-di-bacco-casa-vacanze-franco-ed-enza-san-gregorio-magno
- **sito:** https://fastit.cyou/cantina-di-bacco-wpsw8t
- **Google Maps:** https://maps.google.com/?cid=246053832163781838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cantina-di-bacco-casa-vacanze-franco-ed-enza-san-gregorio-magno.it.html

### 25. Villa Ada Agri Home Restaurant e B&B
- **id:** `de75ba73-2d8b-42dd-8943-700ab84378f8`
- **source:** onboarding
- **slug:** `villa-ada-agri-home-restaurant-e-b-b-san-gregorio-magno`
- **città:** San Gregorio Magno
- **indirizzo:** Località Fiego, 84020 San Gregorio Magno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ada-agri-home-restaurant-e-b-b-san-gregorio-magno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11244169572128773839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ada-agri-home-restaurant-e-b-b-san-gregorio-magno.it.html

### 26. Chalet Vista Lago
- **id:** `2c7dcec9-9891-4193-a858-53e5842999f8`
- **source:** onboarding
- **slug:** `chalet-vista-lago-san-gregorio-matese`
- **città:** San Gregorio Matese
- **indirizzo:** 81010 San Gregorio Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-vista-lago-san-gregorio-matese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9846411905742733184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-vista-lago-san-gregorio-matese.it.html

### 27. Hotel Cavallino
- **id:** `849f66d7-124d-4744-a224-c36ebb3fc6b0`
- **source:** onboarding
- **slug:** `hotel-cavallino-badia-abtei`
- **città:** San Leonardo
- **indirizzo:** Str. S. Linert, 52, 39036 San Leonardo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavallino-badia-abtei
- **sito:** https://www.cavallino-altabadia.it/
- **Google Maps:** https://maps.google.com/?cid=7181009496874062780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavallino-badia-abtei.it.html

### 28. Locanda Sottobosco
- **id:** `29abadce-c747-4163-b053-0b735f247da0`
- **source:** onboarding
- **slug:** `locanda-sottobosco-aidomaggiore`
- **città:** San Leonardo
- **indirizzo:** Via dell'Ontano, 2, 09075 San Leonardo De Siete Fuentes OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sottobosco-aidomaggiore
- **sito:** http://www.locandasottobosco.com/
- **Google Maps:** https://maps.google.com/?cid=7990382725363051741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sottobosco-aidomaggiore.it.html

### 29. B & B La Ca' Di Massuc
- **id:** `379ce66d-0b73-4286-9871-7e1519e9af6a`
- **source:** onboarding
- **slug:** `b-b-la-ca-di-massuc-borgo-san-dalmazzo`
- **città:** San Lorenzo
- **indirizzo:** Fraz, c v, Strada Bassa, 12a, 12016 San Lorenzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ca-di-massuc-borgo-san-dalmazzo
- **sito:** http://b-b-la-ca-di-massuc.com.es/
- **Google Maps:** https://maps.google.com/?cid=9200689970684943230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ca-di-massuc-borgo-san-dalmazzo.it.html

### 30. Gasthof Sonne
- **id:** `7e79136f-6a6b-4ecf-87ce-5421d1036116`
- **source:** onboarding
- **slug:** `gasthof-sonne-brunico-bruneck`
- **città:** San Lorenzo
- **indirizzo:** Via Josef Renzler, 24, 39030 San Lorenzo di Sebato BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-sonne-brunico-bruneck
- **sito:** http://www.gasthof-sonne.it/
- **Google Maps:** https://maps.google.com/?cid=10010037417842024561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-sonne-brunico-bruneck.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
