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

## Batch 101 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Chiostro
- **id:** `2af8f86b-fe5f-4b1f-a16d-0df394bc877f`
- **source:** onboarding
- **slug:** `b-b-il-chiostro-assisi`
- **città:** Assisi
- **indirizzo:** Via Borgo Aretino, 1, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-chiostro-assisi
- **sito:** http://www.ilchiostroassisi.it/
- **Google Maps:** https://maps.google.com/?cid=15493150885573686653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-chiostro-assisi.it.html

### 2. B&B Lavanda e Rosmarino
- **id:** `72a1e553-ac36-447b-b53b-69838c6bd5a7`
- **source:** onboarding
- **slug:** `b-b-lavanda-e-rosmarino-assisi`
- **città:** Assisi
- **indirizzo:** Via di Mezzo, 8, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lavanda-e-rosmarino-assisi
- **sito:** https://www.lavandaerosmarinobb.it/
- **Google Maps:** https://maps.google.com/?cid=10719362986361701552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lavanda-e-rosmarino-assisi.it.html

### 3. B&B New Day
- **id:** `d3a0d40d-e7cf-4cfb-9bbd-e9e81411fd57`
- **source:** onboarding
- **slug:** `b-b-new-day-assisi`
- **città:** Assisi
- **indirizzo:** Via S. Francesco, 18, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-new-day-assisi
- **sito:** http://www.bandbnewdayassisi.it/
- **Google Maps:** https://maps.google.com/?cid=6928667746666723115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-new-day-assisi.it.html

### 4. B&B Raffiori
- **id:** `1c1c7bdf-6eb1-436c-9414-733b61000e6c`
- **source:** onboarding
- **slug:** `b-b-raffiori-assisi`
- **città:** Assisi
- **indirizzo:** Via Protomartiri Francescani, 84, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-raffiori-assisi
- **sito:** http://www.raffiori.com/
- **Google Maps:** https://maps.google.com/?cid=9266080537196886790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-raffiori-assisi.it.html

### 5. B&B Residenza La Corte Assisi
- **id:** `3d591381-5504-48ab-9c87-8c9b733e6f3b`
- **source:** onboarding
- **slug:** `b-b-residenza-la-corte-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via del Pozzo della Mensa, 27, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-la-corte-assisi-assisi
- **sito:** http://www.residenzalacorteassisi.it/
- **Google Maps:** https://maps.google.com/?cid=13139433270621860679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-la-corte-assisi-assisi.it.html

### 6. Bed and Breakfast - La Via Francigena - Assisi
- **id:** `276c3f54-7b1e-4d1f-a9f9-66f38b9c15c5`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-via-francigena-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via Romana, 82, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-via-francigena-assisi-assisi
- **sito:** http://www.laviafrancigena-assisi.it/
- **Google Maps:** https://maps.google.com/?cid=13050479709695426009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-via-francigena-assisi-assisi.it.html

### 7. Camere I Monelli
- **id:** `be8f6ef4-9dfd-4c40-b4c5-c482454b2f32`
- **source:** onboarding
- **slug:** `camere-i-monelli-assisi`
- **città:** Assisi
- **indirizzo:** Via Campiglione, 23, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-i-monelli-assisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17064255239227127604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-i-monelli-assisi.it.html

### 8. Camere la Basilica
- **id:** `3d9a7fb7-08ed-49ce-9f09-0e61fcce88f8`
- **source:** onboarding
- **slug:** `camere-la-basilica-assisi`
- **città:** Assisi
- **indirizzo:** Viale Patrono d'Italia, 17, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-la-basilica-assisi
- **sito:** http://www.camerelabasilica.it/
- **Google Maps:** https://maps.google.com/?cid=11806316730637487292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-la-basilica-assisi.it.html

### 9. Domus Mariae B&B Assisi
- **id:** `16d2b80c-39b7-48c7-9f5d-aca710fa168e`
- **source:** onboarding
- **slug:** `domus-mariae-b-b-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Viale Giovanni XXIII, 29, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-mariae-b-b-assisi-assisi
- **sito:** https://www.bebdomusmariaeassisi.it/
- **Google Maps:** https://maps.google.com/?cid=16042538070315750581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-mariae-b-b-assisi-assisi.it.html

### 10. Glamping Cashmere Hause
- **id:** `5fb15378-cdc4-4b78-857c-a9f27dc8bb6a`
- **source:** onboarding
- **slug:** `glamping-cashmere-hause-assisi`
- **città:** Assisi
- **indirizzo:** Via del Butinaro, 8, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glamping-cashmere-hause-assisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11911246665425235147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glamping-cashmere-hause-assisi.it.html

