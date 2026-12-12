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

## Batch 234 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Madamin
- **id:** `e0546c20-387b-420e-a5ce-700e84d59a2a`
- **source:** onboarding
- **slug:** `residence-madamin-bussoleno`
- **città:** Bussoleno
- **indirizzo:** Via Mentoulles, 9, 10060 Granges TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-madamin-bussoleno
- **sito:** https://www.valchisone.com/
- **Google Maps:** https://maps.google.com/?cid=832818318110994953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-madamin-bussoleno.it.html

### 2. 3per3
- **id:** `986b7d20-4bfc-4710-aa18-e09d71376430`
- **source:** onboarding
- **slug:** `3per3-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Viale Boccaccio, 152, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/3per3-busto-arsizio
- **sito:** https://www.booking.com/hotel/it/3per3.it.html
- **Google Maps:** https://maps.google.com/?cid=2295772386323117634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/3per3-busto-arsizio.it.html

### 3. ANGOLO DI ISA
- **id:** `207dae5f-b77d-405d-b378-804ea7a6f7e8`
- **source:** onboarding
- **slug:** `angolo-di-isa-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Alvise Cadamosto, 8, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angolo-di-isa-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5001503145268177738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angolo-di-isa-busto-arsizio.it.html

### 4. Antica Corte Room&Breakfast
- **id:** `f87b80be-a9b8-45ca-b0b6-a5adf67e4df4`
- **source:** onboarding
- **slug:** `antica-corte-room-breakfast-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Vicolo Custodi, 3, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-corte-room-breakfast-busto-arsizio
- **sito:** http://www.anticacortebusto.it/
- **Google Maps:** https://maps.google.com/?cid=2224502349531156641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-corte-room-breakfast-busto-arsizio.it.html

### 5. Antico Giardino - Residence
- **id:** `d3cc4c85-56e5-4dd1-9f47-685b19bedc40`
- **source:** onboarding
- **slug:** `antico-giardino-residence-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Lodovico Antonio Muratori, 30, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-giardino-residence-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3430282762749987875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-giardino-residence-busto-arsizio.it.html

### 6. B&B GIET
- **id:** `92c6bb9e-8ea5-4042-9eb8-65ada8d4ecb6`
- **source:** onboarding
- **slug:** `b-b-giet-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Taormina, 26, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giet-busto-arsizio
- **sito:** http://www.bebgiet.it/
- **Google Maps:** https://maps.google.com/?cid=13025532766024882975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giet-busto-arsizio.it.html

### 7. B&B Il Giardino Nascosto
- **id:** `7cf7b75b-da89-4c1b-b1ce-5d08195ca68b`
- **source:** onboarding
- **slug:** `b-b-il-giardino-nascosto-buscate`
- **città:** Busto Arsizio
- **indirizzo:** Via Goito, 19, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-nascosto-buscate
- **sito:** http://www.ilgiardinonascosto.eu/
- **Google Maps:** https://maps.google.com/?cid=15504183106981587639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-nascosto-buscate.it.html

### 8. B&B La Milanesa
- **id:** `a92e0779-1550-4674-a026-b832eda3569a`
- **source:** onboarding
- **slug:** `b-b-la-milanesa-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via delle Viole, 17, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-milanesa-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1249473018007023502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-milanesa-busto-arsizio.it.html

### 9. B&B SouthItaly
- **id:** `658cd4cb-4cd3-418f-b3eb-e2f1bf60b6b7`
- **source:** onboarding
- **slug:** `b-b-southitaly-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** n, Via Fratelli di Dio, 29, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-southitaly-busto-arsizio
- **sito:** http://www.southitalybeb.it/
- **Google Maps:** https://maps.google.com/?cid=14633688545273653381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-southitaly-busto-arsizio.it.html

### 10. Bed&Breakfast Milano Malpensa
- **id:** `5a284404-b515-457a-ac60-744b059ae06e`
- **source:** onboarding
- **slug:** `bed-breakfast-milano-malpensa-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Valsugana, 4, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-milano-malpensa-busto-arsizio
- **sito:** https://www.bnbmilanomalpensa.com/
- **Google Maps:** https://maps.google.com/?cid=15808361273960939692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-milano-malpensa-busto-arsizio.it.html

### 11. De Piante Guest House
- **id:** `ee705e79-638c-4714-97bf-67876aa3be30`
- **source:** onboarding
- **slug:** `de-piante-guest-house-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via S. Francesco, 1, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-piante-guest-house-busto-arsizio
- **sito:** https://www.depianteguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=8587857432868457374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-piante-guest-house-busto-arsizio.it.html

### 12. Hotel Espana
- **id:** `556accf8-50f5-4155-a1d2-624bb6959015`
- **source:** onboarding
- **slug:** `hotel-espana-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Viale Boccaccio, 174, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-espana-busto-arsizio
- **sito:** http://www.hotelespana.it/
- **Google Maps:** https://maps.google.com/?cid=16966951596207803463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-espana-busto-arsizio.it.html

