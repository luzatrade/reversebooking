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

## Batch 491 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Relais Villa Margherita
- **id:** `7905954e-4f10-466d-ae2a-f6570b935c97`
- **source:** onboarding
- **slug:** `relais-villa-margherita-oggebbio`
- **città:** Oggebbio
- **indirizzo:** Via Giovanni Polli, 11, 28824 Oggebbio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-margherita-oggebbio
- **sito:** http://www.villa-margherita.it/
- **Google Maps:** https://maps.google.com/?cid=1617435194245283061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-margherita-oggebbio.it.html

### 2. B&B La Poesia del Lago
- **id:** `54dd7df6-14c7-44e9-a0bc-dfe67e71700b`
- **source:** onboarding
- **slug:** `b-b-la-poesia-del-lago-oggiono`
- **città:** Oggiono
- **indirizzo:** Via Bagnolo, 6, 23848 Oggiono LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-poesia-del-lago-oggiono
- **sito:** https://sofierecommends.eu/la-poesia-del-lago-italy
- **Google Maps:** https://maps.google.com/?cid=6791918559643183941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-poesia-del-lago-oggiono.it.html

### 3. Bianca Relais, by R Collection Hotels
- **id:** `72c61a4c-39b7-4a47-9425-d85a281d20e1`
- **source:** onboarding
- **slug:** `bianca-relais-by-r-collection-hotels-canzo`
- **città:** Oggiono
- **indirizzo:** Via Dante Alighieri, 18, 23848 Oggiono LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bianca-relais-by-r-collection-hotels-canzo
- **sito:** https://biancarelais.com/
- **Google Maps:** https://maps.google.com/?cid=8165653779654451533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bianca-relais-by-r-collection-hotels-canzo.it.html

### 4. Villa Fiesta
- **id:** `5e6c1278-2a9b-4517-a70e-ea4266fefae1`
- **source:** onboarding
- **slug:** `villa-fiesta-oggiono`
- **città:** Oggiono
- **indirizzo:** Via Piave, 43/4, 23848 Oggiono LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fiesta-oggiono
- **sito:** http://www.villafiesta.it/
- **Google Maps:** https://maps.google.com/?cid=16569387226598115187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fiesta-oggiono.it.html

### 5. AQVAE Unconventional Country House
- **id:** `0b15024d-ba26-40f3-957b-9ae1688d63f3`
- **source:** onboarding
- **slug:** `aqvae-unconventional-country-house-oglianico`
- **città:** Oglianico
- **indirizzo:** Borgata S. Grato, 2, 10080 Oglianico TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqvae-unconventional-country-house-oglianico
- **sito:** https://aqvae.it/
- **Google Maps:** https://maps.google.com/?cid=7766124641062193405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqvae-unconventional-country-house-oglianico.it.html

### 6. Affittacamere Alisso
- **id:** `ad0d1ba0-0cf1-4f13-b800-b346119812df`
- **source:** onboarding
- **slug:** `affittacamere-alisso-olbia`
- **città:** Olbia
- **indirizzo:** Viale Aldo Moro, 42, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-alisso-olbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4010154129031423385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-alisso-olbia.it.html

### 7. Affittacamere Olbia | Bed and Breakfast Olbia | City Garden Guest House |
- **id:** `cd32e2bc-12c0-4ff7-9775-4c61027b1c5e`
- **source:** onboarding
- **slug:** `affittacamere-olbia-bed-and-breakfast-olbia-city-olbia`
- **città:** Olbia
- **indirizzo:** Via Friuli, 5, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-olbia-bed-and-breakfast-olbia-city-olbia
- **sito:** https://www.citygardenolbia.it/
- **Google Maps:** https://maps.google.com/?cid=4647079144822031867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-olbia-bed-and-breakfast-olbia-city-olbia.it.html

