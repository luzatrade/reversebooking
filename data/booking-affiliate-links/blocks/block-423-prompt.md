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

## Batch 423 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Airport Inn Preturo
- **id:** `e3c46bd5-fab9-4730-9b62-9edf4201d4bb`
- **source:** onboarding
- **slug:** `airport-inn-preturo-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Carlo d'Angiò, 23, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airport-inn-preturo-l-aquila
- **sito:** https://preturo.hotelt1.top/
- **Google Maps:** https://maps.google.com/?cid=4115071710241014049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airport-inn-preturo-l-aquila.it.html

### 2. B&B La Fonte
- **id:** `5777d05b-c4d8-434d-a546-68bfa8dca168`
- **source:** onboarding
- **slug:** `b-b-la-fonte-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via del Fiume, 22, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fonte-l-aquila
- **sito:** http://www.beblafontedilaquila.it/
- **Google Maps:** https://maps.google.com/?cid=2909607557973370462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fonte-l-aquila.it.html

### 3. Hotel Il Portichetto
- **id:** `d11d28b8-0ede-41d2-b3ab-1f1e66765363`
- **source:** onboarding
- **slug:** `hotel-il-portichetto-l-aquila`
- **città:** L'Aquila
- **indirizzo:** s.s. 80, km 5, 800, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-portichetto-l-aquila
- **sito:** http://www.hotelilportichetto.it/
- **Google Maps:** https://maps.google.com/?cid=11735239603435526661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-portichetto-l-aquila.it.html

### 4. Hotel La Compagnia Del Viaggiatore
- **id:** `d4a6a40c-0c2c-43a3-bf42-83802c39d371`
- **source:** onboarding
- **slug:** `hotel-la-compagnia-del-viaggiatore-l-aquila`
- **città:** L'Aquila
- **indirizzo:** SS80, 159, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-compagnia-del-viaggiatore-l-aquila
- **sito:** http://compagniadelviaggiatore.it/
- **Google Maps:** https://maps.google.com/?cid=5815598875723138167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-compagnia-del-viaggiatore-l-aquila.it.html

### 5. Hotel La Valle dell'Aquila
- **id:** `60e1df5d-dbf5-4040-8275-bdee7924bbff`
- **source:** onboarding
- **slug:** `hotel-la-valle-dell-aquila-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Fura, 25, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-valle-dell-aquila-l-aquila
- **sito:** http://valleaquila.it/
- **Google Maps:** https://maps.google.com/?cid=13069845090849169928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-valle-dell-aquila-l-aquila.it.html

### 6. Hotel Residence Azzurro
- **id:** `7e5bf9be-b2a2-415e-b844-9513e546c12d`
- **source:** onboarding
- **slug:** `hotel-residence-azzurro-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Giovanni di Vincenzo, 2, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-azzurro-l-aquila
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5506796192653118278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-azzurro-l-aquila.it.html

### 7. il giardinaccio
- **id:** `386b32fa-c462-4532-9ffc-64fc6deb99bc`
- **source:** onboarding
- **slug:** `il-giardinaccio-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Str. Vicinale dell'Aterno, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardinaccio-l-aquila
- **sito:** https://ilgiardinacciolaquila.top/
- **Google Maps:** https://maps.google.com/?cid=8436554695758534839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardinaccio-l-aquila.it.html

### 8. IL QUERCETO DELLE MARINE
- **id:** `0bacfffd-9b26-4c95-85ee-f5f51e888bd0`
- **source:** onboarding
- **slug:** `il-querceto-delle-marine-borbona`
- **città:** L'Aquila
- **indirizzo:** Via Martin Luther King, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-querceto-delle-marine-borbona
- **sito:** https://www.ilquercetodellemarine.it/
- **Google Maps:** https://maps.google.com/?cid=18088084029463797964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-querceto-delle-marine-borbona.it.html

### 9. Il Roseto
- **id:** `f549f645-9966-426f-9ee7-6fb9a66a91a3`
- **source:** onboarding
- **slug:** `il-roseto-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Delle Aie, località, Via delle Aie, Piazza Cansatessa, 17, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-roseto-l-aquila
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15370694444202126335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-roseto-l-aquila.it.html

