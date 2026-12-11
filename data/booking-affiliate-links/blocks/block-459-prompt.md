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

## Batch 459 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Gran Duca di York
- **id:** `2d72b271-105b-4466-a617-bea99d8203af`
- **source:** onboarding
- **slug:** `hotel-gran-duca-di-york-milano`
- **città:** Milano
- **indirizzo:** Via Moneta, 1, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-duca-di-york-milano
- **sito:** https://www.ducadiyork.com/?utm_source=Google_Business&utm_medium=Link_Organico&utm_campaign=Google+Business_Profile&utm_id=GBP
- **Google Maps:** https://maps.google.com/?cid=17052662439969796961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-duca-di-york-milano.it.html

### 2. Hotel ibis Milano Centro
- **id:** `be4e27a8-92e1-44ce-890b-ee0e92aa98c4`
- **source:** onboarding
- **slug:** `hotel-ibis-milano-centro-milano`
- **città:** Milano
- **indirizzo:** Cin: It015146a12holv2mz, Via Camillo Finocchiaro Aprile, 2, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ibis-milano-centro-milano
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=0933&merchantid=seo-maps-IT-0933&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=8261807053464821446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ibis-milano-centro-milano.it.html

### 3. Hotel ibis Styles Milano Centro
- **id:** `3edd0341-d0e1-423a-ad2d-b0ec629ab2ab`
- **source:** onboarding
- **slug:** `hotel-ibis-styles-milano-centro-milano`
- **città:** Milano
- **indirizzo:** V. Ruggero Boscovich, 57/59, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ibis-styles-milano-centro-milano
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=A024&merchantid=seo-maps-IT-A024&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=13492430605133221315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ibis-styles-milano-centro-milano.it.html

### 4. Hotel Manin
- **id:** `0e3c80a7-fe1e-49cc-b462-71c373e7ebfc`
- **source:** onboarding
- **slug:** `hotel-manin-milano`
- **città:** Milano
- **indirizzo:** Via Daniele Manin, 7, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-manin-milano
- **sito:** https://www.hotelmanin.it/it/default.html
- **Google Maps:** https://maps.google.com/?cid=14451173448117178447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-manin-milano.it.html

### 5. Hotel Marconi
- **id:** `d7ee87c9-35c1-426f-aa1b-840acafc56a4`
- **source:** onboarding
- **slug:** `hotel-marconi-milano`
- **città:** Milano
- **indirizzo:** Via Fabio Filzi, 3, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marconi-milano
- **sito:** https://www.marconihotel.it/
- **Google Maps:** https://maps.google.com/?cid=15812094732680751735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marconi-milano.it.html

### 6. Hotel Marte
- **id:** `78482313-6759-4473-ae8c-fd225ab110a2`
- **source:** onboarding
- **slug:** `hotel-marte-milano`
- **città:** Milano
- **indirizzo:** Via Cardinale, Via Ascanio Sforza, 81, 20141 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marte-milano
- **sito:** https://marte-milano.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=6698243091875331517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marte-milano.it.html

### 7. Hotel Mediolanum
- **id:** `bfa796e4-dd0c-4b16-b84d-2cac389b8837`
- **source:** onboarding
- **slug:** `hotel-mediolanum-milano`
- **città:** Milano
- **indirizzo:** Via Mauro Macchi, 1, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediolanum-milano
- **sito:** https://www.mediolanumhotel.com/
- **Google Maps:** https://maps.google.com/?cid=7524509506632993837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediolanum-milano.it.html

### 8. Hotel Mennini Milano
- **id:** `5c9bc272-da5a-4127-b16c-695fc027daa7`
- **source:** onboarding
- **slug:** `hotel-mennini-milano-milano`
- **città:** Milano
- **indirizzo:** Via Napo Torriani, 14, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mennini-milano-milano
- **sito:** http://www.hotelmennini.com/
- **Google Maps:** https://maps.google.com/?cid=17745821346239501449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mennini-milano-milano.it.html

### 9. Hotel Mentana
- **id:** `3fc1bbad-6db2-4b7e-af37-d8dedb24a9ca`
- **source:** onboarding
- **slug:** `hotel-mentana-milano`
- **città:** Milano
- **indirizzo:** Via Morigi, 2, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mentana-milano
- **sito:** https://www.hotelmentanamilano.it/
- **Google Maps:** https://maps.google.com/?cid=13671216382281806810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mentana-milano.it.html

### 10. Hotel Mercure Milano Solari
- **id:** `1523161b-2be9-4cf8-b1cb-07df8822eb72`
- **source:** onboarding
- **slug:** `hotel-mercure-milano-solari-milano`
- **città:** Milano
- **indirizzo:** Via Pietro Orseolo, 1, 20144 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-milano-solari-milano
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=7926&merchantid=seo-maps-IT-7926&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=8944397029568174826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-milano-solari-milano.it.html

