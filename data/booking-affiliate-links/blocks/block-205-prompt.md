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

## Batch 205 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Cascina
- **id:** `644a3026-d4b5-461b-958d-28b6cfdd9fc7`
- **source:** onboarding
- **slug:** `la-cascina-bossolasco`
- **città:** Bossolasco
- **indirizzo:** Località Bossolaschetto, 9, 12060 Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-bossolasco
- **sito:** http://www.agriturismolacascina.net/
- **Google Maps:** https://maps.google.com/?cid=6411816517771719683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-bossolasco.it.html

### 2. La Panoramica
- **id:** `f9c0d98f-1eb7-4c76-b44d-4f75c53661f2`
- **source:** onboarding
- **slug:** `la-panoramica-bossolasco`
- **città:** Bossolasco
- **indirizzo:** via Circonvallazione, n.1, 12060 Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-panoramica-bossolasco
- **sito:** http://www.lapanoramica.com/
- **Google Maps:** https://maps.google.com/?cid=13845081947304856719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-panoramica-bossolasco.it.html

### 3. La Piazzetta Degli Artisti
- **id:** `ce9da92f-4ec3-46cf-9547-8d963f34d2e8`
- **source:** onboarding
- **slug:** `la-piazzetta-degli-artisti-bossolasco`
- **città:** Bossolasco
- **indirizzo:** Corso Travaglio, 4, 12060 Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-degli-artisti-bossolasco
- **sito:** https://alistraveltips.com/la-piazzetta-degli-artisti-boutique-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=1530152726889163868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-degli-artisti-bossolasco.it.html

### 4. Le due matote Relais
- **id:** `46861831-6bb6-4107-b05d-a1c01976c8c3`
- **source:** onboarding
- **slug:** `le-due-matote-relais-bossolasco`
- **città:** Bossolasco
- **indirizzo:** Località Curine Pratofreddo, Pratofreddo 1, 12060, Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-due-matote-relais-bossolasco
- **sito:** https://leduematote.com/
- **Google Maps:** https://maps.google.com/?cid=16312257810195774615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-due-matote-relais-bossolasco.it.html

### 5. Agriturismo La Casa di Botro
- **id:** `2731f491-8e5f-46b4-8eb4-0ca3912a1733`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-di-botro-botricello`
- **città:** Botricello
- **indirizzo:** Via Benigno Zaccagnini, 2, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-di-botro-botricello
- **sito:** http://www.botro.it/
- **Google Maps:** https://maps.google.com/?cid=8872646039059425759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-di-botro-botricello.it.html

### 6. Albamaris Guest House
- **id:** `37740c1c-d934-4c5d-b05a-cea4c1cfff12`
- **source:** onboarding
- **slug:** `albamaris-guest-house-botricello`
- **città:** Botricello
- **indirizzo:** Via Rosa Dei Venti, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albamaris-guest-house-botricello
- **sito:** http://albamaris.it/
- **Google Maps:** https://maps.google.com/?cid=11255303528568582934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albamaris-guest-house-botricello.it.html

### 7. B&B Da Agostino
- **id:** `c0cd9c2a-a45d-49c8-8972-3fea887be0ab`
- **source:** onboarding
- **slug:** `b-b-da-agostino-botricello`
- **città:** Botricello
- **indirizzo:** Via Magna Grecia, 73, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-agostino-botricello
- **sito:** http://www.daagostino.it/
- **Google Maps:** https://maps.google.com/?cid=2350294945749372201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-agostino-botricello.it.html

### 8. B&b La Scogliera
- **id:** `d0136479-0ea2-401b-990b-e29d871fad3f`
- **source:** onboarding
- **slug:** `b-b-la-scogliera-botricello`
- **città:** Botricello
- **indirizzo:** Via Pizzicarola, 6, 88841 Le Castella KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-scogliera-botricello
- **sito:** https://beblascogliera.it/
- **Google Maps:** https://maps.google.com/?cid=474126303110007577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-scogliera-botricello.it.html

### 9. Bed & Breakfast La Villetta
- **id:** `d9a66d9a-d567-47db-8bf2-3242dcece7e1`
- **source:** onboarding
- **slug:** `bed-breakfast-la-villetta-botricello`
- **città:** Botricello
- **indirizzo:** Via Ilaria Alpi, 1, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-villetta-botricello
- **sito:** http://bnb-lavilletta.com.es/
- **Google Maps:** https://maps.google.com/?cid=10211647845981594491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-villetta-botricello.it.html

### 10. Bruno Bed & Breakfast
- **id:** `21a6806e-23d5-4a03-a036-f2ef033db1e7`
- **source:** onboarding
- **slug:** `bruno-bed-breakfast-botricello`
- **città:** Botricello
- **indirizzo:** Viale Taranto, 19/c, 88050 Cropani Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bruno-bed-breakfast-botricello
- **sito:** http://www.bb-bruno.com/
- **Google Maps:** https://maps.google.com/?cid=9244827013982266719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bruno-bed-breakfast-botricello.it.html

### 11. Hotel Onda Bleu
- **id:** `7e84bd11-6135-47f4-a97d-43bc820f2ab2`
- **source:** onboarding
- **slug:** `hotel-onda-bleu-botricello`
- **città:** Botricello
- **indirizzo:** S.da Statale 106 Jonica, Km.212, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-onda-bleu-botricello
- **sito:** http://www.hotelondableu.it/
- **Google Maps:** https://maps.google.com/?cid=10755752244054397139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-onda-bleu-botricello.it.html

### 12. Hotel Park Jonio
- **id:** `27ab2d82-e164-45a5-ac52-ce78d2e90dc7`
- **source:** onboarding
- **slug:** `hotel-park-jonio-botricello`
- **città:** Botricello
- **indirizzo:** Via Mare Ionio, 32, 88842 Steccato di Cutro KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-park-jonio-botricello
- **sito:** http://www.hotelparkjonio.com/
- **Google Maps:** https://maps.google.com/?cid=17308269627378418228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-park-jonio-botricello.it.html

### 13. Hotel Ristorante Il Corsaro T.L.M. Sas
- **id:** `d0a47491-7d6a-4f8c-aeb5-5ff5df1877f8`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-corsaro-t-l-m-sas-botricello`
- **città:** Botricello
- **indirizzo:** Via Volandrino, 88841 Isola di Capo Rizzuto KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-corsaro-t-l-m-sas-botricello
- **sito:** https://hotelilcorsaro.it/
- **Google Maps:** https://maps.google.com/?cid=10501510566694792235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-corsaro-t-l-m-sas-botricello.it.html