### 10. La Dimora di Stefy - Bed & Breakfast
- **id:** `715b8867-88e3-4f72-a260-914f76ec03ec`
- **source:** onboarding
- **slug:** `la-dimora-di-stefy-bed-breakfast-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Francesco Paolo Tosti, 10B, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-stefy-bed-breakfast-l-aquila
- **sito:** https://www.ladimoradistefy.com/
- **Google Maps:** https://maps.google.com/?cid=609375540812165519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-stefy-bed-breakfast-l-aquila.it.html

### 11. Locanda fonte dell'orso
- **id:** `75b52fa1-e561-4029-9f84-ffab30ca8d8a`
- **source:** onboarding
- **slug:** `locanda-fonte-dell-orso-l-aquila`
- **città:** L'Aquila
- **indirizzo:** S.P. 30 km 5,5, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-fonte-dell-orso-l-aquila
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15905293107302490543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-fonte-dell-orso-l-aquila.it.html

### 12. Relais Magione Papale
- **id:** `1c7cc193-38be-4b40-b001-4df46186d244`
- **source:** onboarding
- **slug:** `relais-magione-papale-borgorose`
- **città:** L'Aquila
- **indirizzo:** Via Porta Napoli, 67/1, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-magione-papale-borgorose
- **sito:** http://www.magionepapale.it/
- **Google Maps:** https://maps.google.com/?cid=621365173281573863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-magione-papale-borgorose.it.html

### 13. Room & Breakfast Oasi del Vetoio
- **id:** `7090c38d-0392-46a4-aebd-21cfaa63e331`
- **source:** onboarding
- **slug:** `room-breakfast-oasi-del-vetoio-borbona`
- **città:** L'Aquila
- **indirizzo:** Str. Lago di Vetoio, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-oasi-del-vetoio-borbona
- **sito:** http://www.bb-vetoio.it/
- **Google Maps:** https://maps.google.com/?cid=6870415638847895804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-oasi-del-vetoio-borbona.it.html

### 14. Sweet Home
- **id:** `9da5394d-dc4e-498b-b914-16d6cc90ea8b`
- **source:** onboarding
- **slug:** `sweet-home-borbona`
- **città:** L'Aquila
- **indirizzo:** Via Amiternum, n. 32, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-home-borbona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4733163271976925987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-home-borbona.it.html

### 15. B&B Villa Albina
- **id:** `fcd0546c-71d9-4452-9592-2fb2c941c263`
- **source:** onboarding
- **slug:** `b-b-villa-albina-casalgrasso`
- **città:** La Loggia
- **indirizzo:** Via Piave, 91, 10040 La Loggia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-albina-casalgrasso
- **sito:** https://bbvillaalbina.com/
- **Google Maps:** https://maps.google.com/?cid=4310991400868599965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-albina-casalgrasso.it.html

### 16. Gentarrubia B&B
- **id:** `7b5f2fbc-3ee8-4dda-a23d-1ad500dbe89e`
- **source:** onboarding
- **slug:** `gentarrubia-b-b-capoterra`
- **città:** La Maddalena
- **indirizzo:** Via Berna, 8, 09012 La Maddalena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gentarrubia-b-b-capoterra
- **sito:** https://www.gentarrubia.com/
- **Google Maps:** https://maps.google.com/?cid=2650383693643300365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gentarrubia-b-b-capoterra.it.html

### 17. Affittacamere CA’STELLA
- **id:** `25a9dea5-6f24-401f-863c-c0a3e2601c23`
- **source:** onboarding
- **slug:** `affittacamere-ca-stella-la-morra`
- **città:** La Morra
- **indirizzo:** Via XX Settembre, 44, Via XX Settembre, 1, 12064 La Morra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ca-stella-la-morra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14208379817761158565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ca-stella-la-morra.it.html

### 18. Affittacamere Casamatta
- **id:** `9d541071-5f93-43c7-83ac-e55d121a1394`
- **source:** onboarding
- **slug:** `affittacamere-casamatta-la-morra`
- **città:** La Morra
- **indirizzo:** Borgata Castagni, 5, 12064 La Morra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casamatta-la-morra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11505822604697361341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casamatta-la-morra.it.html

### 19. Agriturismo Cascina Rocca B&B
- **id:** `f624cf80-95c6-4f70-b45b-68fb6b27934b`
- **source:** onboarding
- **slug:** `agriturismo-cascina-rocca-b-b-la-morra`
- **città:** La Morra
- **indirizzo:** Frazione Annunziata Rocca 117/B, 12064 La Morra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-rocca-b-b-la-morra
- **sito:** https://www.cascinarocca.com/
- **Google Maps:** https://maps.google.com/?cid=4869011263298243989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-rocca-b-b-la-morra.it.html

### 20. Agriturismo nelle Langhe - Il Gelso - appartamenti nella Valle del Barolo
- **id:** `4eed5622-9495-4b9e-8532-992fff7e4948`
- **source:** onboarding
- **slug:** `agriturismo-nelle-langhe-il-gelso-appartamenti-n-balangero`
- **città:** La Morra
- **indirizzo:** Borgata Croera, 34, 12064 La Morra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nelle-langhe-il-gelso-appartamenti-n-balangero
- **sito:** https://www.agriturismoilgelso.it/
- **Google Maps:** https://maps.google.com/?cid=17319190761247221247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nelle-langhe-il-gelso-appartamenti-n-balangero.it.html

### 21. Alba Morus Guest House
- **id:** `f6f1f3f4-fc28-4e21-92a7-36782eda3084`
- **source:** onboarding
- **slug:** `alba-morus-guest-house-la-morra`
- **città:** La Morra
- **indirizzo:** Borgo Garassini, 68, 12064 La Morra CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-morus-guest-house-la-morra
- **sito:** http://albamorus.it/
- **Google Maps:** https://maps.google.com/?cid=3555236218209885074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-morus-guest-house-la-morra.it.html

### 22. Albergo Cheverel
- **id:** `b7deabf3-a4ca-49b6-b60a-4b3d8c5e12e4`
- **source:** onboarding
- **slug:** `albergo-cheverel-la-salle`
- **città:** La Salle
- **indirizzo:** Frazione Cheverel, 154, 11015 La Salle AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cheverel-la-salle
- **sito:** https://www.cheverel.it/
- **Google Maps:** https://maps.google.com/?cid=16359216143362646480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cheverel-la-salle.it.html

### 23. Hotel Aurora
- **id:** `ec36e15a-b6ef-40ac-b93a-0336a47e1781`
- **source:** onboarding
- **slug:** `hotel-aurora-la-spezia`
- **città:** La Spezia
- **indirizzo:** Via Fiume, 143, 19122 La Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-la-spezia
- **sito:** https://hotelaurora.italia-it.info/it/
- **Google Maps:** https://maps.google.com/?cid=2508071331558789699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-la-spezia.it.html

### 24. Hotel Nella
- **id:** `763db17a-3776-4d35-866d-2bf5dd22201c`
- **source:** onboarding
- **slug:** `hotel-nella-la-spezia`
- **città:** La Spezia
- **indirizzo:** Via Genova, 591, 19134 La Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nella-la-spezia
- **sito:** http://www.hotelnella.com/
- **Google Maps:** https://maps.google.com/?cid=7885915809439830590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nella-la-spezia.it.html

### 25. Il Portico affittacamere
- **id:** `5305f19d-61d1-4400-bd0f-3b23fed3b155`
- **source:** onboarding
- **slug:** `il-portico-affittacamere-la-spezia`
- **città:** La Spezia
- **indirizzo:** Piazza Giulio Beverini, 4, 19121 La Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portico-affittacamere-la-spezia
- **sito:** https://affittacamereilporticoldg.italia-it.info/it/
- **Google Maps:** https://maps.google.com/?cid=16020646763643033976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portico-affittacamere-la-spezia.it.html

### 26. La Rosa del Golfo dei Poeti
- **id:** `3c93307b-939b-44b2-a515-0a21b7b57b78`
- **source:** onboarding
- **slug:** `la-rosa-del-golfo-dei-poeti-la-spezia`
- **città:** La Spezia
- **indirizzo:** Corso Nazionale, 320, 19125 La Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-del-golfo-dei-poeti-la-spezia
- **sito:** https://larosadelgolfodeipoeti.eu/
- **Google Maps:** https://maps.google.com/?cid=524729561967927405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-del-golfo-dei-poeti-la-spezia.it.html

### 27. Lia Art Hotel
- **id:** `062bd450-7d18-44fd-84a0-ea1cdd3b661b`
- **source:** onboarding
- **slug:** `lia-art-hotel-la-spezia`
- **città:** La Spezia
- **indirizzo:** Via Giovanni Costantini, 48, 19124 La Spezia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lia-art-hotel-la-spezia
- **sito:** https://www.liarthotel.it/
- **Google Maps:** https://maps.google.com/?cid=12368719915223855170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lia-art-hotel-la-spezia.it.html

### 28. Agriturismo Galbusera Bianca
- **id:** `9020ffee-c08c-4cbe-856e-dd1a7a0bc3a9`
- **source:** onboarding
- **slug:** `agriturismo-galbusera-bianca-agrate-brianza`
- **città:** La Valletta Brianza
- **indirizzo:** Via Galbusera Bianca, 2, 23888 La Valletta Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-galbusera-bianca-agrate-brianza
- **sito:** https://www.oasigalbuserabianca.it/
- **Google Maps:** https://maps.google.com/?cid=12954655677716232446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-galbusera-bianca-agrate-brianza.it.html

### 29. Bed and Breakfast Sweet Home Ischia
- **id:** `65997554-59fe-4468-8af4-954683513167`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sweet-home-ischia-lacco-ameno`
- **città:** Lacco Ameno
- **indirizzo:** Via Circonvallazione, 155, 80076 Lacco Ameno NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sweet-home-ischia-lacco-ameno
- **sito:** https://sweet-home.italyhotels.top/
- **Google Maps:** https://maps.google.com/?cid=10805781060344268429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sweet-home-ischia-lacco-ameno.it.html

### 30. Agriturismo Bozzone
- **id:** `2c2c8a41-ffe3-4cdf-ba2e-df8e1858954f`
- **source:** onboarding
- **slug:** `agriturismo-bozzone-lacedonia`
- **città:** Lacedonia
- **indirizzo:** SS303, 83046 Lacedonia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bozzone-lacedonia
- **sito:** https://agriturismo-bozzone.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=16018379686942255385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bozzone-lacedonia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
