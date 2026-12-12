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

## Batch 576 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Tenuta Santo Stefano
- **id:** `f72a6131-6bc1-4583-8445-0ae37498fd6e`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-santo-stefano-santo-stefano-del-sole`
- **città:** Santo Stefano del Sole
- **indirizzo:** SP17, 83050 Santo Stefano del Sole AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-santo-stefano-santo-stefano-del-sole
- **sito:** https://agriturismotenutasantostefano.it/
- **Google Maps:** https://maps.google.com/?cid=8131800192469084091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-santo-stefano-santo-stefano-del-sole.it.html

### 2. Casa Borgo in Irpinia - Il Gelsomino
- **id:** `e6026c6c-065a-4d68-a427-d1fdff63478c`
- **source:** onboarding
- **slug:** `casa-borgo-in-irpinia-il-gelsomino-santo-stefano-del-sole`
- **città:** Santo Stefano del Sole
- **indirizzo:** Via Vito Vingo, 40, 83050 Santo Stefano del Sole AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-borgo-in-irpinia-il-gelsomino-santo-stefano-del-sole
- **sito:** https://ruralis.com/
- **Google Maps:** https://maps.google.com/?cid=18022554281849014483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-borgo-in-irpinia-il-gelsomino-santo-stefano-del-sole.it.html

### 3. Hotel Il Ciliegio
- **id:** `64294a16-ee3b-4309-805e-30b1d0c51397`
- **source:** onboarding
- **slug:** `hotel-il-ciliegio-santo-stefano-del-sole`
- **città:** Santo Stefano del Sole
- **indirizzo:** Via S. Pietro, 28, 83050 Santo Stefano del Sole AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-ciliegio-santo-stefano-del-sole
- **sito:** https://www.hotelilciliegio.com/
- **Google Maps:** https://maps.google.com/?cid=10989173165597712110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-ciliegio-santo-stefano-del-sole.it.html

### 4. Agriturismo Serra Moneta
- **id:** `311e97dc-d976-415b-b02b-26b96b0b1a12`
- **source:** onboarding
- **slug:** `agriturismo-serra-moneta-alia`
- **città:** Santo Stefano Quisquina
- **indirizzo:** Contrada Margimuto, 92020 Santo Stefano Quisquina AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-serra-moneta-alia
- **sito:** http://agriturismoserramoneta.it/
- **Google Maps:** https://maps.google.com/?cid=7442999688918106940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-serra-moneta-alia.it.html

### 5. Casa Quisquina
- **id:** `2d933485-4d5b-497e-b21b-25b26a1dd9f1`
- **source:** onboarding
- **slug:** `casa-quisquina-santo-stefano-quisquina`
- **città:** Santo Stefano Quisquina
- **indirizzo:** Via Palma, 50, 92020 Santo Stefano Quisquina AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-quisquina-santo-stefano-quisquina
- **sito:** https://www.bnbcasaquisquina.it/
- **Google Maps:** https://maps.google.com/?cid=1440073426866747662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-quisquina-santo-stefano-quisquina.it.html

### 6. OSPITALITA' MELIA
- **id:** `8cc40827-29a4-4032-9c92-8987c383465f`
- **source:** onboarding
- **slug:** `ospitalita-melia-santo-stefano-quisquina`
- **città:** Santo Stefano Quisquina
- **indirizzo:** Via Arco, 17, 92020 Santo Stefano Quisquina AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitalita-melia-santo-stefano-quisquina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12444324946258792021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitalita-melia-santo-stefano-quisquina.it.html

### 7. B&B SOFIA
- **id:** `4df8b685-4208-468d-9bc4-af3d6412a4fc`
- **source:** onboarding
- **slug:** `b-b-sofia-santo-stefano-ticino`
- **città:** Santo Stefano Ticino
- **indirizzo:** Via Don Giuseppe Oldrati, 9, 20010 Santo Stefano Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sofia-santo-stefano-ticino
- **sito:** https://bb-sofia.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18274222890311555515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sofia-santo-stefano-ticino.it.html

### 8. Al Romito
- **id:** `9d8afe74-6668-41d9-aded-69b05e5c4c42`
- **source:** onboarding
- **slug:** `al-romito-santopadre`
- **città:** Santopadre
- **indirizzo:** Via Madonna delle Fosse, 1, 03030 Santopadre FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-romito-santopadre
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7912901107255424653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-romito-santopadre.it.html

### 9. B&B Castrum
- **id:** `219054d2-e962-4536-b121-bdad918e99a3`
- **source:** onboarding
- **slug:** `b-b-castrum-santopadre`
- **città:** Santopadre
- **indirizzo:** Piazza Guglielmo Marconi, 03030 Santopadre FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castrum-santopadre
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5431054448649408513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castrum-santopadre.it.html

### 10. Amphitrite Suites Santorini
- **id:** `2a8040d8-226c-409f-94dc-2c5ceb448a1b`
- **source:** onboarding
- **slug:** `amphitrite-suites-santorini-santorini`
- **città:** Santorini
- **indirizzo:** Βόθωνας 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amphitrite-suites-santorini-santorini
- **sito:** http://www.amphitritesuites.gr/
- **Google Maps:** https://maps.google.com/?cid=4819811769662430296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amphitrite-suites-santorini-santorini.it.html

### 11. Arotron Santorini
- **id:** `a3e0a132-9beb-4dd4-9488-0f1ec7aa9648`
- **source:** onboarding
- **slug:** `arotron-santorini-santorini`
- **città:** Santorini
- **indirizzo:** Pyrgos Kallistis 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arotron-santorini-santorini
- **sito:** https://arotronsantorini.com/
- **Google Maps:** https://maps.google.com/?cid=16306984959895938653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arotron-santorini-santorini.it.html

### 12. Art Hotel Santorini
- **id:** `3cd27796-5e9a-4a4f-bc2b-99077099bf30`
- **source:** onboarding
- **slug:** `art-hotel-santorini-santorini`
- **città:** Santorini
- **indirizzo:** Pyrgos Kallistis 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-santorini-santorini
- **sito:** https://www.arthotelsantorini.com/?utm_source=gmb&utm_medium=site&utm_campaign=arthotelsantorini
- **Google Maps:** https://maps.google.com/?cid=625568817265014674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-santorini-santorini.it.html

### 13. Deep Earth Villas
- **id:** `361458eb-fa1c-4ce1-a3c5-15d7d65a0c2e`
- **source:** onboarding
- **slug:** `deep-earth-villas-santorini`
- **città:** Santorini
- **indirizzo:** Exo Gonia 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/deep-earth-villas-santorini
- **sito:** http://www.deepearthvillas.gr/
- **Google Maps:** https://maps.google.com/?cid=17743543543555678365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/deep-earth-villas-santorini.it.html

### 14. Hotel Daedalous
- **id:** `31139abf-c192-49f6-94bd-031030977dfe`
- **source:** onboarding
- **slug:** `hotel-daedalous-santorini`
- **città:** Santorini
- **indirizzo:** Santorini 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-daedalous-santorini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1391355403063577306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-daedalous-santorini.it.html

### 15. Hotel Orizontes Santorini
- **id:** `4c8d906c-cdc8-4137-93d0-3a7e04ff8b97`
- **source:** onboarding
- **slug:** `hotel-orizontes-santorini-santorini`
- **città:** Santorini
- **indirizzo:** Pyrgos Kallistis 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orizontes-santorini-santorini
- **sito:** https://www.smyhotels.com/hotel-orizontes-santorini.html?utm_source=google&utm_medium=organic&utm_campaign=google-my-business&utm_term=google-local&utm_id=smy-orizontes-santorini
- **Google Maps:** https://maps.google.com/?cid=8246868862767884005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orizontes-santorini-santorini.it.html

### 16. Kalisperis Hotel
- **id:** `3d58dcbf-bf44-47e0-8e96-36ac69088d30`
- **source:** onboarding
- **slug:** `kalisperis-hotel-santorini`
- **città:** Santorini
- **indirizzo:** Βόθωνας, Epar.Od. Firon-Ormou Perissis, Mesaria 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalisperis-hotel-santorini
- **sito:** http://hotelkalisperis.gr/
- **Google Maps:** https://maps.google.com/?cid=16283671247922979355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalisperis-hotel-santorini.it.html

### 17. Kallos Imar Hotel
- **id:** `fb11150e-e2e7-4b02-91df-2cd32021095c`
- **source:** onboarding
- **slug:** `kallos-imar-hotel-santorini`
- **città:** Santorini
- **indirizzo:** Mesaria 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kallos-imar-hotel-santorini
- **sito:** https://www.kallosimarhotel.com/
- **Google Maps:** https://maps.google.com/?cid=8161035902568912198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kallos-imar-hotel-santorini.it.html

### 18. Lilium Hotel Santorini
- **id:** `02b54a42-72ca-492e-8e48-e9b7723f50ad`
- **source:** onboarding
- **slug:** `lilium-hotel-santorini-santorini`
- **città:** Santorini
- **indirizzo:** Fira, Φηρά 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lilium-hotel-santorini-santorini
- **sito:** https://www.liliumsantorini.com/
- **Google Maps:** https://maps.google.com/?cid=15386563799395432930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lilium-hotel-santorini-santorini.it.html

### 19. Petit Palace Suites
- **id:** `de9c5842-73d2-4411-85d1-79638f8c772b`
- **source:** onboarding
- **slug:** `petit-palace-suites-santorini`
- **città:** Santorini
- **indirizzo:** Fira 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petit-palace-suites-santorini
- **sito:** https://www.petitpalacesuites.gr/
- **Google Maps:** https://maps.google.com/?cid=17085758868552425305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petit-palace-suites-santorini.it.html

### 20. Santorini Luxury Suites - EXO
- **id:** `92bf1c6d-c8b3-4abf-bf54-5e2ded82f89e`
- **source:** onboarding
- **slug:** `santorini-luxury-suites-exo-santorini`
- **città:** Santorini
- **indirizzo:** Exo Gonia 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santorini-luxury-suites-exo-santorini
- **sito:** https://exosantorini.com/
- **Google Maps:** https://maps.google.com/?cid=7520335318071272863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santorini-luxury-suites-exo-santorini.it.html

### 21. Santorini Vinery Mansion
- **id:** `80bfffd4-2c49-4664-b8b3-45d94d8283fc`
- **source:** onboarding
- **slug:** `santorini-vinery-mansion-santorini`
- **città:** Santorini
- **indirizzo:** Exo Gonia 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santorini-vinery-mansion-santorini
- **sito:** https://santorini-vinery-mansion.gr/
- **Google Maps:** https://maps.google.com/?cid=1530631250678170794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santorini-vinery-mansion-santorini.it.html

### 22. Smy Santorini Suites & Villas
- **id:** `4294bf7e-84f8-451c-97a5-21dc1c1782ad`
- **source:** onboarding
- **slug:** `smy-santorini-suites-villas-santorini`
- **città:** Santorini
- **indirizzo:** Pyrgos Kallistis 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smy-santorini-suites-villas-santorini
- **sito:** https://www.smyhotels.com/smy-santorini-suites--villas.html?utm_source=google&utm_medium=organic&utm_campaign=google-my-business&utm_term=google-local&utm_id=smy-santorini-suites
- **Google Maps:** https://maps.google.com/?cid=5637473151299933847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smy-santorini-suites-villas-santorini.it.html

### 23. Villa Danezis
- **id:** `30fc73be-f780-4382-bac3-a6c3baee6301`
- **source:** onboarding
- **slug:** `villa-danezis-santorini`
- **città:** Santorini
- **indirizzo:** Epar.Od. Mesarias-Archeas Thiras, Thira 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-danezis-santorini
- **sito:** https://hotelscheck-in.com/villadanezis/en/
- **Google Maps:** https://maps.google.com/?cid=2563352921659950804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-danezis-santorini.it.html

### 24. Villa Manos
- **id:** `907fd71a-17f7-4b1d-b783-34d94dbaee9e`
- **source:** onboarding
- **slug:** `villa-manos-santorini`
- **città:** Santorini
- **indirizzo:** Karterádos 847 00
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-manos-santorini
- **sito:** http://www.villamanos.gr/
- **Google Maps:** https://maps.google.com/?cid=976497065264066151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-manos-santorini.it.html

### 25. Alloggi Alla Rotonda
- **id:** `032a1006-115a-4b83-8032-68f218c24ab2`
- **source:** onboarding
- **slug:** `alloggi-alla-rotonda-santorso`
- **città:** Santorso
- **indirizzo:** Via Garziere, 49, 36014 Santorso VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-alla-rotonda-santorso
- **sito:** https://staynow.eu/alloggi-alla-rotonda-cas-castelle/
- **Google Maps:** https://maps.google.com/?cid=16094687509877073369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-alla-rotonda-santorso.it.html

### 26. Antica Dimora del Gruccione
- **id:** `f0a5fdad-435c-4876-b43f-f4e10773fca7`
- **source:** onboarding
- **slug:** `antica-dimora-del-gruccione-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Via Michele Obinu, 31, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-del-gruccione-santu-lussurgiu
- **sito:** http://www.anticadimora.com/
- **Google Maps:** https://maps.google.com/?cid=16718766613059536302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-del-gruccione-santu-lussurgiu.it.html

