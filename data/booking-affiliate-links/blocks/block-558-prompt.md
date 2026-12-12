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

## Batch 558 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Rosta Residence Ranverso
- **id:** `76812a78-5af4-4120-b6b9-51359fd9a23a`
- **source:** onboarding
- **slug:** `rosta-residence-ranverso-rosta`
- **città:** Rosta
- **indirizzo:** Via Buttigliera Alta, 41, 10090 Rosta TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosta-residence-ranverso-rosta
- **sito:** https://rostaresidence.it/
- **Google Maps:** https://maps.google.com/?cid=17098793410179776734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosta-residence-ranverso-rosta.it.html

### 2. ALBERGHI PER ANZIANI ROTA D'IMAGNA HOTEL POSTA
- **id:** `e6cc74bf-54b4-404d-bcd4-a72c22a58eb8`
- **source:** onboarding
- **slug:** `alberghi-per-anziani-rota-d-imagna-hotel-posta-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Via Calchera, 4, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alberghi-per-anziani-rota-d-imagna-hotel-posta-rota-d-imagna
- **sito:** http://www.hotelristoranteposta.it/
- **Google Maps:** https://maps.google.com/?cid=15214534272297708589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alberghi-per-anziani-rota-d-imagna-hotel-posta-rota-d-imagna.it.html

### 3. Antica villa
- **id:** `04547b8a-1711-4244-8d61-7563107bc822`
- **source:** onboarding
- **slug:** `antica-villa-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Via Località Frontale, 18, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-villa-rota-d-imagna
- **sito:** https://my-stay-experience.eu/antica-villa-rota-d-39-imagna-italy
- **Google Maps:** https://maps.google.com/?cid=9186782956256798034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-villa-rota-d-imagna.it.html

### 4. Hotel Miramonti | Resort & SPA
- **id:** `cab062ec-e39d-48b7-9b1f-28a0b22553df`
- **source:** onboarding
- **slug:** `hotel-miramonti-resort-spa-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Via alle Fonti, 5/6, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-resort-spa-rota-d-imagna
- **sito:** http://www.hotelmiramontibergamo.com/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=15984643467205097630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-resort-spa-rota-d-imagna.it.html

### 5. Hotel Ristorante Posta
- **id:** `25dd1f2b-01cb-48a2-b6a5-78c8bbcd8d93`
- **source:** onboarding
- **slug:** `hotel-ristorante-posta-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Località Calchera, 4, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-posta-rota-d-imagna
- **sito:** http://www.hotelristoranteposta.it/
- **Google Maps:** https://maps.google.com/?cid=18379644602176861888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-posta-rota-d-imagna.it.html

