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

## Batch 389 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Bruni Snc - Ristorante Bar Tabacchi
- **id:** `c7051687-e16d-483b-8147-383bd9395feb`
- **source:** onboarding
- **slug:** `hotel-bruni-snc-ristorante-bar-tabacchi-figline-vegliaturo`
- **città:** Figline Vegliaturo
- **indirizzo:** V. Piano Lago, 23, 87050 Figline Vegliaturo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bruni-snc-ristorante-bar-tabacchi-figline-vegliaturo
- **sito:** http://anpacosenza.it/
- **Google Maps:** https://maps.google.com/?cid=10119608708893986446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bruni-snc-ristorante-bar-tabacchi-figline-vegliaturo.it.html

### 2. Hotel Castelmonardo
- **id:** `9dc573bd-aa9f-47fb-bf69-86cfbba3903a`
- **source:** onboarding
- **slug:** `hotel-castelmonardo-filadelfia`
- **città:** Filadelfia
- **indirizzo:** Via 4 Novembre, 144, 89814 Filadelfia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castelmonardo-filadelfia
- **sito:** https://hotelcastelmonardo.it/
- **Google Maps:** https://maps.google.com/?cid=13879823961776466969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castelmonardo-filadelfia.it.html

### 3. Residenza Antico Borgo
- **id:** `e3f4977b-aa0b-48bb-bbbc-b97cffa5dccc`
- **source:** onboarding
- **slug:** `residenza-antico-borgo-filadelfia`
- **città:** Filadelfia
- **indirizzo:** Via B. Maiolo, 30, 89814 Filadelfia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-antico-borgo-filadelfia
- **sito:** https://residenza-antico-borgo.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4224868965534575218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-antico-borgo-filadelfia.it.html

### 4. La locanda della Torre
- **id:** `ff508935-b7b5-467c-8f52-fa015880d7be`
- **source:** onboarding
- **slug:** `la-locanda-della-torre-bellinzago-lombardo`
- **città:** Filago
- **indirizzo:** Via Vittorio Emanuele, 9, 24040 Filago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-della-torre-bellinzago-lombardo
- **sito:** http://www.locandadellatorre.it/
- **Google Maps:** https://maps.google.com/?cid=16778424399040495682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-della-torre-bellinzago-lombardo.it.html

### 5. Hotel Podere Conti
- **id:** `b2afa294-8b3d-4647-83a7-1714699eb913`
- **source:** onboarding
- **slug:** `hotel-podere-conti-filattiera`
- **città:** Filattiera
- **indirizzo:** Via Dobbiana Macerie, 3, 54023 Filattiera MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-podere-conti-filattiera
- **sito:** http://www.podereconti.com/
- **Google Maps:** https://maps.google.com/?cid=14579053433190834288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-podere-conti-filattiera.it.html

### 6. B&B Dimora Rossipinti
- **id:** `f35fbcfe-accc-41bf-92bc-a320bfc1ecf3`
- **source:** onboarding
- **slug:** `b-b-dimora-rossipinti-filetto`
- **città:** Filetto
- **indirizzo:** Contrada Calvario, 37, 66030 Filetto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-rossipinti-filetto
- **sito:** http://dimora-rossipinti.org.es/
- **Google Maps:** https://maps.google.com/?cid=9090354933296315697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-rossipinti-filetto.it.html

### 7. B&B Luna & Stelle
- **id:** `ea9c220b-4b1d-4f9c-9f20-60cfd62a0ecd`
- **source:** onboarding
- **slug:** `b-b-luna-stelle-bagnone`
- **città:** Filetto
- **indirizzo:** Piazza Immacolata, 13, 54028 Filetto MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-stelle-bagnone
- **sito:** https://lunaestellebb.it/
- **Google Maps:** https://maps.google.com/?cid=16899157605566103006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-stelle-bagnone.it.html

### 8. Gran Sasso Letizia B&B
- **id:** `977cd85f-a349-492b-ac98-6d03ea4508fc`
- **source:** onboarding
- **slug:** `gran-sasso-letizia-b-b-barisciano`
- **città:** Filetto
- **indirizzo:** Via delle Aie, 8, 67100 Filetto AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gran-sasso-letizia-b-b-barisciano
- **sito:** http://beb.it/gransassoletiziabb
- **Google Maps:** https://maps.google.com/?cid=7924689202349292671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gran-sasso-letizia-b-b-barisciano.it.html

### 9. B&B La Pigna
- **id:** `7535e653-7f2c-4ca4-a753-e1a88554db67`
- **source:** onboarding
- **slug:** `b-b-la-pigna-filiano`
- **città:** Filiano
- **indirizzo:** Via Carabiniere Giovanni Ferullo, 85020 Filiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pigna-filiano
- **sito:** http://bblapigna.it/
- **Google Maps:** https://maps.google.com/?cid=17263900028605384548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pigna-filiano.it.html

