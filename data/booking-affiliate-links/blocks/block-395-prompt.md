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

## Batch 395 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Atlantic Park Hotel - Spa - Ristorante - Centro benessere - Piscina - Sala convegni
- **id:** `8d3112fe-74ca-4aea-9202-f83e6dffa743`
- **source:** onboarding
- **slug:** `atlantic-park-hotel-spa-ristorante-centro-beness-affile`
- **città:** Fiuggi
- **indirizzo:** Via Prenestina Sud, 37, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atlantic-park-hotel-spa-ristorante-centro-beness-affile
- **sito:** https://www.atlanticparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=875848881915060921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atlantic-park-hotel-spa-ristorante-centro-beness-affile.it.html

### 2. B&B La Locanda
- **id:** `6f1ba8d1-26cb-438e-a860-085f74fd5558`
- **source:** onboarding
- **slug:** `b-b-la-locanda-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Piazza Trento e Trieste, 17, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-fiuggi
- **sito:** https://check-hotel-stay.eu/b-amp-b-la-locanda-fiuggi-italy
- **Google Maps:** https://maps.google.com/?cid=16603986980201691240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-fiuggi.it.html

### 3. Bel Sito
- **id:** `7d8d5cdf-f15f-4229-844f-e9ee99afdc73`
- **source:** onboarding
- **slug:** `bel-sito-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Fiume, 4, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bel-sito-fiuggi
- **sito:** https://www.belsitofiuggihotel.it/
- **Google Maps:** https://maps.google.com/?cid=13881380098720007415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bel-sito-fiuggi.it.html

### 4. Hotel Belsito Wellness & Spa Fiuggi
- **id:** `1c64cfc8-2308-4120-ab54-c594bfbaa5ac`
- **source:** onboarding
- **slug:** `hotel-belsito-wellness-spa-fiuggi-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Rettifilo, 23, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belsito-wellness-spa-fiuggi-fiuggi
- **sito:** http://www.belsitofiuggihotel.it/
- **Google Maps:** https://maps.google.com/?cid=3062965826137062645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belsito-wellness-spa-fiuggi-fiuggi.it.html

### 5. Hotel Continentale
- **id:** `86f92753-503c-4785-89dd-e520fda6022d`
- **source:** onboarding
- **slug:** `hotel-continentale-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Rettifilo, 30, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continentale-fiuggi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10411898693693460540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continentale-fiuggi.it.html

### 6. Hotel dei Pini
- **id:** `8954d6b7-33e7-47f6-b8c0-e0839adc5d98`
- **source:** onboarding
- **slug:** `hotel-dei-pini-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Vallicelle, 19, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-pini-fiuggi
- **sito:** http://www.hoteldeipinifiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=16429637327415045860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-pini-fiuggi.it.html

### 7. Hotel delle Terme & Spa
- **id:** `2ab88032-837a-444d-bfc0-f10c387fd98f`
- **source:** onboarding
- **slug:** `hotel-delle-terme-spa-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via dei Villini, 57, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-terme-spa-fiuggi
- **sito:** http://www.hoteldelletermefiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=16474236967793272700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-terme-spa-fiuggi.it.html

### 8. Hotel Fleming
- **id:** `1bddb156-57f3-4007-90bf-dbf59bb7ba3e`
- **source:** onboarding
- **slug:** `hotel-fleming-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Circonvallazione Macchiadoro, 6, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fleming-fiuggi
- **sito:** http://www.hotelfleming.it/
- **Google Maps:** https://maps.google.com/?cid=8488599121986357771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fleming-fiuggi.it.html

### 9. Hotel Gioia Garden
- **id:** `c55ecc0e-85b5-4037-a355-aa159d645c6a`
- **source:** onboarding
- **slug:** `hotel-gioia-garden-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Sant'Emiliano, 23, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gioia-garden-fiuggi
- **sito:** http://www.hotelgioiagarden.com/
- **Google Maps:** https://maps.google.com/?cid=17579273956524110853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gioia-garden-fiuggi.it.html

### 10. Hotel Italia
- **id:** `0de3d91a-0338-4bce-8336-1fc9678c4c66`
- **source:** onboarding
- **slug:** `hotel-italia-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Fonte Nuova, 15, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-fiuggi
- **sito:** http://www.albergoitalia.it/
- **Google Maps:** https://maps.google.com/?cid=9440256383467441248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-fiuggi.it.html

### 11. Hotel La Casareccia
- **id:** `966709af-5138-43a4-b4f8-e87cae419223`
- **source:** onboarding
- **slug:** `hotel-la-casareccia-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Armando Diaz, 231, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-casareccia-fiuggi
- **sito:** https://www.lacasarecciafiuggi.com/
- **Google Maps:** https://maps.google.com/?cid=14783773212616009722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-casareccia-fiuggi.it.html

