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

## Batch 502 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Giotto
- **id:** `5dd81f81-59b0-49bb-97df-e21e0459fe46`
- **source:** onboarding
- **slug:** `hotel-giotto-padova`
- **città:** Padova
- **indirizzo:** Piazzale Pontecorvo, 33, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giotto-padova
- **sito:** https://www.hotelgiotto.com/
- **Google Maps:** https://maps.google.com/?cid=6923871643463498546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giotto-padova.it.html

### 2. Hotel Giovanni
- **id:** `05b50b48-b56d-4287-a202-5ddaf8040ad4`
- **source:** onboarding
- **slug:** `hotel-giovanni-padova`
- **città:** Padova
- **indirizzo:** Via Terenzio Mamiani, 17, 35129 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giovanni-padova
- **sito:** http://www.hotelgiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=5049453166394727106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giovanni-padova.it.html

### 3. Hotel Grand'Italia "Residenza d'Epoca"
- **id:** `ac670a03-4317-4bb7-ac02-e00bbb5dbb0b`
- **source:** onboarding
- **slug:** `hotel-grand-italia-residenza-d-epoca-padova`
- **città:** Padova
- **indirizzo:** Corso del Popolo, 81, 35131 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grand-italia-residenza-d-epoca-padova
- **sito:** https://www.bypillow.com/it/alloggi/padua/grand-central/
- **Google Maps:** https://maps.google.com/?cid=8868903029906971047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grand-italia-residenza-d-epoca-padova.it.html

### 4. Hotel Junior
- **id:** `15a255bd-6a28-47d1-9db4-0f53d7f758df`
- **source:** onboarding
- **slug:** `hotel-junior-padova`
- **città:** Padova
- **indirizzo:** Via Lucindo Faggin, 2, 35135 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-junior-padova
- **sito:** http://www.hotel-junior.it/
- **Google Maps:** https://maps.google.com/?cid=5616092430181591285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-junior-padova.it.html

### 5. Hotel Majestic Toscanelli
- **id:** `549731b0-f6ef-46c7-9d64-5daab9b81249`
- **source:** onboarding
- **slug:** `hotel-majestic-toscanelli-padova`
- **città:** Padova
- **indirizzo:** Via dell'Arco, 2, 35122 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-majestic-toscanelli-padova
- **sito:** http://www.toscanelli.com/
- **Google Maps:** https://maps.google.com/?cid=14869281824185496326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-majestic-toscanelli-padova.it.html

### 6. Hotel Marconi
- **id:** `4996ff93-a0a6-4f3c-a060-be709454a4f4`
- **source:** onboarding
- **slug:** `hotel-marconi-padova`
- **città:** Padova
- **indirizzo:** Via G. Marconi, 186, 35020 Ponte San Nicolò PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marconi-padova
- **sito:** http://www.marconi-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=14980899461465576574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marconi-padova.it.html

### 7. Hotel Patavium
- **id:** `74325cae-1a0e-4b1c-8eb4-dbc051d9b362`
- **source:** onboarding
- **slug:** `hotel-patavium-cadoneghe`
- **città:** Padova
- **indirizzo:** Via Beato Pellegrino, 106, 35137 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-patavium-cadoneghe
- **sito:** https://www.hotelpatavium.it/
- **Google Maps:** https://maps.google.com/?cid=6179461395829856727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-patavium-cadoneghe.it.html

### 8. Hotel Sagittario Padova Italy
- **id:** `ff28f5b0-e9e0-4447-b93e-ebce5055cb0b`
- **source:** onboarding
- **slug:** `hotel-sagittario-padova-italy-cadoneghe`
- **città:** Padova
- **indirizzo:** Via Giovanni Randaccio, 6, 35129 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sagittario-padova-italy-cadoneghe
- **sito:** http://www.hotelsagittario.com/
- **Google Maps:** https://maps.google.com/?cid=8829818831681792696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sagittario-padova-italy-cadoneghe.it.html

### 9. Hotel Sporting - Galzignano Resort Terme & Golf
- **id:** `26c97929-ba4c-4313-9177-6d664b057500`
- **source:** onboarding
- **slug:** `hotel-sporting-galzignano-resort-terme-golf-padova`
- **città:** Padova
- **indirizzo:** Viale delle Terme, 84, 35030 Padova, PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-galzignano-resort-terme-golf-padova
- **sito:** http://www.galzignano.it/
- **Google Maps:** https://maps.google.com/?cid=3951425130844974801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-galzignano-resort-terme-golf-padova.it.html

### 10. Hotello Padova - Hostel & More
- **id:** `c137baf7-f338-4d33-9f66-5f3a698e3cfb`
- **source:** onboarding
- **slug:** `hotello-padova-hostel-more-cadoneghe`
- **città:** Padova
- **indirizzo:** Corso del Popolo, 2, 35131 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotello-padova-hostel-more-cadoneghe
- **sito:** https://www.hotellopd.space/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12029822638279185309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotello-padova-hostel-more-cadoneghe.it.html

