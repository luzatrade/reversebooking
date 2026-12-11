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

## Batch 402 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pavean Suites Frattaminore
- **id:** `dbdc8f4c-f642-4d79-a2b6-20062b2bc3aa`
- **source:** onboarding
- **slug:** `pavean-suites-frattaminore-frattaminore`
- **città:** Frattaminore
- **indirizzo:** Via Alcide De Gasperi, 10, 80020 Frattaminore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pavean-suites-frattaminore-frattaminore
- **sito:** http://paveansuites.com/
- **Google Maps:** https://maps.google.com/?cid=14390749706686647981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pavean-suites-frattaminore-frattaminore.it.html

### 2. B&B Corte dei Figuli
- **id:** `21ad5667-1d76-4268-aa0b-784df1f32e28`
- **source:** onboarding
- **slug:** `b-b-corte-dei-figuli-frazzan`
- **città:** Frazzanò
- **indirizzo:** Via Roma, 32, 73010 San Pietro In Lama LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-dei-figuli-frazzan
- **sito:** https://www.booking.com/hotel/it/b-amp-b-corte-dei-figuli.it.html?aid=397594&label=gog235jc-10CAEoggI46AdIFFgDaHGIAQGYATO4ARfIAQzYAQPoAQH4AQGIAgGoAgG4ArqL8scGwAIB0gIkNWQ3YTk1YzMtM2M3NC00ZmZiLWFlMDktZWFiNDYzNmJhZTZm2AIB4AIB&sid=3787b92132e757fed3532c200f83d3c2&dest_id=1438534&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1761379807&srpvid=8c85396c303e0221&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=16329008055232694175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-dei-figuli-frazzan.it.html

