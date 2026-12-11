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

## Batch 514 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b La Ciuenda
- **id:** `e0ba8988-ae70-4863-bd9f-92951b1a571d`
- **source:** onboarding
- **slug:** `b-b-la-ciuenda-perosa-argentina`
- **città:** Perosa Argentina
- **indirizzo:** Via Campo Sportivo, 2, 10063 Perosa Argentina TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ciuenda-perosa-argentina
- **sito:** https://beb.it/laciuenda
- **Google Maps:** https://maps.google.com/?cid=16527681742622603962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ciuenda-perosa-argentina.it.html

### 2. Hotel Valentino di Coutandin Dino
- **id:** `7ccc23ee-6759-4960-aa7f-3e23ecadf93c`
- **source:** onboarding
- **slug:** `hotel-valentino-di-coutandin-dino-perosa-argentina`
- **città:** Perosa Argentina
- **indirizzo:** P.za III° Alpini, 4, 10063 Perosa Argentina TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valentino-di-coutandin-dino-perosa-argentina
- **sito:** https://directy.eu/hotel-valentino-perosa-argentina
- **Google Maps:** https://maps.google.com/?cid=4023630097794889718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valentino-di-coutandin-dino-perosa-argentina.it.html

### 3. B&B Il Girasole
- **id:** `53d6763f-d1b8-48a8-9f88-0df982954ae5`
- **source:** onboarding
- **slug:** `b-b-il-girasole-perrero`
- **città:** Perrero
- **indirizzo:** Borgata Moliera, 3, 10060 Perrero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-perrero
- **sito:** http://www.net-press.com/bb_ilgirasole/contact.html
- **Google Maps:** https://maps.google.com/?cid=4191047091119197770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-perrero.it.html

### 4. B&B La Mëisun
- **id:** `f2dd5c8d-eca9-4499-9cd6-84e6f0aa29fb`
- **source:** onboarding
- **slug:** `b-b-la-meisun-perrero`
- **città:** Perrero
- **indirizzo:** Str. Borgata Cassas, 4, 10060 Perrero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-meisun-perrero
- **sito:** http://lameisun.com.es/
- **Google Maps:** https://maps.google.com/?cid=11913423037095097943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-meisun-perrero.it.html

### 5. B&B La Scuola
- **id:** `a1ce8b58-6eaa-43aa-9659-43cda6f56e6f`
- **source:** onboarding
- **slug:** `b-b-la-scuola-perrero`
- **città:** Perrero
- **indirizzo:** Borgata Mortaria, 10060 Perrero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-scuola-perrero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11952636062028085312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-scuola-perrero.it.html

### 6. B&B Baldì
- **id:** `1b084efb-f6ea-4c09-981d-b12f6c6a6f6d`
- **source:** onboarding
- **slug:** `b-b-baldi-pertica-alta`
- **città:** Pertica Alta
- **indirizzo:** Via Provinciale, 121, 25070 Pertica Alta BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-baldi-pertica-alta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9263564482090500862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-baldi-pertica-alta.it.html

### 7. Il Giardino degli Elfi
- **id:** `ab1963bb-0b3f-4b2e-9509-03c225bdeb92`
- **source:** onboarding
- **slug:** `il-giardino-degli-elfi-pertica-bassa`
- **città:** Pertica Bassa
- **indirizzo:** Via Roma, 100, 25078 Pertica Bassa BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-degli-elfi-pertica-bassa
- **sito:** https://www.giardinoelfi.com/
- **Google Maps:** https://maps.google.com/?cid=13955389903666429538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-degli-elfi-pertica-bassa.it.html

### 8. Hotel Ristorante "Zi Marianna"
- **id:** `005c4d69-5aca-4d89-8b0d-d685510e5e19`
- **source:** onboarding
- **slug:** `hotel-ristorante-zi-marianna-pertosa`
- **città:** Pertosa
- **indirizzo:** Contrada Muraglione, 9, 84030 Pertosa SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-zi-marianna-pertosa
- **sito:** http://www.hotelzimarianna.com/
- **Google Maps:** https://maps.google.com/?cid=12821259429070728989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-zi-marianna-pertosa.it.html

### 9. Palazzo Sabini
- **id:** `6692b65c-9e72-4bda-81a0-219ca16c61a1`
- **source:** onboarding
- **slug:** `palazzo-sabini-pertosa`
- **città:** Pertosa
- **indirizzo:** Via Casale Sottano, 38, 84030 Pertosa SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sabini-pertosa
- **sito:** http://www.palazzosabini.it/
- **Google Maps:** https://maps.google.com/?cid=9754498029412662759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sabini-pertosa.it.html

### 10. Al giardino di Alice B&B
- **id:** `3678d374-408d-4098-88e7-3abe0730cf6f`
- **source:** onboarding
- **slug:** `al-giardino-di-alice-b-b-perugia`
- **città:** Perugia
- **indirizzo:** Via Solitaria, 1, 06121 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-giardino-di-alice-b-b-perugia
- **sito:** http://www.algiardinodialice.com/
- **Google Maps:** https://maps.google.com/?cid=6680389225196811678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-giardino-di-alice-b-b-perugia.it.html

