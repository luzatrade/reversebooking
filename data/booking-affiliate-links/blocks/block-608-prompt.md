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

## Batch 608 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Dama suites teverola
- **id:** `1a559812-1701-411d-ad2e-de9ca289db74`
- **source:** onboarding
- **slug:** `dama-suites-teverola-teverola`
- **città:** Teverola
- **indirizzo:** Strada nazionale Appia, 7bis 11.200, 81030 Teverola CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dama-suites-teverola-teverola
- **sito:** http://www.damasuites.it/
- **Google Maps:** https://maps.google.com/?cid=4286027390743232860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dama-suites-teverola-teverola.it.html

### 2. Albergo Ristorante Nazionale Da Mirella
- **id:** `b8796532-73ec-4412-862a-69bf9d5f389b`
- **source:** onboarding
- **slug:** `albergo-ristorante-nazionale-da-mirella-tezze-sul-brenta`
- **città:** Tezze sul Brenta
- **indirizzo:** Via Nazionale, 74, 36056 Tezze sul Brenta VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-nazionale-da-mirella-tezze-sul-brenta
- **sito:** http://hotelnazionaledamirella.com/
- **Google Maps:** https://maps.google.com/?cid=8837621089401669242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-nazionale-da-mirella-tezze-sul-brenta.it.html

### 3. BANATIUM, Bar, Cucina, B&B
- **id:** `257b9f1c-73d6-4748-a57c-f854db9d0038`
- **source:** onboarding
- **slug:** `banatium-bar-cucina-b-b-tezze-sul-brenta`
- **città:** Tezze sul Brenta
- **indirizzo:** Viale Brenta, 2, 36056 Tezze sul Brenta VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/banatium-bar-cucina-b-b-tezze-sul-brenta
- **sito:** https://www.facebook.com/profile.php?id=100094500924368
- **Google Maps:** https://maps.google.com/?cid=10053677957451087299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/banatium-bar-cucina-b-b-tezze-sul-brenta.it.html

### 4. PARK HOTEL ITALIA
- **id:** `e42dc8a9-1f43-46c7-a928-1c25b6863f2b`
- **source:** onboarding
- **slug:** `park-hotel-italia-tezze-sul-brenta`
- **città:** Tezze sul Brenta
- **indirizzo:** Via Villa, 89, 36056 Tezze sul Brenta VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-italia-tezze-sul-brenta
- **sito:** https://www.parkhotelitalia.it/
- **Google Maps:** https://maps.google.com/?cid=11694653418284827796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-italia-tezze-sul-brenta.it.html

### 5. Albergo Alla Campana
- **id:** `1200fbf5-1225-4fab-9905-2275a6dd48bf`
- **source:** onboarding
- **slug:** `albergo-alla-campana-thiene`
- **città:** Thiene
- **indirizzo:** Via Santa Maria Maddalena, 18, 36016 Thiene VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-campana-thiene
- **sito:** http://www.albergoallacampana.it/
- **Google Maps:** https://maps.google.com/?cid=16227733280712443997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-campana-thiene.it.html

### 6. Hotel Belvedere
- **id:** `76e89c61-68b2-46bf-86cd-8b525f275d6a`
- **source:** onboarding
- **slug:** `hotel-belvedere-thiene`
- **città:** Thiene
- **indirizzo:** Via Val Posina, 71, 36016 Thiene VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-thiene
- **sito:** http://www.belvederethiene.com/
- **Google Maps:** https://maps.google.com/?cid=1747524361546937099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-thiene.it.html

### 7. Il Cavallino Rosso Hotel Ristorante
- **id:** `05e945fd-2e97-4e32-984f-4dde006b1e88`
- **source:** onboarding
- **slug:** `il-cavallino-rosso-hotel-ristorante-thiesi`
- **città:** Thiesi
- **indirizzo:** Via Fratelli Chighine, 2, 07047 Thiesi SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cavallino-rosso-hotel-ristorante-thiesi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17000783151476262328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cavallino-rosso-hotel-ristorante-thiesi.it.html

