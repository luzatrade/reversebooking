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

## Batch 408 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel & Caffé Pittini - Nuova gestione
- **id:** `96bfe27f-4bbf-480c-ac7f-640f7dbcb6ca`
- **source:** onboarding
- **slug:** `hotel-caffe-pittini-nuova-gestione-gemona-del-friuli`
- **città:** Gemona del Friuli
- **indirizzo:** Piazzale della Stazione, 10, 33013 Gemona del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caffe-pittini-nuova-gestione-gemona-del-friuli
- **sito:** http://www.hotelpittini.com/
- **Google Maps:** https://maps.google.com/?cid=674731662066153497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caffe-pittini-nuova-gestione-gemona-del-friuli.it.html

### 2. Hotel Da Si-Si
- **id:** `164527d9-e5b5-44fa-aa2e-7da8cd6ca1c9`
- **source:** onboarding
- **slug:** `hotel-da-si-si-gemona-del-friuli`
- **città:** Gemona del Friuli
- **indirizzo:** Via Piovega, 19, 33013 Gemona del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-si-si-gemona-del-friuli
- **sito:** http://www.hotelsisi.it/
- **Google Maps:** https://maps.google.com/?cid=12115241296686675499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-si-si-gemona-del-friuli.it.html

### 3. B&B Valmontone MagicLand - Casa del Girasole
- **id:** `cb52fd52-0113-4529-bd38-def9d1b445e8`
- **source:** onboarding
- **slug:** `b-b-valmontone-magicland-casa-del-girasole-genazzano`
- **città:** Genazzano
- **indirizzo:** Via Luigi Petroselli, 50/int.2, 00030 Genazzano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valmontone-magicland-casa-del-girasole-genazzano
- **sito:** http://www.casadelgirasole.com/
- **Google Maps:** https://maps.google.com/?cid=17174831507336407640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valmontone-magicland-casa-del-girasole-genazzano.it.html

### 4. Hotel Cremona Ristorante Bar
- **id:** `32d8581d-a9ad-44c3-8aa6-2963dd717af8`
- **source:** onboarding
- **slug:** `hotel-cremona-ristorante-bar-genazzano`
- **città:** Genazzano
- **indirizzo:** Via Palmiro Togliatti, 19, 00030 Genazzano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cremona-ristorante-bar-genazzano
- **sito:** http://www.hotelcremona.com/
- **Google Maps:** https://maps.google.com/?cid=4088010346870902315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cremona-ristorante-bar-genazzano.it.html

### 5. Affittacamere La Città Vecchia
- **id:** `dacb3459-8c2e-4ec3-b056-019f01c164a7`
- **source:** onboarding
- **slug:** `affittacamere-la-citta-vecchia-genova`
- **città:** Genova
- **indirizzo:** Via delle Grazie, 13/4, 16128 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-citta-vecchia-genova
- **sito:** https://lacittavecchia.net/bandb/
- **Google Maps:** https://maps.google.com/?cid=26379163322909125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-citta-vecchia-genova.it.html

### 6. Albergo Argentina
- **id:** `7865a7a9-b0b1-4248-b7d5-13d01031b2f6`
- **source:** onboarding
- **slug:** `albergo-argentina-genova`
- **città:** Genova
- **indirizzo:** Via Gropallo, 4, 16122 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-argentina-genova
- **sito:** https://relait.cyou/albergo-argentina-930ihj
- **Google Maps:** https://maps.google.com/?cid=7702083424919902933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-argentina-genova.it.html

### 7. Albergo Boccadasse
- **id:** `db6eabfa-4c76-4b24-97c1-40f6ada8750c`
- **source:** onboarding
- **slug:** `albergo-boccadasse-genova`
- **città:** Genova
- **indirizzo:** Via Boccadasse, 14A, 16146 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-boccadasse-genova
- **sito:** http://www.hotelboccadasse.com/
- **Google Maps:** https://maps.google.com/?cid=13292673587915963803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-boccadasse-genova.it.html

