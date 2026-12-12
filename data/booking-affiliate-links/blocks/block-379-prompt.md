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

## Batch 379 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Fior Di Campo
- **id:** `ef7e3177-545d-4b8e-a31a-ca51271e3371`
- **source:** onboarding
- **slug:** `agriturismo-fior-di-campo-dronero`
- **città:** Dronero
- **indirizzo:** Via Prese, 1/A, 12025 Dronero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fior-di-campo-dronero
- **sito:** http://www.agriturismofiordicampo.it/
- **Google Maps:** https://maps.google.com/?cid=14515360557652951236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fior-di-campo-dronero.it.html

### 2. Albergo Pino Verde
- **id:** `91eb1412-a787-41c1-81d3-4eba65a1f68b`
- **source:** onboarding
- **slug:** `albergo-pino-verde-dronero`
- **città:** Dronero
- **indirizzo:** Via Moschieres, 39, 12025 Dronero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pino-verde-dronero
- **sito:** https://albergo-pino-verde.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=6319292826525437693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pino-verde-dronero.it.html

### 3. Virasol B&B
- **id:** `397e3339-e8c8-405c-b72b-7260a975d17f`
- **source:** onboarding
- **slug:** `virasol-b-b-dronero`
- **città:** Dronero
- **indirizzo:** Via Addolorata, 8/a, 12025 Dronero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/virasol-b-b-dronero
- **sito:** http://virasol.it/
- **Google Maps:** https://maps.google.com/?cid=16422628713151374686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/virasol-b-b-dronero.it.html

### 4. Max Motel - Art Gallery Room | Suite con Jacuzzi & Camere a Tema
- **id:** `2ed9c07c-7ae7-40bc-ac50-59063ee01818`
- **source:** onboarding
- **slug:** `max-motel-art-gallery-room-suite-con-jacuzzi-cam-druento`
- **città:** Druento
- **indirizzo:** Viale Giacomo Medici del Vascello, 18, 10040 Druento TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/max-motel-art-gallery-room-suite-con-jacuzzi-cam-druento
- **sito:** https://maxmotel.it/
- **Google Maps:** https://maps.google.com/?cid=15111362776794854943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/max-motel-art-gallery-room-suite-con-jacuzzi-cam-druento.it.html

### 5. Phi Hotel Homy Druento
- **id:** `7fbf2c3e-591d-4f34-8dfb-5d727a77c76b`
- **source:** onboarding
- **slug:** `phi-hotel-homy-druento-druento`
- **città:** Druento
- **indirizzo:** Via Manzoni, 42, 10040 Druento TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-homy-druento-druento
- **sito:** https://www.phihotelhomydruento.com/
- **Google Maps:** https://maps.google.com/?cid=5613995429073070531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-homy-druento-druento.it.html

### 6. Stella Alpina Hotel e Ristorante
- **id:** `cb665db4-df93-40ee-acab-199d607f5ee0`
- **source:** onboarding
- **slug:** `stella-alpina-hotel-e-ristorante-druogno`
- **città:** Druogno
- **indirizzo:** Via Domodossola, 13, 28853 Druogno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-alpina-hotel-e-ristorante-druogno
- **sito:** https://www.stellaalpinahotel.com/
- **Google Maps:** https://maps.google.com/?cid=9682773873933466813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-alpina-hotel-e-ristorante-druogno.it.html

### 7. Carlton Downtown Hotel
- **id:** `f855942f-828f-47c1-8e32-4ef6505517ef`
- **source:** onboarding
- **slug:** `carlton-downtown-hotel-dubai`
- **città:** Dubai
- **indirizzo:** Sheikh Zayed Road Near - Metro Station - المركز التجاري الثانية - DIFC - دبي
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carlton-downtown-hotel-dubai
- **sito:** http://www.carltondowntown.com/
- **Google Maps:** https://maps.google.com/?cid=9011275644844738766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carlton-downtown-hotel-dubai.it.html

