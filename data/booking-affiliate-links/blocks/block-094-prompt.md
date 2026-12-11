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

## Batch 094 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Grand Hotel Gortani - Borgo Gortani
- **id:** `03e38a3d-67db-4b53-9388-adb40459f458`
- **source:** onboarding
- **slug:** `grand-hotel-gortani-borgo-gortani-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Umberto I, 43, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-gortani-borgo-gortani-arta-terme
- **sito:** http://www.borgogortani.it/
- **Google Maps:** https://maps.google.com/?cid=617859401428416990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-gortani-borgo-gortani-arta-terme.it.html

### 2. Hotel Alla Fonte
- **id:** `56665c69-36bb-4a2e-8c41-ab2cd891b73b`
- **source:** onboarding
- **slug:** `hotel-alla-fonte-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Nazionale, 38, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-fonte-arta-terme
- **sito:** http://www.hotelallafonte.com/
- **Google Maps:** https://maps.google.com/?cid=20207226867592201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-fonte-arta-terme.it.html

### 3. Hotel Cella
- **id:** `568ae050-ca99-4bee-a51c-e1c01ef148b5`
- **source:** onboarding
- **slug:** `hotel-cella-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Umberto I, 50, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cella-arta-terme
- **sito:** http://www.hotelcella.it/
- **Google Maps:** https://maps.google.com/?cid=4080498882563868583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cella-arta-terme.it.html

### 4. Hotel Gardel Centro Benessere
- **id:** `4100821c-5e39-4537-8bc5-cb6f66a6dcb8`
- **source:** onboarding
- **slug:** `hotel-gardel-centro-benessere-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via G. Marconi, 6/8, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardel-centro-benessere-arta-terme
- **sito:** https://www.gardel.it/home/
- **Google Maps:** https://maps.google.com/?cid=11601258679832727774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardel-centro-benessere-arta-terme.it.html

