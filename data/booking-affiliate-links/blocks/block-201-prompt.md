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

## Batch 201 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Palace Bormio
- **id:** `8b07138e-1fcd-4b3f-b8ea-f4eac2b7a682`
- **source:** onboarding
- **slug:** `hotel-palace-bormio-bormio`
- **città:** Bormio
- **indirizzo:** Via Milano, 54, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-bormio-bormio
- **sito:** http://www.palacebormio.it/
- **Google Maps:** https://maps.google.com/?cid=17780595704044444205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-bormio-bormio.it.html

### 2. Hotel San Carlo, tra Bormio e Livigno
- **id:** `51deaf1d-0a90-454a-985c-69d3552f04e4`
- **source:** onboarding
- **slug:** `hotel-san-carlo-tra-bormio-e-livigno-bormio`
- **città:** Bormio
- **indirizzo:** Via le ponti, 96, 23038 San Carlo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-carlo-tra-bormio-e-livigno-bormio
- **sito:** https://hotelsancarlobormio.eu/
- **Google Maps:** https://maps.google.com/?cid=14651115160525004258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-carlo-tra-bormio-e-livigno-bormio.it.html

### 3. Hotel Terme Bormio
- **id:** `b96a6f3d-6ae1-46ba-adcd-bd93fc1f0f03`
- **source:** onboarding
- **slug:** `hotel-terme-bormio-bormio`
- **città:** Bormio
- **indirizzo:** Via Ulrico Martinelli, 6, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-bormio-bormio
- **sito:** http://termebormio.it/
- **Google Maps:** https://maps.google.com/?cid=8753972593684010064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-bormio-bormio.it.html

### 4. Hotel Vallecetta
- **id:** `2e31ea52-db23-4422-8e48-af7e96928b29`
- **source:** onboarding
- **slug:** `hotel-vallecetta-bormio`
- **città:** Bormio
- **indirizzo:** Via Milano, 107, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vallecetta-bormio
- **sito:** https://www.vallecetta.it/
- **Google Maps:** https://maps.google.com/?cid=6030594318426544667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vallecetta-bormio.it.html

### 5. Hotel Vallechiara Bormio
- **id:** `61349e21-2131-404e-aa27-4ac5e05891f5`
- **source:** onboarding
- **slug:** `hotel-vallechiara-bormio-bormio`
- **città:** Bormio
- **indirizzo:** Località Ciuk, 10, 23030 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vallechiara-bormio-bormio
- **sito:** http://www.vallechiarabormio.it/
- **Google Maps:** https://maps.google.com/?cid=11601745115597194407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vallechiara-bormio-bormio.it.html

### 6. Hotel Villa Rina
- **id:** `890dc06c-2c06-44f5-8d4c-3ab02f35d134`
- **source:** onboarding
- **slug:** `hotel-villa-rina-bormio`
- **città:** Bormio
- **indirizzo:** Via Milano, 77, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rina-bormio
- **sito:** https://www.hotelvillarina.it/
- **Google Maps:** https://maps.google.com/?cid=17238735760790604690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rina-bormio.it.html

### 7. Olimpia Hotel
- **id:** `10151177-9ff2-45e2-8d4a-8a04457430ad`
- **source:** onboarding
- **slug:** `olimpia-hotel-bormio`
- **città:** Bormio
- **indirizzo:** Via Funivia, 39, 23032 Bormio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olimpia-hotel-bormio
- **sito:** http://www.olimpiahotelbormio.it/
- **Google Maps:** https://maps.google.com/?cid=15129608298983822203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olimpia-hotel-bormio.it.html

### 8. Albergo Ristorante Gabà
- **id:** `375cbd8d-7eda-4dc0-9870-f4b2a43c7d97`
- **source:** onboarding
- **slug:** `albergo-ristorante-gaba-azzone`
- **città:** Borno
- **indirizzo:** Viale Pineta, 34, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-gaba-azzone
- **sito:** http://www.albergogaba.com/
- **Google Maps:** https://maps.google.com/?cid=2043498396607035025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-gaba-azzone.it.html