### 11. Albergo Anna
- **id:** `97f787f8-14e4-4737-b070-d694296a04e7`
- **source:** onboarding
- **slug:** `albergo-anna-perugia`
- **città:** Perugia
- **indirizzo:** Via dei Priori, 48, 06123 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-anna-perugia
- **sito:** https://www.hotelitaliaweb.com/albergo-anna/
- **Google Maps:** https://maps.google.com/?cid=10684156920543798600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-anna-perugia.it.html

### 12. B&B Alle Naiadi
- **id:** `6c9238b2-9c72-4ff2-9e9e-8a1f2f5aea44`
- **source:** onboarding
- **slug:** `b-b-alle-naiadi-perugia`
- **città:** Perugia
- **indirizzo:** Via Luigi Bonazzi, 17, 06123 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alle-naiadi-perugia
- **sito:** http://www.beblenaiadi.com/
- **Google Maps:** https://maps.google.com/?cid=18115981372219968159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alle-naiadi-perugia.it.html

### 13. b&b housestellina
- **id:** `de9e80be-62a2-4806-bacf-3f8f4ca10558`
- **source:** onboarding
- **slug:** `b-b-housestellina-perugia`
- **città:** Perugia
- **indirizzo:** Via del Macello, 5, 06128 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-housestellina-perugia
- **sito:** https://www.housestellina.com/
- **Google Maps:** https://maps.google.com/?cid=14403227449671253396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-housestellina-perugia.it.html

### 14. B&B La Locanda delle Idee Perugia
- **id:** `d822befc-57a1-4994-9a7e-ef9872090018`
- **source:** onboarding
- **slug:** `b-b-la-locanda-delle-idee-perugia-perugia`
- **città:** Perugia
- **indirizzo:** Strada di Monte Mischiante, 4, 06133 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-delle-idee-perugia-perugia
- **sito:** http://www.beblalocandadelleideeperugia.it/
- **Google Maps:** https://maps.google.com/?cid=8156052183701689393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-delle-idee-perugia-perugia.it.html

### 15. B&B Signora Minú
- **id:** `86749135-1e0e-46d8-b5e7-42b654d1db44`
- **source:** onboarding
- **slug:** `b-b-signora-minu-perugia`
- **città:** Perugia
- **indirizzo:** Via della Ginnastica, 3c, 06132 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-signora-minu-perugia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17512958391933181787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-signora-minu-perugia.it.html

### 16. BIO B&B della mandorla
- **id:** `51c2d35a-e69e-4807-a029-23d5c4ab7ae9`
- **source:** onboarding
- **slug:** `bio-b-b-della-mandorla-perugia`
- **città:** Perugia
- **indirizzo:** Via S. Giacomo, 5, 06123 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-b-b-della-mandorla-perugia
- **sito:** http://www.dellamandorla.it/
- **Google Maps:** https://maps.google.com/?cid=225396975063560592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-b-b-della-mandorla-perugia.it.html

### 17. Hotel Locanda Stella
- **id:** `54111a6e-a4d5-49ea-82d8-9f6f4814f15e`
- **source:** onboarding
- **slug:** `hotel-locanda-stella-perugia`
- **città:** Perugia
- **indirizzo:** Via dei Narcisi, 47, 06126 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-stella-perugia
- **sito:** https://www.stellaperugia.it/
- **Google Maps:** https://maps.google.com/?cid=1680681449665631887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-stella-perugia.it.html

### 18. Hotel Rosalba Perugia
- **id:** `d0c8b3f6-ddff-4840-9ee0-b004fac25596`
- **source:** onboarding
- **slug:** `hotel-rosalba-perugia-perugia`
- **città:** Perugia
- **indirizzo:** Piazza del Circo, 7, 06121 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosalba-perugia-perugia
- **sito:** http://www.hotelrosalbaperugia.it/
- **Google Maps:** https://maps.google.com/?cid=10522792788597666328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosalba-perugia-perugia.it.html

### 19. Hotel Sant'Ercolano
- **id:** `79d75089-3f73-4ac2-adc6-b41f3d01ac79`
- **source:** onboarding
- **slug:** `hotel-sant-ercolano-perugia`
- **città:** Perugia
- **indirizzo:** via del Bovaro, 9, 06121 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-ercolano-perugia
- **sito:** https://www.santercolano.com/
- **Google Maps:** https://maps.google.com/?cid=9133401384996479015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-ercolano-perugia.it.html

### 20. Hotel Signa
- **id:** `ee586377-62f7-487a-afa8-2e0db14cc18a`
- **source:** onboarding
- **slug:** `hotel-signa-perugia`
- **città:** Perugia
- **indirizzo:** Via del Grillo, 9, 06121 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-signa-perugia
- **sito:** http://www.hotelsigna.it/
- **Google Maps:** https://maps.google.com/?cid=7030034919663721500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-signa-perugia.it.html

