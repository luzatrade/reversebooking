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

## Batch 573 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda del Barco - Tenuta Bellingeri
- **id:** `3bb4e2d5-ff2c-4a50-bdf6-6aef94344fdf`
- **source:** onboarding
- **slug:** `locanda-del-barco-tenuta-bellingeri-sant-agata-fossili`
- **città:** Sant'Agata Fossili
- **indirizzo:** Via Case Sparse, 15050 Sant'Agata Fossili AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-barco-tenuta-bellingeri-sant-agata-fossili
- **sito:** http://www.locandadelbarco.com/
- **Google Maps:** https://maps.google.com/?cid=3409871839535001691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-barco-tenuta-bellingeri-sant-agata-fossili.it.html

### 2. La Casa di Biba
- **id:** `4ec9999d-5cff-4020-b979-7f9ab4ef6904`
- **source:** onboarding
- **slug:** `la-casa-di-biba-sant-agata-sul-santerno`
- **città:** Sant'Agata sul Santerno
- **indirizzo:** Via Schiantamantello, 4, 48024 Sant'Agata sul Santerno RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-biba-sant-agata-sul-santerno
- **sito:** https://wellstay.eu/la-casa-di-biba-sant-agata-sul-santerno/
- **Google Maps:** https://maps.google.com/?cid=3027721082916699175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-biba-sant-agata-sul-santerno.it.html

### 3. Bed and Breakfast Massico - Sorrento
- **id:** `2d11e86a-c536-48e8-9006-4679c2b09a7b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-massico-sorrento-sant-agnello`
- **città:** Sant'Agnello
- **indirizzo:** Viale dei Pini, 38, 80065 Sant'Agnello NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-massico-sorrento-sant-agnello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=23325876657045455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-massico-sorrento-sant-agnello.it.html

### 4. B&B Miroca
- **id:** `5b3890d7-406c-439a-abf7-aa099f7d4a2e`
- **source:** onboarding
- **slug:** `b-b-miroca-sant-alessio-siculo`
- **città:** Sant'Alessio Siculo
- **indirizzo:** Via Consolare Valeria, 59/A, 98030 Sant'Alessio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miroca-sant-alessio-siculo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12720855224243842523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miroca-sant-alessio-siculo.it.html

### 5. Camere Santa Margherita
- **id:** `6e5043e4-77ac-4b74-b0a7-2c276af7d98e`
- **source:** onboarding
- **slug:** `camere-santa-margherita-sant-alessio-siculo`
- **città:** Sant'Alessio Siculo
- **indirizzo:** Via Santa Margherita, 8, 98030 Sant'Alessio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-santa-margherita-sant-alessio-siculo
- **sito:** http://cameresantamargherita.it/contact.html
- **Google Maps:** https://maps.google.com/?cid=4396721001530366975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-santa-margherita-sant-alessio-siculo.it.html

### 6. Elihotel
- **id:** `f8d7ace4-d21b-4450-9690-4b68b0a9311c`
- **source:** onboarding
- **slug:** `elihotel-sant-alessio-siculo`
- **città:** Sant'Alessio Siculo
- **indirizzo:** Via Lungomare, 274, 98030 Sant'Alessio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elihotel-sant-alessio-siculo
- **sito:** https://www.elihotel.it/
- **Google Maps:** https://maps.google.com/?cid=8086637655653717146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elihotel-sant-alessio-siculo.it.html

### 7. Hotel La Grotta Di Foti Santo
- **id:** `4c640d0b-8380-4735-a8fe-0af3381009aa`
- **source:** onboarding
- **slug:** `hotel-la-grotta-di-foti-santo-sant-alessio-siculo`
- **città:** Sant'Alessio Siculo
- **indirizzo:** Via Consolare Valeria, 218, 98030 Sant'Alessio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-grotta-di-foti-santo-sant-alessio-siculo
- **sito:** http://www.lagrottasantalessiosiculo.com/
- **Google Maps:** https://maps.google.com/?cid=11649983375068513859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-grotta-di-foti-santo-sant-alessio-siculo.it.html

### 8. Hotel Marabel
- **id:** `ee4c16c1-ab0d-49bd-a20f-3808cae76e60`
- **source:** onboarding
- **slug:** `hotel-marabel-sant-alessio-siculo`
- **città:** Sant'Alessio Siculo
- **indirizzo:** Via Antonio Musumeci, 29, 98030 Sant'Alessio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marabel-sant-alessio-siculo
- **sito:** http://www.hotelmarabel.it/
- **Google Maps:** https://maps.google.com/?cid=6950599800168416313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marabel-sant-alessio-siculo.it.html

