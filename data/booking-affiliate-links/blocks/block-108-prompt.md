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

## Batch 108 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Lookyhotel
- **id:** `aa538402-7521-428e-b5cb-83c400de1e35`
- **source:** onboarding
- **slug:** `lookyhotel-avegno`
- **città:** Avegno
- **indirizzo:** 16030 Canepa GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lookyhotel-avegno
- **sito:** https://www.lookyhotel.com/
- **Google Maps:** https://maps.google.com/?cid=14881610624467543594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lookyhotel-avegno.it.html

### 2. Trattoria Lagoscuro Albergo
- **id:** `ba9d4500-5eaf-4b2b-9360-1d0a394cef16`
- **source:** onboarding
- **slug:** `trattoria-lagoscuro-albergo-avegno`
- **città:** Avegno
- **indirizzo:** Via Antica Romana, 5, 16030 Avegno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-lagoscuro-albergo-avegno
- **sito:** http://www.lagoscuro.it/
- **Google Maps:** https://maps.google.com/?cid=7767447992357807178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-lagoscuro-albergo-avegno.it.html

### 3. un posto al sole
- **id:** `a65dacd0-635f-4df2-8b77-c2a08473aa36`
- **source:** onboarding
- **slug:** `un-posto-al-sole-avegno`
- **città:** Avegno
- **indirizzo:** Via Arbora, 2, 16030 Avegno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-posto-al-sole-avegno
- **sito:** https://fernandostraveltips.com/un-posto-al-sole-citta-metropolitana-di-genova-italy
- **Google Maps:** https://maps.google.com/?cid=11659107391565765936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-posto-al-sole-avegno.it.html

### 4. Hotel Chalet Mirabell
- **id:** `ca45e9bc-89cb-41a7-a8c8-abfadbee6263`
- **source:** onboarding
- **slug:** `hotel-chalet-mirabell-avelengo`
- **città:** Avelengo
- **indirizzo:** Via Falzeben, 112, 39010 Avelengo (BZ), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-mirabell-avelengo
- **sito:** https://www.hotel-chaletmirabell.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Chalet%20Mirabell%2046.647312%2011.22854
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-mirabell-avelengo.it.html

### 5. Albergo Feldhof
- **id:** `46f9cc2d-c9eb-4d81-ad85-9f382fd3de54`
- **source:** onboarding
- **slug:** `albergo-feldhof-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Goyenweg, 11, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-feldhof-avelengo-hafling
- **sito:** http://www.feldhof-schenna.com/
- **Google Maps:** https://maps.google.com/?cid=5479136428175355360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-feldhof-avelengo-hafling.it.html

### 6. Albergo Haflingerhof
- **id:** `62cee48b-84f2-4738-b2c2-34a91713b65a`
- **source:** onboarding
- **slug:** `albergo-haflingerhof-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Paese, 6, 39010 Avelengo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-haflingerhof-avelengo-hafling
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4701197934796078414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-haflingerhof-avelengo-hafling.it.html

### 7. Gasthof & Restaurant Moserhof
- **id:** `4b5b5898-16ad-43d7-b25f-e01d007a1b69`
- **source:** onboarding
- **slug:** `gasthof-restaurant-moserhof-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Sant Georgen, 40, 39017 San Giorgio BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-restaurant-moserhof-avelengo-hafling
- **sito:** http://www.moserhof.it/
- **Google Maps:** https://maps.google.com/?cid=2804187636061993325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-restaurant-moserhof-avelengo-hafling.it.html

### 8. Hotel Der Mesnerwirt
- **id:** `42e68958-895d-450f-94d4-6b17691b4a16`
- **source:** onboarding
- **slug:** `hotel-der-mesnerwirt-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via alla Chiesa, 2, 39010 Avelengo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-der-mesnerwirt-avelengo-hafling
- **sito:** https://www.mesnerwirt.it/
- **Google Maps:** https://maps.google.com/?cid=12379547824243684721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-der-mesnerwirt-avelengo-hafling.it.html

### 9. Hotel Garni Ehrenfels
- **id:** `d618de10-eb27-4bb5-8a18-052da490cdcb`
- **source:** onboarding
- **slug:** `hotel-garni-ehrenfels-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Sant Georgen, 31, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-ehrenfels-avelengo-hafling
- **sito:** http://www.ehrenfels.info/
- **Google Maps:** https://maps.google.com/?cid=11089358771905133627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-ehrenfels-avelengo-hafling.it.html

### 10. Hotel Kiendl
- **id:** `028fd9a5-4599-489e-8a92-f0a41e76d11c`
- **source:** onboarding
- **slug:** `hotel-kiendl-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Naifstraße, 2, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kiendl-avelengo-hafling
- **sito:** https://www.hotel-kiendl.com/?utm_source=google&utm_medium=organic&utm_campaign=MyBusinessEintragKiendl
- **Google Maps:** https://maps.google.com/?cid=13620687278445186026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kiendl-avelengo-hafling.it.html