### 3. B&B Il Giardino di Flora
- **id:** `e805934d-1d0d-428b-9afc-6f3490263379`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-flora-frazzan`
- **città:** Frazzanò
- **indirizzo:** Via Bellini, 2, 73020 Castromediano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-flora-frazzan
- **sito:** https://www.ilgiardinodiflora.it/
- **Google Maps:** https://maps.google.com/?cid=7133480706437234529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-flora-frazzan.it.html

### 4. B&B La Dimora delle Grazie
- **id:** `f716cbee-091e-439c-b87b-f4f49afbd17e`
- **source:** onboarding
- **slug:** `b-b-la-dimora-delle-grazie-frazzan`
- **città:** Frazzanò
- **indirizzo:** Via Duomo, 4, 73016 San Cesario di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-delle-grazie-frazzan
- **sito:** https://www.ladimoradellegrazie.it/
- **Google Maps:** https://maps.google.com/?cid=14700260621353105441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-delle-grazie-frazzan.it.html

### 5. Therasia Resort Sea & Spa
- **id:** `64249294-bd69-4a3c-a36a-a157302464c5`
- **source:** onboarding
- **slug:** `therasia-resort-sea-spa-frazzan`
- **città:** Frazzanò
- **indirizzo:** Località Capo Grillo, 98050 Vulcano / Frazzanò, Lipari (ME), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/therasia-resort-sea-spa-frazzan
- **sito:** https://www.therasiaresort.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Therasia%20Resort%20Sea%20%26%20Spa%2038.423056%2014.96
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/therasia-resort-sea-spa-frazzan.it.html

### 6. Agriturismo ValBarè
- **id:** `b004b77d-4e9c-4b82-a6d7-140bce13762d`
- **source:** onboarding
- **slug:** `agriturismo-valbare-fregona`
- **città:** Fregona
- **indirizzo:** Via Case Fossa, 32, 31010 Fregona TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valbare-fregona
- **sito:** https://www.valbare.it/
- **Google Maps:** https://maps.google.com/?cid=18007980077993532440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valbare-fregona.it.html

### 7. Fratte Albergo Ristorante
- **id:** `0133c43c-ea6d-4a64-9387-f321b51326d6`
- **source:** onboarding
- **slug:** `fratte-albergo-ristorante-fregona`
- **città:** Fregona
- **indirizzo:** Via Fratte, 37, 31010 Fregona TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fratte-albergo-ristorante-fregona
- **sito:** https://www.albergofratte.it/
- **Google Maps:** https://maps.google.com/?cid=11057050418235441905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fratte-albergo-ristorante-fregona.it.html

### 8. B&B In Fattoria
- **id:** `5f90902c-0938-4816-b133-278434cf0087`
- **source:** onboarding
- **slug:** `b-b-in-fattoria-frisanco`
- **città:** Frisanco
- **indirizzo:** Borgo, Palazza, 3, 33080 Frisanco PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-fattoria-frisanco
- **sito:** http://bnbinfattoria.com.es/
- **Google Maps:** https://maps.google.com/?cid=150588087948152720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-fattoria-frisanco.it.html

### 9. Hotel Motel & Residence "S" - Front
- **id:** `86061518-f385-4dd1-979a-de442cae3a15`
- **source:** onboarding
- **slug:** `hotel-motel-residence-s-front-front`
- **città:** Front
- **indirizzo:** Via Giovanni, Via Roveda, 10, 10070 Front TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-residence-s-front-front
- **sito:** http://www.hotelsfront.it/
- **Google Maps:** https://maps.google.com/?cid=14741129543004846406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-residence-s-front-front.it.html

### 10. Agriturismo Dai Du Bourdei
- **id:** `c83e4634-28bb-4156-b601-f895e8b74ca1`
- **source:** onboarding
- **slug:** `agriturismo-dai-du-bourdei-frontino`
- **città:** Frontino
- **indirizzo:** Loc. Ca’ Marchino, 61021 Frontino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dai-du-bourdei-frontino
- **sito:** http://www.daidubourdei.it/
- **Google Maps:** https://maps.google.com/?cid=9763370809179404469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dai-du-bourdei-frontino.it.html

### 11. B&B Country House Locanda Le Querce
- **id:** `a914429b-cce6-4417-8645-ef0e2803f561`
- **source:** onboarding
- **slug:** `b-b-country-house-locanda-le-querce-frontino`
- **città:** Frontino
- **indirizzo:** Località Calmugnaio, 103, 61020 Frontino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-country-house-locanda-le-querce-frontino
- **sito:** http://www.locandalequerce.com/
- **Google Maps:** https://maps.google.com/?cid=8231942093911114940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-country-house-locanda-le-querce-frontino.it.html

### 12. Residenza d'epoca San Girolamo Casa e Vacanza Location per Eventi Frontino
- **id:** `09d404e8-dae1-4aaa-a22e-69c8c0a7d730`
- **source:** onboarding
- **slug:** `residenza-d-epoca-san-girolamo-casa-e-vacanza-lo-frontino`
- **città:** Frontino
- **indirizzo:** Via San Girolamo, 61021 Frontino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-d-epoca-san-girolamo-casa-e-vacanza-lo-frontino
- **sito:** https://easyit.cyou/country-lodge-e2gzbl
- **Google Maps:** https://maps.google.com/?cid=6879856980245036572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-d-epoca-san-girolamo-casa-e-vacanza-lo-frontino.it.html

### 13. Hotel - Ristorante Il Daino
- **id:** `07746133-b189-4658-b1da-05a3157c2c73`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-daino-frontone`
- **città:** Frontone
- **indirizzo:** Via Roma, 19, 61040 Frontone PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-daino-frontone
- **sito:** https://www.hotelildaino.it/
- **Google Maps:** https://maps.google.com/?cid=17158531902315471965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-daino-frontone.it.html

### 14. Astor Hotel Srl
- **id:** `3098870c-b380-4e16-8ded-c513e343270c`
- **source:** onboarding
- **slug:** `astor-hotel-srl-frosinone`
- **città:** Frosinone
- **indirizzo:** Via Marco Tullio Cicerone, 194, 03100 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astor-hotel-srl-frosinone
- **sito:** https://www.astorhotelsrl.com/
- **Google Maps:** https://maps.google.com/?cid=12627435788619041970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astor-hotel-srl-frosinone.it.html

### 15. B&B da Lillo
- **id:** `44f9f128-640d-4cc1-bf9f-9664aaaf40be`
- **source:** onboarding
- **slug:** `b-b-da-lillo-frosinone`
- **città:** Frosinone
- **indirizzo:** Via Fontana Unica, 43a, 03100 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-lillo-frosinone
- **sito:** http://www.dalillo.com/
- **Google Maps:** https://maps.google.com/?cid=17909649806354701500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-lillo-frosinone.it.html

