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

## Batch 453 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Lake Como Hostel La Primula, Menaggio
- **id:** `59b8d953-a289-41d7-8b90-45ed13a01b17`
- **source:** onboarding
- **slug:** `lake-como-hostel-la-primula-menaggio-menaggio`
- **città:** Menaggio
- **indirizzo:** Via IV Novembre, 106, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-como-hostel-la-primula-menaggio-menaggio
- **sito:** http://www.lakecomohostel.com/
- **Google Maps:** https://maps.google.com/?cid=18328949254572855613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-como-hostel-la-primula-menaggio-menaggio.it.html

### 2. Albergo Ristorante La Pernice Rossa
- **id:** `9307de7b-9f33-4d7f-b122-eab43f9eec39`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pernice-rossa-menconico`
- **città:** Menconico
- **indirizzo:** Località Roncassi, 27050, 27050 Menconico PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pernice-rossa-menconico
- **sito:** http://www.lapernicerossa.com/
- **Google Maps:** https://maps.google.com/?cid=1122389660593034919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pernice-rossa-menconico.it.html

### 3. Ca' da Cardella
- **id:** `bbb2112d-2c8e-46bb-80e6-82e08afdedf0`
- **source:** onboarding
- **slug:** `ca-da-cardella-mendatica`
- **città:** Mendatica
- **indirizzo:** Via Giardino, 10 bis, 18025 Mendatica IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-da-cardella-mendatica
- **sito:** https://www.rifugiocardella.com/
- **Google Maps:** https://maps.google.com/?cid=11779747142380426403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-da-cardella-mendatica.it.html

### 4. Dimora SIQU
- **id:** `7cdc3945-b7e7-470b-a0c5-4471e2bcc689`
- **source:** onboarding
- **slug:** `dimora-siqu-contessa-entellina`
- **città:** Menfi
- **indirizzo:** Via Camillo Benso Conte di Cavour, 60, 92013 Menfi AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-siqu-contessa-entellina
- **sito:** https://www.dimorasiqu.com/
- **Google Maps:** https://maps.google.com/?cid=3176560623314699457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-siqu-contessa-entellina.it.html

### 5. Marigiò Menfi
- **id:** `78db95ee-2d51-45de-8378-6155656c5537`
- **source:** onboarding
- **slug:** `marigio-menfi-contessa-entellina`
- **città:** Menfi
- **indirizzo:** Via Palermo, 8, 92013 Menfi AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marigio-menfi-contessa-entellina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3103741922284412629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marigio-menfi-contessa-entellina.it.html

### 6. Villa Salisà - Hotel Lido Fiori - Menfi
- **id:** `21ff90d7-11e9-4ead-af19-f86f0d213c45`
- **source:** onboarding
- **slug:** `villa-salisa-hotel-lido-fiori-menfi-contessa-entellina`
- **città:** Menfi
- **indirizzo:** Via Dei Salici, n. 10, 92013 Menfi AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-salisa-hotel-lido-fiori-menfi-contessa-entellina
- **sito:** https://villasalisa.com/
- **Google Maps:** https://maps.google.com/?cid=14700781058763970633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-salisa-hotel-lido-fiori-menfi-contessa-entellina.it.html

### 7. B&B Cityhotel Aster
- **id:** `9955a0fe-c4ab-4a46-9123-86c2763630cc`
- **source:** onboarding
- **slug:** `b-b-cityhotel-aster-merano`
- **città:** Merano
- **indirizzo:** Via Dante, 40, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cityhotel-aster-merano
- **sito:** http://www.hotelaster.com/
- **Google Maps:** https://maps.google.com/?cid=11450408726700368213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cityhotel-aster-merano.it.html

### 8. Boutique & Design Hotel ImperialArt
- **id:** `72c2138a-e5a4-4645-ac5d-b4507e1d1810`
- **source:** onboarding
- **slug:** `boutique-design-hotel-imperialart-merano`
- **città:** Merano
- **indirizzo:** C.so della Libertà, 110, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-design-hotel-imperialart-merano
- **sito:** http://www.imperialart.it/
- **Google Maps:** https://maps.google.com/?cid=4158466717496874890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-design-hotel-imperialart-merano.it.html

### 9. City Hotel Merano
- **id:** `c098476c-39ff-4685-85c1-13bfc72fd001`
- **source:** onboarding
- **slug:** `city-hotel-merano-merano`
- **città:** Merano
- **indirizzo:** Via Mainardo 41 (Parking:, Via degli Alpini, 23, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-hotel-merano-merano
- **sito:** https://www.hotelsmerano.it/city-hotel-merano
- **Google Maps:** https://maps.google.com/?cid=3786132185990653188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-hotel-merano-merano.it.html

### 10. Garni Villa Betty
- **id:** `7f0e30d7-20c1-42a0-ae09-9fe87d1e9cb1`
- **source:** onboarding
- **slug:** `garni-villa-betty-merano`
- **città:** Merano
- **indirizzo:** Via Petrarca, 51, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-villa-betty-merano
- **sito:** https://www.villemerano.com/
- **Google Maps:** https://maps.google.com/?cid=16652249378731829508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-villa-betty-merano.it.html

### 11. Grand Hotel Bellevue
- **id:** `302b2d3e-a4fd-4c14-b8bb-16b7cebfa88b`
- **source:** onboarding
- **slug:** `grand-hotel-bellevue-merano`
- **città:** Merano
- **indirizzo:** C.so della Libertà, 194, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-bellevue-merano
- **sito:** http://www.hotel-bellevue-meran.it/
- **Google Maps:** https://maps.google.com/?cid=14857990257369614249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-bellevue-merano.it.html

### 12. Hotel Angelica
- **id:** `4809825b-d16f-41cf-99c1-2da835e4775f`
- **source:** onboarding
- **slug:** `hotel-angelica-merano`
- **città:** Merano
- **indirizzo:** Via Scena, 36, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-angelica-merano
- **sito:** http://www.hotel-angelica.com/
- **Google Maps:** https://maps.google.com/?cid=9317114288335492021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-angelica-merano.it.html

### 13. Hotel Aurora
- **id:** `4449e71d-9171-48b2-8eba-96ab77ca1720`
- **source:** onboarding
- **slug:** `hotel-aurora-merano`
- **città:** Merano
- **indirizzo:** Passeggiata Lungo Passirio, 38, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-merano
- **sito:** http://www.hotel-aurora-meran.com/
- **Google Maps:** https://maps.google.com/?cid=9627318262848563412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-merano.it.html

### 14. Hotel Brunner - Merano
- **id:** `17d49555-de60-4228-b740-b979e126a229`
- **source:** onboarding
- **slug:** `hotel-brunner-merano-merano`
- **città:** Merano
- **indirizzo:** Via Giuseppe Verdi, 31/A, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brunner-merano-merano
- **sito:** https://www.hotel-brunner.it/
- **Google Maps:** https://maps.google.com/?cid=700359315938919557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brunner-merano-merano.it.html

### 15. Hotel Europa Splendid
- **id:** `27f0e108-26ce-485f-88f4-3656b60fdd6a`
- **source:** onboarding
- **slug:** `hotel-europa-splendid-merano`
- **città:** Merano
- **indirizzo:** C.so della Libertà, 178, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-splendid-merano
- **sito:** https://www.europa-splendid.com/it/
- **Google Maps:** https://maps.google.com/?cid=14639675038906688767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-splendid-merano.it.html

### 16. Hotel Garni Zima
- **id:** `a6fa8b8c-26c1-40e6-85b9-0a38e3ea4ee1`
- **source:** onboarding
- **slug:** `hotel-garni-zima-merano`
- **città:** Merano
- **indirizzo:** Via Winkel, 83, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-zima-merano
- **sito:** http://www.hotelzima.com//?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=13458009974036895360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-zima-merano.it.html

### 17. Hotel Maximilian
- **id:** `8d59614e-8b44-4f90-97a4-e03988426d4d`
- **source:** onboarding
- **slug:** `hotel-maximilian-merano`
- **città:** Merano
- **indirizzo:** Via Castel Gatto, 3, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maximilian-merano
- **sito:** http://www.hotel-maximilian.it/
- **Google Maps:** https://maps.google.com/?cid=13065371889413589174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maximilian-merano.it.html

### 18. Hotel Meranerhof
- **id:** `9dd9f521-66eb-4022-9780-42695f73ece8`
- **source:** onboarding
- **slug:** `hotel-meranerhof-merano`
- **città:** Merano
- **indirizzo:** Via A. Manzoni, 1, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meranerhof-merano
- **sito:** https://www.meranerhof.com/
- **Google Maps:** https://maps.google.com/?cid=5334129465109761855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meranerhof-merano.it.html

### 19. Hotel Ristorante Pizzeria Cavallino - S' Rössl
- **id:** `539b39d0-c273-47c9-829e-295ee077e201`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-cavallino-s-rossl-merano`
- **città:** Merano
- **indirizzo:** Via delle Palade, 105, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-cavallino-s-rossl-merano
- **sito:** https://www.cavallino.bz/it/
- **Google Maps:** https://maps.google.com/?cid=5494030926823972133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-cavallino-s-rossl-merano.it.html

