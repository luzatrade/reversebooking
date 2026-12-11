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

## Batch 273 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Alloggi Villa Rosa
- **id:** `61b899f4-a0d1-4c6c-bfc8-fba77e251441`
- **source:** onboarding
- **slug:** `alloggi-villa-rosa-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Via Baratella, 15, 35012 Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-villa-rosa-camposampiero
- **sito:** http://www.alloggivillarosa.it/
- **Google Maps:** https://maps.google.com/?cid=8809435794585876357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-villa-rosa-camposampiero.it.html

### 2. Ca' Boin Bed & Breakfast
- **id:** `21d10cfc-519c-4ef0-aedc-ebeec974ea8d`
- **source:** onboarding
- **slug:** `ca-boin-bed-breakfast-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Via dei Piazzotti, 29, 31030 Albaredo di Vedelago TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-boin-bed-breakfast-camposampiero
- **sito:** http://www.caboin.it/
- **Google Maps:** https://maps.google.com/?cid=7998170423714665587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-boin-bed-breakfast-camposampiero.it.html

### 3. Eudaimonia Apartments Fratte
- **id:** `8d2db1c6-d9d7-467e-baf7-c4d9b9206262`
- **source:** onboarding
- **slug:** `eudaimonia-apartments-fratte-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Via Ghiacciaia, 69, 35010 Fratte PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eudaimonia-apartments-fratte-camposampiero
- **sito:** https://www.eudaimoniafr.com/
- **Google Maps:** https://maps.google.com/?cid=558239508934953467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eudaimonia-apartments-fratte-camposampiero.it.html

### 4. Hotel "Al Pino Verde"
- **id:** `c8784996-6ead-4dbb-be56-e63652404b33`
- **source:** onboarding
- **slug:** `hotel-al-pino-verde-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Via Borgo Padova, 114, 35012 Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-pino-verde-camposampiero
- **sito:** http://www.hotelalpinoverde.it/
- **Google Maps:** https://maps.google.com/?cid=276549051315745054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-pino-verde-camposampiero.it.html