### 8. Albergo Caffaro
- **id:** `75b39957-6c0c-4a8f-b905-7366e403deba`
- **source:** onboarding
- **slug:** `albergo-caffaro-genova`
- **città:** Genova
- **indirizzo:** Via Caffaro, 3/14, 16124 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-caffaro-genova
- **sito:** http://www.albergocaffaro.it/
- **Google Maps:** https://maps.google.com/?cid=17957960217411762527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-caffaro-genova.it.html

### 9. Albergo Diana
- **id:** `24b01643-b04a-4c36-aea2-ba78ed5b3dea`
- **source:** onboarding
- **slug:** `albergo-diana-genova`
- **città:** Genova
- **indirizzo:** Salita Inferiore di Santa Tecla, 20A, 16132 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diana-genova
- **sito:** http://locandadiana.com/
- **Google Maps:** https://maps.google.com/?cid=1127219565279810923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diana-genova.it.html

### 10. Albergo Locanda Alambra
- **id:** `b69a4723-70ba-4454-80ba-be1a7c49879e`
- **source:** onboarding
- **slug:** `albergo-locanda-alambra-genova`
- **città:** Genova
- **indirizzo:** Via XX Settembre, 36/8/2 Piano, 16121 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-locanda-alambra-genova
- **sito:** https://www.albergolocandaalambra.top/
- **Google Maps:** https://maps.google.com/?cid=7484793424626551556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-locanda-alambra-genova.it.html

### 11. Albergo Novecento 1 stella
- **id:** `88666959-7d16-4a00-bbfd-fa23b51d1cac`
- **source:** onboarding
- **slug:** `albergo-novecento-1-stella-genova`
- **città:** Genova
- **indirizzo:** Via Gropallo, 4/interno 12, 16122 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-novecento-1-stella-genova
- **sito:** http://www.albergonovecento.com/
- **Google Maps:** https://maps.google.com/?cid=16544354631938335545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-novecento-1-stella-genova.it.html

### 12. Albergo Royal
- **id:** `ce0756fd-9602-4cf2-9b57-bf3a1b932e52`
- **source:** onboarding
- **slug:** `albergo-royal-genova`
- **città:** Genova
- **indirizzo:** Via di Prè, 59, 16126 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-royal-genova
- **sito:** http://www.hotelroyalgenova.it/
- **Google Maps:** https://maps.google.com/?cid=11473882979366889515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-royal-genova.it.html

### 13. Albino B&B
- **id:** `6c2aca91-e03f-4a00-92ca-9e317ab59511`
- **source:** onboarding
- **slug:** `albino-b-b-genova`
- **città:** Genova
- **indirizzo:** Salita delle Fieschine, 7/7, 16122 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albino-b-b-genova
- **sito:** https://bookin.cyou/albino-villa-03iczr
- **Google Maps:** https://maps.google.com/?cid=16221582078723443713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albino-b-b-genova.it.html

### 14. B&B Al Fronte del Porto
- **id:** `fea769e8-95e6-44d1-aa80-f7265323ef2c`
- **source:** onboarding
- **slug:** `b-b-al-fronte-del-porto-genova`
- **città:** Genova
- **indirizzo:** Via Bruno Buozzi, 18, 16126 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-fronte-del-porto-genova
- **sito:** https://www.hotelsitalian.com/bb-al-fronte-del-porto/
- **Google Maps:** https://maps.google.com/?cid=3985732463041374061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-fronte-del-porto-genova.it.html

### 15. B&B Cà dei Frè
- **id:** `a91614dd-8777-4af4-bf18-226a6df2321c`
- **source:** onboarding
- **slug:** `b-b-ca-dei-fre-genova`
- **città:** Genova
- **indirizzo:** Via di Serropiano, 13/b, 16165 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-dei-fre-genova
- **sito:** http://www.cadeifre.it/
- **Google Maps:** https://maps.google.com/?cid=4908846479153639315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-dei-fre-genova.it.html

