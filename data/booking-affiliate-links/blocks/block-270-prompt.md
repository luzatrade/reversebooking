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

## Batch 270 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo mare in Campagna
- **id:** `3ed618e8-20a6-4625-8906-25430045fe7f`
- **source:** onboarding
- **slug:** `agriturismo-mare-in-campagna-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 54, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mare-in-campagna-campofilone
- **sito:** http://www.mareincampagna.it/
- **Google Maps:** https://maps.google.com/?cid=16210644815584811534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mare-in-campagna-campofilone.it.html

### 2. Agriturismo Vecchia Monta
- **id:** `94bb34fb-b602-46c6-8b93-3c17bab2e442`
- **source:** onboarding
- **slug:** `agriturismo-vecchia-monta-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Montecamauro, 36, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-vecchia-monta-campofilone
- **sito:** http://vecchiamonta.com/
- **Google Maps:** https://maps.google.com/?cid=18141358694177854658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-vecchia-monta-campofilone.it.html

### 3. B&B DA ZARE'
- **id:** `8738c920-9bab-4ecf-b19f-0d80752aeaba`
- **source:** onboarding
- **slug:** `b-b-da-zare-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 54, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-zare-campofilone
- **sito:** https://yourhotelinspect.com/da-zare-italy
- **Google Maps:** https://maps.google.com/?cid=3239350630111814680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-zare-campofilone.it.html

### 4. B&B Dal Capo
- **id:** `11eb7ebd-4eff-4ebd-b191-dd841652cd17`
- **source:** onboarding
- **slug:** `b-b-dal-capo-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 3, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-capo-campofilone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5956897972576723855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-capo-campofilone.it.html

### 5. B&B La poeta- vicino A14 Pedaso
- **id:** `013d8130-e472-49fb-befa-bf41847c5bb5`
- **source:** onboarding
- **slug:** `b-b-la-poeta-vicino-a14-pedaso-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Valdaso, 58, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-poeta-vicino-a14-pedaso-campofilone
- **sito:** https://beb.it/bblapoeta
- **Google Maps:** https://maps.google.com/?cid=5811025013281285865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-poeta-vicino-a14-pedaso-campofilone.it.html

### 6. B&B Land & Sea
- **id:** `722f8001-06f0-40ea-9a3a-138788fca78d`
- **source:** onboarding
- **slug:** `b-b-land-sea-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 14, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-land-sea-campofilone
- **sito:** https://jirirecommends.eu/land-amp-sea-italy
- **Google Maps:** https://maps.google.com/?cid=2774968373477063237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-land-sea-campofilone.it.html

### 7. B&B Villa Eugenia
- **id:** `29485f5a-01c1-48ee-b321-5eee0027e63e`
- **source:** onboarding
- **slug:** `b-b-villa-eugenia-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 51, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-eugenia-campofilone
- **sito:** http://www.mareincampagna.it/
- **Google Maps:** https://maps.google.com/?cid=14503573342324551504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-eugenia-campofilone.it.html

### 8. BnB La Casina dei Nonni
- **id:** `8cfc7a6f-24c8-4067-b68f-d975ad38f247`
- **source:** onboarding
- **slug:** `bnb-la-casina-dei-nonni-campofilone`
- **città:** Campofilone
- **indirizzo:** Via Trento, 17, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-la-casina-dei-nonni-campofilone
- **sito:** https://nonni.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1992406818351741057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-la-casina-dei-nonni-campofilone.it.html

### 9. Camping Village Fontana Marina
- **id:** `2cd875f7-5cff-45b9-a13c-63637b281daa`
- **source:** onboarding
- **slug:** `camping-village-fontana-marina-campofilone`
- **città:** Campofilone
- **indirizzo:** Località Tre Camini, SS16, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-village-fontana-marina-campofilone
- **sito:** https://www.fontanamarina.it/
- **Google Maps:** https://maps.google.com/?cid=350478706255699409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-village-fontana-marina-campofilone.it.html

### 10. Cumana Blu Residence
- **id:** `68a4e1d4-23a1-4897-ba00-a9a7737715a0`
- **source:** onboarding
- **slug:** `cumana-blu-residence-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Marina, 27, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cumana-blu-residence-campofilone
- **sito:** http://www.cumanabluresidence.com/
- **Google Maps:** https://maps.google.com/?cid=18097523840789772655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cumana-blu-residence-campofilone.it.html

### 11. GaeLeon B&B Campofilone
- **id:** `eef6f9ec-ce76-4d4a-a0ea-8db6b6a1be2a`
- **source:** onboarding
- **slug:** `gaeleon-b-b-campofilone-campofilone`
- **città:** Campofilone
- **indirizzo:** Unnamed Road, 63828 Campofilone FM Unnamed Road, 63828, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gaeleon-b-b-campofilone-campofilone
- **sito:** http://www.gaeleoncampofilone.it/
- **Google Maps:** https://maps.google.com/?cid=11146723858310949056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gaeleon-b-b-campofilone-campofilone.it.html