### 8. B&B il Baiocco
- **id:** `5ffe4993-6cb9-42d3-9ec4-86e157377a88`
- **source:** onboarding
- **slug:** `b-b-il-baiocco-tiggiano`
- **città:** Tiggiano
- **indirizzo:** Via Genova, 22, 73030 Tiggiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-baiocco-tiggiano
- **sito:** http://www.ilbaiocco.it/
- **Google Maps:** https://maps.google.com/?cid=2882831533498788495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-baiocco-tiggiano.it.html

### 9. Albergo Villa Margherita
- **id:** `91c59ace-a9db-4114-bb9e-dd1dc5bf8f49`
- **source:** onboarding
- **slug:** `albergo-villa-margherita-tiglieto`
- **città:** Tiglieto
- **indirizzo:** Via Francia, 39, 16010 Tiglieto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-margherita-tiglieto
- **sito:** http://www.villa-margherita.biz/
- **Google Maps:** https://maps.google.com/?cid=8036153837158708231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-margherita-tiglieto.it.html

### 10. Agriturismo IL FRA'
- **id:** `ddb167e8-ccec-4c0e-b6a4-9ab332e363fb`
- **source:** onboarding
- **slug:** `agriturismo-il-fra-tigliole`
- **città:** Tigliole
- **indirizzo:** Str. Pocola, 101, 14016 Tigliole AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-fra-tigliole
- **sito:** http://agriturismoilfra.com/
- **Google Maps:** https://maps.google.com/?cid=290277114834999301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-fra-tigliole.it.html

### 11. B&B Cascina Bellavista Tigliole
- **id:** `7fc88a3a-76f8-4106-9cdc-f39803a6e74b`
- **source:** onboarding
- **slug:** `b-b-cascina-bellavista-tigliole-tigliole`
- **città:** Tigliole
- **indirizzo:** Str. Remondini, 21, 14016 Tigliole AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-bellavista-tigliole-tigliole
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9397150567903881552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-bellavista-tigliole-tigliole.it.html

### 12. Guest House La Carolina
- **id:** `a7583682-ba62-4a5b-9e62-6b782c2510b3`
- **source:** onboarding
- **slug:** `guest-house-la-carolina-tigliole`
- **città:** Tigliole
- **indirizzo:** Str. Pianetti, 30, 14016 Tigliole di Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-la-carolina-tigliole
- **sito:** https://www.lacarolina.it/
- **Google Maps:** https://maps.google.com/?cid=4619740774808039866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-la-carolina-tigliole.it.html

### 13. S'istella Affittacamere
- **id:** `722d86f9-aa3b-4baa-afd1-88f3d9b5f481`
- **source:** onboarding
- **slug:** `s-istella-affittacamere-bonorva`
- **città:** Tinnura
- **indirizzo:** Via Nazionale, 56, 09090 Tinnura OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-istella-affittacamere-bonorva
- **sito:** https://www.affittacameresistella.it/
- **Google Maps:** https://maps.google.com/?cid=13475879308157829282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-istella-affittacamere-bonorva.it.html

### 14. Albergo Ristorante S.Michele di Giovanni Della Bosca
- **id:** `0102b1ba-5a25-4dc1-ad93-c9b05e9ccb20`
- **source:** onboarding
- **slug:** `albergo-ristorante-s-michele-di-giovanni-della-b-tirano`
- **città:** Tirano
- **indirizzo:** Via Rasica, 1, 23037 Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-s-michele-di-giovanni-della-b-tirano
- **sito:** https://sanmichelealbergoristorante.it/
- **Google Maps:** https://maps.google.com/?cid=859107149411814300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-s-michele-di-giovanni-della-b-tirano.it.html

### 15. CAMERE CA' TUNIN . A pochi minuti a piedi dalla stazione retica e italiana. Ideale per il Trenino Rosso.
- **id:** `250acf33-a073-4679-a279-d27690cb0c30`
- **source:** onboarding
- **slug:** `camere-ca-tunin-a-pochi-minuti-a-piedi-dalla-sta-berzo-demo`
- **città:** Tirano
- **indirizzo:** Via don Luigi Albonico, 18, 23037 Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-ca-tunin-a-pochi-minuti-a-piedi-dalla-sta-berzo-demo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14198125151222846298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-ca-tunin-a-pochi-minuti-a-piedi-dalla-sta-berzo-demo.it.html

