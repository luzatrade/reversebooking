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

## Batch 183 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Roma
- **id:** `b9457c66-8528-40e2-921c-c1e3f6a0d35c`
- **source:** onboarding
- **slug:** `hotel-roma-bologna`
- **città:** Bologna
- **indirizzo:** Via d'Azeglio, 9, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-bologna
- **sito:** https://www.hotelroma.biz/
- **Google Maps:** https://maps.google.com/?cid=11692267657405957464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-bologna.it.html

### 2. Hotel San Donato - Bologna centro
- **id:** `dcaad096-04b2-466a-b034-de9d8c9e9915`
- **source:** onboarding
- **slug:** `hotel-san-donato-bologna-centro-bologna`
- **città:** Bologna
- **indirizzo:** Via Luigi Zamboni, 16, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-donato-bologna-centro-bologna
- **sito:** https://www.hotelsandonato.it/
- **Google Maps:** https://maps.google.com/?cid=4737996377226829420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-donato-bologna-centro-bologna.it.html

### 3. Hotel San Felice
- **id:** `7d77e472-76f0-4e2e-b5da-1f15f27d2eec`
- **source:** onboarding
- **slug:** `hotel-san-felice-bologna`
- **città:** Bologna
- **indirizzo:** Via Riva di Reno, 2, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-felice-bologna
- **sito:** http://www.hotelsanfelice.it/
- **Google Maps:** https://maps.google.com/?cid=16065731608589119207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-felice-bologna.it.html

### 4. Hotel San Giorgio
- **id:** `8b70e19a-6b3d-4f99-bbd4-41b6d3dfe9b0`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-bologna`
- **città:** Bologna
- **indirizzo:** Via Alessandrini, 1/A, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-bologna
- **sito:** http://www.sangiorgiohotel.it/
- **Google Maps:** https://maps.google.com/?cid=15367340931475696059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-bologna.it.html

### 5. Hotel Sant'Orsola Collection by GSA Hotels
- **id:** `d34d94b6-e507-4b79-9f12-750991eab1e2`
- **source:** onboarding
- **slug:** `hotel-sant-orsola-collection-by-gsa-hotels-bologna`
- **città:** Bologna
- **indirizzo:** Via Gianni Palmieri, 25, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-orsola-collection-by-gsa-hotels-bologna
- **sito:** http://www.hotelsantorsola.it/
- **Google Maps:** https://maps.google.com/?cid=14250586834847553104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-orsola-collection-by-gsa-hotels-bologna.it.html

### 6. Hotel Touring Bologna
- **id:** `0961c297-70b6-4630-9e24-325bdf538127`
- **source:** onboarding
- **slug:** `hotel-touring-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via dè Mattuiani, 1/2, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-touring-bologna-bologna
- **sito:** https://www.hoteltouring.it/
- **Google Maps:** https://maps.google.com/?cid=12079121222337713153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-touring-bologna-bologna.it.html

### 7. Hotel Tuscolano
- **id:** `b70b7fa8-8946-4b0e-abf4-d68d57986dba`
- **source:** onboarding
- **slug:** `hotel-tuscolano-bologna`
- **città:** Bologna
- **indirizzo:** Via del Tuscolano, 29, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tuscolano-bologna
- **sito:** http://www.hoteltuscolano.it/
- **Google Maps:** https://maps.google.com/?cid=14405422598217614856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tuscolano-bologna.it.html

### 8. I 4 gatti guesthouse
- **id:** `3b030126-a084-4ebe-8d2e-d7acbf48926e`
- **source:** onboarding
- **slug:** `i-4-gatti-guesthouse-bologna`
- **città:** Bologna
- **indirizzo:** Via Rodolfo Audinot, 28/2, 40134 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-4-gatti-guesthouse-bologna
- **sito:** http://4gattibnb.it/
- **Google Maps:** https://maps.google.com/?cid=8560945479076577127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-4-gatti-guesthouse-bologna.it.html

### 9. Il Convento dei Fiori di Seta
- **id:** `d82c27df-1109-47ec-b7ac-19a7235e5a38`
- **source:** onboarding
- **slug:** `il-convento-dei-fiori-di-seta-bologna`
- **città:** Bologna
- **indirizzo:** Via Orfeo, 34/4, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-convento-dei-fiori-di-seta-bologna
- **sito:** http://www.ilconventodeifioridiseta.it/
- **Google Maps:** https://maps.google.com/?cid=13336842527475474849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-convento-dei-fiori-di-seta-bologna.it.html

### 10. IlLoto
- **id:** `ad33ca88-90b1-4539-99af-fc7149079b10`
- **source:** onboarding
- **slug:** `illoto-bologna`
- **città:** Bologna
- **indirizzo:** Via del Fossato, 39, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/illoto-bologna
- **sito:** http://www.lafeniceaffittacamere.com/
- **Google Maps:** https://maps.google.com/?cid=9499440596594952908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/illoto-bologna.it.html

