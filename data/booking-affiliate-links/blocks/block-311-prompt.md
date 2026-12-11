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

## Batch 311 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Metauro
- **id:** `ec6c2143-3d74-4836-bb96-b9503fba484a`
- **source:** onboarding
- **slug:** `albergo-metauro-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Flaminia, 278, 61036 Calcinelli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-metauro-cartoceto
- **sito:** http://www.albergometauro.com/
- **Google Maps:** https://maps.google.com/?cid=6800555952296319352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-metauro-cartoceto.it.html

### 2. Antica Osteria e Bed & Breakfast Da Gustin
- **id:** `5b7f5484-0254-4ac5-8c24-3a0b3c0c582f`
- **source:** onboarding
- **slug:** `antica-osteria-e-bed-breakfast-da-gustin-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Castello, 27, 61036 Serrungarina PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-osteria-e-bed-breakfast-da-gustin-cartoceto
- **sito:** http://www.dagustin.it/
- **Google Maps:** https://maps.google.com/?cid=427673737692072458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-osteria-e-bed-breakfast-da-gustin-cartoceto.it.html

### 3. Bed And Breakfast Cornio delle Fronde
- **id:** `bef288b8-d5c9-44a4-bb9c-3954422107b4`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cornio-delle-fronde-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Costa della Figura, 24, 61030 Fontecorniale di Montefelcino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cornio-delle-fronde-cartoceto
- **sito:** http://www.corniodellefronde.com/
- **Google Maps:** https://maps.google.com/?cid=2087771590365207057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cornio-delle-fronde-cartoceto.it.html

### 4. Borghi della Rocca
- **id:** `74a348cf-38fb-4dcb-b61c-e6a157759326`
- **source:** onboarding
- **slug:** `borghi-della-rocca-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Medici, 3, 61030 Cartoceto PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borghi-della-rocca-cartoceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11314109875192380725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borghi-della-rocca-cartoceto.it.html

### 5. Casa Di Mi Agriturismo con piscina
- **id:** `a837623e-a3ba-44af-8b04-1836782a07ce`
- **source:** onboarding
- **slug:** `casa-di-mi-agriturismo-con-piscina-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via della Fonte s.n, 61036 Colli al Metauro, PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-mi-agriturismo-con-piscina-cartoceto
- **sito:** https://www.casadimi.it/
- **Google Maps:** https://maps.google.com/?cid=1876468035388186679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-mi-agriturismo-con-piscina-cartoceto.it.html

### 6. CASA OLIVA Borgo del Benessere delle Marche
- **id:** `a3c064f2-d07f-40d3-90e4-caf60693aa68`
- **source:** onboarding
- **slug:** `casa-oliva-borgo-del-benessere-delle-marche-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Castello 19 Bargni di, 61036 Colli al Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-oliva-borgo-del-benessere-delle-marche-cartoceto
- **sito:** https://www.casaoliva.it/
- **Google Maps:** https://maps.google.com/?cid=14989998222624665602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-oliva-borgo-del-benessere-delle-marche-cartoceto.it.html

### 7. Casa Vacanze "Il Monte" CIN IT041010C2T5GVND3M
- **id:** `9890c8d0-ed30-4a6d-84c1-9af5cf2324c2`
- **source:** onboarding
- **slug:** `casa-vacanze-il-monte-cin-it041010c2t5gvnd3m-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Strada Provinciale Mombaroccese, 10, 61030 Colli al Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-il-monte-cin-it041010c2t5gvnd3m-cartoceto
- **sito:** http://www.casavacanzeilmonte.it/
- **Google Maps:** https://maps.google.com/?cid=10816084264846324011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-il-monte-cin-it041010c2t5gvnd3m-cartoceto.it.html

### 8. Eden Lilli B&B
- **id:** `843a35be-e275-4441-9775-5378a6dcf12a`
- **source:** onboarding
- **slug:** `eden-lilli-b-b-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Pieve, 51, 61030 Salomone PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eden-lilli-b-b-cartoceto
- **sito:** http://www.edenlilli.it/
- **Google Maps:** https://maps.google.com/?cid=14679644309935483996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eden-lilli-b-b-cartoceto.it.html

### 9. Hotel Flaminio
- **id:** `70ce0050-9313-4eac-97ae-807bb01b3765`
- **source:** onboarding
- **slug:** `hotel-flaminio-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Flaminia, 196/200, 61036 Colli al Metauro, PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flaminio-cartoceto
- **sito:** http://www.hotelflaminiotavernelle.com/
- **Google Maps:** https://maps.google.com/?cid=11225394067090181628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flaminio-cartoceto.it.html

