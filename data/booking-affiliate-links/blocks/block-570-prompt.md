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

## Batch 570 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Mirto Crespo
- **id:** `0a3a7cc6-9f91-4da1-bbe6-eb7419a9d709`
- **source:** onboarding
- **slug:** `il-mirto-crespo-san-sebastiano-curone`
- **città:** San Sebastiano Curone
- **indirizzo:** Str. della Fitteria, 6, 15056 San Sebastiano Curone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mirto-crespo-san-sebastiano-curone
- **sito:** https://www.booking.com/hotel/it/il-mirto-crespo.it.html
- **Google Maps:** https://maps.google.com/?cid=8658200774306439103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mirto-crespo-san-sebastiano-curone.it.html

### 2. Alla Curva del Fiume
- **id:** `4d0e2f23-009d-406e-b880-b2f0038b2e32`
- **source:** onboarding
- **slug:** `alla-curva-del-fiume-casalmaggiore`
- **città:** San Secondo Parmense
- **indirizzo:** Strada Del Porto Vecchio, 1, 43017 San Secondo Parmense PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-curva-del-fiume-casalmaggiore
- **sito:** http://www.allacurvadelfiume.it/
- **Google Maps:** https://maps.google.com/?cid=2371359268437376521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-curva-del-fiume-casalmaggiore.it.html

### 3. TLcafè Hospitality B&B formula
- **id:** `acd2cf66-0698-4c2e-971f-0f1853f8a06c`
- **source:** onboarding
- **slug:** `tlcafe-hospitality-b-b-formula-casalmaggiore`
- **città:** San Secondo Parmense
- **indirizzo:** Str. di Mezzo, 5, 43017 San Secondo Parmense PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tlcafe-hospitality-b-b-formula-casalmaggiore
- **sito:** https://www.torrefazioneladycafe.com/
- **Google Maps:** https://maps.google.com/?cid=8362276576199318298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tlcafe-hospitality-b-b-formula-casalmaggiore.it.html

### 4. B&b Mille e una Notte
- **id:** `4b32d9a8-2116-4cb5-bd05-6e664be6fa1b`
- **source:** onboarding
- **slug:** `b-b-mille-e-una-notte-san-severino-lucano`
- **città:** San Severino Lucano
- **indirizzo:** Contrada Taverna Magnano, 20, 85030 San Severino Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mille-e-una-notte-san-severino-lucano
- **sito:** https://mille-e-una-notte.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=7159376261323750379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mille-e-una-notte-san-severino-lucano.it.html

### 5. Hotel Mulino Iannarelli
- **id:** `b7459e94-e49b-46ea-b5b1-f212d9277458`
- **source:** onboarding
- **slug:** `hotel-mulino-iannarelli-san-severino-lucano`
- **città:** San Severino Lucano
- **indirizzo:** Mezzana Salice, 85030 San Severino Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mulino-iannarelli-san-severino-lucano
- **sito:** http://mulinoiannarelli.com/
- **Google Maps:** https://maps.google.com/?cid=2498212292079353845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mulino-iannarelli-san-severino-lucano.it.html

### 6. I fiori del Pollino - Guest House
- **id:** `e9271157-802e-49c4-a219-266028d316ff`
- **source:** onboarding
- **slug:** `i-fiori-del-pollino-guest-house-san-severino-lucano`
- **città:** San Severino Lucano
- **indirizzo:** C.da Celani, n° 33, 85030 San Severino Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-fiori-del-pollino-guest-house-san-severino-lucano
- **sito:** http://www.ifioridelpollino.com/
- **Google Maps:** https://maps.google.com/?cid=11604756683803300481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-fiori-del-pollino-guest-house-san-severino-lucano.it.html

### 7. B&B Alce
- **id:** `b5e478ef-abcb-431f-9f11-59d578dc6399`
- **source:** onboarding
- **slug:** `b-b-alce-san-severino-marche`
- **città:** San Severino Marche
- **indirizzo:** Località Uvaiolo 28, 62027 San Severino Marche MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alce-san-severino-marche
- **sito:** https://bb-alce.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=5172691245611885010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alce-san-severino-marche.it.html

