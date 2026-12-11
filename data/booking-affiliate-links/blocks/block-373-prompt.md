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

## Batch 373 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Virgula
- **id:** `b6805e35-20cf-4551-ac8c-8e86498317c5`
- **source:** onboarding
- **slug:** `b-b-virgula-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Carlo Pascal, 1, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-virgula-cuneo
- **sito:** http://www.virgulabb.it/
- **Google Maps:** https://maps.google.com/?cid=1520628758049064151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-virgula-cuneo.it.html

### 2. Clarín Rooms
- **id:** `3f4e3c0f-ded0-46c7-a734-a34ed8b3676d`
- **source:** onboarding
- **slug:** `clarin-rooms-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Mellana, 5, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clarin-rooms-cuneo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1783555141587512942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clarin-rooms-cuneo.it.html

### 3. Cuneo Guest House
- **id:** `9c696fee-2593-4421-b220-e68cf5bed4cb`
- **source:** onboarding
- **slug:** `cuneo-guest-house-cuneo`
- **città:** Cuneo
- **indirizzo:** Corso Giovanni Giolitti, 34, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cuneo-guest-house-cuneo
- **sito:** https://www.cuneoguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=14824904643937637605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cuneo-guest-house-cuneo.it.html

### 4. Eremes Rooms & Apartments
- **id:** `27f83f02-3488-4922-85d1-887baecbc5c1`
- **source:** onboarding
- **slug:** `eremes-rooms-apartments-carr`
- **città:** Cuneo
- **indirizzo:** V. Spinetta, 29, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eremes-rooms-apartments-carr
- **sito:** https://www.eremes.it/
- **Google Maps:** https://maps.google.com/?cid=10173963856205973545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eremes-rooms-apartments-carr.it.html

### 5. Hotel Ligure
- **id:** `c8d39b0d-4169-48fa-bc4a-a47f77d22161`
- **source:** onboarding
- **slug:** `hotel-ligure-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Savigliano, 11, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ligure-cuneo
- **sito:** http://www.ligurehotel.com/
- **Google Maps:** https://maps.google.com/?cid=5434442338474389802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ligure-cuneo.it.html

### 6. Hotel Torrismondi
- **id:** `91beacd1-5023-4eef-a620-be9a43e90a1a`
- **source:** onboarding
- **slug:** `hotel-torrismondi-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Michele Coppino, 33, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torrismondi-cuneo
- **sito:** https://www.hoteltorrismondi.it/
- **Google Maps:** https://maps.google.com/?cid=11646071324738604921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torrismondi-cuneo.it.html

### 7. Hotel Victoria
- **id:** `2abb98bb-b39e-4f20-91d6-117cd5776a47`
- **source:** onboarding
- **slug:** `hotel-victoria-carr`
- **città:** Cuneo
- **indirizzo:** Via Antonio Meucci, 36, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-carr
- **sito:** http://www.hotelvictoriacuneo.it/
- **Google Maps:** https://maps.google.com/?cid=5657171323324545485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-carr.it.html

### 8. Il Sartù
- **id:** `7f3a9f2b-e191-493a-b625-df4d7ae687b2`
- **source:** onboarding
- **slug:** `il-sartu-cuneo`
- **città:** Cuneo
- **indirizzo:** Frazione Rossi, 43, 12060 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sartu-cuneo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16646562705066343099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sartu-cuneo.it.html

### 9. La Locanda del Bistrot dei Vinai
- **id:** `6feafc1b-2545-495f-8e9a-59867a3c1362`
- **source:** onboarding
- **slug:** `la-locanda-del-bistrot-dei-vinai-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Vittorio Amedeo Secondo, 11, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-bistrot-dei-vinai-cuneo
- **sito:** http://albistrotdeivinai.it/le-camere/
- **Google Maps:** https://maps.google.com/?cid=2337378271927267505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-bistrot-dei-vinai-cuneo.it.html

### 10. Maison Otto
- **id:** `aba9551e-03ab-4361-97b9-3fcdf6777235`
- **source:** onboarding
- **slug:** `maison-otto-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Umberto I 67, Bossolasco 12060, Cuneo, 12060 Bossolasco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-otto-cuneo
- **sito:** http://www.maisonotto.it/
- **Google Maps:** https://maps.google.com/?cid=9599358444733735309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-otto-cuneo.it.html