### 5. Hotel San Paolo
- **id:** `35ef56eb-0484-4d89-b034-02404331eb46`
- **source:** onboarding
- **slug:** `hotel-san-paolo-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Via Borgo Padova, 5, 35012 Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-paolo-camposampiero
- **sito:** http://www.hotelsan-paolo.it/
- **Google Maps:** https://maps.google.com/?cid=7475962965147595692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-paolo-camposampiero.it.html

### 6. B&B Mon Rêve - Camposano (Na)
- **id:** `c993790f-bd8a-46fe-a7d4-5d579e1364bf`
- **source:** onboarding
- **slug:** `b-b-mon-reve-camposano-na-camposano`
- **città:** Camposano
- **indirizzo:** Via Madonnella, 52, 80030 Camposano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mon-reve-camposano-na-camposano
- **sito:** https://monrevemm.wixsite.com/monreve
- **Google Maps:** https://maps.google.com/?cid=15275767680722429088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mon-reve-camposano-na-camposano.it.html

### 7. Casa signorile Marianna
- **id:** `fea7c9ee-8f58-438c-a9c2-191a3751b516`
- **source:** onboarding
- **slug:** `casa-signorile-marianna-camposano`
- **città:** Camposano
- **indirizzo:** Via Francesco Siciliano, 80030 Camposano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-signorile-marianna-camposano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1010899240735223546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-signorile-marianna-camposano.it.html

### 8. Dubai Village
- **id:** `179352b8-ea3f-4776-85b8-3aabf82a9d0c`
- **source:** onboarding
- **slug:** `dubai-village-camposano`
- **città:** Camposano
- **indirizzo:** Via Dubai, 1, 80030 Camposano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dubai-village-camposano
- **sito:** http://www.dubaivillage.it/
- **Google Maps:** https://maps.google.com/?cid=6154940121643567134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dubai-village-camposano.it.html

### 9. Michela Home
- **id:** `ebe79f5a-b6fd-4515-8378-3b248f7cdcb1`
- **source:** onboarding
- **slug:** `michela-home-camposano`
- **città:** Camposano
- **indirizzo:** Via Salvatore di Giacomo, 15, 80030 Camposano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/michela-home-camposano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2882164881313239217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/michela-home-camposano.it.html

### 10. Aden B&B
- **id:** `97f88ea5-2813-4d74-b3f9-5b153baf78ed`
- **source:** onboarding
- **slug:** `aden-b-b-camposanto`
- **città:** Camposanto
- **indirizzo:** Via San Cristoforo, 59D, 40017 San Matteo della Decima BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aden-b-b-camposanto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12149215120401506695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aden-b-b-camposanto.it.html

### 11. Agriturismo Le Gazze
- **id:** `8491eaea-acea-4d59-b518-7c4c4ece451d`
- **source:** onboarding
- **slug:** `agriturismo-le-gazze-camposanto`
- **città:** Camposanto
- **indirizzo:** Via Gorzano, 4, 41031 Camposanto MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-gazze-camposanto
- **sito:** https://www.agriturismolegazze.it/
- **Google Maps:** https://maps.google.com/?cid=14293741325293167052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-gazze-camposanto.it.html

### 12. Hotel Nido dell'Aquila
- **id:** `e857e693-ff27-4b33-ae1d-fe60efa0ad2a`
- **source:** onboarding
- **slug:** `hotel-nido-dell-aquila-campotosto`
- **città:** Campotosto
- **indirizzo:** Località Fonte Cerreto, 67100 Assergi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nido-dell-aquila-campotosto
- **sito:** https://www.nidodellaquila.aq.it/
- **Google Maps:** https://maps.google.com/?cid=18412160444687437825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nido-dell-aquila-campotosto.it.html

### 13. La Fontana
- **id:** `674722d4-4349-47c1-bdf3-e8e92ac614ea`
- **source:** onboarding
- **slug:** `la-fontana-campotosto`
- **città:** Campotosto
- **indirizzo:** Codice CIN IT067034C18M5KJ6UD, Via Casarine, 9, 64047 Intermesoli TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fontana-campotosto
- **sito:** http://www.lafontana-bb.it/
- **Google Maps:** https://maps.google.com/?cid=5877561146640993579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fontana-campotosto.it.html

### 14. La Valle del Gran Sasso Hotel - Residence
- **id:** `18670f13-d023-473b-8c7b-0648395e2166`
- **source:** onboarding
- **slug:** `la-valle-del-gran-sasso-hotel-residence-campotosto`
- **città:** Campotosto
- **indirizzo:** SS17bis, 67100 Assergi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-del-gran-sasso-hotel-residence-campotosto
- **sito:** http://www.lavalledelgransasso.it/
- **Google Maps:** https://maps.google.com/?cid=13127920387500791367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-del-gran-sasso-hotel-residence-campotosto.it.html

### 15. Locanda Mausonium
- **id:** `74c4159d-7933-4a88-9dcb-68b822a4cd9a`
- **source:** onboarding
- **slug:** `locanda-mausonium-campotosto`
- **città:** Campotosto
- **indirizzo:** Via Lecco, 26, 67013 Mascioni AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-mausonium-campotosto
- **sito:** http://www.mausonium.it/
- **Google Maps:** https://maps.google.com/?cid=6323833745067685315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-mausonium-campotosto.it.html

### 16. ALBERGO MUSOLESI
- **id:** `a0c0258b-7731-4f8c-8496-91672c6a07fb`
- **source:** onboarding
- **slug:** `albergo-musolesi-camugnano`
- **città:** Camugnano
- **indirizzo:** Piazza Madonna Della Neve, 3, 40048 San Benedetto Val di Sambro BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-musolesi-camugnano
- **sito:** http://www.musolesi.it/
- **Google Maps:** https://maps.google.com/?cid=6710077261502888306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-musolesi-camugnano.it.html

### 17. Albergo Ristorante ITALIA
- **id:** `a3b2f0c1-9621-4002-aebd-6caf0619dc69`
- **source:** onboarding
- **slug:** `albergo-ristorante-italia-camugnano`
- **città:** Camugnano
- **indirizzo:** Bacino del Brasimone, Via Bacino, 89, 40032 Camugnano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-italia-camugnano
- **sito:** https://www.facebook.com/Albergo-Ristorante-Italia-251191508296993/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=10583973365262556523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-italia-camugnano.it.html

### 18. B&B Antico Mulino
- **id:** `00262f86-97f3-44a1-b435-f74e451724e9`
- **source:** onboarding
- **slug:** `b-b-antico-mulino-camugnano`
- **città:** Camugnano
- **indirizzo:** Località Roncorozzo, 73, 40032 Camugnano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-mulino-camugnano
- **sito:** http://www.anticomulino-bnb.it/
- **Google Maps:** https://maps.google.com/?cid=69526408717520346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-mulino-camugnano.it.html

### 19. B&B Picchio
- **id:** `fc4ed412-c852-4d6e-826c-72f7541a5665`
- **source:** onboarding
- **slug:** `b-b-picchio-camugnano`
- **città:** Camugnano
- **indirizzo:** Via della Libertà, 4, 40048 Madonna dei Fornelli BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-picchio-camugnano
- **sito:** http://www.bbpicchio.com/
- **Google Maps:** https://maps.google.com/?cid=16317487191618706272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-picchio-camugnano.it.html

### 20. BorgoGuerzano77
- **id:** `c9b0a756-6049-4a65-98ad-4afef6a35ae8`
- **source:** onboarding
- **slug:** `borgoguerzano77-camugnano`
- **città:** Camugnano
- **indirizzo:** Via Vigo Guerzano 77, 40032 Camugnano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgoguerzano77-camugnano
- **sito:** https://borgoguerzano77.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=6180574641687718593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgoguerzano77-camugnano.it.html

### 21. Hotel Dolores
- **id:** `cd52de42-4075-4f3c-abf7-3cab7712a3a8`
- **source:** onboarding
- **slug:** `hotel-dolores-camugnano`
- **città:** Camugnano
- **indirizzo:** Via la Valle, 28, 40032 Camugnano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolores-camugnano
- **sito:** http://www.hoteldolores.it/
- **Google Maps:** https://maps.google.com/?cid=10256160833926955206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolores-camugnano.it.html

### 22. Hotel Due Laghi
- **id:** `a7050a6a-0d2c-41d4-965b-bc782128488c`
- **source:** onboarding
- **slug:** `hotel-due-laghi-camugnano`
- **città:** Camugnano
- **indirizzo:** Via Baigno Grosso, 102, 40032 Baigno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-laghi-camugnano
- **sito:** http://www.duelaghihotel.it/
- **Google Maps:** https://maps.google.com/?cid=11636507822530194674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-laghi-camugnano.it.html

### 23. Nomad Stay
- **id:** `8a04d9b5-1f9c-420b-add7-6782e95c9f3b`
- **source:** onboarding
- **slug:** `nomad-stay-camugnano`
- **città:** Camugnano
- **indirizzo:** Via Romana Antica, 37, 40048 Madonna dei Fornelli BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nomad-stay-camugnano
- **sito:** https://mohammedmahir0.wixsite.com/nomadstay
- **Google Maps:** https://maps.google.com/?cid=18366653523296164650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nomad-stay-camugnano.it.html

### 24. Rifugio la casa delle Guardie
- **id:** `d8c5232f-881c-46a7-8bff-7b783eb88662`
- **source:** onboarding
- **slug:** `rifugio-la-casa-delle-guardie-camugnano`
- **città:** Camugnano
- **indirizzo:** degli dei 2/A, 40048 San Benedetto Val di Sambro BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-la-casa-delle-guardie-camugnano
- **sito:** http://www.rifugiocasadelleguardie.it/
- **Google Maps:** https://maps.google.com/?cid=13904679078540043900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-la-casa-delle-guardie-camugnano.it.html

### 25. Transilvania Rockstar Hotel
- **id:** `49f83321-5224-4393-90bf-728f298a62f5`
- **source:** onboarding
- **slug:** `transilvania-rockstar-hotel-camugnano`
- **città:** Camugnano
- **indirizzo:** Via Autostazione, 95, 40048 San Benedetto Val di Sambro BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/transilvania-rockstar-hotel-camugnano
- **sito:** https://transilvaniahotel.it/
- **Google Maps:** https://maps.google.com/?cid=2961672990757020901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/transilvania-rockstar-hotel-camugnano.it.html

### 26. Via romana antica 41
- **id:** `8b8fdf05-6cd4-4c27-82af-bf2189d1fb92`
- **source:** onboarding
- **slug:** `via-romana-antica-41-camugnano`
- **città:** Camugnano
- **indirizzo:** Via Romana Antica, 41, 40048 Madonna dei Fornelli BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-romana-antica-41-camugnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9758201425717645037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-romana-antica-41-camugnano.it.html

### 27. Albergo Belvedere
- **id:** `c61449d9-8fe6-464a-adec-f652fb771351`
- **source:** onboarding
- **slug:** `albergo-belvedere-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via Venezia, 32, 38054 San Martino di Castrozza TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-canal-san-bovo
- **sito:** https://www.abelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=8931302763536546843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-canal-san-bovo.it.html

