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

## Batch 216 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Butterfly
- **id:** `2d6a2a4d-80cd-4afb-a07f-3e506e7349ed`
- **source:** onboarding
- **slug:** `b-b-butterfly-bresimo`
- **città:** Bresimo
- **indirizzo:** Località Baselga, 17, 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-butterfly-bresimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15489948043049207610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-butterfly-bresimo.it.html

### 2. Casa Colin
- **id:** `737bf67b-24be-4e04-99ba-b9980629d06f`
- **source:** onboarding
- **slug:** `casa-colin-bresimo`
- **città:** Bresimo
- **indirizzo:** Via Bevia, 45, 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-colin-bresimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10239293936150735905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-colin-bresimo.it.html

### 3. Casa della Rosina
- **id:** `23db42d8-603d-41f4-b466-5609eb302ce6`
- **source:** onboarding
- **slug:** `casa-della-rosina-bresimo`
- **città:** Bresimo
- **indirizzo:** 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-rosina-bresimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6772046342647666708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-rosina-bresimo.it.html

### 4. Dimora la Meridiana
- **id:** `6545a6e7-c19a-4364-bc0a-40be4ced1991`
- **source:** onboarding
- **slug:** `dimora-la-meridiana-bresimo`
- **città:** Bresimo
- **indirizzo:** Via Stenico, 5, 38095 Coltura TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-la-meridiana-bresimo
- **sito:** http://visittrentino.info/it
- **Google Maps:** https://maps.google.com/?cid=15510731418637611119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-la-meridiana-bresimo.it.html

### 5. Hotel Terme
- **id:** `c25ac20f-bbbb-4b19-b747-13895d13f626`
- **source:** onboarding
- **slug:** `hotel-terme-bresimo`
- **città:** Bresimo
- **indirizzo:** Localita' Le Acque, 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-bresimo
- **sito:** http://www.villagehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2991100652900371055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-bresimo.it.html

### 6. Trattoria “Il Contadino” di Lorenza Pozzatti
- **id:** `67c7c868-7f10-4ec0-a6ef-93b961662d5c`
- **source:** onboarding
- **slug:** `trattoria-il-contadino-di-lorenza-pozzatti-bresimo`
- **città:** Bresimo
- **indirizzo:** Via Bevia, 7, 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-il-contadino-di-lorenza-pozzatti-bresimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6950829415871714058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-il-contadino-di-lorenza-pozzatti-bresimo.it.html

### 7. Forestis Dolomites
- **id:** `28098b83-f0b6-4c2a-923e-880752ec688c`
- **source:** onboarding
- **slug:** `forestis-dolomites-bressanone`
- **città:** Bressanone
- **indirizzo:** Palmschoß 22, 39042 Bressanone (BZ), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/forestis-dolomites-bressanone
- **sito:** https://www.forestis.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Forestis%20Dolomites%2046.670512%2011.716801
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/forestis-dolomites-bressanone.it.html

### 8. Albergo Garni' Cremona
- **id:** `9fac4678-f135-4221-8b9e-27a92a9dcfc3`
- **source:** onboarding
- **slug:** `albergo-garni-cremona-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Viale Mozart, 2/C, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garni-cremona-bressanone-brixen
- **sito:** http://www.garnicremona.it/
- **Google Maps:** https://maps.google.com/?cid=336152891891979392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garni-cremona-bressanone-brixen.it.html

### 9. Albergo Millanderhof
- **id:** `734d2e9e-773b-4727-83f6-15e82e9940ca`
- **source:** onboarding
- **slug:** `albergo-millanderhof-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Plose, 58, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-millanderhof-bressanone-brixen
- **sito:** http://www.millanderhof.com/
- **Google Maps:** https://maps.google.com/?cid=6042000929662497600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-millanderhof-bressanone-brixen.it.html

### 10. Boutique Hotel Badhaus
- **id:** `eeb99865-dbc2-40c5-85a8-82a76ee6b2eb`
- **source:** onboarding
- **slug:** `boutique-hotel-badhaus-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Ponte Aquila, 5, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-badhaus-bressanone-brixen
- **sito:** https://www.badhaus.it/
- **Google Maps:** https://maps.google.com/?cid=16380399559540981924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-badhaus-bressanone-brixen.it.html

### 11. Cavallino d'Oro
- **id:** `0e533435-e93e-4d67-a322-713329279200`
- **source:** onboarding
- **slug:** `cavallino-d-oro-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Brennero, 3, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cavallino-d-oro-bressanone-brixen
- **sito:** https://www.goldenesroessl.com/?utm_source=google&utm_medium=organic&utm_campaign=my_business
- **Google Maps:** https://maps.google.com/?cid=3367267603153104211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cavallino-d-oro-bressanone-brixen.it.html

