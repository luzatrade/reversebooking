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

## Batch 597 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Da Zeffi
- **id:** `45a3ee6a-aa52-4be2-86c8-e1cf03a18ed1`
- **source:** onboarding
- **slug:** `agriturismo-da-zeffi-spresiano`
- **città:** Spresiano
- **indirizzo:** Via Fonfa, 32, 31027 Spresiano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-zeffi-spresiano
- **sito:** http://www.agriturismodazeffi.it/
- **Google Maps:** https://maps.google.com/?cid=10566964639463015972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-zeffi-spresiano.it.html

### 2. Hotel Spresiano
- **id:** `3b1da211-e757-4177-86e0-1c81fd474d53`
- **source:** onboarding
- **slug:** `hotel-spresiano-spresiano`
- **città:** Spresiano
- **indirizzo:** Via Giambattista Tiepolo, 10, 31027 Spresiano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spresiano-spresiano
- **sito:** http://www.hotelspresiano.it/
- **Google Maps:** https://maps.google.com/?cid=4419153152076987602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spresiano-spresiano.it.html

### 3. La Casa di Campagna
- **id:** `0ff5e0c8-c848-4eee-818d-882241613be6`
- **source:** onboarding
- **slug:** `la-casa-di-campagna-spresiano`
- **città:** Spresiano
- **indirizzo:** Via Isonzo, 31, 31027 Spresiano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-campagna-spresiano
- **sito:** http://www.lacasadicampagna.info/
- **Google Maps:** https://maps.google.com/?cid=14379289072403063952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-campagna-spresiano.it.html

### 4. Club Esse Sunbeach
- **id:** `6a0a9a1a-9cba-4146-a02a-8303ae768a40`
- **source:** onboarding
- **slug:** `club-esse-sunbeach-squillace`
- **città:** Squillace
- **indirizzo:** Via Lungomare Ulisse, 1, 88069 Squillace CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-esse-sunbeach-squillace
- **sito:** https://www.clubesse.it/strutture/hotel-sunbeach/?partner=9682&utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=16387629157502871271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-esse-sunbeach-squillace.it.html

### 5. Casa di Ca Rooms
- **id:** `5ae81489-a018-4006-a5cf-621fce8ab340`
- **source:** onboarding
- **slug:** `casa-di-ca-rooms-cesar`
- **città:** Squinzano
- **indirizzo:** Via Giacomo Matteotti, 40, 73018 Squinzano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-ca-rooms-cesar
- **sito:** https://casadica.it/
- **Google Maps:** https://maps.google.com/?cid=16072023135522899759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-ca-rooms-cesar.it.html

### 6. Hotel Fuori Città
- **id:** `d8b3eba9-76c9-4f0f-b664-f89bf0566236`
- **source:** onboarding
- **slug:** `hotel-fuori-citta-stanghella`
- **città:** Stanghella
- **indirizzo:** Via Peagna, 2, 35048 Stanghella PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fuori-citta-stanghella
- **sito:** https://www.hotelfuoricitta.it/
- **Google Maps:** https://maps.google.com/?cid=14495783261577430542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fuori-citta-stanghella.it.html

### 7. Il fienile b&b
- **id:** `c73934c0-404d-4d8d-a9d5-96b20d953055`
- **source:** onboarding
- **slug:** `il-fienile-b-b-stazzano`
- **città:** Stazzano
- **indirizzo:** Via Montespineto, 10, 15060 Stazzano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fienile-b-b-stazzano
- **sito:** https://napolit.cyou/il-fienile-yjp3go
- **Google Maps:** https://maps.google.com/?cid=7497189680134772225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fienile-b-b-stazzano.it.html

### 8. La Traversina Agriturismo di Charme
- **id:** `0be7e2f5-31f1-49f7-a172-99c4f964f5e0`
- **source:** onboarding
- **slug:** `la-traversina-agriturismo-di-charme-stazzano`
- **città:** Stazzano
- **indirizzo:** La Traversina Agriturismo di Charme 109, 15060 Stazzano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-traversina-agriturismo-di-charme-stazzano
- **sito:** http://it.latraversina.com/
- **Google Maps:** https://maps.google.com/?cid=13165263318577498693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-traversina-agriturismo-di-charme-stazzano.it.html

### 9. Vital Hotel Flora
- **id:** `c353f79e-bb37-4717-bda6-f830415dc45f`
- **source:** onboarding
- **slug:** `vital-hotel-flora-stenico`
- **città:** Stenico
- **indirizzo:** Località Maso da Pont, 1, 38070 Stenico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vital-hotel-flora-stenico
- **sito:** http://www.hotelfloracomano.it/
- **Google Maps:** https://maps.google.com/?cid=2149138758694659504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vital-hotel-flora-stenico.it.html

