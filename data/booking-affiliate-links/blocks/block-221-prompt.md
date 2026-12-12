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

## Batch 221 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Diffuso Borgo Santa Caterina "Vintage"
- **id:** `38db23be-1180-4346-a230-4a75233ded28`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-santa-caterina-vintage-bronte`
- **città:** Bronte
- **indirizzo:** Via Archimede, 37, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-santa-caterina-vintage-bronte
- **sito:** https://www.alcantaratravel.it/
- **Google Maps:** https://maps.google.com/?cid=4229674891056288598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-santa-caterina-vintage-bronte.it.html

### 2. B&B BluViRo
- **id:** `24c7ff38-dece-4bbe-a5e6-1892e0cdced2`
- **source:** onboarding
- **slug:** `b-b-bluviro-bronte`
- **città:** Bronte
- **indirizzo:** Via Ustica, 10, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bluviro-bronte
- **sito:** https://www.booking.com/Share-95br4Fs
- **Google Maps:** https://maps.google.com/?cid=11901178292648483778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bluviro-bronte.it.html

### 3. B&B Cortile Aurora
- **id:** `8125d525-418c-4152-9c21-9531df1de375`
- **source:** onboarding
- **slug:** `b-b-cortile-aurora-bronte`
- **città:** Bronte
- **indirizzo:** Via Sacerdote Vincenzo Schilirò, 36, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cortile-aurora-bronte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12042989697698782860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cortile-aurora-bronte.it.html

### 4. B&B Good Morning Etna
- **id:** `ae5c3d09-d3cd-47e4-8949-9f01e8739019`
- **source:** onboarding
- **slug:** `b-b-good-morning-etna-bronte`
- **città:** Bronte
- **indirizzo:** Via Giudice Falcone, 29, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-good-morning-etna-bronte
- **sito:** http://good-morning-etna.com.es/
- **Google Maps:** https://maps.google.com/?cid=16127182297045792451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-good-morning-etna-bronte.it.html

### 5. B&B Planet Rooms
- **id:** `81e7d484-0d2f-4e18-9eb4-18b4b70d534f`
- **source:** onboarding
- **slug:** `b-b-planet-rooms-bronte`
- **città:** Bronte
- **indirizzo:** Via Roma, 30, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-planet-rooms-bronte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4393268332904800029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-planet-rooms-bronte.it.html

### 6. Fronte Etna
- **id:** `d9ce878f-0564-4bd2-84d6-a741f40ac6db`
- **source:** onboarding
- **slug:** `fronte-etna-bronte`
- **città:** Bronte
- **indirizzo:** Contrada Borgonovo, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fronte-etna-bronte
- **sito:** https://fronteetna.it/
- **Google Maps:** https://maps.google.com/?cid=10371234433215196629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fronte-etna-bronte.it.html

### 7. I Cugi House
- **id:** `b4d17567-adeb-4d59-8545-762a55dbf937`
- **source:** onboarding
- **slug:** `i-cugi-house-bronte`
- **città:** Bronte
- **indirizzo:** Via Messina, 207, 95034 Bronte CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-cugi-house-bronte
- **sito:** http://www.icugi.it/
- **Google Maps:** https://maps.google.com/?cid=7875845610817624913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-cugi-house-bronte.it.html

### 8. RELAIS VILLA MIRAGLIA
- **id:** `4c1f7f63-4090-4e80-ad20-a5bf1454ebab`
- **source:** onboarding
- **slug:** `relais-villa-miraglia-bronte`
- **città:** Bronte
- **indirizzo:** SS289, 22, 98033 Cesarò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-miraglia-bronte
- **sito:** https://www.relaisvillamiraglia.it/
- **Google Maps:** https://maps.google.com/?cid=449897749596055877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-miraglia-bronte.it.html

### 9. Albergo Locanda Al Drago
- **id:** `12f571f7-8205-40eb-b4f2-b9130ae5e71f`
- **source:** onboarding
- **slug:** `albergo-locanda-al-drago-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via Chiesa Vecchia, 15, 39051 Bronzolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-locanda-al-drago-bronzolo-branzoll
- **sito:** https://www.albergolocandaaldrago.it/
- **Google Maps:** https://maps.google.com/?cid=14470755556455522303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-locanda-al-drago-bronzolo-branzoll.it.html

### 10. Albergo Tenuta Stroblhof
- **id:** `6770915e-73f3-4772-b8ea-42015f15ed04`
- **source:** onboarding
- **slug:** `albergo-tenuta-stroblhof-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Pigenoerweg, 25, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tenuta-stroblhof-bronzolo-branzoll
- **sito:** http://www.stroblhof.it/
- **Google Maps:** https://maps.google.com/?cid=97359286663299373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tenuta-stroblhof-bronzolo-branzoll.it.html

### 11. Albergo Zur Pfleg
- **id:** `4ef3bd1a-72df-4f97-8891-952b4e9af4a0`
- **source:** onboarding
- **slug:** `albergo-zur-pfleg-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via Pietralba, 94, 39055 Laives BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-zur-pfleg-bronzolo-branzoll
- **sito:** http://www.pfleg.it/
- **Google Maps:** https://maps.google.com/?cid=10875138050726246110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-zur-pfleg-bronzolo-branzoll.it.html

