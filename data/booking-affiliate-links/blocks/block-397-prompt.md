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

## Batch 397 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B '900
- **id:** `1e7da0c1-4d66-4380-9000-a01608d0e706`
- **source:** onboarding
- **slug:** `b-b-900-foggia`
- **città:** Foggia
- **indirizzo:** Via Castiglione, 52, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-900-foggia
- **sito:** https://instaroom.eu/bnb-900-foggia
- **Google Maps:** https://maps.google.com/?cid=121098015830620227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-900-foggia.it.html

### 2. B&B Abatjour
- **id:** `0f8c8b35-4673-4aed-8b7b-7d4e80ece9e8`
- **source:** onboarding
- **slug:** `b-b-abatjour-foggia`
- **città:** Foggia
- **indirizzo:** Via Piave, 10, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-abatjour-foggia
- **sito:** https://www.bbabatjour.it/
- **Google Maps:** https://maps.google.com/?cid=8016746791638807005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-abatjour-foggia.it.html

### 3. B&B Brumari
- **id:** `6d2336f1-a4e5-4acd-852e-4c1175eced3b`
- **source:** onboarding
- **slug:** `b-b-brumari-foggia`
- **città:** Foggia
- **indirizzo:** Via Donato Menichella, 4, 71122 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brumari-foggia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11796509847895691642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brumari-foggia.it.html

### 4. B&B Casa Dilillo
- **id:** `eca69cd1-4969-4652-9adf-7a65ee51d1a7`
- **source:** onboarding
- **slug:** `b-b-casa-dilillo-foggia`
- **città:** Foggia
- **indirizzo:** Via Persico, 59/a, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dilillo-foggia
- **sito:** http://casadilillo.blogspot.it/
- **Google Maps:** https://maps.google.com/?cid=9296576316033391885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dilillo-foggia.it.html

### 5. B&B GDA
- **id:** `37f853fe-bd04-4314-97e4-6be9c7f161f8`
- **source:** onboarding
- **slug:** `b-b-gda-foggia`
- **città:** Foggia
- **indirizzo:** STRADA DEL SALICE NUOVO MT 2250, POSTA CONCA SNC, Strada del Salice, 71122 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gda-foggia
- **sito:** https://salicegda.it/
- **Google Maps:** https://maps.google.com/?cid=2922029087603989108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gda-foggia.it.html

### 6. B&B Lei
- **id:** `c6a28029-2a33-4ad7-99db-7229c89cfa91`
- **source:** onboarding
- **slug:** `b-b-lei-foggia`
- **città:** Foggia
- **indirizzo:** Viale XXIV Maggio, 33, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lei-foggia
- **sito:** https://www.hotelsandiamo.com/bb-lei/
- **Google Maps:** https://maps.google.com/?cid=1278447434793224396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lei-foggia.it.html

### 7. B&B Maison Reale
- **id:** `58ff47fd-dc7f-489d-819c-23e290addb7a`
- **source:** onboarding
- **slug:** `b-b-maison-reale-foggia`
- **città:** Foggia
- **indirizzo:** Via Camporeale km 1,100, Via Camporeale, 71122 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-reale-foggia
- **sito:** http://www.maisonreale.it/
- **Google Maps:** https://maps.google.com/?cid=14617445894955258831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-reale-foggia.it.html

### 8. B&B MariLù
- **id:** `f1f8b7df-8940-4e11-85d5-5c85ff5b6e79`
- **source:** onboarding
- **slug:** `b-b-marilu-foggia`
- **città:** Foggia
- **indirizzo:** Via Isonzo, 4, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marilu-foggia
- **sito:** http://bebmarilufoggia.com/
- **Google Maps:** https://maps.google.com/?cid=2901900276366669467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marilu-foggia.it.html

### 9. Bunker degli inventori
- **id:** `5595118c-4773-4694-b569-180bb79faf98`
- **source:** onboarding
- **slug:** `bunker-degli-inventori-foggia`
- **città:** Foggia
- **indirizzo:** Viale Sant'Alfonso Maria dè Liguori, 95, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bunker-degli-inventori-foggia
- **sito:** https://oasideigeni.it/
- **Google Maps:** https://maps.google.com/?cid=7970660964154636268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bunker-degli-inventori-foggia.it.html

### 10. Dimora in Fiore
- **id:** `96c38a91-828e-4cc9-8e18-0194184930da`
- **source:** onboarding
- **slug:** `dimora-in-fiore-foggia`
- **città:** Foggia
- **indirizzo:** Via Tommaso Fiore, 1, 71122 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-in-fiore-foggia
- **sito:** https://www.dimorainfiore.it/
- **Google Maps:** https://maps.google.com/?cid=1045125809399219736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-in-fiore-foggia.it.html

### 11. GuestHouse La Maddalena
- **id:** `d91ddf44-c796-4e95-a323-9e13e2d6fcdc`
- **source:** onboarding
- **slug:** `guesthouse-la-maddalena-foggia`
- **città:** Foggia
- **indirizzo:** Via F. Saverio Altamura, 49, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-la-maddalena-foggia
- **sito:** https://www.facebook.com/LaMaddalenaGHF
- **Google Maps:** https://maps.google.com/?cid=13147544706665700133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-la-maddalena-foggia.it.html

