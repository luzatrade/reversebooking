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

## Batch 034 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pacifico Rooms affittacamere
- **id:** `f9f299b3-9c74-45d9-8aa6-3bdbd54f9a83`
- **source:** onboarding
- **slug:** `pacifico-rooms-affittacamere-alberona`
- **città:** Alberona
- **indirizzo:** Via Costa, 48a, 82028 San Bartolomeo in Galdo BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pacifico-rooms-affittacamere-alberona
- **sito:** https://smarthotelstay.com/pacifico-rooms-san-bartolomeo-in-galdo/
- **Google Maps:** https://maps.google.com/?cid=10533461139726779519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pacifico-rooms-affittacamere-alberona.it.html

### 2. Albergo Hotel Canturio
- **id:** `6d61b379-7c0d-42e2-826f-a8f182d7bdc8`
- **source:** onboarding
- **slug:** `albergo-hotel-canturio-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via Vittorio Vergani, 28, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-canturio-albese-con-cassano
- **sito:** http://www.hotelcanturio.it/
- **Google Maps:** https://maps.google.com/?cid=18081848414813511389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-canturio-albese-con-cassano.it.html

### 3. Axolute Comfort Hotel Como Cantù
- **id:** `39b9dd7c-0cf3-4fa1-aec6-aa3d94f74996`
- **source:** onboarding
- **slug:** `axolute-comfort-hotel-como-cantu-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via A. Grandi, 32, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/axolute-comfort-hotel-como-cantu-albese-con-cassano
- **sito:** http://www.axolutehotel.com/
- **Google Maps:** https://maps.google.com/?cid=7957454157195426186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/axolute-comfort-hotel-como-cantu-albese-con-cassano.it.html

### 4. B&B Jessy house
- **id:** `94e80b96-7cce-40fa-b617-eca5e0600d30`
- **source:** onboarding
- **slug:** `b-b-jessy-house-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via C. Cattaneo, 2, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-jessy-house-albese-con-cassano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16250297489916239160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-jessy-house-albese-con-cassano.it.html

### 5. B&b La Fontana
- **id:** `83eefebb-6e0d-4e16-8f29-df022f86e0d7`
- **source:** onboarding
- **slug:** `b-b-la-fontana-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via Montello, 17, 22032 Albese Con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fontana-albese-con-cassano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11809865327829110190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fontana-albese-con-cassano.it.html

### 6. Bed & Breakfast Al Pesce Vela
- **id:** `482867aa-7654-4c49-ae6e-d8d88ae003b7`
- **source:** onboarding
- **slug:** `bed-breakfast-al-pesce-vela-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via Roma, 130, 22032 Albese Con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-pesce-vela-albese-con-cassano
- **sito:** http://www.pescevela.it/
- **Google Maps:** https://maps.google.com/?cid=4814601989109916114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-pesce-vela-albese-con-cassano.it.html

### 7. Casale Raffaello B&B
- **id:** `40caa110-2fb4-461d-8ebb-49784f7f9968`
- **source:** hotel
- **slug:** `casale-raffaello-b-b-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via Raffaello Sanzio, 25, 22032 Albese con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-raffaello-b-b-albese-con-cassano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6002637885361812257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-raffaello-b-b-albese-con-cassano.it.html

