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

## Batch 213 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Gianchia B&B
- **id:** `de7fb8dc-76ef-4a54-8452-a17e4ab093fb`
- **source:** onboarding
- **slug:** `casa-gianchia-b-b-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Via Casalini, 1, 37020 Brentino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gianchia-b-b-brentino-belluno
- **sito:** https://www.booking.com/hotel/it/casa-gianchia.it.html?label=gen173nr-1BCAsocUINY2FzYS1naWFuY2hpYUgzWARocYgBAZgBFLgBGMgBDdgBAegBAYgCAagCBLgC0uDTsgbAAgHSAiQwZjljMzQwZC04YmU1LTQ0NmEtOTU2My05MzZhZGMzNDdiNzbYAgXgAgE&sid=66471523d389ecb2b62ac66ae948898d&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=13784431452191375105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gianchia-b-b-brentino-belluno.it.html

### 2. Hotel Belvedere
- **id:** `4acedf1b-b969-4045-b3e0-ac8e2dae150a`
- **source:** onboarding
- **slug:** `hotel-belvedere-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Via Graziani, 12, 37013 Spiazzi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-brentino-belluno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10645060739385622760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-brentino-belluno.it.html

### 3. Hotel Ristorante Bar Olivo
- **id:** `4f013f4e-a319-4b7e-8af5-7da906a10d71`
- **source:** onboarding
- **slug:** `hotel-ristorante-bar-olivo-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Via Don Cesare Scala, 35, 37020 Brentino Belluno VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bar-olivo-brentino-belluno
- **sito:** http://www.hotelolivo.com/
- **Google Maps:** https://maps.google.com/?cid=11713339230960879188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bar-olivo-brentino-belluno.it.html

### 4. Hotel Ristorante Pizzeria Belvedere
- **id:** `a8282c55-a5bf-4c25-9da0-b05b8ac05877`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-belvedere-avio`
- **città:** Brentino Belluno
- **indirizzo:** Via Don Cesare Scala, 31, 37020 Brentino Belluno VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-belvedere-avio
- **sito:** http://www.hotelbelvedererivalta.it/
- **Google Maps:** https://maps.google.com/?cid=8799813328921181334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-belvedere-avio.it.html

### 5. Parc Hotel San Pietro
- **id:** `b4672d1b-3332-40e3-9cb5-11b9e5a1cb5a`
- **source:** onboarding
- **slug:** `parc-hotel-san-pietro-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Via Centro, 2, 37013 Spiazzi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parc-hotel-san-pietro-brentino-belluno
- **sito:** https://parchotelsanpietro.it/
- **Google Maps:** https://maps.google.com/?cid=7559173688827432234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parc-hotel-san-pietro-brentino-belluno.it.html

### 6. Bar Pizzeria Etrusca B&B
- **id:** `9d2a18bb-0cd8-470f-bcad-41feb49f1da1`
- **source:** onboarding
- **slug:** `bar-pizzeria-etrusca-b-b-brentonico`
- **città:** Brentonico
- **indirizzo:** P.zza Polsa, Piazza Polsa, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-pizzeria-etrusca-b-b-brentonico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15132182647273593837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-pizzeria-etrusca-b-b-brentonico.it.html

### 7. Hotel Neni
- **id:** `af9d1301-a2ec-474f-93eb-ced018c3bf9b`
- **source:** onboarding
- **slug:** `hotel-neni-brentonico`
- **città:** Brentonico
- **indirizzo:** Via G. Garibaldi, 4, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-neni-brentonico
- **sito:** http://www.hotelneni.it/
- **Google Maps:** https://maps.google.com/?cid=14346000810815179281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-neni-brentonico.it.html

### 8. Hotel Polsa
- **id:** `25a72da8-051f-47ef-b0e8-11cae51bd4e9`
- **source:** onboarding
- **slug:** `hotel-polsa-brentonico`
- **città:** Brentonico
- **indirizzo:** Piazza Polsa, 1, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-polsa-brentonico
- **sito:** https://hotelpolsa.it/
- **Google Maps:** https://maps.google.com/?cid=11805793769820372678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-polsa-brentonico.it.html

### 9. Hotel San Giacomo • Spa & Gourmet
- **id:** `81040447-1e63-4113-b542-6af9d754244c`
- **source:** onboarding
- **slug:** `hotel-san-giacomo-spa-gourmet-brentonico`
- **città:** Brentonico
- **indirizzo:** SP3, 8, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giacomo-spa-gourmet-brentonico
- **sito:** https://www.hotelsgiacomo.it/
- **Google Maps:** https://maps.google.com/?cid=4260587194847092779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giacomo-spa-gourmet-brentonico.it.html

### 10. Hotel Zeni
- **id:** `4cacc7ac-d47b-418b-90da-a787d75c2064`
- **source:** onboarding
- **slug:** `hotel-zeni-brentonico`
- **città:** Brentonico
- **indirizzo:** Via Roma, 16, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zeni-brentonico
- **sito:** http://www.hotelzeni.it/
- **Google Maps:** https://maps.google.com/?cid=1802049543261545892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zeni-brentonico.it.html

### 11. Villa Monica
- **id:** `ee7b95b3-3833-4195-a9b3-9cdd9271db34`
- **source:** onboarding
- **slug:** `villa-monica-brentonico`
- **città:** Brentonico
- **indirizzo:** Via Mantova, 8, 38060 Brentonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-monica-brentonico
- **sito:** http://www.villa-monica.it/
- **Google Maps:** https://maps.google.com/?cid=14682188866172298665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-monica-brentonico.it.html

### 12. Albergo Casa Este
- **id:** `373a82f0-7ad6-483d-942e-087bda29d7d4`
- **source:** onboarding
- **slug:** `albergo-casa-este-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Piazza S. Nicolò, 6, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-casa-este-brenzone-sul-garda
- **sito:** http://www.casaeste.it/
- **Google Maps:** https://maps.google.com/?cid=15228720688047180686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-casa-este-brenzone-sul-garda.it.html

