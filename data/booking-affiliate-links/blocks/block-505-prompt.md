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

## Batch 505 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo I Monti di Salecchio
- **id:** `97f540d8-d678-4c99-bd7c-ddc29a45289d`
- **source:** onboarding
- **slug:** `agriturismo-i-monti-di-salecchio-casola-valsenio`
- **città:** Palazzuolo Sul Senio
- **indirizzo:** Località Salecchio, 7, 50035 Palazzuolo Sul Senio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-monti-di-salecchio-casola-valsenio
- **sito:** https://www.imontidisalecchio.it/
- **Google Maps:** https://maps.google.com/?cid=13401209523931376055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-monti-di-salecchio-casola-valsenio.it.html

### 2. Terrazzo d'Abruzzo
- **id:** `4b31178a-0ed6-4290-b282-1765e4cd260c`
- **source:** onboarding
- **slug:** `terrazzo-d-abruzzo-campo-di-giove`
- **città:** Palena
- **indirizzo:** Via San Antonio Abate, 29, 66017 Palena CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazzo-d-abruzzo-campo-di-giove
- **sito:** http://terrazzodabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=1111774854399844222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazzo-d-abruzzo-campo-di-giove.it.html

### 3. "A casa di Simona"
- **id:** `83a21f82-0931-450e-ae6a-c93cc188fc5f`
- **source:** onboarding
- **slug:** `a-casa-di-simona-palermo`
- **città:** Palermo
- **indirizzo:** Circonvallazione Di Monreale, 30, 90131 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-simona-palermo
- **sito:** http://bebacasadisimona.it/
- **Google Maps:** https://maps.google.com/?cid=10136729564304113076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-simona-palermo.it.html

### 4. 1 7 4 Via Roma B&B
- **id:** `9da9b23b-8034-4934-8395-7a8eb8affc68`
- **source:** onboarding
- **slug:** `1-7-4-via-roma-b-b-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 174, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1-7-4-via-roma-b-b-palermo
- **sito:** http://www.bebpalermocentro.it/
- **Google Maps:** https://maps.google.com/?cid=8482435486743287004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1-7-4-via-roma-b-b-palermo.it.html

### 5. 38 Aira Hotels
- **id:** `c43e7797-d2b3-44e0-acfc-1baf21428ee9`
- **source:** onboarding
- **slug:** `38-aira-hotels-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 276, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/38-aira-hotels-palermo
- **sito:** https://38airahotels.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=11780101550334856026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/38-aira-hotels-palermo.it.html

### 6. Abatellis Luxury Rooms & Suite
- **id:** `d07073dc-cdcf-4925-8979-8a2d17b54aa8`
- **source:** onboarding
- **slug:** `abatellis-luxury-rooms-suite-palermo`
- **città:** Palermo
- **indirizzo:** Via Alloro, 3, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abatellis-luxury-rooms-suite-palermo
- **sito:** https://www.bookitalyhotels.com/it/hotel/abatellis-luxury.html
- **Google Maps:** https://maps.google.com/?cid=2835267012656892184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abatellis-luxury-rooms-suite-palermo.it.html

### 7. ABT L'AURA
- **id:** `ffb309d8-a1d0-433f-8d7e-5529a9a31e56`
- **source:** onboarding
- **slug:** `abt-l-aura-palermo`
- **città:** Palermo
- **indirizzo:** Piazza S. Francesco Saverio, 4, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abt-l-aura-palermo
- **sito:** http://www.abt-laura.it/
- **Google Maps:** https://maps.google.com/?cid=1374386195810895358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abt-l-aura-palermo.it.html

