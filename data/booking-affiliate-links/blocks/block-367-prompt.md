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

## Batch 367 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Grand Hotel Savoia Cortina d’Ampezzo, A Radisson Collection Hotel
- **id:** `390fa48d-af97-4158-8068-a5cc5a2fdf42`
- **source:** onboarding
- **slug:** `grand-hotel-savoia-cortina-d-ampezzo-a-radisson-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Roma, 62, 32043 Cortina d'Ampezzo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-savoia-cortina-d-ampezzo-a-radisson-cortina-d-ampezzo
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-collection-grand-hotel-savoia?cid=a:se+b:gmb+c:emea+i:local+e:rco+d:cese+h:ITCORSAV
- **Google Maps:** https://maps.google.com/?cid=3824533879639390700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-savoia-cortina-d-ampezzo-a-radisson-cortina-d-ampezzo.it.html

### 2. Hotel Alaska Cortina
- **id:** `956f36a8-a6ab-4af1-a317-55fc92e2d2c1`
- **source:** onboarding
- **slug:** `hotel-alaska-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Largo delle Poste, 39, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alaska-cortina-cortina-d-ampezzo
- **sito:** https://uvethotels.com/alaskahotel/?utm_source=google&utm_medium=GMB&utm_campaign=link+profilo+
- **Google Maps:** https://maps.google.com/?cid=3743895979430828659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alaska-cortina-cortina-d-ampezzo.it.html

### 3. Hotel Capannina
- **id:** `c3a9b2cb-c5d1-461c-a681-ed75455a16aa`
- **source:** onboarding
- **slug:** `hotel-capannina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via dello Stadio, 11, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capannina-cortina-d-ampezzo
- **sito:** https://www.capanninacortina.it/
- **Google Maps:** https://maps.google.com/?cid=15549845032090490206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capannina-cortina-d-ampezzo.it.html

### 4. Hotel Cortina
- **id:** `84436fdc-ef10-401b-8517-ff25468a6325`
- **source:** onboarding
- **slug:** `hotel-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Corso Italia, 92, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cortina-cortina-d-ampezzo
- **sito:** https://www.hotelcortina.com/
- **Google Maps:** https://maps.google.com/?cid=9396470254273486656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cortina-cortina-d-ampezzo.it.html

### 5. Hotel Cristallino d’Ampezzo
- **id:** `87a5577e-f49e-4d2d-87e6-121d8f0ce7d7`
- **source:** onboarding
- **slug:** `hotel-cristallino-d-ampezzo-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Roma, 89, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallino-d-ampezzo-cortina-d-ampezzo
- **sito:** http://www.hotelcristallino.com/
- **Google Maps:** https://maps.google.com/?cid=12396417903485630604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallino-d-ampezzo-cortina-d-ampezzo.it.html

### 6. Hotel Meublè Oasi Cortina
- **id:** `f63828d5-b25a-4f2b-99c8-e623d5f2b99d`
- **source:** onboarding
- **slug:** `hotel-meuble-oasi-cortina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Cantore, 2, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meuble-oasi-cortina-cortina-d-ampezzo
- **sito:** http://www.hoteloasi.it/
- **Google Maps:** https://maps.google.com/?cid=10549868061797553540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meuble-oasi-cortina-cortina-d-ampezzo.it.html

### 7. Hotel Meublè Villa Neve
- **id:** `837daa54-ed90-48eb-ba6a-805e81a5fe7e`
- **source:** onboarding
- **slug:** `hotel-meuble-villa-neve-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Barone Franchetti, 18, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meuble-villa-neve-cortina-d-ampezzo
- **sito:** http://www.hotelvillaneve.it/
- **Google Maps:** https://maps.google.com/?cid=9178692903071572077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meuble-villa-neve-cortina-d-ampezzo.it.html

### 8. Hotel Montana
- **id:** `5c1d636d-062b-416f-b6e0-8a336aa4d10f`
- **source:** onboarding
- **slug:** `hotel-montana-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Corso Italia, 94, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montana-cortina-d-ampezzo
- **sito:** http://www.montanacortina.it/
- **Google Maps:** https://maps.google.com/?cid=10661172631531051597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montana-cortina-d-ampezzo.it.html

### 9. Hotel Pontechiesa
- **id:** `6be37fbe-24ba-4a9f-a85e-7c74ccb56aa3`
- **source:** onboarding
- **slug:** `hotel-pontechiesa-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Marangoi, 3, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pontechiesa-cortina-d-ampezzo
- **sito:** http://www.hotelpontechiesa.it/
- **Google Maps:** https://maps.google.com/?cid=14253260753173031940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pontechiesa-cortina-d-ampezzo.it.html

### 10. Hotel Royal
- **id:** `a6b12f73-f02c-4fd9-8cd0-85a7185af1dc`
- **source:** onboarding
- **slug:** `hotel-royal-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Stazione, 2, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-cortina-d-ampezzo
- **sito:** https://www.hotelroyalcortina.it/
- **Google Maps:** https://maps.google.com/?cid=12284637117132650060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-cortina-d-ampezzo.it.html

