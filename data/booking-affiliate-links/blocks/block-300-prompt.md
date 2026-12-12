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

## Batch 300 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Alfa & Phi (prezzo ridotto per prenotazioni dirette)
- **id:** `b130d030-f620-4382-88fd-cf89d7a0a08a`
- **source:** onboarding
- **slug:** `alfa-phi-prezzo-ridotto-per-prenotazioni-dirette-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Niccolò Tommaseo, 6/2° piano, 89124 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alfa-phi-prezzo-ridotto-per-prenotazioni-dirette-cardeto
- **sito:** http://www.alfaephi.com/
- **Google Maps:** https://maps.google.com/?cid=2206624651932309157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alfa-phi-prezzo-ridotto-per-prenotazioni-dirette-cardeto.it.html

### 2. B&B Degli Ottimati
- **id:** `757996cf-372a-4592-930d-e369cc849668`
- **source:** onboarding
- **slug:** `b-b-degli-ottimati-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Ottimati, 10, 89127 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-degli-ottimati-cardeto
- **sito:** https://www.bbottimati.it/
- **Google Maps:** https://maps.google.com/?cid=3830505250698993559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-degli-ottimati-cardeto.it.html

### 3. Malalbergo
- **id:** `c0d5f50b-792a-469d-9400-53695b278404`
- **source:** onboarding
- **slug:** `malalbergo-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Giulia, 2B, 89125 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malalbergo-cardeto
- **sito:** http://www.ma-lalbergo.it/
- **Google Maps:** https://maps.google.com/?cid=4188712206344463972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malalbergo-cardeto.it.html

### 4. RighePois
- **id:** `bff7f125-7fee-4929-8187-6cddc5a18bd7`
- **source:** onboarding
- **slug:** `righepois-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Gabriele D'Annunzio, 19, 89125 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/righepois-cardeto
- **sito:** https://righepois.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=13615285898007843078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/righepois-cardeto.it.html