### 8. B&B 26 Olbia
- **id:** `4dcaef42-4256-4583-8b81-3eafdd204e35`
- **source:** onboarding
- **slug:** `b-b-26-olbia-olbia`
- **città:** Olbia
- **indirizzo:** Via Ammannati, 26, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-26-olbia-olbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10371065573084552349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-26-olbia-olbia.it.html

### 9. B&B Antica Dimora
- **id:** `7c193d73-c679-4913-af2a-617fe6440594`
- **source:** onboarding
- **slug:** `b-b-antica-dimora-olbia`
- **città:** Olbia
- **indirizzo:** Via Acquedotto, 28, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-dimora-olbia
- **sito:** http://www.anticadimoraolbia.it/
- **Google Maps:** https://maps.google.com/?cid=13035483782958404341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-dimora-olbia.it.html

### 10. B&B Bibiebò
- **id:** `f1dc560e-5f34-424c-b9ba-e3488fb6da37`
- **source:** onboarding
- **slug:** `b-b-bibiebo-olbia`
- **città:** Olbia
- **indirizzo:** Via Padova, 15, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bibiebo-olbia
- **sito:** https://www.beb.it/bebebo
- **Google Maps:** https://maps.google.com/?cid=10081016820629851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bibiebo-olbia.it.html

### 11. B&B Corso 151
- **id:** `2f3e52f7-3d38-454d-94a9-805f6425807b`
- **source:** onboarding
- **slug:** `b-b-corso-151-olbia`
- **città:** Olbia
- **indirizzo:** Corso Umberto I, 151, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corso-151-olbia
- **sito:** http://www.perseocasevacanze.it/
- **Google Maps:** https://maps.google.com/?cid=5375015717198889620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corso-151-olbia.it.html

### 12. b&b daillu
- **id:** `171951b0-e5c9-4fea-b3f7-50e527458898`
- **source:** onboarding
- **slug:** `b-b-daillu-olbia`
- **città:** Olbia
- **indirizzo:** Via Culatolzu, 24, 07026 Santa Lucia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-daillu-olbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5497950914120160255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-daillu-olbia.it.html

### 13. B&B Dessole
- **id:** `7a2a2304-392d-4fd7-aec0-65c656c91238`
- **source:** onboarding
- **slug:** `b-b-dessole-olbia`
- **città:** Olbia
- **indirizzo:** Via Lamberti, 58, 07026 Olbia Olbia-Tempio, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dessole-olbia
- **sito:** https://www.bedandbreakfastdessole.com/
- **Google Maps:** https://maps.google.com/?cid=8389113662760890517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dessole-olbia.it.html