### 13. Albergo Casa Gagliardi
- **id:** `24d8d63c-e88a-4314-89c2-2178fbaa0aee`
- **source:** onboarding
- **slug:** `albergo-casa-gagliardi-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via del Loc, 11, 37010 Assenza VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-casa-gagliardi-brenzone-sul-garda
- **sito:** http://www.casagagliardi.com/
- **Google Maps:** https://maps.google.com/?cid=10925776744167338726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-casa-gagliardi-brenzone-sul-garda.it.html

### 14. Bed and Breakfast Lil
- **id:** `7a00fef1-1012-414b-acbc-7b67ea33c3aa`
- **source:** onboarding
- **slug:** `bed-and-breakfast-lil-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Boccino, 13, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-lil-brenzone-sul-garda
- **sito:** http://www.bblil.it/
- **Google Maps:** https://maps.google.com/?cid=16059049989128352023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-lil-brenzone-sul-garda.it.html

### 15. Belfiore Park Hotel 4s
- **id:** `20784d75-2fc9-4734-bc86-1953d4b2c7ba`
- **source:** onboarding
- **slug:** `belfiore-park-hotel-4s-belfiore`
- **città:** Brenzone sul Garda
- **indirizzo:** Via G. Zanardelli, 5, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belfiore-park-hotel-4s-belfiore
- **sito:** https://belfioreparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=13710571576223713527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belfiore-park-hotel-4s-belfiore.it.html

### 16. Brenzone sul Garda
- **id:** `94825fc6-2ff9-40ef-a4b0-13e795eab88f`
- **source:** onboarding
- **slug:** `brenzone-sul-garda-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brenzone-sul-garda-brenzone-sul-garda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2541695531961049449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brenzone-sul-garda-brenzone-sul-garda.it.html

### 17. Brenzone-Sommavilla
- **id:** `6f3aa525-8047-4aac-946b-0b85c2166157`
- **source:** onboarding
- **slug:** `brenzone-sommavilla-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Madonna Degli Ulivi, 13, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brenzone-sommavilla-brenzone-sul-garda
- **sito:** https://rentit.cyou/brenzone-sommavilla-mo5e3z
- **Google Maps:** https://maps.google.com/?cid=17542430029157426461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brenzone-sommavilla-brenzone-sul-garda.it.html

### 18. Casa Bianca
- **id:** `36b3479c-91fb-4d35-adb8-a1af0c2a2deb`
- **source:** onboarding
- **slug:** `casa-bianca-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via S. Vito, 6, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bianca-brenzone-sul-garda
- **sito:** https://it.gardadoma.com/
- **Google Maps:** https://maps.google.com/?cid=11604215483541154878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bianca-brenzone-sul-garda.it.html

### 19. Garda Doma
- **id:** `dec104da-bc0a-495c-9c00-4613cccead73`
- **source:** onboarding
- **slug:** `garda-doma-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Monteccio, 6, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garda-doma-brenzone-sul-garda
- **sito:** https://en.gardadoma.com/
- **Google Maps:** https://maps.google.com/?cid=4173774889623861605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garda-doma-brenzone-sul-garda.it.html