### 11. iH Hotels Padova Admiral
- **id:** `677076ad-6d3b-48c2-82bd-b8c4c4ee66fc`
- **source:** onboarding
- **slug:** `ih-hotels-padova-admiral-padova`
- **città:** Padova
- **indirizzo:** Via Vigonovese, 90, 35127 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-padova-admiral-padova
- **sito:** https://ih-hotels.com/city-hotel/padova/ih-hotels-padova-admiral/
- **Google Maps:** https://maps.google.com/?cid=8163462117595584280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-padova-admiral-padova.it.html

### 12. La Lanterna Guest House
- **id:** `8f6a50ab-44ff-4e6a-9a4e-09b0eba7f50e`
- **source:** onboarding
- **slug:** `la-lanterna-guest-house-padova`
- **città:** Padova
- **indirizzo:** Via Ferdinando Bettini, 17, 35133 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-lanterna-guest-house-padova
- **sito:** http://www.lalanternabb.it/
- **Google Maps:** https://maps.google.com/?cid=10651414058806674247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-lanterna-guest-house-padova.it.html

### 13. Le Calle Agriturismo
- **id:** `ed627e9f-f155-427a-b771-7e8aa36ab939`
- **source:** onboarding
- **slug:** `le-calle-agriturismo-padova`
- **città:** Padova
- **indirizzo:** Via Cartara, 7, 35014 San Giorgio In Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-calle-agriturismo-padova
- **sito:** http://www.agriturismolecalle.com/
- **Google Maps:** https://maps.google.com/?cid=9994486086743907421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-calle-agriturismo-padova.it.html

### 14. Le Camp Suite & SPA
- **id:** `ff51d00c-0873-4d7c-b0a6-53e14ba5d4b7`
- **source:** onboarding
- **slug:** `le-camp-suite-spa-padova`
- **città:** Padova
- **indirizzo:** Via Giovanni Anghinoni, 10, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camp-suite-spa-padova
- **sito:** http://www.lecampsuite.it/
- **Google Maps:** https://maps.google.com/?cid=10194911341803704875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camp-suite-spa-padova.it.html

### 15. Loft Padova Bed & Breakfast
- **id:** `918057de-92e7-437c-8a04-73f47ef7192c`
- **source:** onboarding
- **slug:** `loft-padova-bed-breakfast-padova`
- **città:** Padova
- **indirizzo:** Via Fra' Giovanni Eremitano, 12, 35138 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-padova-bed-breakfast-padova
- **sito:** http://www.loftpadova.it/
- **Google Maps:** https://maps.google.com/?cid=13094841037915067967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-padova-bed-breakfast-padova.it.html

### 16. Luxury Rooms Padova Station
- **id:** `f4ef025f-2fa8-4f2f-adab-a15e1aeffcc1`
- **source:** onboarding
- **slug:** `luxury-rooms-padova-station-padova`
- **città:** Padova
- **indirizzo:** Via Benedetto Cairoli, 13, 35131 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-rooms-padova-station-padova
- **sito:** https://www.luxuryroomspd.com/
- **Google Maps:** https://maps.google.com/?cid=8582870023491793541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-rooms-padova-station-padova.it.html

### 17. M14 Hotel & SPA
- **id:** `3e69a44c-0043-49ef-9aae-469260193127`
- **source:** onboarding
- **slug:** `m14-hotel-spa-albignasego`
- **città:** Padova
- **indirizzo:** Via Acquette, 9, 35122 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m14-hotel-spa-albignasego
- **sito:** http://www.hotelm14.it/
- **Google Maps:** https://maps.google.com/?cid=11155527221763919929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m14-hotel-spa-albignasego.it.html

### 18. Padova Suites C20
- **id:** `7e070ced-0b7b-4ad8-8876-ddd74176878a`
- **source:** onboarding
- **slug:** `padova-suites-c20-padova`
- **città:** Padova
- **indirizzo:** Piazza del Santo, 20, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/padova-suites-c20-padova
- **sito:** https://www.padovasuitesc20.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=16120453122978387452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/padova-suites-c20-padova.it.html

### 19. Palazzo Gilberto
- **id:** `94855ade-fb06-4473-9ece-bd82d487c63e`
- **source:** onboarding
- **slug:** `palazzo-gilberto-albignasego`
- **città:** Padova
- **indirizzo:** Via Sorio, 66A, 35141 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gilberto-albignasego
- **sito:** https://palazzogilberto.it/
- **Google Maps:** https://maps.google.com/?cid=14565920488363985735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gilberto-albignasego.it.html

### 20. Palazzo Mantua Benavides
- **id:** `61eb65f2-a3ec-4b5b-95dc-55a0a739421d`
- **source:** onboarding
- **slug:** `palazzo-mantua-benavides-padova`
- **città:** Padova
- **indirizzo:** Piazza Eremitani, 18, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-mantua-benavides-padova
- **sito:** http://www.palazzomantuabenavides.com/
- **Google Maps:** https://maps.google.com/?cid=9443436377388109801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-mantua-benavides-padova.it.html