### 11. Green Village Assisi - Hotel & Camping e Area di Sosta
- **id:** `236e96a5-4fc7-4a20-a320-fb84fbdc7ea5`
- **source:** onboarding
- **slug:** `green-village-assisi-hotel-camping-e-area-di-sos-assisi`
- **città:** Assisi
- **indirizzo:** Via Campiglione, 110, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-village-assisi-hotel-camping-e-area-di-sos-assisi
- **sito:** https://greenvillage-camping-hotel-assisi.com/
- **Google Maps:** https://maps.google.com/?cid=13116554595219936160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-village-assisi-hotel-camping-e-area-di-sos-assisi.it.html

### 12. Hotel Campiglione
- **id:** `bc2ef752-c2ce-4993-be19-cceac164904f`
- **source:** onboarding
- **slug:** `hotel-campiglione-assisi`
- **città:** Assisi
- **indirizzo:** Via Campiglione, 11/2, 06081 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campiglione-assisi
- **sito:** https://hotel-campiglione.it/
- **Google Maps:** https://maps.google.com/?cid=18152066283995093301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campiglione-assisi.it.html

### 13. Hotel Cristallo Assisi
- **id:** `fdafe768-7553-4948-8d95-7322ef5b3068`
- **source:** onboarding
- **slug:** `hotel-cristallo-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via Los Angeles, 195, 06083 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-assisi-assisi
- **sito:** http://www.hotelcristalloassisi.it/
- **Google Maps:** https://maps.google.com/?cid=7586599945620963939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-assisi-assisi.it.html

### 14. Hotel Lieto Soggiorno
- **id:** `222acbe4-fba4-4205-a61b-904256800c8c`
- **source:** onboarding
- **slug:** `hotel-lieto-soggiorno-assisi`
- **città:** Assisi
- **indirizzo:** Via Arnaldo Fortini, 26, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lieto-soggiorno-assisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9228651317219021806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lieto-soggiorno-assisi.it.html

### 15. Hotel Pallotta Assisi
- **id:** `da9f1cf4-9925-407c-81c8-f0a62e1836c6`
- **source:** onboarding
- **slug:** `hotel-pallotta-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via S. Rufino, 6, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pallotta-assisi-assisi
- **sito:** http://www.hotelpallotta.it/
- **Google Maps:** https://maps.google.com/?cid=10086076219410453462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pallotta-assisi-assisi.it.html

### 16. Hotel Porta Nuova
- **id:** `09b7ac78-abb9-4146-8d91-57fd4521ab00`
- **source:** onboarding
- **slug:** `hotel-porta-nuova-assisi`
- **città:** Assisi
- **indirizzo:** Via, Viale Umberto I, 21, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-porta-nuova-assisi
- **sito:** http://www.hotelportanuova.it/
- **Google Maps:** https://maps.google.com/?cid=10852510970628536075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-porta-nuova-assisi.it.html

### 17. Hotel San Rufino
- **id:** `63ac08c0-3a43-41ce-8b28-1edab1a7d756`
- **source:** onboarding
- **slug:** `hotel-san-rufino-assisi`
- **città:** Assisi
- **indirizzo:** Via Porta Perlici, 7, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-rufino-assisi
- **sito:** http://www.hotelsanrufino.it/
- **Google Maps:** https://maps.google.com/?cid=14154748840014298567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-rufino-assisi.it.html

### 18. Hotel Umbra
- **id:** `a34f28e7-f28a-45ae-aec0-142f03d65198`
- **source:** onboarding
- **slug:** `hotel-umbra-assisi`
- **città:** Assisi
- **indirizzo:** Vicolo degli Archi, 6, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-umbra-assisi
- **sito:** https://www.hotelumbra.it/
- **Google Maps:** https://maps.google.com/?cid=2312570263237889949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-umbra-assisi.it.html

