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

## Batch 194 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Condino
- **id:** `616223a9-84e6-43ec-8477-648ee1705138`
- **source:** onboarding
- **slug:** `hotel-condino-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Roma, 21, 38083 Borgo Chiese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-condino-borgo-chiese
- **sito:** http://www.hotelcondino.it/
- **Google Maps:** https://maps.google.com/?cid=2073257329628552503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-condino-borgo-chiese.it.html

### 2. Hotel My Ledro
- **id:** `4081a31a-7478-4b4e-b8d3-6f53237a6a8c`
- **source:** onboarding
- **slug:** `hotel-my-ledro-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Viale A. Foletto, 3, 38067 Pieve di Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-my-ledro-borgo-chiese
- **sito:** http://www.garnimyledro.it/
- **Google Maps:** https://maps.google.com/?cid=14349933494491266871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-my-ledro-borgo-chiese.it.html

### 3. Hotel Ristorante da Rita
- **id:** `a03ddb8e-68fc-45da-90a4-4e17a6928fbf`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-rita-anfo`
- **città:** Borgo Chiese
- **indirizzo:** Via Roma, 140, 38083 Borgo Chiese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-rita-anfo
- **sito:** http://www.hoteldarita.it/
- **Google Maps:** https://maps.google.com/?cid=10053609608868451681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-rita-anfo.it.html

### 4. Ristorante Pizzeria Hotel Aurora
- **id:** `cc7f0224-5a87-4bfe-aa83-a3d1efa4f3e7`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-hotel-aurora-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Statale del Caffaro, 139, 38083 Cimego TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-hotel-aurora-borgo-chiese
- **sito:** https://hotelaurora.tn.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=4637264185337835055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-hotel-aurora-borgo-chiese.it.html

### 5. Silvana - Hotel
- **id:** `0dc86717-cf82-4cdd-92e5-c205e37cdaba`
- **source:** onboarding
- **slug:** `silvana-hotel-borgo-chiese`
- **città:** Borgo Chiese
- **indirizzo:** Via Nuova, 4, 38060 Pieve di Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/silvana-hotel-borgo-chiese
- **sito:** http://www.albergosilvanaledro.it/
- **Google Maps:** https://maps.google.com/?cid=16816407780985560615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/silvana-hotel-borgo-chiese.it.html

### 6. Hotel Ristorante San Massimo
- **id:** `da1bbbcc-a688-418f-8122-537c9f327539`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-massimo-borgo-d-ale`
- **città:** Borgo d'Ale
- **indirizzo:** Corso XXV Aprile, 18, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-massimo-borgo-d-ale
- **sito:** https://hotel-ristorante-san-massimo.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=14877240770159615717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-massimo-borgo-d-ale.it.html

### 7. Agritur Pisani
- **id:** `bc50a8d2-5393-4c04-bff9-ad1c677758cb`
- **source:** onboarding
- **slug:** `agritur-pisani-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Frazione Salobbi, 7, 38012 Brez TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-pisani-borgo-d-anaunia
- **sito:** http://www.agriturpisani.it/
- **Google Maps:** https://maps.google.com/?cid=17527219203881748158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-pisani-borgo-d-anaunia.it.html

### 8. Albergo Bucaneve
- **id:** `cf4bc410-8be3-4283-a0e6-c59fbb6a899b`
- **source:** onboarding
- **slug:** `albergo-bucaneve-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Viale Belvedere, 20, 38013 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bucaneve-borgo-d-anaunia
- **sito:** http://www.albergo-bucaneve.it/
- **Google Maps:** https://maps.google.com/?cid=5348492454078979271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bucaneve-borgo-d-anaunia.it.html

### 9. Albergo Centro Studi Zancan
- **id:** `5aa61918-502f-4c8e-a89f-635016571682`
- **source:** onboarding
- **slug:** `albergo-centro-studi-zancan-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Viale Alpino, 8, 38013 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centro-studi-zancan-borgo-d-anaunia
- **sito:** https://bookingit.cyou/albergo-centro-studi-2s1cr8
- **Google Maps:** https://maps.google.com/?cid=14534454805497007563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centro-studi-zancan-borgo-d-anaunia.it.html

### 10. Falchetto Experience
- **id:** `3dba7687-22f5-47fd-b4fa-b31e7f00e7cf`
- **source:** onboarding
- **slug:** `falchetto-experience-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** località Regole, di, 38011 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/falchetto-experience-borgo-d-anaunia
- **sito:** http://www.hotelilfalchetto.it/
- **Google Maps:** https://maps.google.com/?cid=13820750179940546130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/falchetto-experience-borgo-d-anaunia.it.html