### 20. Hotel Schönbrunn
- **id:** `a842d79f-540d-45d8-ba20-996419b67e2f`
- **source:** onboarding
- **slug:** `hotel-schonbrunn-merano`
- **città:** Merano
- **indirizzo:** Via Josef-Mayr-Nusser, 29, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-schonbrunn-merano
- **sito:** http://www.schoenbrunn.it/
- **Google Maps:** https://maps.google.com/?cid=9569360575980210461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-schonbrunn-merano.it.html

### 21. Hotel Sittnerhof Meran
- **id:** `a90fc5d9-7392-441c-8d29-ca829e46cef0`
- **source:** onboarding
- **slug:** `hotel-sittnerhof-meran-merano`
- **città:** Merano
- **indirizzo:** Giuseppe-Verdi-Straße, 58, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sittnerhof-meran-merano
- **sito:** https://www.sittnerhof.it/index.php?utm_source=googlemybusiness&utm_medium=organic&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=15341210949295539272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sittnerhof-meran-merano.it.html

### 22. Hotel Terme Merano
- **id:** `cac29830-1eea-4bae-b1ce-13d29682e97c`
- **source:** onboarding
- **slug:** `hotel-terme-merano-merano`
- **città:** Merano
- **indirizzo:** Piazza Terme, 1, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-merano-merano
- **sito:** http://www.hoteltermemerano.it/
- **Google Maps:** https://maps.google.com/?cid=4631855308335968659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-merano-merano.it.html

