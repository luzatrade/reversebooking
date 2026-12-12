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

## Batch 340 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa Emilia
- **id:** `112b7e15-2a5f-4e86-9e17-3dad978ac53b`
- **source:** onboarding
- **slug:** `b-b-villa-emilia-castronno`
- **città:** Castronno
- **indirizzo:** Via Mottarone, 7, 21040 Castronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-emilia-castronno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16601003540547262349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-emilia-castronno.it.html

### 2. B&B VillaMonterosa
- **id:** `1ab4ece7-78c2-4f2a-94a7-263fcc298708`
- **source:** onboarding
- **slug:** `b-b-villamonterosa-castronno`
- **città:** Castronno
- **indirizzo:** Via Gioacchino Rossini, 4, 21040 Castronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villamonterosa-castronno
- **sito:** http://www.villamonterosa.eu/
- **Google Maps:** https://maps.google.com/?cid=17047574267174270679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villamonterosa-castronno.it.html

### 3. Villa le Rondini
- **id:** `2f0214b7-6977-47b9-91dd-12d9fd4535f5`
- **source:** onboarding
- **slug:** `villa-le-rondini-castronno`
- **città:** Castronno
- **indirizzo:** Via Cavour, 22, 21040 Castronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-rondini-castronno
- **sito:** https://www.facebook.com/bbvillalerondini2014
- **Google Maps:** https://maps.google.com/?cid=6894584450381408235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-rondini-castronno.it.html

### 4. Hotel Palma Costa Gioiosa
- **id:** `878867d1-232a-45d0-9bda-a0bf26b20d35`
- **source:** onboarding
- **slug:** `hotel-palma-costa-gioiosa-castropignano`
- **città:** Castropignano
- **indirizzo:** SS618, 86010 Castropignano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palma-costa-gioiosa-castropignano
- **sito:** https://rentit.cyou/palma-costa-gioiosa-v00o7l
- **Google Maps:** https://maps.google.com/?cid=5235954825383942380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palma-costa-gioiosa-castropignano.it.html

### 5. Tre Archi
- **id:** `2fc18eba-466e-458f-8dd1-0b9008646e96`
- **source:** onboarding
- **slug:** `tre-archi-castropignano`
- **città:** Castropignano
- **indirizzo:** Contrada Vicenne, 34, 86010 Castropignano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tre-archi-castropignano
- **sito:** https://tre-archi.avventurainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15221100510197274955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tre-archi-castropignano.it.html

### 6. Villa D'Evoli
- **id:** `d7bb26e2-b2cc-41e3-966c-e00cb06922dc`
- **source:** onboarding
- **slug:** `villa-d-evoli-castropignano`
- **città:** Castropignano
- **indirizzo:** Contrada Lacone, 22, 86010 Castropignano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-d-evoli-castropignano
- **sito:** https://www.villadevoli.com/
- **Google Maps:** https://maps.google.com/?cid=2117557987021763107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-d-evoli-castropignano.it.html

### 7. B&B civico 51
- **id:** `26a5a7d9-2c2f-4260-8537-aa6f5e3312e4`
- **source:** onboarding
- **slug:** `b-b-civico-51-castroreale`
- **città:** Castroreale
- **indirizzo:** Corso Palmiro Togliatti, 51 A, 98044 Cattafi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico-51-castroreale
- **sito:** https://www.instagram.com/beb.civico51?igsh=MWxmejk2dmdta3djZg==
- **Google Maps:** https://maps.google.com/?cid=10903223337534708634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico-51-castroreale.it.html

### 8. B&B Le 2 Cantine
- **id:** `14627a04-edd4-4d42-82bd-40902526b47a`
- **source:** onboarding
- **slug:** `b-b-le-2-cantine-castroreale`
- **città:** Castroreale
- **indirizzo:** Via S. Pietro, 9, 98053 Castroreale ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-2-cantine-castroreale
- **sito:** https://le2cantine.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1664535282408864602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-2-cantine-castroreale.it.html

### 9. B&B Màkari holiday home
- **id:** `6d30f87d-2488-4fbe-bde8-6f8406516d0d`
- **source:** onboarding
- **slug:** `b-b-makari-holiday-home-castroreale`
- **città:** Castroreale
- **indirizzo:** Via Catili, 105, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-makari-holiday-home-castroreale
- **sito:** https://makari.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1994184267953378272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-makari-holiday-home-castroreale.it.html