### 12. Dominik Alpine City Wellness Hotel Brixen - Adults only
- **id:** `eb2ce2c7-842e-4187-91b2-ba6b1603f705`
- **source:** onboarding
- **slug:** `dominik-alpine-city-wellness-hotel-brixen-adults-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Terzo di Sotto, 13, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dominik-alpine-city-wellness-hotel-brixen-adults-bressanone-brixen
- **sito:** https://www.hoteldominik.com/
- **Google Maps:** https://maps.google.com/?cid=5358810990714566683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dominik-alpine-city-wellness-hotel-brixen-adults-bressanone-brixen.it.html

### 13. Forestis Dolomites
- **id:** `a827dcb8-47c5-4f08-bef0-0e990c4a5d43`
- **source:** onboarding
- **slug:** `forestis-dolomites-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Palmschoß 22, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/forestis-dolomites-bressanone-brixen
- **sito:** http://www.forestis.it/
- **Google Maps:** https://maps.google.com/?cid=3438911267233494057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/forestis-dolomites-bressanone-brixen.it.html

### 14. Grüner Baum
- **id:** `3ea02d47-cf27-4b78-b7c2-0b0dba1088f1`
- **source:** onboarding
- **slug:** `gruner-baum-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Stufles, 11, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gruner-baum-bressanone-brixen
- **sito:** http://www.gruenerbaum.it/
- **Google Maps:** https://maps.google.com/?cid=2500013636444503652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gruner-baum-bressanone-brixen.it.html

### 15. Hotel Fernblick
- **id:** `c78d89f4-c6f4-4d57-a096-1997cfe4b549`
- **source:** onboarding
- **slug:** `hotel-fernblick-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Obergasse 22 Fraz, Via San Leonardo, 39042 S. Andrea BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fernblick-bressanone-brixen
- **sito:** http://www.fernblick.com/
- **Google Maps:** https://maps.google.com/?cid=11022655073034337473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fernblick-bressanone-brixen.it.html

### 16. Hotel Garni Heiseler
- **id:** `0516ff5b-415a-452f-9c90-df6be1ea6a03`
- **source:** onboarding
- **slug:** `hotel-garni-heiseler-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via degli Alpini, 8, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-heiseler-bressanone-brixen
- **sito:** http://www.heiseler.it/
- **Google Maps:** https://maps.google.com/?cid=9912840755096589029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-heiseler-bressanone-brixen.it.html

### 17. Hotel Gasserhof
- **id:** `c412f33f-e03d-4545-a9fb-73aea6629590`
- **source:** onboarding
- **slug:** `hotel-gasserhof-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Dorfstraße, 31, 39042 St. Andrä, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gasserhof-bressanone-brixen
- **sito:** https://www.gasserhof.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=18066567761863826178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gasserhof-bressanone-brixen.it.html

### 18. Hotel Jarolim
- **id:** `b4569e7d-c531-4445-b256-b4cb2d749e44`
- **source:** onboarding
- **slug:** `hotel-jarolim-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Bahnhofplatz, 1, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-jarolim-bressanone-brixen
- **sito:** http://www.hotel-jarolim.it/
- **Google Maps:** https://maps.google.com/?cid=13348476043279297100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-jarolim-bressanone-brixen.it.html

### 19. Hotel Krone
- **id:** `d582c31b-054f-43aa-b379-a0f9c75ae7e3`
- **source:** onboarding
- **slug:** `hotel-krone-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Fienili, 4, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-krone-bressanone-brixen
- **sito:** https://www.krone.bz/?utm_source=googlemybusiness&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=2421418332347266037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-krone-bressanone-brixen.it.html

### 20. Hotel Löwenhof
- **id:** `3f2d3c23-ca6b-417f-9f0b-6e1a1667fd0b`
- **source:** onboarding
- **slug:** `hotel-lowenhof-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Brennero, 60, 39040 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lowenhof-bressanone-brixen
- **sito:** https://www.loewenhof.it/
- **Google Maps:** https://maps.google.com/?cid=14948656336727762425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lowenhof-bressanone-brixen.it.html

### 21. Hotel Torgglerhof bei Brixen
- **id:** `bf7aafcb-cd7e-489a-ac01-67bf0fde73df`
- **source:** onboarding
- **slug:** `hotel-torgglerhof-bei-brixen-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Cornale di Sopra 25, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torgglerhof-bei-brixen-bressanone-brixen
- **sito:** https://www.torgglerhof.com/
- **Google Maps:** https://maps.google.com/?cid=14483858609439723872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torgglerhof-bei-brixen-bressanone-brixen.it.html