### 9. Nausicaa Village
- **id:** `258987af-ba95-4aa5-927a-d9ecf42f5dc8`
- **source:** onboarding
- **slug:** `nausicaa-village-sant-andrea-apostolo-dello-ionio`
- **città:** Sant'Andrea Apostolo dello Ionio
- **indirizzo:** Viale Francesco Lucifero, 88060 Sant'Andrea Apostolo dello Ionio CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nausicaa-village-sant-andrea-apostolo-dello-ionio
- **sito:** http://www.nausicaavillage.it/
- **Google Maps:** https://maps.google.com/?cid=6307507221707533290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nausicaa-village-sant-andrea-apostolo-dello-ionio.it.html

### 10. Azienda Agrituristica La Rocca Degli Ulivi
- **id:** `68627c49-f292-40ce-b3d1-e015d8047886`
- **source:** onboarding
- **slug:** `azienda-agrituristica-la-rocca-degli-ulivi-sant-angelo-a-fasanella`
- **città:** Sant'Angelo A Fasanella
- **indirizzo:** Strada Statale 12 Loc, Volpino, 84027 Sant'Angelo A Fasanella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-la-rocca-degli-ulivi-sant-angelo-a-fasanella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14242845763523948559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-la-rocca-degli-ulivi-sant-angelo-a-fasanella.it.html

### 11. Kaliméra B&B
- **id:** `1da03049-2287-473f-a171-188379373a9b`
- **source:** onboarding
- **slug:** `kalimera-b-b-sant-angelo-a-scala`
- **città:** Sant'Angelo a Scala
- **indirizzo:** Via Malfitana, 18, 83010 Sant'Angelo a Scala AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalimera-b-b-sant-angelo-a-scala
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9899392328807400736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalimera-b-b-sant-angelo-a-scala.it.html

### 12. Vinea del Selvatico Cascina Agricola
- **id:** `47abef0e-4689-4337-80ae-d4d6babc4f24`
- **source:** onboarding
- **slug:** `vinea-del-selvatico-cascina-agricola-sant-angelo-dei-lombardi`
- **città:** Sant'Angelo dei Lombardi
- **indirizzo:** Contrada Selvatico, 83054 Sant'Angelo dei Lombardi AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vinea-del-selvatico-cascina-agricola-sant-angelo-dei-lombardi
- **sito:** https://go2stay.eu/vinea-del-selvatico-cascina-agricola-santangelo-de-lombardi/
- **Google Maps:** https://maps.google.com/?cid=6679878964815024180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vinea-del-selvatico-cascina-agricola-sant-angelo-dei-lombardi.it.html

### 13. Italian Paradiso
- **id:** `10522577-66db-4ed5-a428-8d5bc9b79489`
- **source:** onboarding
- **slug:** `italian-paradiso-asigliano-vercellese`
- **città:** Sant'Angelo Lomellina
- **indirizzo:** Via Isola Sant'Elena, 27030 Sant'Angelo Lomellina PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italian-paradiso-asigliano-vercellese
- **sito:** https://www.booking.com/searchresults.it.html?aid=334358
- **Google Maps:** https://maps.google.com/?cid=4814186924939680709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italian-paradiso-asigliano-vercellese.it.html

### 14. B&B Le Dune
- **id:** `4bea28a1-0fe1-46e2-b756-5fccd17729c0`
- **source:** onboarding
- **slug:** `b-b-le-dune-sant-anna-arresi`
- **città:** Sant'Anna Arresi
- **indirizzo:** Via Italia, 303, 09010 Sant'Anna Arresi CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-dune-sant-anna-arresi
- **sito:** http://www.ledunebedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=16122499304308719378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-dune-sant-anna-arresi.it.html

### 15. da Andrea e Raffaella
- **id:** `f83a5e45-0fbc-4159-b260-9c28de88e004`
- **source:** onboarding
- **slug:** `da-andrea-e-raffaella-sant-anna-d-alfaedo`
- **città:** Sant'Anna d'Alfaedo
- **indirizzo:** Via Maso di Cerna, 7, 37020 Sant'Anna d'Alfaedo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-andrea-e-raffaella-sant-anna-d-alfaedo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3999628493010182898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-andrea-e-raffaella-sant-anna-d-alfaedo.it.html