### 12. Hotel Matei
- **id:** `3b5db20d-cb99-4718-9191-ab6a0005df94`
- **source:** onboarding
- **slug:** `hotel-matei-canterano`
- **città:** Fiuggi
- **indirizzo:** Viale IV Giugno, 19, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-matei-canterano
- **sito:** https://www.hotelmateifiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=8996961122035947950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-matei-canterano.it.html

### 13. Hotel Mondial Park
- **id:** `392d24b1-73be-4beb-9989-6cf7ba8d0126`
- **source:** onboarding
- **slug:** `hotel-mondial-park-arcinazzo-romano`
- **città:** Fiuggi
- **indirizzo:** Via Sant'Emiliano, 82, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mondial-park-arcinazzo-romano
- **sito:** http://www.hotelmondialpark.it/
- **Google Maps:** https://maps.google.com/?cid=4090285244049196150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mondial-park-arcinazzo-romano.it.html

### 14. Hotel San Giorgio
- **id:** `94f810ec-c602-45ec-a99d-995ea08c397d`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-arcinazzo-romano`
- **città:** Fiuggi
- **indirizzo:** Via Prenestina, 31, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-arcinazzo-romano
- **sito:** https://www.hotel-sangiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=1935333324728285810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-arcinazzo-romano.it.html

### 15. Hotel Terminus
- **id:** `ddd01195-f003-4f62-8597-af2b83bb8663`
- **source:** onboarding
- **slug:** `hotel-terminus-fiuggi`
- **città:** Fiuggi
- **indirizzo:** V.le Fonte Anticolana, 35, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terminus-fiuggi
- **sito:** http://www.hotelterminusfiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=17718851371920794795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terminus-fiuggi.it.html

### 16. Hotel Tobruk Bardia
- **id:** `9c613a08-55f4-4beb-bdd7-6781e7372f14`
- **source:** onboarding
- **slug:** `hotel-tobruk-bardia-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Vallicelle, 8, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tobruk-bardia-fiuggi
- **sito:** https://hotel-tobruk-bardia.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=1889680794820937346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tobruk-bardia-fiuggi.it.html

### 17. Hotel Touring Wellness&beauty
- **id:** `8f1c0e87-0399-4b93-86a9-48bf7ec0db85`
- **source:** onboarding
- **slug:** `hotel-touring-wellness-beauty-arcinazzo-romano`
- **città:** Fiuggi
- **indirizzo:** Terme, Via Fonte Nuova, 6, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-touring-wellness-beauty-arcinazzo-romano
- **sito:** http://www.hoteltouringfiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=6024015376759374508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-touring-wellness-beauty-arcinazzo-romano.it.html

### 18. Hotel Verona
- **id:** `5fd1d6a4-1da9-471c-a736-80b2ccaceb40`
- **source:** onboarding
- **slug:** `hotel-verona-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Sant'Emiliano, 54, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verona-fiuggi
- **sito:** http://www.hotelveronafiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=14066386758891244141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verona-fiuggi.it.html

### 19. Iris Crillon Active Hotel
- **id:** `94fbdc63-56c0-4aba-8d43-920dd692ebc0`
- **source:** onboarding
- **slug:** `iris-crillon-active-hotel-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Fiume, 7, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iris-crillon-active-hotel-fiuggi
- **sito:** https://www.hoteliriscrillon.it/
- **Google Maps:** https://maps.google.com/?cid=16885314798250508526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iris-crillon-active-hotel-fiuggi.it.html

