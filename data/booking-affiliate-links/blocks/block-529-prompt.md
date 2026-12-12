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

## Batch 529 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast La Casa Antica Pont-Saint-Martin (AO)
- **id:** `4e88b01e-a696-45c3-a19b-4ed743c1ba8c`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-antica-pont-saint-martin-a-carema`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Sant'Erasmo, 22, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-antica-pont-saint-martin-a-carema
- **sito:** http://www.lacasaantica.com/
- **Google Maps:** https://maps.google.com/?cid=3074658420494955370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-antica-pont-saint-martin-a-carema.it.html

### 2. d'ARTEmisia Chambre d'hôtes
- **id:** `9e7443cf-f44a-4367-b512-4b5904ee5be1`
- **source:** onboarding
- **slug:** `d-artemisia-chambre-d-hotes-carema`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Nazionale, 63, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/d-artemisia-chambre-d-hotes-carema
- **sito:** https://www.dartemisia.it/
- **Google Maps:** https://maps.google.com/?cid=8546790860986877708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/d-artemisia-chambre-d-hotes-carema.it.html

### 3. Hotel Carla
- **id:** `5b759cb6-5edb-47be-91a1-a02b79c001fd`
- **source:** onboarding
- **slug:** `hotel-carla-carema`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Nazionale, 106, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carla-carema
- **sito:** http://www.albergocarla.it/
- **Google Maps:** https://maps.google.com/?cid=14367924865659299582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carla-carema.it.html

### 4. Hotel Crabun
- **id:** `635d28ab-816d-414a-b6d4-3f39c62dc32f`
- **source:** onboarding
- **slug:** `hotel-crabun-pont-saint-martin`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Nazionale per Donnas, 3, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-crabun-pont-saint-martin
- **sito:** http://www.crabunhotel.it/
- **Google Maps:** https://maps.google.com/?cid=4526393812728783533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-crabun-pont-saint-martin.it.html

### 5. San Martin Holidays Home
- **id:** `925f6f13-f929-4790-a986-b2d1a10cc15b`
- **source:** onboarding
- **slug:** `san-martin-holidays-home-carema`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Sarus, 1/A, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-martin-holidays-home-carema
- **sito:** https://www.sanmartinvda.com/
- **Google Maps:** https://maps.google.com/?cid=2878571012124269557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-martin-holidays-home-carema.it.html

### 6. Agriturismo Le Moulin Des Aravis
- **id:** `a6e52aa5-5b7f-4ee1-af2c-226c2fe8a998`
- **source:** onboarding
- **slug:** `agriturismo-le-moulin-des-aravis-pontboset`
- **città:** Pontboset
- **indirizzo:** Località Savin, 55, 11020 Pontboset AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-moulin-des-aravis-pontboset
- **sito:** https://www.lemoulindesaravis.it/
- **Google Maps:** https://maps.google.com/?cid=6660537486295770606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-moulin-des-aravis-pontboset.it.html

### 7. Li Tzatagni
- **id:** `06438eb6-5f3d-49d5-97e3-4cef6d979a6f`
- **source:** onboarding
- **slug:** `li-tzatagni-pontboset`
- **città:** Pontboset
- **indirizzo:** Frazione Chateigne, 11020 Pontboset AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/li-tzatagni-pontboset
- **sito:** https://www.litzatagni.it/
- **Google Maps:** https://maps.google.com/?cid=4433197537447200716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/li-tzatagni-pontboset.it.html

### 8. Riverside rooms
- **id:** `aac0276f-402b-4c0f-aaf3-7e5684dd47cb`
- **source:** onboarding
- **slug:** `riverside-rooms-pontboset`
- **città:** Pontboset
- **indirizzo:** località Trambesere, 11020 Pontboset AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riverside-rooms-pontboset
- **sito:** http://www.riversiderooms.it/
- **Google Maps:** https://maps.google.com/?cid=6434252956070225505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riverside-rooms-pontboset.it.html

### 9. B&B Casa Lina
- **id:** `e66527b3-0d57-4bc1-a6f1-0180c7f80388`
- **source:** onboarding
- **slug:** `b-b-casa-lina-barbarano-mossano`
- **città:** Ponte
- **indirizzo:** Via Cagliara, 8c, 36048 Ponte di Barbarano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-lina-barbarano-mossano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10120162003864280511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-lina-barbarano-mossano.it.html

### 10. Bed and Breakfast Adriano
- **id:** `f4170edd-ce93-4836-aa06-9e15a5bef9a6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-adriano-ponte`
- **città:** Ponte
- **indirizzo:** Via G.U Domenico Ocone, 68, 82030 Ponte BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-adriano-ponte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2205478768072988704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-adriano-ponte.it.html

### 11. Le Padovanelle
- **id:** `21a0311f-7481-4833-bdc9-fa94d3ecc350`
- **source:** onboarding
- **slug:** `le-padovanelle-cadoneghe`
- **città:** Ponte
- **indirizzo:** Via dell'Ippodromo, 4, 35100 Ponte di Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-padovanelle-cadoneghe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18125338544208588461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-padovanelle-cadoneghe.it.html

### 12. Adda Hotel
- **id:** `2389e308-2396-4f32-b236-cae9b854601b`
- **source:** onboarding
- **slug:** `adda-hotel-abbadia-cerreto`
- **città:** Ponte Adda
- **indirizzo:** Strada Provinciale ex SS 415 Paullese, Km 18, 26016 Ponte Adda (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adda-hotel-abbadia-cerreto
- **sito:** https://www.addahotel.it/
- **Google Maps:** https://maps.google.com/?cid=931624753090439056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adda-hotel-abbadia-cerreto.it.html

### 13. B&B Bell'Ulivo
- **id:** `6b8def2a-ce3e-4d40-98f7-cb251a17abe7`
- **source:** onboarding
- **slug:** `b-b-bell-ulivo-ponte-lambro`
- **città:** Ponte Lambro
- **indirizzo:** Via Dalmazia, 25, 22037 Ponte Lambro CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bell-ulivo-ponte-lambro
- **sito:** http://www.bandbbellulivo.com/
- **Google Maps:** https://maps.google.com/?cid=8959130810331654422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bell-ulivo-ponte-lambro.it.html

### 14. Hotel Capri
- **id:** `0230aa8b-f228-4012-8587-94ecd7aeb01e`
- **source:** onboarding
- **slug:** `hotel-capri-ponte-nelle-alpi`
- **città:** Ponte nelle Alpi
- **indirizzo:** Rione Santa Caterina, 51, 32014 Ponte nelle Alpi BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capri-ponte-nelle-alpi
- **sito:** https://sites.google.com/view/hotel-capri/
- **Google Maps:** https://maps.google.com/?cid=18181603091311622085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capri-ponte-nelle-alpi.it.html

### 15. Hotel da Benito
- **id:** `4e09d08d-fda2-495b-adfb-07a9c9fcdcd2`
- **source:** onboarding
- **slug:** `hotel-da-benito-ponte-nelle-alpi`
- **città:** Ponte nelle Alpi
- **indirizzo:** Frazione Pian di Vedoia, 7, 32014 Ponte nelle Alpi BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-benito-ponte-nelle-alpi
- **sito:** http://www.hoteldabenito.it/
- **Google Maps:** https://maps.google.com/?cid=10900602426570516093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-benito-ponte-nelle-alpi.it.html

### 16. Oltrella Country House
- **id:** `63249319-59b0-4f83-921b-39b87135d826`
- **source:** onboarding
- **slug:** `oltrella-country-house-ponte-nizza`
- **città:** Ponte Nizza
- **indirizzo:** Via Vignola, 17, 27050 Ponte Nizza PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oltrella-country-house-ponte-nizza
- **sito:** https://oltrella.it/
- **Google Maps:** https://maps.google.com/?cid=8472910562119667925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oltrella-country-house-ponte-nizza.it.html

### 17. B&B Puravita
- **id:** `e2b71061-7726-4af2-ad32-9a03d1079bcd`
- **source:** onboarding
- **slug:** `b-b-puravita-ponte-san-pietro`
- **città:** Ponte San Pietro
- **indirizzo:** Via S. Francesco D'Assisi, 21, 24036 Ponte San Pietro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-puravita-ponte-san-pietro
- **sito:** http://www.bedandbreakfastpuravita.it/
- **Google Maps:** https://maps.google.com/?cid=9266603073860716465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-puravita-ponte-san-pietro.it.html

### 18. Hotel Borgo Brianteo
- **id:** `07e7c99f-0fd8-4f0a-86bf-d506942ca956`
- **source:** onboarding
- **slug:** `hotel-borgo-brianteo-ponte-san-pietro`
- **città:** Ponte San Pietro
- **indirizzo:** Via A. Diaz, 25/A, 24036 Ponte San Pietro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-brianteo-ponte-san-pietro
- **sito:** http://www.hotelborgobrianteo.it/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=489615573832915590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-brianteo-ponte-san-pietro.it.html

### 19. VILLA FENIX Ponte San Pietro
- **id:** `5ca25028-7fcf-4952-9476-fb733e7370cf`
- **source:** onboarding
- **slug:** `villa-fenix-ponte-san-pietro-ponte-san-pietro`
- **città:** Ponte San Pietro
- **indirizzo:** Via XXIV Maggio, 17, 24036 Ponte San Pietro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fenix-ponte-san-pietro-ponte-san-pietro
- **sito:** http://www.villafenix.it/
- **Google Maps:** https://maps.google.com/?cid=10160112209665626687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fenix-ponte-san-pietro-ponte-san-pietro.it.html

### 20. Blu Hotel
- **id:** `78fd7bd9-2e56-4acf-adb5-641c55422801`
- **source:** onboarding
- **slug:** `blu-hotel-pontecagnano-faiano`
- **città:** Pontecagnano Faiano
- **indirizzo:** Via Lago Trasimeno, 30, 84098 Pontecagnano Faiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-hotel-pontecagnano-faiano
- **sito:** https://www.lecostehotel.it/it
- **Google Maps:** https://maps.google.com/?cid=14318342903668971742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-hotel-pontecagnano-faiano.it.html

### 21. Toc Toc Bed & Breakfast Pontecagnano
- **id:** `51385fa2-ea83-4953-a0c6-8e4f17f7e305`
- **source:** onboarding
- **slug:** `toc-toc-bed-breakfast-pontecagnano-pontecagnano-faiano`
- **città:** Pontecagnano Faiano
- **indirizzo:** Corso Umberto I, 113, 84098 Pontecagnano Faiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/toc-toc-bed-breakfast-pontecagnano-pontecagnano-faiano
- **sito:** https://www.bebtoctoc.it/
- **Google Maps:** https://maps.google.com/?cid=14940011386376475444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/toc-toc-bed-breakfast-pontecagnano-pontecagnano-faiano.it.html

### 22. Villa Ulivi B&B
- **id:** `8f701e37-4b34-43f7-b5c8-f4f0ea65e49f`
- **source:** onboarding
- **slug:** `villa-ulivi-b-b-pontecagnano-faiano`
- **città:** Pontecagnano Faiano
- **indirizzo:** Via Ferdinando Magellano, 147, 84098 Pontecagnano Faiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ulivi-b-b-pontecagnano-faiano
- **sito:** https://recommendedbymartin.com/villa-ulivi-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=15811855847831297963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ulivi-b-b-pontecagnano-faiano.it.html

### 23. La Bordeghina
- **id:** `b0c809b1-9218-4456-bf3d-3013239f5d9e`
- **source:** onboarding
- **slug:** `la-bordeghina-pontecchio-polesine`
- **città:** Pontecchio Polesine
- **indirizzo:** Via Guglielmo Marconi, 1477, 45030 Pontecchio Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bordeghina-pontecchio-polesine
- **sito:** https://www.bordeghina.it/
- **Google Maps:** https://maps.google.com/?cid=16719816705423807040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bordeghina-pontecchio-polesine.it.html

### 24. Hotel Chalet Seggiovia
- **id:** `7e04f0da-3a5c-4695-9dd8-53420500fc2a`
- **source:** onboarding
- **slug:** `hotel-chalet-seggiovia-pontechianale`
- **città:** Pontechianale
- **indirizzo:** Frazione Maddalena, 70, 12020 Pontechianale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-seggiovia-pontechianale
- **sito:** http://www.chaletseggiovia.com/
- **Google Maps:** https://maps.google.com/?cid=13929293689075562733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-seggiovia-pontechianale.it.html

### 25. Affittacamere Hotel Il Piccolo Rooms
- **id:** `9460b73d-e610-490d-bed3-295e34a39d30`
- **source:** onboarding
- **slug:** `affittacamere-hotel-il-piccolo-rooms-pontedera`
- **città:** Pontedera
- **indirizzo:** Viale Rinaldo Piaggio, 58, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-hotel-il-piccolo-rooms-pontedera
- **sito:** http://www.ilpiccolorooms.it/
- **Google Maps:** https://maps.google.com/?cid=13207870487978159268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-hotel-il-piccolo-rooms-pontedera.it.html

### 26. Agriturismo Podere Travalda
- **id:** `bd2eaf4c-3223-4076-b385-fef0d540a51d`
- **source:** onboarding
- **slug:** `agriturismo-podere-travalda-pontedera`
- **città:** Pontedera
- **indirizzo:** Via di Travalda, 10, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-travalda-pontedera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13026686240256513163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-travalda-pontedera.it.html

### 27. B&B Il Viale
- **id:** `a01c02c6-31e2-4a29-9222-7db2f0699e78`
- **source:** onboarding
- **slug:** `b-b-il-viale-pontedera`
- **città:** Pontedera
- **indirizzo:** Viale IV Novembre, 10/12, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-viale-pontedera
- **sito:** http://ilviale-bb.it/
- **Google Maps:** https://maps.google.com/?cid=14896065838055388155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-viale-pontedera.it.html

### 28. B&B Pontedera
- **id:** `2003492c-8a7e-4139-965e-340767e21691`
- **source:** onboarding
- **slug:** `b-b-pontedera-pontedera`
- **città:** Pontedera
- **indirizzo:** Via Roma, 222, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pontedera-pontedera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7023532374301447369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pontedera-pontedera.it.html

### 29. Camere & Monolocali - Domus Affittacamere Pontedera
- **id:** `4edb3b02-29d4-4c19-9d49-9cf749d0b310`
- **source:** onboarding
- **slug:** `camere-monolocali-domus-affittacamere-pontedera-pontedera`
- **città:** Pontedera
- **indirizzo:** Via Enrico de Nicola, 56, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-monolocali-domus-affittacamere-pontedera-pontedera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5976782602754066688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-monolocali-domus-affittacamere-pontedera-pontedera.it.html

### 30. Hotel Armonia
- **id:** `92521963-cef1-4002-96ae-6d9e91d7676a`
- **source:** onboarding
- **slug:** `hotel-armonia-pontedera`
- **città:** Pontedera
- **indirizzo:** Piazza Caduti Divisione Acqui Cefalonia Corfù, 11, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-armonia-pontedera
- **sito:** http://www.hotelarmonia.it/
- **Google Maps:** https://maps.google.com/?cid=6918795489963708779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-armonia-pontedera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
