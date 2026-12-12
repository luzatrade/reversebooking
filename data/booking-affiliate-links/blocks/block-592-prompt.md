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

## Batch 592 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B campagnoli CIN IT012123C1GP3K8AET
- **id:** `6cb257f6-5158-40b9-a749-b9422918e205`
- **source:** onboarding
- **slug:** `b-b-campagnoli-cin-it012123c1gp3k8aet-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via Donizetti Gaetano, 27 A, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campagnoli-cin-it012123c1gp3k8aet-somma-lombardo
- **sito:** http://www.campagnolibnb.org/
- **Google Maps:** https://maps.google.com/?cid=4972201701485524066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campagnoli-cin-it012123c1gp3k8aet-somma-lombardo.it.html

### 2. B&B Panperduto
- **id:** `2a25ce65-0929-4f00-be8e-184dafbed6c5`
- **source:** onboarding
- **slug:** `b-b-panperduto-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** via Lungo Canale Villoresi, 4, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-panperduto-somma-lombardo
- **sito:** http://www.panperduto.it/
- **Google Maps:** https://maps.google.com/?cid=9233034837299031290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-panperduto-somma-lombardo.it.html

### 3. B&B Parco Antico
- **id:** `905a8634-bbc3-475c-9e09-d49eb9684916`
- **source:** onboarding
- **slug:** `b-b-parco-antico-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via Privata del Parco, 11, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-parco-antico-somma-lombardo
- **sito:** https://www.booking.com/Share-umsE7V
- **Google Maps:** https://maps.google.com/?cid=14740002138513222135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-parco-antico-somma-lombardo.it.html

### 4. Epicuro Guest House
- **id:** `da0a3a05-843a-45bb-a598-612392cf11c4`
- **source:** onboarding
- **slug:** `epicuro-guest-house-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via L Melzi, 12, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/epicuro-guest-house-somma-lombardo
- **sito:** https://luisstravelexperience.eu/epicuro-guest-house-italy
- **Google Maps:** https://maps.google.com/?cid=3799759408300603717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/epicuro-guest-house-somma-lombardo.it.html

### 5. Hilton Garden Inn Milan Malpensa
- **id:** `d8d9826b-6aae-4e95-8f21-840e0521361b`
- **source:** onboarding
- **slug:** `hilton-garden-inn-milan-malpensa-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via Lazzaretto, 1, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hilton-garden-inn-milan-malpensa-somma-lombardo
- **sito:** https://www.hilton.com/en/hotels/mxpangi-hilton-garden-inn-milan-malpensa/?SEO_id=GMB-EMEA-GI-MXPANGI
- **Google Maps:** https://maps.google.com/?cid=115985072770028976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hilton-garden-inn-milan-malpensa-somma-lombardo.it.html

### 6. Hotel Ristorante Tre Leoni
- **id:** `274fdce6-cec0-4089-b0ab-c60825fb99b0`
- **source:** onboarding
- **slug:** `hotel-ristorante-tre-leoni-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Viale U. Maspero, 10, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-tre-leoni-somma-lombardo
- **sito:** http://www.hoteltreleoni.com/
- **Google Maps:** https://maps.google.com/?cid=17822188280381255981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-tre-leoni-somma-lombardo.it.html

### 7. La Casa nel Bosco
- **id:** `3c3c885b-0321-4362-a501-93c791f3db6d`
- **source:** onboarding
- **slug:** `la-casa-nel-bosco-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via I. Bianco, 52, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-bosco-somma-lombardo
- **sito:** http://www.lacasanelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=10471141682346300636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-bosco-somma-lombardo.it.html

### 8. La Viscontina
- **id:** `f7f6c8da-c81e-4dc1-816f-b83345891153`
- **source:** onboarding
- **slug:** `la-viscontina-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via al Ticino, 10, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-viscontina-somma-lombardo
- **sito:** https://agriturismolaviscontina.it/
- **Google Maps:** https://maps.google.com/?cid=15847917491314744583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-viscontina-somma-lombardo.it.html