### 16. B&B La Corte
- **id:** `2bec2fa0-f8f0-4a46-8ca3-9fd890bee1d9`
- **source:** onboarding
- **slug:** `b-b-la-corte-sant-antimo`
- **città:** Sant'Antimo
- **indirizzo:** Via Cesare Battisti, 30, 80029 Sant'Antimo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-sant-antimo
- **sito:** http://www.bblacorte.com/
- **Google Maps:** https://maps.google.com/?cid=13482055024869510073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-sant-antimo.it.html

### 17. B&B "S'Accorru"
- **id:** `51d02c30-6dee-4891-b5e4-c8ba2b594229`
- **source:** onboarding
- **slug:** `b-b-s-accorru-sant-antioco`
- **città:** Sant'Antioco
- **indirizzo:** Via Sicilia, 17, 09017 Sant'Antioco CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-s-accorru-sant-antioco
- **sito:** https://sites.google.com/site/bbsaccorru/bb-saccorru-via-sicilia-17-santantioco-ci-sardegna
- **Google Maps:** https://maps.google.com/?cid=6950551978074075513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-s-accorru-sant-antioco.it.html

### 18. BED AND BREAKFAST IL Nido SANT'ANTIOCO
- **id:** `bf8f62b5-5486-4493-9c8c-b33e9e1b1714`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-nido-sant-antioco-sant-antioco`
- **città:** Sant'Antioco
- **indirizzo:** Via Nazionale, 110, 09017 Sant'Antioco CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-nido-sant-antioco-sant-antioco
- **sito:** http://ilnidobeb.com/
- **Google Maps:** https://maps.google.com/?cid=10211015413529954300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-nido-sant-antioco-sant-antioco.it.html

### 19. Grand Hotel La Sonrisa
- **id:** `cdeb06a6-e3ff-4f7c-a6a5-1dca21eded78`
- **source:** onboarding
- **slug:** `grand-hotel-la-sonrisa-angri`
- **città:** Sant'Antonio Abate
- **indirizzo:** Via Stabia, 500, 80057 Sant'Antonio Abate NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-la-sonrisa-angri
- **sito:** https://www.lasonrisa.it/
- **Google Maps:** https://maps.google.com/?cid=16334564537186106165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-la-sonrisa-angri.it.html

### 20. Room Sorrento
- **id:** `69a6c0f7-6b29-4240-ae2c-50698ef2c822`
- **source:** onboarding
- **slug:** `room-sorrento-sant-antonio-abate`
- **città:** Sant'Antonio Abate
- **indirizzo:** Via Roma, 119, 80057 Sant'Antonio Abate NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-sorrento-sant-antonio-abate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9227276979979439621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-sorrento-sant-antonio-abate.it.html

### 21. Il Gattopardo
- **id:** `a5dc8892-9dcf-4cfa-b57a-8a89c8584505`
- **source:** onboarding
- **slug:** `il-gattopardo-aliano`
- **città:** Sant'Arcangelo
- **indirizzo:** Via S. Di Giacomo, 9, 85037 Sant'Arcangelo PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gattopardo-aliano
- **sito:** https://www.hotelilgattopardo.com/
- **Google Maps:** https://maps.google.com/?cid=11319386609577709252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gattopardo-aliano.it.html

### 22. Benjoy Hotel
- **id:** `936f4fd7-8374-4393-b5e3-a370f120ecc8`
- **source:** onboarding
- **slug:** `benjoy-hotel-sant-arpino`
- **città:** Sant'Arpino
- **indirizzo:** Via Martiri Atellani, 6, 81030 Sant'Arpino CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/benjoy-hotel-sant-arpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7660305183737781539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/benjoy-hotel-sant-arpino.it.html

### 23. Hotel Ristorante Concorde
- **id:** `8206f039-cffc-4d75-b13b-d6a8e12925ac`
- **source:** onboarding
- **slug:** `hotel-ristorante-concorde-sant-egidio-alla-vibrata`
- **città:** Sant'Egidio alla Vibrata
- **indirizzo:** Viale J. F. Kennedy, 197, 64016 Sant'Egidio alla Vibrata TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-concorde-sant-egidio-alla-vibrata
- **sito:** https://www.hconcorde.it/
- **Google Maps:** https://maps.google.com/?cid=15667505082796758984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-concorde-sant-egidio-alla-vibrata.it.html

### 24. Hotel Scacco Rosso
- **id:** `6c79d05d-fdd0-4c7c-bc40-ce8d26466161`
- **source:** onboarding
- **slug:** `hotel-scacco-rosso-sant-egidio-alla-vibrata`
- **città:** Sant'Egidio alla Vibrata
- **indirizzo:** Via Piave, 23, 64016 Sant'Egidio alla Vibrata TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scacco-rosso-sant-egidio-alla-vibrata
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6247009785797118664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scacco-rosso-sant-egidio-alla-vibrata.it.html

### 25. B&b Le Maioliche
- **id:** `b7b6300a-a3cd-4022-979a-531d1e4f16c3`
- **source:** onboarding
- **slug:** `b-b-le-maioliche-sant-egidio-del-monte-albino`
- **città:** Sant'Egidio del Monte Albino
- **indirizzo:** Via Nazionale, 110, 84016 Sant'Egidio del Monte Albino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-maioliche-sant-egidio-del-monte-albino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7849549870455189480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-maioliche-sant-egidio-del-monte-albino.it.html

### 26. COAST TO COAST ROOMS And POOL
- **id:** `79b4368c-80ea-43eb-b94d-f631ea0edf2a`
- **source:** onboarding
- **slug:** `coast-to-coast-rooms-and-pool-sant-egidio-del-monte-albino`
- **città:** Sant'Egidio del Monte Albino
- **indirizzo:** Via Dante Alighieri, 28, 84010 Sant'Egidio del Monte Albino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/coast-to-coast-rooms-and-pool-sant-egidio-del-monte-albino
- **sito:** https://www.bbcoasttocoastsuite.com/
- **Google Maps:** https://maps.google.com/?cid=1144928569722261158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/coast-to-coast-rooms-and-pool-sant-egidio-del-monte-albino.it.html

### 27. Corte San Lorenzo
- **id:** `a88697d3-d57b-4102-a560-d2d65b5f241e`
- **source:** onboarding
- **slug:** `corte-san-lorenzo-sant-egidio-del-monte-albino`
- **città:** Sant'Egidio del Monte Albino
- **indirizzo:** Via Ugo Foscolo, 28, 84010 Sant'Egidio del Monte Albino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-san-lorenzo-sant-egidio-del-monte-albino
- **sito:** http://www.cortesanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=10304084391626334042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-san-lorenzo-sant-egidio-del-monte-albino.it.html

### 28. Motel Luna Rossa
- **id:** `b31bdc4c-1d4a-4752-a1a7-1be5de810f7e`
- **source:** onboarding
- **slug:** `motel-luna-rossa-sant-egidio-del-monte-albino`
- **città:** Sant'Egidio del Monte Albino
- **indirizzo:** Via Bosco, 6, 84010 Sant'Egidio del Monte Albino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-luna-rossa-sant-egidio-del-monte-albino
- **sito:** https://www.facebook.com/motellunarossa/
- **Google Maps:** https://maps.google.com/?cid=9006184860654039021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-luna-rossa-sant-egidio-del-monte-albino.it.html

### 29. Pianisi Albergo
- **id:** `ab6ec172-084d-417e-923d-304ca6d95a53`
- **source:** onboarding
- **slug:** `pianisi-albergo-sant-elia-a-pianisi`
- **città:** Sant'Elia a Pianisi
- **indirizzo:** Via Pilone, 20, 86048 Sant'Elia a Pianisi CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pianisi-albergo-sant-elia-a-pianisi
- **sito:** https://www.pianisialbergo.com/
- **Google Maps:** https://maps.google.com/?cid=12435400728802610611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pianisi-albergo-sant-elia-a-pianisi.it.html

### 30. Hotel Sant'Elia
- **id:** `02d9b8d0-9e9a-4d26-bab6-61242a24c5a6`
- **source:** onboarding
- **slug:** `hotel-sant-elia-sant-elia-fiumerapido`
- **città:** Sant'Elia Fiumerapido
- **indirizzo:** Via Pezzogrande, 798, 03049 Sant'Elia Fiumerapido FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-elia-sant-elia-fiumerapido
- **sito:** http://www.hotelsantelia.it/
- **Google Maps:** https://maps.google.com/?cid=3198266772769355444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-elia-sant-elia-fiumerapido.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