### 13. Hotel Pineta
- **id:** `2524d7fb-edb6-4253-baf0-fbb6d88ea1b7`
- **source:** onboarding
- **slug:** `hotel-pineta-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Corso Sempione, 150, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pineta-busto-arsizio
- **sito:** http://www.hotelpineta.com/
- **Google Maps:** https://maps.google.com/?cid=3603396771029875724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pineta-busto-arsizio.it.html

### 14. Lo sciuro
- **id:** `f127087c-61e0-4ed9-9205-3d2a5e65fca8`
- **source:** onboarding
- **slug:** `lo-sciuro-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Magenta, 61, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-sciuro-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12731792516952220766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-sciuro-busto-arsizio.it.html

### 15. Location Lory S.N.C Bed And Breakfast Busto Arsizio
- **id:** `32efcefc-00ee-4f06-ae05-91259820a3f2`
- **source:** hotel
- **slug:** `location-lory-s-n-c-bed-and-breakfast-busto-arsi-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Mogadiscio, 3/bis, Via Mogadiscio, 3, 21052 Busto Arsizio VA, Italy
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/location-lory-s-n-c-bed-and-breakfast-busto-arsi-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6654266545164614965&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/location-lory-s-n-c-bed-and-breakfast-busto-arsi-busto-arsizio.it.html

### 16. Loft Matteotti
- **id:** `61e954e9-1fb4-48ba-a412-260cc773942c`
- **source:** onboarding
- **slug:** `loft-matteotti-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Matteotti, 8, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-matteotti-busto-arsizio
- **sito:** http://www.borntobehost.com/
- **Google Maps:** https://maps.google.com/?cid=8082631464234678985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-matteotti-busto-arsizio.it.html