### 14. La Casa di Peppino e Lucia
- **id:** `c351f09f-e49d-4120-a1bd-1b8c916e6df7`
- **source:** onboarding
- **slug:** `la-casa-di-peppino-e-lucia-botricello`
- **città:** Botricello
- **indirizzo:** Via Taranto, 31, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-peppino-e-lucia-botricello
- **sito:** http://www.lacasadipeppinoelucia.it/
- **Google Maps:** https://maps.google.com/?cid=2143313553165764820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-peppino-e-lucia-botricello.it.html

### 15. Marina del Marchese Beach Resort
- **id:** `e1e0f522-8050-45c2-a461-4bfaccfc23ee`
- **source:** onboarding
- **slug:** `marina-del-marchese-beach-resort-botricello`
- **città:** Botricello
- **indirizzo:** Via Marina di Bruni III, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marina-del-marchese-beach-resort-botricello
- **sito:** http://www.marinadelmarchese.com/
- **Google Maps:** https://maps.google.com/?cid=11026598782798546622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marina-del-marchese-beach-resort-botricello.it.html

### 16. Papavero Giallo
- **id:** `b4c11e7c-ca99-42ae-9279-b3ab74dabf22`
- **source:** onboarding
- **slug:** `papavero-giallo-botricello`
- **città:** Botricello
- **indirizzo:** Via Fosso, 6, 88841 Le Castella KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/papavero-giallo-botricello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=235837911474806421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/papavero-giallo-botricello.it.html

### 17. Sandhotel via De Gasperi Botricello
- **id:** `ec475658-d643-48cd-a8a4-c16deab94cf5`
- **source:** onboarding
- **slug:** `sandhotel-via-de-gasperi-botricello-botricello`
- **città:** Botricello
- **indirizzo:** Via De Gasperi, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sandhotel-via-de-gasperi-botricello-botricello
- **sito:** https://www.sandhotel.it/
- **Google Maps:** https://maps.google.com/?cid=669259464408436554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sandhotel-via-de-gasperi-botricello-botricello.it.html

### 18. Soc.Marina Del Marchese Sas
- **id:** `00ab4d7b-d5db-4846-8152-355fe38575c7`
- **source:** onboarding
- **slug:** `soc-marina-del-marchese-sas-botricello`
- **città:** Botricello
- **indirizzo:** Via Marina Di Bruni, Botricello, CZ 88070, 88070 Botricello CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soc-marina-del-marchese-sas-botricello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12742925585868353537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soc-marina-del-marchese-sas-botricello.it.html

### 19. La luna nel pozzo
- **id:** `0f30b8b7-8f45-4f1a-9b47-63130c7ab11e`
- **source:** onboarding
- **slug:** `la-luna-nel-pozzo-botrugno`
- **città:** Botrugno
- **indirizzo:** Via Tripoli, 34A, 73020 Botrugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luna-nel-pozzo-botrugno
- **sito:** https://www.instagram.com/lalunanelpozzo_bedandbreakfast?igsh=MTlhZ29qNWN3Nml5eQ%3D%3D&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=2454545135687237623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luna-nel-pozzo-botrugno.it.html

### 20. La Pigna Blu
- **id:** `85f2e4f9-bd85-43c7-8af1-58f9bd122e22`
- **source:** onboarding
- **slug:** `la-pigna-blu-botrugno`
- **città:** Botrugno
- **indirizzo:** Via Goffredo Mameli, 7, 73020 Botrugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pigna-blu-botrugno
- **sito:** https://www.airbnb.it/rooms/1037046815532713071
- **Google Maps:** https://maps.google.com/?cid=11488242606887882624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pigna-blu-botrugno.it.html

