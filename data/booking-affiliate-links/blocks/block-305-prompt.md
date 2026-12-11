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

## Batch 305 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B All'infinito
- **id:** `b7bac8da-238a-4852-9bef-0fe80338759a`
- **source:** onboarding
- **slug:** `b-b-all-infinito-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Fernando Bicchi, 1/Int. 5, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-all-infinito-carmignano
- **sito:** https://www.booking.com/hotel/it/b-amp-b-all-39-infinito.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=1448021490278945359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-all-infinito-carmignano.it.html

### 2. B&B La Casa di Otello
- **id:** `ce4ae838-b1d9-4af9-98c7-8fbd230c151c`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-otello-agliana`
- **città:** Carmignano
- **indirizzo:** Via Froccina, 2, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-otello-agliana
- **sito:** http://la-casa-di-otello.com.es//
- **Google Maps:** https://maps.google.com/?cid=2791605446247641610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-otello-agliana.it.html

### 3. B&B La Rocca
- **id:** `3e9925ac-d888-4350-a689-96cfc763aa00`
- **source:** onboarding
- **slug:** `b-b-la-rocca-carmignano`
- **città:** Carmignano
- **indirizzo:** Via del Castello, 24, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rocca-carmignano
- **sito:** http://bnb-larocca.com/
- **Google Maps:** https://maps.google.com/?cid=4159680388975615432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rocca-carmignano.it.html

### 4. BB "Al 21"
- **id:** `25b23255-f82d-4018-b1bc-2cf1fae89362`
- **source:** onboarding
- **slug:** `bb-al-21-carmignano`
- **città:** Carmignano
- **indirizzo:** Piazza Giacomo Matteotti, 21, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-al-21-carmignano
- **sito:** http://www.hotelvillasanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=3700040156919972332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-al-21-carmignano.it.html

### 5. Hotel Villa S. Michele
- **id:** `562ea747-d634-4da9-8c9a-ca54556ce50b`
- **source:** onboarding
- **slug:** `hotel-villa-s-michele-carmignano`
- **città:** Carmignano
- **indirizzo:** Piazza Giacomo Matteotti, 14, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-s-michele-carmignano
- **sito:** https://www.hotelvillasanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=18216780175350392984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-s-michele-carmignano.it.html

### 6. Hotel Zenit
- **id:** `ce1894cf-74f8-4b4d-8003-a485ff8a729a`
- **source:** onboarding
- **slug:** `hotel-zenit-bolzano-vicentino`
- **città:** Carmignano
- **indirizzo:** P.za del Popolo, 16, 35010 Carmignano di Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zenit-bolzano-vicentino
- **sito:** http://www.hotelzenit.it/
- **Google Maps:** https://maps.google.com/?cid=16231204680412751942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zenit-bolzano-vicentino.it.html

### 7. La collina degli olivi
- **id:** `133f25a9-d673-466c-b8dd-57258b956b05`
- **source:** onboarding
- **slug:** `la-collina-degli-olivi-carmignano`
- **città:** Carmignano
- **indirizzo:** Via della Petraia, N.4, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-degli-olivi-carmignano
- **sito:** https://www.hotelitalian.com/la-collina-degli-olivi/
- **Google Maps:** https://maps.google.com/?cid=4573159823229118480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-degli-olivi-carmignano.it.html