### 11. Hotel Serena
- **id:** `969e7b25-a2d7-4dc8-961d-554cfd00be3c`
- **source:** onboarding
- **slug:** `hotel-serena-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Faloria, 8, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serena-cortina-d-ampezzo
- **sito:** https://www.hotelserenacortina.it/
- **Google Maps:** https://maps.google.com/?cid=5142328314572025461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serena-cortina-d-ampezzo.it.html

### 12. Hotel Villa Alpina
- **id:** `d50e93e1-77e9-40cd-9f14-9af29756fb4d`
- **source:** onboarding
- **slug:** `hotel-villa-alpina-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Roma, 72a, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-alpina-cortina-d-ampezzo
- **sito:** https://www.villaalpina.it/
- **Google Maps:** https://maps.google.com/?cid=8103135900065198195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-alpina-cortina-d-ampezzo.it.html

### 13. Radisson Residences Savoia Palace Cortina d’Ampezzo
- **id:** `b8207651-f06c-4d7b-8c5f-a9fd9021c715`
- **source:** onboarding
- **slug:** `radisson-residences-savoia-palace-cortina-d-ampe-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Via Roma, 37, 32043 Cortina d'Ampezzo BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radisson-residences-savoia-palace-cortina-d-ampe-cortina-d-ampezzo
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-residence-savoia-palace?cid=a:se+b:gmb+c:emea+i:local+e:rad+d:cese+h:ITCORRES
- **Google Maps:** https://maps.google.com/?cid=2172812569367939051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radisson-residences-savoia-palace-cortina-d-ampe-cortina-d-ampezzo.it.html

### 14. Rosapetra Spa Resort
- **id:** `ef35acb6-1b2a-43bf-b207-6dd9eeca336b`
- **source:** onboarding
- **slug:** `rosapetra-spa-resort-cortina-d-ampezzo`
- **città:** Cortina d'Ampezzo
- **indirizzo:** Località Zuel di Sopra, 1, 32043 Cortina d'Ampezzo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosapetra-spa-resort-cortina-d-ampezzo
- **sito:** http://www.rosapetracortina.it/
- **Google Maps:** https://maps.google.com/?cid=3933013093722296279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosapetra-spa-resort-cortina-d-ampezzo.it.html

### 15. AGRITURISMO LA LINDERA
- **id:** `7b81eb39-a128-4ae4-ad2d-3b01fde1f265`
- **source:** onboarding
- **slug:** `agriturismo-la-lindera-corvara`
- **città:** Corvara
- **indirizzo:** VIA LINDERA, 7, 65020 Corvara PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-lindera-corvara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18233855472989299989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-lindera-corvara.it.html

### 16. Agriturismo Laperegina
- **id:** `d259b7bd-f5e7-4fb6-a73d-b8b22d0d3cdd`
- **source:** onboarding
- **slug:** `agriturismo-laperegina-corvara`
- **città:** Corvara
- **indirizzo:** C.da Pretara, Via Vadarcone 6, 65020 Corvara PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-laperegina-corvara
- **sito:** https://www.laperegina.com/
- **Google Maps:** https://maps.google.com/?cid=16148408227930095616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-laperegina-corvara.it.html

### 17. Hotel Italia Corvara
- **id:** `fc2d339d-7671-4174-8e32-16512567f060`
- **source:** onboarding
- **slug:** `hotel-italia-corvara-badia-abtei`
- **città:** Corvara
- **indirizzo:** Str. Col Alt, 20, 39033 Corvara in Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-corvara-badia-abtei
- **sito:** http://www.hotelitaliacorvara.it/
- **Google Maps:** https://maps.google.com/?cid=6563638669300234452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-corvara-badia-abtei.it.html

### 18. Hotel Paese Corvara
- **id:** `a6f46457-1281-461f-95cd-260b3b0d8709`
- **source:** onboarding
- **slug:** `hotel-paese-corvara-borghetto-di-vara`
- **città:** Corvara
- **indirizzo:** Piazza Ildebrando, 9, 19020 Corvara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paese-corvara-borghetto-di-vara
- **sito:** http://www.hotelpaesecorvara.it/
- **Google Maps:** https://maps.google.com/?cid=8198193893450037642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paese-corvara-borghetto-di-vara.it.html

### 19. Agriturismo i Gessi
- **id:** `11484623-14a5-4908-9482-e1eb4ff89047`
- **source:** onboarding
- **slug:** `agriturismo-i-gessi-corvino-san-quirico`
- **città:** Corvino San Quirico
- **indirizzo:** Via Oratorio, 38, 27050 Corvino San Quirico PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-gessi-corvino-san-quirico
- **sito:** http://www.cantineigessi.it/
- **Google Maps:** https://maps.google.com/?cid=15681115698590464725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-gessi-corvino-san-quirico.it.html

### 20. Alma B&B Home Cosenza
- **id:** `7d541a6e-6f8c-4923-88d1-43f44f30e405`
- **source:** onboarding
- **slug:** `alma-b-b-home-cosenza-cosenza`
- **città:** Cosenza
- **indirizzo:** V. Francesco Cilea, 11, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-b-b-home-cosenza-cosenza
- **sito:** https://www.casavacanzecosenza.it/
- **Google Maps:** https://maps.google.com/?cid=14265254017439782165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-b-b-home-cosenza-cosenza.it.html

### 21. B&B L'antico Rudere
- **id:** `55d1e0ad-3cba-4a06-89f0-4d23cfba8f5e`
- **source:** onboarding
- **slug:** `b-b-l-antico-rudere-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Donato Bendicenti, 14, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-antico-rudere-cosenza
- **sito:** http://www.anticoruderecosenza.it/
- **Google Maps:** https://maps.google.com/?cid=17937221350317189707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-antico-rudere-cosenza.it.html