### 11. La Casa delle Dee - Affittacamere Bologna Centro - Self check-in
- **id:** `76bdb512-d1b8-4f98-9ace-d17ef8104aa4`
- **source:** onboarding
- **slug:** `la-casa-delle-dee-affittacamere-bologna-centro-s-bologna`
- **città:** Bologna
- **indirizzo:** Via Irnerio, 25, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-delle-dee-affittacamere-bologna-centro-s-bologna
- **sito:** https://lacasadelledee.com/
- **Google Maps:** https://maps.google.com/?cid=6553657125637964682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-delle-dee-affittacamere-bologna-centro-s-bologna.it.html

### 12. La Ciliegia Green Bed and Breakfast
- **id:** `b88a14ed-1b90-4cbe-b1f7-4e3bbcde1560`
- **source:** onboarding
- **slug:** `la-ciliegia-green-bed-and-breakfast-bologna`
- **città:** Bologna
- **indirizzo:** Via Marsala, 32, 40126 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ciliegia-green-bed-and-breakfast-bologna
- **sito:** http://la-ciliegia.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=15719324978993954704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ciliegia-green-bed-and-breakfast-bologna.it.html

### 13. Le Case di Antonio
- **id:** `2a2b3ae7-74c4-4ee8-bda8-98ba481c660c`
- **source:** onboarding
- **slug:** `le-case-di-antonio-bologna`
- **città:** Bologna
- **indirizzo:** Via Cesare Boldrini, 3, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-case-di-antonio-bologna
- **sito:** https://www.lecasediantonio.it/it
- **Google Maps:** https://maps.google.com/?cid=4704636686846290255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-case-di-antonio-bologna.it.html

### 14. Luxury B&B Casa Faccioli & Wellness
- **id:** `75e64ac5-bacb-4853-8b70-7ef314bed8f1`
- **source:** onboarding
- **slug:** `luxury-b-b-casa-faccioli-wellness-bologna`
- **città:** Bologna
- **indirizzo:** Via Caduti di Cefalonia, 2, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-b-b-casa-faccioli-wellness-bologna
- **sito:** https://www.casafaccioli.it/
- **Google Maps:** https://maps.google.com/?cid=2875641867085290359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-b-b-casa-faccioli-wellness-bologna.it.html

### 15. Madame Bologna
- **id:** `ca9e7d2d-5f8c-49df-9920-9d6c479478dc`
- **source:** onboarding
- **slug:** `madame-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Antonio Gramsci, 2, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/madame-bologna-bologna
- **sito:** https://www.madamebologna.it/
- **Google Maps:** https://maps.google.com/?cid=18198495502855531738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/madame-bologna-bologna.it.html

### 16. Maglo Centro
- **id:** `bf537650-6c74-4b87-bf5c-00eecafd6a42`
- **source:** onboarding
- **slug:** `maglo-centro-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Amendola, 10, 40121 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maglo-centro-bologna
- **sito:** http://www.maglocentro.it/
- **Google Maps:** https://maps.google.com/?cid=15589680970588255233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maglo-centro-bologna.it.html

### 17. Maglo Station
- **id:** `e42dd5cf-0a72-470f-9a3d-f1b07969f3b4`
- **source:** onboarding
- **slug:** `maglo-station-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Amendola, 10, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maglo-station-bologna
- **sito:** https://www.maglostation.it/
- **Google Maps:** https://maps.google.com/?cid=1409111899875300292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maglo-station-bologna.it.html

### 18. Marconi inn
- **id:** `83503a11-e7ca-4957-811c-964eaa2e2b82`
- **source:** onboarding
- **slug:** `marconi-inn-bologna`
- **città:** Bologna
- **indirizzo:** Via Guglielmo Marconi, 45, 40122 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marconi-inn-bologna
- **sito:** https://www.marconiinn.it/
- **Google Maps:** https://maps.google.com/?cid=7293245458066457815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marconi-inn-bologna.it.html

### 19. Mercure Bologna Centro
- **id:** `9d2c30e2-2447-43b5-84d8-3b4d70d87628`
- **source:** onboarding
- **slug:** `mercure-bologna-centro-bologna`
- **città:** Bologna
- **indirizzo:** Cin: It037006a193rsh434, V.le Pietro Pietramellara, 59, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mercure-bologna-centro-bologna
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=1310&merchantid=seo-maps-IT-1310&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=9093502702813652632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mercure-bologna-centro-bologna.it.html

### 20. Mitico Hotel & Natural Spa
- **id:** `41a21fb4-22fe-4ede-b297-f4812d77ce6d`
- **source:** onboarding
- **slug:** `mitico-hotel-natural-spa-bologna`
- **città:** Bologna
- **indirizzo:** Via Ferrarese, 164, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mitico-hotel-natural-spa-bologna
- **sito:** https://www.miticohotel.it/
- **Google Maps:** https://maps.google.com/?cid=538626829256399428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mitico-hotel-natural-spa-bologna.it.html

### 21. Muà Boutique Bologna
- **id:** `34450447-db4e-48b4-9511-76e669247fc4`
- **source:** onboarding
- **slug:** `mua-boutique-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Dè, Via dè Coltellini, 6, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mua-boutique-bologna-bologna
- **sito:** https://www.muabologna.it/
- **Google Maps:** https://maps.google.com/?cid=18045674391442785162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mua-boutique-bologna-bologna.it.html