### 11. Senza Fretta Osteria con Camere
- **id:** `cd268cf7-bd3b-4e0a-aada-86d63a325763`
- **source:** onboarding
- **slug:** `senza-fretta-osteria-con-camere-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Dronero, 3bis, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/senza-fretta-osteria-con-camere-cuneo
- **sito:** http://osteriasenzafretta.it/
- **Google Maps:** https://maps.google.com/?cid=12898993068975374927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/senza-fretta-osteria-con-camere-cuneo.it.html

### 12. Villa Polercia
- **id:** `4b2094c1-8e5e-46c2-8af3-b65a6d75e476`
- **source:** onboarding
- **slug:** `villa-polercia-cupello`
- **città:** Cupello
- **indirizzo:** Contrada Polercia, 4, 66051 Cupello CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-polercia-cupello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16409465975875899748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-polercia-cupello.it.html

### 13. Country house Una
- **id:** `7efa27db-99d8-4b8d-9284-6e5e05cf7376`
- **source:** onboarding
- **slug:** `country-house-una-cupra-marittima`
- **città:** Cupra Marittima
- **indirizzo:** Contrada Sant'Andrea, 66, 63064 Cupra Marittima AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-una-cupra-marittima
- **sito:** http://www.countryhouseuna.com/
- **Google Maps:** https://maps.google.com/?cid=13518860702685196412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-una-cupra-marittima.it.html

### 14. Capuccina Agriturismo
- **id:** `4d480bcc-4b56-4bf2-a259-a941a52af805`
- **source:** onboarding
- **slug:** `capuccina-agriturismo-bernate-ticino`
- **città:** Cureggio
- **indirizzo:** Str. Capuccina, 7, 28060 Cureggio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capuccina-agriturismo-bernate-ticino
- **sito:** http://www.lacapuccina.it/
- **Google Maps:** https://maps.google.com/?cid=4205891923457134317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capuccina-agriturismo-bernate-ticino.it.html

### 15. Foresteria Al Campanile
- **id:** `a73c69c4-5966-4655-affa-2b6cc6032e77`
- **source:** onboarding
- **slug:** `foresteria-al-campanile-curiglia-con-monteviasco`
- **città:** Curiglia con Monteviasco
- **indirizzo:** Via dei Caduti Piazza della Chiesa, 21010 Curiglia con Monteviasco VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-al-campanile-curiglia-con-monteviasco
- **sito:** https://www.foresteriaalcampanile.it/
- **Google Maps:** https://maps.google.com/?cid=16741829610002945753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-al-campanile-curiglia-con-monteviasco.it.html

### 16. Agriturismo Bardari
- **id:** `244849f3-66b8-4ed4-8972-7cae36fbbf5c`
- **source:** onboarding
- **slug:** `agriturismo-bardari-capistrano`
- **città:** Curinga
- **indirizzo:** Contrada Trunchi, 88022 Curinga CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bardari-capistrano
- **sito:** https://www.agriturismobardari.it/
- **Google Maps:** https://maps.google.com/?cid=11191640916751770280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bardari-capistrano.it.html

### 17. AGRIALLOGGI LAPALAZZINA
- **id:** `84ed27fd-5b0f-4f2e-8ee6-4a51bde4a45e`
- **source:** onboarding
- **slug:** `agrialloggi-lapalazzina-curtarolo`
- **città:** Curtarolo
- **indirizzo:** Via Vittorio Veneto, 72, 35010 Curtarolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrialloggi-lapalazzina-curtarolo
- **sito:** http://www.agrialloggilapalazzina.it/
- **Google Maps:** https://maps.google.com/?cid=11481261840270204259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrialloggi-lapalazzina-curtarolo.it.html

### 18. Al calypso
- **id:** `dcdff22f-115d-4e98-8c82-e31f59510390`
- **source:** onboarding
- **slug:** `al-calypso-curtatone`
- **città:** Curtatone
- **indirizzo:** Via Governolo, 11, 46010 Curtatone MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-calypso-curtatone
- **sito:** https://al-calypso.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=10110261404496549155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-calypso-curtatone.it.html

### 19. Locanda Al Milanino
- **id:** `6e659d30-440d-4b3b-8d7e-4ccc7d1fd2b9`
- **source:** onboarding
- **slug:** `locanda-al-milanino-bovisio-masciago`
- **città:** Cusano Milanino
- **indirizzo:** Via Ginestra, 2, 20095 Cusano Milanino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-milanino-bovisio-masciago
- **sito:** https://www.booking.com/hotel/it/locanda-al-milanino-cusano-milanino.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=18437490883154670819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-milanino-bovisio-masciago.it.html

### 20. Ristorante Albergo Pierino Di Stracchi Daniela
- **id:** `05a3af0c-dcd7-4f76-8008-bb24af46b47d`
- **source:** onboarding
- **slug:** `ristorante-albergo-pierino-di-stracchi-daniela-cusio`
- **città:** Cusio
- **indirizzo:** Via Roma, 16, 24010 Cusio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-pierino-di-stracchi-daniela-cusio
- **sito:** https://ristorante-albergo-pierino-di-stracchi-daniela.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=8240043489872115138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-pierino-di-stracchi-daniela-cusio.it.html

### 21. B&B Aurora Custonaci- Bed & Breakfast Custonaci
- **id:** `46838ca9-3ee0-4aaf-84fb-08ba884ba597`
- **source:** onboarding
- **slug:** `b-b-aurora-custonaci-bed-breakfast-custonaci-custonaci`
- **città:** Custonaci
- **indirizzo:** Via la Spezia, 3, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aurora-custonaci-bed-breakfast-custonaci-custonaci
- **sito:** http://aurorabeb.it/
- **Google Maps:** https://maps.google.com/?cid=17168563513620690984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aurora-custonaci-bed-breakfast-custonaci-custonaci.it.html

### 22. B&B Castiglione Custonaci
- **id:** `b4d43612-c593-4589-a6d8-1344b11c75b2`
- **source:** onboarding
- **slug:** `b-b-castiglione-custonaci-custonaci`
- **città:** Custonaci
- **indirizzo:** piano terra, Via Piemonte, 4, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castiglione-custonaci-custonaci
- **sito:** http://www.bbcastiglione-custonaci.it/
- **Google Maps:** https://maps.google.com/?cid=4170795048540590925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castiglione-custonaci-custonaci.it.html

### 23. B&B Coppola - San Vito Lo Capo
- **id:** `94f8be59-c91f-465d-a501-ed803b0662fe`
- **source:** onboarding
- **slug:** `b-b-coppola-san-vito-lo-capo-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Amba Alagi, 23, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-coppola-san-vito-lo-capo-custonaci
- **sito:** https://www.bbcoppola.com/
- **Google Maps:** https://maps.google.com/?cid=11218213981998399967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-coppola-san-vito-lo-capo-custonaci.it.html

