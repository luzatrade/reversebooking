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

## Batch 329 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. CastaHotel 4 Stelle
- **id:** `aee499a6-dbfe-4491-9793-bb5973b1ec70`
- **source:** onboarding
- **slug:** `castahotel-4-stelle-castagnito`
- **città:** Castagnito
- **indirizzo:** Via 4 Novembre, 83, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castahotel-4-stelle-castagnito
- **sito:** http://www.castahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13693712551799746126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castahotel-4-stelle-castagnito.it.html

### 2. Le Aromatiche
- **id:** `23e02c2e-e586-4750-8eb4-92dd376423eb`
- **source:** onboarding
- **slug:** `le-aromatiche-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Serra, 23, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-aromatiche-castagnito
- **sito:** https://le-aromatiche-casa-vacanze-con-giardino.italytrips.top/
- **Google Maps:** https://maps.google.com/?cid=10543049380379471743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-aromatiche-castagnito.it.html

### 3. Mari’s House
- **id:** `db14838b-0c59-4cbd-a68b-03278205b397`
- **source:** onboarding
- **slug:** `mari-s-house-castagnito`
- **città:** Castagnito
- **indirizzo:** Via S. Licerio, 2A, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mari-s-house-castagnito
- **sito:** https://marishouse.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=4196628954046592072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mari-s-house-castagnito.it.html

### 4. Relais Pqlin
- **id:** `9edea9f6-78de-4021-936b-ab74f185c9c7`
- **source:** onboarding
- **slug:** `relais-pqlin-castagnito`
- **città:** Castagnito
- **indirizzo:** Str. Vietta, 2, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-pqlin-castagnito
- **sito:** http://www.relaispqlin.it/
- **Google Maps:** https://maps.google.com/?cid=1763164976781561508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-pqlin-castagnito.it.html

### 5. Villa Vecchio
- **id:** `ed508596-8bf4-4e5a-9c41-1c24bf72dcc2`
- **source:** onboarding
- **slug:** `villa-vecchio-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Castellinaldo, 14/b, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vecchio-castagnito
- **sito:** http://www.villavecchio.it/
- **Google Maps:** https://maps.google.com/?cid=616997793816067025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vecchio-castagnito.it.html

### 6. Albergo Roma
- **id:** `35754ac5-0168-4dec-9e37-46414e9faee2`
- **source:** onboarding
- **slug:** `albergo-roma-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Bettica, 23, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-roma-castagnole-delle-lanze
- **sito:** https://albergo-roma-at.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=3143123890757069494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-roma-castagnole-delle-lanze.it.html

### 7. Antica Casa Fiore
- **id:** `87d86976-91ae-4f2f-8f3a-efa45bfdbf3d`
- **source:** onboarding
- **slug:** `antica-casa-fiore-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-fiore-castagnole-delle-lanze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16903758435543556855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-fiore-castagnole-delle-lanze.it.html

### 8. B&b Nonna GIULINA camere - Rooms
- **id:** `84c1f5a3-2ce4-4dad-bdd4-a3fd24d85617`
- **source:** onboarding
- **slug:** `b-b-nonna-giulina-camere-rooms-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via della Vittoria, 18, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-giulina-camere-rooms-castagnole-delle-lanze
- **sito:** https://www.nonnagiulina.it/
- **Google Maps:** https://maps.google.com/?cid=994552139831112456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-giulina-camere-rooms-castagnole-delle-lanze.it.html

### 9. Babo Agriturismo Conviviale
- **id:** `69cb8075-0caf-44be-afb7-f0a447903106`
- **source:** onboarding
- **slug:** `babo-agriturismo-conviviale-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Annunziata, 26, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/babo-agriturismo-conviviale-castagnole-delle-lanze
- **sito:** http://www.agriturismobabo.it/
- **Google Maps:** https://maps.google.com/?cid=13889232073600088476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/babo-agriturismo-conviviale-castagnole-delle-lanze.it.html

### 10. Cascina Rita
- **id:** `169e8731-2fb9-4a2e-9ce3-df02425789a8`
- **source:** onboarding
- **slug:** `cascina-rita-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Val Guarena, n.28, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-rita-castagnole-delle-lanze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15466361230307152221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-rita-castagnole-delle-lanze.it.html

### 11. Dimora Cortese
- **id:** `9f463f53-66d8-4c5f-8a02-bea880395746`
- **source:** onboarding
- **slug:** `dimora-cortese-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Auberti, 3, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-cortese-castagnole-delle-lanze
- **sito:** http://www.dimoracortese.it/
- **Google Maps:** https://maps.google.com/?cid=14000064203113426877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-cortese-castagnole-delle-lanze.it.html