### 12. Hotel Europa
- **id:** `796037f9-c46d-4c96-bc07-e6488e695b24`
- **source:** onboarding
- **slug:** `hotel-europa-foggia`
- **città:** Foggia
- **indirizzo:** Via Monfalcone, 52, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-foggia
- **sito:** http://www.hoteleuropafoggia.com/
- **Google Maps:** https://maps.google.com/?cid=7113245687512759415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-foggia.it.html

### 13. Hotel Up - Wellness & Spa
- **id:** `0427ea1e-a005-422b-b170-533e9b3bb039`
- **source:** onboarding
- **slug:** `hotel-up-wellness-spa-foggia`
- **città:** Foggia
- **indirizzo:** Via Trieste, 14, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-up-wellness-spa-foggia
- **sito:** http://www.spahotelup.it/
- **Google Maps:** https://maps.google.com/?cid=13081049320175155768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-up-wellness-spa-foggia.it.html

### 14. IL TIGLIO VERDE
- **id:** `e7e35107-9ae1-4f15-9b36-f94b7b19fdd8`
- **source:** onboarding
- **slug:** `il-tiglio-verde-foggia`
- **città:** Foggia
- **indirizzo:** Corso Pietro Giannone, 149, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-verde-foggia
- **sito:** https://www.hotelsandiamo.com/il-tiglio-verde/
- **Google Maps:** https://maps.google.com/?cid=234236833893075498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-verde-foggia.it.html

### 15. lodevì rooms
- **id:** `75b8273c-d557-41a0-be25-44092e66c7bc`
- **source:** onboarding
- **slug:** `lodevi-rooms-foggia`
- **città:** Foggia
- **indirizzo:** Via Monte Grappa, 58, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lodevi-rooms-foggia
- **sito:** https://www.instagram.com/lodevi_rooms/profilecard/?igsh=MW5ieml3YmV5Y21zdw==
- **Google Maps:** https://maps.google.com/?cid=15638787317038428222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lodevi-rooms-foggia.it.html

### 16. Momento soggiorno di charme
- **id:** `1c776e1c-7bf5-4022-b3cb-97bf4b465945`
- **source:** onboarding
- **slug:** `momento-soggiorno-di-charme-foggia`
- **città:** Foggia
- **indirizzo:** Piazza Umberto Giordano, 13c, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/momento-soggiorno-di-charme-foggia
- **sito:** https://www.momentofoggia.it/
- **Google Maps:** https://maps.google.com/?cid=3682152730126765607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/momento-soggiorno-di-charme-foggia.it.html

### 17. Residenza del Sele B&B Luxury
- **id:** `a2aae380-2a8c-45b9-9743-ebafa64d2336`
- **source:** onboarding
- **slug:** `residenza-del-sele-b-b-luxury-foggia`
- **città:** Foggia
- **indirizzo:** Corso Pietro Giannone, 1, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-del-sele-b-b-luxury-foggia
- **sito:** https://www.bebfoggia.it/
- **Google Maps:** https://maps.google.com/?cid=236817742271523108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-del-sele-b-b-luxury-foggia.it.html

### 18. San Michele
- **id:** `512c945f-8dd0-472a-9907-571e485c77f3`
- **source:** onboarding
- **slug:** `san-michele-foglianise`
- **città:** Foglianise
- **indirizzo:** Via Provinciale Vitulanese, 97, 82030 Foglianise BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-michele-foglianise
- **sito:** https://san-michele.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=2663240594644264900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-michele-foglianise.it.html

### 19. Rist Hotel Airport
- **id:** `d0b49a95-4f68-478c-86ad-47db614b6df4`
- **source:** onboarding
- **slug:** `rist-hotel-airport-aiello-del-friuli`
- **città:** Fogliano Redipuglia
- **indirizzo:** Via III° Armata, 20, 34070 Fogliano Redipuglia GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rist-hotel-airport-aiello-del-friuli
- **sito:** http://www.risthotelairport.eu/
- **Google Maps:** https://maps.google.com/?cid=8745739533524001550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rist-hotel-airport-aiello-del-friuli.it.html

### 20. B&B Al Castello
- **id:** `ad177b79-6d03-4692-b04a-563034899c3f`
- **source:** onboarding
- **slug:** `b-b-al-castello-foglizzo`
- **città:** Foglizzo
- **indirizzo:** Via del Castello, 3, 10090 Foglizzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castello-foglizzo
- **sito:** https://bb-al-castello.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=17157586087570897671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castello-foglizzo.it.html

### 21. Bed & Breakfast da Kate
- **id:** `09369b5e-8642-4267-965f-05845451df20`
- **source:** onboarding
- **slug:** `bed-breakfast-da-kate-foglizzo`
- **città:** Foglizzo
- **indirizzo:** Via Principessa Jolanda, 11, 10090 Foglizzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-da-kate-foglizzo
- **sito:** https://www.bbdakate.it/
- **Google Maps:** https://maps.google.com/?cid=12403451801464416106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-da-kate-foglizzo.it.html