### 22. Hotel Traube
- **id:** `5eba17ff-0b55-4553-a836-454cfcf8febb`
- **source:** onboarding
- **slug:** `hotel-traube-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Roncato, 24, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-traube-bressanone-brixen
- **sito:** https://www.hotelbrixen.it/it/hotel-bressanone/1-0.html
- **Google Maps:** https://maps.google.com/?cid=7570723729834915682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-traube-bressanone-brixen.it.html

### 23. Lasserhaus
- **id:** `0727e965-8329-42a6-a626-c197376e0b5a`
- **source:** onboarding
- **slug:** `lasserhaus-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Stufles, 10, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lasserhaus-bressanone-brixen
- **sito:** https://www.lasserhaus.it/
- **Google Maps:** https://maps.google.com/?cid=13643791596846035803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lasserhaus-bressanone-brixen.it.html

### 24. My Arbor - Dolomites
- **id:** `96827cff-28de-4430-8cd2-41e9605c473e`
- **source:** onboarding
- **slug:** `my-arbor-dolomites-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Leonharder Str., 26, 39042 Brixen, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-arbor-dolomites-bressanone-brixen
- **sito:** https://www.my-arbor.com/
- **Google Maps:** https://maps.google.com/?cid=12925674336880757108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-arbor-dolomites-bressanone-brixen.it.html

### 25. Ostello della Gioventù Kassianeum
- **id:** `328f6c1e-8977-4678-97b8-b9f41ab69713`
- **source:** onboarding
- **slug:** `ostello-della-gioventu-kassianeum-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Brunogasse, 2, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-della-gioventu-kassianeum-bressanone-brixen
- **sito:** http://www.jugendherberge.bz/
- **Google Maps:** https://maps.google.com/?cid=16399369330206245058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-della-gioventu-kassianeum-bressanone-brixen.it.html

### 26. Residence Nives
- **id:** `fe0fa11f-bf84-40cb-905e-cd6b45360e53`
- **source:** onboarding
- **slug:** `residence-nives-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Cesare Battisti, 48, 39042 Bressanone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-nives-bressanone-brixen
- **sito:** http://www.residence-nives.com/
- **Google Maps:** https://maps.google.com/?cid=6419832867572088443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-nives-bressanone-brixen.it.html

### 27. Santre - dolomythic home
- **id:** `e0a1b819-fff3-4e88-a962-df8a73762ac8`
- **source:** onboarding
- **slug:** `santre-dolomythic-home-bressanone-brixen`
- **città:** Bressanone/Brixen
- **indirizzo:** Via Centrale, 19, 39042 Brixen, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santre-dolomythic-home-bressanone-brixen
- **sito:** https://www.santre.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=4401157421345515314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santre-dolomythic-home-bressanone-brixen.it.html

### 28. B&B Dal Viceré (Villa Mezzalira)
- **id:** `340b0601-bc56-49a3-b295-5466c07d4e13`
- **source:** onboarding
- **slug:** `b-b-dal-vicere-villa-mezzalira-bressanvido`
- **città:** Bressanvido
- **indirizzo:** Via S. Benedetto, 78 A, 36050 Bressanvido VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-vicere-villa-mezzalira-bressanvido
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13322770935687266347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-vicere-villa-mezzalira-bressanvido.it.html

### 29. Il Camino Rosso - The Red Chimney
- **id:** `52b29975-cf08-4224-b9e3-cf17de6b0c8d`
- **source:** onboarding
- **slug:** `il-camino-rosso-the-red-chimney-bressanvido`
- **città:** Bressanvido
- **indirizzo:** Via Guarniere, 26/28, 36066 Ancignano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-camino-rosso-the-red-chimney-bressanvido
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1321176385151379827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-camino-rosso-the-red-chimney-bressanvido.it.html

### 30. B&B Bresso e Milano: affittacamere
- **id:** `b6ee93f2-3190-4d11-a182-584d350f39c9`
- **source:** onboarding
- **slug:** `b-b-bresso-e-milano-affittacamere-bresso`
- **città:** Bresso
- **indirizzo:** Via Eugenio Villoresi, 33, 20091 Bresso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bresso-e-milano-affittacamere-bresso
- **sito:** https://amalfit.cyou/bresso-milano-affittacamere-oahqh1
- **Google Maps:** https://maps.google.com/?cid=14040191808660492633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bresso-e-milano-affittacamere-bresso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
