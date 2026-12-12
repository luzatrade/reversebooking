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

## Batch 204 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. hotel Imperiale Real Palace
- **id:** `91929381-b792-4731-b3b3-d78318b2ce1f`
- **source:** onboarding
- **slug:** `hotel-imperiale-real-palace-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Nazionale Passanti, 1, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-imperiale-real-palace-boscoreale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15087943665087320395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-imperiale-real-palace-boscoreale.it.html

### 2. Hotel la Fenice
- **id:** `ed06ba17-b212-4064-ade4-df8fd40ba6e2`
- **source:** onboarding
- **slug:** `hotel-la-fenice-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Passanti Flocco, 630, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fenice-boscoreale
- **sito:** https://www.hotellafenice.org/
- **Google Maps:** https://maps.google.com/?cid=16234115862256765666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fenice-boscoreale.it.html

### 3. Hotel Villa Silvana
- **id:** `ac938cdb-9b1c-411d-80ca-44993c7494e6`
- **source:** onboarding
- **slug:** `hotel-villa-silvana-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Nicola de Prisco, 15, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-silvana-boscoreale
- **sito:** https://hotel-villa-silvana.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13239413419164898398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-silvana-boscoreale.it.html

### 4. Torre Merlata
- **id:** `1385f416-c446-4cdd-b989-16e5eb1494a7`
- **source:** onboarding
- **slug:** `torre-merlata-boscoreale`
- **città:** Boscoreale
- **indirizzo:** Via Panoramica, 1, 80041 Boscoreale NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-merlata-boscoreale
- **sito:** http://www.torremerlata.com/
- **Google Maps:** https://maps.google.com/?cid=12147209356706798817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-merlata-boscoreale.it.html

### 5. B&B Villa Teresa - Boscotrecase
- **id:** `02977f0e-d4f1-47b8-bdd3-53c5506a8735`
- **source:** onboarding
- **slug:** `b-b-villa-teresa-boscotrecase-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Casavitelli, 222, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-teresa-boscotrecase-boscotrecase
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5507381693020524720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-teresa-boscotrecase-boscotrecase.it.html

### 6. Borgo Alto - Bed and Breakfast
- **id:** `66a3d1bf-ba5e-4499-9f94-b6ea1659a7cd`
- **source:** onboarding
- **slug:** `borgo-alto-bed-and-breakfast-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Tufano, 2, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-alto-bed-and-breakfast-boscotrecase
- **sito:** https://www.borgoaltobedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=17366707828496774041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-alto-bed-and-breakfast-boscotrecase.it.html

### 7. Bosco Mattavona b&b
- **id:** `c52a2251-1101-47f0-a6c1-30924f2ec0b4`
- **source:** onboarding
- **slug:** `bosco-mattavona-b-b-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Cifelli, 2B, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosco-mattavona-b-b-boscotrecase
- **sito:** http://www.boscomattavona.it/
- **Google Maps:** https://maps.google.com/?cid=9737059633922927898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosco-mattavona-b-b-boscotrecase.it.html

### 8. Hotel Pacha Mama
- **id:** `6d5f7efe-cb66-45e5-940f-4b1ec8df4fb4`
- **source:** onboarding
- **slug:** `hotel-pacha-mama-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Panoramica, 26, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pacha-mama-boscotrecase
- **sito:** https://www.pachamamarelais.com/
- **Google Maps:** https://maps.google.com/?cid=6317284406611085077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pacha-mama-boscotrecase.it.html

### 9. Hotel Sirio
- **id:** `834d5c34-0178-4b35-8283-88a73b63c15e`
- **source:** onboarding
- **slug:** `hotel-sirio-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Cifelli, Traversa rendine, 40, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sirio-boscotrecase
- **sito:** https://hotel-sirio.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4169102419599178887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sirio-boscotrecase.it.html

### 10. Napul'è B&B
- **id:** `a451478b-92ae-4139-b852-d727964ee4ef`
- **source:** onboarding
- **slug:** `napul-e-b-b-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Mortaio, 36, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/napul-e-b-b-boscotrecase
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14537695222044166952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/napul-e-b-b-boscotrecase.it.html

### 11. Palazzo d'Amaro Historical Residence
- **id:** `7a5cb63a-1eb4-4a07-822e-612a4b919c4c`
- **source:** onboarding
- **slug:** `palazzo-d-amaro-historical-residence-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Carlo Alberto, 74, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-d-amaro-historical-residence-boscotrecase
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3144274989026297852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-d-amaro-historical-residence-boscotrecase.it.html

