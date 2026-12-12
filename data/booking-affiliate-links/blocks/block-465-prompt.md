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

## Batch 465 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cascina Scoviglio
- **id:** `8614e1ce-a596-4fd4-a92c-ab83c9d7620e`
- **source:** onboarding
- **slug:** `cascina-scoviglio-mombaruzzo`
- **città:** Mombaruzzo
- **indirizzo:** Via Bordina, 18, 14046 Mombaruzzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-scoviglio-mombaruzzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14357820451315336565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-scoviglio-mombaruzzo.it.html

### 2. La Villa Hotel
- **id:** `9de935aa-7f87-4fee-94d3-b737d9396860`
- **source:** onboarding
- **slug:** `la-villa-hotel-mombaruzzo`
- **città:** Mombaruzzo
- **indirizzo:** Via Torino, 7, 14046 Mombaruzzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-hotel-mombaruzzo
- **sito:** https://lavillahotel.net/?utm_source=GmBHotel&utm_medium=GmB&utm_campaign=GmBHotel
- **Google Maps:** https://maps.google.com/?cid=11585637979267952691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-hotel-mombaruzzo.it.html

### 3. B&B Cascina Nuova
- **id:** `6e438c99-8e77-4747-9acd-df02c154a5c0`
- **source:** onboarding
- **slug:** `b-b-cascina-nuova-mombasiglio`
- **città:** Mombasiglio
- **indirizzo:** Via provinciale Ceva, 38, 12070 Mombasiglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-nuova-mombasiglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2337379723638340650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-nuova-mombasiglio.it.html

### 4. B&B L'Isola D'la Cerrea
- **id:** `222d3448-f937-41b9-b6ee-e8477b4b4613`
- **source:** onboarding
- **slug:** `b-b-l-isola-d-la-cerrea-mombasiglio`
- **città:** Mombasiglio
- **indirizzo:** SP101, 50B, 12070 Mombasiglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-isola-d-la-cerrea-mombasiglio
- **sito:** https://lisoladlacerrea.it/
- **Google Maps:** https://maps.google.com/?cid=672193779074758902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-isola-d-la-cerrea-mombasiglio.it.html

### 5. Dubini
- **id:** `1bb9bcff-8ce2-4afd-bef2-b99661f1669c`
- **source:** onboarding
- **slug:** `dubini-mombello-monferrato`
- **città:** Mombello Monferrato
- **indirizzo:** Via Roma, 34, 15020 Mombello Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dubini-mombello-monferrato
- **sito:** http://ristorantedubini.it/
- **Google Maps:** https://maps.google.com/?cid=3301565734074590994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dubini-mombello-monferrato.it.html

### 6. Palazzo Tornielli
- **id:** `25fba938-f404-401a-96be-a62a0e5b5784`
- **source:** onboarding
- **slug:** `palazzo-tornielli-mombello-monferrato`
- **città:** Mombello Monferrato
- **indirizzo:** Via Roma, 79, 15020 Mombello Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-tornielli-mombello-monferrato
- **sito:** https://www.palazzotornielli.com/
- **Google Maps:** https://maps.google.com/?cid=1682712573014962415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-tornielli-mombello-monferrato.it.html

### 7. B&B Ca' del Cinema
- **id:** `c40fde6b-8d07-4e8f-b195-5a14c149a9f7`
- **source:** onboarding
- **slug:** `b-b-ca-del-cinema-mombercelli`
- **città:** Mombercelli
- **indirizzo:** Via Brofferio, 9, 14047 Mombercelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-del-cinema-mombercelli
- **sito:** https://sofierecommends.eu/holiday-home-ca-39-del-cinema-italy
- **Google Maps:** https://maps.google.com/?cid=12025525498114230593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-del-cinema-mombercelli.it.html

### 8. Agriturismo Cascina Moretta
- **id:** `4fcd230f-6f3b-488a-9a7c-270184442e67`
- **source:** onboarding
- **slug:** `agriturismo-cascina-moretta-momo`
- **città:** Momo
- **indirizzo:** Via Cascina Moretta, 1 Alzate di, 28015 Momo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-moretta-momo
- **sito:** http://www.aziendaagricolacascinamoretta.com/
- **Google Maps:** https://maps.google.com/?cid=15044677456818409401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-moretta-momo.it.html