### 21. Le Vigne sull'Adda
- **id:** `5a1b73e9-7553-4474-a117-dbd70b731929`
- **source:** onboarding
- **slug:** `le-vigne-sull-adda-bottanuco`
- **città:** Bottanuco
- **indirizzo:** Via G. Parini, 24040 Bottanuco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vigne-sull-adda-bottanuco
- **sito:** http://www.affittacamerebeblevignesulladda.it/
- **Google Maps:** https://maps.google.com/?cid=11156752372858243537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vigne-sull-adda-bottanuco.it.html

### 22. Villa Cavour Ristorante & Hotel
- **id:** `ba1aedeb-979e-479b-9f98-e033ed42bd5a`
- **source:** onboarding
- **slug:** `villa-cavour-ristorante-hotel-bottanuco`
- **città:** Bottanuco
- **indirizzo:** Via C. Cavour, 24040 Bottanuco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cavour-ristorante-hotel-bottanuco
- **sito:** http://www.villacavour.com/
- **Google Maps:** https://maps.google.com/?cid=14984574749390218814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cavour-ristorante-hotel-bottanuco.it.html

### 23. B&B La Collina Botticino Bs
- **id:** `d9030df4-7f8d-4324-842f-b3c10e12002b`
- **source:** onboarding
- **slug:** `b-b-la-collina-botticino-bs-botticino`
- **città:** Botticino
- **indirizzo:** Via Raffaello, 14, 25082 Botticino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-botticino-bs-botticino
- **sito:** http://airbnb.com/h/lacollinabotticino
- **Google Maps:** https://maps.google.com/?cid=10073575049732191272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-botticino-bs-botticino.it.html

### 24. Da laura
- **id:** `24f1869c-d9c8-4f09-b7dc-d9a5161071f5`
- **source:** onboarding
- **slug:** `da-laura-bottidda`
- **città:** Bottidda
- **indirizzo:** Via Funtana Etza, 8, 07010 Bottidda SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-laura-bottidda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14065614610670073740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-laura-bottidda.it.html

### 25. Domos Antigas
- **id:** `d72ec66c-7f50-48ec-b4ac-f37c26fb33d6`
- **source:** onboarding
- **slug:** `domos-antigas-bottidda`
- **città:** Bottidda
- **indirizzo:** Via R. Elena, 57, 07010 Bottidda SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domos-antigas-bottidda
- **sito:** http://www.domosantigas.it/
- **Google Maps:** https://maps.google.com/?cid=16294282194244409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domos-antigas-bottidda.it.html

### 26. Agriturismo di Petru i 'Ntoni
- **id:** `3d94fd20-2f39-422e-ad2b-769672038b27`
- **source:** onboarding
- **slug:** `agriturismo-di-petru-i-ntoni-bova`
- **città:** Bova
- **indirizzo:** VIA FONDO LUCARI, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-di-petru-i-ntoni-bova
- **sito:** https://www.agriturismodipetruintoni.it/
- **Google Maps:** https://maps.google.com/?cid=3611911666794825802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-di-petru-i-ntoni-bova.it.html

### 27. B&B Kalòs experience
- **id:** `369840b5-3c64-4069-a11a-6cdc0c01f5f0`
- **source:** onboarding
- **slug:** `b-b-kalos-experience-bova`
- **città:** Bova
- **indirizzo:** Via XXIV Maggio, 46, 89033 Bova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-kalos-experience-bova
- **sito:** https://www.bb-kalos.it/
- **Google Maps:** https://maps.google.com/?cid=4503999822170312654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-kalos-experience-bova.it.html

### 28. B&b La Ginestra
- **id:** `b9db9f58-5853-4d4d-9d7b-0228e7166342`
- **source:** onboarding
- **slug:** `b-b-la-ginestra-bova`
- **città:** Bova
- **indirizzo:** Via Rozzolino, 89033 Bova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ginestra-bova
- **sito:** http://bb-laginestra.com/
- **Google Maps:** https://maps.google.com/?cid=5463896660676550036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ginestra-bova.it.html

### 29. B&B Stin Platìa
- **id:** `5a260aae-75c7-40ed-9bf8-695a43d2c92a`
- **source:** onboarding
- **slug:** `b-b-stin-platia-bova`
- **città:** Bova
- **indirizzo:** Piazza Roma, 20, 89033 Bova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stin-platia-bova
- **sito:** https://www.stinplatia.com/
- **Google Maps:** https://maps.google.com/?cid=140094915940692762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stin-platia-bova.it.html

### 30. Bed and breakfast Vùa
- **id:** `0708596e-74f0-4efa-823f-c6405a44de9c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-vua-bova`
- **città:** Bova
- **indirizzo:** Via S. Costantino, 23, 89033 Bova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-vua-bova
- **sito:** https://bedandbreakfastvua.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=14641029425744389469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-vua-bova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