### 21. Palazzo Vittoria Locazione Turistica
- **id:** `2f5f3d71-cbd6-4e5c-96ce-bfb2626e2943`
- **source:** onboarding
- **slug:** `palazzo-vittoria-locazione-turistica-padova`
- **città:** Padova
- **indirizzo:** Via Vicenza, 24, 35138 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-vittoria-locazione-turistica-padova
- **sito:** https://www.palazzo-vittoria.com/it
- **Google Maps:** https://maps.google.com/?cid=16329156266997310145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-vittoria-locazione-turistica-padova.it.html

### 22. Prato della Valle 34 Apartments
- **id:** `1f5b26be-c150-4b57-8bc1-f4c09aaae8df`
- **source:** onboarding
- **slug:** `prato-della-valle-34-apartments-padova`
- **città:** Padova
- **indirizzo:** Prato della Valle, 34, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prato-della-valle-34-apartments-padova
- **sito:** https://pratodellavalle34.bbvillarosapadova.it/
- **Google Maps:** https://maps.google.com/?cid=11485062869575257102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prato-della-valle-34-apartments-padova.it.html

### 23. Residence dei Frutti
- **id:** `7d1a688a-ec74-4d1b-a096-1014d3771cc4`
- **source:** onboarding
- **slug:** `residence-dei-frutti-padova`
- **città:** Padova
- **indirizzo:** Via Boccalerie, 23, 35139 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-dei-frutti-padova
- **sito:** https://residencedeifrutti.com/
- **Google Maps:** https://maps.google.com/?cid=10604004921919089761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-dei-frutti-padova.it.html

### 24. Residence Eremitani
- **id:** `3332ec8f-d479-403f-9d1c-3d099a2a3d71`
- **source:** onboarding
- **slug:** `residence-eremitani-padova`
- **città:** Padova
- **indirizzo:** Via Porciglia, 27, 35121 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-eremitani-padova
- **sito:** http://www.eremitaniresidence.it/
- **Google Maps:** https://maps.google.com/?cid=5918996372790150385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-eremitani-padova.it.html

### 25. Residence La Fenice
- **id:** `e0c56766-092d-4cac-853c-9f6db531c50f`
- **source:** onboarding
- **slug:** `residence-la-fenice-padova`
- **città:** Padova
- **indirizzo:** Via Carlo Leoni, 16, 35139 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-fenice-padova
- **sito:** https://residencelafenice.com/
- **Google Maps:** https://maps.google.com/?cid=9488056714983342265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-fenice-padova.it.html

### 26. Residenza SubitoSanto
- **id:** `782521c6-f7cf-4696-a910-b97619136502`
- **source:** onboarding
- **slug:** `residenza-subitosanto-padova`
- **città:** Padova
- **indirizzo:** Via del Santo, 121, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-subitosanto-padova
- **sito:** https://subitosanto.it/
- **Google Maps:** https://maps.google.com/?cid=15871110108964625651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-subitosanto-padova.it.html

### 27. Resort di Campagna - La Posa degli Agri
- **id:** `4b23d089-6a14-413d-af21-9bd61129df96`
- **source:** onboarding
- **slug:** `resort-di-campagna-la-posa-degli-agri-casalserugo`
- **città:** Padova
- **indirizzo:** Via Orsaretto, 4, 35020 Isola Dell'abbà PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-di-campagna-la-posa-degli-agri-casalserugo
- **sito:** https://www.laposadegliagri.com/homepage
- **Google Maps:** https://maps.google.com/?cid=2947165589201302384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-di-campagna-la-posa-degli-agri-casalserugo.it.html

### 28. Room Garden
- **id:** `b83f991c-5682-4d1a-a6a3-23f7913f6e97`
- **source:** onboarding
- **slug:** `room-garden-padova`
- **città:** Padova
- **indirizzo:** int. Garden, Via Chiesa Vecchia, 70, 35125 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-garden-padova
- **sito:** http://www.padovabnb.it/
- **Google Maps:** https://maps.google.com/?cid=12917496458261397223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-garden-padova.it.html

### 29. Santa Lucia Suites
- **id:** `606a6aea-ab16-44c4-b5d3-de99cc4cbfe1`
- **source:** onboarding
- **slug:** `santa-lucia-suites-padova`
- **città:** Padova
- **indirizzo:** Via Santa Lucia, 36, 35139 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-lucia-suites-padova
- **sito:** http://www.santaluciasuites.it/
- **Google Maps:** https://maps.google.com/?cid=13429424417244013790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-lucia-suites-padova.it.html

### 30. Serafino Hotel
- **id:** `6e44ee32-2f79-4df2-a9b2-3618c5943d99`
- **source:** onboarding
- **slug:** `serafino-hotel-padova`
- **città:** Padova
- **indirizzo:** Via Beato Luca Belludi, 22, 35123 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serafino-hotel-padova
- **sito:** https://www.serafinohotel.it/
- **Google Maps:** https://maps.google.com/?cid=11361288222398037047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serafino-hotel-padova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