### 5. Residence Da Benito
- **id:** `a382b13c-b987-49e8-8f8a-0772ff67dcfd`
- **source:** onboarding
- **slug:** `residence-da-benito-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Città di Noale, 9, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-da-benito-arta-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17323899308738344399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-da-benito-arta-terme.it.html

### 6. Albergo Trattoria Al Castello
- **id:** `c3fc4f1f-17d3-487b-b6a7-e00eb23d3059`
- **source:** onboarding
- **slug:** `albergo-trattoria-al-castello-artegna`
- **città:** Artegna
- **indirizzo:** Via Sottocastello, 26, 33010 Artegna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-al-castello-artegna
- **sito:** http://www.albergotrattoriaalcastello.it/
- **Google Maps:** https://maps.google.com/?cid=12479541002731271147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-al-castello-artegna.it.html

### 7. All'antico ulivo
- **id:** `d6f4442e-03c0-4ffa-abb7-12cdea948fb6`
- **source:** onboarding
- **slug:** `all-antico-ulivo-artegna`
- **città:** Artegna
- **indirizzo:** Via Aplia Inferiore, 33011 Artegna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-antico-ulivo-artegna
- **sito:** https://bedforyou2.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=10278285242049424324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-antico-ulivo-artegna.it.html

### 8. B&B PRETITE
- **id:** `c3026d91-d634-4e9d-90e3-f28e0e3d83c0`
- **source:** onboarding
- **slug:** `b-b-pretite-artegna`
- **città:** Artegna
- **indirizzo:** Via del Trovo, 27, 33011 Artegna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pretite-artegna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13068406466340958619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pretite-artegna.it.html

### 9. Cajeta Di Salone Luca E Emiliano & C. Snc
- **id:** `93a7b37a-9a45-4cb8-a926-ad113723cc92`
- **source:** onboarding
- **slug:** `cajeta-di-salone-luca-e-emiliano-c-snc-artegna`
- **città:** Artegna
- **indirizzo:** Piazza Mercato, 2, 33030 Buia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cajeta-di-salone-luca-e-emiliano-c-snc-artegna
- **sito:** http://www.hotelcajeta.it/
- **Google Maps:** https://maps.google.com/?cid=3317364611599129340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cajeta-di-salone-luca-e-emiliano-c-snc-artegna.it.html

### 10. Costantini Ristorante Albergo
- **id:** `7a68d928-a6cb-457a-bfec-7b2bdd74a09a`
- **source:** onboarding
- **slug:** `costantini-ristorante-albergo-artegna`
- **città:** Artegna
- **indirizzo:** Via Pontebbana, 12, 33017 Collalto UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/costantini-ristorante-albergo-artegna
- **sito:** http://www.albergocostantini.com/
- **Google Maps:** https://maps.google.com/?cid=7425267590724670836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/costantini-ristorante-albergo-artegna.it.html

### 11. La Vie en Rose B&B
- **id:** `9a5d2f87-af53-4394-bb2c-bc951eb6d06a`
- **source:** onboarding
- **slug:** `la-vie-en-rose-b-b-artegna`
- **città:** Artegna
- **indirizzo:** Via Tonzolano, 7, 33030 Buia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vie-en-rose-b-b-artegna
- **sito:** https://www.lavieenrosebuja.it/
- **Google Maps:** https://maps.google.com/?cid=13410752381268472807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vie-en-rose-b-b-artegna.it.html

### 12. Albergo Chiocchiò
- **id:** `cd442c74-5d99-421e-b558-6706daee48cf`
- **source:** onboarding
- **slug:** `albergo-chiocchio-artena`
- **città:** Artena
- **indirizzo:** Via Santa Maria, 40, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-chiocchio-artena
- **sito:** http://www.ristorantechiocchio.eu/
- **Google Maps:** https://maps.google.com/?cid=429593215901928022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-chiocchio-artena.it.html

### 13. B&B dell'Artista
- **id:** `01a0a7bf-563c-41de-a753-22aef6cacd21`
- **source:** onboarding
- **slug:** `b-b-dell-artista-artena`
- **città:** Artena
- **indirizzo:** Via Giuseppe Verdi, 12, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-artista-artena
- **sito:** http://www.bbdellartista.it/
- **Google Maps:** https://maps.google.com/?cid=13778365261085844043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-artista-artena.it.html

### 14. B&B Relais Il Monaco
- **id:** `fd3907c0-a338-46e2-b8c9-c827e39dbb25`
- **source:** onboarding
- **slug:** `b-b-relais-il-monaco-artena`
- **città:** Artena
- **indirizzo:** Via Monaco, 1, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-il-monaco-artena
- **sito:** https://www.facebook.com/profile.php?id=100031224413543
- **Google Maps:** https://maps.google.com/?cid=18420901925897430431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-il-monaco-artena.it.html

### 15. B&B Rupe Antica di Enrica Latini
- **id:** `43babdb1-6a3d-42b5-8452-8c417027769c`
- **source:** onboarding
- **slug:** `b-b-rupe-antica-di-enrica-latini-artena`
- **città:** Artena
- **indirizzo:** Via Rupe, 27, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rupe-antica-di-enrica-latini-artena
- **sito:** https://bb-rupe-antica-di-enrica-latini.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1794886669108339820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rupe-antica-di-enrica-latini-artena.it.html

### 16. Borgo Castello Sidra
- **id:** `a443da33-395c-4b26-9a7d-5bc2ce15a3ce`
- **source:** onboarding
- **slug:** `borgo-castello-sidra-artena`
- **città:** Artena
- **indirizzo:** Via Giulianello, 345, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-castello-sidra-artena
- **sito:** https://www.booking.com/Share-1eUb2KI
- **Google Maps:** https://maps.google.com/?cid=11579595684788049677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-castello-sidra-artena.it.html

### 17. HOST'n GO
- **id:** `e53a5d52-1883-4b3a-b7dc-594f6aea4e4e`
- **source:** onboarding
- **slug:** `host-n-go-artena`
- **città:** Artena
- **indirizzo:** Via delle Melazze, 4, 00034 Colleferro Scalo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/host-n-go-artena
- **sito:** http://www.hostngocolleferro.it/
- **Google Maps:** https://maps.google.com/?cid=17642947791413807989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/host-n-go-artena.it.html

### 18. Hotel degli Amici
- **id:** `d462c9ad-1035-460c-9860-42b82640a447`
- **source:** onboarding
- **slug:** `hotel-degli-amici-artena`
- **città:** Artena
- **indirizzo:** Via Latina, 106, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-degli-amici-artena
- **sito:** https://www.hoteldegliamici.com/
- **Google Maps:** https://maps.google.com/?cid=2780553386123181537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-degli-amici-artena.it.html

### 19. Il Faggio 17 B&B Artena
- **id:** `c7bd60a0-2ada-47ba-a700-fcd934b8a675`
- **source:** onboarding
- **slug:** `il-faggio-17-b-b-artena-artena`
- **città:** Artena
- **indirizzo:** Via Colle del faggio17, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-faggio-17-b-b-artena-artena
- **sito:** http://il-faggio-17.org.es/
- **Google Maps:** https://maps.google.com/?cid=10543629346651037208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-faggio-17-b-b-artena-artena.it.html

### 20. Ristorante Albergo Ciacitto
- **id:** `978abf88-c420-410e-a413-5caf13eaa089`
- **source:** onboarding
- **slug:** `ristorante-albergo-ciacitto-artena`
- **città:** Artena
- **indirizzo:** Via Pozzo Nuovo, 17, 00031 Artena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-ciacitto-artena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10603113110296585226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-ciacitto-artena.it.html

### 21. Albergo Legazzuolo
- **id:** `c8a5b3f5-d0f1-4f73-9ed3-06351b91f016`
- **source:** onboarding
- **slug:** `albergo-legazzuolo-artogne`
- **città:** Artogne
- **indirizzo:** Via Legazzuolo di Montecampione, 1, 25050 Artogne BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-legazzuolo-artogne
- **sito:** http://www.albergolegazzuolo.it/
- **Google Maps:** https://maps.google.com/?cid=553895402143555379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-legazzuolo-artogne.it.html

### 22. B&B Le Pateghe
- **id:** `8873c8ed-6c9f-44dd-a363-b4fec0760d53`
- **source:** onboarding
- **slug:** `b-b-le-pateghe-artogne`
- **città:** Artogne
- **indirizzo:** V. Plan di Montecampione, 90, 25040 Artogne BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-pateghe-artogne
- **sito:** http://www.lepateghe.it/
- **Google Maps:** https://maps.google.com/?cid=18339629755470941197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-pateghe-artogne.it.html

### 23. B&B Montecampione
- **id:** `0a8206e4-62f0-47cf-8290-d1759fd74b30`
- **source:** onboarding
- **slug:** `b-b-montecampione-artogne`
- **città:** Artogne
- **indirizzo:** V. Plan di Montecampione, 74, 25040 Artogne BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-montecampione-artogne
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18097988579403719512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-montecampione-artogne.it.html

### 24. B&B Au Chateau Blanc
- **id:** `a4355ace-39a6-46d8-a436-e60cc722ec7c`
- **source:** onboarding
- **slug:** `b-b-au-chateau-blanc-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 22, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-au-chateau-blanc-arvier
- **sito:** http://www.auchateaublanc.it/
- **Google Maps:** https://maps.google.com/?cid=961213119677067597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-au-chateau-blanc-arvier.it.html

