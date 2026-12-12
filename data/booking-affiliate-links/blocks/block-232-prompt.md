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

## Batch 232 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Lo Stallone Rent a Room
- **id:** `ad3bad91-f6f7-4ca7-a124-ae13b36f4741`
- **source:** onboarding
- **slug:** `lo-stallone-rent-a-room-buscate`
- **città:** Buscate
- **indirizzo:** Via per Cuggiono, 2, 20010 Buscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-stallone-rent-a-room-buscate
- **sito:** http://www.lostallone.com/
- **Google Maps:** https://maps.google.com/?cid=15583308774157840192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-stallone-rent-a-room-buscate.it.html

### 2. Pizzeria/hotel Don Carlos
- **id:** `9d1c929f-f80a-417c-bc3b-1637188795c7`
- **source:** onboarding
- **slug:** `pizzeria-hotel-don-carlos-buscate`
- **città:** Buscate
- **indirizzo:** Via Guglielmo Marconi, 58, 20010 Buscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pizzeria-hotel-don-carlos-buscate
- **sito:** https://pizzeria-hotel-don-carlos.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=4234577759685375107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pizzeria-hotel-don-carlos-buscate.it.html

### 3. Savany B&Apartments
- **id:** `2630e93b-ec5c-4bef-8194-25ee0c1934ce`
- **source:** onboarding
- **slug:** `savany-b-apartments-buscate`
- **città:** Buscate
- **indirizzo:** Via Giacomo Puccini, 5, 20010 Buscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savany-b-apartments-buscate
- **sito:** https://www.booking.com/Share-RFyX8Q
- **Google Maps:** https://maps.google.com/?cid=1435397029744838557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savany-b-apartments-buscate.it.html

### 4. Agriturismo Casmene
- **id:** `7d7d86db-f2f0-49c4-a7ff-e521d8f87a4a`
- **source:** onboarding
- **slug:** `agriturismo-casmene-buccheri`
- **città:** Buscemi
- **indirizzo:** Contrada Guffari s.n, 96010 Buscemi SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casmene-buccheri
- **sito:** http://www.casmene.it/
- **Google Maps:** https://maps.google.com/?cid=3897233630218636470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casmene-buccheri.it.html

### 5. Agriturismo Baglio Fontana
- **id:** `b499e480-b6bf-450f-9c2f-3fa4e1007009`
- **source:** onboarding
- **slug:** `agriturismo-baglio-fontana-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Palermo, 26, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-baglio-fontana-buseto-palizzolo
- **sito:** https://www.agriturismobagliofontana.it/
- **Google Maps:** https://maps.google.com/?cid=2902893294377443162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-baglio-fontana-buseto-palizzolo.it.html

### 6. ALBA MARINA B&B
- **id:** `9a2436d7-8eac-449a-a91b-77525986c682`
- **source:** onboarding
- **slug:** `alba-marina-b-b-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Viale C. Colombo, 139, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-marina-b-b-buseto-palizzolo
- **sito:** http://www.albamarina.info/
- **Google Maps:** https://maps.google.com/?cid=15489077996547180059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-marina-b-b-buseto-palizzolo.it.html

### 7. Appartamento Siria Busith
- **id:** `fe6f0cfe-bc27-43d9-8cfc-cb182a2fd766`
- **source:** onboarding
- **slug:** `appartamento-siria-busith-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Andrea Spada, 92, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-siria-busith-buseto-palizzolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15136876027751051027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-siria-busith-buseto-palizzolo.it.html

### 8. B&B
- **id:** `d4e05f7d-ea33-4ea4-9f85-a16820043829`
- **source:** onboarding
- **slug:** `b-b-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Palermo, 62, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-buseto-palizzolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9325528084392330313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-buseto-palizzolo.it.html

### 9. B&B Angela
- **id:** `e374c2ef-3fdd-4ffb-b0ac-ff26b41067a7`
- **source:** onboarding
- **slug:** `b-b-angela-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Segesta, 65, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angela-buseto-palizzolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7352605045771368209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angela-buseto-palizzolo.it.html

### 10. B&B Baglio Ferlito
- **id:** `f0ece474-2f1c-4271-a589-725fb1d9132a`
- **source:** onboarding
- **slug:** `b-b-baglio-ferlito-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Pietro Randazzo Sindaco, 55, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-baglio-ferlito-buseto-palizzolo
- **sito:** http://www.baglioferlito.com/
- **Google Maps:** https://maps.google.com/?cid=9313509412608851065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-baglio-ferlito-buseto-palizzolo.it.html

### 11. B&B U Puzzu Ranne
- **id:** `168bf80a-7c8d-4a03-87dd-d68770ed7207`
- **source:** onboarding
- **slug:** `b-b-u-puzzu-ranne-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Firenze, 124, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-u-puzzu-ranne-buseto-palizzolo
- **sito:** http://www.bedandbreakfastbuseto.com/
- **Google Maps:** https://maps.google.com/?cid=6644677822178437483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-u-puzzu-ranne-buseto-palizzolo.it.html

### 12. Baglio Mustazza (Casa Vacanze)
- **id:** `0915169f-860e-4054-b184-5fc5c69adc12`
- **source:** onboarding
- **slug:** `baglio-mustazza-casa-vacanze-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Battaglia, 66, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-mustazza-casa-vacanze-buseto-palizzolo
- **sito:** http://www.casamustazza.com/
- **Google Maps:** https://maps.google.com/?cid=175901606686940446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-mustazza-casa-vacanze-buseto-palizzolo.it.html

