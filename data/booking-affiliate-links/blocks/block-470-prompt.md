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

## Batch 470 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La casa tra i vigneti
- **id:** `e9de0c0f-552f-42c7-abb3-26b44b5b6dc0`
- **source:** onboarding
- **slug:** `la-casa-tra-i-vigneti-montecalvo-versiggia`
- **città:** Montecalvo Versiggia
- **indirizzo:** Frazione Castelrotto, 1, 27047 Montecalvo Versiggia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-tra-i-vigneti-montecalvo-versiggia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3066150227409153619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-tra-i-vigneti-montecalvo-versiggia.it.html

### 2. Agriturismo Villa Monica
- **id:** `729d4726-d8a5-4dc9-a033-fbfec8dabdd5`
- **source:** onboarding
- **slug:** `agriturismo-villa-monica-montecarlo`
- **città:** Montecarlo
- **indirizzo:** Via Romana Trav. n.1, 129, 55015 Montecarlo LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-monica-montecarlo
- **sito:** http://www.villamonica.net/
- **Google Maps:** https://maps.google.com/?cid=6046820956593605973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-monica-montecarlo.it.html

### 3. Antica Casa Dei Rassicurati
- **id:** `71cfcc85-6d61-4d2b-b92e-bbf086123a60`
- **source:** onboarding
- **slug:** `antica-casa-dei-rassicurati-montecarlo`
- **città:** Montecarlo
- **indirizzo:** Via della Collegiata, 2, 55015 Montecarlo LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-dei-rassicurati-montecarlo
- **sito:** http://www.anticacasadeirassicurati.it/
- **Google Maps:** https://maps.google.com/?cid=7063341798573520497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-dei-rassicurati-montecarlo.it.html

### 4. B&B La Casetta
- **id:** `5b801c25-649f-4006-9ea0-c28e4809ec0a`
- **source:** onboarding
- **slug:** `b-b-la-casetta-montecarlo`
- **città:** Montecarlo
- **indirizzo:** Via di Mazzone, 10, 55015 Montecarlo LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-montecarlo
- **sito:** http://www.lacasettamontecarlo.eu/
- **Google Maps:** https://maps.google.com/?cid=150080302857041277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-montecarlo.it.html

### 5. Agriturismo B&B Cadabò
- **id:** `a9e033ba-880f-4e2a-8751-ef0b6b7c0a19`
- **source:** onboarding
- **slug:** `agriturismo-b-b-cadabo-montecarotto`
- **città:** Montecarotto
- **indirizzo:** C.da Sant Angelo 4, 60036 Montecarotto AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-cadabo-montecarotto
- **sito:** https://www.cadabo.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=15581846871727803708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-cadabo-montecarotto.it.html

### 6. Agriturismo il Bacucco
- **id:** `209d4775-f681-4063-9240-74359f49aede`
- **source:** onboarding
- **slug:** `agriturismo-il-bacucco-montecarotto`
- **città:** Montecarotto
- **indirizzo:** Contrada Bacucco, 11, 60036 Montecarotto AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-bacucco-montecarotto
- **sito:** http://www.bacucco.com/
- **Google Maps:** https://maps.google.com/?cid=12915657565740668413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-bacucco-montecarotto.it.html

### 7. Il Giardino Dei Limoni
- **id:** `756cf050-019a-4324-9c65-a4baa7bdc3ad`
- **source:** onboarding
- **slug:** `il-giardino-dei-limoni-montecassiano`
- **città:** Montecassiano
- **indirizzo:** Contrada Rinaldi, 16, 62010 Montecassiano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-limoni-montecassiano
- **sito:** http://www.ilgiardinodeilimoni.eu/
- **Google Maps:** https://maps.google.com/?cid=15299071224345854569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-limoni-montecassiano.it.html

### 8. Villa Quiete Hotel Ristorante
- **id:** `a86d0f9e-1758-4997-8393-370bcab9512d`
- **source:** onboarding
- **slug:** `villa-quiete-hotel-ristorante-montecassiano`
- **città:** Montecassiano
- **indirizzo:** Via Enrico Mattei, 6, 62010 Montecassiano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-quiete-hotel-ristorante-montecassiano
- **sito:** https://www.villaquiete.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=79777454782974491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-quiete-hotel-ristorante-montecassiano.it.html

