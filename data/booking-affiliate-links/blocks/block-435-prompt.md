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

## Batch 435 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. The Regency Hotel
- **id:** `656c02b2-dd89-43c5-8d84-2a951505e287`
- **source:** onboarding
- **slug:** `the-regency-hotel-lissone`
- **città:** Lissone
- **indirizzo:** V.le Valassina, 230, 20851 Lissone MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-regency-hotel-lissone
- **sito:** http://www.hotelregency.it/
- **Google Maps:** https://maps.google.com/?cid=16995126750540942098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-regency-hotel-lissone.it.html

### 2. Antica Osteria La Colombara
- **id:** `0b03c19f-fa61-4367-afab-c1d185f3a9fb`
- **source:** onboarding
- **slug:** `antica-osteria-la-colombara-livorno-ferraris`
- **città:** Livorno Ferraris
- **indirizzo:** SP7, 5, 13046 Livorno Ferraris VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-osteria-la-colombara-livorno-ferraris
- **sito:** https://www.booking.com/hotel/it/antica-osteria-la-colombara.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=15794159948417961123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-osteria-la-colombara-livorno-ferraris.it.html

### 3. Osteria La Colombara
- **id:** `6385368a-fe2d-48f1-81a4-f0d97ce5b4fc`
- **source:** onboarding
- **slug:** `osteria-la-colombara-livorno-ferraris`
- **città:** Livorno Ferraris
- **indirizzo:** Cascina Michelina, 1 - Colombara, SP7, 5, 13046 Livorno Ferraris VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-la-colombara-livorno-ferraris
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5425843828727834419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-la-colombara-livorno-ferraris.it.html

### 4. La Suite Negli Orti
- **id:** `2458073e-c5ff-47e6-a135-6fca5b906bba`
- **source:** onboarding
- **slug:** `la-suite-negli-orti-lizzanello`
- **città:** Lizzanello
- **indirizzo:** Via Case Sparse Li Mori, 73023 Lizzanello LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-suite-negli-orti-lizzanello
- **sito:** http://www.lasuitenegliorti.it/
- **Google Maps:** https://maps.google.com/?cid=8329365570346192192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-suite-negli-orti-lizzanello.it.html

### 5. Li Mori Rooms
- **id:** `d1e0e0d7-afd4-4cda-993c-72f357507d60`
- **source:** onboarding
- **slug:** `li-mori-rooms-lizzanello`
- **città:** Lizzanello
- **indirizzo:** Via Case Sparse Li Mori, snc, 73023 Lizzanello LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/li-mori-rooms-lizzanello
- **sito:** https://www.booking.com/hotel/it/li-mori-rooms.it.html
- **Google Maps:** https://maps.google.com/?cid=17043583679282917868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/li-mori-rooms-lizzanello.it.html

### 6. B&B Puglia d'Amare
- **id:** `15c9b569-ec55-4143-ae29-52f0c96b8da3`
- **source:** onboarding
- **slug:** `b-b-puglia-d-amare-al`
- **città:** Lizzano
- **indirizzo:** Via Colonna, 23, 74020 Lizzano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-puglia-d-amare-al
- **sito:** http://www.bebpugliadamare.it/
- **Google Maps:** https://maps.google.com/?cid=4842475290961854833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-puglia-d-amare-al.it.html

### 7. Hotel Il Fondaccio
- **id:** `419cac37-009a-492d-8ff2-4906ce3e8a1f`
- **source:** onboarding
- **slug:** `hotel-il-fondaccio-alto-reno-terme`
- **città:** Lizzano
- **indirizzo:** Via Gasperini, 22, 40042 Lizzano In Belvedere BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-fondaccio-alto-reno-terme
- **sito:** https://www.hotelilfondaccio.com/
- **Google Maps:** https://maps.google.com/?cid=12804176005442976883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-fondaccio-alto-reno-terme.it.html

### 8. Ai Pozzi Village
- **id:** `c67b2eab-0d40-47c0-8922-20638f930a8d`
- **source:** onboarding
- **slug:** `ai-pozzi-village-loano`
- **città:** Loano
- **indirizzo:** Via Silvio Amico, 35, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-pozzi-village-loano
- **sito:** http://www.aipozzivillage.com/
- **Google Maps:** https://maps.google.com/?cid=14324734948412542744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-pozzi-village-loano.it.html

### 9. Albergo Excelsior
- **id:** `6b1f195c-355e-4717-9bf5-b7a80ef54e00`
- **source:** onboarding
- **slug:** `albergo-excelsior-loano`
- **città:** Loano
- **indirizzo:** Via Aurelia, 57, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-excelsior-loano
- **sito:** http://www.hotelexcelsiorloano.it/
- **Google Maps:** https://maps.google.com/?cid=11859372983994015943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-excelsior-loano.it.html

### 10. Albergo Villa Lina
- **id:** `0677ae23-8f7e-456f-898c-82beffb1f7b5`
- **source:** onboarding
- **slug:** `albergo-villa-lina-loano`
- **città:** Loano
- **indirizzo:** Corso Europa, 11/13, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-lina-loano
- **sito:** http://www.villalinaloano.it/
- **Google Maps:** https://maps.google.com/?cid=15471146459263791151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-lina-loano.it.html