### 5. SupraeSutta’s B&B
- **id:** `b9cdaecb-b38a-40e5-a330-5ded2fa55494`
- **source:** onboarding
- **slug:** `supraesutta-s-b-b-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Cesare Battisti, 8, 89060 Cardeto RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/supraesutta-s-b-b-cardeto
- **sito:** https://bnbnowit.cyou/supraesutt36q3r
- **Google Maps:** https://maps.google.com/?cid=4789850521438089320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/supraesutta-s-b-b-cardeto.it.html

### 6. Affittacamere Coletti
- **id:** `c94c6046-deb3-4f01-9ccb-10d331667b64`
- **source:** onboarding
- **slug:** `affittacamere-coletti-careggine`
- **città:** Careggine
- **indirizzo:** Via Pergola, 20A, 55030 Roggio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-coletti-careggine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17305643742931658271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-coletti-careggine.it.html

### 7. Albergo Genzianella
- **id:** `8aeba586-46c0-4eb7-82fa-35ec2b421d86`
- **source:** onboarding
- **slug:** `albergo-genzianella-careggine`
- **città:** Careggine
- **indirizzo:** Via Monte Sumbra, 2, 55030 Careggine LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-genzianella-careggine
- **sito:** http://www.genzianella.net/wp/
- **Google Maps:** https://maps.google.com/?cid=16151578444726952650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-genzianella-careggine.it.html

### 8. BB Daniela - Camere - Appartamento
- **id:** `e98f5162-5fee-4872-8c25-d6d5cc2ef51b`
- **source:** onboarding
- **slug:** `bb-daniela-camere-appartamento-careggine`
- **città:** Careggine
- **indirizzo:** Località Pianacce, 55033 Castiglione di Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-daniela-camere-appartamento-careggine
- **sito:** https://www.garfagnanahotel.com/default.asp?nome=Castiglione%20Garfagnana:%20Rustico%20Le%20Pianacce%20(Pia1)&pag=92&idcat=10
- **Google Maps:** https://maps.google.com/?cid=12780271700862003584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-daniela-camere-appartamento-careggine.it.html

### 9. Ceragetta Resort - BB Case vacanze Lago Isola Santa (chat sul sito)
- **id:** `10bc1e41-7149-49c4-85ea-318ab498f109`
- **source:** onboarding
- **slug:** `ceragetta-resort-bb-case-vacanze-lago-isola-sant-careggine`
- **città:** Careggine
- **indirizzo:** Località Salceta, 55030 Careggine LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ceragetta-resort-bb-case-vacanze-lago-isola-sant-careggine
- **sito:** https://www.ceragettaresort.com/
- **Google Maps:** https://maps.google.com/?cid=14465526619607565754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ceragetta-resort-bb-case-vacanze-lago-isola-sant-careggine.it.html

### 10. Le fate del Sumbra
- **id:** `b097d720-9a32-4ec4-9233-f02b46690590`
- **source:** onboarding
- **slug:** `le-fate-del-sumbra-careggine`
- **città:** Careggine
- **indirizzo:** Via Fossetta, 55030 Careggine LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fate-del-sumbra-careggine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13117103704080042879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fate-del-sumbra-careggine.it.html

### 11. Rifugio Alpi Apuane
- **id:** `3c575bc5-0333-4212-8c9c-554dc5408ed3`
- **source:** onboarding
- **slug:** `rifugio-alpi-apuane-careggine`
- **città:** Careggine
- **indirizzo:** Via del Taccino, 9, 55030 Careggine LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-alpi-apuane-careggine
- **sito:** https://www.maestadellaformica.com/respiri-della-mente
- **Google Maps:** https://maps.google.com/?cid=15555356408664003338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-alpi-apuane-careggine.it.html

### 12. Locanda Ristoro Maletto
- **id:** `5ca582e5-dbb6-4276-b8ca-8b02d9eefbfc`
- **source:** onboarding
- **slug:** `locanda-ristoro-maletto-carema`
- **città:** Carema
- **indirizzo:** Alpe Maletto, 10010 Carema TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ristoro-maletto-carema
- **sito:** http://www.ristoromaletto.it/
- **Google Maps:** https://maps.google.com/?cid=7801000216043097437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ristoro-maletto-carema.it.html

### 13. Albergo Rosa
- **id:** `749453be-3775-4ada-9710-fe1d71c9bb69`
- **source:** onboarding
- **slug:** `albergo-rosa-carenno`
- **città:** Carenno
- **indirizzo:** Via Calolzio, 6, 23802 Carenno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rosa-carenno
- **sito:** https://veniit.cyou/albergo-rosa-1oan45
- **Google Maps:** https://maps.google.com/?cid=300497060275748219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rosa-carenno.it.html

### 14. B&B del Carlì
- **id:** `b64b7217-7eea-4a1c-9f1f-df83344ebf71`
- **source:** onboarding
- **slug:** `b-b-del-carli-carenno`
- **città:** Carenno
- **indirizzo:** Via Giosuè Carducci, 8, 23802 Carenno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-carli-carenno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4565883428351476545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-carli-carenno.it.html

### 15. Casa Mauri
- **id:** `1402933e-5602-419e-b7c9-f3b0e6bfc5ba`
- **source:** onboarding
- **slug:** `casa-mauri-carenno`
- **città:** Carenno
- **indirizzo:** Via Promessi Sposi, 4, 23802 Carenno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mauri-carenno
- **sito:** https://coastit.cyou/casa-mauri-tbfy2j
- **Google Maps:** https://maps.google.com/?cid=15278095012489196953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mauri-carenno.it.html

### 16. La Terrazza Casa Vacanza
- **id:** `28b4b098-f36b-42e4-aabb-58ea7ce64f5b`
- **source:** onboarding
- **slug:** `la-terrazza-casa-vacanza-carenno`
- **città:** Carenno
- **indirizzo:** Via Calolzio, 11, 23802 Carenno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-casa-vacanza-carenno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14386937518562999838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-casa-vacanza-carenno.it.html

### 17. Monferrato Guest House - Il Murôn
- **id:** `dd9f2e23-5591-48f8-adf6-3d5dfdc76438`
- **source:** onboarding
- **slug:** `monferrato-guest-house-il-muron-carentino`
- **città:** Carentino
- **indirizzo:** Via Cavour, 56, 15026 Carentino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monferrato-guest-house-il-muron-carentino
- **sito:** https://www.monferratoguesthouse.it/il-muron-guest-house/
- **Google Maps:** https://maps.google.com/?cid=2500050326415782718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monferrato-guest-house-il-muron-carentino.it.html

### 18. Wanda's Farm
- **id:** `9c42bbbd-380c-4d7f-bfdd-acab94df10ae`
- **source:** onboarding
- **slug:** `wanda-s-farm-carentino`
- **città:** Carentino
- **indirizzo:** Via Alessandria, 27, 15022 Carentino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wanda-s-farm-carentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1176197949163152309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wanda-s-farm-carentino.it.html

### 19. Country House dei Boschi
- **id:** `5aedb9e7-ceb5-4873-bc30-259f2c6d6657`
- **source:** onboarding
- **slug:** `country-house-dei-boschi-carezzano`
- **città:** Carezzano
- **indirizzo:** Via Sant’Agata, 1, 15051 Carezzano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-dei-boschi-carezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11861531905638448075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-dei-boschi-carezzano.it.html

### 20. Agriturismo - B&B - Donna Germana
- **id:** `69fbb0df-15d1-4faf-aa80-0e9c4755adbb`
- **source:** onboarding
- **slug:** `agriturismo-b-b-donna-germana-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via Madonna di Mare, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-donna-germana-carfizzi
- **sito:** https://donna-germana-agriturismo.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15020291761870404015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-donna-germana-carfizzi.it.html