### 10. B&b Nuovo Borgo
- **id:** `8eeb8871-a4db-488a-87ee-9bbdb4aa778b`
- **source:** onboarding
- **slug:** `b-b-nuovo-borgo-castroreale`
- **città:** Castroreale
- **indirizzo:** Corso Cavour, 5, 98060 Campogrande ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nuovo-borgo-castroreale
- **sito:** http://www.nuovoborgotripi.it/
- **Google Maps:** https://maps.google.com/?cid=18169232111160379407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nuovo-borgo-castroreale.it.html

### 11. La casa di Maria
- **id:** `11d99d11-5732-46aa-a756-eecdd5f19af7`
- **source:** onboarding
- **slug:** `la-casa-di-maria-castroreale`
- **città:** Castroreale
- **indirizzo:** Corso Umberto I, 16, 98053 Castroreale ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-maria-castroreale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3820440931116173083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-maria-castroreale.it.html

### 12. Shining Moon
- **id:** `551f82e4-721d-4da5-b9ec-48987ff95ce0`
- **source:** onboarding
- **slug:** `shining-moon-castroreale`
- **città:** Castroreale
- **indirizzo:** Via Granaro, 2, 98059 Rodì Milici ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shining-moon-castroreale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3664028525848348973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shining-moon-castroreale.it.html

### 13. ALIAjazz hotel
- **id:** `6bd9c5d9-8ad5-4ca7-9e91-1f0a0d39456f`
- **source:** onboarding
- **slug:** `aliajazz-hotel-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Aliajazz - green b&bhotel, Via ietticelli, 55/a, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aliajazz-hotel-castrovillari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9904273361974793085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aliajazz-hotel-castrovillari.it.html

### 14. B&B Cristallo
- **id:** `f312f984-f127-42f3-96d0-0696398434e9`
- **source:** onboarding
- **slug:** `b-b-cristallo-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Via Giuseppe Mazzini, 12, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cristallo-castrovillari
- **sito:** https://www.bbcristallocastrovillari.com/
- **Google Maps:** https://maps.google.com/?cid=3146598389157199826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cristallo-castrovillari.it.html

### 15. B&B del Cavaliere
- **id:** `bd1243b3-3394-4504-ac0b-242a443c6913`
- **source:** onboarding
- **slug:** `b-b-del-cavaliere-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Via D. Camporota, 20, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-cavaliere-castrovillari
- **sito:** https://bb-del-cavaliere.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15204956531250659058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-cavaliere-castrovillari.it.html

### 16. B&B IL LAGHETTO
- **id:** `a8c3206f-b5d8-4649-8534-d0a112744ace`
- **source:** onboarding
- **slug:** `b-b-il-laghetto-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Via Timpone della Capanna, 12 b, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-laghetto-castrovillari
- **sito:** http://www.bebillaghetto.com/
- **Google Maps:** https://maps.google.com/?cid=1960062933702998664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-laghetto-castrovillari.it.html

### 17. Green Bed And Breakfast
- **id:** `509bb312-e1fd-44a2-ad03-2e1b963fe719`
- **source:** onboarding
- **slug:** `green-bed-and-breakfast-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Via Acquaformosa, 10, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-bed-and-breakfast-castrovillari
- **sito:** https://www.bedgreen.it/
- **Google Maps:** https://maps.google.com/?cid=6208357390428186104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-bed-and-breakfast-castrovillari.it.html

### 18. Hotel Del Sole
- **id:** `88abb08f-faf5-4eb2-b5cf-038fe53d2fb6`
- **source:** onboarding
- **slug:** `hotel-del-sole-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Contrada Bianchino, 54, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-sole-castrovillari
- **sito:** https://hotel-del-sole.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=14236082878532716458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-sole-castrovillari.it.html

### 19. Hotel la Falconara
- **id:** `43feb1ef-aa2a-48f6-ac33-4f4e8f8ddb1a`
- **source:** onboarding
- **slug:** `hotel-la-falconara-castrovillari`
- **città:** Castrovillari
- **indirizzo:** Via La Falconara, 87012 Castrovillari CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-falconara-castrovillari
- **sito:** http://www.lafalconarahotel.com/
- **Google Maps:** https://maps.google.com/?cid=6525981507436193575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-falconara-castrovillari.it.html

