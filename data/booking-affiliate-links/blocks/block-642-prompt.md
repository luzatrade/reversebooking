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

## Batch 642 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Giberti & Spa
- **id:** `13f5c059-c110-41b5-b959-3c344e5153dd`
- **source:** onboarding
- **slug:** `hotel-giberti-spa-verona`
- **città:** Verona
- **indirizzo:** Via Gian Matteo Giberti, 7, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giberti-spa-verona
- **sito:** http://www.hotelgiberti.it/
- **Google Maps:** https://maps.google.com/?cid=2395607019486106329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giberti-spa-verona.it.html

### 2. Hotel Giulietta
- **id:** `ceddf50f-395e-44b7-b160-96e4660b4e73`
- **source:** onboarding
- **slug:** `hotel-giulietta-verona`
- **città:** Verona
- **indirizzo:** Via Tombetta, 39, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giulietta-verona
- **sito:** https://hotelgiuliettaverona.it/
- **Google Maps:** https://maps.google.com/?cid=12741927457122887132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giulietta-verona.it.html

### 3. Hotel Giulietta e Romeo Verona
- **id:** `53c71ff8-b2be-4bae-9dc4-d3cb7ef7a441`
- **source:** onboarding
- **slug:** `hotel-giulietta-e-romeo-verona-verona`
- **città:** Verona
- **indirizzo:** Vicolo Tre Marchetti, 3, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giulietta-e-romeo-verona-verona
- **sito:** https://www.giuliettaeromeo.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14923656820556946089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giulietta-e-romeo-verona-verona.it.html

### 4. Hotel Indigo Verona - Grand Hotel Des Arts by IHG
- **id:** `479942f2-8b33-484b-8df1-6286740ae2ca`
- **source:** onboarding
- **slug:** `hotel-indigo-verona-grand-hotel-des-arts-by-ihg-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 105, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indigo-verona-grand-hotel-des-arts-by-ihg-verona
- **sito:** https://www.ihg.com/redirect?path=hd&localeCode=en&brandCode=IN&regionCode=IT&hotelCode=VRNDI&cm_mmc=GoogleMaps-_-IN-_-IT-_-VRNDI
- **Google Maps:** https://maps.google.com/?cid=4315989319336459208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indigo-verona-grand-hotel-des-arts-by-ihg-verona.it.html

### 5. Hotel Indigo Verona Grand Hotel Des Arts
- **id:** `cdc568c5-dda5-4686-86c2-adc37fd25ce4`
- **source:** onboarding
- **slug:** `hotel-indigo-verona-grand-hotel-des-arts`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 105, 37122 Verona (VR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indigo-verona-grand-hotel-des-arts
- **sito:** https://www.indigoverona.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Indigo%20Verona%20Grand%20Hotel%20Des%20Arts%2045.43481%2010.988201
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indigo-verona-grand-hotel-des-arts.it.html

### 6. Hotel Italia
- **id:** `802ab4dc-5cf9-4f6e-8521-895c034d9abd`
- **source:** onboarding
- **slug:** `hotel-italia-agli-2`
- **città:** Verona
- **indirizzo:** Via Goffredo Mameli, 58/66, 37126 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-agli-2
- **sito:** https://www.hotelitaliaverona.it/
- **Google Maps:** https://maps.google.com/?cid=17405472522599564774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-agli-2.it.html

### 7. Hotel Leopardi
- **id:** `7ed2eabd-1178-4f37-a616-6d30199eae86`
- **source:** onboarding
- **slug:** `hotel-leopardi-verona`
- **città:** Verona
- **indirizzo:** Via Giacomo Leopardi, 16, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leopardi-verona
- **sito:** http://www.leopardi.vr.it/
- **Google Maps:** https://maps.google.com/?cid=11859126725594782579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leopardi-verona.it.html

### 8. Hotel Marco Polo
- **id:** `a96849a3-6c5d-417a-b543-ab230a484ac3`
- **source:** onboarding
- **slug:** `hotel-marco-polo-verona`
- **città:** Verona
- **indirizzo:** Via di Sant'Antonio, 21, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marco-polo-verona
- **sito:** https://hotelmarcopoloverona.it/
- **Google Maps:** https://maps.google.com/?cid=1896941973107289883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marco-polo-verona.it.html

### 9. Hotel Martini
- **id:** `4bbb8530-a035-452d-a9ea-50caedad6882`
- **source:** onboarding
- **slug:** `hotel-martini-verona`
- **città:** Verona
- **indirizzo:** Via G. Camuzzoni, 2, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-martini-verona
- **sito:** https://www.hotelsverona.it/
- **Google Maps:** https://maps.google.com/?cid=15583810863633839096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-martini-verona.it.html

### 10. Hotel Mastino
- **id:** `5ba97c38-8ec2-4910-8225-1e31e2652064`
- **source:** onboarding
- **slug:** `hotel-mastino-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 16, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mastino-verona
- **sito:** https://hotelmastino.it/
- **Google Maps:** https://maps.google.com/?cid=7120540644553170235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mastino-verona.it.html