### 21. Hotel Umbria
- **id:** `6b45b272-519b-42ca-bfe2-4ab6fc02e21c`
- **source:** onboarding
- **slug:** `hotel-umbria-perugia`
- **città:** Perugia
- **indirizzo:** Via Boncambi, 37, 06123 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-umbria-perugia
- **sito:** http://www.hotel-umbria.com/
- **Google Maps:** https://maps.google.com/?cid=6616100657265011444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-umbria-perugia.it.html

### 22. House Volumnia
- **id:** `4167bf90-b83b-4efe-913d-5a3b139c7e61`
- **source:** onboarding
- **slug:** `house-volumnia-perugia`
- **città:** Perugia
- **indirizzo:** Via Volumnia, 49, 06135 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-volumnia-perugia
- **sito:** https://www.hotelitaliaweb.com/house-volumnia/
- **Google Maps:** https://maps.google.com/?cid=1528274379315214443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-volumnia-perugia.it.html

### 23. I Fiori di Margherita Luxury B&B
- **id:** `4e921fb2-77e6-46f4-86d1-a61b10275897`
- **source:** onboarding
- **slug:** `i-fiori-di-margherita-luxury-b-b-perugia`
- **città:** Perugia
- **indirizzo:** Strada Bellocchio S. Faustino, 3, 06129 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-fiori-di-margherita-luxury-b-b-perugia
- **sito:** https://www.bbifioridimargherita.it/
- **Google Maps:** https://maps.google.com/?cid=7339263457358137893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-fiori-di-margherita-luxury-b-b-perugia.it.html

### 24. La Dimora degli Angeli
- **id:** `731ee1fc-3c75-4418-814c-9ea24ff63367`
- **source:** onboarding
- **slug:** `la-dimora-degli-angeli-perugia`
- **città:** Perugia
- **indirizzo:** Str. del Rio, 1, 06125 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-degli-angeli-perugia
- **sito:** https://www.hotelitaliaweb.com/la-dimora-degli-angeli/
- **Google Maps:** https://maps.google.com/?cid=7447312894388964697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-degli-angeli-perugia.it.html

### 25. Monte Paradiso Agriturismo
- **id:** `02cf927f-c311-423f-ab70-beb5195291e9`
- **source:** onboarding
- **slug:** `monte-paradiso-agriturismo-apecchio`
- **città:** Perugia
- **indirizzo:** vocal. Gorghe, 21, 06026 Perugia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-paradiso-agriturismo-apecchio
- **sito:** http://monteparadiso.net/
- **Google Maps:** https://maps.google.com/?cid=5646971838521041801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-paradiso-agriturismo-apecchio.it.html

### 26. Perugino Guest House
- **id:** `b0b66764-568b-4ef1-b87b-a235f71ce5a4`
- **source:** onboarding
- **slug:** `perugino-guest-house-perugia`
- **città:** Perugia
- **indirizzo:** Via Pinturicchio, 15, 06122 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/perugino-guest-house-perugia
- **sito:** https://vacationrentalinspect.com/perugino-guest-house-italy
- **Google Maps:** https://maps.google.com/?cid=16262318569732129475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/perugino-guest-house-perugia.it.html

### 27. Perusia Hotel
- **id:** `06e9d4a6-1134-433b-bd99-32270ff3642f`
- **source:** onboarding
- **slug:** `perusia-hotel-perugia`
- **città:** Perugia
- **indirizzo:** Str. Eugubina, 42, 06122 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/perusia-hotel-perugia
- **sito:** https://perusiahotel.com/
- **Google Maps:** https://maps.google.com/?cid=13029439174796987420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/perusia-hotel-perugia.it.html

### 28. Primavera Mini Hotel
- **id:** `1d7527ac-04cc-4776-85cf-3eada54eaf56`
- **source:** onboarding
- **slug:** `primavera-mini-hotel-perugia`
- **città:** Perugia
- **indirizzo:** Via Vincioli, 8, 06123 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/primavera-mini-hotel-perugia
- **sito:** https://www.primaveraminihotel.it/
- **Google Maps:** https://maps.google.com/?cid=14291061779175078384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/primavera-mini-hotel-perugia.it.html

### 29. Residenza Il Punto
- **id:** `d73d0174-98fc-499e-9278-322f60beadac`
- **source:** onboarding
- **slug:** `residenza-il-punto-perugia`
- **città:** Perugia
- **indirizzo:** Via Sperandio, 3, 06125 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-il-punto-perugia
- **sito:** http://www.residenzailpunto-perugia.com/
- **Google Maps:** https://maps.google.com/?cid=3788814367213725941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-il-punto-perugia.it.html

### 30. Vicino di Centro e Universita Stanza con balcone
- **id:** `7255627c-badb-4fb6-838e-fc09181f21e3`
- **source:** onboarding
- **slug:** `vicino-di-centro-e-universita-stanza-con-balcone-perugia`
- **città:** Perugia
- **indirizzo:** Via S. Giuseppe, 28, 06122 Perugia PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicino-di-centro-e-universita-stanza-con-balcone-perugia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10599427287525587331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicino-di-centro-e-universita-stanza-con-balcone-perugia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