### 8. Emirates Grand Hotel
- **id:** `73ebc573-e4b3-4ac7-a269-c7386523b3c3`
- **source:** onboarding
- **slug:** `emirates-grand-hotel-dubai`
- **città:** Dubai
- **indirizzo:** 116957 Sheikh Zayed Rd - Trade Center First - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emirates-grand-hotel-dubai
- **sito:** https://www.oyorooms.com/UAE/291238/
- **Google Maps:** https://maps.google.com/?cid=4240169590269390365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emirates-grand-hotel-dubai.it.html

### 9. Four Points by Sheraton Sheikh Zayed Road, Dubai
- **id:** `ec7b1fb7-f67d-47e2-a11a-ee7fb7f6cc8c`
- **source:** onboarding
- **slug:** `four-points-by-sheraton-sheikh-zayed-road-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Union Tower - Sheikh Zayed Rd - Trade Center First - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-points-by-sheraton-sheikh-zayed-road-dubai-dubai
- **sito:** https://www.marriott.com/en-us/hotels/dxbsf-four-points-sheikh-zayed-road-dubai/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=6283587759495499189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-points-by-sheraton-sheikh-zayed-road-dubai-dubai.it.html

### 10. Gevora Hotel
- **id:** `1574f2cd-8270-4e92-bc61-34dc97b50958`
- **source:** onboarding
- **slug:** `gevora-hotel-dubai`
- **città:** Dubai
- **indirizzo:** 101 Sheikh Zayed Rd - Trade Center Second - DIFC - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gevora-hotel-dubai
- **sito:** https://www.gevorahotels.com/
- **Google Maps:** https://maps.google.com/?cid=9113047421559642524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gevora-hotel-dubai.it.html

### 11. ibis One Central
- **id:** `a321fe1b-e231-442f-9c49-9fc798e6da08`
- **source:** onboarding
- **slug:** `ibis-one-central-dubai`
- **città:** Dubai
- **indirizzo:** Trade Centre - 1st Floor - District - دبي
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-one-central-dubai
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=7080&merchantid=seo-maps-AE-7080&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=2863397231895106649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-one-central-dubai.it.html

### 12. ibis World Trade Centre Dubai
- **id:** `be04b050-2f48-408c-9852-cbe4411bc554`
- **source:** onboarding
- **slug:** `ibis-world-trade-centre-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Sheikh Zayed Rd - Trade Center Second - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-world-trade-centre-dubai-dubai
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=3572&merchantid=seo-maps-AE-3572&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=13848824201386906641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-world-trade-centre-dubai-dubai.it.html

### 13. LEVA Hotel , Mazaya Centre
- **id:** `d45556b6-d712-42e0-a68d-514c4bf86e40`
- **source:** onboarding
- **slug:** `leva-hotel-mazaya-centre-dubai`
- **città:** Dubai
- **indirizzo:** Sheikh Zayed Collector Rd - opposite Downtown - Al Wasl - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leva-hotel-mazaya-centre-dubai
- **sito:** https://www.stayleva.com/leva-hotel-mazaya-centre
- **Google Maps:** https://maps.google.com/?cid=655852595006836399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leva-hotel-mazaya-centre-dubai.it.html

### 14. Millennium Central Downtown - Dubai
- **id:** `d2dfdc22-0a73-477b-aa13-31818d582e8a`
- **source:** onboarding
- **slug:** `millennium-central-downtown-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Al Asayel St - Business Bay - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/millennium-central-downtown-dubai-dubai
- **sito:** https://www.millenniumhotels.com/en/dubai/millennium-central-downtown/
- **Google Maps:** https://maps.google.com/?cid=10018359412106871838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/millennium-central-downtown-dubai-dubai.it.html

### 15. Novotel World Trade Centre Dubai
- **id:** `72470e29-70a0-47a3-b3ca-01f651eca600`
- **source:** onboarding
- **slug:** `novotel-world-trade-centre-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Al Mustaqbal St - Trade Center Second - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-world-trade-centre-dubai-dubai
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=5261&merchantid=seo-maps-AE-5261&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=3188791822167337850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-world-trade-centre-dubai-dubai.it.html

### 16. Number One Tower Suites Dubai
- **id:** `62761e23-7c24-4ae2-8f3a-92e4844d2b31`
- **source:** onboarding
- **slug:** `number-one-tower-suites-dubai-dubai`
- **città:** Dubai
- **indirizzo:** 676F+5FM - Sheikh Zayed Rd - Trade Center First - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/number-one-tower-suites-dubai-dubai
- **sito:** https://www.numberonetower.com/
- **Google Maps:** https://maps.google.com/?cid=9326056937418831603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/number-one-tower-suites-dubai-dubai.it.html