### 16. Hotel Centrale
- **id:** `d411534b-f564-4350-9913-e717c38938d8`
- **source:** onboarding
- **slug:** `hotel-centrale-tirano`
- **città:** Tirano
- **indirizzo:** Via Don Luigi Albonico,, Via Antonio Caimi, 27, 23037 Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-tirano
- **sito:** http://www.hotelcentraletirano.it/
- **Google Maps:** https://maps.google.com/?cid=7667927524444754787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-tirano.it.html

### 17. Terra Hotel | Boutique hotel in the heart of Valtellina
- **id:** `f02c7230-e123-4a9c-83d4-7880b493ffa4`
- **source:** onboarding
- **slug:** `terra-hotel-boutique-hotel-in-the-heart-of-valte-tirano`
- **città:** Tirano
- **indirizzo:** Viale Italia, 77, 23037 Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-hotel-boutique-hotel-in-the-heart-of-valte-tirano
- **sito:** https://terrahoteltirano.it/
- **Google Maps:** https://maps.google.com/?cid=16282181130304090242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-hotel-boutique-hotel-in-the-heart-of-valte-tirano.it.html

### 18. B&B La casa di Ely
- **id:** `a4090657-9836-4d24-b7a8-0a674dc72862`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-ely-tiriolo`
- **città:** Tiriolo
- **indirizzo:** Piazzetta Principi, V. Cigala, 88056 Tiriolo CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-ely-tiriolo
- **sito:** http://www.lacasadiely.it/
- **Google Maps:** https://maps.google.com/?cid=1226017183342098910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-ely-tiriolo.it.html

### 19. Hotel Residence Due Mari
- **id:** `19e965cd-48bb-452b-866c-e66d0ce12a53`
- **source:** onboarding
- **slug:** `hotel-residence-due-mari-tiriolo`
- **città:** Tiriolo
- **indirizzo:** Via Cavour, 46, 88056 Tiriolo CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-due-mari-tiriolo
- **sito:** http://www.duemari.com/
- **Google Maps:** https://maps.google.com/?cid=16930810201226026018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-due-mari-tiriolo.it.html

### 20. Hotel La Piana
- **id:** `1cce9630-48f1-4119-ba02-17d24af76ab6`
- **source:** onboarding
- **slug:** `hotel-la-piana-tito`
- **città:** Tito
- **indirizzo:** Via Gerhard Rohlfs, 7, 85050 Tito PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-piana-tito
- **sito:** https://www.lapianahotel.net/
- **Google Maps:** https://maps.google.com/?cid=5057110714282324468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-piana-tito.it.html

### 21. La Locanda del Buon Formaggio
- **id:** `6f68f7ed-2196-4038-822b-5167e58784e4`
- **source:** onboarding
- **slug:** `la-locanda-del-buon-formaggio-tito`
- **città:** Tito
- **indirizzo:** Via Sandro Pertini, 39, 85050 Tito PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-buon-formaggio-tito
- **sito:** http://www.salviamaria.it/
- **Google Maps:** https://maps.google.com/?cid=10002778419022738214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-buon-formaggio-tito.it.html

### 22. Agriresort La Cerra
- **id:** `40ee9d0d-4f4f-4b10-9fd7-0b40216294d8`
- **source:** onboarding
- **slug:** `agriresort-la-cerra-tivoli`
- **città:** Tivoli
- **indirizzo:** Strada Di San Gregorio Da Sassola, km 6, 800, 00019 Tivoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriresort-la-cerra-tivoli
- **sito:** https://www.agriresortlacerra.it/
- **Google Maps:** https://maps.google.com/?cid=4655360740247723807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriresort-la-cerra-tivoli.it.html

### 23. Al Seminario
- **id:** `3706e00f-9ccc-4315-9bed-71f2b8660ae6`
- **source:** onboarding
- **slug:** `al-seminario-tivoli`
- **città:** Tivoli
- **indirizzo:** Via Teobaldi, 2, 00019 Tivoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-seminario-tivoli
- **sito:** http://www.alseminario.it/
- **Google Maps:** https://maps.google.com/?cid=5205074333139951414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-seminario-tivoli.it.html

### 24. Bed and Breakfast Villa d'Este
- **id:** `8420e668-cd4f-478c-a97d-cb55c6bf9a18`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-d-este-tivoli`
- **città:** Tivoli
- **indirizzo:** Via Boselli, 14, 00019 Tivoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-d-este-tivoli
- **sito:** http://www.villadestetivoli.it/
- **Google Maps:** https://maps.google.com/?cid=3650925921015432649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-d-este-tivoli.it.html