### 22. B&B Le Ortensie
- **id:** `94fdf018-1c22-40a1-a4e0-ad4ff01067e2`
- **source:** onboarding
- **slug:** `b-b-le-ortensie-cosenza`
- **città:** Cosenza
- **indirizzo:** Viale della Repubblica, 143/scala B, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-ortensie-cosenza
- **sito:** https://tomrecommends.eu/le-ortensie-cosenza-italy
- **Google Maps:** https://maps.google.com/?cid=9891609915237602540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-ortensie-cosenza.it.html

### 23. B&B Morelli Home
- **id:** `837ef03f-b290-41ec-853a-48cf895e8bdf`
- **source:** onboarding
- **slug:** `b-b-morelli-home-cosenza`
- **città:** Cosenza
- **indirizzo:** Piazza Europa, 14, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-morelli-home-cosenza
- **sito:** http://www.morellihome.it/
- **Google Maps:** https://maps.google.com/?cid=17977926563804698321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-morelli-home-cosenza.it.html

### 24. B&B Rossini Luxury 2 - COSENZA
- **id:** `3cd3d3cd-6066-40c3-9cd3-4e445e4d0392`
- **source:** onboarding
- **slug:** `b-b-rossini-luxury-2-cosenza-cosenza`
- **città:** Cosenza
- **indirizzo:** Traversa S. Proclo, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rossini-luxury-2-cosenza-cosenza
- **sito:** http://www.rossiniluxury.it/
- **Google Maps:** https://maps.google.com/?cid=18101309004188544100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rossini-luxury-2-cosenza-cosenza.it.html

### 25. B&B Rossini luxury 3
- **id:** `ecaa5c7f-e064-4e09-9495-507fbd3ab074`
- **source:** onboarding
- **slug:** `b-b-rossini-luxury-3-cosenza`
- **città:** Cosenza
- **indirizzo:** Largo Ignazio Silone, 12, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rossini-luxury-3-cosenza
- **sito:** https://www.rossiniluxury.it/
- **Google Maps:** https://maps.google.com/?cid=4389316317114676128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rossini-luxury-3-cosenza.it.html

### 26. B&B Sasso
- **id:** `817df379-a2ae-42e3-a99d-7728e3965a1b`
- **source:** onboarding
- **slug:** `b-b-sasso-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Alberico Talarico, 11, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sasso-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16200429396658897136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sasso-cosenza.it.html

### 27. B&B Svevo
- **id:** `74577f25-71de-4e2c-a50d-735fab02918f`
- **source:** onboarding
- **slug:** `b-b-svevo-cosenza`
- **città:** Cosenza
- **indirizzo:** Piazza Santa Teresa, 10, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-svevo-cosenza
- **sito:** http://www.svevocosenza.it/
- **Google Maps:** https://maps.google.com/?cid=14918968549517667512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-svevo-cosenza.it.html

### 28. B&B The Dream
- **id:** `51d797c5-c625-48a2-97ef-deb521aaf01a`
- **source:** onboarding
- **slug:** `b-b-the-dream-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Pasquale Rossi, 97, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-dream-cosenza
- **sito:** https://www.thedreambedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=11966773111486686752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-dream-cosenza.it.html

### 29. beb dei sogni
- **id:** `b2a8aa0d-3e3a-4650-8ad6-d0e750d0774e`
- **source:** onboarding
- **slug:** `beb-dei-sogni-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Carlo Cattaneo, 92c, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-dei-sogni-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16379715391954221931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-dei-sogni-cosenza.it.html

### 30. Bed and Breakfast Cosenza
- **id:** `78d06a91-d629-46e3-b040-4a367dd80a70`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cosenza-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Rivocati, 48, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cosenza-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13817643614127998806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cosenza-cosenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
