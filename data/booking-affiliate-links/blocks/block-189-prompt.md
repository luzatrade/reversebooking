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

## Batch 189 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Corte dei Ciliegi
- **id:** `91c6bb44-f2f2-449c-bbe4-c98436a56f08`
- **source:** onboarding
- **slug:** `agriturismo-la-corte-dei-ciliegi-bondone`
- **città:** Bondone
- **indirizzo:** strada di Mur, 10, 38100 Vigolo Baselga TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-corte-dei-ciliegi-bondone
- **sito:** https://cortedeiciliegi.it/
- **Google Maps:** https://maps.google.com/?cid=7769207647551391331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-corte-dei-ciliegi-bondone.it.html

### 2. Agriturismo malga candriai
- **id:** `6cb915f7-7672-475d-9cd2-b9b02ffeb913`
- **source:** onboarding
- **slug:** `agriturismo-malga-candriai-bondone`
- **città:** Bondone
- **indirizzo:** Str. di Candriai, 2, 38123 Candriai TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-malga-candriai-bondone
- **sito:** https://sites.google.com/site/aziendaagricoladanilafrizzi/?fbclid=PAAaZy9zZJT2twJvoCRnDBQ4cpA-EdJP5eyq52V-_wizB5_xlyEaDhXo3ZSjU
- **Google Maps:** https://maps.google.com/?cid=14162085135140562378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-malga-candriai-bondone.it.html