### 23. Hotel Villa Westend
- **id:** `e4fc31e2-5198-44c0-9c27-a50099ac1a4a`
- **source:** onboarding
- **slug:** `hotel-villa-westend-merano`
- **città:** Merano
- **indirizzo:** Via Josef Speckbacher, 9, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-westend-merano
- **sito:** http://www.westend.it/
- **Google Maps:** https://maps.google.com/?cid=12156765978266602836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-westend-merano.it.html

### 24. Manzoni Rooms
- **id:** `125f5d64-d619-4bdc-9387-dea2ac092bed`
- **source:** onboarding
- **slug:** `manzoni-rooms-merano`
- **città:** Merano
- **indirizzo:** -Manzoni-Straße, Via A. Manzoni, 41, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manzoni-rooms-merano
- **sito:** https://www.rosengartenbz.com/
- **Google Maps:** https://maps.google.com/?cid=15555470360924618082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manzoni-rooms-merano.it.html

### 25. Pensione Planta
- **id:** `4aaef4e6-078e-49f5-9096-35a1996c4afb`
- **source:** onboarding
- **slug:** `pensione-planta-merano`
- **città:** Merano
- **indirizzo:** Via Hasler, 9, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-planta-merano
- **sito:** http://www.pensionplanta.com/
- **Google Maps:** https://maps.google.com/?cid=5615100059568317700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-planta-merano.it.html

### 26. Pensione Verdorfer
- **id:** `f4d705c6-70e6-48fe-8c40-e83ae40612f5`
- **source:** onboarding
- **slug:** `pensione-verdorfer-merano`
- **città:** Merano
- **indirizzo:** Via Scena, 47, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-verdorfer-merano
- **sito:** http://www.hotel-verdorfer.it/
- **Google Maps:** https://maps.google.com/?cid=359987321725445269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-verdorfer-merano.it.html

### 27. Villa Bavaria & Residenz Palma
- **id:** `f328cc7f-6fec-4eb9-83b7-66abccda0761`
- **source:** onboarding
- **slug:** `villa-bavaria-residenz-palma-merano`
- **città:** Merano
- **indirizzo:** Via Salita Alla Chiesa, 15, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bavaria-residenz-palma-merano
- **sito:** https://www.bavaria.it/
- **Google Maps:** https://maps.google.com/?cid=2888732975476564476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bavaria-residenz-palma-merano.it.html

### 28. Windsor Merano Hotel & Suites
- **id:** `8fbccd7f-4a80-4bbe-938b-82251c3e8c21`
- **source:** onboarding
- **slug:** `windsor-merano-hotel-suites-merano`
- **città:** Merano
- **indirizzo:** Via Rezia, 2, 39012 Merano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/windsor-merano-hotel-suites-merano
- **sito:** https://www.windsormerano.com/
- **Google Maps:** https://maps.google.com/?cid=1247756907169461741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/windsor-merano-hotel-suites-merano.it.html

### 29. Cascina Vedu
- **id:** `c16b7116-0d96-44f4-83c7-1aba4acf83b6`
- **source:** onboarding
- **slug:** `cascina-vedu-merate`
- **città:** Merate
- **indirizzo:** Via Salvador Allende, 10, 23807 Merate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-vedu-merate
- **sito:** https://italyit.cyou/cascina-vedu-dh7f50
- **Google Maps:** https://maps.google.com/?cid=4116173565693054426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-vedu-merate.it.html

### 30. Melas Hotel
- **id:** `ecfb44dd-2d07-4330-add9-0ae47d201add`
- **source:** onboarding
- **slug:** `melas-hotel-aicurzio`
- **città:** Merate
- **indirizzo:** Via Bergamo, 37, 23807 Merate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/melas-hotel-aicurzio
- **sito:** http://www.melashotel.it/
- **Google Maps:** https://maps.google.com/?cid=14181196251620940483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/melas-hotel-aicurzio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