### 12. Slopes Suites and Spa
- **id:** `f0896086-249a-467f-88f8-03a25e042639`
- **source:** onboarding
- **slug:** `slopes-suites-and-spa-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via G. Matteotti, 35, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/slopes-suites-and-spa-boscotrecase
- **sito:** https://slopes-suites-and-spa.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=2792845362808179699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/slopes-suites-and-spa-boscotrecase.it.html

### 13. Vesuvio Inn Bed & Wine Experience
- **id:** `961689a8-c64a-4ef3-a6d0-988f13accdd7`
- **source:** onboarding
- **slug:** `vesuvio-inn-bed-wine-experience-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** ex complesso Giara, Via Panoramica, 6, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vesuvio-inn-bed-wine-experience-boscotrecase
- **sito:** http://www.vesuvioinn.it/
- **Google Maps:** https://maps.google.com/?cid=14879553141477912989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vesuvio-inn-bed-wine-experience-boscotrecase.it.html

### 14. Villa Delle Rose
- **id:** `ef4bdfe2-563c-4d0a-9d4b-42cdf2be420a`
- **source:** onboarding
- **slug:** `villa-delle-rose-boscotrecase`
- **città:** Boscotrecase
- **indirizzo:** Via Ugo Foscolo, 7, 80042 Boscotrecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-rose-boscotrecase
- **sito:** https://thetravelstay.com/villa-delle-rose-boscotrecase1-italy
- **Google Maps:** https://maps.google.com/?cid=6223342873454938847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-rose-boscotrecase.it.html

### 15. Borgo Robinie
- **id:** `2fb5c20d-b735-476e-8cca-48e94fad4d7e`
- **source:** onboarding
- **slug:** `borgo-robinie-bosia`
- **città:** Bosia
- **indirizzo:** 12050 Bosia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-robinie-bosia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=751601702479703563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-robinie-bosia.it.html

### 16. Cit Ni
- **id:** `9ef80d7b-38fd-495c-9e57-fbe3c6998760`
- **source:** onboarding
- **slug:** `cit-ni-bosia`
- **città:** Bosia
- **indirizzo:** SP31, 62, 12050 Bosia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cit-ni-bosia
- **sito:** http://www.citnibandb.com/
- **Google Maps:** https://maps.google.com/?cid=18268926143665033362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cit-ni-bosia.it.html

### 17. Yurte In Langa
- **id:** `bc0459d7-06d7-4ca8-ac12-705af902f94f`
- **source:** onboarding
- **slug:** `yurte-in-langa-bosia`
- **città:** Bosia
- **indirizzo:** Via Castino, 1, 12050 Bosia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yurte-in-langa-bosia
- **sito:** http://www.yurteinlanga.it/
- **Google Maps:** https://maps.google.com/?cid=8971055209700790287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yurte-in-langa-bosia.it.html

### 18. B&B A Casa di Alice
- **id:** `97f40f7c-67cb-427c-ba80-ca0089ce3402`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-alice-bosio`
- **città:** Bosio
- **indirizzo:** Via Regina Margherita, 35, 15060 Bosio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-alice-bosio
- **sito:** http://bbacasa.wix.com/bbacasadialice
- **Google Maps:** https://maps.google.com/?cid=15376831252390504308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-alice-bosio.it.html

### 19. Azienda Agricola Il Campo Di Corti Alberto E Tiziano Snc
- **id:** `3657c1b0-0869-47e4-9f3a-52d3ca07eab4`
- **source:** onboarding
- **slug:** `azienda-agricola-il-campo-di-corti-alberto-e-tiz-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** Via Don Luigi Monza, 123, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-il-campo-di-corti-alberto-e-tiz-bosisio-parini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7706386977680928513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-il-campo-di-corti-alberto-e-tiz-bosisio-parini.it.html

### 20. IL MONOLOCALE
- **id:** `5c21b6c5-d84d-461e-b1bc-2dad16f58eae`
- **source:** onboarding
- **slug:** `il-monolocale-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** Via Sant'Ambrogio, 38B, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-monolocale-bosisio-parini
- **sito:** https://airbnb.com/h/ilmonolocale
- **Google Maps:** https://maps.google.com/?cid=1752923713728002220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-monolocale-bosisio-parini.it.html

### 21. Il Portico del Conte
- **id:** `d5ffb3ce-7a9c-40b0-8baf-d98526c1d220`
- **source:** onboarding
- **slug:** `il-portico-del-conte-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** via Giorgio Giulini, 4, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portico-del-conte-bosisio-parini
- **sito:** https://alisastraveltips.com/b-amp-b-il-portico-del-conte-bosisio-parini1-italy
- **Google Maps:** https://maps.google.com/?cid=9300513965507796872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portico-del-conte-bosisio-parini.it.html