### 17. Mxp Bed and Breakfast
- **id:** `3330cf29-9613-48ca-a4d3-dc887fcdaf54`
- **source:** onboarding
- **slug:** `mxp-bed-and-breakfast-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Gioacchino Rossini, 1, 21013 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mxp-bed-and-breakfast-busto-arsizio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10977525006524022574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mxp-bed-and-breakfast-busto-arsizio.it.html

### 18. Serendipity Guest Rooms_Foresteria Lombarda
- **id:** `f784e178-71fc-48e6-ace8-a84c7043216c`
- **source:** onboarding
- **slug:** `serendipity-guest-rooms-foresteria-lombarda-busto-arsizio`
- **città:** Busto Arsizio
- **indirizzo:** Via Statuto, 11, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serendipity-guest-rooms-foresteria-lombarda-busto-arsizio
- **sito:** https://serendipityguestrooms.it/
- **Google Maps:** https://maps.google.com/?cid=15090652622053918622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serendipity-guest-rooms-foresteria-lombarda-busto-arsizio.it.html

### 19. Tower hotel Busto Arsizio - Malpensa
- **id:** `be1afa4b-2674-4a13-9ba5-9908ca73506a`
- **source:** onboarding
- **slug:** `tower-hotel-busto-arsizio-malpensa-arconate`
- **città:** Busto Arsizio
- **indirizzo:** Via Magenta, 14, 21052 Busto Arsizio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tower-hotel-busto-arsizio-malpensa-arconate
- **sito:** http://www.towerhotelbustoarsizio.it/
- **Google Maps:** https://maps.google.com/?cid=5571008945991037953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tower-hotel-busto-arsizio-malpensa-arconate.it.html

### 20. A Casa Di Alice
- **id:** `e9fab8fa-246e-4a40-ad99-ee7fbc617d49`
- **source:** onboarding
- **slug:** `a-casa-di-alice-busto-garolfo`
- **città:** Busto Garolfo
- **indirizzo:** Via Espinasse, 12, 20038 Busto Garolfo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-alice-busto-garolfo
- **sito:** https://www.facebook.com/BB-a-Casa-Di-Alice-402222123278766
- **Google Maps:** https://maps.google.com/?cid=2408452658944467981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-alice-busto-garolfo.it.html

### 21. bed and breakfast Orchidea
- **id:** `1fc126ae-3eba-4c61-8813-d807598e4c8c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-orchidea-busto-garolfo`
- **città:** Busto Garolfo
- **indirizzo:** Via San Pietro, 43, 20038 Busto Garolfo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-orchidea-busto-garolfo
- **sito:** http://www.bborchidea.com/
- **Google Maps:** https://maps.google.com/?cid=4911746977869290634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-orchidea-busto-garolfo.it.html

### 22. B&B Falconara
- **id:** `49d7733f-6d9f-4db9-8ec5-8bb8edd41882`
- **source:** onboarding
- **slug:** `b-b-falconara-butera`
- **città:** Butera
- **indirizzo:** SS 115 km 242.600, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-falconara-butera
- **sito:** https://www.hotelscheck-in.com/falconara-caltanissettacl/it/
- **Google Maps:** https://maps.google.com/?cid=1615092115030484792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-falconara-butera.it.html

### 23. B&B Villa Sara Falconara
- **id:** `526703e3-b596-4a48-b0dc-5d31ab525e22`
- **source:** onboarding
- **slug:** `b-b-villa-sara-falconara-butera`
- **città:** Butera
- **indirizzo:** SS115, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-sara-falconara-butera
- **sito:** https://book.octorate.com/octobook/site/reservation/result.xhtml?siteKey=df9a219c69712681ace8923945e16af9
- **Google Maps:** https://maps.google.com/?cid=742134214479075854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-sara-falconara-butera.it.html

### 24. Desusino Residence & Hotel
- **id:** `0a64e7c0-4f32-4a84-8c5e-097459badb28`
- **source:** onboarding
- **slug:** `desusino-residence-hotel-butera`
- **città:** Butera
- **indirizzo:** Strada Statale 115, Km 245, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/desusino-residence-hotel-butera
- **sito:** https://www.hotelscheck-in.com/desusinoresidencehotelitaly/it/
- **Google Maps:** https://maps.google.com/?cid=6082135653022650777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/desusino-residence-hotel-butera.it.html

### 25. Falconara Greenblu Resort
- **id:** `67c33827-dae8-4ad2-8ec2-44efc881784b`
- **source:** onboarding
- **slug:** `falconara-greenblu-resort-butera`
- **città:** Butera
- **indirizzo:** SS115, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/falconara-greenblu-resort-butera
- **sito:** https://www.falconaragreenblu.com/
- **Google Maps:** https://maps.google.com/?cid=18031602660441062963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/falconara-greenblu-resort-butera.it.html

### 26. Hotel Lido degli Angeli
- **id:** `c2565306-fcba-490e-bf98-ac3cf5613ae7`
- **source:** onboarding
- **slug:** `hotel-lido-degli-angeli-butera`
- **città:** Butera
- **indirizzo:** SS 115 km 242.600 Contrada Faino, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-degli-angeli-butera
- **sito:** https://lido-degli-angeli.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=14594785489608844159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-degli-angeli-butera.it.html

### 27. IL Portico dei Normanni
- **id:** `a4ca6813-c057-4470-9930-bffe3d049f43`
- **source:** onboarding
- **slug:** `il-portico-dei-normanni-butera`
- **città:** Butera
- **indirizzo:** Piazza Dante Alighieri, 15, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portico-dei-normanni-butera
- **sito:** https://www.ilporticodeinormanni.it/
- **Google Maps:** https://maps.google.com/?cid=17482457545553986004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portico-dei-normanni-butera.it.html

### 28. Riviera Village
- **id:** `3f9554fb-4844-4cec-a4f9-4d096794a39d`
- **source:** onboarding
- **slug:** `riviera-village-butera`
- **città:** Butera
- **indirizzo:** Contrada Desusino, 93011 Butera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-village-butera
- **sito:** https://www.rivieravillage.eu/
- **Google Maps:** https://maps.google.com/?cid=10607313789391733476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-village-butera.it.html

### 29. Sabbie d'oro
- **id:** `710d7105-4fd6-4523-954d-71aebb66e270`
- **source:** onboarding
- **slug:** `sabbie-d-oro-butera`
- **città:** Butera
- **indirizzo:** Via delle Magnolie, 14, 93012 Lido Manfria CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sabbie-d-oro-butera
- **sito:** https://review-hotel-stay.com/sabbie-d-39-oro-italy
- **Google Maps:** https://maps.google.com/?cid=1932238512967741198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sabbie-d-oro-butera.it.html

### 30. Sikania Eco Resort
- **id:** `85faee01-6a66-4a4d-900f-3b54c8a55be0`
- **source:** onboarding
- **slug:** `sikania-eco-resort-butera`
- **città:** Butera
- **indirizzo:** Via delle Ginestre, 93011 Marina di Butera, CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sikania-eco-resort-butera
- **sito:** https://www.zetaclubsikania.it/
- **Google Maps:** https://maps.google.com/?cid=12265609590627349109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sikania-eco-resort-butera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