### 10. B&B Tra I Castelli
- **id:** `c897d885-8ba7-4102-a3ec-d3fc68b4c8f7`
- **source:** onboarding
- **slug:** `b-b-tra-i-castelli-filiano`
- **città:** Filiano
- **indirizzo:** Fraz. Dragonetti via, Largo Pitagora, 2, 85020 Filiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tra-i-castelli-filiano
- **sito:** https://www.traicastelli.it/
- **Google Maps:** https://maps.google.com/?cid=8418036519324515083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tra-i-castelli-filiano.it.html

### 11. Le pitture casa di campagna
- **id:** `c44eb49f-df2c-448a-ac3b-89c0a7a787d8`
- **source:** onboarding
- **slug:** `le-pitture-casa-di-campagna-filiano`
- **città:** Filiano
- **indirizzo:** Contrada carpini 19, 85020 Filiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pitture-casa-di-campagna-filiano
- **sito:** https://lepitture.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=15156510019311395754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pitture-casa-di-campagna-filiano.it.html

### 12. VILLA MARTINA PIA B&B
- **id:** `d8cdac94-982c-4d76-8df6-86d99ab7692a`
- **source:** onboarding
- **slug:** `villa-martina-pia-b-b-filiano`
- **città:** Filiano
- **indirizzo:** contrada Palladino, 8, 85020 Filiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-martina-pia-b-b-filiano
- **sito:** https://www.villamartinapia.com/
- **Google Maps:** https://maps.google.com/?cid=11904588028824868989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-martina-pia-b-b-filiano.it.html

### 13. Villa Ulivi - Bubble Glamping - B&B
- **id:** `aa0d80bb-0f1a-4f2f-bd9c-75e020160ef0`
- **source:** onboarding
- **slug:** `villa-ulivi-bubble-glamping-b-b-filiano`
- **città:** Filiano
- **indirizzo:** contrada carciuso 2, 85020 Filiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ulivi-bubble-glamping-b-b-filiano
- **sito:** http://villaulivi-bb-bubbleroom.it/
- **Google Maps:** https://maps.google.com/?cid=13081462028550973105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ulivi-bubble-glamping-b-b-filiano.it.html

### 14. Hotel Le Ginestre
- **id:** `bd44bba1-c329-4b55-b7fc-66a6eeebc5e2`
- **source:** onboarding
- **slug:** `hotel-le-ginestre-capriati-a-volturno`
- **città:** Filignano
- **indirizzo:** Via Milano, 86074 Filignano IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-ginestre-capriati-a-volturno
- **sito:** https://hotel-le-ginestre.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=4929174831400563585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-ginestre-capriati-a-volturno.it.html

### 15. Agriturismo - Il canto delle Rane
- **id:** `0648856c-a367-4f24-a05b-26c8d30159d9`
- **source:** onboarding
- **slug:** `agriturismo-il-canto-delle-rane-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Calice, 17, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-canto-delle-rane-finale-ligure
- **sito:** https://www.ilcantodellerane.it/
- **Google Maps:** https://maps.google.com/?cid=8509341004189036231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-canto-delle-rane-finale-ligure.it.html

### 16. Agriturismo San Sebastiano
- **id:** `91a6a4ed-95aa-459b-a9dd-db31cb6b925c`
- **source:** onboarding
- **slug:** `agriturismo-san-sebastiano-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Don Mario Scarrone, 3, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-sebastiano-finale-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16948432535159060247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-sebastiano-finale-ligure.it.html

### 17. Antico Pozzo Bistrot
- **id:** `29395aa9-7f59-46a8-b9dc-c2498177e514`
- **source:** onboarding
- **slug:** `antico-pozzo-bistrot-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Piazza S. Biagio, 8, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-pozzo-bistrot-finale-ligure
- **sito:** https://walkinto.in/tour/bkbL2iFpoM-1x-Lhotpsz
- **Google Maps:** https://maps.google.com/?cid=7044578009961172591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-pozzo-bistrot-finale-ligure.it.html

### 18. Freeride Outdoor Village - Finale Ligure
- **id:** `1bb8a7b2-f897-4df6-84bd-6baf95af4808`
- **source:** onboarding
- **slug:** `freeride-outdoor-village-finale-ligure-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Calice, 15 B, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/freeride-outdoor-village-finale-ligure-finale-ligure
- **sito:** http://www.finalefreerideoutdoorvillage.com/
- **Google Maps:** https://maps.google.com/?cid=18288863557890980130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/freeride-outdoor-village-finale-ligure-finale-ligure.it.html