### 16. Hotel - Ristorante Garibaldi
- **id:** `e0ee471b-7f2b-4d72-a6f9-0cc3d8945d08`
- **source:** onboarding
- **slug:** `hotel-ristorante-garibaldi-frosinone`
- **città:** Frosinone
- **indirizzo:** Via Plebiscito, 49, 03100 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-garibaldi-frosinone
- **sito:** https://www.hotelgaribaldi.fr.it/
- **Google Maps:** https://maps.google.com/?cid=11113082195041056989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-garibaldi-frosinone.it.html

### 17. Hotel Residence Memmina
- **id:** `429c8ba5-841d-4a1d-9f29-4686c9c438cd`
- **source:** onboarding
- **slug:** `hotel-residence-memmina-frosinone`
- **città:** Frosinone
- **indirizzo:** Via Maria, 120, 03100 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-memmina-frosinone
- **sito:** http://www.albergomemmina.it/
- **Google Maps:** https://maps.google.com/?cid=17815002006873562744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-memmina-frosinone.it.html

### 18. Il Piccolo Principe
- **id:** `9d6f7b02-31c0-4b6b-9377-2cdd3b0cd87b`
- **source:** onboarding
- **slug:** `il-piccolo-principe-frosinone`
- **città:** Frosinone
- **indirizzo:** Via Forcella,30 Torrice, 03020 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-piccolo-principe-frosinone
- **sito:** http://www.ilpiccoloprincipe-bb.it/
- **Google Maps:** https://maps.google.com/?cid=12256305631052158092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-piccolo-principe-frosinone.it.html

### 19. IL ROSETO B&B
- **id:** `5dbc13a8-bec0-4f53-8147-228890e24558`
- **source:** onboarding
- **slug:** `il-roseto-b-b-frosinone`
- **città:** Frosinone
- **indirizzo:** Viale Roma, 23, 03100 Frosinone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-roseto-b-b-frosinone
- **sito:** http://ilrosetobeb.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=1002674015974695926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-roseto-b-b-frosinone.it.html

### 20. B&B La Torre
- **id:** `0e2cf486-8cd4-47ab-bace-9c4a8d6660be`
- **source:** onboarding
- **slug:** `b-b-la-torre-frosolone`
- **città:** Frosolone
- **indirizzo:** Via Torre, 36, 86095 Frosolone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-frosolone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=716863910197379106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-frosolone.it.html

### 21. Golf Club Margara
- **id:** `9a22640a-e927-460d-a090-2daebbf9a62f`
- **source:** onboarding
- **slug:** `golf-club-margara-castagnole-monferrato`
- **città:** Fubine Monferrato
- **indirizzo:** WCR6+WX, Regione Margara, 15043 Fubine Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golf-club-margara-castagnole-monferrato
- **sito:** http://www.golfmargara.it/
- **Google Maps:** https://maps.google.com/?cid=5640241880149946323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golf-club-margara-castagnole-monferrato.it.html

### 22. Albergo Canella
- **id:** `d7d85f90-2e8d-4e72-ace6-a63da9e25f06`
- **source:** onboarding
- **slug:** `albergo-canella-fuipiano-valle-imagna`
- **città:** Fuipiano Valle Imagna
- **indirizzo:** Via Gaetano Donizetti, 13, 24030 Fuipiano Valle Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-canella-fuipiano-valle-imagna
- **sito:** http://www.albergocanella.it/
- **Google Maps:** https://maps.google.com/?cid=4423137863144310220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-canella-fuipiano-valle-imagna.it.html

### 23. Foresteria Botton d'oro
- **id:** `b6e5bce5-5698-42b6-9d1a-36ad86a9e631`
- **source:** onboarding
- **slug:** `foresteria-botton-d-oro-barzio`
- **città:** Fuipiano Valle Imagna
- **indirizzo:** Via Pagafone, 1, 24030 Fuipiano Valle Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-botton-d-oro-barzio
- **sito:** http://www.bottondoro-valleimagna.it/
- **Google Maps:** https://maps.google.com/?cid=18143274547451042818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-botton-d-oro-barzio.it.html