### 8. I Tre Faggi
- **id:** `ab18dae7-49a5-4f2a-a795-a44149027f93`
- **source:** onboarding
- **slug:** `i-tre-faggi-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Via Giuseppe Verdi, 44, 22032 Albese Con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-faggi-albese-con-cassano
- **sito:** https://www.allogi-lombardia.it/i-tre-faggi/
- **Google Maps:** https://maps.google.com/?cid=14794430680991025610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-faggi-albese-con-cassano.it.html

### 9. Il B&B di Piazza Motta
- **id:** `afa34aab-525e-49fd-898e-3e43fa8c8822`
- **source:** onboarding
- **slug:** `il-b-b-di-piazza-motta-albese-con-cassano`
- **città:** Albese con Cassano
- **indirizzo:** Piazza Motta, 3, 22032 Albese con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-b-b-di-piazza-motta-albese-con-cassano
- **sito:** http://www.piazzamotta.com/
- **Google Maps:** https://maps.google.com/?cid=2896873764667918550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-b-b-di-piazza-motta-albese-con-cassano.it.html

### 10. Agriturismo Cascina Mirandola
- **id:** `a77fbf9e-70e3-4732-acb3-54991d823858`
- **source:** onboarding
- **slug:** `agriturismo-cascina-mirandola-albese-con-cassano`
- **città:** Albese Con Cassano
- **indirizzo:** Via B.Menni, 22032 Albese Con Cassano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-mirandola-albese-con-cassano
- **sito:** http://www.agriturismocomo.eu/
- **Google Maps:** https://maps.google.com/?cid=8192384713865287254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-mirandola-albese-con-cassano.it.html

### 11. Dal Gheppio - Nido con Vista
- **id:** `be6279ef-cc56-4edf-bbc9-1935f465592b`
- **source:** onboarding
- **slug:** `dal-gheppio-nido-con-vista-albettone`
- **città:** Albettone
- **indirizzo:** Via Croce, 2, 36020 Albettone VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dal-gheppio-nido-con-vista-albettone
- **sito:** https://abnb.me/pCUIsmZilab
- **Google Maps:** https://maps.google.com/?cid=12207124370138976101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dal-gheppio-nido-con-vista-albettone.it.html

### 12. Hotel Il Brigante
- **id:** `c236fb03-0d98-4bfc-9db7-e724014d9759`
- **source:** onboarding
- **slug:** `hotel-il-brigante-albi`
- **città:** Albi
- **indirizzo:** 88836 Caprara KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-brigante-albi
- **sito:** https://www.hotelilbrigante.it/
- **Google Maps:** https://maps.google.com/?cid=11788006975503480715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-brigante-albi.it.html

### 13. Locanda Pecora Nera
- **id:** `e7c27524-ffe8-414b-999d-b58554d19bdf`
- **source:** onboarding
- **slug:** `locanda-pecora-nera-albi`
- **città:** Albi
- **indirizzo:** Villaggio, 88055 Buturo CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-pecora-nera-albi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9158959219141357499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-pecora-nera-albi.it.html

### 14. Al Posta Hotel 1899
- **id:** `e9562767-660d-4de4-8acb-d427908e5196`
- **source:** onboarding
- **slug:** `al-posta-hotel-1899-albiano`
- **città:** Albiano
- **indirizzo:** Via Targa, 1, 38042 Montagnaga TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-posta-hotel-1899-albiano
- **sito:** http://www.postahotel1899.it/
- **Google Maps:** https://maps.google.com/?cid=9221657478262233931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-posta-hotel-1899-albiano.it.html

### 15. Albergo Alla Comparsa
- **id:** `0b676557-f009-4cc5-b278-2a263d9c8e95`
- **source:** onboarding
- **slug:** `albergo-alla-comparsa-albiano`
- **città:** Albiano
- **indirizzo:** Via Domenica Targa, n° 83, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-comparsa-albiano
- **sito:** https://www.albergocomparsa.it/
- **Google Maps:** https://maps.google.com/?cid=7412960332975762489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-comparsa-albiano.it.html

### 16. Albergo Dolomiti
- **id:** `57267184-78ce-48b2-b5eb-18b13bae399e`
- **source:** onboarding
- **slug:** `albergo-dolomiti-albiano`
- **città:** Albiano
- **indirizzo:** Via Provinciale, 28, 38040 Lona TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dolomiti-albiano
- **sito:** http://www.albergodolomiti.net/
- **Google Maps:** https://maps.google.com/?cid=2471529213151314241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dolomiti-albiano.it.html

### 17. Albergo San Giorgio
- **id:** `74bbf7ac-88a9-438b-a28a-9c38256da604`
- **source:** onboarding
- **slug:** `albergo-san-giorgio-albiano`
- **città:** Albiano
- **indirizzo:** Via dei Bernardi, 1, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-giorgio-albiano
- **sito:** http://www.albergosangiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=3000078046137226415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-giorgio-albiano.it.html

### 18. Borgo Antico Albiano
- **id:** `ce371a3a-6f04-48aa-9e88-5e1e5e5aeb0e`
- **source:** onboarding
- **slug:** `borgo-antico-albiano-albiano`
- **città:** Albiano
- **indirizzo:** Piazza A. Degasperi, 38041 Albiano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-antico-albiano-albiano
- **sito:** http://www.borgoanticoalbiano.it/
- **Google Maps:** https://maps.google.com/?cid=2204166919526539994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-antico-albiano-albiano.it.html

### 19. Ca' Ada
- **id:** `c22f79aa-71cb-4d9f-85e5-5444e86a2e14`
- **source:** onboarding
- **slug:** `ca-ada-albiano`
- **città:** Albiano
- **indirizzo:** Via Campagna, 16, 38092 Faver TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-ada-albiano
- **sito:** http://www.locandadelpassatore.com/
- **Google Maps:** https://maps.google.com/?cid=13743374364484284216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-ada-albiano.it.html

### 20. Family Hotel Belvedere
- **id:** `c44480bf-dcd4-4bac-928b-120e04d00078`
- **source:** onboarding
- **slug:** `family-hotel-belvedere-albiano`
- **città:** Albiano
- **indirizzo:** Via Targa, 69, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/family-hotel-belvedere-albiano
- **sito:** https://familyhotelbelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=5418525676734060644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/family-hotel-belvedere-albiano.it.html

### 21. Hotel Caminetto | Rooms and Apartments
- **id:** `83c8410f-1224-4913-99f2-b81f3a83b378`
- **source:** onboarding
- **slug:** `hotel-caminetto-rooms-and-apartments-albiano`
- **città:** Albiano
- **indirizzo:** Via C. Battisti, 7, 38034 Cembra TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caminetto-rooms-and-apartments-albiano
- **sito:** https://www.hotelcaminettocembra.it/
- **Google Maps:** https://maps.google.com/?cid=12271964145718374950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caminetto-rooms-and-apartments-albiano.it.html

### 22. Hotel Due Pini
- **id:** `ba970ff7-8840-4ecc-9b09-e58d66e7e0ee`
- **source:** onboarding
- **slug:** `hotel-due-pini-albiano`
- **città:** Albiano
- **indirizzo:** Via dei 26maggio, 24, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-pini-albiano
- **sito:** http://www.hotelduepini.net/
- **Google Maps:** https://maps.google.com/?cid=14697447736531351412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-pini-albiano.it.html

### 23. Hotel Europa
- **id:** `daa34b2e-c2d3-429a-9f11-6859dc039266`
- **source:** onboarding
- **slug:** `hotel-europa-albiano`
- **città:** Albiano
- **indirizzo:** Via S. Carlo, 19, 38034 Cembra TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-albiano
- **sito:** http://www.hoteleuropacembra.com/
- **Google Maps:** https://maps.google.com/?cid=5528373325100483963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-albiano.it.html

### 24. Hotel Italia
- **id:** `20e85f1c-7255-47b7-89a7-066a3c1ee9d5`
- **source:** onboarding
- **slug:** `hotel-italia-albiano`
- **città:** Albiano
- **indirizzo:** Via C. Battisti, 96, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-albiano
- **sito:** http://www.hotelitaliapine.it/index.php/prenotazione-booking.html
- **Google Maps:** https://maps.google.com/?cid=14237266164802834414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-albiano.it.html

### 25. Hotel Lagorai
- **id:** `f1aed9b4-5353-4e93-b06f-befcf9c3ef8d`
- **source:** onboarding
- **slug:** `hotel-lagorai-albiano`
- **città:** Albiano
- **indirizzo:** Via dei caduti, 21, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lagorai-albiano
- **sito:** https://hotel-lagorai.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=3469362309907791548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lagorai-albiano.it.html

### 26. Hotel Olimpic
- **id:** `bf240b5f-6336-4c84-8953-3f1294033c92`
- **source:** onboarding
- **slug:** `hotel-olimpic-albiano`
- **città:** Albiano
- **indirizzo:** Via del Cadrobol, 24, 38042 Baselga di Piné TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpic-albiano
- **sito:** http://www.hotelolimpic.com/
- **Google Maps:** https://maps.google.com/?cid=7846766374509837583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpic-albiano.it.html

### 27. Hotel Scoiattolo - Sport & Family
- **id:** `43b4b05e-d2e0-4177-a86c-067c2dfa3901`
- **source:** onboarding
- **slug:** `hotel-scoiattolo-sport-family-albiano`
- **città:** Albiano
- **indirizzo:** Via del Bedole, 12/14, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scoiattolo-sport-family-albiano
- **sito:** https://www.scoiattolohotel.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=8295880862318147401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scoiattolo-sport-family-albiano.it.html

### 28. Residence Hotel Miralago
- **id:** `6c92a9a4-c041-44f3-8f77-60ed05a6e239`
- **source:** onboarding
- **slug:** `residence-hotel-miralago-albiano`
- **città:** Albiano
- **indirizzo:** Via Lungolago, 41, 38057 Canzolino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-miralago-albiano
- **sito:** http://www.miralagotrentino.com/
- **Google Maps:** https://maps.google.com/?cid=14159734782358880754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-miralago-albiano.it.html

### 29. Alfredo Residence
- **id:** `f729ab5a-b9d1-4de6-b30d-2da061b9b2c4`
- **source:** onboarding
- **slug:** `alfredo-residence-albiano-d-ivrea`
- **città:** Albiano d'Ivrea
- **indirizzo:** Via Bollengo, 30, 10010 Albiano d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alfredo-residence-albiano-d-ivrea
- **sito:** https://www.rmhospitality.it/
- **Google Maps:** https://maps.google.com/?cid=6667117716674083785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alfredo-residence-albiano-d-ivrea.it.html

### 30. B&B Le Viole Bianche
- **id:** `111a7183-099c-45a4-8331-f7d20d14e9d7`
- **source:** onboarding
- **slug:** `b-b-le-viole-bianche-albiano-d-ivrea`
- **città:** Albiano d'Ivrea
- **indirizzo:** Str. Simonti, 4, 10010 Albiano d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-viole-bianche-albiano-d-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10184396139113343669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-viole-bianche-albiano-d-ivrea.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