### 17. Park Regis Business Bay
- **id:** `c05e20c2-ecc3-4003-b397-8191c5241f21`
- **source:** onboarding
- **slug:** `park-regis-business-bay-dubai`
- **città:** Dubai
- **indirizzo:** ParkLane Tower - Al A'amal St - Business Bay - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-regis-business-bay-dubai
- **sito:** http://www.parkregisbusinessbay.com/
- **Google Maps:** https://maps.google.com/?cid=6534654622008984905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-regis-business-bay-dubai.it.html

### 18. Ramada by Wyndham Downtown Dubai
- **id:** `e201f0eb-7b9e-4d10-a377-c7ccc8f2f846`
- **source:** onboarding
- **slug:** `ramada-by-wyndham-downtown-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Boulevard Street - برج خليفة - Burj Residence Phase I & II - دبي
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ramada-by-wyndham-downtown-dubai-dubai
- **sito:** https://www.wyndhamhotels.com/en-uk/ramada/dubai-united-arab-emirates/ramada-downtown-dubai/overview?CID=LC:wmcic5n98gs1g0r:33637&iata=00093796
- **Google Maps:** https://maps.google.com/?cid=8700156055296373266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ramada-by-wyndham-downtown-dubai-dubai.it.html

### 19. Residence Inn by Marriott Sheikh Zayed Road, Dubai
- **id:** `819004f9-9db1-47f5-aded-02615b1122fe`
- **source:** onboarding
- **slug:** `residence-inn-by-marriott-sheikh-zayed-road-duba-dubai`
- **città:** Dubai
- **indirizzo:** Sheikh Zayed Rd - Trade Center Second - DIFC - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-inn-by-marriott-sheikh-zayed-road-duba-dubai
- **sito:** https://www.marriott.com/en-us/hotels/dxbsz-residence-inn-sheikh-zayed-road-dubai/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=17270241262232437921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-inn-by-marriott-sheikh-zayed-road-duba-dubai.it.html

### 20. Staybridge Suites Dubai Financial Centre by IHG
- **id:** `7cedcb23-3993-45e6-84ba-ea95ce45135d`
- **source:** onboarding
- **slug:** `staybridge-suites-dubai-financial-centre-by-ihg-dubai`
- **città:** Dubai
- **indirizzo:** Financial Centre Metro Station - Sheikh Zayed Rd - Trade Center First - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/staybridge-suites-dubai-financial-centre-by-ihg-dubai
- **sito:** https://www.ihg.com/staybridge/hotels/gb/en/dubai/dxbfn/hoteldetail?cm_mmc=GoogleMaps-_-SB-_-AE-_-DXBFN
- **Google Maps:** https://maps.google.com/?cid=11701393975711743567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/staybridge-suites-dubai-financial-centre-by-ihg-dubai.it.html

### 21. The Tower Plaza Hotel Dubai
- **id:** `dd2931a4-8a6c-4540-8f93-4e3a30e4b25c`
- **source:** onboarding
- **slug:** `the-tower-plaza-hotel-dubai-dubai`
- **città:** Dubai
- **indirizzo:** Sheikh Zayed Road - TC - Metro Station - opp. Emirates Towers - Trade Center First - Dubai
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-tower-plaza-hotel-dubai-dubai
- **sito:** http://www.thetowerplazahotel.com/
- **Google Maps:** https://maps.google.com/?cid=3816690572864566979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-tower-plaza-hotel-dubai-dubai.it.html

### 22. Hotel Ristorante Maloia
- **id:** `d94629eb-faf1-48f9-aced-4a5082e5bb1b`
- **source:** onboarding
- **slug:** `hotel-ristorante-maloia-dubino`
- **città:** Dubino
- **indirizzo:** Via Spluga, 43, 23015 Dubino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-maloia-dubino
- **sito:** https://hotelmaloia.it/
- **Google Maps:** https://maps.google.com/?cid=18392157125622971583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-maloia-dubino.it.html

### 23. Sotto al bosco B&B
- **id:** `be8afaee-1980-4ead-a829-21fd8468a231`
- **source:** onboarding
- **slug:** `sotto-al-bosco-b-b-dubino`
- **città:** Dubino
- **indirizzo:** Via Monastero, 13, 23015 Dubino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-al-bosco-b-b-dubino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8368483841575710002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-al-bosco-b-b-dubino.it.html

### 24. Spluga Sosta & Hotel
- **id:** `b7d136e6-1679-4d48-9b79-8e91add4513a`
- **source:** onboarding
- **slug:** `spluga-sosta-hotel-dubino`
- **città:** Dubino
- **indirizzo:** Via Spluga, 42, 23015 Dubino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spluga-sosta-hotel-dubino
- **sito:** http://www.splugahotel.it/
- **Google Maps:** https://maps.google.com/?cid=1099935437185243510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spluga-sosta-hotel-dubino.it.html

### 25. Bed & Breakfast - La Via dell'Ambra - Due Carrare, Padova
- **id:** `3c94ae23-00ab-440d-bd4c-5dee9407b5fd`
- **source:** onboarding
- **slug:** `bed-breakfast-la-via-dell-ambra-due-carrare-pado-due-carrare`
- **città:** Due Carrare
- **indirizzo:** Via Chiodare, 130, 35020 Due Carrare PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-via-dell-ambra-due-carrare-pado-due-carrare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3877262272025448163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-via-dell-ambra-due-carrare-pado-due-carrare.it.html

### 26. Bed & Breakfast La Casa del Mulino
- **id:** `4aa2c204-3acb-40c6-bd64-27c275bfd148`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-del-mulino-due-carrare`
- **città:** Due Carrare
- **indirizzo:** Via Pontemanco, 98, 35020 Due Carrare PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-del-mulino-due-carrare
- **sito:** http://www.lacasadelmulino.com/
- **Google Maps:** https://maps.google.com/?cid=5520572390631622946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-del-mulino-due-carrare.it.html