### 8. Bed & Breakfast San Rocco
- **id:** `546a83ff-462b-4c9d-82aa-8a05dfea5328`
- **source:** onboarding
- **slug:** `bed-breakfast-san-rocco-san-severino-marche`
- **città:** San Severino Marche
- **indirizzo:** Via di S. Rocco, 31, 62027 San Severino Marche MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-san-rocco-san-severino-marche
- **sito:** http://san-severino-marche.com.es/
- **Google Maps:** https://maps.google.com/?cid=16262007630069109556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-san-rocco-san-severino-marche.it.html

### 9. Colombaia Anibaldi agriturismo
- **id:** `a255ac47-fd7e-42e0-bdc6-279a0511d7ad`
- **source:** onboarding
- **slug:** `colombaia-anibaldi-agriturismo-san-severino-marche`
- **città:** San Severino Marche
- **indirizzo:** Località Biagi, 23, 62027 San Severino Marche MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colombaia-anibaldi-agriturismo-san-severino-marche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=832567580870079384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colombaia-anibaldi-agriturismo-san-severino-marche.it.html

### 10. Due Torri
- **id:** `89617d62-635b-4f9c-a513-915f1912d85b`
- **source:** onboarding
- **slug:** `due-torri-san-severino-marche`
- **città:** San Severino Marche
- **indirizzo:** Via S. Francesco, 21, 62027 San Severino Marche MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/due-torri-san-severino-marche
- **sito:** http://www.duetorri.it/
- **Google Maps:** https://maps.google.com/?cid=15008849812436656299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/due-torri-san-severino-marche.it.html

### 11. Villa Collio
- **id:** `e20ec0b3-c15a-4fba-91a5-032e62ed50b6`
- **source:** onboarding
- **slug:** `villa-collio-san-severino-marche`
- **città:** San Severino Marche
- **indirizzo:** Traversa Settempedana, 91, 62027 San Severino Marche MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-collio-san-severino-marche
- **sito:** http://www.villacollio.it/
- **Google Maps:** https://maps.google.com/?cid=1222770761263351473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-collio-san-severino-marche.it.html

### 12. B&b da nonna rosa
- **id:** `232b92d3-b6b0-48c2-ba7c-f419caa742cb`
- **source:** onboarding
- **slug:** `b-b-da-nonna-rosa-san-severo`
- **città:** San Severo
- **indirizzo:** Via Morgagni, 9, 71016 San Severo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-rosa-san-severo
- **sito:** http://www.bedanonnarosa.com/
- **Google Maps:** https://maps.google.com/?cid=4451308345357273571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-rosa-san-severo.it.html

### 13. B&B STELLE DELLA DAUNIA
- **id:** `1f2678f9-8324-4bd2-8723-bade8af3525c`
- **source:** onboarding
- **slug:** `b-b-stelle-della-daunia-san-severo`
- **città:** San Severo
- **indirizzo:** Via Volturno, 76, 71016 San Severo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stelle-della-daunia-san-severo
- **sito:** http://www.stelledelladaunia.it/
- **Google Maps:** https://maps.google.com/?cid=13299679040237283730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stelle-della-daunia-san-severo.it.html

### 14. L'Ulivo
- **id:** `10f0f5e2-0354-4e3a-bbf0-73bcfd401af7`
- **source:** onboarding
- **slug:** `l-ulivo-san-severo`
- **città:** San Severo
- **indirizzo:** Via Adige, 15, 71016 San Severo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ulivo-san-severo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7324685114691203380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ulivo-san-severo.it.html

### 15. Sweet Room - B&B San Severo
- **id:** `26de84dd-3aaf-4953-85f2-da471c1f0a22`
- **source:** onboarding
- **slug:** `sweet-room-b-b-san-severo-san-severo`
- **città:** San Severo
- **indirizzo:** Via Emanuele De Deo, 24, 71016 San Severo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-room-b-b-san-severo-san-severo
- **sito:** https://artattic.eu/sweet-room-san-severo-italy
- **Google Maps:** https://maps.google.com/?cid=7353197920858693571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-room-b-b-san-severo-san-severo.it.html