### 9. La Pupazza Bed & Breakfast
- **id:** `f2b013ad-ba4a-4bf4-92d0-455e42ed376e`
- **source:** onboarding
- **slug:** `la-pupazza-bed-breakfast-montecastrilli`
- **città:** Montecastrilli
- **indirizzo:** Vocabolo Pantane, 50, 05020 Montecastrilli TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pupazza-bed-breakfast-montecastrilli
- **sito:** http://www.lapupazzabnb.com/
- **Google Maps:** https://maps.google.com/?cid=12452478997363640482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pupazza-bed-breakfast-montecastrilli.it.html

### 10. Tamerici House
- **id:** `59769f64-de5e-4d8f-b7b4-e96e2fad9a89`
- **source:** onboarding
- **slug:** `tamerici-house-montecastrilli`
- **città:** Montecastrilli
- **indirizzo:** voc. Collicelli, 61/a Frazione Quadrelli, 05026 Montecastrilli TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tamerici-house-montecastrilli
- **sito:** http://www.tamericihouse.it/
- **Google Maps:** https://maps.google.com/?cid=7206551386949629924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tamerici-house-montecastrilli.it.html

### 11. Albergo Natucci
- **id:** `fc691b3a-56dd-4b41-b926-55f8b3eb81be`
- **source:** onboarding
- **slug:** `albergo-natucci-montecatini-terme`
- **città:** Montecatini-Terme
- **indirizzo:** Via Felice Cavallotti, 102, 51016 Montecatini-Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-natucci-montecatini-terme
- **sito:** http://www.albergonatucci.it/
- **Google Maps:** https://maps.google.com/?cid=9846219972923401403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-natucci-montecatini-terme.it.html

### 12. Hotel La Riviera
- **id:** `23e93610-f3f7-4661-a5e0-73c4ba2ada77`
- **source:** onboarding
- **slug:** `hotel-la-riviera-montecatini-terme`
- **città:** Montecatini-Terme
- **indirizzo:** Via Guglielmo Marconi, 17, 51016 Montecatini-Terme PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-riviera-montecatini-terme
- **sito:** https://www.larivierahotel.it/
- **Google Maps:** https://maps.google.com/?cid=3256089370355629749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-riviera-montecatini-terme.it.html

### 13. Agriturismo Le Casette
- **id:** `324420c5-477b-47e6-afcd-9d182b14629c`
- **source:** onboarding
- **slug:** `agriturismo-le-casette-montecchio`
- **città:** Montecchio
- **indirizzo:** Le Casette, 05020 Montecchio TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-casette-montecchio
- **sito:** https://www.lecasetteagriturismoumbria.com/
- **Google Maps:** https://maps.google.com/?cid=17524192674763977072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-casette-montecchio.it.html

### 14. Agriturismo San Bartolomeo
- **id:** `13a989b1-10dc-4e8c-b976-66b321e104e0`
- **source:** onboarding
- **slug:** `agriturismo-san-bartolomeo-montecchio`
- **città:** Montecchio
- **indirizzo:** via Caserlena, 1, 05020 Montecchio TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-bartolomeo-montecchio
- **sito:** http://agriturismo-san-bartolomeo.com.es/
- **Google Maps:** https://maps.google.com/?cid=4220188622820546048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-bartolomeo-montecchio.it.html

### 15. Il Casale Di Mario
- **id:** `2891bd80-a3a7-44c4-b9a0-b9aed8fe5d13`
- **source:** onboarding
- **slug:** `il-casale-di-mario-montecchio`
- **città:** Montecchio
- **indirizzo:** Via Todi, 41, 05020 Montecchio TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-di-mario-montecchio
- **sito:** http://www.ilcasaledimario.com/ilcasaledimario.aspx
- **Google Maps:** https://maps.google.com/?cid=2302683590072183097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-di-mario-montecchio.it.html

### 16. Hotel Conte Verde
- **id:** `49d3f1e0-3ccc-4b48-872e-905a4f666721`
- **source:** onboarding
- **slug:** `hotel-conte-verde-montecchio-emilia`
- **città:** Montecchio Emilia
- **indirizzo:** Str. per Barco, 1, 42027 Montecchio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-conte-verde-montecchio-emilia
- **sito:** http://www.albergoconteverde.it/
- **Google Maps:** https://maps.google.com/?cid=4251173884812461884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-conte-verde-montecchio-emilia.it.html