### 11. B&B La Casa dei Gelsi
- **id:** `267b631e-8971-4d02-ac39-c66a5f8f5a64`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-gelsi-loano`
- **città:** Loano
- **indirizzo:** via Montocchio, 1, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-gelsi-loano
- **sito:** https://beb.it/casadeigelsiloano
- **Google Maps:** https://maps.google.com/?cid=10374347884286297655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-gelsi-loano.it.html

### 12. B&B Nostromo.Loano
- **id:** `9327cc17-0ae2-4eb6-ae5d-07b4ae2d30ea`
- **source:** onboarding
- **slug:** `b-b-nostromo-loano-loano`
- **città:** Loano
- **indirizzo:** Via Giacomo Matteotti, 100, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nostromo-loano-loano
- **sito:** https://www.bed-and-breakfast.it/it/liguria/casa-del-nostromo-loano/21919
- **Google Maps:** https://maps.google.com/?cid=6186810722690868224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nostromo-loano-loano.it.html

### 13. Hotel Claudia
- **id:** `3e9f119c-677a-4d16-b715-c5d4a6b6b5fe`
- **source:** onboarding
- **slug:** `hotel-claudia-loano`
- **città:** Loano
- **indirizzo:** Via Genova, 44, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-claudia-loano
- **sito:** http://www.hotelclaudialoano.it/
- **Google Maps:** https://maps.google.com/?cid=6839363216780802700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-claudia-loano.it.html

### 14. Hotel Concordia
- **id:** `dafea1e6-90eb-473e-8bde-3e10b23a9b4a`
- **source:** onboarding
- **slug:** `hotel-concordia-loano`
- **città:** Loano
- **indirizzo:** Corso Europa, 44, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concordia-loano
- **sito:** http://www.concordialoano.it/
- **Google Maps:** https://maps.google.com/?cid=5662137691794772776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concordia-loano.it.html

### 15. Hotel Garden Lido
- **id:** `f9fbe8f8-c87c-4111-be38-eacad5a79268`
- **source:** onboarding
- **slug:** `hotel-garden-lido-loano`
- **città:** Loano
- **indirizzo:** Lungomare Nazario Sauro, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-lido-loano
- **sito:** http://www.gardenlido.com/
- **Google Maps:** https://maps.google.com/?cid=7991211511228345867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-lido-loano.it.html

### 16. Hotel La Caravella
- **id:** `eb15ddd8-cb28-4faf-ac4d-df7e76a55289`
- **source:** onboarding
- **slug:** `hotel-la-caravella-loano`
- **città:** Loano
- **indirizzo:** Via Aurelia, 315, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-caravella-loano
- **sito:** http://www.hotelcaravella-loano.com/
- **Google Maps:** https://maps.google.com/?cid=14157810771850059107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-caravella-loano.it.html

### 17. La Pergola
- **id:** `87962219-634f-49a2-8df6-01e41dad9b95`
- **source:** onboarding
- **slug:** `la-pergola-loano`
- **città:** Loano
- **indirizzo:** Via Calatafimi, 24, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pergola-loano
- **sito:** https://lapergolaloano.it/
- **Google Maps:** https://maps.google.com/?cid=2291218845905623906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pergola-loano.it.html

### 18. La torretta
- **id:** `ca8b564a-a551-4367-98b7-f3c9fa72f46c`
- **source:** onboarding
- **slug:** `la-torretta-loano`
- **città:** Loano
- **indirizzo:** 16, Via degli Alpini, 16 a/interno 1, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torretta-loano
- **sito:** https://francescorecommends.eu/la-torretta-loano-italy
- **Google Maps:** https://maps.google.com/?cid=8635511277685978738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torretta-loano.it.html

### 19. Lido Mazzini
- **id:** `ae2bb7b5-18d7-4ed9-8dd8-9b3e4b07c082`
- **source:** onboarding
- **slug:** `lido-mazzini-loano`
- **città:** Loano
- **indirizzo:** Piazzale Giuseppe Mazzini, 19, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lido-mazzini-loano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=816755051557925970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lido-mazzini-loano.it.html

### 20. Loano 2 Village
- **id:** `cd6ef7e2-6855-4d46-b356-2434849a8502`
- **source:** onboarding
- **slug:** `loano-2-village-loano`
- **città:** Loano
- **indirizzo:** Via degli Alpini, 6, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loano-2-village-loano
- **sito:** https://www.loano2village.it/
- **Google Maps:** https://maps.google.com/?cid=10895028136210021175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loano-2-village-loano.it.html

### 21. Residenza degli Aranci
- **id:** `f19fcfd4-f52d-4dc0-890a-8576f359c931`
- **source:** onboarding
- **slug:** `residenza-degli-aranci-loano`
- **città:** Loano
- **indirizzo:** Via Cremona, 10, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-degli-aranci-loano
- **sito:** http://www.residenzadegliaranci.it/
- **Google Maps:** https://maps.google.com/?cid=8435816867914618181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-degli-aranci-loano.it.html

### 22. Villa Rosea
- **id:** `626fb0c8-4696-4fd5-a2de-bf03c799f383`
- **source:** onboarding
- **slug:** `villa-rosea-loano`
- **città:** Loano
- **indirizzo:** Via Piave, 13, 17025 Loano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosea-loano
- **sito:** http://villa-rosea.org.es/
- **Google Maps:** https://maps.google.com/?cid=2307653819605317205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosea-loano.it.html

### 23. Sole Agriturismo
- **id:** `d75f8d4c-5bcb-4242-b113-9878870cee0b`
- **source:** onboarding
- **slug:** `sole-agriturismo-locatello`
- **città:** Locatello
- **indirizzo:** Via Cà Persico, 2, 24030 Locatello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-agriturismo-locatello
- **sito:** http://www.soleagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=17863554103768556784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-agriturismo-locatello.it.html

### 24. Agriturismo Ogliastra
- **id:** `63fb943f-dfa9-4daf-afe6-58ef50ea0117`
- **source:** onboarding
- **slug:** `agriturismo-ogliastra-loceri`
- **città:** Loceri
- **indirizzo:** SS390, Località Genna e Sarbadore, 08040 Loceri OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ogliastra-loceri
- **sito:** https://agriturismo-ogliastra.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5935330709479942951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ogliastra-loceri.it.html

### 25. Agriturismo Su Barraccu
- **id:** `88fa6284-7dc2-4756-8904-3df454d7d557`
- **source:** onboarding
- **slug:** `agriturismo-su-barraccu-loceri`
- **città:** Loceri
- **indirizzo:** località Goene, 08040 Loceri OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-barraccu-loceri
- **sito:** http://www.subarraccu.it/
- **Google Maps:** https://maps.google.com/?cid=17003135166777786526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-barraccu-loceri.it.html

### 26. B&B La Corte Dei Baroni
- **id:** `b87aafe4-1426-416e-9129-315dab142db4`
- **source:** onboarding
- **slug:** `b-b-la-corte-dei-baroni-loceri`
- **città:** Loceri
- **indirizzo:** Via Ferdinando Podda, 4, 08040 Loceri OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-dei-baroni-loceri
- **sito:** http://www.lacortedeibaroni.it/
- **Google Maps:** https://maps.google.com/?cid=13773657776618663817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-dei-baroni-loceri.it.html

### 27. Hotel Antica Posada
- **id:** `02c4b5a1-6491-4e15-8f7e-8c7647a42e2e`
- **source:** onboarding
- **slug:** `hotel-antica-posada-loceri`
- **città:** Loceri
- **indirizzo:** Via Vittorio Emanuele, 7, 08040 Loceri OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-posada-loceri
- **sito:** http://www.anticaposada.com/
- **Google Maps:** https://maps.google.com/?cid=14216646985360216389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-posada-loceri.it.html

### 28. B&B Il Mulino Locri
- **id:** `d1039f2a-a656-40bd-9be2-b674b3432196`
- **source:** onboarding
- **slug:** `b-b-il-mulino-locri-locri`
- **città:** Locri
- **indirizzo:** Via Taranto, 4, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mulino-locri-locri
- **sito:** https://www.facebook.com/BB-Il-Mulino-Locri-626723347357034/
- **Google Maps:** https://maps.google.com/?cid=2523943025231614813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mulino-locri-locri.it.html

### 29. B&B Penisola Verde
- **id:** `68cfe5a4-781a-4e8b-94cf-f0a6cb3610d2`
- **source:** onboarding
- **slug:** `b-b-penisola-verde-locri`
- **città:** Locri
- **indirizzo:** Contrada Prologo, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-penisola-verde-locri
- **sito:** https://www.booking.com/hotel/it/penisola-verde-b-amp-b.it.html?aid=318615;label=New_Italian_IT_IT_21439072105-M_vgMSUPhwE4OafweSpjgwSM217286763016:pl:ta:p1:p2:ac:ap:neg;sid=139dd96c91114b29c523679681e7ffe2;all_sr_blocks=389641801_194814179_2_1_0;checkin=2021-05-29;checkout=2021-05-30;dest_id=-120280;dest_type=city;dist=0;from_beach_non_key_ufi_sr=1;group_adults=2;group_children=0;hapos=1;highlighted_blocks=389641801_194814179_2_1_0;hpos=1;matching_block_id=389641801_194814179_2_1_0;no_rooms=1;ref_is_wl=1;room1=A,A;sb_price_type=total;sr_order=popularity;sr_pri_blocks=389641801_194814179_2_1_0__4750;srepoch=1622296900;srpvid=0a4762a155d400fe;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=4676066363867282100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-penisola-verde-locri.it.html

### 30. Bed & Breakfast Kalinikta
- **id:** `8fe063fd-a64f-4da5-94d3-67ad95ee4708`
- **source:** onboarding
- **slug:** `bed-breakfast-kalinikta-locri`
- **città:** Locri
- **indirizzo:** V. Oliverio, 19, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-kalinikta-locri
- **sito:** http://www.kalinikta.com/
- **Google Maps:** https://maps.google.com/?cid=14673004324088211518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-kalinikta-locri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
