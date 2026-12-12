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

## Batch 371 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Visconti
- **id:** `6ffd5572-7eea-4b1e-bd43-3ae5dc3cbc54`
- **source:** onboarding
- **slug:** `albergo-visconti-cremona`
- **città:** Cremona
- **indirizzo:** Via Giuseppina, 145, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-visconti-cremona
- **sito:** https://www.albergovisconti.it/
- **Google Maps:** https://maps.google.com/?cid=12298844788518765139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-visconti-cremona.it.html

### 2. Amici Miei Rooms
- **id:** `f5755455-8aba-4ddc-8fe5-105c68a3452f`
- **source:** onboarding
- **slug:** `amici-miei-rooms-cremona`
- **città:** Cremona
- **indirizzo:** Via Bizzarra, 18, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amici-miei-rooms-cremona
- **sito:** https://bbamicimiei.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=10720970238345352346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amici-miei-rooms-cremona.it.html

### 3. B&B HOTEL Cremona
- **id:** `ddaa264c-7987-43bd-9a45-e110c2d3f1ba`
- **source:** onboarding
- **slug:** `b-b-hotel-cremona-cremona`
- **città:** Cremona
- **indirizzo:** Via Antiche Fornaci, 70, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-cremona-cremona
- **sito:** https://www.hotel-bb.com/it/hotel/cremona?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=8333341238920127364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-cremona-cremona.it.html

### 4. B&B La Stazione
- **id:** `77bd3b7f-c36e-4672-891e-1bfafe13aa7a`
- **source:** onboarding
- **slug:** `b-b-la-stazione-cremona`
- **città:** Cremona
- **indirizzo:** Via Ferruccio Ghinaglia, 29, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stazione-cremona
- **sito:** https://www.facebook.com/Bed-e-Breakfast-La-Stazione-Cremona-102276354790705/
- **Google Maps:** https://maps.google.com/?cid=6896302483232134616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stazione-cremona.it.html

### 5. B&B Mille
- **id:** `ab8eedd6-db8c-4ac3-89e0-74c667de8f09`
- **source:** onboarding
- **slug:** `b-b-mille-cremona`
- **città:** Cremona
- **indirizzo:** Via dei Mille, 7, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mille-cremona
- **sito:** http://bbmille.it/
- **Google Maps:** https://maps.google.com/?cid=6426750672466853333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mille-cremona.it.html

### 6. B&B Sole e Luna
- **id:** `3dcac596-72bd-45d5-8139-84acf32a7963`
- **source:** onboarding
- **slug:** `b-b-sole-e-luna-cremona`
- **città:** Cremona
- **indirizzo:** Via Manini, 87, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sole-e-luna-cremona
- **sito:** http://www.soleelunacremona.it/
- **Google Maps:** https://maps.google.com/?cid=11426020789665837666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sole-e-luna-cremona.it.html

### 7. B&B Stradivari
- **id:** `d8b92739-b20b-4dfe-a13f-34b7c035ecca`
- **source:** onboarding
- **slug:** `b-b-stradivari-cremona`
- **città:** Cremona
- **indirizzo:** Via Battaglione, 22, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stradivari-cremona
- **sito:** https://www.bnbstradivari.it/
- **Google Maps:** https://maps.google.com/?cid=17111675307908106192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stradivari-cremona.it.html

### 8. B&B ViaSforza
- **id:** `b5196a35-3514-4848-9337-179d086c9307`
- **source:** onboarding
- **slug:** `b-b-viasforza-cremona`
- **città:** Cremona
- **indirizzo:** Via Francesco Sforza, 3, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-viasforza-cremona
- **sito:** https://www.albergovisconti.it/
- **Google Maps:** https://maps.google.com/?cid=11429423676255641810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-viasforza-cremona.it.html

### 9. Civico 2 Operetta Marina
- **id:** `8d563822-51a8-404c-828b-3b89ffb15ebb`
- **source:** onboarding
- **slug:** `civico-2-operetta-marina-cremona`
- **città:** Cremona
- **indirizzo:** Via XI Febbraio, 2, 26100, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-2-operetta-marina-cremona
- **sito:** https://our-stay-experience.com/civico-2-operetta-marina-italy
- **Google Maps:** https://maps.google.com/?cid=11248898344617904389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-2-operetta-marina-cremona.it.html

### 10. Cremona Inn Aparthotel
- **id:** `abcf2b99-56ed-4853-8001-4e3cd9c4e211`
- **source:** onboarding
- **slug:** `cremona-inn-aparthotel-cremona`
- **città:** Cremona
- **indirizzo:** Via Arcangelo Ghisleri, 33, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cremona-inn-aparthotel-cremona
- **sito:** https://www.cremonainn.it/
- **Google Maps:** https://maps.google.com/?cid=14569090833224703280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cremona-inn-aparthotel-cremona.it.html