### 3. Albergo - Bar - Ristorante Alpina Bondone
- **id:** `c3372fb4-ee8c-4075-9988-4e6b7d05ff29`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-alpina-bondone-bondone`
- **città:** Bondone
- **indirizzo:** Via Giuseppe Giusti, 28, 38080 Bondone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-alpina-bondone-bondone
- **sito:** http://www.albergoalpinabondone.it/
- **Google Maps:** https://maps.google.com/?cid=12185765440328370980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-alpina-bondone-bondone.it.html

### 4. Bed & Breakfast - Chalet Nicolussi
- **id:** `40842c29-9deb-4c7a-b1c3-a118783655f2`
- **source:** onboarding
- **slug:** `bed-breakfast-chalet-nicolussi-bondone`
- **città:** Bondone
- **indirizzo:** Strada di Vason, 78, 38123 Monte, TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-chalet-nicolussi-bondone
- **sito:** http://www.sportnicolussi.it/
- **Google Maps:** https://maps.google.com/?cid=16001089257883537881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-chalet-nicolussi-bondone.it.html

### 5. Chalet Caminetto
- **id:** `211deb94-b4b0-43da-a21c-5c2d14cabdd0`
- **source:** onboarding
- **slug:** `chalet-caminetto-bondone`
- **città:** Bondone
- **indirizzo:** Strada di Vason, 139, 38123 Vason TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-caminetto-bondone
- **sito:** http://www.chaletcaminetto.it/
- **Google Maps:** https://maps.google.com/?cid=11376757064466793745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-caminetto-bondone.it.html

### 6. Club Hotel Zodiaco & Residence Orizzonte
- **id:** `6fbf2102-2d10-41b5-a2fa-ac3520fb709f`
- **source:** onboarding
- **slug:** `club-hotel-zodiaco-residence-orizzonte-bondone`
- **città:** Bondone
- **indirizzo:** Strada di Vaneze, 23/24 Fraz. VANEZE, I, 38123 Monte Bondone, TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-hotel-zodiaco-residence-orizzonte-bondone
- **sito:** https://www.hotelzodiacoski.it/
- **Google Maps:** https://maps.google.com/?cid=6207710255586473241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-hotel-zodiaco-residence-orizzonte-bondone.it.html

### 7. Idroblu
- **id:** `06afc35f-eba8-44ff-a8c8-1bc601edbe29`
- **source:** onboarding
- **slug:** `idroblu-bondone`
- **città:** Bondone
- **indirizzo:** Via G. Verdi, 17, 38080 Bondone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idroblu-bondone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12536047685439959732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idroblu-bondone.it.html

### 8. Residence Cielo Aperto
- **id:** `61bb39b7-9e5a-4156-9504-9770443a31a1`
- **source:** onboarding
- **slug:** `residence-cielo-aperto-bondone`
- **città:** Bondone
- **indirizzo:** Strada di Vason, 117, 38040 Vason TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-cielo-aperto-bondone
- **sito:** http://www.residencecieloaperto.it/
- **Google Maps:** https://maps.google.com/?cid=7598760677444309436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-cielo-aperto-bondone.it.html

### 9. La Vigna - Restaurant & Hotel
- **id:** `8a76e3c2-1175-4c7b-b064-b1c1c6b559f4`
- **source:** onboarding
- **slug:** `la-vigna-restaurant-hotel-bonea`
- **città:** Bonea
- **indirizzo:** Via Vignale, 11, 82013 Bonea BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigna-restaurant-hotel-bonea
- **sito:** https://www.lavignabonea.it/
- **Google Maps:** https://maps.google.com/?cid=14625071063787229706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigna-restaurant-hotel-bonea.it.html

### 10. Agriturismo Torre di Magliano
- **id:** `58b5c506-87d4-4534-8489-723236199a0f`
- **source:** onboarding
- **slug:** `agriturismo-torre-di-magliano-bonefro`
- **città:** Bonefro
- **indirizzo:** 86047, Provincia di Campobasso, Contrada Torre Magliano, snc, 86047 Santa Croce di Magliano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torre-di-magliano-bonefro
- **sito:** https://m.facebook.com/AgriturismoTorreMagliano/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=2119636828090307046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torre-di-magliano-bonefro.it.html

### 11. Dimora Donna Dora
- **id:** `196956e1-caba-47bc-973e-b23043313ccf`
- **source:** onboarding
- **slug:** `dimora-donna-dora-bonefro`
- **città:** Bonefro
- **indirizzo:** Strada Porta S. Martino, 14, 86046 San Martino in Pensilis CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-donna-dora-bonefro
- **sito:** http://www.dimoradonnadora.it/
- **Google Maps:** https://maps.google.com/?cid=8528929612384974619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-donna-dora-bonefro.it.html

### 12. Hotel SantoIanni
- **id:** `735421cc-9fd5-4f7b-8718-7025ab7ae652`
- **source:** onboarding
- **slug:** `hotel-santoianni-bonefro`
- **città:** Bonefro
- **indirizzo:** Via Tremiti, 2, 86046 San Martino in Pensilis CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santoianni-bonefro
- **sito:** http://www.hotelsantoianni.it/
- **Google Maps:** https://maps.google.com/?cid=10913968910955314601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santoianni-bonefro.it.html

### 13. I Casali di Colle Monte - Agriturismo in Molise
- **id:** `dd9a42ee-88f5-4c12-8ef4-3d454e5d38f4`
- **source:** onboarding
- **slug:** `i-casali-di-colle-monte-agriturismo-in-molise-bonefro`
- **città:** Bonefro
- **indirizzo:** Contrada Colle Monte, 1, 86040 San Giuliano di Puglia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-casali-di-colle-monte-agriturismo-in-molise-bonefro
- **sito:** https://icasalidicollemonte.it/
- **Google Maps:** https://maps.google.com/?cid=2908444661172370072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-casali-di-colle-monte-agriturismo-in-molise-bonefro.it.html

### 14. La Locanda del Buongustaio
- **id:** `9dbaee56-0196-43c0-a281-5d03dc92682d`
- **source:** onboarding
- **slug:** `la-locanda-del-buongustaio-bonefro`
- **città:** Bonefro
- **indirizzo:** Via Piè la Terra, 32, 86041 Bonefro CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-buongustaio-bonefro
- **sito:** http://www.locandalalli.it/
- **Google Maps:** https://maps.google.com/?cid=14304880807453158490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-buongustaio-bonefro.it.html

### 15. Residenza bonefrana
- **id:** `abe72b71-b8e6-4524-b3bc-4002db0c3e34`
- **source:** onboarding
- **slug:** `residenza-bonefrana-bonefro`
- **città:** Bonefro
- **indirizzo:** SP63, 166, 86041 Bonefro CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-bonefrana-bonefro
- **sito:** http://www.residenzabonefrana.it/
- **Google Maps:** https://maps.google.com/?cid=5546152980295008012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-bonefrana-bonefro.it.html

### 16. Cascina Farisengo: agriturismo e location matrimoni ed eventi
- **id:** `ba3106c7-106f-49cd-bab3-d9fce5d5a8c9`
- **source:** onboarding
- **slug:** `cascina-farisengo-agriturismo-e-location-matrimo-bonemerse`
- **città:** Bonemerse
- **indirizzo:** Via Farisengo, 2, 26040 Bonemerse CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-farisengo-agriturismo-e-location-matrimo-bonemerse
- **sito:** https://cascinafarisengo.it/
- **Google Maps:** https://maps.google.com/?cid=16263913698372817898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-farisengo-agriturismo-e-location-matrimo-bonemerse.it.html

### 17. Motel Circuit drive
- **id:** `dfc879f3-75e9-4479-b17c-851bfe30096f`
- **source:** onboarding
- **slug:** `motel-circuit-drive-bonemerse`
- **città:** Bonemerse
- **indirizzo:** Via Giuseppina, 19/20, 26042 Cingia De' Botti CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-circuit-drive-bonemerse
- **sito:** https://www.motelcircuitdrive.com/
- **Google Maps:** https://maps.google.com/?cid=4634810521844912329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-circuit-drive-bonemerse.it.html

### 18. Antigua Residence
- **id:** `5714207e-5c2d-40b0-a814-0f53e9531ce3`
- **source:** onboarding
- **slug:** `antigua-residence-bonifati`
- **città:** Bonifati
- **indirizzo:** Via Paneduro, 87020 Bonifati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antigua-residence-bonifati
- **sito:** http://www.residenceantigua.com/
- **Google Maps:** https://maps.google.com/?cid=1362150074525405891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antigua-residence-bonifati.it.html

### 19. Hotel Club Residence Martinica
- **id:** `0dae6d16-f915-460e-b211-9cdc59026920`
- **source:** onboarding
- **slug:** `hotel-club-residence-martinica-bonifati`
- **città:** Bonifati
- **indirizzo:** Contrada Paneduro, 87020 Cittadella del Capo, Bonifati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-residence-martinica-bonifati
- **sito:** http://www.clubmartinica.com/
- **Google Maps:** https://maps.google.com/?cid=4543048516493486362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-residence-martinica-bonifati.it.html

### 20. Hotel Nettuno Palace
- **id:** `c7a9a8f5-0395-480a-a789-9cfe360ae9f2`
- **source:** onboarding
- **slug:** `hotel-nettuno-palace-bonifati`
- **città:** Bonifati
- **indirizzo:** Via Gioacchino Greco, 87021 Marina di Belvedere CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nettuno-palace-bonifati
- **sito:** https://www.mghotel.it/struttura/nettuno-palace/
- **Google Maps:** https://maps.google.com/?cid=10682244298739985973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nettuno-palace-bonifati.it.html

### 21. Hotel Svizzero
- **id:** `a81fdd5e-4824-4e31-9b05-d24153c2b55c`
- **source:** onboarding
- **slug:** `hotel-svizzero-bonifati`
- **città:** Bonifati
- **indirizzo:** Via Alcide De Gasperi, 12, 87020 Sangineto Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-svizzero-bonifati
- **sito:** http://www.hotelsvizzero.it/
- **Google Maps:** https://maps.google.com/?cid=12702230046343087993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-svizzero-bonifati.it.html

### 22. Palazzo del Capo
- **id:** `bfd86589-1d64-4d04-a5ac-008e6531dceb`
- **source:** onboarding
- **slug:** `palazzo-del-capo-bonifati`
- **città:** Bonifati
- **indirizzo:** Via Cristoforo Colombo, 5, 87020 Cittadella del Capo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-capo-bonifati
- **sito:** https://www.palazzodelcapo.com/
- **Google Maps:** https://maps.google.com/?cid=4595998075269963574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-capo-bonifati.it.html

### 23. Agriturismo Il Borgo
- **id:** `047b93d3-6555-45b0-8990-b0ce5af6bc5a`
- **source:** onboarding
- **slug:** `agriturismo-il-borgo-bonito`
- **città:** Bonito
- **indirizzo:** SS303, 83036 Arenara AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-borgo-bonito
- **sito:** http://agriturismo-il-borgo.org.es/
- **Google Maps:** https://maps.google.com/?cid=5330896171895595245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-borgo-bonito.it.html

### 24. Bonito B&B
- **id:** `c6695f12-89df-46f7-bada-c54feba94199`
- **source:** onboarding
- **slug:** `bonito-b-b-bonito`
- **città:** Bonito
- **indirizzo:** Via Vespucci, 18, 83032 Bonito AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bonito-b-b-bonito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14095266790968168523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bonito-b-b-bonito.it.html

### 25. B&B Monte Arana di Fernanda Puggioni
- **id:** `cc397b8d-d164-4949-b469-0c4c083f9ada`
- **source:** onboarding
- **slug:** `b-b-monte-arana-di-fernanda-puggioni-bonnanaro`
- **città:** Bonnanaro
- **indirizzo:** Via Monte Arana, 16, 07043 Bonnanaro SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monte-arana-di-fernanda-puggioni-bonnanaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14541658111174706474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monte-arana-di-fernanda-puggioni-bonnanaro.it.html

### 26. Azienda Agricola Serranello
- **id:** `628da15b-9061-4e4d-a9a0-cc0853b38799`
- **source:** onboarding
- **slug:** `azienda-agricola-serranello-bono`
- **città:** Bono
- **indirizzo:** Via Cesare Battisti, 26A, 07011 Bono SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-serranello-bono
- **sito:** http://www.serranello.it/
- **Google Maps:** https://maps.google.com/?cid=13279377192040719840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-serranello-bono.it.html

### 27. B&B Medeles
- **id:** `920d81ae-c499-47ad-95ac-33d16f1f7cbe`
- **source:** onboarding
- **slug:** `b-b-medeles-bono`
- **città:** Bono
- **indirizzo:** Via Ogliastra, 2, 07011 Bono SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-medeles-bono
- **sito:** https://bebmedeles.it/
- **Google Maps:** https://maps.google.com/?cid=646724063612127908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-medeles-bono.it.html

### 28. Hotel Ristorante Le Tre Rose
- **id:** `8a799080-2b5f-4f13-ab1e-6d1aa0323128`
- **source:** onboarding
- **slug:** `hotel-ristorante-le-tre-rose-bono`
- **città:** Bono
- **indirizzo:** Via Aldo Moro, 07011 Bono SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-le-tre-rose-bono
- **sito:** https://www.letrerose.it/
- **Google Maps:** https://maps.google.com/?cid=6832145083274439979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-le-tre-rose-bono.it.html

### 29. Le Ortensie
- **id:** `c4da43ad-9bcc-44ec-a912-029408c85354`
- **source:** onboarding
- **slug:** `le-ortensie-bono`
- **città:** Bono
- **indirizzo:** Via Giosuè Carducci, 17, 07011 Bono SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ortensie-bono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1249205234178377871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ortensie-bono.it.html

### 30. Sanctuary Armony
- **id:** `10ee68a0-f638-49ea-961a-7f7aada6b9ae`
- **source:** onboarding
- **slug:** `sanctuary-armony-bono`
- **città:** Bono
- **indirizzo:** Via Parrocchia, 29, 07011 Bono SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sanctuary-armony-bono
- **sito:** http://sanctuaryarmony.com/
- **Google Maps:** https://maps.google.com/?cid=7050118930897372581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sanctuary-armony-bono.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