### 22. Nuovo Hotel del Porto
- **id:** `1e407386-b163-4fcd-bf4b-ce38e58c77bf`
- **source:** onboarding
- **slug:** `nuovo-hotel-del-porto-bologna`
- **città:** Bologna
- **indirizzo:** Via del Porto, 6, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-hotel-del-porto-bologna
- **sito:** http://www.nuovohoteldelporto.com/
- **Google Maps:** https://maps.google.com/?cid=18425341327480122072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-hotel-del-porto-bologna.it.html

### 23. Palazzo di Alcina - Residenza D'Epoca - Luxury Rooms -
- **id:** `276cf0f2-2597-400c-bb46-feaa9eef052c`
- **source:** onboarding
- **slug:** `palazzo-di-alcina-residenza-d-epoca-luxury-rooms-bologna`
- **città:** Bologna
- **indirizzo:** Via Galliera, 4, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-di-alcina-residenza-d-epoca-luxury-rooms-bologna
- **sito:** https://www.palazzodialcina.com/
- **Google Maps:** https://maps.google.com/?cid=17454514053414022027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-di-alcina-residenza-d-epoca-luxury-rooms-bologna.it.html

### 24. Phi Hotel Bologna
- **id:** `5c1562f4-9ef1-45bd-b922-7305d56e1433`
- **source:** onboarding
- **slug:** `phi-hotel-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via de' Fusari, 9, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-bologna-bologna
- **sito:** http://www.phihotelbologna.com/
- **Google Maps:** https://maps.google.com/?cid=6801870821567320334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-bologna-bologna.it.html

### 25. Podere Boschetto R&B
- **id:** `305783a0-f7e5-4245-bb58-477785ca48d0`
- **source:** onboarding
- **slug:** `podere-boschetto-r-b-bologna`
- **città:** Bologna
- **indirizzo:** 22 /2Via, di Monte Albano, 40135 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-boschetto-r-b-bologna
- **sito:** https://www.bookitalyhotels.com/it/hotel/podere-boschetto-r-b.html
- **Google Maps:** https://maps.google.com/?cid=685855728505015445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-boschetto-r-b-bologna.it.html

### 26. R&B La Villa
- **id:** `7f3aecd7-5d72-4984-85fa-8c8a62cbdfa3`
- **source:** onboarding
- **slug:** `r-b-la-villa-bologna`
- **città:** Bologna
- **indirizzo:** Via della Villa, 13, 40127 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/r-b-la-villa-bologna
- **sito:** https://www.roomandbreakfastlavilla.it/
- **Google Maps:** https://maps.google.com/?cid=8266915238517965162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/r-b-la-villa-bologna.it.html

### 27. Reno Suite Bologna Centro B&B
- **id:** `47b56280-03c2-4076-9fe4-8a2013bf690f`
- **source:** onboarding
- **slug:** `reno-suite-bologna-centro-b-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Riva di Reno, 53, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/reno-suite-bologna-centro-b-b-bologna
- **sito:** https://www.renosuite.it/
- **Google Maps:** https://maps.google.com/?cid=5356127620265608157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/reno-suite-bologna-centro-b-b-bologna.it.html

### 28. ResArt Iacomus
- **id:** `0e30fbc9-f857-4b9d-818a-bcf942a9c33e`
- **source:** onboarding
- **slug:** `resart-iacomus-bologna`
- **città:** Bologna
- **indirizzo:** Via Riva di Reno, 57, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resart-iacomus-bologna
- **sito:** https://www.resartbologna.it/
- **Google Maps:** https://maps.google.com/?cid=12045487277612471238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resart-iacomus-bologna.it.html

### 29. Residence le Porte
- **id:** `9b1653f3-0a41-446a-8a17-0a395edf3984`
- **source:** onboarding
- **slug:** `residence-le-porte-bologna`
- **città:** Bologna
- **indirizzo:** Galleria Acquaderni, 4, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-porte-bologna
- **sito:** https://www.adrianoresidence.it/residence-bologna-affitto-sotto-le-due-torri/
- **Google Maps:** https://maps.google.com/?cid=1686194300396566391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-porte-bologna.it.html

### 30. Residence Sant'Orsola
- **id:** `fc80a0c3-6360-46f0-a6ae-955021eb08ee`
- **source:** onboarding
- **slug:** `residence-sant-orsola-bologna`
- **città:** Bologna
- **indirizzo:** Via Rino Pancaldi, 5, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-sant-orsola-bologna
- **sito:** http://www.residencesantorsola.com/
- **Google Maps:** https://maps.google.com/?cid=14611712556872562783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-sant-orsola-bologna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