### 9. B&B La Chiocciola
- **id:** `3b30c48f-c9b8-45e0-a8c7-491be538b20a`
- **source:** onboarding
- **slug:** `b-b-la-chiocciola-albano-vercellese`
- **città:** Momo
- **indirizzo:** Via Davide Squarini, 14, 28015 Momo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-chiocciola-albano-vercellese
- **sito:** https://www.cavlachiocciola.it/
- **Google Maps:** https://maps.google.com/?cid=1751468039935869865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-chiocciola-albano-vercellese.it.html

### 10. Tenuta Il Fienile
- **id:** `2bda6b4d-c111-4cb9-a8a5-0daa73b877b9`
- **source:** onboarding
- **slug:** `tenuta-il-fienile-borgo-priolo`
- **città:** Momperone
- **indirizzo:** Via Pieve, 1, 15050 Momperone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-il-fienile-borgo-priolo
- **sito:** https://www.tenutailfienile.it/
- **Google Maps:** https://maps.google.com/?cid=13863512703674787550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-il-fienile-borgo-priolo.it.html

### 11. Agriturismo Luna di Miele
- **id:** `5d3b0463-3349-4504-9675-97ec6caaf5dd`
- **source:** onboarding
- **slug:** `agriturismo-luna-di-miele-cartosio`
- **città:** Monastero Bormida
- **indirizzo:** Regione S. Desiderio, 48, 14058 Monastero Bormida AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-luna-di-miele-cartosio
- **sito:** http://www.agriturismolalunadimiele.com/
- **Google Maps:** https://maps.google.com/?cid=9974543947458045462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-luna-di-miele-cartosio.it.html

### 12. Agriturismo San Desiderio
- **id:** `777c9a9a-90aa-4eb2-9ec7-32f66dc00370`
- **source:** onboarding
- **slug:** `agriturismo-san-desiderio-bistagno`
- **città:** Monastero Bormida
- **indirizzo:** Regione S. Desiderio, 40, 14058 Monastero Bormida AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-desiderio-bistagno
- **sito:** https://www.san-desiderio.it/
- **Google Maps:** https://maps.google.com/?cid=17814693821826542877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-desiderio-bistagno.it.html

### 13. B&B Santa Libera
- **id:** `dccc2a69-9576-4e0c-94a0-44bbae74b546`
- **source:** onboarding
- **slug:** `b-b-santa-libera-cartosio`
- **città:** Monastero Bormida
- **indirizzo:** Regione Santa Libera, 27, 14058 Monastero Bormida AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-libera-cartosio
- **sito:** https://www.bbsantalibera.com/
- **Google Maps:** https://maps.google.com/?cid=15368477319745073456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-libera-cartosio.it.html

### 14. B&B Cascina Piazzoli
- **id:** `7a3d6fbe-8c25-439c-bb4c-17e562c5c948`
- **source:** onboarding
- **slug:** `b-b-cascina-piazzoli-monasterolo-del-castello`
- **città:** Monasterolo del Castello
- **indirizzo:** Via Torrezzo, 5, 24060 Monasterolo del Castello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-piazzoli-monasterolo-del-castello
- **sito:** http://bebcascinapiazzoli.com/
- **Google Maps:** https://maps.google.com/?cid=4903545355453841305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-piazzoli-monasterolo-del-castello.it.html

### 15. B&B Palazzo Eleonora
- **id:** `da96f8c5-02ce-49b6-a628-5f1c345f1fd7`
- **source:** onboarding
- **slug:** `b-b-palazzo-eleonora-monasterolo-del-castello`
- **città:** Monasterolo del Castello
- **indirizzo:** Via Tribulina, 12, 24060 Monasterolo del Castello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-eleonora-monasterolo-del-castello
- **sito:** https://www.palazzoeleonora.com/
- **Google Maps:** https://maps.google.com/?cid=13948030450383691348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-eleonora-monasterolo-del-castello.it.html