### 24. Hotel Ristorante Moderno & Spa
- **id:** `96635977-e68e-4122-a5f9-6c2cb3b35e47`
- **source:** onboarding
- **slug:** `hotel-ristorante-moderno-spa-barzio`
- **città:** Fuipiano Valle Imagna
- **indirizzo:** Via Dante Alighieri, 2, 24030 Fuipiano Valle Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-moderno-spa-barzio
- **sito:** http://www.ristorantemoderno.it/
- **Google Maps:** https://maps.google.com/?cid=7480279160628227566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-moderno-spa-barzio.it.html

### 25. Affittacamere ilsoleventiquattrore
- **id:** `d6695463-a901-472d-a6ca-34fccafba0b7`
- **source:** onboarding
- **slug:** `affittacamere-ilsoleventiquattrore-furci-siculo`
- **città:** Furci Siculo
- **indirizzo:** Via Pasquale Simone Neri, 98023 Furci Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ilsoleventiquattrore-furci-siculo
- **sito:** https://www.booking.com/hotel/it/il-sole-ventiquattrore.it.html?label=gen173nr-1FCAEoggJCAlhYSDNiBW5vcmVmaHGIAQGYARTCAQNhYm7IAQ7YAQHoAQH4AQuSAgF5qAIE;sid=c18096a481f9ad9392c6a846e194bbed;all_sr_blocks=173425211_106842635_2_0_0;checkin=2017-11-24;checkout=2017-11-25;dest_id=-118090;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=3;highlighted_blocks=173425211_106842635_2_0_0;hpos=3;no_rooms=1;room1=A,A;sb_price_type=total;srepoch=1511281350;srfid=208a7ed6287ca354bf94749de995b7c9412481f6X3;srpvid=f06a7322bf4a002a;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=9893693296591813354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ilsoleventiquattrore-furci-siculo.it.html

### 26. B &B SILVIA
- **id:** `e0453d37-ea2c-45ba-9390-a5bee1b5e5f7`
- **source:** onboarding
- **slug:** `b-b-silvia-furci-siculo`
- **città:** Furci Siculo
- **indirizzo:** Via del Progresso, 64, 98023 Furci Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-silvia-furci-siculo
- **sito:** http://www.pensionesantantonio.it/
- **Google Maps:** https://maps.google.com/?cid=16492079867820087326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-silvia-furci-siculo.it.html

### 27. La Zagara B&B
- **id:** `835a9c02-c541-4c07-bbb6-72a68e6c9db8`
- **source:** onboarding
- **slug:** `la-zagara-b-b-furci-siculo`
- **città:** Furci Siculo
- **indirizzo:** Via Manzoni, 5, 98023 Furci Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-zagara-b-b-furci-siculo
- **sito:** http://www.lazagaraeco.it/
- **Google Maps:** https://maps.google.com/?cid=1502245762745254908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-zagara-b-b-furci-siculo.it.html

### 28. Quattro Venti
- **id:** `961032ed-8bb2-4bc2-b93f-dc7ca5c994cc`
- **source:** onboarding
- **slug:** `quattro-venti-furci-siculo`
- **città:** Furci Siculo
- **indirizzo:** Via Calatafimi, 6, 98023 Furci Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quattro-venti-furci-siculo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=934947977386254125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quattro-venti-furci-siculo.it.html

### 29. AGRITURISMO AGRI
- **id:** `b31ddb9b-0854-4cf2-900f-89a5b30c5d43`
- **source:** onboarding
- **slug:** `agriturismo-agri-furnari`
- **città:** Furnari
- **indirizzo:** Contrada carone, Snc, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agri-furnari
- **sito:** http://www.agri.me.it/
- **Google Maps:** https://maps.google.com/?cid=1397520614645989553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agri-furnari.it.html

### 30. B&B Tonnarella Beach
- **id:** `6b6d2f16-6bca-4245-8112-fef0706811c4`
- **source:** onboarding
- **slug:** `b-b-tonnarella-beach-furnari`
- **città:** Furnari
- **indirizzo:** Via della Campana, 40, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tonnarella-beach-furnari
- **sito:** https://bb-tonnarella-beach.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15318443203343261902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tonnarella-beach-furnari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