### 12. Le Residenze degli Ulivi
- **id:** `c18971b3-6874-4d0f-a7a8-5865be9b7764`
- **source:** onboarding
- **slug:** `le-residenze-degli-ulivi-campofilone`
- **città:** Campofilone
- **indirizzo:** Contrada Valdaso, 22, 63861 Campofilone FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-residenze-degli-ulivi-campofilone
- **sito:** https://www.leresidenzedegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=4989211974129884291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-residenze-degli-ulivi-campofilone.it.html

### 13. Chiosi Country Club (Turismo rurale)
- **id:** `cedf37e1-773d-45cd-927c-f5ce8de3ca6c`
- **source:** onboarding
- **slug:** `chiosi-country-club-turismo-rurale-campofiorito`
- **città:** Campofiorito
- **indirizzo:** Via del Pino, snc, 90034 Contrada Chiosi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiosi-country-club-turismo-rurale-campofiorito
- **sito:** http://chiosicountryclub.com/
- **Google Maps:** https://maps.google.com/?cid=8959891001916481136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiosi-country-club-turismo-rurale-campofiorito.it.html

### 14. Don Giovanni Hotel
- **id:** `df3244c1-5ef3-4c4e-b16a-1cc97aed0f90`
- **source:** onboarding
- **slug:** `don-giovanni-hotel-campofiorito`
- **città:** Campofiorito
- **indirizzo:** Contrada Pandolfina, 92017 Sambuca di Sicilia AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/don-giovanni-hotel-campofiorito
- **sito:** http://www.dongiovannihotel.it/
- **Google Maps:** https://maps.google.com/?cid=11184461049437797972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/don-giovanni-hotel-campofiorito.it.html

### 15. Il Bevaio di Corleone
- **id:** `37d7b0e0-4088-404e-b3a8-387e1adb9033`
- **source:** onboarding
- **slug:** `il-bevaio-di-corleone-campofiorito`
- **città:** Campofiorito
- **indirizzo:** SS188dir/c, 13, 90034 Campofiorito PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bevaio-di-corleone-campofiorito
- **sito:** http://www.ilbevaiodicorleone.it/
- **Google Maps:** https://maps.google.com/?cid=1655343144697132034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bevaio-di-corleone-campofiorito.it.html

### 16. Hotel Capri
- **id:** `63c7d23b-6fca-4f6c-bfb8-ef7b008177fe`
- **source:** onboarding
- **slug:** `hotel-capri-campoformido`
- **città:** Campoformido
- **indirizzo:** Via S. Caterina, 60, 33037 Pasian di Prato UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capri-campoformido
- **sito:** http://www.hotelcapriudine.it/
- **Google Maps:** https://maps.google.com/?cid=4405823888661891360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capri-campoformido.it.html

### 17. Pernottamento “Fontana Di Li Rosi”
- **id:** `b37d1237-50e8-42eb-af0c-ab7e95c9cc49`
- **source:** onboarding
- **slug:** `pernottamento-fontana-di-li-rosi-campofranco`
- **città:** Campofranco
- **indirizzo:** Via Vittorio Emanuele, 22, 93010 Campofranco CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pernottamento-fontana-di-li-rosi-campofranco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8998264709281016953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pernottamento-fontana-di-li-rosi-campofranco.it.html

### 18. A Casa di Emma
- **id:** `a8bd734f-a428-487f-8263-461ddbd0de1d`
- **source:** onboarding
- **slug:** `a-casa-di-emma-campogalliano`
- **città:** Campogalliano
- **indirizzo:** Strada Statale per Carpi Nord, 1500, 41123 Ganaceto MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-emma-campogalliano
- **sito:** http://www.acasadiemma.it/
- **Google Maps:** https://maps.google.com/?cid=9640384720680061094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-emma-campogalliano.it.html

### 19. Albergo La Gentile
- **id:** `09d86670-5883-4d7b-8617-aa078be2173b`
- **source:** onboarding
- **slug:** `albergo-la-gentile-campogalliano`
- **città:** Campogalliano
- **indirizzo:** Viale Martiri della Libertà, 21, 41011 Campogalliano MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-gentile-campogalliano
- **sito:** http://www.gentilehotel.it/
- **Google Maps:** https://maps.google.com/?cid=5438262872071269855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-gentile-campogalliano.it.html

### 20. Best Western Hotel Modena District
- **id:** `dc7a5747-e9d8-4e9b-993c-cb3efe74f6bd`
- **source:** onboarding
- **slug:** `best-western-hotel-modena-district-campogalliano`
- **città:** Campogalliano
- **indirizzo:** Via del Passatore, 160, 41011 Campogalliano MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-modena-district-campogalliano
- **sito:** http://www.modenadistrict.it/
- **Google Maps:** https://maps.google.com/?cid=10475627435507976568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-modena-district-campogalliano.it.html