### 17. Hotel Select
- **id:** `8db1099a-b78e-477e-97d6-293e261da575`
- **source:** onboarding
- **slug:** `hotel-select-montecchio-emilia`
- **città:** Montecchio Emilia
- **indirizzo:** Via Vittorio Veneto, 10, 42027 Montecchio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-select-montecchio-emilia
- **sito:** https://travellingmark.com/select-montecchio-emilia-italy
- **Google Maps:** https://maps.google.com/?cid=6337605919275206343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-select-montecchio-emilia.it.html

### 18. Agriturismo Riva Ratta
- **id:** `e11492ef-efdf-4d98-9f26-6c72e78b5147`
- **source:** onboarding
- **slug:** `agriturismo-riva-ratta-montecchio-maggiore`
- **città:** Montecchio Maggiore
- **indirizzo:** Via Campestrini, 52, 36075 Montecchio Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riva-ratta-montecchio-maggiore
- **sito:** http://www.rivaratta.it/
- **Google Maps:** https://maps.google.com/?cid=15128992261515868549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riva-ratta-montecchio-maggiore.it.html

### 19. Hotel & Residence Castelli
- **id:** `042d2ad9-44a5-403a-83e7-acaa71ac081a`
- **source:** onboarding
- **slug:** `hotel-residence-castelli-montecchio-maggiore`
- **città:** Montecchio Maggiore
- **indirizzo:** Viale Trieste, 73, 36075 Montecchio Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-castelli-montecchio-maggiore
- **sito:** https://www.hotelcastelli.it/
- **Google Maps:** https://maps.google.com/?cid=14617230166328700441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-castelli-montecchio-maggiore.it.html

### 20. Hotel Castagna
- **id:** `03337c0d-d2c0-4d59-a5fa-1d097c08ca40`
- **source:** onboarding
- **slug:** `hotel-castagna-montecchio-maggiore`
- **città:** Montecchio Maggiore
- **indirizzo:** Via Archimede, 2, 36075 Montecchio Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castagna-montecchio-maggiore
- **sito:** http://www.castagnahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17891541091772042745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castagna-montecchio-maggiore.it.html

### 21. Hotel Locanda Botella
- **id:** `afa85c2f-a46e-4bc8-a3f4-ea47cad51fb5`
- **source:** onboarding
- **slug:** `hotel-locanda-botella-montecchio-maggiore`
- **città:** Montecchio Maggiore
- **indirizzo:** Via S. Bernardino, 69, 36075 Montecchio Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-botella-montecchio-maggiore
- **sito:** https://www.locandagirobanco.com/
- **Google Maps:** https://maps.google.com/?cid=779099508378731800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-botella-montecchio-maggiore.it.html

### 22. L'Abbraccio della Vigna - Alloggio Agrituristico - Agriturismo
- **id:** `f06c4b6b-7f48-44bf-ad22-daafdfa0c72f`
- **source:** onboarding
- **slug:** `l-abbraccio-della-vigna-alloggio-agrituristico-a-montecchio-maggiore`
- **città:** Montecchio Maggiore
- **indirizzo:** Via Selva Alta, 1, 36075 Montecchio Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-abbraccio-della-vigna-alloggio-agrituristico-a-montecchio-maggiore
- **sito:** https://www.abbracciodellavigna.it/
- **Google Maps:** https://maps.google.com/?cid=5714623688299420735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-abbraccio-della-vigna-alloggio-agrituristico-a-montecchio-maggiore.it.html

### 23. B&B Le Tre Gemme
- **id:** `b7d4d79d-fdf9-4fbc-881d-7046660ddb67`
- **source:** onboarding
- **slug:** `b-b-le-tre-gemme-bibbiano`
- **città:** Montechiarugolo
- **indirizzo:** Via Resga, 11, 43022 Montechiarugolo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tre-gemme-bibbiano
- **sito:** https://bbletregemme.it/
- **Google Maps:** https://maps.google.com/?cid=4203976807763520517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tre-gemme-bibbiano.it.html