### 16. La Piazza Bergamo
- **id:** `a48faf4a-d993-4b5f-97a2-e78237e0bb3b`
- **source:** onboarding
- **slug:** `la-piazza-bergamo-monasterolo-del-castello`
- **città:** Monasterolo del Castello
- **indirizzo:** Piazza 4 Novembre, 1, 24060 Monasterolo del Castello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazza-bergamo-monasterolo-del-castello
- **sito:** http://www.lapiazzabb.it/index.html
- **Google Maps:** https://maps.google.com/?cid=3628514773427769262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazza-bergamo-monasterolo-del-castello.it.html

### 17. Locanda Del Boscaiolo
- **id:** `a5180ad6-ca4a-4447-9019-09ea35f43d60`
- **source:** onboarding
- **slug:** `locanda-del-boscaiolo-monasterolo-del-castello`
- **città:** Monasterolo del Castello
- **indirizzo:** Via Montegrappa, 41, 24060 Monasterolo del Castello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-boscaiolo-monasterolo-del-castello
- **sito:** https://www.locandadelboscaiolo.it/
- **Google Maps:** https://maps.google.com/?cid=5090698313289835948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-boscaiolo-monasterolo-del-castello.it.html

### 18. Hotel Palladium
- **id:** `14c46b3a-c9d1-4c88-8077-96b6b709ee09`
- **source:** onboarding
- **slug:** `hotel-palladium-monastir`
- **città:** Monastir
- **indirizzo:** Viale Europa, 115, 09023 Monastir CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palladium-monastir
- **sito:** http://www.hotelpalladiumweb.com/
- **Google Maps:** https://maps.google.com/?cid=13303729373462557801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palladium-monastir.it.html

### 19. La Locanda d'Oro
- **id:** `58072576-5ce0-438e-bed1-ccbf874434d8`
- **source:** onboarding
- **slug:** `la-locanda-d-oro-monastir`
- **città:** Monastir
- **indirizzo:** Viale Europa, 99, 09023 Monastir CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-d-oro-monastir
- **sito:** https://www.locandadoro.com/
- **Google Maps:** https://maps.google.com/?cid=491905231432537836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-d-oro-monastir.it.html

### 20. Aba Hotel
- **id:** `a943932c-b5e1-4a71-8d11-aedeb01ef541`
- **source:** onboarding
- **slug:** `aba-hotel-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Via Villafranca, 5, 10024 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aba-hotel-moncalieri
- **sito:** https://www.abatorino.net/
- **Google Maps:** https://maps.google.com/?cid=4482290661949353668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aba-hotel-moncalieri.it.html

### 21. Best Quality Hotel La Darsena
- **id:** `593b9f85-b5ed-47fb-98e2-4534e5b7a192`
- **source:** onboarding
- **slug:** `best-quality-hotel-la-darsena-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Str. Torino, 29, 10124 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-quality-hotel-la-darsena-moncalieri
- **sito:** http://www.ladarsena.bqhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8450299716158961074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-quality-hotel-la-darsena-moncalieri.it.html

### 22. Hotel Bengasi
- **id:** `75e2502b-bae2-4149-b52e-a43044464301`
- **source:** onboarding
- **slug:** `hotel-bengasi-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Via Cimabue, 6, 10124 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bengasi-moncalieri
- **sito:** https://www.hotelsitalian.com/hotel-bengasi/
- **Google Maps:** https://maps.google.com/?cid=1324568083400904111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bengasi-moncalieri.it.html

### 23. Hotel Residence Sestriere
- **id:** `9edf24d7-fa67-4ce6-95b6-656c36db98f3`
- **source:** onboarding
- **slug:** `hotel-residence-sestriere-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Via Brofferio, 5, 10024 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-sestriere-moncalieri
- **sito:** http://www.hotelresidencesestriere.it/
- **Google Maps:** https://maps.google.com/?cid=2977523230018745500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-sestriere-moncalieri.it.html

