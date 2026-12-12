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

## Batch 377 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Vignali Residence
- **id:** `c806ab68-e25c-4011-acbc-18969194c47c`
- **source:** onboarding
- **slug:** `vignali-residence-diso`
- **città:** Diso
- **indirizzo:** Via Filippo Turati, 34, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vignali-residence-diso
- **sito:** http://www.vignali.info/
- **Google Maps:** https://maps.google.com/?cid=15110861223471594890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vignali-residence-diso.it.html

### 2. Agriturismo Cascina Binelli
- **id:** `bebe165e-d5d8-45da-a69a-ca46af110e4c`
- **source:** onboarding
- **slug:** `agriturismo-cascina-binelli-belforte-monferrato`
- **città:** Dogliani
- **indirizzo:** Borgata Pianezzo, 75, 12063 Dogliani CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-binelli-belforte-monferrato
- **sito:** https://osteriadeibinelli.it/
- **Google Maps:** https://maps.google.com/?cid=8281465733066664737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-binelli-belforte-monferrato.it.html

### 3. Agriturismo La Pieve
- **id:** `c2c5476e-0cef-4775-b910-c0d52006ddae`
- **source:** onboarding
- **slug:** `agriturismo-la-pieve-dogliani`
- **città:** Dogliani
- **indirizzo:** Via Torino, 353, 12063 Dogliani CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-pieve-dogliani
- **sito:** https://www.agriturismolapieve.it/
- **Google Maps:** https://maps.google.com/?cid=1856735194150143256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-pieve-dogliani.it.html

### 4. Casa Alba Blu
- **id:** `2794bb2d-f63a-48ba-9ef8-7ccaf8a88ee3`
- **source:** onboarding
- **slug:** `casa-alba-blu-dogliani`
- **città:** Dogliani
- **indirizzo:** Borgata Pianezzo, 31b, 12063 Dogliani CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alba-blu-dogliani
- **sito:** https://www.alba-blu.com/
- **Google Maps:** https://maps.google.com/?cid=10421284885512182128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alba-blu-dogliani.it.html

### 5. Agricamping Ponte Raggio
- **id:** `e12bfd8b-3b55-415a-9095-a10b3b4636ce`
- **source:** onboarding
- **slug:** `agricamping-ponte-raggio-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** SP68, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricamping-ponte-raggio-dolceacqua
- **sito:** http://agricampingponteraggio.it/
- **Google Maps:** https://maps.google.com/?cid=7905656820922795119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricamping-ponte-raggio-dolceacqua.it.html

### 6. Agriturismo dalla Mimmi
- **id:** `610bee18-d4f8-43c2-9394-250b65d623aa`
- **source:** onboarding
- **slug:** `agriturismo-dalla-mimmi-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Località Praeli, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dalla-mimmi-dolceacqua
- **sito:** http://agriturismodallamimmi.it/
- **Google Maps:** https://maps.google.com/?cid=3661752391650498288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dalla-mimmi-dolceacqua.it.html

### 7. B&B casa KaRa
- **id:** `8019c9ad-7205-4c03-8be8-52251359a89f`
- **source:** onboarding
- **slug:** `b-b-casa-kara-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Via corsi, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-kara-dolceacqua
- **sito:** http://www.casakara.it/
- **Google Maps:** https://maps.google.com/?cid=4880474849062520529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-kara-dolceacqua.it.html

### 8. B&B La Villetta
- **id:** `3c9975bb-bc39-4870-aea4-10ac9d5afe3f`
- **source:** onboarding
- **slug:** `b-b-la-villetta-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Via San Bernardo, 17, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villetta-dolceacqua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5873898499373884310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villetta-dolceacqua.it.html

### 9. B&B Le Gemme
- **id:** `5d66731c-a409-4b55-80e5-874c9fc69de2`
- **source:** onboarding
- **slug:** `b-b-le-gemme-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Via Castello, 2, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-gemme-dolceacqua
- **sito:** http://www.le-gemme.it/
- **Google Maps:** https://maps.google.com/?cid=1514107874865424608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-gemme-dolceacqua.it.html

### 10. Il Giardino Degli Ulivi
- **id:** `28a543dc-2318-4450-8689-99da569ec265`
- **source:** onboarding
- **slug:** `il-giardino-degli-ulivi-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Via corsi, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-degli-ulivi-dolceacqua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1840088428243546148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-degli-ulivi-dolceacqua.it.html

