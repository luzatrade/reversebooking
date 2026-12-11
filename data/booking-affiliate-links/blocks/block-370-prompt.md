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

## Batch 370 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ristorante Albergo "Da Maurizio"
- **id:** `9482a967-1d89-4853-9b90-3c9e64dbec6c`
- **source:** onboarding
- **slug:** `ristorante-albergo-da-maurizio-cravanzana`
- **città:** Cravanzana
- **indirizzo:** Via Luigi Einaudi, 5, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-da-maurizio-cravanzana
- **sito:** https://www.ristorantedamaurizio.it/
- **Google Maps:** https://maps.google.com/?cid=8314694159606393534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-da-maurizio-cravanzana.it.html

### 2. Villa Alta Langa
- **id:** `177130f1-90bf-44bc-ba36-a3241083a601`
- **source:** onboarding
- **slug:** `villa-alta-langa-cravanzana`
- **città:** Cravanzana
- **indirizzo:** SP31, 5, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-alta-langa-cravanzana
- **sito:** http://www.villaaltalanga.it/
- **Google Maps:** https://maps.google.com/?cid=4082758282752432603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-alta-langa-cravanzana.it.html

### 3. GHV Hotel & SPA
- **id:** `d21282f0-8c0c-4dd6-a06c-76166b7786e8`
- **source:** onboarding
- **slug:** `ghv-hotel-spa-creazzo`
- **città:** Creazzo
- **indirizzo:** Via Carpaneda, 5, 36051 Creazzo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ghv-hotel-spa-creazzo
- **sito:** http://www.ghvhotel.com/
- **Google Maps:** https://maps.google.com/?cid=98258420252241683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ghv-hotel-spa-creazzo.it.html

### 4. Gli Olmi
- **id:** `0535d3c8-f982-499c-9a11-f1c0740d9cb2`
- **source:** onboarding
- **slug:** `gli-olmi-creazzo`
- **città:** Creazzo
- **indirizzo:** Via Como, 2, 36051 Creazzo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-olmi-creazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3378995122482123827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-olmi-creazzo.it.html

### 5. Villa Valmarana De Toni-Dimora Storica
- **id:** `6aedce70-0fd6-4b0b-9459-e6413e99d8c8`
- **source:** onboarding
- **slug:** `villa-valmarana-de-toni-dimora-storica-creazzo`
- **città:** Creazzo
- **indirizzo:** villavalmaranadetoni@gmail.com, Via IV Novembre, 13, 36051 Creazzo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-valmarana-de-toni-dimora-storica-creazzo
- **sito:** http://villavalmaranadetoni.it/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=10525521006600166233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-valmarana-de-toni-dimora-storica-creazzo.it.html