### 12. Maison Younesco Villa exclusive tra Langhe e Monferrato
- **id:** `41022586-42e7-4142-b34f-9f88d090d459`
- **source:** onboarding
- **slug:** `maison-younesco-villa-exclusive-tra-langhe-e-mon-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Ener Bettica, 31, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-younesco-villa-exclusive-tra-langhe-e-mon-castagnole-delle-lanze
- **sito:** http://www.maisonyounesco.it/
- **Google Maps:** https://maps.google.com/?cid=14544680573360808165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-younesco-villa-exclusive-tra-langhe-e-mon-castagnole-delle-lanze.it.html

### 13. Villa Cristina Suite
- **id:** `d4ce35f9-f97e-4847-8c15-6b4db88ca996`
- **source:** onboarding
- **slug:** `villa-cristina-suite-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Piani, 5/A, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cristina-suite-castagnole-delle-lanze
- **sito:** https://villacristinasuite.it/
- **Google Maps:** https://maps.google.com/?cid=11497672861661765999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cristina-suite-castagnole-delle-lanze.it.html

### 14. VILLA FERNANDO
- **id:** `d929b815-f0bf-4bda-a5ac-96fb9e2ac4de`
- **source:** onboarding
- **slug:** `villa-fernando-castagnole-delle-lanze`
- **città:** Castagnole delle Lanze
- **indirizzo:** Via Val Guarena, 6, 14054 Castagnole delle Lanze AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fernando-castagnole-delle-lanze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15423044326348153887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fernando-castagnole-delle-lanze.it.html

### 15. B&B La Vite e l'Ulivo
- **id:** `31161fa0-5415-4add-8d0e-f97fd6fa1826`
- **source:** onboarding
- **slug:** `b-b-la-vite-e-l-ulivo-castagnole-monferrato`
- **città:** Castagnole Monferrato
- **indirizzo:** Via S. Secondo, 33, 14030 Castagnole Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vite-e-l-ulivo-castagnole-monferrato
- **sito:** https://elifrecommends.eu/cascina-spazio-indaco-italy
- **Google Maps:** https://maps.google.com/?cid=4880268335801135922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vite-e-l-ulivo-castagnole-monferrato.it.html

### 16. La Culla di Bacco
- **id:** `7da11f0b-13f4-42ea-acba-ef43ad2c9e7c`
- **source:** onboarding
- **slug:** `la-culla-di-bacco-castagnole-monferrato`
- **città:** Castagnole Monferrato
- **indirizzo:** Via Garibaldi, 6, 14030 Castagnole Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-culla-di-bacco-castagnole-monferrato
- **sito:** http://www.laculladibacco.it/
- **Google Maps:** https://maps.google.com/?cid=6215822872323604043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-culla-di-bacco-castagnole-monferrato.it.html

### 17. B&B Edera
- **id:** `32e9ba3b-b86a-4d1f-a747-fc4b10cf86f6`
- **source:** onboarding
- **slug:** `b-b-edera-castagnole-piemonte`
- **città:** Castagnole Piemonte
- **indirizzo:** Via Garibaldi, 27, 10060 Castagnole Piemonte TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-edera-castagnole-piemonte
- **sito:** https://www.bbedera.com/
- **Google Maps:** https://maps.google.com/?cid=11082575453527023637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-edera-castagnole-piemonte.it.html

### 18. B&B La Colinesse
- **id:** `f6038431-316d-40fb-8967-9b5926ff6df2`
- **source:** onboarding
- **slug:** `b-b-la-colinesse-castana`
- **città:** Castana
- **indirizzo:** Frazione Casa del Moro, 13, 27040 Montù Beccaria PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-colinesse-castana
- **sito:** https://bb-la-colinesse.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=9752131518422897137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-colinesse-castana.it.html

### 19. B&B DEL CORSO
- **id:** `04c2fe87-046b-4866-9f95-a4a8d89b7d27`
- **source:** onboarding
- **slug:** `b-b-del-corso-castano-primo`
- **città:** Castano Primo
- **indirizzo:** Corso Martiri Patrioti, 39, 20022 Castano Primo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-corso-castano-primo
- **sito:** https://www.bbdelcorsocastano.com/
- **Google Maps:** https://maps.google.com/?cid=8710677770164481634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-corso-castano-primo.it.html

### 20. Bed&Breakfast Milano Malpensa 1
- **id:** `38da9566-e0cb-4590-9817-40cc4b4843e3`
- **source:** onboarding
- **slug:** `bed-breakfast-milano-malpensa-1-bellinzago-novarese`
- **città:** Castano Primo
- **indirizzo:** Via Lonate Pozzolo, 1, 20022 Castano Primo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-milano-malpensa-1-bellinzago-novarese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4753664925786397011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-milano-malpensa-1-bellinzago-novarese.it.html