### 11. Hotel Landhaus Innerhofer
- **id:** `54f0ea86-8d61-4d9b-a5af-de00f6a2de7e`
- **source:** onboarding
- **slug:** `hotel-landhaus-innerhofer-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Str. Vecchia, 1, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-landhaus-innerhofer-avelengo-hafling
- **sito:** http://www.innerhofer.schenna.com/
- **Google Maps:** https://maps.google.com/?cid=5258866073408312186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-landhaus-innerhofer-avelengo-hafling.it.html

### 12. Hotel Restaurant Waldbichl
- **id:** `9bb38b40-5e5c-482c-a66c-733454d38df8`
- **source:** onboarding
- **slug:** `hotel-restaurant-waldbichl-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Aschl/Eschio, 11, 39010 Verano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-waldbichl-avelengo-hafling
- **sito:** http://www.waldbichl.com/
- **Google Maps:** https://maps.google.com/?cid=7942919904765779346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-waldbichl-avelengo-hafling.it.html

### 13. Hotel Sonnenheim
- **id:** `e4743f39-8527-44e0-b158-e36b4fc22810`
- **source:** onboarding
- **slug:** `hotel-sonnenheim-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Falzeben, 63, 39010 Avelengo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sonnenheim-avelengo-hafling
- **sito:** https://www.sonnenheim.com/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness
- **Google Maps:** https://maps.google.com/?cid=13948896037756220471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sonnenheim-avelengo-hafling.it.html

### 14. Miramonti Boutique Hotel, an SLH Hotel
- **id:** `5aacf5c6-24e5-43ba-93ec-6701934c75f3`
- **source:** onboarding
- **slug:** `miramonti-boutique-hotel-an-slh-hotel-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via S. Caterina, 14, 39010 Avelengo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramonti-boutique-hotel-an-slh-hotel-avelengo-hafling
- **sito:** https://www.hotel-miramonti.com/
- **Google Maps:** https://maps.google.com/?cid=10237019211662039330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramonti-boutique-hotel-an-slh-hotel-avelengo-hafling.it.html

### 15. Pension Obertaberhof Sterne
- **id:** `2ee88959-5eff-4e30-8ea9-df26af987189`
- **source:** onboarding
- **slug:** `pension-obertaberhof-sterne-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Via Sant Georgen, 19, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-obertaberhof-sterne-avelengo-hafling
- **sito:** http://www.obertaberhof.it/
- **Google Maps:** https://maps.google.com/?cid=4428206024601843967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-obertaberhof-sterne-avelengo-hafling.it.html

### 16. Pension zum Burggräffler
- **id:** `b7f2811e-c82e-47cd-b7bf-247d8f51334c`
- **source:** onboarding
- **slug:** `pension-zum-burggraffler-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** St. Georgenstraße, 32, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-zum-burggraffler-avelengo-hafling
- **sito:** http://www.zumburggraefler.com/
- **Google Maps:** https://maps.google.com/?cid=12607923936068471382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-zum-burggraffler-avelengo-hafling.it.html

### 17. Steinerhof - Hafling - Urlaub auf den Bauernhof
- **id:** `d7c95366-c81d-4634-a255-da67a9b18b59`
- **source:** onboarding
- **slug:** `steinerhof-hafling-urlaub-auf-den-bauernhof-avelengo-hafling`
- **città:** Avelengo/Hafling
- **indirizzo:** Hinterdorferweg, 5, 39010 Avelengo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/steinerhof-hafling-urlaub-auf-den-bauernhof-avelengo-hafling
- **sito:** http://www.steinerhofhafling.it/
- **Google Maps:** https://maps.google.com/?cid=16118837294224895677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/steinerhof-hafling-urlaub-auf-den-bauernhof-avelengo-hafling.it.html

### 18. Antico Mulino Agriresort
- **id:** `cd3f7b39-59f3-4729-8835-c7925403e20d`
- **source:** onboarding
- **slug:** `antico-mulino-agriresort-avella`
- **città:** Avella
- **indirizzo:** Via dei Mulini, 24, 83021 Avella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-mulino-agriresort-avella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7304820822922823180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-mulino-agriresort-avella.it.html

### 19. B.& B. Maison Villa Vittorio
- **id:** `926e5247-4495-4291-9267-0178230ccde1`
- **source:** onboarding
- **slug:** `b-b-maison-villa-vittorio-avella`
- **città:** Avella
- **indirizzo:** Via Santo Jacopo, 7, 83021 Avella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-villa-vittorio-avella
- **sito:** https://www.maisonvillavittorio.it/
- **Google Maps:** https://maps.google.com/?cid=8423743227512443547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-villa-vittorio-avella.it.html

### 20. Villa Palma - Appartamenti per Soggiorni
- **id:** `2d4a7a51-bf77-48a4-b08e-0ddf7a842acc`
- **source:** onboarding
- **slug:** `villa-palma-appartamenti-per-soggiorni-avella`
- **città:** Avella
- **indirizzo:** Via Alcide De Gasperi, 3, 83021 Avella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-palma-appartamenti-per-soggiorni-avella
- **sito:** http://www.lavillapalma.com/
- **Google Maps:** https://maps.google.com/?cid=13008513925135244070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-palma-appartamenti-per-soggiorni-avella.it.html