### 9. ZEUS Essence Dolce by Wyndham MIlan Malpensa
- **id:** `6923c543-870d-4699-8e7f-1f9ea3e0679c`
- **source:** onboarding
- **slug:** `zeus-essence-dolce-by-wyndham-milan-malpensa-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via Giuseppe Mazzini, 63, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zeus-essence-dolce-by-wyndham-milan-malpensa-somma-lombardo
- **sito:** https://www.zeusintl.com/zeus-essence-dolce-milan-malpensa
- **Google Maps:** https://maps.google.com/?cid=7833400578182096447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zeus-essence-dolce-by-wyndham-milan-malpensa-somma-lombardo.it.html

### 10. Hotel Cenacolo
- **id:** `4f7432fb-33c6-4f45-93bf-5108f5d9ece0`
- **source:** onboarding
- **slug:** `hotel-cenacolo-somma-vesuviana`
- **città:** Somma Vesuviana
- **indirizzo:** Via del Cenacolo, 20, 80049 Somma Vesuviana NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cenacolo-somma-vesuviana
- **sito:** http://www.cenacolohotel.it/
- **Google Maps:** https://maps.google.com/?cid=3963012686126178389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cenacolo-somma-vesuviana.it.html

### 11. Agriturismo Ca' Giulietta
- **id:** `a2e5af9b-e5da-4529-a434-d4a1ddfc4dae`
- **source:** onboarding
- **slug:** `agriturismo-ca-giulietta-sommacampagna`
- **città:** Sommacampagna
- **indirizzo:** Via Barco, 6, 37066 Sommacampagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-giulietta-sommacampagna
- **sito:** https://www.cagiulietta.it/prenota
- **Google Maps:** https://maps.google.com/?cid=1946629763082135761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-giulietta-sommacampagna.it.html

### 12. Agriturismo La Fredda
- **id:** `d196d719-ebf1-4372-aa39-92cf083a912d`
- **source:** onboarding
- **slug:** `agriturismo-la-fredda-sommacampagna`
- **città:** Sommacampagna
- **indirizzo:** Via Fredda, 1, 37066 Sommacampagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fredda-sommacampagna
- **sito:** https://www.agriturismolafredda.it/agriturismo-la-fredda-contatti.html
- **Google Maps:** https://maps.google.com/?cid=4428900055844972169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fredda-sommacampagna.it.html

### 13. Al Calar della Sera
- **id:** `49b74594-5cda-4662-8498-ad895b0bdbbe`
- **source:** onboarding
- **slug:** `al-calar-della-sera-sommariva-del-bosco`
- **città:** Sommariva del Bosco
- **indirizzo:** Vicolo Magenta, 4, 12048 Sommariva del Bosco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-calar-della-sera-sommariva-del-bosco
- **sito:** http://www.alcalardellasera.it/
- **Google Maps:** https://maps.google.com/?cid=13005404162238841055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-calar-della-sera-sommariva-del-bosco.it.html

### 14. Stea loft monolocale
- **id:** `41a2d776-2f6b-49b3-bca1-88b1a2b45166`
- **source:** onboarding
- **slug:** `stea-loft-monolocale-sommariva-del-bosco`
- **città:** Sommariva del Bosco
- **indirizzo:** V.cl Barletta, 3, 12048 Sommariva del Bosco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stea-loft-monolocale-sommariva-del-bosco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16386412566536178793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stea-loft-monolocale-sommariva-del-bosco.it.html

### 15. Villa La Quercia Country House
- **id:** `078d9b4b-f3a7-4244-8e26-4b2af5cc661d`
- **source:** onboarding
- **slug:** `villa-la-quercia-country-house-sommariva-del-bosco`
- **città:** Sommariva del Bosco
- **indirizzo:** Via Torino, 164, 12048 Sommariva del Bosco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-quercia-country-house-sommariva-del-bosco
- **sito:** https://villalaquercia-countryhouse.it/
- **Google Maps:** https://maps.google.com/?cid=6744178739258436921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-quercia-country-house-sommariva-del-bosco.it.html

### 16. B&B Ca' Lusino
- **id:** `ad6183e4-1bb9-4d4f-90a3-737fa88b30ea`
- **source:** onboarding
- **slug:** `b-b-ca-lusino-sommariva-perno`
- **città:** Sommariva Perno
- **indirizzo:** Località Placioni, 1, 12040 Sommariva Perno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-lusino-sommariva-perno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16548573233107830898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-lusino-sommariva-perno.it.html

### 17. Agriturismo dei Grippi
- **id:** `3ffb3ff0-aad3-4629-9c4b-bfbbe4cf59e0`
- **source:** onboarding
- **slug:** `agriturismo-dei-grippi-sona`
- **città:** Sona
- **indirizzo:** Località Casa Fasani, 1, 37060 Sona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dei-grippi-sona
- **sito:** http://www.agriturismodeigrippi.it/
- **Google Maps:** https://maps.google.com/?cid=14732784369969693464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dei-grippi-sona.it.html

### 18. Hotel Al Bosco
- **id:** `6ff926a1-e1c5-43bd-9292-197fb21b9120`
- **source:** onboarding
- **slug:** `hotel-al-bosco-sona`
- **città:** Sona
- **indirizzo:** Via Bosco, 1c, 37060 Sona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-bosco-sona
- **sito:** https://www.facebook.com/hotelalboscodisona
- **Google Maps:** https://maps.google.com/?cid=2904535243706389193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-bosco-sona.it.html

### 19. Bes Hotel Cremona Soncino
- **id:** `bd215677-e488-4708-83b8-7b9f60a90940`
- **source:** onboarding
- **slug:** `bes-hotel-cremona-soncino-soncino`
- **città:** Soncino
- **indirizzo:** Via Milano, 25, 26029 Soncino CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bes-hotel-cremona-soncino-soncino
- **sito:** https://beshotelcremonasoncino.beddy.io/
- **Google Maps:** https://maps.google.com/?cid=511700357140271828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bes-hotel-cremona-soncino-soncino.it.html

### 20. "La Stufa Rossa"
- **id:** `660f1236-a95a-46e7-8993-e366ff89ea1d`
- **source:** onboarding
- **slug:** `la-stufa-rossa-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Parravicini, 5, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stufa-rossa-sondrio
- **sito:** http://lastufarossa.it/
- **Google Maps:** https://maps.google.com/?cid=5477975722407379339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stufa-rossa-sondrio.it.html

