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

## Batch 097 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Monte Oliveto Maggiore
- **id:** `11460021-cb92-4fca-942f-7bbb5dbe00b8`
- **source:** onboarding
- **slug:** `agriturismo-monte-oliveto-maggiore-asciano`
- **città:** Asciano
- **indirizzo:** Via delle Piazze, 14, 53041 Chiusure SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monte-oliveto-maggiore-asciano
- **sito:** http://www.homestoscana.com/
- **Google Maps:** https://maps.google.com/?cid=16520267841681397075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monte-oliveto-maggiore-asciano.it.html

### 2. Agriturismo Paradiso Di Rughi Fabio
- **id:** `4eb8c1d0-c46a-4c76-a088-4d900489cfdd`
- **source:** onboarding
- **slug:** `agriturismo-paradiso-di-rughi-fabio-asciano`
- **città:** Asciano
- **indirizzo:** Str. Vicinale del Piano, 32, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-paradiso-di-rughi-fabio-asciano
- **sito:** http://www.agriturismoparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=4543980982481527903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-paradiso-di-rughi-fabio-asciano.it.html

### 3. Az. Agr. Galotta Rocco La Coppa
- **id:** `335533f0-9375-4f77-a67e-3d8af996c625`
- **source:** onboarding
- **slug:** `az-agr-galotta-rocco-la-coppa-asciano`
- **città:** Asciano
- **indirizzo:** PODERE LA COPPA, 74, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-galotta-rocco-la-coppa-asciano
- **sito:** https://www.agriturismolacoppa.it/
- **Google Maps:** https://maps.google.com/?cid=1448753890601063065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-galotta-rocco-la-coppa-asciano.it.html

### 4. B&B Le Logge di Sopra
- **id:** `7266412b-6247-4ecf-8227-78048e094c92`
- **source:** onboarding
- **slug:** `b-b-le-logge-di-sopra-asciano`
- **città:** Asciano
- **indirizzo:** Loc. Le Logge Di Sopra, s.p. 438 km, 13+100, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-logge-di-sopra-asciano
- **sito:** http://www.leloggedisopra.it/
- **Google Maps:** https://maps.google.com/?cid=5072353280677815081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-logge-di-sopra-asciano.it.html

### 5. C'era una volta
- **id:** `0734f5a5-7a4d-43b0-97a5-9307f76f0b29`
- **source:** onboarding
- **slug:** `c-era-una-volta-asciano`
- **città:** Asciano
- **indirizzo:** Via Palmiro Togliatti, 32, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-era-una-volta-asciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9377732795268168707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-era-una-volta-asciano.it.html

### 6. Casa Vacanze - B&B S. Caterina
- **id:** `616c93b5-3e96-44bf-9b80-575c66a2c2fd`
- **source:** onboarding
- **slug:** `casa-vacanze-b-b-s-caterina-asciano`
- **città:** Asciano
- **indirizzo:** SP438, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-b-b-s-caterina-asciano
- **sito:** http://www.casavacanzescaterina.com/
- **Google Maps:** https://maps.google.com/?cid=13753619291554247972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-b-b-s-caterina-asciano.it.html

### 7. Dependance "Il Bersagliere"
- **id:** `9c7e4643-caaf-43e4-90f6-d07ae3e96040`
- **source:** onboarding
- **slug:** `dependance-il-bersagliere-asciano`
- **città:** Asciano
- **indirizzo:** Via Roma, 41, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dependance-il-bersagliere-asciano
- **sito:** http://www.hotellapace.net/
- **Google Maps:** https://maps.google.com/?cid=11189357937728342075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dependance-il-bersagliere-asciano.it.html

### 8. Hotel La Pace
- **id:** `9130faa4-1b2e-4918-8aca-e76d228b58d5`
- **source:** onboarding
- **slug:** `hotel-la-pace-asciano`
- **città:** Asciano
- **indirizzo:** Via Roma, 10, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-asciano
- **sito:** http://www.hotellapace.net/
- **Google Maps:** https://maps.google.com/?cid=17799593798675998687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-asciano.it.html

### 9. La Stalla de La Costa
- **id:** `cabf0da1-3da0-4b1a-8333-7a133de0f803`
- **source:** onboarding
- **slug:** `la-stalla-de-la-costa-asciano`
- **città:** Asciano
- **indirizzo:** Strada di S. Ripoli, 20, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stalla-de-la-costa-asciano
- **sito:** https://sites.google.com/view/podere-la-costa/italiano?authuser=0
- **Google Maps:** https://maps.google.com/?cid=8419164442695498819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stalla-de-la-costa-asciano.it.html