### 24. HOTEL RIGOLFO
- **id:** `f804aed1-c6eb-4fb3-8b4f-65e8adfa68f6`
- **source:** onboarding
- **slug:** `hotel-rigolfo-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Str. Rigolfo, 28, 10024 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rigolfo-moncalieri
- **sito:** http://www.hotelrigolfo.it/
- **Google Maps:** https://maps.google.com/?cid=18126545722107571834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rigolfo-moncalieri.it.html

### 25. Tulip Inn Turin South Hotel
- **id:** `1a977ada-5f0a-4e91-9819-b22e3da96c7b`
- **source:** onboarding
- **slug:** `tulip-inn-turin-south-hotel-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Via Guido Rossa, 11, 10024 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tulip-inn-turin-south-hotel-moncalieri
- **sito:** https://tulip-inn-turin-south.goldentulip.com/fr-fr/?utm_content=partoo&utm_medium=seo-bgp&utm_source=google
- **Google Maps:** https://maps.google.com/?cid=2721041867582883493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tulip-inn-turin-south-hotel-moncalieri.it.html

### 26. Twelve Hotel
- **id:** `12b55976-55f6-4d8e-bc59-b155cf5597b0`
- **source:** onboarding
- **slug:** `twelve-hotel-moncalieri`
- **città:** Moncalieri
- **indirizzo:** Via Giacomo Leopardi, 12, 10024 Moncalieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/twelve-hotel-moncalieri
- **sito:** http://twelvehotelmoncalieri.com/
- **Google Maps:** https://maps.google.com/?cid=192962795373013084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/twelve-hotel-moncalieri.it.html

### 27. La Quercia Rossa
- **id:** `d9292b12-b80c-42ce-8cfa-2dae57afd662`
- **source:** onboarding
- **slug:** `la-quercia-rossa-altavilla-monferrato`
- **città:** Moncalvo
- **indirizzo:** Str. Grazzano, 22, 14036 Moncalvo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quercia-rossa-altavilla-monferrato
- **sito:** https://www.querciarossa.eu/
- **Google Maps:** https://maps.google.com/?cid=7341444060818267822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quercia-rossa-altavilla-monferrato.it.html

### 28. Chalet sul lago Hotel a Moncenisio -Piemonte-
- **id:** `2ddc30c4-89bd-4061-8830-dfb9a23296b7`
- **source:** onboarding
- **slug:** `chalet-sul-lago-hotel-a-moncenisio-piemonte-moncenisio`
- **città:** Moncenisio
- **indirizzo:** Via Regione Lago, 8, 10050 Moncenisio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-sul-lago-hotel-a-moncenisio-piemonte-moncenisio
- **sito:** https://www.chaletsullago.it/
- **Google Maps:** https://maps.google.com/?cid=13541864312644808851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-sul-lago-hotel-a-moncenisio-piemonte-moncenisio.it.html

### 29. B & B Montisclari Monchiero Langhe
- **id:** `d0d52c9b-6511-4f13-b9e6-1e5dcc099d25`
- **source:** onboarding
- **slug:** `b-b-montisclari-monchiero-langhe-monchiero`
- **città:** Monchiero
- **indirizzo:** Località Borgonuovo B, 101, 12060 Monchiero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-montisclari-monchiero-langhe-monchiero
- **sito:** https://montisclari-monchiero-langhe.com/
- **Google Maps:** https://maps.google.com/?cid=14514106102983133936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-montisclari-monchiero-langhe-monchiero.it.html

### 30. B&B Il Mirtillo
- **id:** `b4964c8c-ed14-4aed-94f6-f3967d38c960`
- **source:** onboarding
- **slug:** `b-b-il-mirtillo-moncrivello`
- **città:** Moncrivello
- **indirizzo:** Via Vische, 24, 13040 Moncrivello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mirtillo-moncrivello
- **sito:** https://www.mirtillibiologici.it/b-b
- **Google Maps:** https://maps.google.com/?cid=16075441955984378803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mirtillo-moncrivello.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
