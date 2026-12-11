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

## Batch 569 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Tratturo
- **id:** `70ac2980-cb56-46e5-bc85-71af596f70fc`
- **source:** onboarding
- **slug:** `b-b-il-tratturo-borrello`
- **città:** San Pietro Avellana
- **indirizzo:** Corso S. Rocco, 60, 86088 San Pietro Avellana IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tratturo-borrello
- **sito:** http://www.bebiltratturo.com/chisiamo.php
- **Google Maps:** https://maps.google.com/?cid=12721930228660804068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tratturo-borrello.it.html

### 2. Hotel Ristorante Villa Pegaso
- **id:** `6d0b8b41-fa60-426f-8f7a-afe334ce52c7`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-pegaso-san-pietro-infine`
- **città:** San Pietro Infine
- **indirizzo:** Via Casilina, 19, km, 151, 81049 San Pietro Infine CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-pegaso-san-pietro-infine
- **sito:** https://www.hotelvillapegaso.it/
- **Google Maps:** https://maps.google.com/?cid=12761910772741687010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-pegaso-san-pietro-infine.it.html

### 3. El Piron di Giuliana Faggiana
- **id:** `d5ea32a8-c3d7-4f96-b2aa-59514a11cfff`
- **source:** onboarding
- **slug:** `el-piron-di-giuliana-faggiana-san-pietro-mussolino`
- **città:** San Pietro Mussolino
- **indirizzo:** Via Giovanni XXIII Papa, 2, 36070 San Pietro Mussolino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/el-piron-di-giuliana-faggiana-san-pietro-mussolino
- **sito:** http://locanda-el-piron.org.es/
- **Google Maps:** https://maps.google.com/?cid=11951944236818970716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/el-piron-di-giuliana-faggiana-san-pietro-mussolino.it.html

### 4. Agriturismo Il Pozzo dei Desideri
- **id:** `75d45941-ed55-44d9-af7f-03df966f7b42`
- **source:** onboarding
- **slug:** `agriturismo-il-pozzo-dei-desideri-san-pio-delle-camere`
- **città:** San Pio delle Camere
- **indirizzo:** Via della Torre, 67020 San Pio delle Camere AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-pozzo-dei-desideri-san-pio-delle-camere
- **sito:** https://www.il-pozzo-dei-desideri.it/
- **Google Maps:** https://maps.google.com/?cid=4717844849449572634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-pozzo-dei-desideri-san-pio-delle-camere.it.html

### 5. B&B La grotta di nonno Vittorio
- **id:** `859b4fd9-ff27-4e3a-9733-7bc223771ee2`
- **source:** onboarding
- **slug:** `b-b-la-grotta-di-nonno-vittorio-san-pio-delle-camere`
- **città:** San Pio delle Camere
- **indirizzo:** Via Carapelle, 5, 67020 San Pio delle Camere AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grotta-di-nonno-vittorio-san-pio-delle-camere
- **sito:** https://la-grotta-di-nonno-vittorio.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=13201018661249144684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grotta-di-nonno-vittorio-san-pio-delle-camere.it.html

### 6. Ospitalità Santo Stefano
- **id:** `3e2fba3e-4b28-4c99-8cb5-6ac54badb746`
- **source:** onboarding
- **slug:** `ospitalita-santo-stefano-san-pio-delle-camere`
- **città:** San Pio delle Camere
- **indirizzo:** SS17, KM 58.285, 67020 San Pio delle Camere AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitalita-santo-stefano-san-pio-delle-camere
- **sito:** https://ospitalit-santo-stefano.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=9896656386550208969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitalita-santo-stefano-san-pio-delle-camere.it.html

### 7. Albergo Papillon
- **id:** `21e10b1e-643f-42db-b479-f5a33c277193`
- **source:** onboarding
- **slug:** `albergo-papillon-san-polo-d-enza`
- **città:** San Polo d'Enza
- **indirizzo:** Piazza G. Matteotti, 5, 42020 San Polo d'Enza RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-papillon-san-polo-d-enza
- **sito:** https://www.hotelpapillon.re.it/
- **Google Maps:** https://maps.google.com/?cid=14368982049007502979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-papillon-san-polo-d-enza.it.html

### 8. MoMa Roof Garden
- **id:** `c4549c1b-9936-459f-8cda-4887108e0862`
- **source:** onboarding
- **slug:** `moma-roof-garden-san-polo-matese`
- **città:** San Polo Matese
- **indirizzo:** Località Rio Freddo, 2, 86020 San Polo Matese CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moma-roof-garden-san-polo-matese
- **sito:** https://momaroofgarden.it/
- **Google Maps:** https://maps.google.com/?cid=13137613441038997112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moma-roof-garden-san-polo-matese.it.html

### 9. Why Not B&B
- **id:** `16d3e3c1-ca4b-4b2d-8a16-99fb6b37f31a`
- **source:** onboarding
- **slug:** `why-not-b-b-san-polo-matese`
- **città:** San Polo Matese
- **indirizzo:** Contrada Fonteiaova 38bis, 86020 San Polo Matese CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/why-not-b-b-san-polo-matese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=613937499168875797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/why-not-b-b-san-polo-matese.it.html

### 10. La Meridiana Country House
- **id:** `b01baa99-14fe-4cf9-8c06-260d82b63c95`
- **source:** onboarding
- **slug:** `la-meridiana-country-house-san-potito-sannitico`
- **città:** San Potito Sannitico
- **indirizzo:** Via Starza, 5, 81016 San Potito Sannitico CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meridiana-country-house-san-potito-sannitico
- **sito:** http://www.meridianadelmatese.com/
- **Google Maps:** https://maps.google.com/?cid=9724206993800238083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meridiana-country-house-san-potito-sannitico.it.html

### 11. Country House Pietra Bianca
- **id:** `6aef29be-dac1-46e7-91b8-1a42d2df2e13`
- **source:** onboarding
- **slug:** `country-house-pietra-bianca-san-potito-ultra`
- **città:** San Potito Ultra
- **indirizzo:** Contrada Pietrabianca, 22, 83050 San Potito Ultra AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-pietra-bianca-san-potito-ultra
- **sito:** https://www.hotelpietrabianca.com/
- **Google Maps:** https://maps.google.com/?cid=8701517085325481418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-pietra-bianca-san-potito-ultra.it.html

### 12. B&B White One
- **id:** `268f3a8f-2d7f-40c4-a5a4-80dc22851b26`
- **source:** onboarding
- **slug:** `b-b-white-one-san-prisco`
- **città:** San Prisco
- **indirizzo:** Via Parito, 81054 San Prisco CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-white-one-san-prisco
- **sito:** https://stayspot.eu/bnb-white-one-san-prisco
- **Google Maps:** https://maps.google.com/?cid=8700055907148299332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-white-one-san-prisco.it.html

### 13. CONFIDENCE HOTEL SAN SILVESTRO
- **id:** `2ba9948f-fd2b-4170-b9a4-e1e986d67e77`
- **source:** onboarding
- **slug:** `confidence-hotel-san-silvestro-san-prospero`
- **città:** San Prospero
- **indirizzo:** Via Canaletto, 129, 41030 San Prospero MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confidence-hotel-san-silvestro-san-prospero
- **sito:** https://hotelsansilvestro.eu/
- **Google Maps:** https://maps.google.com/?cid=13520402526782982609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confidence-hotel-san-silvestro-san-prospero.it.html

### 14. Hotel Corte Vecchia
- **id:** `90761ed8-bbd6-4304-8eec-70ec6d1fdb22`
- **source:** onboarding
- **slug:** `hotel-corte-vecchia-san-prospero`
- **città:** San Prospero
- **indirizzo:** Via S. Geminiano, 1, 41030 San Prospero MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corte-vecchia-san-prospero
- **sito:** http://www.cortevecchia.com/
- **Google Maps:** https://maps.google.com/?cid=3419245303846066348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corte-vecchia-san-prospero.it.html

### 15. A casa di Carla B&B
- **id:** `97a8d790-c121-4837-a026-e96a19ec4ef0`
- **source:** onboarding
- **slug:** `a-casa-di-carla-b-b-aramengo`
- **città:** San Raffaele Cimena
- **indirizzo:** Via Maestra, 5, 10090 San Raffaele Cimena TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-carla-b-b-aramengo
- **sito:** http://www.acasadicarla.com/
- **Google Maps:** https://maps.google.com/?cid=17569797677008402935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-carla-b-b-aramengo.it.html

### 16. B&B Al Bric
- **id:** `2678d188-728f-42ea-9b2b-d2eb9bd241c0`
- **source:** onboarding
- **slug:** `b-b-al-bric-albugnano`
- **città:** San Raffaele Cimena
- **indirizzo:** Via Trotta, 3, 10090 San Raffaele Cimena TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-bric-albugnano
- **sito:** https://bbalbric.com/
- **Google Maps:** https://maps.google.com/?cid=16152215429230343523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-bric-albugnano.it.html

### 17. Agriturismo Erbanito
- **id:** `dc6c15f1-e3da-4c8e-919a-43be72c525ea`
- **source:** onboarding
- **slug:** `agriturismo-erbanito-san-rufo`
- **città:** San Rufo
- **indirizzo:** Contrada Palizzo, 6, 84030 San Rufo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-erbanito-san-rufo
- **sito:** http://www.erbanitoagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=6394539388870264074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-erbanito-san-rufo.it.html

### 18. La Casetta
- **id:** `633fc4ff-6961-414d-b6b3-09ed4c924bde`
- **source:** onboarding
- **slug:** `la-casetta-san-salvatore-monferrato`
- **città:** San Salvatore Monferrato
- **indirizzo:** Via Gustavo Bisoglio, 32bis, 15046 San Salvatore Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-san-salvatore-monferrato
- **sito:** https://beb.it/lacasettaaffittacamere
- **Google Maps:** https://maps.google.com/?cid=13462948306857299792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-san-salvatore-monferrato.it.html

### 19. Agriturismo - Bed and Breakfast Masseria Mezzanotte
- **id:** `99bee07e-a98e-4455-9485-f9733c329556`
- **source:** onboarding
- **slug:** `agriturismo-bed-and-breakfast-masseria-mezzanott-san-salvatore-telesino`
- **città:** San Salvatore Telesino
- **indirizzo:** Via Corte Nocera, 28, 82030 San Salvatore Telesino BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bed-and-breakfast-masseria-mezzanott-san-salvatore-telesino
- **sito:** http://www.masseriamezzanotte.it/
- **Google Maps:** https://maps.google.com/?cid=17117130242102777395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bed-and-breakfast-masseria-mezzanott-san-salvatore-telesino.it.html

### 20. Agriturismo e Azienda Agricola Corte Ciervo
- **id:** `31cbc01f-12ec-42d5-b186-bd271a4d10d2`
- **source:** onboarding
- **slug:** `agriturismo-e-azienda-agricola-corte-ciervo-san-salvatore-telesino`
- **città:** San Salvatore Telesino
- **indirizzo:** Contrada Purgatorio, 3, 82030 San Salvatore Telesino BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-azienda-agricola-corte-ciervo-san-salvatore-telesino
- **sito:** https://www.corteciervo.it/
- **Google Maps:** https://maps.google.com/?cid=13427592785086349764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-azienda-agricola-corte-ciervo-san-salvatore-telesino.it.html

### 21. AR San Salvo B&B
- **id:** `ec9f5c7d-88d1-4f6c-8656-374ef0f6c603`
- **source:** onboarding
- **slug:** `ar-san-salvo-b-b-san-salvo`
- **città:** San Salvo
- **indirizzo:** Str. Trignina, 3, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ar-san-salvo-b-b-san-salvo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10379664522953328553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ar-san-salvo-b-b-san-salvo.it.html

### 22. B&B Il più bello
- **id:** `69859eb3-15e4-4f68-831c-9ad68b0bc6ec`
- **source:** onboarding
- **slug:** `b-b-il-piu-bello-san-salvo`
- **città:** San Salvo
- **indirizzo:** Via Pier Luigi Nervi, 65, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piu-bello-san-salvo
- **sito:** https://bb-il-pi-bello.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11238005704642726551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piu-bello-san-salvo.it.html

### 23. B&B LA VENERE da Gigi e Patty
- **id:** `06e3a307-15ec-4731-9678-b1d6f355185e`
- **source:** onboarding
- **slug:** `b-b-la-venere-da-gigi-e-patty-san-salvo`
- **città:** San Salvo
- **indirizzo:** Via Fratelli Cairoli, 4, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-venere-da-gigi-e-patty-san-salvo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12892339126218571235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-venere-da-gigi-e-patty-san-salvo.it.html

### 24. Bed&Breakfast Luna
- **id:** `7ca86416-a9ff-484b-867d-afb406135a4a`
- **source:** onboarding
- **slug:** `bed-breakfast-luna-san-salvo`
- **città:** San Salvo
- **indirizzo:** Via Francesco Cilea, 2, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-luna-san-salvo
- **sito:** https://www.facebook.com/Bedbreakfast-LUNA-1079904395532330
- **Google Maps:** https://maps.google.com/?cid=1600075705470010977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-luna-san-salvo.it.html

### 25. Colline del Sole
- **id:** `cf6dc9da-d609-49b7-a16f-aefb9799b13a`
- **source:** onboarding
- **slug:** `colline-del-sole-san-salvo`
- **città:** San Salvo
- **indirizzo:** Str. Circonvallazione, 28, 66054 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colline-del-sole-san-salvo
- **sito:** https://www.collinedelsolebnb.eu/
- **Google Maps:** https://maps.google.com/?cid=7624039818111789759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colline-del-sole-san-salvo.it.html

### 26. Corte Reale Luxury B&B
- **id:** `abe14146-94f3-4db7-8878-9eb0b4a0c938`
- **source:** onboarding
- **slug:** `corte-reale-luxury-b-b-acquaviva-collecroce`
- **città:** San Salvo
- **indirizzo:** Via Stingi, 41, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-reale-luxury-b-b-acquaviva-collecroce
- **sito:** https://www.cortereale.com/
- **Google Maps:** https://maps.google.com/?cid=5252680016539052088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-reale-luxury-b-b-acquaviva-collecroce.it.html

### 27. Da Italia
- **id:** `eaa2b6d9-a991-4005-b7da-b6866ad239e8`
- **source:** onboarding
- **slug:** `da-italia-san-salvo`
- **città:** San Salvo
- **indirizzo:** Via il Caravaggio, 4/B, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-italia-san-salvo
- **sito:** https://www.instagram.com/daitaliasansalvo?igsh=ZXQ5eW9xdm55YWRi
- **Google Maps:** https://maps.google.com/?cid=9813783966483410600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-italia-san-salvo.it.html

### 28. Villa Bianca Hotel & Spa
- **id:** `f7e2cbc3-1b08-49da-9424-2d800b6ce3e9`
- **source:** onboarding
- **slug:** `villa-bianca-hotel-spa-acquaviva-collecroce`
- **città:** San Salvo
- **indirizzo:** Via il Caravaggio, 14/D, 66050 San Salvo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bianca-hotel-spa-acquaviva-collecroce
- **sito:** https://www.villabiancahotelspa.it/
- **Google Maps:** https://maps.google.com/?cid=1946368875003394561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bianca-hotel-spa-acquaviva-collecroce.it.html

### 29. Agriturismo Cascina Battignana
- **id:** `b62bf243-11e8-4eaf-b2bd-10b6329a8488`
- **source:** onboarding
- **slug:** `agriturismo-cascina-battignana-san-sebastiano-curone`
- **città:** San Sebastiano Curone
- **indirizzo:** Cascina Battignana, 1, 15056 San Sebastiano Curone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-battignana-san-sebastiano-curone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12499774860245915998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-battignana-san-sebastiano-curone.it.html

### 30. B&B Chiara
- **id:** `a78d6c39-c625-4b0f-8b55-04e2d86d7bd1`
- **source:** onboarding
- **slug:** `b-b-chiara-san-sebastiano-curone`
- **città:** San Sebastiano Curone
- **indirizzo:** Via Palazzo, 4, 15056 San Sebastiano Curone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chiara-san-sebastiano-curone
- **sito:** https://bbchiara.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=4980272726970687880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chiara-san-sebastiano-curone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