### 20. Albergo Agathae
- **id:** `9cbcf886-8cb7-4e36-bc8c-d4874106fe2c`
- **source:** onboarding
- **slug:** `albergo-agathae-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 229, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-agathae-catania
- **sito:** http://www.hotelagathae.it/
- **Google Maps:** https://maps.google.com/?cid=17287604960316625510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-agathae-catania.it.html

### 21. Albergo Centrale Europa
- **id:** `67da7a33-8587-4cb0-8b41-e202fefecbaa`
- **source:** onboarding
- **slug:** `albergo-centrale-europa-catania`
- **città:** Catania
- **indirizzo:** Via Vittorio Emanuele II, 167, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centrale-europa-catania
- **sito:** http://hotel-centrale-europa.com.es/
- **Google Maps:** https://maps.google.com/?cid=10991945993921034275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centrale-europa-catania.it.html

### 22. Asmundo di Gisira - Art Market Living Boutique
- **id:** `3d27c39f-2471-4be8-87d1-2fcad99db791`
- **source:** onboarding
- **slug:** `asmundo-di-gisira-art-market-living-boutique-catania`
- **città:** Catania
- **indirizzo:** V. Gisira, 40, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asmundo-di-gisira-art-market-living-boutique-catania
- **sito:** http://www.asmundodigisira.com/
- **Google Maps:** https://maps.google.com/?cid=7626656636607961637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asmundo-di-gisira-art-market-living-boutique-catania.it.html

### 23. B&B | Affittacamere City Hall | Catania
- **id:** `95569b70-bcad-4341-a06f-dad3abe4fbd3`
- **source:** onboarding
- **slug:** `b-b-affittacamere-city-hall-catania-catania`
- **città:** Catania
- **indirizzo:** Via Salvatore Tomaselli, 47, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-affittacamere-city-hall-catania-catania
- **sito:** https://www.bebcityhallcatania.it/
- **Google Maps:** https://maps.google.com/?cid=10218181807270813349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-affittacamere-city-hall-catania-catania.it.html

### 24. B&B Acquadellarte
- **id:** `fa96a9b1-284f-4aae-938e-11e8350f3fd7`
- **source:** onboarding
- **slug:** `b-b-acquadellarte-catania`
- **città:** Catania
- **indirizzo:** Via Cristoforo Colombo, 46, 95121 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acquadellarte-catania
- **sito:** https://www.acquadellarte.it/
- **Google Maps:** https://maps.google.com/?cid=2096948153290589074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acquadellarte-catania.it.html

### 25. B&B Alba
- **id:** `e4aba79d-d0c1-43ca-a9f4-982021b9364c`
- **source:** onboarding
- **slug:** `b-b-alba-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 196, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alba-catania
- **sito:** http://www.bebalba.it/
- **Google Maps:** https://maps.google.com/?cid=4123908461633098937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alba-catania.it.html

### 26. B&B HOTEL Catania City Center
- **id:** `754c09a9-90f3-4c2d-be8b-e049c2cedf21`
- **source:** onboarding
- **slug:** `b-b-hotel-catania-city-center-catania`
- **città:** Catania
- **indirizzo:** C.so Sicilia, 32, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-catania-city-center-catania
- **sito:** https://www.hotel-bb.com/it/hotel/catania-city-center?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=13115354506284783427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-catania-city-center-catania.it.html

### 27. B&B Il Daviduccio
- **id:** `e602b173-3f8c-4e67-bd1c-095b6e1362eb`
- **source:** onboarding
- **slug:** `b-b-il-daviduccio-catania`
- **città:** Catania
- **indirizzo:** Via Sant'Anna, 20, 95124 Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-daviduccio-catania
- **sito:** http://www.ildaviduccio.com/
- **Google Maps:** https://maps.google.com/?cid=1366188711377672514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-daviduccio-catania.it.html

### 28. B&B l'Elefante
- **id:** `3e882f9a-d144-4be3-8f39-5ce7d387b1f5`
- **source:** onboarding
- **slug:** `b-b-l-elefante-catania`
- **città:** Catania
- **indirizzo:** Via Etnea, 228, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-elefante-catania
- **sito:** http://www.bblelefante.com/
- **Google Maps:** https://maps.google.com/?cid=5116575180866800826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-elefante-catania.it.html

### 29. B&B Suite Inn Catania
- **id:** `e3e5d809-bf29-4f82-a476-fe41e6c4e140`
- **source:** onboarding
- **slug:** `b-b-suite-inn-catania-catania`
- **città:** Catania
- **indirizzo:** Via Vittorio Emanuele II, 108, 95131 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-suite-inn-catania-catania
- **sito:** https://www.suiteinn.eu/
- **Google Maps:** https://maps.google.com/?cid=262157938433398051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-suite-inn-catania-catania.it.html

### 30. BAD - Bed & Breakfast and Design
- **id:** `ad816442-c5be-4544-beb5-4d0174804d68`
- **source:** onboarding
- **slug:** `bad-bed-breakfast-and-design-catania`
- **città:** Catania
- **indirizzo:** Via Cristoforo Colombo, 24, 95121 Catania CT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bad-bed-breakfast-and-design-catania
- **sito:** http://www.badcatania.com/
- **Google Maps:** https://maps.google.com/?cid=17422980945592609006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bad-bed-breakfast-and-design-catania.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
