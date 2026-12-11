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

## Batch 001 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Abano Grand Hotel
- **id:** `98db388c-94fe-4b29-b436-cc98c80372b5`
- **source:** onboarding
- **slug:** `abano-grand-hotel-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Valerio Flacco, 1, 35031 Abano Terme (PD), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abano-grand-hotel-abano-terme
- **sito:** https://www.abanograndhotel.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Abano%20Grand%20Hotel%2045.358245%2011.787621
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abano-grand-hotel-abano-terme.it.html

### 2. Agriturismo Corte d'acqua
- **id:** `9477291d-2066-45a5-8ded-30e00e12a3fe`
- **source:** onboarding
- **slug:** `agriturismo-corte-d-acqua-padova`
- **città:** Abano Terme
- **indirizzo:** 13 Via Ugo Foscolo b, 35031 Abano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-d-acqua-padova
- **sito:** http://cortedacqua.it/
- **Google Maps:** https://maps.google.com/?cid=7689146379656371343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-d-acqua-padova.it.html

### 3. Atlantic Terme Natural Spa & Hotel
- **id:** `79ff1d87-bc8e-4bf1-84f3-8022092882cd`
- **source:** onboarding
- **slug:** `atlantic-terme-natural-spa-hotel-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Monteortone, 66, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atlantic-terme-natural-spa-hotel-abano-terme
- **sito:** http://www.atlanticterme.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=5928410340780167628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atlantic-terme-natural-spa-hotel-abano-terme.it.html

### 4. Hotel Ariston Molino Buja
- **id:** `dbb525e1-6b59-4a39-bc01-849d4e640b2f`
- **source:** onboarding
- **slug:** `hotel-ariston-molino-buja-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Cornelio Augure, 5, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariston-molino-buja-abano-terme
- **sito:** http://www.aristonmolino.it/
- **Google Maps:** https://maps.google.com/?cid=9817104427539240979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariston-molino-buja-abano-terme.it.html

### 5. Hotel Bristol Buja
- **id:** `96e36b27-a980-4165-abd1-c939ced8eec7`
- **source:** onboarding
- **slug:** `hotel-bristol-buja-buja`
- **città:** Abano Terme
- **indirizzo:** Via Monteortone, 2, 35031 Abano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bristol-buja-buja
- **sito:** http://www.bristolbuja.it/
- **Google Maps:** https://maps.google.com/?cid=16207074540570566675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bristol-buja-buja.it.html

### 6. Hotel Columbia Terme
- **id:** `2b502c95-cb49-434a-8d4d-348f5a8c3622`
- **source:** onboarding
- **slug:** `hotel-columbia-terme-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Cornelio Augure, 15, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-columbia-terme-abano-terme
- **sito:** http://www.columbiaterme.com/
- **Google Maps:** https://maps.google.com/?cid=2405261547376542479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-columbia-terme-abano-terme.it.html

### 7. Hotel Lanterna
- **id:** `63173737-153f-4c2b-aa8f-a57ba891adb4`
- **source:** onboarding
- **slug:** `hotel-lanterna-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via A. Volta, 10, 35031 Abano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lanterna-abano-terme
- **sito:** http://www.albergolanterna.it/
- **Google Maps:** https://maps.google.com/?cid=1023622264417179627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lanterna-abano-terme.it.html

### 8. Hotel Mioni Pezzato
- **id:** `def9f728-85ab-4553-a846-496c6181c49e`
- **source:** onboarding
- **slug:** `hotel-mioni-pezzato-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Marzia, 34, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mioni-pezzato-abano-terme
- **sito:** http://www.hotelmionipezzato.com/
- **Google Maps:** https://maps.google.com/?cid=1507868619397074904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mioni-pezzato-abano-terme.it.html

### 9. Hotel Plaza Abano Terme
- **id:** `1cae50c5-4e94-4964-a098-783c203db9c0`
- **source:** onboarding
- **slug:** `hotel-plaza-abano-terme-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Piazza Repubblica, 23, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-abano-terme-abano-terme
- **sito:** http://www.plaza.it/
- **Google Maps:** https://maps.google.com/?cid=5846304394492845818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-abano-terme-abano-terme.it.html

### 10. Hotel Principe Terme
- **id:** `a3d6a900-4b38-4089-9a3c-352174778e8b`
- **source:** onboarding
- **slug:** `hotel-principe-terme-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Viale delle Terme, 87, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-terme-abano-terme
- **sito:** https://www.principeterme.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=14610339756426371081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-terme-abano-terme.it.html