### 13. Caserelaxbuseto
- **id:** `56972e10-73e1-48db-98fc-922ead6fcb0d`
- **source:** onboarding
- **slug:** `caserelaxbuseto-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Pietro Toselli, 38, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caserelaxbuseto-buseto-palizzolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1831032520266215951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caserelaxbuseto-buseto-palizzolo.it.html

### 14. Hotel Terra Degli Elimi
- **id:** `473e9c53-0e34-4a75-9acf-e59741de486c`
- **source:** onboarding
- **slug:** `hotel-terra-degli-elimi-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Palermo, 69, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terra-degli-elimi-buseto-palizzolo
- **sito:** https://www.hotelterradeglielimi.it/
- **Google Maps:** https://maps.google.com/?cid=8729476387464621177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terra-degli-elimi-buseto-palizzolo.it.html

### 15. Villa Pollina Bed & Breakfast e Piscina Buseto Palizzolo
- **id:** `ed676f9d-579d-4203-b2c6-9b37c433cda3`
- **source:** onboarding
- **slug:** `villa-pollina-bed-breakfast-e-piscina-buseto-pal-buseto-palizzolo`
- **città:** Buseto Palizzolo
- **indirizzo:** Via Pietro Randazzo Sindaco, 81, 91012 Buseto Palizzolo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pollina-bed-breakfast-e-piscina-buseto-pal-buseto-palizzolo
- **sito:** https://recommendedbyeli.eu/villa-pollina-italy
- **Google Maps:** https://maps.google.com/?cid=4227159235010624123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pollina-bed-breakfast-e-piscina-buseto-pal-buseto-palizzolo.it.html

### 16. Albergo e Sala Eventi Busnago - Hotel Ristorante Pianura Inn
- **id:** `e8ef0d6e-445c-4dda-b71e-13017d8dc62f`
- **source:** onboarding
- **slug:** `albergo-e-sala-eventi-busnago-hotel-ristorante-p-aicurzio`
- **città:** Busnago
- **indirizzo:** Viale Lombardia, 21, 20874 Busnago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-e-sala-eventi-busnago-hotel-ristorante-p-aicurzio
- **sito:** http://www.pianurainn.it/
- **Google Maps:** https://maps.google.com/?cid=1657466670930366264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-e-sala-eventi-busnago-hotel-ristorante-p-aicurzio.it.html

### 17. RistHotel Pianura Inn
- **id:** `ea38f06e-872b-494e-b268-ffb145d5b5c1`
- **source:** onboarding
- **slug:** `risthotel-pianura-inn-aicurzio`
- **città:** Busnago
- **indirizzo:** Viale Lombardia, 21, 20874 Busnago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/risthotel-pianura-inn-aicurzio
- **sito:** https://www.pianurainn.it/
- **Google Maps:** https://maps.google.com/?cid=9876232202589806033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/risthotel-pianura-inn-aicurzio.it.html

### 18. B&B Fuoco e Aria
- **id:** `d7533194-8f83-474f-8737-f8e7aebecac7`
- **source:** onboarding
- **slug:** `b-b-fuoco-e-aria-bussero`
- **città:** Bussero
- **indirizzo:** Via Caravaggio, 11, 20041 Bussero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fuoco-e-aria-bussero
- **sito:** http://www.fuocoearia.it
- **Google Maps:** https://maps.google.com/?cid=8664048471933407670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fuoco-e-aria-bussero.it.html

### 19. B&B Le Magnolie
- **id:** `f9173c0c-8107-4c3e-abda-6ef4950d717b`
- **source:** onboarding
- **slug:** `b-b-le-magnolie-bussero`
- **città:** Bussero
- **indirizzo:** Via Bergamo, 3, 20041 Bussero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-magnolie-bussero
- **sito:** http://lemagnoliebussero.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=9889370468085259697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-magnolie-bussero.it.html

### 20. BaBuHaus Bed & Breakfast
- **id:** `8e1cdd46-a399-4ab0-bffb-615fc25f682a`
- **source:** onboarding
- **slug:** `babuhaus-bed-breakfast-bussero`
- **città:** Bussero
- **indirizzo:** Via Martin Luther King, 7, 20060 Bussero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/babuhaus-bed-breakfast-bussero
- **sito:** http://www.babuhaus.eu/
- **Google Maps:** https://maps.google.com/?cid=14574879994959992522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/babuhaus-bed-breakfast-bussero.it.html

### 21. Le stanze di Mina
- **id:** `c4ed08f8-f692-4161-ad2d-c5a9310023cb`
- **source:** onboarding
- **slug:** `le-stanze-di-mina-bussero`
- **città:** Bussero
- **indirizzo:** Piazza Decorati al Valore Civile, piano 7, 20051 Cassina de' Pecchi MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-mina-bussero
- **sito:** https://beb.it/lestanzedimina
- **Google Maps:** https://maps.google.com/?cid=9104784450023830126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-mina-bussero.it.html