### 12. Das Panorama - Dependance
- **id:** `34309f5b-3665-4835-8da5-dabdc0bae49a`
- **source:** onboarding
- **slug:** `das-panorama-dependance-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via Prey, 11, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/das-panorama-dependance-bronzolo-branzoll
- **sito:** http://www.designhotel-panorama.com/
- **Google Maps:** https://maps.google.com/?cid=5919198973268705039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/das-panorama-dependance-bronzolo-branzoll.it.html

### 13. Garni Sparer
- **id:** `7598699b-4be9-4262-99f0-5c1cb850c34d`
- **source:** onboarding
- **slug:** `garni-sparer-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Campi al Lago, 2, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-sparer-bronzolo-branzoll
- **sito:** http://www.garni-sparer.it/
- **Google Maps:** https://maps.google.com/?cid=5368866860021388062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-sparer-bronzolo-branzoll.it.html

### 14. Gasthof Klughammer
- **id:** `a0bfc25c-6a72-47a9-bfbc-6201c896e31b`
- **source:** onboarding
- **slug:** `gasthof-klughammer-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Localita' Klughammer, 5, Campi al Lago, 5, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-klughammer-bronzolo-branzoll
- **sito:** http://www.pensionklughammer.com/
- **Google Maps:** https://maps.google.com/?cid=12604489970039070094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-klughammer-bronzolo-branzoll.it.html

### 15. Gasthof Rechtebner, Seit/Leifers bei Bozen
- **id:** `9b2db66e-4718-4e6a-94d0-43340343324e`
- **source:** onboarding
- **slug:** `gasthof-rechtebner-seit-leifers-bei-bozen-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via La Costa, 21, 39055 Laives BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-rechtebner-seit-leifers-bei-bozen-bronzolo-branzoll
- **sito:** http://www.rechtebner.it/
- **Google Maps:** https://maps.google.com/?cid=6531365062407977671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-rechtebner-seit-leifers-bei-bozen-bronzolo-branzoll.it.html

### 16. Hotel Hasslhof
- **id:** `a3bacb8f-a38d-4f74-b721-5e1b3236e1fd`
- **source:** onboarding
- **slug:** `hotel-hasslhof-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Sankt Josef am See, 62, 39052 Kaltern am See BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hasslhof-bronzolo-branzoll
- **sito:** https://www.hasslhof.com/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness_hasslhof
- **Google Maps:** https://maps.google.com/?cid=16549955882853648560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hasslhof-bronzolo-branzoll.it.html

### 17. Hotel Ideal Park
- **id:** `e1c56e26-13ac-4a58-84b1-e434127a0ba0`
- **source:** onboarding
- **slug:** `hotel-ideal-park-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via John Fitzgerald Kennedy, 233, 39055 Laives BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ideal-park-bronzolo-branzoll
- **sito:** http://www.hotelidealpark.it/
- **Google Maps:** https://maps.google.com/?cid=12683683986839793115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ideal-park-bronzolo-branzoll.it.html

### 18. Hotel Plattenhof
- **id:** `798d51b3-40ee-4d33-adf5-1a494fe6ace1`
- **source:** onboarding
- **slug:** `hotel-plattenhof-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Frazione Sella, 33, 39040 Termeno sulla Strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plattenhof-bronzolo-branzoll
- **sito:** https://www.plattenhof.it/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness&utm_term=hotel
- **Google Maps:** https://maps.google.com/?cid=1551275526404144728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plattenhof-bronzolo-branzoll.it.html

### 19. Hotel Stampfer
- **id:** `cead571b-8193-46e5-a6ce-b013e8e28880`
- **source:** onboarding
- **slug:** `hotel-stampfer-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via Stazione, 19, 39051 Bronzolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stampfer-bronzolo-branzoll
- **sito:** http://www.hotel-stampfer.com/?lang=it
- **Google Maps:** https://maps.google.com/?cid=10867370699146681749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stampfer-bronzolo-branzoll.it.html

### 20. Hotel Steiner
- **id:** `4812d8c6-41dd-4a89-a73c-666fdba3c42b`
- **source:** onboarding
- **slug:** `hotel-steiner-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via John Fitzgerald Kennedy, 32, 39055 Laives BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-steiner-bronzolo-branzoll
- **sito:** https://www.hotelsteiner.com/
- **Google Maps:** https://maps.google.com/?cid=3085037131377857748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-steiner-bronzolo-branzoll.it.html

### 21. Pension Leuchtenburg
- **id:** `c656d66e-fe2d-4008-99f1-528fc5a83b14`
- **source:** onboarding
- **slug:** `pension-leuchtenburg-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Campi al Lago, 14, 39051 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-leuchtenburg-bronzolo-branzoll
- **sito:** http://www.leuchtenburg.it/
- **Google Maps:** https://maps.google.com/?cid=11143968200356027386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-leuchtenburg-bronzolo-branzoll.it.html