### 24. Masseria Grande Hotel - Ristorante
- **id:** `c6b21bde-1385-48f3-b31a-9a6ddbdb6af3`
- **source:** onboarding
- **slug:** `masseria-grande-hotel-ristorante-montecilfone`
- **città:** Montecilfone
- **indirizzo:** Contrada Pezze di Corundoli, 86032 Montecilfone CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-grande-hotel-ristorante-montecilfone
- **sito:** https://www.masseria-grande.it/
- **Google Maps:** https://maps.google.com/?cid=7883957717854175568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-grande-hotel-ristorante-montecilfone.it.html

### 25. Residenza Skanderbeg
- **id:** `2c1c955b-8153-4fb8-bd0a-bc1230de7503`
- **source:** onboarding
- **slug:** `residenza-skanderbeg-montecilfone`
- **città:** Montecilfone
- **indirizzo:** Via Roma, 39, 86032 Montecilfone CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-skanderbeg-montecilfone
- **sito:** https://residenza-skanderbeg.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=15781012073602206716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-skanderbeg-montecilfone.it.html

### 26. B&B IL POGGIO
- **id:** `668e6451-cab8-4049-ac66-1ab9c8661bbf`
- **source:** onboarding
- **slug:** `b-b-il-poggio-carpegna`
- **città:** Montecopiolo
- **indirizzo:** Ca'moneta 17, 47868 Montecopiolo RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggio-carpegna
- **sito:** http://www.prolocomontecopiolo.it/bb-il-poggio
- **Google Maps:** https://maps.google.com/?cid=10388879902656240939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggio-carpegna.it.html

### 27. Agriturismo Il Rifugio
- **id:** `a0aa3f15-ff4b-4718-85fb-f533542dc630`
- **source:** onboarding
- **slug:** `agriturismo-il-rifugio-montecorvino-rovella`
- **città:** Montecorvino Rovella
- **indirizzo:** Contrada Incassata, 10, 84096 Montecorvino Rovella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-rifugio-montecorvino-rovella
- **sito:** https://www.facebook.com/AgriturismoIlRifugio
- **Google Maps:** https://maps.google.com/?cid=13016726329259442522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-rifugio-montecorvino-rovella.it.html

### 28. Agriturismo la Vecchia Lanterna
- **id:** `5655c04d-5d88-4ee9-a49d-5688178577a3`
- **source:** onboarding
- **slug:** `agriturismo-la-vecchia-lanterna-montecorvino-rovella`
- **città:** Montecorvino Rovella
- **indirizzo:** Contrada Cannito Pezze, 23, 84096 Montecorvino Rovella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-vecchia-lanterna-montecorvino-rovella
- **sito:** http://www.agriturismolavecchialanterna.it/
- **Google Maps:** https://maps.google.com/?cid=16238654653262565412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-vecchia-lanterna-montecorvino-rovella.it.html

### 29. Albergo Le Dodici Lune Di Alessandra E Paola Coralluzzo S.N.C.
- **id:** `46e7159c-021a-4fa6-91c4-75796289d35f`
- **source:** onboarding
- **slug:** `albergo-le-dodici-lune-di-alessandra-e-paola-cor-montecorvino-rovella`
- **città:** Montecorvino Rovella
- **indirizzo:** Via Roma, 29, 84096 Montecorvino Rovella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-le-dodici-lune-di-alessandra-e-paola-cor-montecorvino-rovella
- **sito:** https://securestay.eu/albergo-le-dodici-lune-montecorvino-rovella
- **Google Maps:** https://maps.google.com/?cid=13941914765198930137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-le-dodici-lune-di-alessandra-e-paola-cor-montecorvino-rovella.it.html

### 30. Hotel Sica
- **id:** `9c9eca9d-f185-484e-b5bc-2c6df530b07f`
- **source:** onboarding
- **slug:** `hotel-sica-montecorvino-rovella`
- **città:** Montecorvino Rovella
- **indirizzo:** Via Romualdo Trifone, 6, 84096 Montecorvino Rovella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sica-montecorvino-rovella
- **sito:** http://www.hotelsica.it/
- **Google Maps:** https://maps.google.com/?cid=9494983016278466893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sica-montecorvino-rovella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