### 16. B&B Erba Luisa
- **id:** `0620de45-574b-47c6-b770-da9a3e5948da`
- **source:** onboarding
- **slug:** `b-b-erba-luisa-genova`
- **città:** Genova
- **indirizzo:** Via Ceranesi, 6, 16164 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-erba-luisa-genova
- **sito:** https://beb.it/erbaluisa
- **Google Maps:** https://maps.google.com/?cid=8388524351895468073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-erba-luisa-genova.it.html

### 17. B&B Gaslini & Mare
- **id:** `7f9c8319-ffb9-49c3-b625-b2209578dda9`
- **source:** onboarding
- **slug:** `b-b-gaslini-mare-genova`
- **città:** Genova
- **indirizzo:** Via Redipuglia, 5, 16147 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gaslini-mare-genova
- **sito:** https://sites.google.com/view/bbgaslini
- **Google Maps:** https://maps.google.com/?cid=7422605105140263837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gaslini-mare-genova.it.html

### 18. B&B HOTEL Genova City Center
- **id:** `92545cc1-7a70-4776-aa21-bd0caf4c4080`
- **source:** onboarding
- **slug:** `b-b-hotel-genova-city-center-genova`
- **città:** Genova
- **indirizzo:** fronte Carabinieri, Corso Andrea Podesta', 18, 16128 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-genova-city-center-genova
- **sito:** https://www.hotel-bb.com/it/hotel/genova-city-center?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=10982975323652886612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-genova-city-center-genova.it.html

### 19. B&B HOTEL Genova Principe
- **id:** `3532dafc-bf4b-404f-83de-5972801178f8`
- **source:** onboarding
- **slug:** `b-b-hotel-genova-principe-genova`
- **città:** Genova
- **indirizzo:** Piazza Acquaverde, 1, 16100 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-genova-principe-genova
- **sito:** https://www.hotel-bb.com/it/hotel/genova-principe?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=10248783954846709261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-genova-principe-genova.it.html

### 20. B&B Il Vico di Genova CIN ITO1OO25B4RNUYF3U7
- **id:** `866f02b1-7233-4d90-8894-0c8bdb325507`
- **source:** onboarding
- **slug:** `b-b-il-vico-di-genova-cin-ito1oo25b4rnuyf3u7-genova`
- **città:** Genova
- **indirizzo:** Vico del Dragone, 4, 16128 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vico-di-genova-cin-ito1oo25b4rnuyf3u7-genova
- **sito:** http://www.ilvicogenova.it/
- **Google Maps:** https://maps.google.com/?cid=3836205189608864731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vico-di-genova-cin-ito1oo25b4rnuyf3u7-genova.it.html

### 21. B&B Italian Guest Genova
- **id:** `e717cf63-0069-446c-a7f9-a6b7238332a1`
- **source:** onboarding
- **slug:** `b-b-italian-guest-genova-genova`
- **città:** Genova
- **indirizzo:** Via Balbi, 15, 16126 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-italian-guest-genova-genova
- **sito:** https://wa.me/message/RZQGQ2R3EFXYG1
- **Google Maps:** https://maps.google.com/?cid=10651598469164556596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-italian-guest-genova-genova.it.html