### 20. Hotel Danieli la Castellana - Lago di Garda
- **id:** `b192bd3a-e04a-4c1c-ad4b-a6794461950d`
- **source:** onboarding
- **slug:** `hotel-danieli-la-castellana-lago-di-garda-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Don Francesco Angeleri, Via Angeleri, 13/17, 37010 Castelletto di VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-danieli-la-castellana-lago-di-garda-brenzone-sul-garda
- **sito:** https://www.danielilacastellana.it/
- **Google Maps:** https://maps.google.com/?cid=347298303914952477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-danieli-la-castellana-lago-di-garda-brenzone-sul-garda.it.html

### 21. Hotel Eden Gardasee - Lago di garda - Lake Garda
- **id:** `83d15fdf-2b3b-4433-ac32-6d30568f681b`
- **source:** onboarding
- **slug:** `hotel-eden-gardasee-lago-di-garda-lake-garda-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via G. Zanardelli, 6, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-gardasee-lago-di-garda-lake-garda-brenzone-sul-garda
- **sito:** https://www.hoteleden.info/
- **Google Maps:** https://maps.google.com/?cid=9199721337645232898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-gardasee-lago-di-garda-lake-garda-brenzone-sul-garda.it.html

### 22. Hotel Garni Rosmari
- **id:** `b2e2a745-5bc7-4dc7-89fa-c31979a49867`
- **source:** onboarding
- **slug:** `hotel-garni-rosmari-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Beato Giuseppe Nascimbeni, 66, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-rosmari-brenzone-sul-garda
- **sito:** https://hotelrosmari.beddy.io/
- **Google Maps:** https://maps.google.com/?cid=18186362237209755585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-rosmari-brenzone-sul-garda.it.html

### 23. Hotel Luisa
- **id:** `235a56d1-0da6-4381-acb5-67e8579ac049`
- **source:** onboarding
- **slug:** `hotel-luisa-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Vecchia, 6, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luisa-brenzone-sul-garda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18005226603661463810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luisa-brenzone-sul-garda.it.html

### 24. Hotel Monte Baldo
- **id:** `4a00ef9b-49c2-4682-b0c8-77a163609a22`
- **source:** onboarding
- **slug:** `hotel-monte-baldo-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Prada, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-baldo-brenzone-sul-garda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10355476310137998040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-baldo-brenzone-sul-garda.it.html

### 25. Hotel Pace
- **id:** `ca200dfe-46ef-4e39-8189-ce4e57888915`
- **source:** onboarding
- **slug:** `hotel-pace-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Marniga, 10, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pace-brenzone-sul-garda
- **sito:** http://www.hotelpacebrenzone.it/
- **Google Maps:** https://maps.google.com/?cid=15793737183088474679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pace-brenzone-sul-garda.it.html

### 26. Hotel Rabay
- **id:** `3261197c-be79-4451-87a9-2d6159571ddc`
- **source:** onboarding
- **slug:** `hotel-rabay-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Amerigo Vespucci, 93-89, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rabay-brenzone-sul-garda
- **sito:** http://www.rabay.it/
- **Google Maps:** https://maps.google.com/?cid=5631418117539345349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rabay-brenzone-sul-garda.it.html

### 27. Hotel Rely
- **id:** `86a74a01-e81c-4906-b763-2aabfb4a1172`
- **source:** onboarding
- **slug:** `hotel-rely-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Cristoforo Colombo, 36, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rely-brenzone-sul-garda
- **sito:** http://www.hotelrely.com/
- **Google Maps:** https://maps.google.com/?cid=10993002407514828326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rely-brenzone-sul-garda.it.html

### 28. Hotel Residence Merano
- **id:** `956cd9b7-da4d-45a5-9098-a3f0ae602f0a`
- **source:** onboarding
- **slug:** `hotel-residence-merano-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via D. Alighieri, 29, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-merano-brenzone-sul-garda
- **sito:** http://www.hotelmerano.eu/
- **Google Maps:** https://maps.google.com/?cid=8999353637413673060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-merano-brenzone-sul-garda.it.html

### 29. Hotel Sorriso
- **id:** `edaa1f7b-673a-4d48-b239-2ac68ca7abe2`
- **source:** onboarding
- **slug:** `hotel-sorriso-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via G. Zanardelli, 26, 37010 Porto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sorriso-brenzone-sul-garda
- **sito:** https://hotelsorrisobrenzone.com/
- **Google Maps:** https://maps.google.com/?cid=1852136179344054710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sorriso-brenzone-sul-garda.it.html

### 30. June Stay Lake Garda
- **id:** `41dc1bb0-12e4-40f2-846b-6c42b02634c9`
- **source:** onboarding
- **slug:** `june-stay-lake-garda-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Gardesana, 56, 37010 Assenza VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/june-stay-lake-garda-brenzone-sul-garda
- **sito:** https://june-six-hotels.com/en/hotels/june-stay-lake-garda/
- **Google Maps:** https://maps.google.com/?cid=10080238297265976052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/june-stay-lake-garda-brenzone-sul-garda.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