### 25. B&B Le coeur de Rochefort
- **id:** `c9fe493b-52b7-4ac2-8c14-1f1a8905666d`
- **source:** onboarding
- **slug:** `b-b-le-coeur-de-rochefort-arvier`
- **città:** Arvier
- **indirizzo:** Frazione Rochefort, 22, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-coeur-de-rochefort-arvier
- **sito:** https://bb-le-coeur-de-rochefort.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=5994520416100465988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-coeur-de-rochefort-arvier.it.html

### 26. Beau Séjour Sarre
- **id:** `2bec49fe-4f9c-4462-bb20-d0219dc9ede5`
- **source:** onboarding
- **slug:** `beau-sejour-sarre-arvier`
- **città:** Arvier
- **indirizzo:** Localita' Arensod, 5, Frazione Arensod, 4, 11010 Montan-angelin-arensod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beau-sejour-sarre-arvier
- **sito:** https://www.booking.com/hotel/it/beau-sejour-sarre.it.html
- **Google Maps:** https://maps.google.com/?cid=17384570612653169138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beau-sejour-sarre-arvier.it.html

### 27. Hôtel Beau Séjour
- **id:** `9f57f59a-975f-4d9e-a544-1cf0643fd975`
- **source:** onboarding
- **slug:** `hotel-beau-sejour-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 114, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-beau-sejour-arvier
- **sito:** http://www.beausejourhotel.com/
- **Google Maps:** https://maps.google.com/?cid=16970024564969921149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-beau-sejour-arvier.it.html

### 28. Hotel Col Du Mont
- **id:** `846fb31a-093a-4448-a9a6-05b5c47a1402`
- **source:** onboarding
- **slug:** `hotel-col-du-mont-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 74, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-col-du-mont-arvier
- **sito:** http://www.hotelcoldumont.com/
- **Google Maps:** https://maps.google.com/?cid=6121687573756528933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-col-du-mont-arvier.it.html

### 29. Hotel Le Clou
- **id:** `adf2371a-1e3a-4361-8e0f-37d5aabf78af`
- **source:** onboarding
- **slug:** `hotel-le-clou-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 26, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-clou-arvier
- **sito:** http://www.hotelleclou.com/
- **Google Maps:** https://maps.google.com/?cid=16846653940318211700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-clou-arvier.it.html

### 30. Hotel Ristorante Paramont
- **id:** `4f1b81ad-2ec4-421a-85b3-3feb84603abb`
- **source:** onboarding
- **slug:** `hotel-ristorante-paramont-arvier`
- **città:** Arvier
- **indirizzo:** Frazione Planaval, 1, 11011 Planaval AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-paramont-arvier
- **sito:** http://www.paramonthotelristorante.com/
- **Google Maps:** https://maps.google.com/?cid=13401365187687076628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-paramont-arvier.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