### 8. Matana B&B
- **id:** `260428bd-dea1-4e0a-b594-496856582800`
- **source:** onboarding
- **slug:** `matana-b-b-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Valle, 9, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/matana-b-b-carmignano
- **sito:** http://www.matana-bb.it/
- **Google Maps:** https://maps.google.com/?cid=13689907945745564630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/matana-b-b-carmignano.it.html

### 9. Podere Sanlorenzo
- **id:** `6250cde2-d0ee-4bb1-a1df-bebb1dbadab6`
- **source:** onboarding
- **slug:** `podere-sanlorenzo-carmignano`
- **città:** Carmignano
- **indirizzo:** Via Malinoci, 36, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-sanlorenzo-carmignano
- **sito:** https://mariarecommends.eu/podere-sanlorenzo-italy
- **Google Maps:** https://maps.google.com/?cid=11291414186897918760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-sanlorenzo-carmignano.it.html

### 10. Relais Colline San Biagio
- **id:** `9b14ddee-425c-466f-a669-59f6d060d66b`
- **source:** onboarding
- **slug:** `relais-colline-san-biagio-carmignano`
- **città:** Carmignano
- **indirizzo:** Via S. Biagio, 6, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-colline-san-biagio-carmignano
- **sito:** https://www.collinesanbiagio.it/
- **Google Maps:** https://maps.google.com/?cid=6611508319702245452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-colline-san-biagio-carmignano.it.html

### 11. Villa la Malva
- **id:** `78f02896-8dd2-4858-80e3-fd140536fc54`
- **source:** onboarding
- **slug:** `villa-la-malva-capraia-e-limite`
- **città:** Carmignano
- **indirizzo:** Via Fratelli Buricchi, 35, 59015 Carmignano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-malva-capraia-e-limite
- **sito:** http://www.villalamalva.it/
- **Google Maps:** https://maps.google.com/?cid=18156150070989317174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-malva-capraia-e-limite.it.html

### 12. Primula House b&b
- **id:** `1548a105-ce3a-412f-862f-9552c5c06483`
- **source:** onboarding
- **slug:** `primula-house-b-b-carmignano-di-brenta`
- **città:** Carmignano di Brenta
- **indirizzo:** Via Ronchi Vecchia, 3, 35010 Carmignano di Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/primula-house-b-b-carmignano-di-brenta
- **sito:** https://www.primulagroup.com/
- **Google Maps:** https://maps.google.com/?cid=10082009454794347854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/primula-house-b-b-carmignano-di-brenta.it.html

### 13. VILLA SOLARIS Hotel & Residence
- **id:** `a4493b8e-cc4a-473b-802c-2a49dc166add`
- **source:** onboarding
- **slug:** `villa-solaris-hotel-residence-carmignano-di-brenta`
- **città:** Carmignano di Brenta
- **indirizzo:** Via S. Pio X, 5, 36056 Belvedere VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-solaris-hotel-residence-carmignano-di-brenta
- **sito:** http://www.villasolaris.it/
- **Google Maps:** https://maps.google.com/?cid=5634255505363134017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-solaris-hotel-residence-carmignano-di-brenta.it.html

### 14. B&B Villa Ida
- **id:** `77b7b086-2ed8-4277-97b6-659568dce807`
- **source:** onboarding
- **slug:** `b-b-villa-ida-carnago`
- **città:** Carnago
- **indirizzo:** Via Vittorio Veneto, 21, 21040 Carnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-ida-carnago
- **sito:** http://www.villaida.eu/
- **Google Maps:** https://maps.google.com/?cid=6232635969422680523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-ida-carnago.it.html

### 15. B&B Da Pinetta
- **id:** `1decdd19-c979-40e3-bd14-303ed7a10b43`
- **source:** onboarding
- **slug:** `b-b-da-pinetta-carnate`
- **città:** Carnate
- **indirizzo:** Via Giancarlo Sala, 4, 23897 Viganò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-pinetta-carnate
- **sito:** https://www.bed-and-breakfast.it/it/lombardia/dapinetta-vigano/38606
- **Google Maps:** https://maps.google.com/?cid=15189564765175799692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-pinetta-carnate.it.html

### 16. Residenza Alla Stazione Di Claudia Sas
- **id:** `8110628b-b4c9-406a-a69e-58bad675633e`
- **source:** onboarding
- **slug:** `residenza-alla-stazione-di-claudia-sas-carnate`
- **città:** Carnate
- **indirizzo:** Via Roma, 27, 20866 Carnate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-alla-stazione-di-claudia-sas-carnate
- **sito:** http://www.residenceallastazione.it/
- **Google Maps:** https://maps.google.com/?cid=2950957490729591969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-alla-stazione-di-claudia-sas-carnate.it.html

### 17. Ad Hoc Bed & Breakfast San Paolo D'Argon
- **id:** `55bb0784-cf24-481e-a124-320d87649829`
- **source:** onboarding
- **slug:** `ad-hoc-bed-breakfast-san-paolo-d-argon-carobbio-degli-angeli`
- **città:** Carobbio degli Angeli
- **indirizzo:** Via Sarnico, 3A, 24060 Tri Plok BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ad-hoc-bed-breakfast-san-paolo-d-argon-carobbio-degli-angeli
- **sito:** http://www.adhocbb.it/
- **Google Maps:** https://maps.google.com/?cid=6974342593457325455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ad-hoc-bed-breakfast-san-paolo-d-argon-carobbio-degli-angeli.it.html

### 18. Castello degli Angeli
- **id:** `c93a2d3f-7ca9-4e83-b39b-25fef4463236`
- **source:** onboarding
- **slug:** `castello-degli-angeli-carobbio-degli-angeli`
- **città:** Carobbio degli Angeli
- **indirizzo:** Via Scalette, 24060 Carobbio degli Angeli BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-degli-angeli-carobbio-degli-angeli
- **sito:** http://www.castellodegliangeli.com/
- **Google Maps:** https://maps.google.com/?cid=12227270016107798179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-degli-angeli-carobbio-degli-angeli.it.html

### 19. Relais In Charme Castello Degli Angeli
- **id:** `d54e8f00-db85-483f-80ae-2f026b146f28`
- **source:** onboarding
- **slug:** `relais-in-charme-castello-degli-angeli-carobbio-degli-angeli`
- **città:** Carobbio degli Angeli
- **indirizzo:** Via Scalette, 6, 24060 Carobbio degli Angeli BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-in-charme-castello-degli-angeli-carobbio-degli-angeli
- **sito:** http://www.castellodegliangeli.com/
- **Google Maps:** https://maps.google.com/?cid=6297898526283908402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-in-charme-castello-degli-angeli-carobbio-degli-angeli.it.html

### 20. Resort degli Angeli
- **id:** `a2cefb9f-a63a-4954-a322-25e6195ee616`
- **source:** onboarding
- **slug:** `resort-degli-angeli-carobbio-degli-angeli`
- **città:** Carobbio degli Angeli
- **indirizzo:** Via Alessandro Manzoni, 5, 24060 Carobbio degli Angeli BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-degli-angeli-carobbio-degli-angeli
- **sito:** http://www.resortdegliangeli.it/
- **Google Maps:** https://maps.google.com/?cid=12881117963407272398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-degli-angeli-carobbio-degli-angeli.it.html

### 21. Tetto Verde
- **id:** `ba36ab2a-1265-4492-8ffe-bfe90885506e`
- **source:** onboarding
- **slug:** `tetto-verde-carolei`
- **città:** Carolei
- **indirizzo:** Via iove, 4, 87030 Carolei CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tetto-verde-carolei
- **sito:** https://www.iltettoverde.it/
- **Google Maps:** https://maps.google.com/?cid=18337111852983088955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tetto-verde-carolei.it.html

### 22. Albergo Carona
- **id:** `496ed812-8f84-4cd1-b6ef-67a5744c3447`
- **source:** onboarding
- **slug:** `albergo-carona-carona`
- **città:** Carona
- **indirizzo:** Via Angelo Bianchi, 22, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-carona-carona
- **sito:** https://albergoristorantecarona.it/
- **Google Maps:** https://maps.google.com/?cid=12621296920334141449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-carona-carona.it.html

### 23. B&B Campo Base
- **id:** `d8153c34-484c-4b7b-ac18-96078412e9df`
- **source:** onboarding
- **slug:** `b-b-campo-base-carona`
- **città:** Carona
- **indirizzo:** Via Carona di sotto, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campo-base-carona
- **sito:** https://bbcampobase.it/
- **Google Maps:** https://maps.google.com/?cid=4845439051925673770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campo-base-carona.it.html

### 24. L'etrange Rendez - Vous Tome 1
- **id:** `df7d4820-8cac-4af3-8ba2-830c2d5277dc`
- **source:** onboarding
- **slug:** `l-etrange-rendez-vous-tome-1-carona`
- **città:** Carona
- **indirizzo:** V. Fontana, 3, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-etrange-rendez-vous-tome-1-carona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17411652551776484456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-etrange-rendez-vous-tome-1-carona.it.html

### 25. La Locandiera Carona
- **id:** `321b84e6-27bf-4c8d-afc1-ef1b2892a7bb`
- **source:** onboarding
- **slug:** `la-locandiera-carona-carona`
- **città:** Carona
- **indirizzo:** Piazza Vittorio Veneto, 3, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locandiera-carona-carona
- **sito:** https://www.instagram.com/lalocandieracarona?igsh=d3BteXFsMGVlcW43
- **Google Maps:** https://maps.google.com/?cid=15126433196983424867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locandiera-carona-carona.it.html

### 26. Rifugio Terrerosse Nuova Gestione 2023
- **id:** `229b9124-3370-41d8-9719-6de44cd4bdaa`
- **source:** onboarding
- **slug:** `rifugio-terrerosse-nuova-gestione-2023-carona`
- **città:** Carona
- **indirizzo:** Val carisole, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-terrerosse-nuova-gestione-2023-carona
- **sito:** http://www.rifugioterrerosse.com/
- **Google Maps:** https://maps.google.com/?cid=9624608626593374785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-terrerosse-nuova-gestione-2023-carona.it.html

### 27. Villa Carona Hotel & Spa
- **id:** `26648e1e-101e-4fab-824d-09db8cccc470`
- **source:** onboarding
- **slug:** `villa-carona-hotel-spa-carona`
- **città:** Carona
- **indirizzo:** Via Pagliari, 24010 Carona BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-carona-hotel-spa-carona
- **sito:** https://hotelvillacarona.com/
- **Google Maps:** https://maps.google.com/?cid=8156657324558526566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-carona-hotel-spa-carona.it.html

### 28. Albergo Za' Maria
- **id:** `49864f8d-642b-43b0-80bf-6f0b617214ee`
- **source:** onboarding
- **slug:** `albergo-za-maria-caronia`
- **città:** Caronia
- **indirizzo:** Via Nazionale, 113, 98072 Caronia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-za-maria-caronia
- **sito:** http://www.zamaria.it/
- **Google Maps:** https://maps.google.com/?cid=6837936030846017674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-za-maria-caronia.it.html

### 29. Casa Vacanze Camastra
- **id:** `d3d369ba-b3e7-44b6-a7d2-6175a2101e99`
- **source:** onboarding
- **slug:** `casa-vacanze-camastra-caronia`
- **città:** Caronia
- **indirizzo:** Via Leonida, 37, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-camastra-caronia
- **sito:** http://www.casavacanzecamastra.it/
- **Google Maps:** https://maps.google.com/?cid=1133698265922446751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-camastra-caronia.it.html

### 30. Casa Vacanze Le Casette
- **id:** `dd6cecca-7101-4a68-b8f5-47c659842feb`
- **source:** onboarding
- **slug:** `casa-vacanze-le-casette-caronia`
- **città:** Caronia
- **indirizzo:** Via Collegio, 91-93, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-le-casette-caronia
- **sito:** https://www.casavacanzelecasette.com/
- **Google Maps:** https://maps.google.com/?cid=12012189106103693603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-le-casette-caronia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