### 22. Albergo Grand Hotel Biancaneve
- **id:** `38920422-f866-4be8-941f-3386198c7be6`
- **source:** onboarding
- **slug:** `albergo-grand-hotel-biancaneve-folgaria`
- **città:** Folgaria
- **indirizzo:** Via A. Maffei, 134, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-grand-hotel-biancaneve-folgaria
- **sito:** http://www.grandhotelbiancaneve.it/
- **Google Maps:** https://maps.google.com/?cid=7661253239001991020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-grand-hotel-biancaneve-folgaria.it.html

### 23. Alpen Hotel Eghel Resort & SPA
- **id:** `d985099d-2f88-46e4-a619-35da0a0c5d56`
- **source:** onboarding
- **slug:** `alpen-hotel-eghel-resort-spa-folgaria`
- **città:** Folgaria
- **indirizzo:** Via A. Maffei, 49, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpen-hotel-eghel-resort-spa-folgaria
- **sito:** http://www.alpenhoteleghel.it/
- **Google Maps:** https://maps.google.com/?cid=10768375587960575771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpen-hotel-eghel-resort-spa-folgaria.it.html

### 24. Antico Albergo Stella d'Italia
- **id:** `639269e6-b30d-40cc-92a2-0eacd0a4e6c7`
- **source:** onboarding
- **slug:** `antico-albergo-stella-d-italia-folgaria`
- **città:** Folgaria
- **indirizzo:** Via Emilio Colpi, 48, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-albergo-stella-d-italia-folgaria
- **sito:** http://www.anticoalbergostelladitalia.com/
- **Google Maps:** https://maps.google.com/?cid=12229641612689282037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-albergo-stella-d-italia-folgaria.it.html

### 25. Camping Essenza Alpina
- **id:** `ede59af3-2099-420a-b3b9-56911059f24c`
- **source:** onboarding
- **slug:** `camping-essenza-alpina-folgaria`
- **città:** Folgaria
- **indirizzo:** Loc. Francolini, 115, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-essenza-alpina-folgaria
- **sito:** https://www.essenzalpina.it/
- **Google Maps:** https://maps.google.com/?cid=15373774878567493556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-essenza-alpina-folgaria.it.html

### 26. Club Hotel Alpino
- **id:** `59ca12d4-cb16-46bc-95d2-0bd85907e640`
- **source:** onboarding
- **slug:** `club-hotel-alpino-folgaria`
- **città:** Folgaria
- **indirizzo:** Via Emilio Colpi, 170, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-hotel-alpino-folgaria
- **sito:** https://www.clubhotelalpino.it/
- **Google Maps:** https://maps.google.com/?cid=7071584224135054377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-hotel-alpino-folgaria.it.html

### 27. Hotel Irma Di Canalia Antonio S.a.s
- **id:** `70588ced-2117-4ffc-b35d-3008b0bfba63`
- **source:** onboarding
- **slug:** `hotel-irma-di-canalia-antonio-s-a-s-folgaria`
- **città:** Folgaria
- **indirizzo:** Via Damiano Chiesa, 8, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-irma-di-canalia-antonio-s-a-s-folgaria
- **sito:** http://www.hotelirma.it/
- **Google Maps:** https://maps.google.com/?cid=363300128045575185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-irma-di-canalia-antonio-s-a-s-folgaria.it.html

### 28. WANDERLUST B&B
- **id:** `ba4b81ad-cbc7-449e-963b-b57634d1032c`
- **source:** onboarding
- **slug:** `wanderlust-b-b-folgaria`
- **città:** Folgaria
- **indirizzo:** Via Madonna delle Grazie, 49, 38064 Folgaria TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wanderlust-b-b-folgaria
- **sito:** https://www.wanderlustfolgaria.it/
- **Google Maps:** https://maps.google.com/?cid=11426291781652198606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wanderlust-b-b-folgaria.it.html

### 29. Camere Paolina
- **id:** `24d18424-4498-4eaa-a9f4-0bfbd0153296`
- **source:** onboarding
- **slug:** `camere-paolina-foligno`
- **città:** Foligno
- **indirizzo:** Via Monte di Pale, 2, 06034 Foligno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-paolina-foligno
- **sito:** https://recommendedbygeorge.eu/camere-paolina-italy
- **Google Maps:** https://maps.google.com/?cid=3818139869951654717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-paolina-foligno.it.html

### 30. Agriturismo La Quercia
- **id:** `ebaaf5f2-675b-49f2-9a2c-aaee0505f5f6`
- **source:** onboarding
- **slug:** `agriturismo-la-quercia-fondachelli-fantina`
- **città:** Fondachelli-Fantina
- **indirizzo:** Unnamed Road,98050 37°58'59.2"N 15°11'39.2"E, 98050 Fondachelli-Fantina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quercia-fondachelli-fantina
- **sito:** https://www.facebook.com/La-Quercia-Agriturismo-Fondachelli-Fantina-371089023539182/
- **Google Maps:** https://maps.google.com/?cid=3633175846641758962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quercia-fondachelli-fantina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