### 28. Albergo Cima D’Asta
- **id:** `d1b3c636-aa12-4c78-b000-00c5cc93c3a2`
- **source:** onboarding
- **slug:** `albergo-cima-d-asta-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Località Cicona, 1S, 38050 Cicona TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cima-d-asta-canal-san-bovo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13856779760009700914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cima-d-asta-canal-san-bovo.it.html

### 29. Albergo Conca Verde
- **id:** `a9b2920b-c33e-4935-b44d-4ff7dd912fe9`
- **source:** onboarding
- **slug:** `albergo-conca-verde-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Via delle Fonti, 4, 38054 Transacqua TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-conca-verde-canal-san-bovo
- **sito:** http://www.hconcaverde.it/
- **Google Maps:** https://maps.google.com/?cid=14388497211619730882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-conca-verde-canal-san-bovo.it.html

### 30. Albergo Lagorai
- **id:** `5382603c-6c53-4557-8380-704f8bd529f9`
- **source:** onboarding
- **slug:** `albergo-lagorai-canal-san-bovo`
- **città:** Canal San Bovo
- **indirizzo:** Località Lausen, 12, 38050 Canal San Bovo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lagorai-canal-san-bovo
- **sito:** http://www.albergolagorai.it/
- **Google Maps:** https://maps.google.com/?cid=5117934386974241472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lagorai-canal-san-bovo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