### 11. Hotel Savoia Thermæ & SPA
- **id:** `d176930a-d970-449a-968c-bace718cac7f`
- **source:** onboarding
- **slug:** `hotel-savoia-therm-spa-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via P. d'Abano, 53, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-savoia-therm-spa-abano-terme
- **sito:** http://www.savoiaterme.it/
- **Google Maps:** https://maps.google.com/?cid=14336203114304326369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-savoia-therm-spa-abano-terme.it.html

### 12. Hotel Smeraldo Terme
- **id:** `37e371e1-43a0-47dd-978a-c9dcc9a6d6e1`
- **source:** onboarding
- **slug:** `hotel-smeraldo-terme-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Flavio Busonera, 174, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-smeraldo-terme-abano-terme
- **sito:** http://www.smeraldoterme.it/
- **Google Maps:** https://maps.google.com/?cid=11661027488629866212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-smeraldo-terme-abano-terme.it.html

### 13. Hotel Terme Belvedere
- **id:** `aa266869-2ee7-4a83-adfe-60e98acff0c9`
- **source:** onboarding
- **slug:** `hotel-terme-belvedere-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Viale delle Terme, 21, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-belvedere-abano-terme
- **sito:** http://www.termebelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=14809418880926938744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-belvedere-abano-terme.it.html

### 14. Hotel Terme Firenze
- **id:** `f849a895-41d9-4fe8-abb7-0df8ee9253ad`
- **source:** onboarding
- **slug:** `hotel-terme-firenze-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Valerio Flacco, 74, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-firenze-abano-terme
- **sito:** https://hotelfirenzeterme.it/
- **Google Maps:** https://maps.google.com/?cid=13931447147258745766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-firenze-abano-terme.it.html

### 15. Hotel Terme Formentin
- **id:** `9c664138-46e3-44d6-b98f-ea2e4f3d7c3e`
- **source:** onboarding
- **slug:** `hotel-terme-formentin-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via P. d'Abano, 15, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-formentin-abano-terme
- **sito:** https://www.formentin.it/
- **Google Maps:** https://maps.google.com/?cid=14772929597277342752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-formentin-abano-terme.it.html

### 16. Hotel Terme Internazionale
- **id:** `fb16604f-9dcf-403c-81ae-2317241b9fd2`
- **source:** onboarding
- **slug:** `hotel-terme-internazionale-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Giuseppe Mazzini, 5, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-internazionale-abano-terme
- **sito:** http://www.termeinternazionale.it/
- **Google Maps:** https://maps.google.com/?cid=7779700404704800933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-internazionale-abano-terme.it.html

### 17. Hotel Terme Metropole
- **id:** `89d48e47-23ff-42fa-b4c3-93ed193d77a3`
- **source:** onboarding
- **slug:** `hotel-terme-metropole-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Valerio Flacco, 99, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-metropole-abano-terme
- **sito:** https://www.gbhotelsabano.it/en/hotel-terme-metropole/
- **Google Maps:** https://maps.google.com/?cid=13152813211771455099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-metropole-abano-terme.it.html

### 18. Hotel Terme Milano
- **id:** `922202f7-163a-486b-b4d3-15a6afb019c2`
- **source:** onboarding
- **slug:** `hotel-terme-milano-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Viale delle Terme, 169, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-milano-abano-terme
- **sito:** https://www.hoteltermemilano.com/?utm_source=GMB&utm_medium=GMB_link&utm_campaign=GMB_link
- **Google Maps:** https://maps.google.com/?cid=11479452838993749131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-milano-abano-terme.it.html

### 19. Hotel Terme Patria
- **id:** `46096c2f-cdf7-4ab0-914d-b066331a4cdb`
- **source:** onboarding
- **slug:** `hotel-terme-patria-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Viale delle Terme, 56, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-patria-abano-terme
- **sito:** http://www.termepatria.it/
- **Google Maps:** https://maps.google.com/?cid=13904523721266319291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-patria-abano-terme.it.html

### 20. Hotel Terme Salus
- **id:** `35f7562b-4d17-4919-a3c9-314198c94442`
- **source:** onboarding
- **slug:** `hotel-terme-salus-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Marzia, 2, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-salus-abano-terme
- **sito:** https://www.salusterme.it/
- **Google Maps:** https://maps.google.com/?cid=17175171729087173284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-salus-abano-terme.it.html