### 11. Dellearti Design Hotel
- **id:** `10dc090b-b447-4e0e-8dcc-e5663c7d00be`
- **source:** onboarding
- **slug:** `dellearti-design-hotel-cremona`
- **città:** Cremona
- **indirizzo:** Via Geremia Bonomelli, 8, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dellearti-design-hotel-cremona
- **sito:** https://www.dellearti.com/
- **Google Maps:** https://maps.google.com/?cid=9473956123281243313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dellearti-design-hotel-cremona.it.html

### 12. Foresteria La Vista
- **id:** `60b67411-77a9-42cb-9d07-0359b7d525e8`
- **source:** onboarding
- **slug:** `foresteria-la-vista-cremona`
- **città:** Cremona
- **indirizzo:** Piazza Sant'Antonio Maria Zaccaria, 7, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-la-vista-cremona
- **sito:** http://www.foresterialavista.com/
- **Google Maps:** https://maps.google.com/?cid=6427786745229320491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-la-vista-cremona.it.html

### 13. Giardini Rooms
- **id:** `43218e0e-35b9-40c1-9a63-78f489779c03`
- **source:** onboarding
- **slug:** `giardini-rooms-cremona`
- **città:** Cremona
- **indirizzo:** Piazza Roma, 6, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardini-rooms-cremona
- **sito:** https://www.giardini-rooms-cremona.it/
- **Google Maps:** https://maps.google.com/?cid=8216323049185491024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardini-rooms-cremona.it.html

### 14. Hotel Astoria Cremona
- **id:** `27e7e0df-0282-4dfa-b4f4-9385c5f09c50`
- **source:** onboarding
- **slug:** `hotel-astoria-cremona-cremona`
- **città:** Cremona
- **indirizzo:** Via Solferino, 9, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-cremona-cremona
- **sito:** http://www.hotelastoriacremona.com/
- **Google Maps:** https://maps.google.com/?cid=7112861963492595618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-cremona-cremona.it.html

### 15. Hotel Cremona Di Lombardelli Carla
- **id:** `de292a07-5686-4e49-965c-cda306387555`
- **source:** onboarding
- **slug:** `hotel-cremona-di-lombardelli-carla-cremona`
- **città:** Cremona
- **indirizzo:** Viale Po, 131, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cremona-di-lombardelli-carla-cremona
- **sito:** https://www.hotelsitalic.com/hotel-cremona-viale/
- **Google Maps:** https://maps.google.com/?cid=11845848820252188790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cremona-di-lombardelli-carla-cremona.it.html

### 16. Hotel Duomo
- **id:** `6b995202-ae6b-4d9b-b838-e7a0b923ad6f`
- **source:** onboarding
- **slug:** `hotel-duomo-cremona`
- **città:** Cremona
- **indirizzo:** Via dei Gonfalonieri, 13, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duomo-cremona
- **sito:** https://hotelduomocremona.com/
- **Google Maps:** https://maps.google.com/?cid=8017809380779344894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duomo-cremona.it.html

### 17. Hotel impero
- **id:** `6f6d5b8d-e1ac-48a3-a77f-408af69e1cda`
- **source:** onboarding
- **slug:** `hotel-impero-cremona`
- **città:** Cremona
- **indirizzo:** Piazza Della Pace, 21, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-impero-cremona
- **sito:** http://hotelimpero.cr.it/
- **Google Maps:** https://maps.google.com/?cid=16791367594668569313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-impero-cremona.it.html

### 18. NOVE BnB Cremona
- **id:** `d63d2183-e5e7-410b-8683-5abdf414ba1e`
- **source:** onboarding
- **slug:** `nove-bnb-cremona-cremona`
- **città:** Cremona
- **indirizzo:** Via degli Argini, 9, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nove-bnb-cremona-cremona
- **sito:** https://linktr.ee/novebnb
- **Google Maps:** https://maps.google.com/?cid=12047462124086442061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nove-bnb-cremona-cremona.it.html

### 19. Palazzo Guazzoni Zaccaria
- **id:** `3d560ada-175c-4a23-87f0-75afdb8b6464`
- **source:** onboarding
- **slug:** `palazzo-guazzoni-zaccaria-cremona`
- **città:** Cremona
- **indirizzo:** Corso Pietro Vacchelli, 60, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-guazzoni-zaccaria-cremona
- **sito:** https://www.palazzoguazzoni.com/
- **Google Maps:** https://maps.google.com/?cid=484842873453357917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-guazzoni-zaccaria-cremona.it.html

### 20. Agriturismo Greppi
- **id:** `0d6bd2a9-b1e2-4cda-9b33-1189ac0f1f0a`
- **source:** onboarding
- **slug:** `agriturismo-greppi-crescentino`
- **città:** Crescentino
- **indirizzo:** Str. Saluggia, 110, 13044 Crescentino VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-greppi-crescentino
- **sito:** http://www.agriturismogreppi.it/
- **Google Maps:** https://maps.google.com/?cid=4787748436538350668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-greppi-crescentino.it.html

### 21. Camere Camillo
- **id:** `6d669cf6-d7c2-4384-9bad-a48fc02a31f4`
- **source:** onboarding
- **slug:** `camere-camillo-crevacuore`
- **città:** Crevacuore
- **indirizzo:** Via Noche, 21, 13864 Crevacuore BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-camillo-crevacuore
- **sito:** https://camere-camillo.com/
- **Google Maps:** https://maps.google.com/?cid=11299440374681960596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-camillo-crevacuore.it.html