### 20. Villa Caterina
- **id:** `72573efd-135f-43d8-86ab-5058d2c03b7c`
- **source:** onboarding
- **slug:** `villa-caterina-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Gian Francesco Verghetti, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-caterina-fiuggi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10435490607339516926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-caterina-fiuggi.it.html

### 21. B&B Ca' Jole
- **id:** `8118a8c0-6140-4e4a-8d4a-00ab1c5b99be`
- **source:** onboarding
- **slug:** `b-b-ca-jole-fiume-veneto`
- **città:** Fiume Veneto
- **indirizzo:** Via Fratte Praturlone, 33080 Fiume Veneto PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-jole-fiume-veneto
- **sito:** http://www.bbjole.it/
- **Google Maps:** https://maps.google.com/?cid=2689604574318508501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-jole-fiume-veneto.it.html

### 22. EX-L Hotel
- **id:** `8c79b187-4ef9-4767-891b-28b5a77d8a2f`
- **source:** onboarding
- **slug:** `ex-l-hotel-fiume-veneto`
- **città:** Fiume Veneto
- **indirizzo:** Piazza Guglielmo Marconi, 34, 33080 Fiume Veneto PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ex-l-hotel-fiume-veneto
- **sito:** http://www.ex-lhotel.it/
- **Google Maps:** https://maps.google.com/?cid=14653050853823421365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ex-l-hotel-fiume-veneto.it.html

### 23. Albergo Nizza
- **id:** `4c8229a2-18b7-4f04-8fb1-4c598c155a76`
- **source:** onboarding
- **slug:** `albergo-nizza-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Corso Umberto I, 138, 98026 Nizza di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nizza-fiumedinisi
- **sito:** http://hotelnizzadisicilia.com.es/
- **Google Maps:** https://maps.google.com/?cid=3313805397724057525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nizza-fiumedinisi.it.html

### 24. B&B Jasmine
- **id:** `1c290e35-1210-4921-8ecc-eb6febdfc58e`
- **source:** onboarding
- **slug:** `b-b-jasmine-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Via Alessandro Manzoni, 9, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-jasmine-fiumedinisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7289189943346843938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-jasmine-fiumedinisi.it.html

### 25. Castello D'Alcontres B&B
- **id:** `0989f773-63dc-49e2-9624-c2055389630a`
- **source:** onboarding
- **slug:** `castello-d-alcontres-b-b-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Piazza Cianciolo, 1, 98026 Nizza di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-d-alcontres-b-b-fiumedinisi
- **sito:** http://www.castellodalcontres.com/
- **Google Maps:** https://maps.google.com/?cid=3768696833019393682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-d-alcontres-b-b-fiumedinisi.it.html

### 26. Il Covo dei Re
- **id:** `7bc74647-ceb7-4495-902b-1950945559ff`
- **source:** onboarding
- **slug:** `il-covo-dei-re-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Via Umberto I, 25, 98022 Fiumedinisi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-covo-dei-re-fiumedinisi
- **sito:** http://www.ilcovodeire.it/
- **Google Maps:** https://maps.google.com/?cid=7239972293405591861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-covo-dei-re-fiumedinisi.it.html

### 27. Il Principe B&B
- **id:** `aa8a9a97-c7d4-4c6e-9d9e-069c1dda327b`
- **source:** onboarding
- **slug:** `il-principe-b-b-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Via Marchesi di Granatelli, 8, 98021 Alì Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-principe-b-b-fiumedinisi
- **sito:** http://www.ilprincipebeb.com/
- **Google Maps:** https://maps.google.com/?cid=11463218690558193721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-principe-b-b-fiumedinisi.it.html

### 28. La Sirena Bed & Breakfast
- **id:** `77fb6126-7373-4db0-b40e-5f8b726137a0`
- **source:** onboarding
- **slug:** `la-sirena-bed-breakfast-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Via dell'Agro, 1, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sirena-bed-breakfast-fiumedinisi
- **sito:** https://www.lasirenabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=7167912733420700743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sirena-bed-breakfast-fiumedinisi.it.html

### 29. Marino Wellness
- **id:** `c7ebae5f-adbd-4eed-8479-35303df322a2`
- **source:** onboarding
- **slug:** `marino-wellness-fiumedinisi`
- **città:** Fiumedinisi
- **indirizzo:** Vicolo Schiro, 1, 98021 Alì Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marino-wellness-fiumedinisi
- **sito:** https://marinowellness.it/
- **Google Maps:** https://maps.google.com/?cid=1502949993354791785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marino-wellness-fiumedinisi.it.html

### 30. Residenza Matilde Bed & Breakfast
- **id:** `91a57edf-abca-45b7-8e93-d6cefd7d869f`
- **source:** onboarding
- **slug:** `residenza-matilde-bed-breakfast-fiumefreddo-bruzio`
- **città:** Fiumefreddo Bruzio
- **indirizzo:** Vico 1 Granatello, 24, 87030 Fiumefreddo Bruzio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-matilde-bed-breakfast-fiumefreddo-bruzio
- **sito:** https://www.facebook.com/pages/category/Vacation-Home-Rental/Residenza-Matilde-Bed-Breakfast-727783228016945/
- **Google Maps:** https://maps.google.com/?cid=208166226000459235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-matilde-bed-breakfast-fiumefreddo-bruzio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