### 21. Hotel Commercio
- **id:** `c85bf8f4-8e85-4df2-81e1-93a592b0d48a`
- **source:** onboarding
- **slug:** `hotel-commercio-campogalliano`
- **città:** Campogalliano
- **indirizzo:** Via G. di Vittorio, 14, 41011 Campogalliano MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-commercio-campogalliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12628221359745561798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-commercio-campogalliano.it.html

### 22. Hotel Magnagallo
- **id:** `f49b8a65-34c2-4035-99b8-5000b584ce44`
- **source:** onboarding
- **slug:** `hotel-magnagallo-campogalliano`
- **città:** Campogalliano
- **indirizzo:** Via Magnagallo Est, 7, 41011 Campogalliano MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-magnagallo-campogalliano
- **sito:** https://www.magnagallo-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=16207829619911725897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-magnagallo-campogalliano.it.html

### 23. Albergo Diffuso Campolattaro
- **id:** `77737f31-04eb-433d-aa04-3fce12c9142e`
- **source:** onboarding
- **slug:** `albergo-diffuso-campolattaro-campolattaro`
- **città:** Campolattaro
- **indirizzo:** Via Palazzo, 82020 Campolattaro BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-campolattaro-campolattaro
- **sito:** https://www.consorziosaledellaterra.it/servizi/albergo-diffuso-campolattaro/
- **Google Maps:** https://maps.google.com/?cid=8784549864150357388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-campolattaro-campolattaro.it.html

### 24. Hotel Vittoria
- **id:** `3b1078fd-fc75-44e9-9849-1ac582890038`
- **source:** onboarding
- **slug:** `hotel-vittoria-campolattaro`
- **città:** Campolattaro
- **indirizzo:** Via Torrepalazzo Insediamento Produttivo, 7, 82030 Torrepalazzo I.p. BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-campolattaro
- **sito:** http://www.hotelvittoriabenevento.com/
- **Google Maps:** https://maps.google.com/?cid=9181022779308457069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-campolattaro.it.html

### 25. L'Affresco di Mobilia Massimo
- **id:** `0394b5ca-0758-439d-8fdc-5bceeb8e9eee`
- **source:** onboarding
- **slug:** `l-affresco-di-mobilia-massimo-campolattaro`
- **città:** Campolattaro
- **indirizzo:** Via Bebiana, 6, 82020 Campolattaro BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-affresco-di-mobilia-massimo-campolattaro
- **sito:** http://www.laffresco.it/
- **Google Maps:** https://maps.google.com/?cid=18251552011572381486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-affresco-di-mobilia-massimo-campolattaro.it.html

### 26. La Cartolina del Sannio
- **id:** `3db6934c-a62c-47cb-b46c-eaa68a9bce06`
- **source:** onboarding
- **slug:** `la-cartolina-del-sannio-campolattaro`
- **città:** Campolattaro
- **indirizzo:** 82020 Campolattaro BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cartolina-del-sannio-campolattaro
- **sito:** http://lacartolinadelsannio.com/
- **Google Maps:** https://maps.google.com/?cid=6530920608472149422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cartolina-del-sannio-campolattaro.it.html

### 27. La Magnolia sul Lago
- **id:** `1a8d6395-8c02-4f68-8448-6eda56291baa`
- **source:** onboarding
- **slug:** `la-magnolia-sul-lago-campolattaro`
- **città:** Campolattaro
- **indirizzo:** Contrada, Via Toppi, 2, 82020 Campolattaro BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-magnolia-sul-lago-campolattaro
- **sito:** https://staylio.eu/la-magnolia-sul-lago-campolattaro
- **Google Maps:** https://maps.google.com/?cid=9125455243842776698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-magnolia-sul-lago-campolattaro.it.html

### 28. La Torre Medievale
- **id:** `af408fd7-357e-4d38-af8e-9ecff5e7362e`
- **source:** onboarding
- **slug:** `la-torre-medievale-campolattaro`
- **città:** Campolattaro
- **indirizzo:** Via Palazzo, 9, 82020 Campolattaro BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-medievale-campolattaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15750943018702060167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-medievale-campolattaro.it.html

### 29. Anthea Guest House
- **id:** `22193516-0f0e-4b3f-bb47-b84ddbde9202`
- **source:** onboarding
- **slug:** `anthea-guest-house-campoli-appennino`
- **città:** Campoli Appennino
- **indirizzo:** SP96, 389, 03030 Campoli Appennino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anthea-guest-house-campoli-appennino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14025166595765329018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anthea-guest-house-campoli-appennino.it.html

### 30. Bed and Bears
- **id:** `a9520a32-8288-4ad3-be31-5d3634eb8bac`
- **source:** onboarding
- **slug:** `bed-and-bears-campoli-appennino`
- **città:** Campoli Appennino
- **indirizzo:** Via Borgo Loreto, 262, 03030 Campoli Appennino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-bears-campoli-appennino
- **sito:** https://amandastraveltips.com/bed-amp-bears-casa-fiordaliso-italy
- **Google Maps:** https://maps.google.com/?cid=7898296654216148929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-bears-campoli-appennino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