### 6. L'albero delle noci B&B
- **id:** `69678e2a-953b-4a05-a938-d578a722e79b`
- **source:** onboarding
- **slug:** `l-albero-delle-noci-b-b-abbadia-lariana`
- **città:** Crebbio
- **indirizzo:** Via del Pozzo, 15, 23821 Crebbio (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-albero-delle-noci-b-b-abbadia-lariana
- **sito:** http://www.alberodellenoci.it/
- **Google Maps:** https://maps.google.com/?cid=9827293766053184811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-albero-delle-noci-b-b-abbadia-lariana.it.html

### 7. Casale905
- **id:** `f8c1974f-8969-4be2-93b8-c0d823eda690`
- **source:** onboarding
- **slug:** `casale905-crecchio`
- **città:** Crecchio
- **indirizzo:** SS538, 84, 66026 Crecchio CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale905-crecchio
- **sito:** http://www.casale905.it/
- **Google Maps:** https://maps.google.com/?cid=13096539483414154244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale905-crecchio.it.html

### 8. Agriturismo "Cascina Dei Prati"
- **id:** `820127d8-6ddf-4e74-874f-caff52b2f175`
- **source:** onboarding
- **slug:** `agriturismo-cascina-dei-prati-credaro`
- **città:** Credaro
- **indirizzo:** Via dei Dossi, 23, 24060 Credaro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-dei-prati-credaro
- **sito:** http://www.cascinadeiprati.it/
- **Google Maps:** https://maps.google.com/?cid=17745770785770589197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-dei-prati-credaro.it.html

### 9. B&B Gledizia
- **id:** `5c0edf9d-e8ec-49ca-aebb-97f3c8e1430c`
- **source:** onboarding
- **slug:** `b-b-gledizia-credaro`
- **città:** Credaro
- **indirizzo:** Via Pietra di Credaro, 27, 24060 Credaro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gledizia-credaro
- **sito:** http://www.bbgledizia.it/contatti.htm
- **Google Maps:** https://maps.google.com/?cid=3833184776996607061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gledizia-credaro.it.html

### 10. Agriturismo Cascina Loghetto
- **id:** `a15cf466-3e1d-4205-b00b-c6642fe91151`
- **source:** onboarding
- **slug:** `agriturismo-cascina-loghetto-crema`
- **città:** Crema
- **indirizzo:** Via Milano, 42, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-loghetto-crema
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13043726100367834016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-loghetto-crema.it.html

### 11. Agriturismo La Costa
- **id:** `70733c22-03e5-47f1-90d2-75e175a41758`
- **source:** onboarding
- **slug:** `agriturismo-la-costa-crema`
- **città:** Crema
- **indirizzo:** Via Piacenza, 137/139, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-costa-crema
- **sito:** http://www.agriturismocosta.it/
- **Google Maps:** https://maps.google.com/?cid=14282156763731387671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-costa-crema.it.html

### 12. Albergo Antica Hostelleria
- **id:** `a025e08c-c4ec-4d3e-9c53-efa106122391`
- **source:** onboarding
- **slug:** `albergo-antica-hostelleria-crema`
- **città:** Crema
- **indirizzo:** Via Izano, 2a, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-antica-hostelleria-crema
- **sito:** http://www.anticahostelleria.it/
- **Google Maps:** https://maps.google.com/?cid=15970559468586185437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-antica-hostelleria-crema.it.html

### 13. B&B Countryhousecrema
- **id:** `a27bdd4c-56fd-41b8-8401-70ff0ce45ae6`
- **source:** onboarding
- **slug:** `b-b-countryhousecrema-crema`
- **città:** Crema
- **indirizzo:** Via Treviglio, 11, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-countryhousecrema-crema
- **sito:** http://countryhousecrema.wix.com/roomsinvilla
- **Google Maps:** https://maps.google.com/?cid=3070719920638184604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-countryhousecrema-crema.it.html

### 14. B&B delle Arti
- **id:** `76b1a16a-d510-4bcb-b97e-34b052145458`
- **source:** onboarding
- **slug:** `b-b-delle-arti-abbadia-cerreto`
- **città:** Crema
- **indirizzo:** Via Carlo Urbino, 17, 26013 Crema (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delle-arti-abbadia-cerreto
- **sito:** https://the-hotel-check.com/b-amp-b-delle-arti-crema-italy
- **Google Maps:** https://maps.google.com/?cid=15614364332346261677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delle-arti-abbadia-cerreto.it.html

### 15. B&B Piazza Duomo
- **id:** `06dded5b-3eb0-4d3c-a50f-9f4563651374`
- **source:** onboarding
- **slug:** `b-b-piazza-duomo-abbadia-cerreto`
- **città:** Crema
- **indirizzo:** Via Marazzi, 5, 26013 Crema (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-duomo-abbadia-cerreto
- **sito:** https://www.airbnb.com/rooms/1174802742848245109?guests=1&c=.pi129.pkpast_trip_share_virality&s=67&unique_share_id=bb020be0-c494-4ee6-98f6-5bbbf94324e2
- **Google Maps:** https://maps.google.com/?cid=17888467204726660422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-duomo-abbadia-cerreto.it.html

### 16. B&B San Clemente - Crema
- **id:** `a97e2db8-dba4-4bbd-8f42-a4c147f8d280`
- **source:** onboarding
- **slug:** `b-b-san-clemente-crema-crema`
- **città:** Crema
- **indirizzo:** Via Suor Maria Crocefissa di Rosa, 3, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-clemente-crema-crema
- **sito:** http://www.sanclementecrema.com/
- **Google Maps:** https://maps.google.com/?cid=18166887465577986491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-clemente-crema-crema.it.html

### 17. B&B Sangiligio
- **id:** `3f433988-1290-4819-b303-1c0aae5faa3b`
- **source:** onboarding
- **slug:** `b-b-sangiligio-crema`
- **città:** Crema
- **indirizzo:** Via Donati Pietro, 50, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sangiligio-crema
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5645319680539851583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sangiligio-crema.it.html

### 18. B&B Villa Benvenuti
- **id:** `9fb1d612-3783-4f32-8743-0b539127ef3f`
- **source:** onboarding
- **slug:** `b-b-villa-benvenuti-crema`
- **città:** Crema
- **indirizzo:** Via Torre, 20, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-benvenuti-crema
- **sito:** https://bb-villa-benvenuti.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=1352831046124090361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-benvenuti-crema.it.html

### 19. Hotel Albergo Relais Vimercati - Dimora storica a Crema
- **id:** `23ce136c-6594-41e1-a8b1-7bfa8c50cf42`
- **source:** onboarding
- **slug:** `hotel-albergo-relais-vimercati-dimora-storica-a-crema`
- **città:** Crema
- **indirizzo:** Via Vimercati, 13, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-relais-vimercati-dimora-storica-a-crema
- **sito:** https://www.relaisvimercaticrema.eu/
- **Google Maps:** https://maps.google.com/?cid=6676164031929920644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-relais-vimercati-dimora-storica-a-crema.it.html

### 20. Hotel Il Ponte di Rialto
- **id:** `ea8721eb-c223-4928-8f3c-f21cff1fe467`
- **source:** onboarding
- **slug:** `hotel-il-ponte-di-rialto-crema`
- **città:** Crema
- **indirizzo:** Via Luigi Cadorna, 7, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-ponte-di-rialto-crema
- **sito:** http://www.pontedirialto.it/
- **Google Maps:** https://maps.google.com/?cid=9940040241280115901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-ponte-di-rialto-crema.it.html

### 21. Park Hotel Residence
- **id:** `d6f5af4a-2390-4810-8226-7d1208e7c2ec`
- **source:** onboarding
- **slug:** `park-hotel-residence-crema`
- **città:** Crema
- **indirizzo:** Via IV Novembre, 51, 26013 Crema CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-residence-crema
- **sito:** http://www.parkhotelresidence.it/
- **Google Maps:** https://maps.google.com/?cid=12956334907674747135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-residence-crema.it.html

### 22. C - Rooms
- **id:** `5c30ce90-e97e-4e4a-8f76-e99b8717df77`
- **source:** onboarding
- **slug:** `c-rooms-cremella`
- **città:** Cremella
- **indirizzo:** Via Giorgio Perlasca, 19, 23894 Cremella LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-rooms-cremella
- **sito:** https://c-rooms.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=12664170949505111305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-rooms-cremella.it.html

### 23. "Albergo Maggio"
- **id:** `fa5a6a84-49f1-4fae-96c9-aa97c46c3876`
- **source:** onboarding
- **slug:** `albergo-maggio-cremeno`
- **città:** Cremeno
- **indirizzo:** Piazza S. Maria, 20, 23814 Cremeno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-maggio-cremeno
- **sito:** https://www.saliinvetta.com/mangi-qua-dormi-la/dove-dormire/3057-albergo-maggio-cremeno-lc
- **Google Maps:** https://maps.google.com/?cid=9148588050538226236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-maggio-cremeno.it.html

### 24. B&B CASCINA CORNELLA CIN: IT097029C1OAXEL54H
- **id:** `f2adb959-724e-48c8-9396-9995f66ee5ae`
- **source:** onboarding
- **slug:** `b-b-cascina-cornella-cin-it097029c1oaxel54h-cremeno`
- **città:** Cremeno
- **indirizzo:** LOC, Via Giovanni Pascoli, 16, 23814 Cremeno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-cornella-cin-it097029c1oaxel54h-cremeno
- **sito:** https://cascinacornella.it/
- **Google Maps:** https://maps.google.com/?cid=13439912631701725411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-cornella-cin-it097029c1oaxel54h-cremeno.it.html

### 25. Como's Lake Mountains
- **id:** `a37ee907-e04e-46d7-af16-d2790a171b19`
- **source:** onboarding
- **slug:** `como-s-lake-mountains-cremeno`
- **città:** Cremeno
- **indirizzo:** Via Noccoli, 5, 23814 Cremeno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-s-lake-mountains-cremeno
- **sito:** http://www.comoslakemountains.it/
- **Google Maps:** https://maps.google.com/?cid=7124749035579936052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-s-lake-mountains-cremeno.it.html

### 26. Guest House Il Borgo del Castello
- **id:** `484e25de-d689-47ee-b5e1-6e8f085f7b94`
- **source:** onboarding
- **slug:** `guest-house-il-borgo-del-castello-cremolino`
- **città:** Cremolino
- **indirizzo:** Via Amorina, 16, 15010 Cremolino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-il-borgo-del-castello-cremolino
- **sito:** https://www.ilborgodelcastello.it/
- **Google Maps:** https://maps.google.com/?cid=235393921945326565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-il-borgo-del-castello-cremolino.it.html

### 27. Hemanaire | Slow Living Valley
- **id:** `6d131d04-a6ec-45f7-b053-0e563352e760`
- **source:** onboarding
- **slug:** `hemanaire-slow-living-valley-cremolino`
- **città:** Cremolino
- **indirizzo:** Via Piazze, 25, 15010 Cremolino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hemanaire-slow-living-valley-cremolino
- **sito:** http://www.hemanaire.com/
- **Google Maps:** https://maps.google.com/?cid=7805139367203132837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hemanaire-slow-living-valley-cremolino.it.html

### 28. Hotel Ristorante La Bruceta
- **id:** `9724cd85-6c1e-462e-87b1-7aea5870e7dc`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-bruceta-cremolino`
- **città:** Cremolino
- **indirizzo:** Via Bruceta, 2, 15010 Cremolino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-bruceta-cremolino
- **sito:** http://www.labruceta.it/
- **Google Maps:** https://maps.google.com/?cid=900988528362673687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-bruceta-cremolino.it.html

### 29. Agriturismo Cascina Nuova
- **id:** `6bdaf464-75b9-4f10-baa1-a26a5eb79236`
- **source:** onboarding
- **slug:** `agriturismo-cascina-nuova-cremona`
- **città:** Cremona
- **indirizzo:** Via Cà del Binda, 4, 26100 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-nuova-cremona
- **sito:** https://www.agriturismocascinanuova.it/
- **Google Maps:** https://maps.google.com/?cid=1394268574458813858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-nuova-cremona.it.html

### 30. Agriturismo San Carlo
- **id:** `ba8f8cb3-e4db-4e19-81e3-f07c5eb0dfa5`
- **source:** onboarding
- **slug:** `agriturismo-san-carlo-cremona`
- **città:** Cremona
- **indirizzo:** Piazza Martiri della Libertà, 22, 26033 Cremona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-carlo-cremona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3335640111351888659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-carlo-cremona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