### 19. Hotel Giardino delle Rose
- **id:** `08504c40-2b47-4f6a-a9ea-22ff2da15788`
- **source:** onboarding
- **slug:** `hotel-giardino-delle-rose-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via S. Francesco, 2, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-delle-rose-finale-ligure
- **sito:** https://swite.com/hotelgiardinodellerose
- **Google Maps:** https://maps.google.com/?cid=13732458129584479849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-delle-rose-finale-ligure.it.html

### 20. Hotel Victoria
- **id:** `649d8345-0ce3-4b45-96b0-4551e632ce80`
- **source:** onboarding
- **slug:** `hotel-victoria-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via S. Francesco, 5, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-finale-ligure
- **sito:** https://www.hotelvictorialiguria.it/
- **Google Maps:** https://maps.google.com/?cid=10322745575532724868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-finale-ligure.it.html

### 21. I Lamoi
- **id:** `fa4aa0ad-45d7-4063-96df-3a755800df8a`
- **source:** onboarding
- **slug:** `i-lamoi-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via della Pineta, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-lamoi-finale-ligure
- **sito:** http://www.ilamoi.it/
- **Google Maps:** https://maps.google.com/?cid=11130034204324750033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-lamoi-finale-ligure.it.html

### 22. La Contessa
- **id:** `79663e75-5008-4042-9e2f-05057820c566`
- **source:** onboarding
- **slug:** `la-contessa-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Don Mario Scarrone, 33, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-contessa-finale-ligure
- **sito:** http://www.lacontessafinaleligure.it/
- **Google Maps:** https://maps.google.com/?cid=4866332298204839051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-contessa-finale-ligure.it.html

### 23. La Rocca di Perti
- **id:** `22ed9389-f239-4047-8c99-9e412bc79422`
- **source:** onboarding
- **slug:** `la-rocca-di-perti-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Loc. Chiazzari, 3, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-di-perti-finale-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5219885024053028657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-di-perti-finale-ligure.it.html

### 24. Oasi
- **id:** `dd5ff27a-10cf-43ab-a450-655605ee06c0`
- **source:** onboarding
- **slug:** `oasi-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Generale Stefano Cagna, 25, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-finale-ligure
- **sito:** https://albergooasi.it/
- **Google Maps:** https://maps.google.com/?cid=18258828455911048151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-finale-ligure.it.html

### 25. Sotto la Rocca
- **id:** `c1f44f4e-6671-4673-817c-4005e9fe9e14`
- **source:** onboarding
- **slug:** `sotto-la-rocca-finale-ligure`
- **città:** Finale Ligure
- **indirizzo:** Via Calice, 206, 17024 Finale Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-la-rocca-finale-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6954719701719728780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-la-rocca-finale-ligure.it.html

### 26. Hotel Libia
- **id:** `7796488a-89e3-4a3a-8fc3-7e550f531d48`
- **source:** onboarding
- **slug:** `hotel-libia-fino-del-monte`
- **città:** Fino del Monte
- **indirizzo:** Via da Fin, 15, 24020 Fino del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-libia-fino-del-monte
- **sito:** https://www.hotellibia.it/
- **Google Maps:** https://maps.google.com/?cid=14630965276117358779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-libia-fino-del-monte.it.html

### 27. Hotel Ristorante Garden
- **id:** `fae61149-130e-41c9-951a-16fe4e2ae982`
- **source:** onboarding
- **slug:** `hotel-ristorante-garden-fino-del-monte`
- **città:** Fino del Monte
- **indirizzo:** Via Papa Giovanni XXIII, 1, 24020 Fino del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-garden-fino-del-monte
- **sito:** https://gardenhotelristorante.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=16065721019551074851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-garden-fino-del-monte.it.html

### 28. Foresteria La Torretta
- **id:** `4468add5-f001-41cf-a702-c5ff0be93f5b`
- **source:** onboarding
- **slug:** `foresteria-la-torretta-fino-mornasco`
- **città:** Fino Mornasco
- **indirizzo:** Piazza Concordia, 2, 22073 Fino Mornasco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-la-torretta-fino-mornasco
- **sito:** https://www.foresterialatorretta.it/
- **Google Maps:** https://maps.google.com/?cid=749933821496248198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-la-torretta-fino-mornasco.it.html

### 29. Il Nespolo Del Nonno
- **id:** `3a00bd2b-f30c-4616-91ff-c161e2c4b6a5`
- **source:** onboarding
- **slug:** `il-nespolo-del-nonno-fino-mornasco`
- **città:** Fino Mornasco
- **indirizzo:** Via Andrate Vecchia, 26, 22073 Fino Mornasco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nespolo-del-nonno-fino-mornasco
- **sito:** https://il-nespolo-del-nonno.loveitalia.top/
- **Google Maps:** https://maps.google.com/?cid=12595447816417535479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nespolo-del-nonno-fino-mornasco.it.html

### 30. Agriturismo Battibue
- **id:** `1455239c-396a-4fa0-89ee-05156311776f`
- **source:** onboarding
- **slug:** `agriturismo-battibue-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Via Battibue Localita Baselicaduce, 278, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-battibue-fiorenzuola-d-arda
- **sito:** http://www.battibue.it/
- **Google Maps:** https://maps.google.com/?cid=16910169499684094823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-battibue-fiorenzuola-d-arda.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