### 9. Albergo Ristorante La Pigna
- **id:** `2d4a8d72-0173-4c59-8974-bb19e86f255e`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pigna-azzone`
- **città:** Borno
- **indirizzo:** Via Salven, 9, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pigna-azzone
- **sito:** http://www.albergolapigna-borno.it/
- **Google Maps:** https://maps.google.com/?cid=12957771508656366622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pigna-azzone.it.html

### 10. Albergo Rusen
- **id:** `2df07734-cf5e-468e-a487-a3d04d56a2f0`
- **source:** onboarding
- **slug:** `albergo-rusen-borno`
- **città:** Borno
- **indirizzo:** Via Vittorio Veneto, 114, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rusen-borno
- **sito:** https://albergorusen.it/
- **Google Maps:** https://maps.google.com/?cid=551566017891501467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rusen-borno.it.html

### 11. Albergo San Fermo Meublè
- **id:** `75cb65d8-e242-4e05-b7fa-c3560136f3b1`
- **source:** onboarding
- **slug:** `albergo-san-fermo-meuble-borno`
- **città:** Borno
- **indirizzo:** Via Vittorio Veneto, 73, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-fermo-meuble-borno
- **sito:** http://www.albergosanfermo.com/
- **Google Maps:** https://maps.google.com/?cid=9352602040401474459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-fermo-meuble-borno.it.html

### 12. B&B Borno, Borno Bed & Breakfast
- **id:** `3e1e623a-94da-4442-8a46-de004127d27e`
- **source:** onboarding
- **slug:** `b-b-borno-borno-bed-breakfast-borno`
- **città:** Borno
- **indirizzo:** Via Vittorio Veneto, 39A, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borno-borno-bed-breakfast-borno
- **sito:** http://www.bornobb.it/
- **Google Maps:** https://maps.google.com/?cid=11272537247104134471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borno-borno-bed-breakfast-borno.it.html

### 13. Bed & Breakfast Zanaglio
- **id:** `e7665c2a-d22b-41d2-83da-95385adfc3e0`
- **source:** onboarding
- **slug:** `bed-breakfast-zanaglio-borno`
- **città:** Borno
- **indirizzo:** Via Trieste, n 3, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-zanaglio-borno
- **sito:** http://www.bedzanaglio.it/
- **Google Maps:** https://maps.google.com/?cid=10527183774874916817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-zanaglio-borno.it.html

### 14. Hotel Sorgente
- **id:** `b1b905fd-3b63-492c-b0af-8f3f2382e9a2`
- **source:** onboarding
- **slug:** `hotel-sorgente-azzone`
- **città:** Borno
- **indirizzo:** Via Giallo, 2, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sorgente-azzone
- **sito:** http://www.albergosorgente.it/
- **Google Maps:** https://maps.google.com/?cid=9430419096305389721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sorgente-azzone.it.html

### 15. Hotel Valle D'Oro
- **id:** `720dd123-25ce-4bf8-9e3f-e514db6fc3fd`
- **source:** onboarding
- **slug:** `hotel-valle-d-oro-borno`
- **città:** Borno
- **indirizzo:** Via Funivia, 26, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-d-oro-borno
- **sito:** http://www.hotelvalledoro.com/
- **Google Maps:** https://maps.google.com/?cid=10388269820131290898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-d-oro-borno.it.html

### 16. L'Invòlt Mountain Lodge
- **id:** `32df617e-749a-4a3c-a7c4-7d679fcfe136`
- **source:** onboarding
- **slug:** `l-involt-mountain-lodge-borno`
- **città:** Borno
- **indirizzo:** Vicolo Creppi, 3, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-involt-mountain-lodge-borno
- **sito:** https://linvoltmountainlodge.it/
- **Google Maps:** https://maps.google.com/?cid=17893479140955772590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-involt-mountain-lodge-borno.it.html

### 17. La Portineria Luxury B&B
- **id:** `a6bf7fae-1f19-42ac-9bd4-b3b16a6a2224`
- **source:** onboarding
- **slug:** `la-portineria-luxury-b-b-borno`
- **città:** Borno
- **indirizzo:** Via Montello, 1a, 25052 Piamborno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-portineria-luxury-b-b-borno
- **sito:** http://www.laportineria.info/
- **Google Maps:** https://maps.google.com/?cid=1864670390416399209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-portineria-luxury-b-b-borno.it.html

### 18. Navertino Trattoria e Bed&Breakfast
- **id:** `4f9aa62f-157d-4090-bb5c-6fac8969a8d9`
- **source:** onboarding
- **slug:** `navertino-trattoria-e-bed-breakfast-azzone`
- **città:** Borno
- **indirizzo:** Via Navertino, 4, 25042 Borno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/navertino-trattoria-e-bed-breakfast-azzone
- **sito:** http://www.navertino.it/
- **Google Maps:** https://maps.google.com/?cid=7793338755354439062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/navertino-trattoria-e-bed-breakfast-azzone.it.html

### 19. Palazzo del Principe
- **id:** `b6c16403-8fa9-4dbe-83a1-71ee9523f276`
- **source:** onboarding
- **slug:** `palazzo-del-principe-borrello`
- **città:** Borrello
- **indirizzo:** Via Costa Calda, 3, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-principe-borrello
- **sito:** https://ilpalazzodelprincipe.com/
- **Google Maps:** https://maps.google.com/?cid=9987283045119363336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-principe-borrello.it.html

### 20. Rifugio dei Sanniti
- **id:** `13fce9e3-4918-4a24-8b8f-a6f618953f5c`
- **source:** onboarding
- **slug:** `rifugio-dei-sanniti-agnone`
- **città:** Borrello
- **indirizzo:** Strada Provinciale Sangritana, 66040 Borrello CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-dei-sanniti-agnone
- **sito:** https://rifugiodeisanniti.it/
- **Google Maps:** https://maps.google.com/?cid=12871904477724490344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-dei-sanniti-agnone.it.html

### 21. Bed & Breakfast "Come a Casa.."
- **id:** `85e81dbe-4b52-490e-be15-3020c74af978`
- **source:** onboarding
- **slug:** `bed-breakfast-come-a-casa-borriana`
- **città:** Borriana
- **indirizzo:** Via Adua, 3, 13882 Vergnasco BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-come-a-casa-borriana
- **sito:** http://www.bebcomeacasa.com/
- **Google Maps:** https://maps.google.com/?cid=9677846558271572357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-come-a-casa-borriana.it.html

### 22. Appartamenti G&G | Borso Del Grappa
- **id:** `b9d54ba4-b572-43a6-9253-2a2df83b90ff`
- **source:** onboarding
- **slug:** `appartamenti-g-g-borso-del-grappa-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Molinetto, 6, 31030 Sant'Eulalia TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-g-g-borso-del-grappa-borso-del-grappa
- **sito:** https://alloggiborsodelgrappa.it/
- **Google Maps:** https://maps.google.com/?cid=10450633980829727997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-g-g-borso-del-grappa-borso-del-grappa.it.html