### 11. L'Oasi del Rossese
- **id:** `98148781-f027-4e91-9512-3b3da512da06`
- **source:** onboarding
- **slug:** `l-oasi-del-rossese-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Regione morghe, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-del-rossese-dolceacqua
- **sito:** http://www.oasidelrossese.it/
- **Google Maps:** https://maps.google.com/?cid=10252352391292243835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-del-rossese-dolceacqua.it.html

### 12. Normanna
- **id:** `4c96ecac-0954-4540-9f90-bfba75c36469`
- **source:** onboarding
- **slug:** `normanna-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Strada Morghe, snc, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/normanna-dolceacqua
- **sito:** https://bb-normanna.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=5320911867794745500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/normanna-dolceacqua.it.html

### 13. Talking Stones
- **id:** `ac192d42-a9c7-49c0-b863-344a6910d43d`
- **source:** onboarding
- **slug:** `talking-stones-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Via San Bernardo, 5, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/talking-stones-dolceacqua
- **sito:** http://www.talkingstones.it/
- **Google Maps:** https://maps.google.com/?cid=598607442939169825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/talking-stones-dolceacqua.it.html

### 14. Terre Bianche
- **id:** `a248962f-c181-4584-be8d-90f9cfaaa31d`
- **source:** onboarding
- **slug:** `terre-bianche-dolceacqua`
- **città:** Dolceacqua
- **indirizzo:** Loc. Arcagna snc, 18035 Dolceacqua IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terre-bianche-dolceacqua
- **sito:** http://www.terrebianche.com/
- **Google Maps:** https://maps.google.com/?cid=10347282349930625442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terre-bianche-dolceacqua.it.html

### 15. Agriturismo San Michele
- **id:** `710cd5c9-9491-4b3d-824b-fa96709d2d8f`
- **source:** onboarding
- **slug:** `agriturismo-san-michele-dolcedo`
- **città:** Dolcedo
- **indirizzo:** Via Fontana Vecchia, 14, 18024 Dolcedo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-michele-dolcedo
- **sito:** http://sanmicheleagriturismo.net/
- **Google Maps:** https://maps.google.com/?cid=12280774971129094237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-michele-dolcedo.it.html

### 16. Sul Cammino
- **id:** `e68d52e3-e70e-4345-92b3-0e1c1ecfd809`
- **source:** onboarding
- **slug:** `sul-cammino-dolcedo`
- **città:** Dolcedo
- **indirizzo:** via Ramelli 14, 18024 Dolcedo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sul-cammino-dolcedo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6260832496089147516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sul-cammino-dolcedo.it.html

### 17. B&B Laura
- **id:** `5d6c9d3e-a120-4707-848b-e0ba1c44c6d8`
- **source:** onboarding
- **slug:** `b-b-laura-dolianova`
- **città:** Dolianova
- **indirizzo:** Viale Dante Alighieri, 17, 09041 Dolianova CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-laura-dolianova
- **sito:** https://dante-alighieri.donhotel.net/
- **Google Maps:** https://maps.google.com/?cid=66465107008215932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-laura-dolianova.it.html

### 18. Alla Campana
- **id:** `839beb7a-de05-4b7c-b285-1d11e717becd`
- **source:** onboarding
- **slug:** `alla-campana-dolo`
- **città:** Dolo
- **indirizzo:** Via Giuseppe Mazzini, 78, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-campana-dolo
- **sito:** http://www.albergoallacampana.com/
- **Google Maps:** https://maps.google.com/?cid=18070064875494240505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-campana-dolo.it.html

### 19. Bed and Breakfast Casa Taty CIN: IT027012B4E3USENQO
- **id:** `082a8aee-a21a-4676-91ca-ecd276cccd82`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-taty-cin-it027012b4e3usen-dolo`
- **città:** Dolo
- **indirizzo:** Via Benedetto Cairoli, 133, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-taty-cin-it027012b4e3usen-dolo
- **sito:** http://www.casataty.it/
- **Google Maps:** https://maps.google.com/?cid=15510280183731278877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-taty-cin-it027012b4e3usen-dolo.it.html

### 20. Casa a Colori Venezia
- **id:** `355d4579-fab8-4260-89b9-7898182384aa`
- **source:** onboarding
- **slug:** `casa-a-colori-venezia-dolo`
- **città:** Dolo
- **indirizzo:** Via dei Frati, 1, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-a-colori-venezia-dolo
- **sito:** http://www.casaacolorivenezia.org/
- **Google Maps:** https://maps.google.com/?cid=9578084725364475159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-a-colori-venezia-dolo.it.html

### 21. Hotel Ca 'Tron
- **id:** `56c6eedc-5d34-4a0a-ae36-e366d02dd069`
- **source:** onboarding
- **slug:** `hotel-ca-tron-arzergrande`
- **città:** Dolo
- **indirizzo:** Via Cà Tron, 1, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-tron-arzergrande
- **sito:** http://www.hotelcatron.com/
- **Google Maps:** https://maps.google.com/?cid=7002186120803037978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-tron-arzergrande.it.html