### 21. Almarea case vacanza
- **id:** `f3d5380e-b44e-4200-a6df-59a769d4bc4b`
- **source:** onboarding
- **slug:** `almarea-case-vacanza-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via San Luigi Gonzaga, 18, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almarea-case-vacanza-carfizzi
- **sito:** https://www.almareacalabria.it/
- **Google Maps:** https://maps.google.com/?cid=13872062776999326469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almarea-case-vacanza-carfizzi.it.html

### 22. B&B "Nonna Pina"
- **id:** `69f69e25-06b7-4ed3-ae41-af7a5bdae414`
- **source:** onboarding
- **slug:** `b-b-nonna-pina-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via Chieti, 46, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-pina-carfizzi
- **sito:** https://bebnonnapina.it/
- **Google Maps:** https://maps.google.com/?cid=14591850719921485541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-pina-carfizzi.it.html

### 23. B&B il Girasole
- **id:** `ecc82ba2-2b93-496f-97af-ca4011feb07a`
- **source:** onboarding
- **slug:** `b-b-il-girasole-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via Madonna di Mare, 22, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-carfizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17116461743877278513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-carfizzi.it.html

### 24. Civico17room
- **id:** `7b8a324f-1615-4cc5-9fc2-f7aef2ee002b`
- **source:** onboarding
- **slug:** `civico17room-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via Francesco Borromini, Via Vittorio Emanuele, 79, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico17room-carfizzi
- **sito:** https://civico17room.it/
- **Google Maps:** https://maps.google.com/?cid=9198507408935437695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico17room-carfizzi.it.html

### 25. Hotel Miramare
- **id:** `c9cedef0-7dc9-4e66-8a1b-087c8a77dbc8`
- **source:** onboarding
- **slug:** `hotel-miramare-carfizzi`
- **città:** Carfizzi
- **indirizzo:** Via Lungomare Stefano Pugliese, 146, 88811 Cirò Marina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-carfizzi
- **sito:** http://www.hotelmiramarecalabria.it/
- **Google Maps:** https://maps.google.com/?cid=8671522143161073959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-carfizzi.it.html

### 26. Acquamarina B&B Deluxe
- **id:** `f973db9b-ce60-46c8-9be8-6dab70a7dd4d`
- **source:** onboarding
- **slug:** `acquamarina-b-b-deluxe-cariati`
- **città:** Cariati
- **indirizzo:** Via Cristoforo Colombo, 39, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquamarina-b-b-deluxe-cariati
- **sito:** https://www.booking.com/hotel/it/acqua-marina-cariati-marina.it.html
- **Google Maps:** https://maps.google.com/?cid=3185256631501201378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquamarina-b-b-deluxe-cariati.it.html

### 27. agriturismo al grande gelso
- **id:** `27de6d29-e94b-4085-9559-add810aeca16`
- **source:** onboarding
- **slug:** `agriturismo-al-grande-gelso-cariati`
- **città:** Cariati
- **indirizzo:** c/da sant' angelo, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-grande-gelso-cariati
- **sito:** http://www.algrandegelso.com/
- **Google Maps:** https://maps.google.com/?cid=8709549685761966036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-grande-gelso-cariati.it.html

### 28. Al Giglio
- **id:** `afd23ca8-a7a0-4128-b80d-c36fe9b05f59`
- **source:** onboarding
- **slug:** `al-giglio-cariati`
- **città:** Cariati
- **indirizzo:** Via Ieronimo, 12, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-giglio-cariati
- **sito:** http://algigliocariati.com.es/
- **Google Maps:** https://maps.google.com/?cid=6747389712472093443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-giglio-cariati.it.html

### 29. Albergo Hotel Parrilla
- **id:** `13f50b65-6011-460f-a059-39ca459ba186`
- **source:** onboarding
- **slug:** `albergo-hotel-parrilla-cariati`
- **città:** Cariati
- **indirizzo:** Via Nazionale, 12A, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-parrilla-cariati
- **sito:** https://www.hotelscheck-in.com/albergohotelparrilla/it/
- **Google Maps:** https://maps.google.com/?cid=2975918684617418050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-parrilla-cariati.it.html

### 30. B&B Birillo Cariati
- **id:** `63f11260-ab78-43fe-877a-ce596f2a94b6`
- **source:** onboarding
- **slug:** `b-b-birillo-cariati-cariati`
- **città:** Cariati
- **indirizzo:** Via A. de Gasperi, 139, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-birillo-cariati-cariati
- **sito:** http://www.birillobeb.it/
- **Google Maps:** https://maps.google.com/?cid=11374609961552285302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-birillo-cariati-cariati.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