### 22. Alle Roncole - Ristorante Con Locanda Busseto
- **id:** `dcf9d346-9d4b-4f10-a8af-2e7e710e08b5`
- **source:** onboarding
- **slug:** `alle-roncole-ristorante-con-locanda-busseto-busseto`
- **città:** Busseto
- **indirizzo:** Strada Processione, 179, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-roncole-ristorante-con-locanda-busseto-busseto
- **sito:** http://www.alleroncole.it/
- **Google Maps:** https://maps.google.com/?cid=7640653386560168118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-roncole-ristorante-con-locanda-busseto-busseto.it.html

### 23. B&B L'Albero della Gioia
- **id:** `7542ef96-7c8c-48c2-8291-24fb92ac4419`
- **source:** onboarding
- **slug:** `b-b-l-albero-della-gioia-busseto`
- **città:** Busseto
- **indirizzo:** Via XXV Aprile, 145, 29010 Forno PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albero-della-gioia-busseto
- **sito:** http://www.bed-and-breakfast.it/mobile/it/emilia-romagna/bb-lalbero-della-gioia-villanova-sull-arda/39836
- **Google Maps:** https://maps.google.com/?cid=11350995714951167349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albero-della-gioia-busseto.it.html

### 24. Bed & Breakfast "Il Pavone"
- **id:** `ef1d0e55-01fb-48bb-9bb4-b2726621cce9`
- **source:** onboarding
- **slug:** `bed-breakfast-il-pavone-busseto`
- **città:** Busseto
- **indirizzo:** Str. Bianca, 39, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-pavone-busseto
- **sito:** https://bb-il-pavone-di-marco-quarantelli.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=16306542928217645448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-pavone-busseto.it.html

### 25. Bed & Breakfast Il Trovatore Busseto
- **id:** `1a90d470-59e0-4628-a69e-0c56caa05ab3`
- **source:** onboarding
- **slug:** `bed-breakfast-il-trovatore-busseto-busseto`
- **città:** Busseto
- **indirizzo:** Via Musini, 36, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-trovatore-busseto-busseto
- **sito:** https://beb.it/iltrovatorebusseto
- **Google Maps:** https://maps.google.com/?cid=11739653643918291091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-trovatore-busseto-busseto.it.html

### 26. La Corte del Mulino
- **id:** `d8fdbe75-8aa5-448d-89cb-539535197fef`
- **source:** onboarding
- **slug:** `la-corte-del-mulino-busseto`
- **città:** Busseto
- **indirizzo:** Via Nazionale Emilia, 70, 43015 Sanguinaro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-del-mulino-busseto
- **sito:** http://www.lacortedelmulino.it/
- **Google Maps:** https://maps.google.com/?cid=3945360596058864991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-del-mulino-busseto.it.html

### 27. Le Colombaie - Maison de Charme
- **id:** `f3879a7b-e868-4d08-a023-f55bb3cf07be`
- **source:** onboarding
- **slug:** `le-colombaie-maison-de-charme-busseto`
- **città:** Busseto
- **indirizzo:** Presso cascina "Le Colombaie", Via Bersano, 32, 29010 Bersano di Besenzone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colombaie-maison-de-charme-busseto
- **sito:** http://www.lecolombaie.net/
- **Google Maps:** https://maps.google.com/?cid=15057008396714267055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colombaie-maison-de-charme-busseto.it.html

### 28. Ristorante Trattoria Albergo Sole
- **id:** `d07151d8-3352-4bd6-a5a8-3aa4b31d509c`
- **source:** onboarding
- **slug:** `ristorante-trattoria-albergo-sole-besenzone`
- **città:** Busseto
- **indirizzo:** Piazza Giacomo Matteotti, 10, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-trattoria-albergo-sole-besenzone
- **sito:** http://www.hotelbusseto.it/
- **Google Maps:** https://maps.google.com/?cid=4230888315732152302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-trattoria-albergo-sole-besenzone.it.html

### 29. Room & Breakfast Fermo della Guazzona
- **id:** `de75d02b-0dd0-488e-af6d-77b158cdb3a6`
- **source:** onboarding
- **slug:** `room-breakfast-fermo-della-guazzona-besenzone`
- **città:** Busseto
- **indirizzo:** Str. Consolatico Superiore, 56, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-fermo-della-guazzona-besenzone
- **sito:** https://www.fermodellaguazzona.it/
- **Google Maps:** https://maps.google.com/?cid=10517596908017039768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-fermo-della-guazzona-besenzone.it.html

### 30. The Green House
- **id:** `354eb66a-77ce-453c-b2e7-5d1434bea345`
- **source:** onboarding
- **slug:** `the-green-house-busseto`
- **città:** Busseto
- **indirizzo:** Via Roma, 111, 43011 Busseto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-green-house-busseto
- **sito:** https://www.thegreenhousebusseto.it/
- **Google Maps:** https://maps.google.com/?cid=11357757735423806462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-green-house-busseto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