### 27. Il colore dei sogni
- **id:** `4f36ac3a-b4bb-4a2b-90e9-fea9efb14735`
- **source:** onboarding
- **slug:** `il-colore-dei-sogni-due-carrare`
- **città:** Due Carrare
- **indirizzo:** Via Vo' di Placca, 73, 35020 Due Carrare PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colore-dei-sogni-due-carrare
- **sito:** http://ilcoloredeisogni.biz/
- **Google Maps:** https://maps.google.com/?cid=6989512902767427943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colore-dei-sogni-due-carrare.it.html

### 28. Il Bambù - Ospitalità Rurale
- **id:** `9c66f361-705c-4ff8-9f8e-952174aea2ac`
- **source:** onboarding
- **slug:** `il-bambu-ospitalita-rurale-dugenta`
- **città:** Dugenta
- **indirizzo:** Via Cocola, 27, 82030 Dugenta BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bambu-ospitalita-rurale-dugenta
- **sito:** https://www.facebook.com/ospitalitailbambu/
- **Google Maps:** https://maps.google.com/?cid=18415646905283621364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bambu-ospitalita-rurale-dugenta.it.html

### 29. Fattoria Roccolo
- **id:** `bc419930-dc06-490e-b99f-cb3c0a83c8c7`
- **source:** onboarding
- **slug:** `fattoria-roccolo-dumenza`
- **città:** Dumenza
- **indirizzo:** Locolità Roccolo, 1, 21010 Dumenza VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-roccolo-dumenza
- **sito:** http://www.fattoriaroccolo.com/
- **Google Maps:** https://maps.google.com/?cid=1212698731899616969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-roccolo-dumenza.it.html

### 30. Rifugio Campiglio
- **id:** `a4904a86-ebaf-4f6d-bd5e-8ac99c4e7788`
- **source:** onboarding
- **slug:** `rifugio-campiglio-dumenza`
- **città:** Dumenza
- **indirizzo:** Località Alpe Pradecolo, 1, 21010 Dumenza VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-campiglio-dumenza
- **sito:** http://www.rifugiocampiglio.com/
- **Google Maps:** https://maps.google.com/?cid=9648707621117393142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-campiglio-dumenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