### 10. Piccolo Hotel San Valentino
- **id:** `01cac1fb-9cf4-420f-aee2-234efad01d1e`
- **source:** onboarding
- **slug:** `piccolo-hotel-san-valentino-asciano`
- **città:** Asciano
- **indirizzo:** Strada Provinciale 451 "di Monte Oliveto", 53041 San Valentino, SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-san-valentino-asciano
- **sito:** http://www.piccolohotelsanvalentino.com/
- **Google Maps:** https://maps.google.com/?cid=15826326479025712215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-san-valentino-asciano.it.html

### 11. RESIDENCE LECCIO
- **id:** `c273a5eb-8261-45fb-a469-5516909a7d3a`
- **source:** onboarding
- **slug:** `residence-leccio-asciano`
- **città:** Asciano
- **indirizzo:** Via Martiri della Libertà, 1, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-leccio-asciano
- **sito:** http://www.residenceleccio.it/
- **Google Maps:** https://maps.google.com/?cid=10719068257552341900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-leccio-asciano.it.html

### 12. A un passo dalla piazza
- **id:** `8b782ffb-80bd-4192-9a28-bc6fc11adfa4`
- **source:** onboarding
- **slug:** `a-un-passo-dalla-piazza-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Tito Afranio, 42, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-un-passo-dalla-piazza-ascoli-piceno
- **sito:** http://ascoli-piceno.com.es/
- **Google Maps:** https://maps.google.com/?cid=9093554678940994602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-un-passo-dalla-piazza-ascoli-piceno.it.html

### 13. Albergo Sant'Emidio
- **id:** `49447364-6223-450c-9ca3-0ef6f45352dd`
- **source:** onboarding
- **slug:** `albergo-sant-emidio-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Minucia, 10, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sant-emidio-ascoli-piceno
- **sito:** http://www.albergosantemidio.it/
- **Google Maps:** https://maps.google.com/?cid=10638135017828037067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sant-emidio-ascoli-piceno.it.html

### 14. B&B Antico Borgo Piceno
- **id:** `fb1989eb-424b-4d27-8e85-b503e3d2868f`
- **source:** onboarding
- **slug:** `b-b-antico-borgo-piceno-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Via S. Serafino da Montegranaro, 73, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-borgo-piceno-acquasanta-terme
- **sito:** https://www.anticoborgopiceno.it/
- **Google Maps:** https://maps.google.com/?cid=3005572493389832426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-borgo-piceno-acquasanta-terme.it.html

### 15. B&B Domus Florea Ascoli
- **id:** `771b1a6f-7ad1-4f0a-b94b-e1370d96cb8a`
- **source:** onboarding
- **slug:** `b-b-domus-florea-ascoli-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Achille Argenti, 29, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-florea-ascoli-ascoli-piceno
- **sito:** http://www.bbascolidomusflorea.it/
- **Google Maps:** https://maps.google.com/?cid=12057341859715626260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-florea-ascoli-ascoli-piceno.it.html

### 16. B&B Il Giardino Segreto
- **id:** `4f9341cb-7d3f-4723-b372-e65b0ec2b915`
- **source:** onboarding
- **slug:** `b-b-il-giardino-segreto-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Via Pretoriana, 55, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-segreto-acquasanta-terme
- **sito:** http://www.ilgiardinosegreto.eu/
- **Google Maps:** https://maps.google.com/?cid=18158459817212534798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-segreto-acquasanta-terme.it.html

### 17. B&b La collina su Ascoli
- **id:** `4c38b905-1ece-4be2-8a2c-04793a1d0c40`
- **source:** onboarding
- **slug:** `b-b-la-collina-su-ascoli-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Valle Venere, 21, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-su-ascoli-ascoli-piceno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=639286708004157846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-su-ascoli-ascoli-piceno.it.html

### 18. B&B La culla dei Sabini
- **id:** `55fe922c-f704-40fa-acdb-74b5555427b6`
- **source:** onboarding
- **slug:** `b-b-la-culla-dei-sabini-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via dei Sabini, 8, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-culla-dei-sabini-ascoli-piceno
- **sito:** http://www.laculladeisabini.it/
- **Google Maps:** https://maps.google.com/?cid=4035827984710245870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-culla-dei-sabini-ascoli-piceno.it.html

### 19. B&B La Fontana Dei Cani
- **id:** `fa26540b-dbd6-4288-bd82-b25d3e16f920`
- **source:** onboarding
- **slug:** `b-b-la-fontana-dei-cani-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Giuseppe Sacconi, 65, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fontana-dei-cani-ascoli-piceno
- **sito:** https://www.instagram.com/_lafontanadeicani_?igsh=OGQ5ZDc2ODk2ZA==&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=5097967951253531155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fontana-dei-cani-ascoli-piceno.it.html