### 21. VILLORESI ROOMS
- **id:** `cf826faf-1fa0-4bd2-b210-1b2bf1d6dac3`
- **source:** onboarding
- **slug:** `villoresi-rooms-castano-primo`
- **città:** Castano Primo
- **indirizzo:** Via Gallarate, 14/16, 20022 Castano Primo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villoresi-rooms-castano-primo
- **sito:** https://villoresirooms.com/
- **Google Maps:** https://maps.google.com/?cid=422237574063836534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villoresi-rooms-castano-primo.it.html

### 22. Agriturismo Cascina Angelina
- **id:** `e7e1019a-d16a-4e2a-94a9-08926cf63809`
- **source:** onboarding
- **slug:** `agriturismo-cascina-angelina-casteggio`
- **città:** Casteggio
- **indirizzo:** Str. Madonna, 87, 27045 Casteggio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-angelina-casteggio
- **sito:** http://aziendagricolarovatti.com/
- **Google Maps:** https://maps.google.com/?cid=5962130657523742692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-angelina-casteggio.it.html

### 23. Agriturismo Il Biancospino
- **id:** `7fa584f8-0c0b-432c-8176-9b4541b1e8e0`
- **source:** onboarding
- **slug:** `agriturismo-il-biancospino-casteggio`
- **città:** Casteggio
- **indirizzo:** Via S. Biagio, 32, 27045 Casteggio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-biancospino-casteggio
- **sito:** http://www.ilbiancospino.it/
- **Google Maps:** https://maps.google.com/?cid=5504789240142373314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-biancospino-casteggio.it.html

### 24. B&B La Madonnina Chalet
- **id:** `543507ed-c350-4f14-b22d-8b0410c93ebb`
- **source:** onboarding
- **slug:** `b-b-la-madonnina-chalet-casteggio`
- **città:** Casteggio
- **indirizzo:** Str. Madonna, 27, 27045 Casteggio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-madonnina-chalet-casteggio
- **sito:** https://bblamadonninachalet.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=16638444981158066455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-madonnina-chalet-casteggio.it.html

### 25. B&B Oltrepo di Albertini Gloria
- **id:** `05c948d9-b29d-4dc3-89c7-1a0fa3c77b0b`
- **source:** onboarding
- **slug:** `b-b-oltrepo-di-albertini-gloria-casteggio`
- **città:** Casteggio
- **indirizzo:** Via Emilia, 27045 Casteggio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oltrepo-di-albertini-gloria-casteggio
- **sito:** http://www.beboltrepo.it/
- **Google Maps:** https://maps.google.com/?cid=14980714930213990551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oltrepo-di-albertini-gloria-casteggio.it.html

### 26. B&B REGINETTA
- **id:** `d0517447-a34f-403c-b4b5-ae6f64ae1baa`
- **source:** onboarding
- **slug:** `b-b-reginetta-casteggio`
- **città:** Casteggio
- **indirizzo:** Via Alessandro Manzoni, 154, 27045 Casteggio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-reginetta-casteggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5075293055033423335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-reginetta-casteggio.it.html

### 27. Hotel Euro
- **id:** `19b31d0a-d2e9-4b27-b530-86565cb99058`
- **source:** onboarding
- **slug:** `hotel-euro-castegnato`
- **città:** Castegnato
- **indirizzo:** Via Padana Superiore, 60, 25045 Castegnato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-euro-castegnato
- **sito:** http://www.hoteleurocastegnato.it/
- **Google Maps:** https://maps.google.com/?cid=12838732856251834592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-euro-castegnato.it.html

### 28. B&B al Doremi
- **id:** `f8b556a3-e8fe-44d6-8b1b-943e8ca7f185`
- **source:** onboarding
- **slug:** `b-b-al-doremi-castegnero`
- **città:** Castegnero
- **indirizzo:** Via Brigata Cadore, 53, 36020 Castegnero VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-doremi-castegnero
- **sito:** http://www.bbaldoremi.it/
- **Google Maps:** https://maps.google.com/?cid=17698650801528942354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-doremi-castegnero.it.html

### 29. B&B Serra
- **id:** `ac673cc5-f10d-4733-8d53-e0c8c4e1707f`
- **source:** onboarding
- **slug:** `b-b-serra-castel-bolognese`
- **città:** Castel Bolognese
- **indirizzo:** Via Serra, 3295, 48014 Castel Bolognese RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-serra-castel-bolognese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11258595027642960889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-serra-castel-bolognese.it.html

### 30. Hotel Edelweiss Mantova
- **id:** `86453de9-5948-4709-a6b4-57229530c352`
- **source:** onboarding
- **slug:** `hotel-edelweiss-mantova-bovolone`
- **città:** Castel d'Ario
- **indirizzo:** Via Roma, 109, 46033 Castel d'Ario MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-edelweiss-mantova-bovolone
- **sito:** http://www.hoteledelweissmantova.com/#/(beddy:home)
- **Google Maps:** https://maps.google.com/?cid=14087371970164922519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-edelweiss-mantova-bovolone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