### 11. Hotel Belsoggiorno
- **id:** `d532b950-4b18-4da1-b64c-55ee673cd502`
- **source:** onboarding
- **slug:** `hotel-belsoggiorno-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Miravalle, 7, 38013 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belsoggiorno-borgo-d-anaunia
- **sito:** https://www.belsoggiornotrentino.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite
- **Google Maps:** https://maps.google.com/?cid=9772010574711149858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belsoggiorno-borgo-d-anaunia.it.html

### 12. Hotel Giusy (Alex hotel)nuova gestione
- **id:** `7db94420-1a89-49de-bb00-5cdebfc7f622`
- **source:** onboarding
- **slug:** `hotel-giusy-alex-hotel-nuova-gestione-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Viale Belvedere, 9, 38013 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giusy-alex-hotel-nuova-gestione-borgo-d-anaunia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9017606225000937804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giusy-alex-hotel-nuova-gestione-borgo-d-anaunia.it.html

### 13. Hotel La Montanina
- **id:** `ce3d395f-4d79-4641-8b03-36889ab8c1a1`
- **source:** onboarding
- **slug:** `hotel-la-montanina-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Miravalle, 16, 38013 Malosco TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-montanina-borgo-d-anaunia
- **sito:** http://www.lamontanina.it/
- **Google Maps:** https://maps.google.com/?cid=11190971330413894223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-montanina-borgo-d-anaunia.it.html

### 14. Hotel Lago Smeraldo
- **id:** `66184ade-0f61-4c89-a025-c6c85cbd71f6`
- **source:** onboarding
- **slug:** `hotel-lago-smeraldo-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Lago Smeraldo, 12, 38013 Fondo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lago-smeraldo-borgo-d-anaunia
- **sito:** http://www.hotellagosmeraldo.it/
- **Google Maps:** https://maps.google.com/?cid=6626565671667742511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lago-smeraldo-borgo-d-anaunia.it.html

### 15. Hotel Milano - Fondo
- **id:** `17afa1c2-a5c0-4409-aea5-5c64f2fb23aa`
- **source:** onboarding
- **slug:** `hotel-milano-fondo-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Palade, 62, 38013 Fondo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-fondo-borgo-d-anaunia
- **sito:** https://www.fondazioneatm.it/it/strutture-alberghiere/hotel-milano.html
- **Google Maps:** https://maps.google.com/?cid=1096358104611996613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-fondo-borgo-d-anaunia.it.html

### 16. Hotel Panorama
- **id:** `2ec2cd7d-335a-46af-a840-4504604113f5`
- **source:** onboarding
- **slug:** `hotel-panorama-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Viale Panorama, 6, 38013 Borgo d'Anaunia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-borgo-d-anaunia
- **sito:** http://www.hotelpanorama.to/
- **Google Maps:** https://maps.google.com/?cid=3007223821243400210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-borgo-d-anaunia.it.html

### 17. MOLIN DEI MAGHI
- **id:** `878977c9-c8b8-4659-ad41-a0fe37d5d82a`
- **source:** onboarding
- **slug:** `molin-dei-maghi-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Lago Smeraldo, 26, 38013 Fondo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/molin-dei-maghi-borgo-d-anaunia
- **sito:** https://molindeimaghi.com/
- **Google Maps:** https://maps.google.com/?cid=12873173701303832652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/molin-dei-maghi-borgo-d-anaunia.it.html

### 18. Panoramahotel Penegal
- **id:** `422f62df-8a91-4bda-a70a-12d921e28990`
- **source:** onboarding
- **slug:** `panoramahotel-penegal-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Monte Penegal, 8, 38010 Ruffrè-Mendola TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panoramahotel-penegal-borgo-d-anaunia
- **sito:** http://www.penegal.it/
- **Google Maps:** https://maps.google.com/?cid=16394879794355556364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panoramahotel-penegal-borgo-d-anaunia.it.html

### 19. Ristorante&Birreria Bar Al Canyon (ex Pub America)
- **id:** `51ef6873-ecd7-4570-97ed-e05fcbe55e4b`
- **source:** onboarding
- **slug:** `ristorante-birreria-bar-al-canyon-ex-pub-america-borgo-d-anaunia`
- **città:** Borgo d'Anaunia
- **indirizzo:** Via Lago Smeraldo, 2, 38013 Fondo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-birreria-bar-al-canyon-ex-pub-america-borgo-d-anaunia
- **sito:** http://www.alcanyon.com/
- **Google Maps:** https://maps.google.com/?cid=17594015092291653030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-birreria-bar-al-canyon-ex-pub-america-borgo-d-anaunia.it.html