### 8. Al 316 Bed e Breakfast
- **id:** `e322dafa-2313-4950-acce-3589006255b4`
- **source:** onboarding
- **slug:** `al-316-bed-e-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** Palazzo Viola, Via Vittorio Emanuele, 316, 90134 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-316-bed-e-breakfast-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7801938535895586424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-316-bed-e-breakfast-palermo.it.html

### 9. Albergo Athenaeum
- **id:** `3a5bd266-2ec0-463f-894a-20bb78cb5fec`
- **source:** onboarding
- **slug:** `albergo-athenaeum-palermo`
- **città:** Palermo
- **indirizzo:** Via Luigi Giannettino, 4, 90128 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-athenaeum-palermo
- **sito:** http://www.albergoathenaeum.it/index.php/en/
- **Google Maps:** https://maps.google.com/?cid=8263610180884429566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-athenaeum-palermo.it.html

### 10. Albergo Cavour
- **id:** `48fbfb11-2aff-4142-b416-5cf46f1e8aa3`
- **source:** onboarding
- **slug:** `albergo-cavour-palermo`
- **città:** Palermo
- **indirizzo:** Via Alessandro Manzoni, 11, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cavour-palermo
- **sito:** http://www.albergocavour.com/
- **Google Maps:** https://maps.google.com/?cid=17616467475682236681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cavour-palermo.it.html

### 11. Allegroitalia Torre Artale Palermo
- **id:** `f2b72e3f-37c7-4f68-bf7d-7e4efbc40c2d`
- **source:** onboarding
- **slug:** `allegroitalia-torre-artale-palermo-palermo`
- **città:** Palermo
- **indirizzo:** Contrada Sant'Onofrio, 1, 90019 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/allegroitalia-torre-artale-palermo-palermo
- **sito:** https://www.allegroitalia.it/torreartalepalermo/
- **Google Maps:** https://maps.google.com/?cid=4468473825207507066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/allegroitalia-torre-artale-palermo-palermo.it.html

### 12. Alma Hotel
- **id:** `e00f6e42-942b-449d-b777-97859d1c7cd9`
- **source:** onboarding
- **slug:** `alma-hotel-palermo`
- **città:** Palermo
- **indirizzo:** V. Mariano Stabile, 136, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-hotel-palermo
- **sito:** http://www.almahotel.it/
- **Google Maps:** https://maps.google.com/?cid=18331286348386603869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-hotel-palermo.it.html

### 13. Ariston Hotel
- **id:** `9ba5b71c-b192-440b-b578-ac93095bf596`
- **source:** onboarding
- **slug:** `ariston-hotel-palermo`
- **città:** Palermo
- **indirizzo:** V. Mariano Stabile, 139, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ariston-hotel-palermo
- **sito:** http://www.aristonpalermo.it/
- **Google Maps:** https://maps.google.com/?cid=3354274880402088796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ariston-hotel-palermo.it.html

### 14. Artemisia Palace Hotel
- **id:** `04a43749-f833-4636-bbc0-4027cffbaacf`
- **source:** onboarding
- **slug:** `artemisia-palace-hotel-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 499, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artemisia-palace-hotel-palermo
- **sito:** http://www.artemisiapalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=1040390496506029719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artemisia-palace-hotel-palermo.it.html

### 15. Atmosfere Puniche - Bed and Breakfast Palermo Centro
- **id:** `81521ade-f08a-489e-90ea-bf21450402b7`
- **source:** onboarding
- **slug:** `atmosfere-puniche-bed-and-breakfast-palermo-cent-palermo`
- **città:** Palermo
- **indirizzo:** Via del Celso, 49, 90134 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atmosfere-puniche-bed-and-breakfast-palermo-cent-palermo
- **sito:** https://www.atmosferepuniche.com/
- **Google Maps:** https://maps.google.com/?cid=6336383556687855385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atmosfere-puniche-bed-and-breakfast-palermo-cent-palermo.it.html

### 16. B&B Angolo83
- **id:** `cbe2cac3-6551-4d1c-ad80-15836f11e00b`
- **source:** onboarding
- **slug:** `b-b-angolo83-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 83, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angolo83-palermo
- **sito:** http://www.bbangolo83.com/
- **Google Maps:** https://maps.google.com/?cid=7618420104967827143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angolo83-palermo.it.html

### 17. B&B Casa Degli Artisti
- **id:** `6fdd6829-a55e-4dc5-8655-421ef6e1ee74`
- **source:** onboarding
- **slug:** `b-b-casa-degli-artisti-palermo`
- **città:** Palermo
- **indirizzo:** Via Lincoln, 101, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-degli-artisti-palermo
- **sito:** http://www.casaartisti.it/
- **Google Maps:** https://maps.google.com/?cid=18411767998682101919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-degli-artisti-palermo.it.html

### 18. B&B case vacanze House Orlando
- **id:** `3d0b8b33-36d2-47c4-954e-b178d5066c1f`
- **source:** onboarding
- **slug:** `b-b-case-vacanze-house-orlando-palermo`
- **città:** Palermo
- **indirizzo:** Via Dammuso, 21, 90147 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-case-vacanze-house-orlando-palermo
- **sito:** https://www.houseorlando.net/
- **Google Maps:** https://maps.google.com/?cid=14175865406214806200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-case-vacanze-house-orlando-palermo.it.html

### 19. B&B CHARME 93 Principe di Belmonte
- **id:** `a8301b82-a4ae-4766-acfb-9a9e395d3825`
- **source:** onboarding
- **slug:** `b-b-charme-93-principe-di-belmonte-palermo`
- **città:** Palermo
- **indirizzo:** Via Principe di Belmonte, 93, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-charme-93-principe-di-belmonte-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12421688294647569853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-charme-93-principe-di-belmonte-palermo.it.html

### 20. B&B HOTEL Palermo Quattro Canti
- **id:** `3b99181c-1fef-42bf-bd41-cb1b2314003d`
- **source:** onboarding
- **slug:** `b-b-hotel-palermo-quattro-canti-palermo`
- **città:** Palermo
- **indirizzo:** Via Vittorio Emanuele, 291, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-palermo-quattro-canti-palermo
- **sito:** https://www.hotel-bb.com/it/hotel/palermo-quattro-canti?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=7544692840121553159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-palermo-quattro-canti-palermo.it.html

### 21. B&B I Cinque Continenti
- **id:** `87df9ed4-e284-4ac3-a227-2b2a65469cfa`
- **source:** onboarding
- **slug:** `b-b-i-cinque-continenti-palermo`
- **città:** Palermo
- **indirizzo:** Via Piccola Teatro S. Cecilia, 5/1° piano, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-cinque-continenti-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2698592138449885549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-cinque-continenti-palermo.it.html

### 22. B&B Il Giardino di Ballarò
- **id:** `f4b0f55a-1cf3-46ef-aa50-25dd543910de`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-ballaro-palermo`
- **città:** Palermo
- **indirizzo:** Via Porta di Castro, 75/77, 90134 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-ballaro-palermo
- **sito:** http://www.ilgiardinodiballaro.it/
- **Google Maps:** https://maps.google.com/?cid=11734604743468449964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-ballaro-palermo.it.html