### 24. B&B La Dimora di Pepè
- **id:** `03c1bcb4-f982-47ed-85c7-a4ed95813d64`
- **source:** onboarding
- **slug:** `b-b-la-dimora-di-pepe-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Regina Margherita, 37, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-di-pepe-custonaci
- **sito:** https://www.ladimoradipepe.it/
- **Google Maps:** https://maps.google.com/?cid=15859259847290497137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-di-pepe-custonaci.it.html

### 25. B&B LA MIA ISOLA
- **id:** `25811f78-05f6-4760-a776-ea1c3dd7efe7`
- **source:** onboarding
- **slug:** `b-b-la-mia-isola-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Amba Alagi, 157, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mia-isola-custonaci
- **sito:** http://www.lamiaisola.net/
- **Google Maps:** https://maps.google.com/?cid=17487266714232776082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mia-isola-custonaci.it.html

### 26. B&B Oasi nel Deserto
- **id:** `e70ebc9a-a6ec-4209-b2aa-4fe2936ad5fd`
- **source:** onboarding
- **slug:** `b-b-oasi-nel-deserto-custonaci`
- **città:** Custonaci
- **indirizzo:** Traversa di, Via Purgatorio, 14, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-nel-deserto-custonaci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15707164453726292578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-nel-deserto-custonaci.it.html

### 27. B&B Olea
- **id:** `f9b56cb2-a544-4632-bcab-305af77b9bf6`
- **source:** onboarding
- **slug:** `b-b-olea-custonaci`
- **città:** Custonaci
- **indirizzo:** Viale C. Colombo, 297, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-olea-custonaci
- **sito:** http://bebolea.it/
- **Google Maps:** https://maps.google.com/?cid=4573945099976510264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-olea-custonaci.it.html

### 28. Cala Buguto Hotel Ristorante
- **id:** `3ea14a6a-8c1d-4515-ae94-df6069042782`
- **source:** onboarding
- **slug:** `cala-buguto-hotel-ristorante-custonaci`
- **città:** Custonaci
- **indirizzo:** Via D/1, 23, 91015 Scurati TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cala-buguto-hotel-ristorante-custonaci
- **sito:** https://www.calabugutohotel.com/
- **Google Maps:** https://maps.google.com/?cid=108485718444236535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cala-buguto-hotel-ristorante-custonaci.it.html

### 29. Catarin
- **id:** `729d860c-daee-40a8-bf94-57d1342198a7`
- **source:** onboarding
- **slug:** `catarin-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Don Bartolo, 37, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/catarin-custonaci
- **sito:** http://www.catarin.it/
- **Google Maps:** https://maps.google.com/?cid=16973069031184308446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/catarin-custonaci.it.html

### 30. Dolce Siesta camere
- **id:** `0fbb1a12-bf41-4b38-bdb6-0dc81f93f888`
- **source:** onboarding
- **slug:** `dolce-siesta-camere-custonaci`
- **città:** Custonaci
- **indirizzo:** Viale C. Colombo, 184, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-siesta-camere-custonaci
- **sito:** http://www.dolcesiesta.it/
- **Google Maps:** https://maps.google.com/?cid=8178624779021163909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-siesta-camere-custonaci.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