### 16. Teresa Masselli B&B
- **id:** `5c289fee-32cd-480a-aab5-48206d75ffef`
- **source:** onboarding
- **slug:** `teresa-masselli-b-b-san-severo`
- **città:** San Severo
- **indirizzo:** Via Teresa Masselli, 27, 71016 San Severo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/teresa-masselli-b-b-san-severo
- **sito:** https://b-b-teresa-masselli.hotel2x1.com/
- **Google Maps:** https://maps.google.com/?cid=9859445003873098884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/teresa-masselli-b-b-san-severo.it.html

### 17. Hotel Sole
- **id:** `f18280db-69d1-477c-8793-6806d4c42a9d`
- **source:** onboarding
- **slug:** `hotel-sole-bellano`
- **città:** San Siro
- **indirizzo:** Via Statale, 263, 22010 San Siro CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-bellano
- **sito:** http://www.hotelsolelagocomo.it/
- **Google Maps:** https://maps.google.com/?cid=16914379751055258603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-bellano.it.html

### 18. Ristorante Pizzeria Bed and Breakfast INSONNIA
- **id:** `ac48fc02-f587-41eb-abcc-3872cd29cb78`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-bed-and-breakfast-insonnia-san-sosti`
- **città:** San Sosti
- **indirizzo:** Via Piano della Fiera, SNc, 87010 San Sosti CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-bed-and-breakfast-insonnia-san-sosti
- **sito:** http://www.isognidinsonnia.it/
- **Google Maps:** https://maps.google.com/?cid=9529817508382636829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-bed-and-breakfast-insonnia-san-sosti.it.html

### 19. Hotel Sagittario
- **id:** `0b3858b3-de9e-47e4-a337-e9cc9853355f`
- **source:** onboarding
- **slug:** `hotel-sagittario-san-sperate`
- **città:** San Sperate
- **indirizzo:** Via Cottolengo, 3, 09026 San Sperate CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sagittario-san-sperate
- **sito:** http://www.hotelsagittario.net/
- **Google Maps:** https://maps.google.com/?cid=4066569159539057043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sagittario-san-sperate.it.html

### 20. Agriturismo Leanza "La Baita"
- **id:** `7d84f6c8-bafb-4cf5-9c34-5b5cf16fad33`
- **source:** onboarding
- **slug:** `agriturismo-leanza-la-baita-capizzi`
- **città:** San Teodoro
- **indirizzo:** c.da Sciammo SS120, km152, 98033, 98030 San Teodoro ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-leanza-la-baita-capizzi
- **sito:** http://www.agriturismoleanzalabaita.it/
- **Google Maps:** https://maps.google.com/?cid=1902727777627386291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-leanza-la-baita-capizzi.it.html

### 21. Prealpi Hotel
- **id:** `cfb46b45-95a3-4134-9592-792316d32f5a`
- **source:** onboarding
- **slug:** `prealpi-hotel-caneva`
- **città:** San Vendemiano
- **indirizzo:** Via Venezia, 7, 31020 San Vendemiano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prealpi-hotel-caneva
- **sito:** http://www.prealpihotel.com/
- **Google Maps:** https://maps.google.com/?cid=6783168306373738051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prealpi-hotel-caneva.it.html

### 22. Azienda Agrituristica l'Orto
- **id:** `9197282d-e4a9-42d4-ad99-59c058e26789`
- **source:** onboarding
- **slug:** `azienda-agrituristica-l-orto-san-vero-milis`
- **città:** San Vero Milis
- **indirizzo:** SP 9, 09070 San Vero Milis OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-l-orto-san-vero-milis
- **sito:** http://www.lorto.it/
- **Google Maps:** https://maps.google.com/?cid=13198320544888946887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-l-orto-san-vero-milis.it.html

### 23. b&b Sa Murighesa
- **id:** `5f991ccd-c0d4-4325-8dba-ff60c4ff3ea7`
- **source:** onboarding
- **slug:** `b-b-sa-murighesa-san-vero-milis`
- **città:** San Vero Milis
- **indirizzo:** Via Giuseppe Manno, 68, 09070 San Vero Milis OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-murighesa-san-vero-milis
- **sito:** http://www.samurighesa.it/
- **Google Maps:** https://maps.google.com/?cid=12386673696976045441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-murighesa-san-vero-milis.it.html

### 24. Is Cheas Hotel & Restaurant
- **id:** `8a820b3f-edd2-497d-868f-2ffeeae9e97b`
- **source:** onboarding
- **slug:** `is-cheas-hotel-restaurant-san-vero-milis`
- **città:** San Vero Milis
- **indirizzo:** Località Is Cheas, 09070 San Vero Milis OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/is-cheas-hotel-restaurant-san-vero-milis
- **sito:** http://www.ischeas.com/
- **Google Maps:** https://maps.google.com/?cid=5164620412344777741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/is-cheas-hotel-restaurant-san-vero-milis.it.html

### 25. Excelsior Dolomites Life Resort
- **id:** `9325e763-2db9-4616-818a-3e3b4636a024`
- **source:** onboarding
- **slug:** `excelsior-dolomites-life-resort-san-vigilio-di-marebbe`
- **città:** San Vigilio di Marebbe
- **indirizzo:** Strada Valiares, 44, 39030 San Vigilio di Marebbe (BZ), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/excelsior-dolomites-life-resort-san-vigilio-di-marebbe
- **sito:** https://www.myexcelsior.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Excelsior%20Dolomites%20Life%20Resort%2046.697201%2011.931712
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/excelsior-dolomites-life-resort-san-vigilio-di-marebbe.it.html

### 26. Acquaviva Experience Hotel
- **id:** `ba81cf10-9e73-44c7-8c6f-813f99dd99a6`
- **source:** onboarding
- **slug:** `acquaviva-experience-hotel-san-vincenzo`
- **città:** San Vincenzo
- **indirizzo:** Via Aurelia Nord, 8, 57027 San Vincenzo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquaviva-experience-hotel-san-vincenzo
- **sito:** https://acquavivaexperience.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=11379396848789514410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquaviva-experience-hotel-san-vincenzo.it.html

### 27. Hotel Galliera
- **id:** `beb15bfa-2069-4b5d-bb98-4aad29ca8a2e`
- **source:** onboarding
- **slug:** `hotel-galliera-argelato`
- **città:** San Vincenzo
- **indirizzo:** di Galliera, Via Dante Alighieri, 2A, 40015 San Vincenzo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galliera-argelato
- **sito:** https://www.hotelgalliera.it/
- **Google Maps:** https://maps.google.com/?cid=15589183430787098314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galliera-argelato.it.html

### 28. Hotel Ristorante Kontiki San Vincenzo - HOTEL vicino al mare con PISCINA, parcheggio e SPIAGGIA PRIVATA San Vincenzo
- **id:** `f0be05c1-c432-4cd3-a02a-5259c45fe376`
- **source:** onboarding
- **slug:** `hotel-ristorante-kontiki-san-vincenzo-hotel-vici-san-vincenzo`
- **città:** San Vincenzo
- **indirizzo:** Via Umbria, 2, 57027 San Vincenzo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-kontiki-san-vincenzo-hotel-vici-san-vincenzo
- **sito:** http://www.hotelkontiki.eu/
- **Google Maps:** https://maps.google.com/?cid=17043609803923993328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-kontiki-san-vincenzo-hotel-vici-san-vincenzo.it.html

### 29. Residence Podere San Giuseppe
- **id:** `00e2e680-0c80-4e19-b22c-279620bf2cff`
- **source:** onboarding
- **slug:** `residence-podere-san-giuseppe-san-vincenzo`
- **città:** San Vincenzo
- **indirizzo:** Via Aurelia Sud, 55, 57027 San Vincenzo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-podere-san-giuseppe-san-vincenzo
- **sito:** http://www.residencepoderesangiuseppe.it/
- **Google Maps:** https://maps.google.com/?cid=12940389959859231845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-podere-san-giuseppe-san-vincenzo.it.html

### 30. Riva degli Etruschi
- **id:** `edd65a40-5124-47b4-9235-db1eed102a6c`
- **source:** onboarding
- **slug:** `riva-degli-etruschi-san-vincenzo`
- **città:** San Vincenzo
- **indirizzo:** Via della Principessa, 120, 57027 San Vincenzo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riva-degli-etruschi-san-vincenzo
- **sito:** http://www.rivadeglietruschi.it/
- **Google Maps:** https://maps.google.com/?cid=12343146891658465259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riva-degli-etruschi-san-vincenzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