### 22. Locanda dei Mercanti
- **id:** `e54f9d4d-321b-412a-b7f8-cc12714161ed`
- **source:** onboarding
- **slug:** `locanda-dei-mercanti-crevacuore`
- **città:** Crevacuore
- **indirizzo:** piazza Vittorio Emanuele III, 3, 13864 Crevacuore BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-mercanti-crevacuore
- **sito:** http://fb.me/LocandaMercanti
- **Google Maps:** https://maps.google.com/?cid=16549996650095541555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-mercanti-crevacuore.it.html

### 23. B&B I Pioppi Cipressini
- **id:** `6f23649b-4aab-44cd-b2d1-a284e66fd1bf`
- **source:** onboarding
- **slug:** `b-b-i-pioppi-cipressini-camposanto`
- **città:** Crevalcore
- **indirizzo:** Via degli Orsi, 692/B, 40014 Crevalcore BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-pioppi-cipressini-camposanto
- **sito:** https://beb.it/ipioppicipressini
- **Google Maps:** https://maps.google.com/?cid=897315200687996204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-pioppi-cipressini-camposanto.it.html

### 24. Le stanze di Matilde
- **id:** `a318e224-816d-4073-9fcd-9bfbd179eb23`
- **source:** onboarding
- **slug:** `le-stanze-di-matilde-camposanto`
- **città:** Crevalcore
- **indirizzo:** Via di Mezzo Levante, 4685, 40014 Crevalcore BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-matilde-camposanto
- **sito:** http://casalepioppi.it/
- **Google Maps:** https://maps.google.com/?cid=1681822497083456704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-matilde-camposanto.it.html

### 25. B&B OSSOLA DAL MONTE
- **id:** `13a3d54a-321f-4d50-a066-7d4a90c3aa96`
- **source:** onboarding
- **slug:** `b-b-ossola-dal-monte-crevoladossola`
- **città:** Crevoladossola
- **indirizzo:** VIA G. PROTTI, 28865 Crevoladossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ossola-dal-monte-crevoladossola
- **sito:** https://ossola-dal-monte-b-b.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=14208179875920348299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ossola-dal-monte-crevoladossola.it.html

### 26. Albergo bar ristorante Visolotto
- **id:** `ec29054e-bac2-461d-800b-4a3a0a840f62`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-visolotto-bibiana`
- **città:** Crissolo
- **indirizzo:** Corso Umberto, 76, 12030 Crissolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-visolotto-bibiana
- **sito:** http://www.albergovisolotto.it/
- **Google Maps:** https://maps.google.com/?cid=16584793782541729123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-visolotto-bibiana.it.html

### 27. Albergo Ristorante Edelweiss - Larespa
- **id:** `6a25b2a5-0901-4780-9a3c-c891c2c69eba`
- **source:** onboarding
- **slug:** `albergo-ristorante-edelweiss-larespa-crodo`
- **città:** Crodo
- **indirizzo:** Frazione Viceno, 7, 28862 Crodo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-edelweiss-larespa-crodo
- **sito:** http://www.albergoedelweiss.com/
- **Google Maps:** https://maps.google.com/?cid=11121107041007008819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-edelweiss-larespa-crodo.it.html

### 28. Hotel Belvedere Wellness & SPA
- **id:** `cb824854-66f4-4f50-b7c0-6d8b2bd7d632`
- **source:** onboarding
- **slug:** `hotel-belvedere-wellness-spa-crodo`
- **città:** Crodo
- **indirizzo:** Frazione Mozzio, 37, 28862 Crodo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-wellness-spa-crodo
- **sito:** http://www.belvederemozzio.it/
- **Google Maps:** https://maps.google.com/?cid=7845959911162509159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-wellness-spa-crodo.it.html

### 29. Il Biscardino
- **id:** `8c3f8c61-d208-43e5-aa07-fdba75b9d2f3`
- **source:** onboarding
- **slug:** `il-biscardino-cropalati`
- **città:** Cropalati
- **indirizzo:** SS177, snc, 87060 Cropalati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-biscardino-cropalati
- **sito:** https://www.lebontadelbiscardino.com/
- **Google Maps:** https://maps.google.com/?cid=5825574374894592798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-biscardino-cropalati.it.html

### 30. AGRITURISMO BORGO SANTA LUCIA - AGRITURISMO CROPANI
- **id:** `7fd99401-9a40-4950-adc9-49f1185a08c9`
- **source:** onboarding
- **slug:** `agriturismo-borgo-santa-lucia-agriturismo-cropan-cropani`
- **città:** Cropani
- **indirizzo:** Contrada Santa Lucia, snc, 88051 Cropani CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-santa-lucia-agriturismo-cropan-cropani
- **sito:** http://www.agriturismoborgosantalucia.it/
- **Google Maps:** https://maps.google.com/?cid=1693376449273629336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-santa-lucia-agriturismo-cropan-cropani.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