### 22. Rösslhof
- **id:** `1d289d5a-5f98-41b2-8935-91c8ac67726a`
- **source:** onboarding
- **slug:** `rosslhof-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** S. Giuseppe al Lago, 34B, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosslhof-bronzolo-branzoll
- **sito:** http://www.roesslhof.info/
- **Google Maps:** https://maps.google.com/?cid=4584034519496626183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosslhof-bronzolo-branzoll.it.html

### 23. Seehotel Sparer
- **id:** `fd728e2e-366c-4a06-9764-5c77619ea4e6`
- **source:** onboarding
- **slug:** `seehotel-sparer-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** Via Monticolo, 53, 39057 San Michele BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seehotel-sparer-bronzolo-branzoll
- **sito:** https://www.seehotel-sparer.it/
- **Google Maps:** https://maps.google.com/?cid=16382670890757855962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seehotel-sparer-bronzolo-branzoll.it.html

### 24. Seerose
- **id:** `a460d04f-3986-412b-9d0e-9d8717ef18d3`
- **source:** onboarding
- **slug:** `seerose-bronzolo-branzoll`
- **città:** Bronzolo/Branzoll
- **indirizzo:** S. Giuseppe al Lago, 6, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seerose-bronzolo-branzoll
- **sito:** http://www.seerose.it/
- **Google Maps:** https://maps.google.com/?cid=1425516493043906981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seerose-bronzolo-branzoll.it.html

### 25. 1 Hotel Brooklyn Bridge
- **id:** `911a1235-fc68-4811-bf57-7c13580931f3`
- **source:** onboarding
- **slug:** `1-hotel-brooklyn-bridge-brooklyn`
- **città:** Brooklyn
- **indirizzo:** 60 Furman St, Brooklyn, NY 11201
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1-hotel-brooklyn-bridge-brooklyn
- **sito:** https://www.1hotels.com/brooklyn-bridge?utm_source=google-gbp&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=6190191400297006360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1-hotel-brooklyn-bridge-brooklyn.it.html

### 26. The William Vale
- **id:** `757551e3-42c2-4320-84d4-1fcbac67c1d3`
- **source:** onboarding
- **slug:** `the-william-vale-brooklyn`
- **città:** Brooklyn
- **indirizzo:** 111 N 12th St, Brooklyn, NY 11249
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-william-vale-brooklyn
- **sito:** https://www.thewilliamvale.com/?utm_source=google&utm_medium=organic&utm_campaign=googlelisting&utm_id=gmb
- **Google Maps:** https://maps.google.com/?cid=14604696961160142349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-william-vale-brooklyn.it.html

### 27. Wythe Hotel
- **id:** `640c44a3-eaec-4cd2-b59c-07f073b824de`
- **source:** onboarding
- **slug:** `wythe-hotel-brooklyn`
- **città:** Brooklyn
- **indirizzo:** 80 Wythe Ave, Brooklyn, NY 11249
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wythe-hotel-brooklyn
- **sito:** http://www.wythehotel.com/
- **Google Maps:** https://maps.google.com/?cid=14779914412874926782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wythe-hotel-brooklyn.it.html

### 28. Il Sogno di Remì
- **id:** `9ce0b7f9-ccfb-4e01-a482-719ee612cb64`
- **source:** onboarding
- **slug:** `il-sogno-di-remi-brossasco`
- **città:** Brossasco
- **indirizzo:** Borgata Bruna, 12020 Brossasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sogno-di-remi-brossasco
- **sito:** http://www.ilsognodiremi.com/
- **Google Maps:** https://maps.google.com/?cid=889237162713155505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sogno-di-remi-brossasco.it.html

### 29. Affittacamere La stella delle Alpi
- **id:** `62b78020-f3bf-4f09-aaa2-36f1043cd27e`
- **source:** onboarding
- **slug:** `affittacamere-la-stella-delle-alpi-brosso`
- **città:** Brosso
- **indirizzo:** Vicolo Bertarione, 4, 10089 Vico Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-stella-delle-alpi-brosso
- **sito:** http://www.lastelladellealpi.it/
- **Google Maps:** https://maps.google.com/?cid=13287299732905071696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-stella-delle-alpi-brosso.it.html

### 30. B&B ranch Alba Montanaria, dormire beb Valchiusella, Maneggio cavalli
- **id:** `172f3789-ef4f-4ba2-8f19-63439b5149d9`
- **source:** onboarding
- **slug:** `b-b-ranch-alba-montanaria-dormire-beb-valchiusel-brosso`
- **città:** Brosso
- **indirizzo:** Strada statale s/n - regione, montanaria, 10089 Brosso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ranch-alba-montanaria-dormire-beb-valchiusel-brosso
- **sito:** http://www.bbranchmontanaria.it/
- **Google Maps:** https://maps.google.com/?cid=9175847073796388246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ranch-alba-montanaria-dormire-beb-valchiusel-brosso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