### 21. Hotel Terme Venezia
- **id:** `c6978b6f-0368-4de2-9208-663f380a53a3`
- **source:** onboarding
- **slug:** `hotel-terme-venezia-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Valerio Flacco, 42, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-venezia-abano-terme
- **sito:** https://www.termevenezia.it/?utm_source=GMB&utm_medium=GMB&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=10749323309328527120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-venezia-abano-terme.it.html

### 22. Il Filo Rosso B&B
- **id:** `3a71b19a-5a84-420e-a80c-46f6087c9cf5`
- **source:** onboarding
- **slug:** `il-filo-rosso-b-b-padova`
- **città:** Abano Terme
- **indirizzo:** Via San Lorenzo, 53, 35031 Abano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-filo-rosso-b-b-padova
- **sito:** https://www.filorossobeb.it/
- **Google Maps:** https://maps.google.com/?cid=4515162860093585694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-filo-rosso-b-b-padova.it.html

### 23. Sbirziola Hotels Terme Roma
- **id:** `8fde1d33-7168-4505-8870-325fa60b8c10`
- **source:** onboarding
- **slug:** `sbirziola-hotels-terme-roma-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via Giuseppe Mazzini, 1, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sbirziola-hotels-terme-roma-abano-terme
- **sito:** https://www.sbirziolahotels.com/it/hotel-roma/?utm_source=google&utm_medium=local&utm_campaign=GBP-roma
- **Google Maps:** https://maps.google.com/?cid=1450725882383248049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sbirziola-hotels-terme-roma-abano-terme.it.html

### 24. Termeterna Longevity Spring Resort
- **id:** `5b09775b-e533-42ce-92fc-7a118569f65f`
- **source:** onboarding
- **slug:** `termeterna-longevity-spring-resort-abano-terme`
- **città:** Abano Terme
- **indirizzo:** Via G. Barbieri, 13, 35031 Abano Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/termeterna-longevity-spring-resort-abano-terme
- **sito:** https://termeterna.com/en?utm_source=googlemaps&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16676898468338638603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/termeterna-longevity-spring-resort-abano-terme.it.html

### 25. A fior di lago
- **id:** `36056e7a-c2bb-4c82-a63b-326f16931c59`
- **source:** onboarding
- **slug:** `a-fior-di-lago-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 170, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-fior-di-lago-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6070219463468919121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-fior-di-lago-abbadia-lariana.it.html

### 26. B&B Cambio d'aria
- **id:** `970c886c-7854-4530-8189-d8ace89d7d09`
- **source:** onboarding
- **slug:** `b-b-cambio-d-aria-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via dei Mulini, 22, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cambio-d-aria-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2820187873409552611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cambio-d-aria-abbadia-lariana.it.html

### 27. B&B Le Colombine
- **id:** `f1ff0876-4fe2-4e51-8bbf-0c61adc21a6c`
- **source:** onboarding
- **slug:** `b-b-le-colombine-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via per Linzanico, 13, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-colombine-abbadia-lariana
- **sito:** https://beblecolombine.it/
- **Google Maps:** https://maps.google.com/?cid=2467033003171755808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-colombine-abbadia-lariana.it.html

### 28. B&B Lecco Contrada Lunga
- **id:** `693ce959-a3cc-4623-80dd-0fbcd6907343`
- **source:** onboarding
- **slug:** `b-b-lecco-contrada-lunga-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via alla Chiesetta, 10, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lecco-contrada-lunga-abbadia-lariana
- **sito:** http://www.bbcontradalunga.it/
- **Google Maps:** https://maps.google.com/?cid=1130445604491551583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lecco-contrada-lunga-abbadia-lariana.it.html

### 29. Casa della nonna
- **id:** `493117fe-0106-4863-8854-3f6b592cec6f`
- **source:** onboarding
- **slug:** `casa-della-nonna-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Val Zerbo, 27, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-nonna-abbadia-lariana
- **sito:** http://www.labella-lombardia.it/casa-della-nonna/
- **Google Maps:** https://maps.google.com/?cid=6369496048861623111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-nonna-abbadia-lariana.it.html

### 30. Casa della Seta
- **id:** `b87af744-2d39-40bf-9008-5f890fdedefa`
- **source:** onboarding
- **slug:** `casa-della-seta-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 80, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-seta-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6471919802067979707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-seta-abbadia-lariana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