### 6. Il Borgo Del Castello-Foresteria Lombarda
- **id:** `740b120c-9ae7-4bcd-b997-19711ec1171e`
- **source:** onboarding
- **slug:** `il-borgo-del-castello-foresteria-lombarda-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Via Giacomo Quarenghi, 50, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-del-castello-foresteria-lombarda-rota-d-imagna
- **sito:** https://ilcastellodivenere.com/il-borgo-del-castello/
- **Google Maps:** https://maps.google.com/?cid=17828693865751755209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-del-castello-foresteria-lombarda-rota-d-imagna.it.html

### 7. MIRAMONTINO Mountain Suite & Spa
- **id:** `befde554-c216-4833-a8c9-928a1e4517f3`
- **source:** onboarding
- **slug:** `miramontino-mountain-suite-spa-rota-d-imagna`
- **città:** Rota d'Imagna
- **indirizzo:** Via V. Emanuele, 33, 24037 Rota d'Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramontino-mountain-suite-spa-rota-d-imagna
- **sito:** https://miramontino.com/
- **Google Maps:** https://maps.google.com/?cid=12347804681764072525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramontino-mountain-suite-spa-rota-d-imagna.it.html

### 8. Il Giglio Casa Albergo
- **id:** `b87d6638-fbeb-4421-a73c-42e2965eecc3`
- **source:** onboarding
- **slug:** `il-giglio-casa-albergo-canna`
- **città:** Rotondella
- **indirizzo:** Via Giglio, 4, 75026 Rotondella MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-casa-albergo-canna
- **sito:** http://www.ilgigliorotondella.com/
- **Google Maps:** https://maps.google.com/?cid=2676765414659768958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-casa-albergo-canna.it.html

### 9. Hotel La Campagnola Di Carbone Raffaela
- **id:** `300b5f46-ce75-4476-9dd4-13ece6ab433a`
- **source:** onboarding
- **slug:** `hotel-la-campagnola-di-carbone-raffaela-airola`
- **città:** Rotondi
- **indirizzo:** Via Varco, 6, 83017 Rotondi AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-campagnola-di-carbone-raffaela-airola
- **sito:** http://www.lacampagnolahotel.it/
- **Google Maps:** https://maps.google.com/?cid=8135782011573471527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-campagnola-di-carbone-raffaela-airola.it.html

### 10. Begale - Rifugio Urbano - Appartamenti
- **id:** `6a2f4070-698b-4b1b-b715-ff70e7f9f5a2`
- **source:** onboarding
- **slug:** `begale-rifugio-urbano-appartamenti-rotzo`
- **città:** Rotzo
- **indirizzo:** Via Albaredo, 26, 36010 Rotzo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/begale-rifugio-urbano-appartamenti-rotzo
- **sito:** https://www.begale.it/
- **Google Maps:** https://maps.google.com/?cid=9453066881618334421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/begale-rifugio-urbano-appartamenti-rotzo.it.html

### 11. Casa Ekharle - Guesthouse
- **id:** `6459226d-19f7-4e7a-897a-bf6b32b8adf6`
- **source:** onboarding
- **slug:** `casa-ekharle-guesthouse-rotzo`
- **città:** Rotzo
- **indirizzo:** Via Albaredo, 122, 36010 Rotzo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ekharle-guesthouse-rotzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9681858541793644576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ekharle-guesthouse-rotzo.it.html

### 12. Albergo Le 4 Camere
- **id:** `edf33bc1-2346-48bd-b895-43fbae08d231`
- **source:** onboarding
- **slug:** `albergo-le-4-camere-roverchiara`
- **città:** Roverchiara
- **indirizzo:** Via Vittorio Veneto, 2, 37050 Roverchiara VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-le-4-camere-roverchiara
- **sito:** https://le4camere.com/
- **Google Maps:** https://maps.google.com/?cid=7598424368895937118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-le-4-camere-roverchiara.it.html

### 13. B&B Diele
- **id:** `1f0d606a-05be-43bd-963f-123cb59cb8ed`
- **source:** onboarding
- **slug:** `b-b-diele-rovereto`
- **città:** Rovereto
- **indirizzo:** Via Trieste, 35, 38068 Rovereto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-diele-rovereto
- **sito:** http://www.bebdiele.it/
- **Google Maps:** https://maps.google.com/?cid=12070409704660825154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-diele-rovereto.it.html

### 14. Bed and breakfast - ca ' Antica
- **id:** `3004aab3-8be2-4b50-828c-049ab689617d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ca-antica-rovereto`
- **città:** Rovereto
- **indirizzo:** V.le Trento, 2, 38068 Rovereto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ca-antica-rovereto
- **sito:** http://www.trentinobedandbreakfast.it/beb/ca-antica
- **Google Maps:** https://maps.google.com/?cid=17603486127418255254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ca-antica-rovereto.it.html

### 15. Hotel Leon D'Oro
- **id:** `0c422e55-f29c-4b2d-aa95-aa3932c7f4c9`
- **source:** onboarding
- **slug:** `hotel-leon-d-oro-rovereto`
- **città:** Rovereto
- **indirizzo:** Via G. Tacchi, 2, 38068 Rovereto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leon-d-oro-rovereto
- **sito:** http://www.hotelleondoro.it/
- **Google Maps:** https://maps.google.com/?cid=12560061407458884784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leon-d-oro-rovereto.it.html

### 16. Hotel Mercure Nerocubo Rovereto
- **id:** `1d8f665d-0645-4220-acb7-13fb42d27413`
- **source:** onboarding
- **slug:** `hotel-mercure-nerocubo-rovereto-rovereto`
- **città:** Rovereto
- **indirizzo:** Mori Stazione, Via Per Marco, 16, 38068 Rovereto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-nerocubo-rovereto-rovereto
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=8089&merchantid=seo-maps-IT-8089&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=2128935950008286214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-nerocubo-rovereto-rovereto.it.html

### 17. Hotel Sant'Ilario | Recharge with Renewables
- **id:** `1002c6fe-5c43-4577-abc8-b6c3ca717dbf`
- **source:** onboarding
- **slug:** `hotel-sant-ilario-recharge-with-renewables-rovereto`
- **città:** Rovereto
- **indirizzo:** V.le Trento, 68, 38068 Rovereto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-ilario-recharge-with-renewables-rovereto
- **sito:** http://www.hotelsantilario.com/
- **Google Maps:** https://maps.google.com/?cid=9538651082405898287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-ilario-recharge-with-renewables-rovereto.it.html

### 18. Agriturismo Millefiori la Corte delle Rose
- **id:** `380a669b-13ab-4c8b-bf6c-b20251d23692`
- **source:** onboarding
- **slug:** `agriturismo-millefiori-la-corte-delle-rose-belfiore`
- **città:** Rovigo
- **indirizzo:** Via Borghetto, 7, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-millefiori-la-corte-delle-rose-belfiore
- **sito:** http://www.agriturmillefiori.it/
- **Google Maps:** https://maps.google.com/?cid=4135643131814465300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-millefiori-la-corte-delle-rose-belfiore.it.html

### 19. B&B Le Sorbolare
- **id:** `d73f02af-db6e-4a65-8dc0-4833cce317b0`
- **source:** onboarding
- **slug:** `b-b-le-sorbolare-rovigo`
- **città:** Rovigo
- **indirizzo:** Via Mascherine, 17, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-sorbolare-rovigo
- **sito:** https://www.bb30.it/bed_and_breakfast/bed_and_breakfast_Le_Sorbolare_Rovigo_BB33628.htm
- **Google Maps:** https://maps.google.com/?cid=11956628025960553652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-sorbolare-rovigo.it.html

### 20. Bed & Breakfast "Grandi Fiumi"
- **id:** `06bf53c0-5ec8-4f8c-95be-c5e8c0a81efd`
- **source:** onboarding
- **slug:** `bed-breakfast-grandi-fiumi-rovigo`
- **città:** Rovigo
- **indirizzo:** Via Edmondo de Amicis, 3, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-grandi-fiumi-rovigo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10007093005277262821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-grandi-fiumi-rovigo.it.html

### 21. Bed & Breakfast Alla Commenda
- **id:** `69c1459d-c432-4612-a2a3-0b8e248acf57`
- **source:** onboarding
- **slug:** `bed-breakfast-alla-commenda-rovigo`
- **città:** Rovigo
- **indirizzo:** Via Generale Domenico Piva, 66, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-alla-commenda-rovigo
- **sito:** http://bballacommenda.it/
- **Google Maps:** https://maps.google.com/?cid=15601722451895796504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-alla-commenda-rovigo.it.html

### 22. Hotel Europa
- **id:** `1ae97125-9bf9-45f8-9669-859d92ab68ec`
- **source:** onboarding
- **slug:** `hotel-europa-anguillara-veneta`
- **città:** Rovigo
- **indirizzo:** V.le Porta Po, 88, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-anguillara-veneta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16915221430314432906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-anguillara-veneta.it.html

### 23. Hotel Palace
- **id:** `40c6369d-27cc-4e7e-871a-e4bf582640fb`
- **source:** onboarding
- **slug:** `hotel-palace-agna`
- **città:** Rovigo
- **indirizzo:** V.le Porta Po, 92, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-agna
- **sito:** https://hotelpalacerovigo.it/
- **Google Maps:** https://maps.google.com/?cid=3245999158777121585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-agna.it.html

### 24. Quo Vadis Qui Vieni
- **id:** `55668ffb-2856-447a-b75a-2cbc7e44418b`
- **source:** onboarding
- **slug:** `quo-vadis-qui-vieni-anguillara-veneta`
- **città:** Rovigo
- **indirizzo:** Via Balbi Valier, 1, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quo-vadis-qui-vieni-anguillara-veneta
- **sito:** https://quovadisbeb.com/
- **Google Maps:** https://maps.google.com/?cid=440879874751894795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quo-vadis-qui-vieni-anguillara-veneta.it.html

### 25. RESIDENCE DELTA Residence Alberghiero
- **id:** `bd8badc9-2c78-4c6b-9b16-1404a11a094d`
- **source:** onboarding
- **slug:** `residence-delta-residence-alberghiero-boara-pisani`
- **città:** Rovigo
- **indirizzo:** Viale Porta Adige, 45/d-e, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-delta-residence-alberghiero-boara-pisani
- **sito:** http://www.residencedelta.it/
- **Google Maps:** https://maps.google.com/?cid=14497272137086057695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-delta-residence-alberghiero-boara-pisani.it.html

### 26. Ristorante Hotel europa
- **id:** `96bfc20d-9bf5-4eb2-bb59-76202b3bbb29`
- **source:** onboarding
- **slug:** `ristorante-hotel-europa-anguillara-veneta`
- **città:** Rovigo
- **indirizzo:** V.le Porta Po, 92, 45100 Rovigo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-europa-anguillara-veneta
- **sito:** https://hotelpalacerovigo.it/
- **Google Maps:** https://maps.google.com/?cid=5460113110363244389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-europa-anguillara-veneta.it.html

### 27. B&B Mamma Elena
- **id:** `e6491ddf-cad1-4216-92fd-5dbeeaeed5ec`
- **source:** onboarding
- **slug:** `b-b-mamma-elena-rovito`
- **città:** Rovito
- **indirizzo:** Via Roma, 8, 87050 Rovito CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mamma-elena-rovito
- **sito:** http://bnb-mammaelena.com.es/
- **Google Maps:** https://maps.google.com/?cid=5026572686737603941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mamma-elena-rovito.it.html

### 28. Country House Il Bucaneve
- **id:** `31e3b385-739f-47a6-90e3-007701adfa30`
- **source:** onboarding
- **slug:** `country-house-il-bucaneve-rovolon`
- **città:** Rovolon
- **indirizzo:** Via Belvedere, 15, 35030 Rovolon PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-bucaneve-rovolon
- **sito:** http://www.ilbucaneve.it/
- **Google Maps:** https://maps.google.com/?cid=14675732169705240854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-bucaneve-rovolon.it.html

### 29. "La Corte di Aldo"
- **id:** `36ac3278-06fe-40c7-b24c-66b81004f52a`
- **source:** onboarding
- **slug:** `la-corte-di-aldo-rozzano`
- **città:** Rozzano
- **indirizzo:** Via Pavese, 32, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-aldo-rozzano
- **sito:** http://la-corte-di-aldo.com.es/
- **Google Maps:** https://maps.google.com/?cid=4190192718999575845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-aldo-rozzano.it.html

### 30. B&b Rozzano affittacamere
- **id:** `920a5207-666b-4ae4-ad75-102792d60feb`
- **source:** onboarding
- **slug:** `b-b-rozzano-affittacamere-bascap`
- **città:** Rozzano
- **indirizzo:** Viale Milano, 24, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rozzano-affittacamere-bascap
- **sito:** https://www.rozzanoaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=13145439336811839630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rozzano-affittacamere-bascap.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