### 22. La casa al lago
- **id:** `d501a688-75dd-4ad7-ab92-c6d59caa29df`
- **source:** onboarding
- **slug:** `la-casa-al-lago-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** Via Sant'Ambrogio, 38A, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-al-lago-bosisio-parini
- **sito:** http://airbnb.com/h/homelake
- **Google Maps:** https://maps.google.com/?cid=245875140223625772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-al-lago-bosisio-parini.it.html

### 23. Parcheggio
- **id:** `2eb2aae9-a8ca-4398-834f-3e6cdd9d144c`
- **source:** onboarding
- **slug:** `parcheggio-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** Via Caminanz, 3c, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parcheggio-bosisio-parini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=705131136761708326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parcheggio-bosisio-parini.it.html

### 24. Parini Hotel
- **id:** `d54ef809-f584-42de-8cc3-659060a27ea8`
- **source:** onboarding
- **slug:** `parini-hotel-bosisio-parini`
- **città:** Bosisio Parini
- **indirizzo:** Piazza Ospedale, 4, 23842 Bosisio Parini LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parini-hotel-bosisio-parini
- **sito:** http://www.parinihotel.it/
- **Google Maps:** https://maps.google.com/?cid=7185950676434158509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parini-hotel-bosisio-parini.it.html

### 25. Piccolo Bacco Dei Quaroni di Tommaso Cavalli
- **id:** `4c95d7a0-e56f-4b5b-bb02-fd1aac1bcea0`
- **source:** onboarding
- **slug:** `piccolo-bacco-dei-quaroni-di-tommaso-cavalli-bosnasco`
- **città:** Bosnasco
- **indirizzo:** 29, Frazione, 27040 Costa Montefedele PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-bacco-dei-quaroni-di-tommaso-cavalli-bosnasco
- **sito:** https://www.piccolobaccodeiquaroni.it/
- **Google Maps:** https://maps.google.com/?cid=9920896287702928659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-bacco-dei-quaroni-di-tommaso-cavalli-bosnasco.it.html

### 26. Al Milano Hotel, Ristorante & Pizzeria
- **id:** `4c025a97-311d-4120-810e-8dfee1bd5eb3`
- **source:** onboarding
- **slug:** `al-milano-hotel-ristorante-pizzeria-bossico`
- **città:** Bossico
- **indirizzo:** Via Capitano Giovanni Rodari, 5, 24060 Bossico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-milano-hotel-ristorante-pizzeria-bossico
- **sito:** http://www.hotelalmilano.com/
- **Google Maps:** https://maps.google.com/?cid=14895035815598405344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-milano-hotel-ristorante-pizzeria-bossico.it.html

### 27. Bar Colombina
- **id:** `93792bf2-48e5-427c-9e67-54363e64e34f`
- **source:** onboarding
- **slug:** `bar-colombina-bossico`
- **città:** Bossico
- **indirizzo:** Via Locatelli, 21, 24060 Bossico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-colombina-bossico
- **sito:** http://www.trattoriacolombina.com/
- **Google Maps:** https://maps.google.com/?cid=7313713526488928369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-colombina-bossico.it.html

### 28. Hotel Miralago Ristorante
- **id:** `647c3110-6c36-4bbd-b924-0f21080aaf6e`
- **source:** onboarding
- **slug:** `hotel-miralago-ristorante-bossico`
- **città:** Bossico
- **indirizzo:** Via IV Novembre, 12, 24060 Bossico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miralago-ristorante-bossico
- **sito:** http://www.hotel-miralago.com/
- **Google Maps:** https://maps.google.com/?cid=7871798597045910571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miralago-ristorante-bossico.it.html

### 29. The Secret Suite
- **id:** `0b7fc497-fd7f-4d2f-9643-c75f8b526b99`
- **source:** onboarding
- **slug:** `the-secret-suite-bossico`
- **città:** Bossico
- **indirizzo:** Via Nazionale, 2975, 24060 Ranzanico Lago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-secret-suite-bossico
- **sito:** https://www.thesecretsuite.it/
- **Google Maps:** https://maps.google.com/?cid=976015763114483820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-secret-suite-bossico.it.html

### 30. Casavecchia Bed & Breakfast - Azienda agricola, laboratorio di nocciole, fattoria didattica
- **id:** `df9fa153-d316-47b8-94a1-0acfc01b7089`
- **source:** onboarding
- **slug:** `casavecchia-bed-breakfast-azienda-agricola-labor-bossolasco`
- **città:** Bossolasco
- **indirizzo:** Via Ave, 12060 Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casavecchia-bed-breakfast-azienda-agricola-labor-bossolasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=137776530273028678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casavecchia-bed-breakfast-azienda-agricola-labor-bossolasco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