### 25. La Giada
- **id:** `ede68d86-709f-4835-a663-ab815f89d042`
- **source:** onboarding
- **slug:** `la-giada-tivoli`
- **città:** Tivoli
- **indirizzo:** Vicolo del Duomo, 1, 00019 Tivoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-giada-tivoli
- **sito:** http://www.bbtivoli.com/
- **Google Maps:** https://maps.google.com/?cid=11111158692191723369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-giada-tivoli.it.html

### 26. Le Ville Tivoli - Suites, Gregoriana, Vesta Alloggio Turistico
- **id:** `6fe1664c-b41a-451d-82f2-c767a9bf639c`
- **source:** onboarding
- **slug:** `le-ville-tivoli-suites-gregoriana-vesta-alloggio-tivoli`
- **città:** Tivoli
- **indirizzo:** Viale Trieste, 45, 00019 Tivoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ville-tivoli-suites-gregoriana-vesta-alloggio-tivoli
- **sito:** https://levillesuites.wixsite.com/le-ville-tivoli
- **Google Maps:** https://maps.google.com/?cid=16679740133414897133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ville-tivoli-suites-gregoriana-vesta-alloggio-tivoli.it.html

### 27. Agriturismo Il Salice
- **id:** `a3a0aa5e-ff35-4320-b9d5-1e67dbc24f1e`
- **source:** onboarding
- **slug:** `agriturismo-il-salice-cadelbosco-di-sopra`
- **città:** Tizzano Val Parma
- **indirizzo:** Val Parma, 45, 43028 Tizzano Val Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-salice-cadelbosco-di-sopra
- **sito:** https://www.agriturismoilsalice.com/
- **Google Maps:** https://maps.google.com/?cid=1347206294784299305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-salice-cadelbosco-di-sopra.it.html

### 28. Al Rifugio della Volpe
- **id:** `b05d2720-27ee-4fe1-840e-7fd6833ee442`
- **source:** onboarding
- **slug:** `al-rifugio-della-volpe-tocco-caudio`
- **città:** Tocco Caudio
- **indirizzo:** Contrada Coppole, 1, 82030 Tocco Caudio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-rifugio-della-volpe-tocco-caudio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7347682047988311321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-rifugio-della-volpe-tocco-caudio.it.html

### 29. Hotel Ristorante Al Querceto
- **id:** `d801010e-8078-4cd0-8bc5-b7d81c12c6e7`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-querceto-tocco-caudio`
- **città:** Tocco Caudio
- **indirizzo:** 82030 Tocco Caudio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-querceto-tocco-caudio
- **sito:** http://www.hotelalquerceto.com
- **Google Maps:** https://maps.google.com/?cid=12522624531209340422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-querceto-tocco-caudio.it.html

### 30. Agriturismo Castello Di Belforte
- **id:** `71277ffc-fac5-47b8-b1ff-ffee38b3bb2e`
- **source:** onboarding
- **slug:** `agriturismo-castello-di-belforte-belforte-monferrato`
- **città:** Todi
- **indirizzo:** Vocabolo Belforte 36A, Frazione Fiore Di, 06059 Todi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castello-di-belforte-belforte-monferrato
- **sito:** https://www.castellodibelforte.it/
- **Google Maps:** https://maps.google.com/?cid=2828551207052891785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castello-di-belforte-belforte-monferrato.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