### 14. B&B La Casa di Pier
- **id:** `78beddc6-1d08-48ac-97c3-c10fb231f305`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-pier-olbia`
- **città:** Olbia
- **indirizzo:** Via S. Simplicio, 1, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-pier-olbia
- **sito:** https://www.lacasadipier.it/
- **Google Maps:** https://maps.google.com/?cid=8312663710987635042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-pier-olbia.it.html

### 15. B&B Lemargherite
- **id:** `63170bd5-a7e6-4287-804e-f320dc268c2d`
- **source:** onboarding
- **slug:** `b-b-lemargherite-olbia`
- **città:** Olbia
- **indirizzo:** Via Fausto Noce, 59, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lemargherite-olbia
- **sito:** http://bnblemargherite.com.es/
- **Google Maps:** https://maps.google.com/?cid=60783749659711806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lemargherite-olbia.it.html

### 16. B&B Nuvole - Guest House
- **id:** `4c5e7875-8167-49b2-a921-18edc03a8ab4`
- **source:** onboarding
- **slug:** `b-b-nuvole-guest-house-olbia`
- **città:** Olbia
- **indirizzo:** Via Antelami, 29, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nuvole-guest-house-olbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13922004727850320852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nuvole-guest-house-olbia.it.html

### 17. B&B RoGe'
- **id:** `be141f26-7b34-483a-b270-fe7d90135b07`
- **source:** onboarding
- **slug:** `b-b-roge-olbia`
- **città:** Olbia
- **indirizzo:** Via Monte Pasubio, 1, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-roge-olbia
- **sito:** http://www.bbroge.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=1681743542442281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-roge-olbia.it.html

### 18. BARRILE'S - guest rooms - affittacamere
- **id:** `ad546048-18d0-4b80-b068-603c18bcc9e8`
- **source:** onboarding
- **slug:** `barrile-s-guest-rooms-affittacamere-olbia`
- **città:** Olbia
- **indirizzo:** Via Armando Diaz, N° 11, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barrile-s-guest-rooms-affittacamere-olbia
- **sito:** https://ispileroomsolbia.com/
- **Google Maps:** https://maps.google.com/?cid=1167314257628880403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barrile-s-guest-rooms-affittacamere-olbia.it.html

### 19. bbolbia
- **id:** `f9e101f1-df28-41b5-a7d3-73d0ef8fd2a5`
- **source:** onboarding
- **slug:** `bbolbia-olbia`
- **città:** Olbia
- **indirizzo:** Via Monza, 2, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bbolbia-olbia
- **sito:** http://www.bbolbia.it/
- **Google Maps:** https://maps.google.com/?cid=17169040368060562999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bbolbia-olbia.it.html

### 20. bed and breakfast "b&b"
- **id:** `3ba3ecac-3e33-4743-b787-ca0b40c41b62`
- **source:** onboarding
- **slug:** `bed-and-breakfast-b-b-olbia`
- **città:** Olbia
- **indirizzo:** via Vincenzo, Via V. Vela, 14, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-b-b-olbia
- **sito:** https://www.facebook.com/BedAndBreakfastbb/?ref=aymt_homepage_panel&eid=ARCJCCJvLZ-CpJQKNBPeAZfPMbs7bjMh26iNUZx4_h0uTQ4i3OaRo6beta7iMJ2OckHfyUeKbJuJuWyP
- **Google Maps:** https://maps.google.com/?cid=7991219045239427057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-b-b-olbia.it.html

### 21. Bullerjanos _ Rooms in Olbia
- **id:** `a98c32e5-bce6-4a9c-93c7-2fbbc7bc0a89`
- **source:** onboarding
- **slug:** `bullerjanos-rooms-in-olbia-olbia`
- **città:** Olbia
- **indirizzo:** Via Torino, 11, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bullerjanos-rooms-in-olbia-olbia
- **sito:** https://ispileroomsolbia.com/
- **Google Maps:** https://maps.google.com/?cid=9134671375423947131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bullerjanos-rooms-in-olbia-olbia.it.html

### 22. CasAunoe Boutique Hotel
- **id:** `be4bb389-9626-4388-9a60-3fe7b418c5c7`
- **source:** onboarding
- **slug:** `casaunoe-boutique-hotel-olbia`
- **città:** Olbia
- **indirizzo:** Corso Umberto I, 141, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casaunoe-boutique-hotel-olbia
- **sito:** http://www.casaunoe.it/
- **Google Maps:** https://maps.google.com/?cid=2357382179182598212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casaunoe-boutique-hotel-olbia.it.html

### 23. DREAMHOUSE B&B OLBIA
- **id:** `44e84a04-3025-47b4-a416-8b3422958549`
- **source:** onboarding
- **slug:** `dreamhouse-b-b-olbia-olbia`
- **città:** Olbia
- **indirizzo:** Via Roma, 232, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dreamhouse-b-b-olbia-olbia
- **sito:** https://www.booking.com/hotel/it/dreamhouse-b-amp-b-olbia.it.html?label=gen173bo-1DCAsocUIYZHJlYW1ob3VzZS1iLWFtcC1iLW9sYmlhSDNYA2hxiAEBmAEUuAEYyAEM2AED6AEBiAIBmAIGqAIEuAKxhYu0BsACAdICJDRlYWMwZjEyLTFlYWItNGI4NC05YmIxLTA1NzZhNGIyZDBhZtgCBOACAQ&sid=71b8aa5491baf5cdc07637d61833e964&dist=0&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=16452609719867535153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dreamhouse-b-b-olbia-olbia.it.html

### 24. Il Salice b&b Locanda
- **id:** `a740ca00-4944-4d8f-a22b-431306e1b094`
- **source:** onboarding
- **slug:** `il-salice-b-b-locanda-olbia`
- **città:** Olbia
- **indirizzo:** Via Mar di Sardegna, 4, 07026 Pittulongu OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-salice-b-b-locanda-olbia
- **sito:** https://www.facebook.com/permalink.php?story_fbid=1578728815583937&id=1557572107699608
- **Google Maps:** https://maps.google.com/?cid=15303819859577075672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-salice-b-b-locanda-olbia.it.html

### 25. Porto Romano Guest House
- **id:** `b3393f45-a744-4d84-a958-3050500a386d`
- **source:** onboarding
- **slug:** `porto-romano-guest-house-olbia`
- **città:** Olbia
- **indirizzo:** Via Alessandro Nanni, 2, 07026 Olbia OT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porto-romano-guest-house-olbia
- **sito:** http://www.bedandbreakfastportoromano.it/
- **Google Maps:** https://maps.google.com/?cid=17844175691300452292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porto-romano-guest-house-olbia.it.html

### 26. AER HOTEL MALPENSA
- **id:** `0c7d09b4-7e06-4492-884c-c4e17c79dfe4`
- **source:** onboarding
- **slug:** `aer-hotel-malpensa-oleggio`
- **città:** Oleggio
- **indirizzo:** Via Gallarate, 35, 28047 Oleggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aer-hotel-malpensa-oleggio
- **sito:** https://www.aerhotelmalpensa.it/
- **Google Maps:** https://maps.google.com/?cid=8364305269734499821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aer-hotel-malpensa-oleggio.it.html

### 27. Agriturismo "La Farazzina"
- **id:** `2cf18c19-3c27-4487-8f87-a33c0bf2e643`
- **source:** onboarding
- **slug:** `agriturismo-la-farazzina-oleggio`
- **città:** Oleggio
- **indirizzo:** Via Farazzina n.6, 28047 Oleggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-farazzina-oleggio
- **sito:** https://chiaracmpo.wixsite.com/lafarazzina
- **Google Maps:** https://maps.google.com/?cid=8943313032013344977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-farazzina-oleggio.it.html

### 28. B&B KB
- **id:** `43eeef94-646e-477b-aefd-d3c301c38229`
- **source:** onboarding
- **slug:** `b-b-kb-oleggio`
- **città:** Oleggio
- **indirizzo:** Via Raspagna, 93, 28047 Oleggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-kb-oleggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12977517007914759705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-kb-oleggio.it.html

### 29. Hotel Oleggio Malpensa
- **id:** `7aa94cfa-114f-445d-b0dd-e90a453477bf`
- **source:** onboarding
- **slug:** `hotel-oleggio-malpensa-albano-vercellese`
- **città:** Oleggio
- **indirizzo:** Via Verbano, 19, 28047 Oleggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-oleggio-malpensa-albano-vercellese
- **sito:** https://www.hoteloleggio.com/
- **Google Maps:** https://maps.google.com/?cid=78450477034983599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-oleggio-malpensa-albano-vercellese.it.html

### 30. Hotel Villa delle Rose Malpensa - Novara
- **id:** `e9452ece-27c9-45d9-9459-e2240f4943d1`
- **source:** onboarding
- **slug:** `hotel-villa-delle-rose-malpensa-novara-oleggio`
- **città:** Oleggio
- **indirizzo:** Via Gallarate, 136, 28047 Oleggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-delle-rose-malpensa-novara-oleggio
- **sito:** https://www.villadellerosemalpensa.com/
- **Google Maps:** https://maps.google.com/?cid=14837968890319812460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-delle-rose-malpensa-novara-oleggio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