### 19. Il Fienile Di Assisi
- **id:** `a75b5603-9a2d-4fe9-95f0-8de67be83981`
- **source:** onboarding
- **slug:** `il-fienile-di-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via della Madonnina, 3., Castelnuovo di Assisi., 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fienile-di-assisi-assisi
- **sito:** http://www.ilfienilediassisi.com/
- **Google Maps:** https://maps.google.com/?cid=12814198662258906609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fienile-di-assisi-assisi.it.html

### 20. Il Giardino dei Ciliegi
- **id:** `84051a0d-c25a-4e1a-8671-6e3a18267453`
- **source:** onboarding
- **slug:** `il-giardino-dei-ciliegi-assisi`
- **città:** Assisi
- **indirizzo:** Via Massera, 6, 06181 Assisi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-ciliegi-assisi
- **sito:** https://ilgiardinodeiciliegi.it/
- **Google Maps:** https://maps.google.com/?cid=13088847239039296701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-ciliegi-assisi.it.html

### 21. Sogni d'Assisi B&B
- **id:** `b13a72e1-ebc8-4d9e-88ad-3d06818811c8`
- **source:** onboarding
- **slug:** `sogni-d-assisi-b-b-assisi`
- **città:** Assisi
- **indirizzo:** Via S. Benedetto, 15, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sogni-d-assisi-b-b-assisi
- **sito:** http://www.sognidassisi.it/
- **Google Maps:** https://maps.google.com/?cid=6488068612825118338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sogni-d-assisi-b-b-assisi.it.html

### 22. Vico Del Poeta
- **id:** `725ae4d3-9112-4707-b802-df11d7197f34`
- **source:** onboarding
- **slug:** `vico-del-poeta-assisi`
- **città:** Assisi
- **indirizzo:** Via Giovanni Jorgensen, 6, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vico-del-poeta-assisi
- **sito:** http://vicodelpoeta.com.es/
- **Google Maps:** https://maps.google.com/?cid=5592931130386510337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vico-del-poeta-assisi.it.html

### 23. Villa Clara Assisi
- **id:** `19532ff9-4a0f-435f-9f65-c0151b9b44ca`
- **source:** onboarding
- **slug:** `villa-clara-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Via Beviglie, 41, 06181 Tordibetto PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-clara-assisi-assisi
- **sito:** https://www.villaclara-assisi.it/it
- **Google Maps:** https://maps.google.com/?cid=12423358570999382212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-clara-assisi-assisi.it.html

### 24. Villa Luce Assisi Rooms & Suites
- **id:** `9d54a4c2-0d09-431b-8ab7-3657ff7b341b`
- **source:** onboarding
- **slug:** `villa-luce-assisi-rooms-suites-assisi`
- **città:** Assisi
- **indirizzo:** Via Giuseppe Leonelli, 4, 06181 Santa Maria degli Angeli PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-luce-assisi-rooms-suites-assisi
- **sito:** https://www.villaluceassisi.it/
- **Google Maps:** https://maps.google.com/?cid=10252537181590563511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-luce-assisi-rooms-suites-assisi.it.html

### 25. Villa Dei Cedri
- **id:** `1117a064-19ca-4d2c-b0b3-24897f362bbc`
- **source:** onboarding
- **slug:** `villa-dei-cedri-asso`
- **città:** Asso
- **indirizzo:** Via Dosso, 25, 22033 Asso CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-cedri-asso
- **sito:** https://airbnb.com/h/villadelcedri
- **Google Maps:** https://maps.google.com/?cid=2446109755194834031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-cedri-asso.it.html

### 26. B&B Is Camminantis
- **id:** `a5cb86d9-30a1-4466-a5a5-af22cfea8401`
- **source:** onboarding
- **slug:** `b-b-is-camminantis-assolo`
- **città:** Assolo
- **indirizzo:** SS128, km 58.400, 09058 Loc. Pira e Laconi ,Su Lau CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-is-camminantis-assolo
- **sito:** http://iscamminantis.blogspot.it/
- **Google Maps:** https://maps.google.com/?cid=11788607607501236089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-is-camminantis-assolo.it.html

### 27. B&B Stazione Dittaino
- **id:** `b541fb47-66c3-4fd9-b612-4a419aecbde6`
- **source:** onboarding
- **slug:** `b-b-stazione-dittaino-assoro`
- **città:** Assoro
- **indirizzo:** Zona industriale Dittaino, 94010 Assoro EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stazione-dittaino-assoro
- **sito:** http://www.bebstazionedittaino.it/
- **Google Maps:** https://maps.google.com/?cid=10929962561348700565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stazione-dittaino-assoro.it.html

### 28. Agriturismo Tenuta Polledro
- **id:** `15ae4f96-a4a9-47b1-9a3a-4d93894d80d0`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-polledro-asti`
- **città:** Asti
- **indirizzo:** Frazione Serravalle, 135, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-polledro-asti
- **sito:** http://www.agriturismotenutapolledro.it/
- **Google Maps:** https://maps.google.com/?cid=14726408638742323092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-polledro-asti.it.html

### 29. B&B Al Canei
- **id:** `1b193b98-dbe3-4764-a165-4fc0ca041562`
- **source:** onboarding
- **slug:** `b-b-al-canei-asti`
- **città:** Asti
- **indirizzo:** Frazione, Str. Variglie, 69, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-canei-asti
- **sito:** https://www.booking.com/hotel/it/al-canei-b-amp-b.it.html?aid=334358
- **Google Maps:** https://maps.google.com/?cid=1088383430495974265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-canei-asti.it.html

### 30. B&B Casa del Ventiniere
- **id:** `b4a5fd95-25c6-478c-9d5d-071b867f8a22`
- **source:** onboarding
- **slug:** `b-b-casa-del-ventiniere-asti`
- **città:** Asti
- **indirizzo:** Str. Variglie, n.81, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-ventiniere-asti
- **sito:** https://www.bbcasadelventiniere.it/
- **Google Maps:** https://maps.google.com/?cid=6864706406955406520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-ventiniere-asti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