### 11. Hotel Monaco
- **id:** `47049000-5b27-4dad-afd1-a2bd334998cd`
- **source:** onboarding
- **slug:** `hotel-monaco-verona`
- **città:** Verona
- **indirizzo:** Via Evangelista Torricelli, 4, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monaco-verona
- **sito:** http://www.hotelmonacovr.com/
- **Google Maps:** https://maps.google.com/?cid=15787209021975621656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monaco-verona.it.html

### 12. Hotel NH Collection Palazzo Verona
- **id:** `385e8c09-a2c1-4bb9-a1d7-e1ab8c9ca6c0`
- **source:** onboarding
- **slug:** `hotel-nh-collection-palazzo-verona-verona`
- **città:** Verona
- **indirizzo:** Via Adua, 6, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-palazzo-verona-verona
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-palazzo-verona?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=8050585695867899271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-palazzo-verona-verona.it.html

### 13. Hotel Palace Verona
- **id:** `d655a619-fc4d-4c8a-901d-d9dd940c667a`
- **source:** onboarding
- **slug:** `hotel-palace-verona-verona`
- **città:** Verona
- **indirizzo:** Via Luigi Galvani, 19, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-verona-verona
- **sito:** https://www.hotelpalaceverona.com/
- **Google Maps:** https://maps.google.com/?cid=15222625677097377744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-verona-verona.it.html

### 14. HOTEL PEX VERONA
- **id:** `bf14225e-70e0-4cb6-ab2d-8d10623aaed6`
- **source:** onboarding
- **slug:** `hotel-pex-verona-verona`
- **città:** Verona
- **indirizzo:** Via Evangelista Torricelli, 4, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pex-verona-verona
- **sito:** https://www.schiavonhotels.com/
- **Google Maps:** https://maps.google.com/?cid=9325116466606517295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pex-verona-verona.it.html

### 15. Hotel Piccolo
- **id:** `7a25c9ea-f7d3-4e9d-903d-7c354069eb42`
- **source:** onboarding
- **slug:** `hotel-piccolo-verona`
- **città:** Verona
- **indirizzo:** Via Giulio Camuzzoni, 3 Reception:, Hotel Martini, Via G. Camuzzoni, 2, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-verona
- **sito:** https://www.hotelsverona.it/
- **Google Maps:** https://maps.google.com/?cid=6383993742241886971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-verona.it.html

### 16. Hotel Porta Palio
- **id:** `c6a451c1-90e9-438d-93fd-30b294389932`
- **source:** onboarding
- **slug:** `hotel-porta-palio-verona`
- **città:** Verona
- **indirizzo:** Viale Colonnello Galliano, 21, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-porta-palio-verona
- **sito:** https://www.hotelsverona.it/
- **Google Maps:** https://maps.google.com/?cid=18165155534281379361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-porta-palio-verona.it.html

### 17. Hotel San Luca
- **id:** `330d783a-4d45-4930-9aad-fd24ca5cfe32`
- **source:** onboarding
- **slug:** `hotel-san-luca-verona`
- **città:** Verona
- **indirizzo:** Vicolo Volto S. Luca, 8, 37122 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-luca-verona
- **sito:** http://www.sanlucahotel.com/
- **Google Maps:** https://maps.google.com/?cid=4001446570093228033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-luca-verona.it.html

### 18. Hotel San Marco Fitness Pool & SPA
- **id:** `f9e9a1bf-5c7a-42c7-929e-4f11efe93b24`
- **source:** onboarding
- **slug:** `hotel-san-marco-fitness-pool-spa-verona`
- **città:** Verona
- **indirizzo:** Via Baldassarre Longhena, 42, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-fitness-pool-spa-verona
- **sito:** http://www.sanmarco.vr.it/
- **Google Maps:** https://maps.google.com/?cid=9264380560184258758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-fitness-pool-spa-verona.it.html

### 19. Hotel San Pietro
- **id:** `7dfd6fe2-6f87-4276-a831-9ca12fe30861`
- **source:** onboarding
- **slug:** `hotel-san-pietro-verona`
- **città:** Verona
- **indirizzo:** Via Santa Teresa, 1, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-pietro-verona
- **sito:** http://www.hotelsanpietroverona.it/
- **Google Maps:** https://maps.google.com/?cid=4713286471654848820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-pietro-verona.it.html

### 20. Hotel Siena Verona
- **id:** `0d3f8210-1c47-4aad-9c7a-d486cc9f46e7`
- **source:** onboarding
- **slug:** `hotel-siena-verona-verona`
- **città:** Verona
- **indirizzo:** Via Guglielmo Marconi, 41, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-siena-verona-verona
- **sito:** https://www.hotelsiena-verona.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6441334100433258013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-siena-verona-verona.it.html