### 20. Albergo Ginevra
- **id:** `18b8b0d5-f8f5-4998-9517-a0c216292a30`
- **source:** onboarding
- **slug:** `albergo-ginevra-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via Nazionale, 14, 38087 Roncone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ginevra-borgo-lares
- **sito:** https://www.albergoginevra.com/
- **Google Maps:** https://maps.google.com/?cid=11898092084564497612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ginevra-borgo-lares.it.html

### 21. Albergo Ristorante Serena
- **id:** `6c6400e8-a127-4310-9365-eed84bb24b89`
- **source:** onboarding
- **slug:** `albergo-ristorante-serena-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via Roma, 133, 38087 Breguzzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-serena-borgo-lares
- **sito:** https://albergo-ristorante-serena.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=3674169248980548476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-serena-borgo-lares.it.html

### 22. Albergo Ristorante Trento
- **id:** `3e0c159e-41df-4be8-87e3-03d70e2c87f5`
- **source:** onboarding
- **slug:** `albergo-ristorante-trento-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via Roma, 52, 38087 Breguzzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-trento-borgo-lares
- **sito:** http://www.hotel-trento.it/
- **Google Maps:** https://maps.google.com/?cid=12525253970069180208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-trento-borgo-lares.it.html

### 23. Albergo Roncone
- **id:** `7b14e92a-2452-4e51-8b71-4a6079c648cc`
- **source:** onboarding
- **slug:** `albergo-roncone-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via Nazionale, 10, 38087 Roncone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-roncone-borgo-lares
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15547404800432628220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-roncone-borgo-lares.it.html

### 24. Albergo Rosa Alpina
- **id:** `09ea16af-b80c-43f9-b4dc-1bbf3c012aa8`
- **source:** onboarding
- **slug:** `albergo-rosa-alpina-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Frazione Stumiaga, 8, 38075 Fiavè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rosa-alpina-borgo-lares
- **sito:** https://www.hotel-rosalpina.com/
- **Google Maps:** https://maps.google.com/?cid=5369768405678733481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rosa-alpina-borgo-lares.it.html

### 25. Campeggio e Area sosta camper Paradiso Terrestre
- **id:** `d6d64072-840e-4c87-a111-d01ebc701344`
- **source:** onboarding
- **slug:** `campeggio-e-area-sosta-camper-paradiso-terrestre-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** località al canal, 3, 38071 Cavrasto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-e-area-sosta-camper-paradiso-terrestre-borgo-lares
- **sito:** http://www.agricampeggioparadiso.com/
- **Google Maps:** https://maps.google.com/?cid=7486922969746175596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-e-area-sosta-camper-paradiso-terrestre-borgo-lares.it.html

### 26. Chalet al Monte di Zuclo - Tione
- **id:** `d530fcd5-7ca9-48d1-9c8a-1b5f638d220d`
- **source:** onboarding
- **slug:** `chalet-al-monte-di-zuclo-tione-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via al Monte di -Tione di Trento TN, 38079 Borgo Lares TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-al-monte-di-zuclo-tione-borgo-lares
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5874048426127208418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-al-monte-di-zuclo-tione-borgo-lares.it.html

### 27. Hotel Milano
- **id:** `430a0002-b11f-44f3-ae47-1263e39daf08`
- **source:** onboarding
- **slug:** `hotel-milano-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Via Circonvallazione, 80, 38079 Tione di Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-borgo-lares
- **sito:** http://www.hotelmilanotione.com/
- **Google Maps:** https://maps.google.com/?cid=689122417553644796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-borgo-lares.it.html

### 28. Hotel Pizzeria La Pineta
- **id:** `926002c5-b42b-434c-afae-6899ab27e122`
- **source:** onboarding
- **slug:** `hotel-pizzeria-la-pineta-borgo-lares`
- **città:** Borgo Lares
- **indirizzo:** Località Pineta, 38075 Fiavè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pizzeria-la-pineta-borgo-lares
- **sito:** http://www.lapinetahotel.info/
- **Google Maps:** https://maps.google.com/?cid=1819655697856116433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pizzeria-la-pineta-borgo-lares.it.html

### 29. Agriturismo Olianina
- **id:** `188981e3-5315-4564-a613-855297a9640d`
- **source:** onboarding
- **slug:** `agriturismo-olianina-bergantino`
- **città:** Borgo Mantovano
- **indirizzo:** Via Gaiardina, 4, 46036 Borgo Mantovano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-olianina-bergantino
- **sito:** http://www.agriturismolianina.it/
- **Google Maps:** https://maps.google.com/?cid=12579907277204222689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-olianina-bergantino.it.html

### 30. B&B La Torre Revere
- **id:** `8f687ce7-8aae-4b85-96eb-e4909a9f5eb3`
- **source:** onboarding
- **slug:** `b-b-la-torre-revere-borgo-mantovano`
- **città:** Borgo Mantovano
- **indirizzo:** Via Silvio Pellico, 3, 46036 Revere MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-revere-borgo-mantovano
- **sito:** https://bb-la-torre-revere.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=9131538181170200138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-revere-borgo-mantovano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