### 10. Il Castagno Albergo Ristorante Pizzeria
- **id:** `c01b8ddc-934f-41ca-b2bd-e83e8e9df331`
- **source:** onboarding
- **slug:** `il-castagno-albergo-ristorante-pizzeria-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Giacomo Matteotti, 72, 61038 Orciano di Pesaro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castagno-albergo-ristorante-pizzeria-cartoceto
- **sito:** http://www.hotelcastagno.com/
- **Google Maps:** https://maps.google.com/?cid=5869807367863289394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castagno-albergo-ristorante-pizzeria-cartoceto.it.html

### 11. Locanda Borgognina
- **id:** `54baa3aa-5c96-4c64-8e2e-0bcc81d220ea`
- **source:** onboarding
- **slug:** `locanda-borgognina-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Borgognina, 31, 61030 Cartoceto PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-borgognina-cartoceto
- **sito:** http://www.locandaborgognina.it/
- **Google Maps:** https://maps.google.com/?cid=12985256619501633850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-borgognina-cartoceto.it.html

### 12. Villa Cartoceto
- **id:** `95fab430-3ce8-4973-b2e1-ac738d04d09f`
- **source:** onboarding
- **slug:** `villa-cartoceto-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Umberto I, 11, 61030 Cartoceto PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cartoceto-cartoceto
- **sito:** http://www.villacartoceto.eu/
- **Google Maps:** https://maps.google.com/?cid=3507163882393045686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cartoceto-cartoceto.it.html

### 13. Casa Modero
- **id:** `04429133-5de3-4afd-a449-d85bda9d7062`
- **source:** onboarding
- **slug:** `casa-modero-cartosio`
- **città:** Cartosio
- **indirizzo:** Località Chiazze, 3, 15015 Cartosio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-modero-cartosio
- **sito:** http://modero.xyz/
- **Google Maps:** https://maps.google.com/?cid=17106155620013346253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-modero-cartosio.it.html

### 14. Ristorante Cacciatori di Milano Massimo
- **id:** `275caa9f-04e3-4d60-9a99-588b9355c777`
- **source:** onboarding
- **slug:** `ristorante-cacciatori-di-milano-massimo-cartosio`
- **città:** Cartosio
- **indirizzo:** Via Moreno, 30, 15015 Cartosio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-cacciatori-di-milano-massimo-cartosio
- **sito:** https://www.cacciatoricartosio.com/
- **Google Maps:** https://maps.google.com/?cid=12154322455048033593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-cacciatori-di-milano-massimo-cartosio.it.html

### 15. Albergo Da Rocco
- **id:** `082b27a0-c277-428a-a826-ab9640a049a8`
- **source:** onboarding
- **slug:** `albergo-da-rocco-carugate`
- **città:** Carugate
- **indirizzo:** Via Bertarini, 54, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-rocco-carugate
- **sito:** http://www.hotelrocco.it/
- **Google Maps:** https://maps.google.com/?cid=16507986083556146761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-rocco-carugate.it.html

### 16. B&B La Castellana
- **id:** `1da08b62-be8f-4517-860d-f1aadbb39d5c`
- **source:** onboarding
- **slug:** `b-b-la-castellana-carugate`
- **città:** Carugate
- **indirizzo:** Via Gaetano Donizetti, 10, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-castellana-carugate
- **sito:** http://www.bblacastellana.com/
- **Google Maps:** https://maps.google.com/?cid=18244938321890455698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-castellana-carugate.it.html

### 17. B&B Le camere di Aladino
- **id:** `a592f4de-b4e2-42a0-8d35-7982695298b0`
- **source:** onboarding
- **slug:** `b-b-le-camere-di-aladino-carugate`
- **città:** Carugate
- **indirizzo:** Via Cesare Battisti, 121, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camere-di-aladino-carugate
- **sito:** http://www.lecameredialadino.com/
- **Google Maps:** https://maps.google.com/?cid=4800544635666161232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camere-di-aladino-carugate.it.html

### 18. Ferrari Hotel Milano
- **id:** `60aa663d-eada-408d-8dc3-281967100967`
- **source:** onboarding
- **slug:** `ferrari-hotel-milano-carugate`
- **città:** Carugate
- **indirizzo:** V. Clemente Alberti, 37, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ferrari-hotel-milano-carugate
- **sito:** https://ferrarihotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=4565853830908485268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ferrari-hotel-milano-carugate.it.html

### 19. La casa di Max
- **id:** `0d4c4c1e-d378-4657-ae1a-9c4467add0f0`
- **source:** onboarding
- **slug:** `la-casa-di-max-carugate`
- **città:** Carugate
- **indirizzo:** Via XXV Aprile, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-max-carugate
- **sito:** https://www.airbnb.it/hosting/listings/45601529/details
- **Google Maps:** https://maps.google.com/?cid=17132359579822355437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-max-carugate.it.html

### 20. Residenza Isabella
- **id:** `ede071e0-460e-434e-9804-660165c1de19`
- **source:** onboarding
- **slug:** `residenza-isabella-carugate`
- **città:** Carugate
- **indirizzo:** Via Cesare Battisti, 90/92, 20061 Carugate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-isabella-carugate
- **sito:** http://www.hotelrocco.it/residence_isabella.html
- **Google Maps:** https://maps.google.com/?cid=1273478232582063528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-isabella-carugate.it.html

### 21. Albergo La Nuova Locanda
- **id:** `099ae099-0835-4a25-9a88-13a482361c67`
- **source:** onboarding
- **slug:** `albergo-la-nuova-locanda-carugo`
- **città:** Carugo
- **indirizzo:** Via Enrico Toti, 1, 22060 Carugo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-nuova-locanda-carugo
- **sito:** https://albergolanuovalocanda.it/
- **Google Maps:** https://maps.google.com/?cid=16787669659743156681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-nuova-locanda-carugo.it.html

### 22. B & B Casa di Lia
- **id:** `8582c0e2-2638-4810-9008-6fbb321fe84b`
- **source:** onboarding
- **slug:** `b-b-casa-di-lia-carugo`
- **città:** Carugo
- **indirizzo:** Via Vittorio Veneto, 23, 22060 Carugo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-lia-carugo
- **sito:** http://casa-di-lia.org.es/
- **Google Maps:** https://maps.google.com/?cid=634782789071430103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-lia-carugo.it.html

### 23. Elleboro B&B
- **id:** `a264e7a6-a683-4841-85b1-573fe35a2411`
- **source:** onboarding
- **slug:** `elleboro-b-b-carugo`
- **città:** Carugo
- **indirizzo:** Via Giuseppe Garibaldi, 29, 22060 Carugo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elleboro-b-b-carugo
- **sito:** http://www.elleborobeb.it/
- **Google Maps:** https://maps.google.com/?cid=7122487059485373727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elleboro-b-b-carugo.it.html

### 24. isidoro affitta camere carugo
- **id:** `706f8b76-6d01-4c40-a476-42440390a20c`
- **source:** onboarding
- **slug:** `isidoro-affitta-camere-carugo-albiate`
- **città:** Carugo
- **indirizzo:** Cascina Sant' Isidoro, 34/36, 22060 Carugo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isidoro-affitta-camere-carugo-albiate
- **sito:** http://www.isidoroaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=9465055227493690138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isidoro-affitta-camere-carugo-albiate.it.html

### 25. Hotel Ristorante Vittoria
- **id:** `ab94c9c2-c675-4b5b-81cc-fa59dc254ab2`
- **source:** onboarding
- **slug:** `hotel-ristorante-vittoria-carunchio`
- **città:** Carunchio
- **indirizzo:** Largo Taverna, 14, 66050 Carunchio CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-vittoria-carunchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12365726865988190565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-vittoria-carunchio.it.html

### 26. Palazzo Tour D'Eau - Abruzzo Cibus
- **id:** `087905e2-c004-4363-b662-412e025da99b`
- **source:** onboarding
- **slug:** `palazzo-tour-d-eau-abruzzo-cibus-carunchio`
- **città:** Carunchio
- **indirizzo:** Via Monte, 8, 66050 Carunchio CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-tour-d-eau-abruzzo-cibus-carunchio
- **sito:** https://www.abruzzocibus.com/
- **Google Maps:** https://maps.google.com/?cid=5906071429764201810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-tour-d-eau-abruzzo-cibus-carunchio.it.html

### 27. Albergo Ristorante da Giovanni
- **id:** `58dd97b2-ab58-4aaf-9fb5-d214d1850fd7`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-giovanni-carvico`
- **città:** Carvico
- **indirizzo:** Via Don Angelo Pedrinelli, 23/25, 24030 Carvico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-giovanni-carvico
- **sito:** http://www.hoteldagiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=3567908756302524228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-giovanni-carvico.it.html