### 23. B&B In Centro Palermo
- **id:** `d2fc8aee-8f3c-47c4-b6df-e4b4c0c2f108`
- **source:** onboarding
- **slug:** `b-b-in-centro-palermo-palermo`
- **città:** Palermo
- **indirizzo:** V. Emerico Amari, 140, 90100 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-centro-palermo-palermo
- **sito:** http://www.palermoincentro.it/
- **Google Maps:** https://maps.google.com/?cid=2510432174876917990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-centro-palermo-palermo.it.html

### 24. B&B Palermo Art
- **id:** `9e90b338-43c9-4ebd-ace2-c4b1cf5f928a`
- **source:** onboarding
- **slug:** `b-b-palermo-art-palermo`
- **città:** Palermo
- **indirizzo:** Via Cavour, 32, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palermo-art-palermo
- **sito:** http://www.bbpalermoart.com/
- **Google Maps:** https://maps.google.com/?cid=10038783223936816918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palermo-art-palermo.it.html

### 25. B&B Palermo Sole & Cultura
- **id:** `69d2ceef-ba63-4ff6-addf-cf2d91e9d60d`
- **source:** onboarding
- **slug:** `b-b-palermo-sole-cultura-palermo`
- **città:** Palermo
- **indirizzo:** Via Francesco Palumbo Minà, 7, 90127 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palermo-sole-cultura-palermo
- **sito:** https://hugorecommends.eu/b-amp-b-palermo-sole-amp-cultura-italy
- **Google Maps:** https://maps.google.com/?cid=13679141075891275065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palermo-sole-cultura-palermo.it.html

### 26. Ballarò Hotel
- **id:** `cdc3f4f7-d6fc-4a46-8968-5e56353baed7`
- **source:** onboarding
- **slug:** `ballaro-hotel-palermo`
- **città:** Palermo
- **indirizzo:** Via Maqueda, 26, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ballaro-hotel-palermo
- **sito:** http://www.ballarohotel.it/
- **Google Maps:** https://maps.google.com/?cid=5587971151883308413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ballaro-hotel-palermo.it.html

### 27. Bastione Spasimo Boutique Hotel
- **id:** `cb9387c4-f07d-4c59-b5b0-236ac1b4a02e`
- **source:** onboarding
- **slug:** `bastione-spasimo-boutique-hotel-palermo`
- **città:** Palermo
- **indirizzo:** Via Filippo Evola, 1, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bastione-spasimo-boutique-hotel-palermo
- **sito:** http://www.bastionespasimo.com/
- **Google Maps:** https://maps.google.com/?cid=495381578243684501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bastione-spasimo-boutique-hotel-palermo.it.html

### 28. Bed and Breakfast Palermo D’Angelo
- **id:** `0758f6ee-fc91-48da-ada7-0c89c5b2c1fd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-palermo-d-angelo-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 83, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-palermo-d-angelo-palermo
- **sito:** http://www.bedbreakfastdangelo.com/
- **Google Maps:** https://maps.google.com/?cid=5879923731883359924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-palermo-d-angelo-palermo.it.html

### 29. Bed and Breakfast Vivaldi
- **id:** `a577c2cb-8d97-4d25-bdf4-211d18504cdc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-vivaldi-palermo`
- **città:** Palermo
- **indirizzo:** Via Maqueda, 407, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-vivaldi-palermo
- **sito:** http://www.bbvivaldi.it/
- **Google Maps:** https://maps.google.com/?cid=14520725143480896985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-vivaldi-palermo.it.html

### 30. Bed&Breakfast Palermo Centro
- **id:** `dc3c3840-a937-4339-8d6a-b9e6b4d3ec1d`
- **source:** onboarding
- **slug:** `bed-breakfast-palermo-centro-palermo`
- **città:** Palermo
- **indirizzo:** P.za Giulio Cesare, 44, 90127 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palermo-centro-palermo
- **sito:** http://www.palermobedandbreakfastcentro.it/
- **Google Maps:** https://maps.google.com/?cid=13612296813841586960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palermo-centro-palermo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