### 23. B & B "Ai Colori"
- **id:** `b64a5464-9396-4d47-99b0-d8dfc21e2969`
- **source:** onboarding
- **slug:** `b-b-ai-colori-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Molinetto, 139, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-colori-borso-del-grappa
- **sito:** http://aicolori.com/
- **Google Maps:** https://maps.google.com/?cid=15319621999728899428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-colori-borso-del-grappa.it.html

### 24. B&B Da Matteo
- **id:** `2ea3712e-61f5-4ad6-96a6-bdfdc0f6cce8`
- **source:** onboarding
- **slug:** `b-b-da-matteo-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Lavazze, 3, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-matteo-borso-del-grappa
- **sito:** http://www.bbdamatteo.it/
- **Google Maps:** https://maps.google.com/?cid=15885962095965178991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-matteo-borso-del-grappa.it.html

### 25. B&b Flyingaway
- **id:** `119907c9-bd42-4f0e-991d-004f66148b08`
- **source:** onboarding
- **slug:** `b-b-flyingaway-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Giovanni da Semonzo, n 20, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-flyingaway-borso-del-grappa
- **sito:** http://www.flyingaway.it/
- **Google Maps:** https://maps.google.com/?cid=11786776782744775613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-flyingaway-borso-del-grappa.it.html

### 26. B&B Greenview
- **id:** `7d6986b5-7b3b-4e21-8cd2-1671d47b7949`
- **source:** onboarding
- **slug:** `b-b-greenview-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Giovanni da Semonzo, 20A, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-greenview-borso-del-grappa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11166959900970876664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-greenview-borso-del-grappa.it.html

### 27. B&B La Maisonnette
- **id:** `2b923a4a-b37c-4656-85a4-f910a6db0f9c`
- **source:** onboarding
- **slug:** `b-b-la-maisonnette-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Cassanego, 12, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-maisonnette-borso-del-grappa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4119308164830417039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-maisonnette-borso-del-grappa.it.html

### 28. B&B LE AGAVI
- **id:** `1a363c3a-16bf-4f30-8b53-ed1eca53dab6`
- **source:** onboarding
- **slug:** `b-b-le-agavi-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via dei Portoni, 31, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-agavi-borso-del-grappa
- **sito:** https://www.leagaviborso.com/
- **Google Maps:** https://maps.google.com/?cid=9585749114618806193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-agavi-borso-del-grappa.it.html

### 29. Bed & Breakfast Mary Montegrappa
- **id:** `b263709f-5549-4b73-9481-a87f2dfa64ef`
- **source:** onboarding
- **slug:** `bed-breakfast-mary-montegrappa-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Piave, 27 b, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mary-montegrappa-borso-del-grappa
- **sito:** http://www.marymontegrappa.it/
- **Google Maps:** https://maps.google.com/?cid=8399118457478137007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mary-montegrappa-borso-del-grappa.it.html

### 30. BeeHouse - La Casa delle Api Agriturismo
- **id:** `09f3676e-9e1d-4723-a7ef-47d8d6579266`
- **source:** onboarding
- **slug:** `beehouse-la-casa-delle-api-agriturismo-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Carobbo, 4, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beehouse-la-casa-delle-api-agriturismo-borso-del-grappa
- **sito:** http://www.beehouseagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=2761866072136029308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beehouse-la-casa-delle-api-agriturismo-borso-del-grappa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