### 11. Hotel Milano Castello
- **id:** `df338601-6595-4933-8587-e95b9c56bca2`
- **source:** onboarding
- **slug:** `hotel-milano-castello-milano`
- **città:** Milano
- **indirizzo:** Via S. Tomaso, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-castello-milano
- **sito:** https://www.hotelmilanocastello.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=5427556651373928021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-castello-milano.it.html

### 12. Hotel Milano Navigli
- **id:** `8ea4b262-8d3d-4cdc-97b0-16e69adfe3ca`
- **source:** onboarding
- **slug:** `hotel-milano-navigli-milano`
- **città:** Milano
- **indirizzo:** Piazza Sant'Eustorgio, 2, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-navigli-milano
- **sito:** https://www.hotelmilanonavigli.it/
- **Google Maps:** https://maps.google.com/?cid=10278324247611272227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-navigli-milano.it.html

### 13. Hotel Milu Milano
- **id:** `60f6e4fc-dd5d-4239-a9b6-41b49586ffb9`
- **source:** onboarding
- **slug:** `hotel-milu-milano-milano`
- **città:** Milano
- **indirizzo:** Piazza Guglielmo Oberdan, 12, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milu-milano-milano
- **sito:** http://www.milumilano.com/
- **Google Maps:** https://maps.google.com/?cid=9836656865493400332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milu-milano-milano.it.html

### 14. HOTEL MIRAGE Sure Hotel Collection by Best Western
- **id:** `9f8419ff-6a74-4d6f-a281-859da61a9c81`
- **source:** onboarding
- **slug:** `hotel-mirage-sure-hotel-collection-by-best-weste-milano`
- **città:** Milano
- **indirizzo:** Viale Certosa, 104/106, 20156 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirage-sure-hotel-collection-by-best-weste-milano
- **sito:** https://hotelmirage-milano.com/
- **Google Maps:** https://maps.google.com/?cid=18125948564686758546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirage-sure-hotel-collection-by-best-weste-milano.it.html

### 15. Hotel Mythos
- **id:** `2faed0ca-f057-4d74-b592-59186b604f7a`
- **source:** onboarding
- **slug:** `hotel-mythos-milano`
- **città:** Milano
- **indirizzo:** Via Carlo Tenca, 21, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mythos-milano
- **sito:** http://www.hotelmythosmilano.com/
- **Google Maps:** https://maps.google.com/?cid=2440766947746218419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mythos-milano.it.html

### 16. Hotel NH Collection Milano Porta Nuova
- **id:** `78306220-ce44-4cc5-a067-9261fb4d4c39`
- **source:** onboarding
- **slug:** `hotel-nh-collection-milano-porta-nuova-milano`
- **città:** Milano
- **indirizzo:** Via Melchiorre Gioia, 6, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-milano-porta-nuova-milano
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-milano-porta-nuova?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=14124855695272696332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-milano-porta-nuova-milano.it.html

### 17. Hotel NH Collection Milano Touring
- **id:** `88ed8fc7-a225-40f7-ba4f-ef7873da043f`
- **source:** onboarding
- **slug:** `hotel-nh-collection-milano-touring-milano`
- **città:** Milano
- **indirizzo:** Via Iginio Ugo Tarchetti, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-milano-touring-milano
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-milano-touring?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=12849624367024887517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-milano-touring-milano.it.html

### 18. Hotel NH Milano Corso Buenos Aires
- **id:** `15a28e7a-0544-4077-8f40-47625b7b7d08`
- **source:** onboarding
- **slug:** `hotel-nh-milano-corso-buenos-aires-milano`
- **città:** Milano
- **indirizzo:** Via Domenico Scarlatti, 4, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-milano-corso-buenos-aires-milano
- **sito:** https://www.nh-hotels.com/en/hotel/nh-milano-corso-buenos-aires
- **Google Maps:** https://maps.google.com/?cid=11338303865851850157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-milano-corso-buenos-aires-milano.it.html

### 19. Hotel NH Milano Machiavelli
- **id:** `bb6abf39-bde1-43d3-b38e-8b259889d452`
- **source:** onboarding
- **slug:** `hotel-nh-milano-machiavelli-milano`
- **città:** Milano
- **indirizzo:** Via Lazzaretto, 5, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-milano-machiavelli-milano
- **sito:** https://www.nh-hotels.com/en/hotel/nh-milano-machiavelli?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=10792313129748387686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-milano-machiavelli-milano.it.html

### 20. Hotel Nuovo Milano
- **id:** `60e4d754-6858-4bd1-9836-3620df77cbfa`
- **source:** onboarding
- **slug:** `hotel-nuovo-milano-milano`
- **città:** Milano
- **indirizzo:** P.za Cesare Beccaria, 6, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-milano-milano
- **sito:** http://www.hotelnuovomilan.com/
- **Google Maps:** https://maps.google.com/?cid=2533748466196655917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-milano-milano.it.html