### 10. Grand Hotel Del Parco
- **id:** `9bbcd6ee-033e-40d8-b59c-638185368a07`
- **source:** onboarding
- **slug:** `grand-hotel-del-parco-stezzano`
- **città:** Stezzano
- **indirizzo:** Via Galeno, 8/14, 24040 Stezzano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-del-parco-stezzano
- **sito:** https://grandhoteldelparco.com/
- **Google Maps:** https://maps.google.com/?cid=6858144520303573469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-del-parco-stezzano.it.html

### 11. Hotel Albi
- **id:** `2c67e51f-9708-4046-b6af-dfc500fa6281`
- **source:** onboarding
- **slug:** `hotel-albi-stezzano`
- **città:** Stezzano
- **indirizzo:** Via Conte Pino Zanchi, 2, 24040 Stezzano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albi-stezzano
- **sito:** https://www.hotelalbi.it/
- **Google Maps:** https://maps.google.com/?cid=12370015142668910019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albi-stezzano.it.html

### 12. Mercure Bergamo Aeroporto
- **id:** `8dbcd557-1362-4fbe-bafc-2bd68edd5888`
- **source:** onboarding
- **slug:** `mercure-bergamo-aeroporto-stezzano`
- **città:** Stezzano
- **indirizzo:** Via Boito, 12, 24040 Stezzano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mercure-bergamo-aeroporto-stezzano
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=8894&merchantid=seo-maps-IT-8894&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=844458673377069750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mercure-bergamo-aeroporto-stezzano.it.html

### 13. Hotel Antico Pastificio Sarubbi
- **id:** `29d88d59-427d-4e35-b9df-194d2e95e3e2`
- **source:** onboarding
- **slug:** `hotel-antico-pastificio-sarubbi-stigliano`
- **città:** Stigliano
- **indirizzo:** Via Roma, 107, 75018 Stigliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antico-pastificio-sarubbi-stigliano
- **sito:** https://hotel.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9793712235998018071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antico-pastificio-sarubbi-stigliano.it.html

### 14. Hotel Mariano
- **id:** `70ffbd31-02ef-48e0-83a1-f1c95b453060`
- **source:** onboarding
- **slug:** `hotel-mariano-stigliano`
- **città:** Stigliano
- **indirizzo:** Via principe di Napoli, 65, 75018 Stigliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mariano-stigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=872785902782227858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mariano-stigliano.it.html

### 15. B&B Palazzo Stillitano
- **id:** `e89ddfaa-d0a1-47d1-ac8f-9b8d40530b24`
- **source:** onboarding
- **slug:** `b-b-palazzo-stillitano-stilo`
- **città:** Stilo
- **indirizzo:** Via XXI Aprile, 18, 89049 Stilo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-stillitano-stilo
- **sito:** https://m.facebook.com/profile.php?id=745298075588252
- **Google Maps:** https://maps.google.com/?cid=13833894050328859215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-stillitano-stilo.it.html

### 16. B&B Piccola Dimora Villa Candido
- **id:** `4f564888-e25b-4ba9-ba3e-038604613e05`
- **source:** onboarding
- **slug:** `b-b-piccola-dimora-villa-candido-stilo`
- **città:** Stilo
- **indirizzo:** Piazza Carnovale, Monumento a Tommaso Campanella, 89049 Stilo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piccola-dimora-villa-candido-stilo
- **sito:** http://www.piccoladimoravillacandido.com/
- **Google Maps:** https://maps.google.com/?cid=10942445105812388949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piccola-dimora-villa-candido-stilo.it.html

### 17. L'orto degli Ulivi
- **id:** `19aa65b5-a57e-44b3-b544-199123b13ef5`
- **source:** onboarding
- **slug:** `l-orto-degli-ulivi-stilo`
- **città:** Stilo
- **indirizzo:** Contrada Bordingiano snc, 89049 Stilo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-orto-degli-ulivi-stilo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11564762364398695634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-orto-degli-ulivi-stilo.it.html

### 18. 103 Boutique Hotel Stintino
- **id:** `e4fe9b66-7fa6-4f5a-9202-06500ec89c81`
- **source:** onboarding
- **slug:** `103-boutique-hotel-stintino-stintino`
- **città:** Stintino
- **indirizzo:** Lungomare Cristoforo Colombo, 103, 07040 Stintino SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/103-boutique-hotel-stintino-stintino
- **sito:** https://www.103stintino.com/
- **Google Maps:** https://maps.google.com/?cid=7355564265329378296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/103-boutique-hotel-stintino-stintino.it.html

### 19. Hotel Cala Reale
- **id:** `29a5963a-2ee9-4fd1-9c04-fb7ba9300480`
- **source:** onboarding
- **slug:** `hotel-cala-reale-stintino`
- **città:** Stintino
- **indirizzo:** Via Cala di Rena, 1, 07040 Stintino SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-reale-stintino
- **sito:** http://www.calareale.it/
- **Google Maps:** https://maps.google.com/?cid=8467882897977945866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-reale-stintino.it.html