### 20. B&B Maisonrua
- **id:** `6a7c6977-f160-4f3b-9ebd-1ee8fe08fc02`
- **source:** onboarding
- **slug:** `b-b-maisonrua-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Rua dei Legnaiuoli, 4, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maisonrua-ascoli-piceno
- **sito:** http://www.bbmaisonrua.it/
- **Google Maps:** https://maps.google.com/?cid=11796883348640580380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maisonrua-ascoli-piceno.it.html

### 21. B&B Mosca Bianca
- **id:** `e93bbe04-0344-45a9-a0f1-5ee3e61257a4`
- **source:** onboarding
- **slug:** `b-b-mosca-bianca-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Località Castel Trosino, 9, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mosca-bianca-acquasanta-terme
- **sito:** http://www.bebmoscabianca.it/
- **Google Maps:** https://maps.google.com/?cid=11307038223782853596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mosca-bianca-acquasanta-terme.it.html

### 22. B&B Piceno
- **id:** `161b7b75-b3a2-4448-9b10-cb6dbb031074`
- **source:** onboarding
- **slug:** `b-b-piceno-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Contrada Collecchio, 1, 63031 Castel di Lama AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piceno-ascoli-piceno
- **sito:** http://www.bbpiceno.it/
- **Google Maps:** https://maps.google.com/?cid=10359691568605760708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piceno-ascoli-piceno.it.html

### 23. B&B River
- **id:** `fd2633e5-5f9b-4b35-acdc-e8c1bd130f32`
- **source:** onboarding
- **slug:** `b-b-river-ancarano`
- **città:** Ascoli Piceno
- **indirizzo:** Str. della Bonifica, 40, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-river-ancarano
- **sito:** http://www.bbriver.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=213833063080362154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-river-ancarano.it.html

### 24. B&B Stella
- **id:** `1319743b-5690-4f34-ae3c-e0b245d4da57`
- **source:** onboarding
- **slug:** `b-b-stella-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Urbino, 16, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-ascoli-piceno
- **sito:** https://www.stellabb.it/
- **Google Maps:** https://maps.google.com/?cid=13699403092276497481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-ascoli-piceno.it.html

### 25. Bed & Breakfast L'Arengo
- **id:** `e0c6b834-0519-457c-b59f-f042f0bdff52`
- **source:** onboarding
- **slug:** `bed-breakfast-l-arengo-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Corso V. Emanuele, 5, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-l-arengo-ascoli-piceno
- **sito:** http://www.bbarengo.it/
- **Google Maps:** https://maps.google.com/?cid=1614997141399400876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-l-arengo-ascoli-piceno.it.html

### 26. Corte Del Sole
- **id:** `464f24ce-f1f3-4ce1-9a26-127114ac63e3`
- **source:** onboarding
- **slug:** `corte-del-sole-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Viale dei Mutilati e Invalidi del Lavoro, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-del-sole-ascoli-piceno
- **sito:** http://www.lacortedelsole.com/
- **Google Maps:** https://maps.google.com/?cid=16536256983464148579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-del-sole-ascoli-piceno.it.html

### 27. Di Sabatino Resort
- **id:** `7963af2f-61ae-4b1d-b014-54d37d0fe030`
- **source:** onboarding
- **slug:** `di-sabatino-resort-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Corso Trento e Trieste, 25, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/di-sabatino-resort-acquasanta-terme
- **sito:** https://www.disabatino.it/
- **Google Maps:** https://maps.google.com/?cid=14575587894059454285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/di-sabatino-resort-acquasanta-terme.it.html

### 28. Fattoria La Cona
- **id:** `95472477-c40a-463a-8197-37ba559c902f`
- **source:** onboarding
- **slug:** `fattoria-la-cona-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Frazione Monte di Rosara, 44 Località Coperso, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-la-cona-acquasanta-terme
- **sito:** http://www.fattorialacona.it/
- **Google Maps:** https://maps.google.com/?cid=4799812497058548476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-la-cona-acquasanta-terme.it.html

### 29. Hotel & Residenza 100 Torri
- **id:** `4440921b-52f9-486c-9b4e-8a886728d4c8`
- **source:** onboarding
- **slug:** `hotel-residenza-100-torri-ascoli-piceno`
- **città:** Ascoli Piceno
- **indirizzo:** Via Costanzo Mazzoni, 6, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residenza-100-torri-ascoli-piceno
- **sito:** http://www.centotorri.com/
- **Google Maps:** https://maps.google.com/?cid=17076151674396524121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residenza-100-torri-ascoli-piceno.it.html

### 30. Hotel B&B Cantina dell'Arte Ascoli Piceno
- **id:** `7d33c694-ce8b-4a80-b565-2f3d5cf615bc`
- **source:** onboarding
- **slug:** `hotel-b-b-cantina-dell-arte-ascoli-piceno-acquasanta-terme`
- **città:** Ascoli Piceno
- **indirizzo:** Rua Lupa, 8, 63100 Ascoli Piceno AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-cantina-dell-arte-ascoli-piceno-acquasanta-terme
- **sito:** https://www.hotelcantinadellarte.it/
- **Google Maps:** https://maps.google.com/?cid=2422559831067255683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-cantina-dell-arte-ascoli-piceno-acquasanta-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