### 21. Hotel Palladio
- **id:** `3970b71d-5b24-4928-afbd-df1289ded8d1`
- **source:** onboarding
- **slug:** `hotel-palladio-milano`
- **città:** Milano
- **indirizzo:** V. Andrea Palladio, 8, 20135 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palladio-milano
- **sito:** http://www.hotelpalladio.net/
- **Google Maps:** https://maps.google.com/?cid=6086867724765927503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palladio-milano.it.html

### 22. Hotel Petit Palais
- **id:** `cbffa5a3-d96b-4668-8e47-a8da08f6aa7c`
- **source:** onboarding
- **slug:** `hotel-petit-palais-milano`
- **città:** Milano
- **indirizzo:** Via Molino delle Armi, 1, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petit-palais-milano
- **sito:** https://www.petitpalaismilano.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=12449367343106049980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petit-palais-milano.it.html

### 23. Hotel Pierre Milano
- **id:** `16b90d19-d2fa-44dc-8a46-e1c86f47b5ca`
- **source:** onboarding
- **slug:** `hotel-pierre-milano-milano`
- **città:** Milano
- **indirizzo:** Via Edmondo de Amicis, 32, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pierre-milano-milano
- **sito:** http://www.hotelpierremilano.it/
- **Google Maps:** https://maps.google.com/?cid=7057212364881620400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pierre-milano-milano.it.html

### 24. Hotel Principe di Savoia
- **id:** `fe14173f-1e05-4d3c-8d73-5d327ac077c7`
- **source:** onboarding
- **slug:** `hotel-principe-di-savoia-milan`
- **città:** Milano
- **indirizzo:** Piazza della Repubblica, 17, 20124 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-di-savoia-milan
- **sito:** https://www.dorchestercollection.com/milan/hotel-principe-di-savoia
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Principe%20di%20Savoia%2045.479167%209.196944
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-di-savoia-milan.it.html

### 25. Hotel Raffaello
- **id:** `4da03996-b5de-4629-a40a-f70525591444`
- **source:** onboarding
- **slug:** `hotel-raffaello-milano`
- **città:** Milano
- **indirizzo:** Viale Certosa, 108, 20156 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-raffaello-milano
- **sito:** https://www.hotel-raffaello.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness&partner=6616
- **Google Maps:** https://maps.google.com/?cid=18215256119190947837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-raffaello-milano.it.html

### 26. Hotel Salerno
- **id:** `327be7cd-4e8e-48b4-bf11-0741f63a13b2`
- **source:** onboarding
- **slug:** `hotel-salerno-milano`
- **città:** Milano
- **indirizzo:** Via Vitruvio, 18, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salerno-milano
- **sito:** http://www.albergosalerno.it/
- **Google Maps:** https://maps.google.com/?cid=12180377115074991801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salerno-milano.it.html

### 27. Hotel Salus Milano
- **id:** `220bd097-c3b7-4838-9b10-e5d40d23bd4d`
- **source:** onboarding
- **slug:** `hotel-salus-milano-milano`
- **città:** Milano
- **indirizzo:** Via Pellegrino Rossi, 59, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salus-milano-milano
- **sito:** https://hotelsalus.italia-it.info/it/
- **Google Maps:** https://maps.google.com/?cid=11155843271269377642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salus-milano-milano.it.html

### 28. Hotel Spadari al Duomo
- **id:** `e0f92a2c-5f25-466d-9e92-bee61bde0563`
- **source:** onboarding
- **slug:** `hotel-spadari-al-duomo-milano`
- **città:** Milano
- **indirizzo:** Via Spadari, 11, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spadari-al-duomo-milano
- **sito:** https://www.spadarihotel.com/?utm_source=Google_Business&utm_medium=Link_Organico&utm_campaign=Google+Business_Profile&utm_id=GBP
- **Google Maps:** https://maps.google.com/?cid=15552781199398159656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spadari-al-duomo-milano.it.html

### 29. HOTEL TECO
- **id:** `a334049f-4875-4d83-8397-0f4df6f1b64b`
- **source:** onboarding
- **slug:** `hotel-teco-milano`
- **città:** Milano
- **indirizzo:** Via Lazzaro Spallanzani, 27, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-teco-milano
- **sito:** https://hotelteco.com/
- **Google Maps:** https://maps.google.com/?cid=969643515870433767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-teco-milano.it.html

### 30. Hotel The Square Milano Duomo
- **id:** `bb479fdd-069b-454d-bf30-7b3019a6bd01`
- **source:** onboarding
- **slug:** `hotel-the-square-milano-duomo-milano`
- **città:** Milano
- **indirizzo:** Via Alberico Albricci, 2-4, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-the-square-milano-duomo-milano
- **sito:** https://www.thesquaremilano.com/
- **Google Maps:** https://maps.google.com/?cid=1339341070476637150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-the-square-milano-duomo-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