### 20. Agriturismo Li Guira
- **id:** `97747ed7-fee0-41b0-bab2-b8d89eaf2feb`
- **source:** onboarding
- **slug:** `agriturismo-li-guira-stio`
- **città:** Stio
- **indirizzo:** Contrada Cannavali, snc, 84075 Stio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-li-guira-stio
- **sito:** https://www.liguira.it/
- **Google Maps:** https://maps.google.com/?cid=18022249743383007538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-li-guira-stio.it.html

### 21. Bed & Breakfast Piazza Matteotti
- **id:** `cf4918f7-3cc5-4a88-aabe-e2dd400f0280`
- **source:** onboarding
- **slug:** `bed-breakfast-piazza-matteotti-stornara`
- **città:** Stornara
- **indirizzo:** Via G. Garibaldi, 51, 71047 Stornara FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-piazza-matteotti-stornara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8195068489222182856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-piazza-matteotti-stornara.it.html

### 22. Agritur La Polentera
- **id:** `9eba6ac1-c467-410a-b547-fc223e26afba`
- **source:** onboarding
- **slug:** `agritur-la-polentera-storo`
- **città:** Storo
- **indirizzo:** Via del Sorino, 44, 38089 Storo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-la-polentera-storo
- **sito:** http://www.lapolentera.it/
- **Google Maps:** https://maps.google.com/?cid=13156763163591851013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-la-polentera-storo.it.html

### 23. Albergo Hotel Castel Lodron
- **id:** `f7941655-ee40-4154-a997-b8244e681643`
- **source:** onboarding
- **slug:** `albergo-hotel-castel-lodron-storo`
- **città:** Storo
- **indirizzo:** Via 24 Maggio, 41, 38089 Storo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-castel-lodron-storo
- **sito:** http://www.hotelcastellodron.it/
- **Google Maps:** https://maps.google.com/?cid=6985091276870894243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-castel-lodron-storo.it.html

### 24. Barambana Rooms & Restaurant
- **id:** `60a96846-dfb7-4bb4-a625-41f7ae0f5347`
- **source:** onboarding
- **slug:** `barambana-rooms-restaurant-storo`
- **città:** Storo
- **indirizzo:** Via di Vil, 68, 38089 Storo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barambana-rooms-restaurant-storo
- **sito:** https://www.barambana.it/
- **Google Maps:** https://maps.google.com/?cid=2612610681535023414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barambana-rooms-restaurant-storo.it.html

### 25. Hotel Park Venezia
- **id:** `fde4d018-badb-4f3e-b840-7131eaca27ce`
- **source:** onboarding
- **slug:** `hotel-park-venezia-stra`
- **città:** Stra
- **indirizzo:** Via Venezia, 92, 30039 Stra VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-park-venezia-stra
- **sito:** http://www.parkvenezia.com/
- **Google Maps:** https://maps.google.com/?cid=2895631108960247175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-park-venezia-stra.it.html

### 26. Hotel Villa Alighieri
- **id:** `fb5cd692-fa45-431e-9d16-740ef9ca05ab`
- **source:** onboarding
- **slug:** `hotel-villa-alighieri-arzergrande`
- **città:** Stra
- **indirizzo:** Via Dante A., 11, 30039 Stra VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-alighieri-arzergrande
- **sito:** http://www.villaalighieri.com/
- **Google Maps:** https://maps.google.com/?cid=15996318926801988589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-alighieri-arzergrande.it.html

### 27. Affittacamere Daniela
- **id:** `38b59a48-a08f-443a-aeff-a63fa7901999`
- **source:** onboarding
- **slug:** `affittacamere-daniela-stradella`
- **città:** Stradella
- **indirizzo:** Via Colombarone, 36, 27044 Stradella PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-daniela-stradella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7353928727064251650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-daniela-stradella.it.html

### 28. B&B La torre
- **id:** `938d7b30-791a-4c14-8cd8-48f70c269384`
- **source:** onboarding
- **slug:** `b-b-la-torre-stradella`
- **città:** Stradella
- **indirizzo:** Via Carlo Achilli, 2, 27049 Stradella PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-stradella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7995055466858401499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-stradella.it.html

### 29. Hotel Flamingo - Stradella
- **id:** `d4a2628a-5486-4b22-8490-b20424bc9214`
- **source:** onboarding
- **slug:** `hotel-flamingo-stradella-stradella`
- **città:** Stradella
- **indirizzo:** Via Giuseppe di Vittorio, 56, 27049 Stradella PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flamingo-stradella-stradella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8090896744665158267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flamingo-stradella-stradella.it.html

### 30. Hotel Italia
- **id:** `973f4943-3077-4cc6-9e99-5f033fda4281`
- **source:** onboarding
- **slug:** `hotel-italia-stradella`
- **città:** Stradella
- **indirizzo:** Via G. Mazzini, 4, 27049 Stradella PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-stradella
- **sito:** http://www.hotelitalia.pv.it/
- **Google Maps:** https://maps.google.com/?cid=18266186360822264597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-stradella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