### 21. Bed & Breakfast Villa Antinea
- **id:** `d7ed52e1-61fe-4e28-bf02-79ef53c3fd4f`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-antinea-avellino`
- **città:** Avellino
- **indirizzo:** Via dei Due Principati, 36, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-antinea-avellino
- **sito:** http://www.villaantinea.it/
- **Google Maps:** https://maps.google.com/?cid=7694560230020543540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-antinea-avellino.it.html

### 22. Hotel de la Ville
- **id:** `0eb88839-d2ee-4059-9098-71b907883b5d`
- **source:** onboarding
- **slug:** `hotel-de-la-ville-avellino`
- **città:** Avellino
- **indirizzo:** Via Giovanni Palatucci, 20, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-la-ville-avellino
- **sito:** http://www.hoteldelavilleavellino.it/
- **Google Maps:** https://maps.google.com/?cid=5397923466918515957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-la-ville-avellino.it.html

### 23. Il Posto Accanto
- **id:** `07b5999a-5d16-4eb8-9634-80794fc49d6f`
- **source:** onboarding
- **slug:** `il-posto-accanto-avellino`
- **città:** Avellino
- **indirizzo:** Via Brigata Avellino, 21, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-posto-accanto-avellino
- **sito:** https://ilpostoaccanto.it/
- **Google Maps:** https://maps.google.com/?cid=6217983847872498848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-posto-accanto-avellino.it.html

### 24. Latte e Letto
- **id:** `6f6d783f-cb9c-4e8e-8f71-0b8e502ca081`
- **source:** onboarding
- **slug:** `latte-e-letto-avellino`
- **città:** Avellino
- **indirizzo:** Via Antonio Gramsci, 14, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/latte-e-letto-avellino
- **sito:** https://www.latteeletto.it/
- **Google Maps:** https://maps.google.com/?cid=10819514957061926458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/latte-e-letto-avellino.it.html

### 25. Leonardo rooms
- **id:** `554f6ccc-0029-4e99-a008-329a7c1796b8`
- **source:** onboarding
- **slug:** `leonardo-rooms-avellino`
- **città:** Avellino
- **indirizzo:** Corso Europa, 56, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leonardo-rooms-avellino
- **sito:** http://www.leonardorooms.it/
- **Google Maps:** https://maps.google.com/?cid=7612066017329477757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leonardo-rooms-avellino.it.html

### 26. Liguorini House b&b in Avellino
- **id:** `9135dd56-4215-4572-949b-aff90364c23f`
- **source:** onboarding
- **slug:** `liguorini-house-b-b-in-avellino-avellino`
- **città:** Avellino
- **indirizzo:** Via Manlio Rossi Doria, 43, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liguorini-house-b-b-in-avellino-avellino
- **sito:** https://www.liguorinihouse.eu/
- **Google Maps:** https://maps.google.com/?cid=10358709958842448993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liguorini-house-b-b-in-avellino-avellino.it.html

### 27. Lungofiume Suite
- **id:** `a9d5ce0b-f2ae-41db-85ae-f3f229ab489a`
- **source:** onboarding
- **slug:** `lungofiume-suite-avellino`
- **città:** Avellino
- **indirizzo:** Via Madonna de la Salette, 17, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lungofiume-suite-avellino
- **sito:** https://www.lungofiume.it/
- **Google Maps:** https://maps.google.com/?cid=7063274065763276804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lungofiume-suite-avellino.it.html

### 28. Vea Resort Hotel
- **id:** `44107cc1-1a6d-4372-a160-9eb8045b58c0`
- **source:** onboarding
- **slug:** `vea-resort-hotel-avellino`
- **città:** Avellino
- **indirizzo:** Via S. Gerardo Maiella, 84085 Ciorani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vea-resort-hotel-avellino
- **sito:** https://www.vearesort.it/
- **Google Maps:** https://maps.google.com/?cid=4693206736461026463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vea-resort-hotel-avellino.it.html

### 29. Villa Masullo Bed & Breakfast
- **id:** `cd5e0411-caee-419f-a5c0-d2976f30a0c7`
- **source:** onboarding
- **slug:** `villa-masullo-bed-breakfast-avellino`
- **città:** Avellino
- **indirizzo:** Via Sala, 77, 83013 Torelli-torrette AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-masullo-bed-breakfast-avellino
- **sito:** http://villa-masullo.com.es/
- **Google Maps:** https://maps.google.com/?cid=9251979011757219068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-masullo-bed-breakfast-avellino.it.html

### 30. Virginia Resort & Spa
- **id:** `1e84230e-b7fd-4882-af24-942195e2f9ba`
- **source:** onboarding
- **slug:** `virginia-resort-spa-avellino`
- **città:** Avellino
- **indirizzo:** Via Rivarano, 83024 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/virginia-resort-spa-avellino
- **sito:** https://www.virginiaresort.it/
- **Google Maps:** https://maps.google.com/?cid=15510158818264559509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/virginia-resort-spa-avellino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