### 22. B&B La Piazzetta Rooms
- **id:** `d34e1bcf-fcb6-420a-8a78-000a58e9e25d`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-rooms-genova`
- **città:** Genova
- **indirizzo:** Piazza di S. Matteo, 19, 16123 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-rooms-genova
- **sito:** http://lapiazzettarooms.com/
- **Google Maps:** https://maps.google.com/?cid=9781771673312174477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-rooms-genova.it.html

### 23. Bed & Breakfast Edel
- **id:** `9290defd-1519-4749-9258-b1bbd5e99c12`
- **source:** onboarding
- **slug:** `bed-breakfast-edel-genova`
- **città:** Genova
- **indirizzo:** Via Giuseppe Casaregis, 45/interno 6, 16129 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-edel-genova
- **sito:** https://direct-book.com/properties/bedbreakfastedel
- **Google Maps:** https://maps.google.com/?cid=18372495245830637849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-edel-genova.it.html

### 24. Best Western Hotel Porto Antico
- **id:** `84ddc76d-dc51-43de-8a19-b10256ffb531`
- **source:** onboarding
- **slug:** `best-western-hotel-porto-antico-genova`
- **città:** Genova
- **indirizzo:** Via al Ponte Calvi, 5, 16124 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-porto-antico-genova
- **sito:** http://www.hotelportoantico.it/
- **Google Maps:** https://maps.google.com/?cid=15003793597035890282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-porto-antico-genova.it.html

### 25. Casa per ferie Collegio Emiliani
- **id:** `85ba142a-52c5-4264-b25e-b4d8b85b8b0b`
- **source:** onboarding
- **slug:** `casa-per-ferie-collegio-emiliani-genova`
- **città:** Genova
- **indirizzo:** Via Andrea Provana di Leyni, 15, 16167 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-per-ferie-collegio-emiliani-genova
- **sito:** http://www.collegioemiliani.it/accoglienza/
- **Google Maps:** https://maps.google.com/?cid=13233064476729766703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-per-ferie-collegio-emiliani-genova.it.html

### 26. Céline Bed & Breakfast
- **id:** `0e6820f6-2d5f-4679-b35c-7ac26dc36185`
- **source:** onboarding
- **slug:** `celine-bed-breakfast-genova`
- **città:** Genova
- **indirizzo:** Corso Sardegna, 40a, 16142 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/celine-bed-breakfast-genova
- **sito:** https://celine-bed-brekfast.webador.it/
- **Google Maps:** https://maps.google.com/?cid=2486926301449924576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/celine-bed-breakfast-genova.it.html

### 27. Central City Genova
- **id:** `076ab708-8a3f-4c93-9f2d-356a0b90db64`
- **source:** onboarding
- **slug:** `central-city-genova-genova`
- **città:** Genova
- **indirizzo:** Via Giuseppe Macaggi, 21 NERO/int 13, 16121 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-city-genova-genova
- **sito:** https://sites.google.com/view/central-city-genova/
- **Google Maps:** https://maps.google.com/?cid=14805916102137452244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-city-genova-genova.it.html

### 28. Genova dei Rolli
- **id:** `92b32810-2650-4070-b158-f53c7001af41`
- **source:** onboarding
- **slug:** `genova-dei-rolli-genova`
- **città:** Genova
- **indirizzo:** Via della Maddalena, 31/4, 16124 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/genova-dei-rolli-genova
- **sito:** http://www.genovadeirolli.it/
- **Google Maps:** https://maps.google.com/?cid=8177362070299114700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/genova-dei-rolli-genova.it.html

### 29. Genova Rooms serra
- **id:** `707f6448-179e-4858-a198-f0708d9c93f1`
- **source:** onboarding
- **slug:** `genova-rooms-serra-genova`
- **città:** Genova
- **indirizzo:** Via Serra, 6, 16121 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/genova-rooms-serra-genova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8841772326717722404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/genova-rooms-serra-genova.it.html

### 30. Guest house Roma, Genova
- **id:** `5a71df06-6ddd-41ed-97b0-79102d8efba1`
- **source:** onboarding
- **slug:** `guest-house-roma-genova-genova`
- **città:** Genova
- **indirizzo:** Via Roma, 3, 16121 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-roma-genova-genova
- **sito:** http://www.guesthouseroma.net/
- **Google Maps:** https://maps.google.com/?cid=4803594426381470943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-roma-genova-genova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