### 21. Affittacamere Stelvio
- **id:** `0ec23238-ff9b-4276-86fd-1296b1e44c77`
- **source:** onboarding
- **slug:** `affittacamere-stelvio-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Stelvio, 23, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-stelvio-sondrio
- **sito:** https://affittacamere-stelvio.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15189389757916477482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-stelvio-sondrio.it.html

### 22. Albergo Residence Piazzi House
- **id:** `e253eabd-aab0-4c72-9270-bc14fd2a278b`
- **source:** onboarding
- **slug:** `albergo-residence-piazzi-house-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Giuseppe Piazzi, 78, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-piazzi-house-sondrio
- **sito:** http://www.piazzihouse.com/
- **Google Maps:** https://maps.google.com/?cid=13335312409129212919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-piazzi-house-sondrio.it.html

### 23. B&B Panemiele
- **id:** `ed4f1855-7487-4375-bc59-0582b2627ad6`
- **source:** onboarding
- **slug:** `b-b-panemiele-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Bonfadini, 23, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-panemiele-sondrio
- **sito:** https://panemielebb.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=14247257551545516467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-panemiele-sondrio.it.html

### 24. Grand Hotel della Posta
- **id:** `d3e4ff36-ccd2-4e07-bc85-341072b16bf4`
- **source:** onboarding
- **slug:** `grand-hotel-della-posta-sondrio`
- **città:** Sondrio
- **indirizzo:** Piazza Garibaldi Giuseppe, 19, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-della-posta-sondrio
- **sito:** https://www.grandhoteldellapostasondrio.it/
- **Google Maps:** https://maps.google.com/?cid=18445143059440418416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-della-posta-sondrio.it.html

### 25. Guest House Le Cassandre
- **id:** `39c973ee-c49b-47d7-b0b2-38af691dc207`
- **source:** onboarding
- **slug:** `guest-house-le-cassandre-sondrio`
- **città:** Sondrio
- **indirizzo:** Località Tarchi, 80, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-le-cassandre-sondrio
- **sito:** http://www.lecassandre.com/
- **Google Maps:** https://maps.google.com/?cid=4910399049101000561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-le-cassandre-sondrio.it.html

### 26. Hotel Europa
- **id:** `e37df81e-2827-438a-9b6c-53f5e28b1ed2`
- **source:** onboarding
- **slug:** `hotel-europa-sondrio`
- **città:** Sondrio
- **indirizzo:** Lungomallero Luigi Cadorna, 27, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-sondrio
- **sito:** https://www.albergoeuropa.com/
- **Google Maps:** https://maps.google.com/?cid=10704185681452955708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-sondrio.it.html

### 27. Hotel Schenatti
- **id:** `ea862c4a-06a2-48f3-b9d5-c7a1292e6271`
- **source:** onboarding
- **slug:** `hotel-schenatti-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Bernina, 7B, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-schenatti-sondrio
- **sito:** http://www.hotelschenatti.it/
- **Google Maps:** https://maps.google.com/?cid=9147034074066365858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-schenatti-sondrio.it.html

### 28. Hotel Vittoria
- **id:** `91dbb8aa-4109-4009-a3bd-2817427fa803`
- **source:** onboarding
- **slug:** `hotel-vittoria-sondrio`
- **città:** Sondrio
- **indirizzo:** Via Bernina, 1, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-sondrio
- **sito:** https://www.saintjane.it/it/valtellina/hotel-vittoria-camere-sondrio
- **Google Maps:** https://maps.google.com/?cid=11976429023485629244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-sondrio.it.html

### 29. Residenza Sassella
- **id:** `210973cf-890a-4082-bf38-1939d13f654d`
- **source:** onboarding
- **slug:** `residenza-sassella-sondrio`
- **città:** Sondrio
- **indirizzo:** Piazza del Santuario, 7, 23100 Sondrio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-sassella-sondrio
- **sito:** https://www.residenzasassella.it/
- **Google Maps:** https://maps.google.com/?cid=6558174461458191058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-sassella-sondrio.it.html

### 30. B&B Villa Sabrina
- **id:** `148af2d3-2de4-4fa6-b4a8-1cb7a59a0f6f`
- **source:** onboarding
- **slug:** `b-b-villa-sabrina-amaseno`
- **città:** Sonnino
- **indirizzo:** Via Consolare Capocroce, 3550, 04010 Sonnino LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-sabrina-amaseno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4581755100689763335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-sabrina-amaseno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