### 22. Ristorante Locanda Gallo
- **id:** `e770fdf7-aec8-4155-a589-33978fd04abc`
- **source:** onboarding
- **slug:** `ristorante-locanda-gallo-borgoricco`
- **città:** Dolo
- **indirizzo:** V. Cazzaghetto, 44, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-gallo-borgoricco
- **sito:** https://www.locandagallo.net/
- **Google Maps:** https://maps.google.com/?cid=13232339218523583286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-gallo-borgoricco.it.html

### 23. Villa Gasparini
- **id:** `3e4c9672-c8c9-4c26-9db3-b8978f9f32da`
- **source:** onboarding
- **slug:** `villa-gasparini-arzergrande`
- **città:** Dolo
- **indirizzo:** Riviera Martiri della Libertà, 37, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gasparini-arzergrande
- **sito:** http://www.villagasparini.com/
- **Google Maps:** https://maps.google.com/?cid=16704639637328058833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gasparini-arzergrande.it.html

### 24. Villa Goetzen Ristorante Hotel
- **id:** `1eb9cd95-6116-4ef8-b221-739d18a2853e`
- **source:** onboarding
- **slug:** `villa-goetzen-ristorante-hotel-dolo`
- **città:** Dolo
- **indirizzo:** Via G. Matteotti, 2c, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-goetzen-ristorante-hotel-dolo
- **sito:** http://www.villagoetzen.it/
- **Google Maps:** https://maps.google.com/?cid=16235397224291679559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-goetzen-ristorante-hotel-dolo.it.html

### 25. Villa Martin Hotel
- **id:** `d7739ea1-d54e-4be1-be18-a5cec3dfe406`
- **source:** onboarding
- **slug:** `villa-martin-hotel-dolo`
- **città:** Dolo
- **indirizzo:** Via Argine Sinistro, 105, 30031 Dolo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-martin-hotel-dolo
- **sito:** https://www.villamartinhotel.com/
- **Google Maps:** https://maps.google.com/?cid=11733555810783436998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-martin-hotel-dolo.it.html

### 26. Affittacamere DolceLago
- **id:** `a390d3cd-d385-4220-a0ae-ec84681ca851`
- **source:** onboarding
- **slug:** `affittacamere-dolcelago-caponago`
- **città:** Dolzago
- **indirizzo:** Via Corsica, 29, 23843 Dolzago LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-dolcelago-caponago
- **sito:** https://affittacameredolcelago.it/
- **Google Maps:** https://maps.google.com/?cid=16446085584627578609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-dolcelago-caponago.it.html

### 27. Il Poggio Delle Rose
- **id:** `08c26a32-e456-430c-84f0-24b6c95f67a0`
- **source:** onboarding
- **slug:** `il-poggio-delle-rose-carbonara-di-nola`
- **città:** Domicella
- **indirizzo:** Via Marini Boschetto 3, 83020 Domicella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-delle-rose-carbonara-di-nola
- **sito:** https://www.facebook.com/ilpoggiodellerose
- **Google Maps:** https://maps.google.com/?cid=3473540820734149040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-delle-rose-carbonara-di-nola.it.html

### 28. Agriturismo La Tensa
- **id:** `b6e576cf-8389-4323-8aec-1a597a1f4cae`
- **source:** onboarding
- **slug:** `agriturismo-la-tensa-domodossola`
- **città:** Domodossola
- **indirizzo:** Località Tensa, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-tensa-domodossola
- **sito:** http://www.agriturismotensa.it/
- **Google Maps:** https://maps.google.com/?cid=1002167089805673241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-tensa-domodossola.it.html

### 29. Albergo Biglia
- **id:** `18b36fc9-a4c9-46a1-9f3b-6cf3c2576311`
- **source:** onboarding
- **slug:** `albergo-biglia-domodossola`
- **città:** Domodossola
- **indirizzo:** Piazza Arturo dell'Oro, 22, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-biglia-domodossola
- **sito:** http://www.albergobiglia.com/
- **Google Maps:** https://maps.google.com/?cid=17673354102263516394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-biglia-domodossola.it.html

### 30. B&B Le Camelie
- **id:** `a17a07a4-695e-4148-8cb5-994222940ff3`
- **source:** onboarding
- **slug:** `b-b-le-camelie-domodossola`
- **città:** Domodossola
- **indirizzo:** Borgata S. Quirico, 20, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camelie-domodossola
- **sito:** http://www.beblecamelie.com/
- **Google Maps:** https://maps.google.com/?cid=11408249948769831386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camelie-domodossola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