### 28. Casa Clelia
- **id:** `f86d107f-d881-4aa0-a4c6-1ff49024b1ff`
- **source:** onboarding
- **slug:** `casa-clelia-carvico`
- **città:** Carvico
- **indirizzo:** Via Corna, 1/3, 24039 Sotto il Monte Giovanni XXIII BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-clelia-carvico
- **sito:** http://www.casaclelia.com/
- **Google Maps:** https://maps.google.com/?cid=7702322721576701118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-clelia-carvico.it.html

### 29. Il Gatto Che Ride
- **id:** `25e5dc3c-55aa-439b-924b-0bf61f8a782c`
- **source:** onboarding
- **slug:** `il-gatto-che-ride-carvico`
- **città:** Carvico
- **indirizzo:** Via Roncarro, 9, 24030 Carvico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gatto-che-ride-carvico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7417162721955440806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gatto-che-ride-carvico.it.html

### 30. Agritur Affittacamere Mauro Capra
- **id:** `e826b6bc-6f49-4ee4-a207-959a19e325cb`
- **source:** onboarding
- **slug:** `agritur-affittacamere-mauro-capra-carzano`
- **città:** Carzano
- **indirizzo:** Via XVIII Settembre, 16/A, 38050 Carzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-affittacamere-mauro-capra-carzano
- **sito:** http://www.agriturvalsugana.it/
- **Google Maps:** https://maps.google.com/?cid=8662463021264233281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-affittacamere-mauro-capra-carzano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