### 27. B&B Il Lupo Rosso
- **id:** `c3e15e27-716e-49d5-a473-5baffec6205b`
- **source:** onboarding
- **slug:** `b-b-il-lupo-rosso-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Via Roma, 52, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-lupo-rosso-santu-lussurgiu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14724516543157037708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-lupo-rosso-santu-lussurgiu.it.html

### 28. B&B Linu Ruiu
- **id:** `063443ca-b3ec-4e79-8012-90ae0331d953`
- **source:** onboarding
- **slug:** `b-b-linu-ruiu-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Via Giovanni Maria Angioi, 79, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-linu-ruiu-santu-lussurgiu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=297321246935109769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-linu-ruiu-santu-lussurgiu.it.html

### 29. Deiana
- **id:** `32aecb32-70c1-438f-b1a8-ae0239e7aee9`
- **source:** onboarding
- **slug:** `deiana-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Viale Azuni, 86, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/deiana-santu-lussurgiu
- **sito:** https://www.booking.com/hotel/it/b-amp-b-jana.it.html?aid=304142&label=gen173nr-1FCAEoggI46AdIFFgEaHGIAQGYARS4ARjIAQzYAQHoAQH4AQKIAgGoAgS4Av-Y_qYGwAIB0gIkMTM1MGVmMDUtN2Y5ZC00YWExLWEwNjctZDIxNWU5M2FkZTY12AIF4AIB&sid=74c22bdb62bc092d9a665e914be478e6&dest_id=5381862;dest_type=hotel;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;srepoch=1692372169;srpvid=41496c0d4279035d;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=1261296037468371447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/deiana-santu-lussurgiu.it.html

### 30. Sa Murighessa albergo Santu Lussurgiu
- **id:** `b7c50049-4551-4b32-943b-b96cba5c769a`
- **source:** onboarding
- **slug:** `sa-murighessa-albergo-santu-lussurgiu-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Via Giovanni Maria Angioi, 125, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-murighessa-albergo-santu-lussurgiu-santu-lussurgiu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=615565744553684824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-murighessa-albergo-santu-lussurgiu-santu-lussurgiu.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