### 21. Hotel Torcolo (Residenze del Cuore)
- **id:** `c6f020ef-d2f5-49d8-90db-98036d52ff1f`
- **source:** onboarding
- **slug:** `hotel-torcolo-residenze-del-cuore-verona`
- **città:** Verona
- **indirizzo:** Vicolo Listone, 3, 37121 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torcolo-residenze-del-cuore-verona
- **sito:** https://www.hoteltorcolo.it/
- **Google Maps:** https://maps.google.com/?cid=7745127621415349655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torcolo-residenze-del-cuore-verona.it.html

### 22. Hotel Touring Verona
- **id:** `f68d8912-9053-4136-ae62-62289d0f96b2`
- **source:** onboarding
- **slug:** `hotel-touring-verona-verona`
- **città:** Verona
- **indirizzo:** Via Quintino Sella, 5, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-touring-verona-verona
- **sito:** http://www.hoteltouringverona.com/
- **Google Maps:** https://maps.google.com/?cid=197551174190933468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-touring-verona-verona.it.html

### 23. Hotel Verona
- **id:** `9413a77d-79b3-40a6-9f93-935dab0ebdf8`
- **source:** onboarding
- **slug:** `hotel-verona-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 47, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verona-verona
- **sito:** http://www.hotelverona.it/
- **Google Maps:** https://maps.google.com/?cid=5368336867851432728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verona-verona.it.html

### 24. Il Vicolo ApartHotel Verona
- **id:** `75ac925f-a783-4dd7-95dd-a5ca4af0ac74`
- **source:** onboarding
- **slug:** `il-vicolo-aparthotel-verona-verona`
- **città:** Verona
- **indirizzo:** Vicolo Santa Maria in Organo, 9, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicolo-aparthotel-verona-verona
- **sito:** https://www.residenceilvicolo.com/
- **Google Maps:** https://maps.google.com/?cid=16926542748121624126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicolo-aparthotel-verona-verona.it.html

### 25. La Casa di Greta
- **id:** `d74db3cb-8233-443c-a9fb-5646dc293624`
- **source:** onboarding
- **slug:** `la-casa-di-greta-verona`
- **città:** Verona
- **indirizzo:** Via Francesco Berni, 9, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-greta-verona
- **sito:** https://www.lacasadigreta.com/
- **Google Maps:** https://maps.google.com/?cid=10376700116214292844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-greta-verona.it.html

### 26. La Corte di Giulietta Exclusive Suites
- **id:** `cb0f7a77-2384-40c5-9659-c2b16f6d65a5`
- **source:** onboarding
- **slug:** `la-corte-di-giulietta-exclusive-suites-verona`
- **città:** Verona
- **indirizzo:** Inside Juliet's Courtyard, Via Cappello, 23, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-giulietta-exclusive-suites-verona
- **sito:** http://www.cortedigiulietta.it/
- **Google Maps:** https://maps.google.com/?cid=3371811892331919214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-giulietta-exclusive-suites-verona.it.html

### 27. La Magnolia - House
- **id:** `0aee5488-ec33-4b7b-9bad-e7053f10293d`
- **source:** onboarding
- **slug:** `la-magnolia-house-verona`
- **città:** Verona
- **indirizzo:** Via Jacopo Foroni, 8, 37122 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-magnolia-house-verona
- **sito:** http://www.magnoliaverona.it/
- **Google Maps:** https://maps.google.com/?cid=3493599530120546039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-magnolia-house-verona.it.html

### 28. La Maison De Charme ROOMS
- **id:** `61428cd7-308d-46fe-85b3-de578e08350c`
- **source:** onboarding
- **slug:** `la-maison-de-charme-rooms-verona`
- **città:** Verona
- **indirizzo:** Via S. Vitale, 12, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-de-charme-rooms-verona
- **sito:** https://lamaisondecharmeverona.com/
- **Google Maps:** https://maps.google.com/?cid=2524111628774556834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-de-charme-rooms-verona.it.html

### 29. La Merope Guest House de Charme
- **id:** `fbbe3178-e4c2-4978-a527-179bea3c2117`
- **source:** onboarding
- **slug:** `la-merope-guest-house-de-charme-verona`
- **città:** Verona
- **indirizzo:** Stradone Scipione Maffei, 14, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-merope-guest-house-de-charme-verona
- **sito:** https://lamerope.com/it
- **Google Maps:** https://maps.google.com/?cid=3029439235944684128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-merope-guest-house-de-charme-verona.it.html

### 30. Lady Verona Residence
- **id:** `e86d6e2e-5dc2-43bb-af2c-03bc236aa7a1`
- **source:** onboarding
- **slug:** `lady-verona-residence-verona`
- **città:** Verona
- **indirizzo:** Via Armando Diaz, 24, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lady-verona-residence-verona
- **sito:** https://www.ladyverona.com/
- **Google Maps:** https://maps.google.com/?cid=6711833160300638846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lady-verona-residence-verona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
