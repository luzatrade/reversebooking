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

## Batch 145 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Positano
- **id:** `e5f6610a-3d17-4fe9-a7b6-d82cc8d7af62`
- **source:** onboarding
- **slug:** `hotel-positano-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Viale Asiago, 196, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-positano-bassano-del-grappa
- **sito:** http://www.hotelpositanobassano.it/
- **Google Maps:** https://maps.google.com/?cid=12667784655577644115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-positano-bassano-del-grappa.it.html

### 2. Hotel Ristorante Al Bassanello
- **id:** `856339c8-70f4-4f00-a8d0-451d6ce8df20`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-bassanello-cassola`
- **città:** Bassano del Grappa
- **indirizzo:** Via Trozzetti, 2, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-bassanello-cassola
- **sito:** http://www.albergoalbassanello.com/
- **Google Maps:** https://maps.google.com/?cid=13998491185287372534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-bassanello-cassola.it.html

### 3. Hotel Victoria
- **id:** `57596742-3c47-4e9f-8964-0846f8c96185`
- **source:** onboarding
- **slug:** `hotel-victoria-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** V.le Armando Diaz, 33, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-bassano-del-grappa
- **sito:** http://www.hotelvictoriabassano.it/
- **Google Maps:** https://maps.google.com/?cid=7200821410042252217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-bassano-del-grappa.it.html

### 4. Hotel Villa Ca' Sette
- **id:** `c3741dd5-e25e-4836-8023-a3e42dfd139a`
- **source:** onboarding
- **slug:** `hotel-villa-ca-sette-cassola`
- **città:** Bassano del Grappa
- **indirizzo:** Via Cunizza da Romano, 4, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ca-sette-cassola
- **sito:** http://www.ca-sette.it/
- **Google Maps:** https://maps.google.com/?cid=15741584539254853396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ca-sette-cassola.it.html

### 5. Ostello Bassano del Grappa
- **id:** `c6e0b9b5-28f4-4f03-a572-224410d1d3a8`
- **source:** onboarding
- **slug:** `ostello-bassano-del-grappa-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via Lorenzo Chini, 6, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-bassano-del-grappa-bassano-del-grappa
- **sito:** http://ostellobassanodelgrappa.it/
- **Google Maps:** https://maps.google.com/?cid=13084587963443772597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-bassano-del-grappa-bassano-del-grappa.it.html

### 6. Palazzetto Dieda
- **id:** `9b1cc9a2-ea32-43c7-a3d5-04b6ac741545`
- **source:** onboarding
- **slug:** `palazzetto-dieda-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via B. Giovanna, 8, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzetto-dieda-bassano-del-grappa
- **sito:** https://palazzettodieda.com/
- **Google Maps:** https://maps.google.com/?cid=993690858816884963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzetto-dieda-bassano-del-grappa.it.html

### 7. Rosa del Grappa
- **id:** `626d929d-6ec8-4d90-a89a-b296ae09c0e6`
- **source:** onboarding
- **slug:** `rosa-del-grappa-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via dei Fanti, 3, 36027 Rosà VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-del-grappa-bassano-del-grappa
- **sito:** http://www.rosadelgrappa.it/
- **Google Maps:** https://maps.google.com/?cid=282784204806180962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-del-grappa-bassano-del-grappa.it.html

### 8. Villa Lovi
- **id:** `d4cba097-840b-4676-a24d-6f5b7844989c`
- **source:** onboarding
- **slug:** `villa-lovi-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Contrà S. Giorgio, 98, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lovi-bassano-del-grappa
- **sito:** https://www.villalovi.it/
- **Google Maps:** https://maps.google.com/?cid=11076846451351139536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lovi-bassano-del-grappa.it.html

### 9. I Segreti Del Borgo
- **id:** `2b52bc6e-e2a7-4379-9b90-ebe599b12553`
- **source:** onboarding
- **slug:** `i-segreti-del-borgo-bassano-in-teverina`
- **città:** Bassano in Teverina
- **indirizzo:** Localita' Penna Molino, 27, 05028 Penna in Teverina TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-segreti-del-borgo-bassano-in-teverina
- **sito:** http://www.isegretidelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=7553598590867346727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-segreti-del-borgo-bassano-in-teverina.it.html

### 10. Locanda del Borgo Antico
- **id:** `9abc67be-2f7a-424b-8290-c76d3e9a1d58`
- **source:** onboarding
- **slug:** `locanda-del-borgo-antico-bassano-in-teverina`
- **città:** Bassano in Teverina
- **indirizzo:** Via delle Fonti, 16, 01030 Bassano in Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-borgo-antico-bassano-in-teverina
- **sito:** https://borgodibassanointeverina.it/
- **Google Maps:** https://maps.google.com/?cid=5335034362973991780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-borgo-antico-bassano-in-teverina.it.html

### 11. Locanda del Pellegrino
- **id:** `1faa6847-447e-40a2-aa58-3e4334d210a6`
- **source:** onboarding
- **slug:** `locanda-del-pellegrino-bassano-in-teverina`
- **città:** Bassano in Teverina
- **indirizzo:** Piazza Finzi, 01030 Bassano in Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-pellegrino-bassano-in-teverina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13347169631575652494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-pellegrino-bassano-in-teverina.it.html

### 12. My Vintage Home
- **id:** `c22d09d4-c181-4cde-9abf-6d2a18171989`
- **source:** onboarding
- **slug:** `my-vintage-home-bassano-in-teverina`
- **città:** Bassano in Teverina
- **indirizzo:** Via Cesare Battisti, 58, 01030 Bassano In Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-vintage-home-bassano-in-teverina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8372149328101207880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-vintage-home-bassano-in-teverina.it.html

### 13. Agriturismo Il Fragolino
- **id:** `08db6217-7a4b-4e7c-a8c8-311e95d663a8`
- **source:** onboarding
- **slug:** `agriturismo-il-fragolino-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Loc Valle Quaranta, 13, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-fragolino-bassano-romano
- **sito:** https://www.ilfragolino.it/
- **Google Maps:** https://maps.google.com/?cid=550215406713986700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-fragolino-bassano-romano.it.html

### 14. B & B Le Palme
- **id:** `8248a44b-5e76-46fe-872e-194237f96a1f`
- **source:** onboarding
- **slug:** `b-b-le-palme-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via S. Francesco d'Assisi, 69, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-palme-bassano-romano
- **sito:** http://www.beblepalme.it/
- **Google Maps:** https://maps.google.com/?cid=2324590983235623285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-palme-bassano-romano.it.html

### 15. B&B La Rocca
- **id:** `8e00571f-be1b-4ba8-a561-a15bd0e3b35e`
- **source:** onboarding
- **slug:** `b-b-la-rocca-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via Giuseppe Garibaldi, 23, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rocca-bassano-romano
- **sito:** http://www.beblarocca.it/
- **Google Maps:** https://maps.google.com/?cid=2040782922921898605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rocca-bassano-romano.it.html

### 16. Casale Sant'Elia
- **id:** `1837d0f9-ede3-480e-97b7-014bfe377c42`
- **source:** onboarding
- **slug:** `casale-sant-elia-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via Monte Sant' Elia, 01100 Capranica-Scalo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-sant-elia-bassano-romano
- **sito:** http://www.casalesantelia.it/
- **Google Maps:** https://maps.google.com/?cid=832410277911380006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-sant-elia-bassano-romano.it.html

### 17. Corte Sospesa Guest House & Spa
- **id:** `4ba1d497-e9bf-4325-be0c-ef804095f4ea`
- **source:** onboarding
- **slug:** `corte-sospesa-guest-house-spa-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via S. Gratiliano, 3, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-sospesa-guest-house-spa-bassano-romano
- **sito:** https://www.relaiscortesospesa.com/
- **Google Maps:** https://maps.google.com/?cid=17063853559905251951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-sospesa-guest-house-spa-bassano-romano.it.html

### 18. La Noce Appartamenti Agriturismo
- **id:** `21f9cc4e-eea1-4d49-87e8-321622026452`
- **source:** onboarding
- **slug:** `la-noce-appartamenti-agriturismo-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via San Pietro, snc, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-noce-appartamenti-agriturismo-bassano-romano
- **sito:** https://la-noce-appartamenti-agriturismo.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=9905706447553158413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-noce-appartamenti-agriturismo-bassano-romano.it.html

### 19. Monastero San Vincenzo M.
- **id:** `1bcad432-fba1-4a7d-a29e-0dcd4e8acea5`
- **source:** onboarding
- **slug:** `monastero-san-vincenzo-m-bassano-romano`
- **città:** Bassano Romano
- **indirizzo:** Via S. Vincenzo, 88, 01030 Bassano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-san-vincenzo-m-bassano-romano
- **sito:** http://www.monastica.info/
- **Google Maps:** https://maps.google.com/?cid=13477398324693841186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-san-vincenzo-m-bassano-romano.it.html

### 20. American Motel
- **id:** `3096f35d-300a-4d3e-85b1-8b58e5a58cf5`
- **source:** onboarding
- **slug:** `american-motel-bassiano`
- **città:** Bassiano
- **indirizzo:** Via Pontina km 63,400, 04012 Cisterna di Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/american-motel-bassiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10048105507836190447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/american-motel-bassiano.it.html

### 21. B&B Piazza Roma
- **id:** `3e64566d-ab1c-400d-8ad1-63c72680b4fe`
- **source:** onboarding
- **slug:** `b-b-piazza-roma-bassiano`
- **città:** Bassiano
- **indirizzo:** 〒04010, Provincia di Latina, Norma, ローマ広場 1
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-roma-bassiano
- **sito:** https://bnbpiazzaroma.it/
- **Google Maps:** https://maps.google.com/?cid=4950407076986307507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-roma-bassiano.it.html

### 22. Eco House San Michele
- **id:** `9285f891-2466-4129-99ec-aefcb42c7020`
- **source:** onboarding
- **slug:** `eco-house-san-michele-bassiano`
- **città:** Bassiano
- **indirizzo:** Via dei Monti Lepini, 69 SS156 dei Monti Lepini, 69, 04100 Borgo San Michele LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-house-san-michele-bassiano
- **sito:** http://www.ecohousesanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=15661526607387226809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-house-san-michele-bassiano.it.html

### 23. Hotel Degli Aranci
- **id:** `e300ee9d-44ed-4a57-bd4b-6daf00f88c2a`
- **source:** onboarding
- **slug:** `hotel-degli-aranci-bassiano`
- **città:** Bassiano
- **indirizzo:** V. Appia, 04012 Cisterna di Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-degli-aranci-bassiano
- **sito:** http://www.hoteldegliaranci.it/
- **Google Maps:** https://maps.google.com/?cid=15607475496430383981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-degli-aranci-bassiano.it.html

### 24. Hotel Excelsior
- **id:** `25401a62-3327-404d-ac22-3f9e4b0b7568`
- **source:** onboarding
- **slug:** `hotel-excelsior-bassiano`
- **città:** Bassiano
- **indirizzo:** P.le Lelia Caetani, 04100 Latina Scalo LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-bassiano
- **sito:** http://www.gruppoflamini.it/HOTEL_EXCELSIOR/
- **Google Maps:** https://maps.google.com/?cid=12017393087473254908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-bassiano.it.html

### 25. All' Ombra Del Castello
- **id:** `29a2a49c-f728-40c2-b6fc-3b118fa250f4`
- **source:** onboarding
- **slug:** `all-ombra-del-castello-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Molino, 60, 12060 Cigliè CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-ombra-del-castello-bastia-mondov
- **sito:** http://www.allombradelcastello.com/
- **Google Maps:** https://maps.google.com/?cid=6361193500119789305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-ombra-del-castello-bastia-mondov.it.html

### 26. Alpi del Mare
- **id:** `d8d7f1b7-c233-4e0e-9506-c2b0ca7b05c5`
- **source:** onboarding
- **slug:** `alpi-del-mare-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Piazza Mellano, 15, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpi-del-mare-bastia-mondov
- **sito:** http://www.hotelalpidelmare.it/
- **Google Maps:** https://maps.google.com/?cid=6035480825615219848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpi-del-mare-bastia-mondov.it.html

### 27. B&B HOTELS Park Hotel Mondovì
- **id:** `4893d421-48cb-4138-8510-bcd9a3279a19`
- **source:** onboarding
- **slug:** `b-b-hotels-park-hotel-mondovi-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Pietro Delvecchio, 2, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotels-park-hotel-mondovi-bastia-mondov
- **sito:** https://www.hotel-bb.com/it/hotel/mondovi?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=1353240214657041768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotels-park-hotel-mondovi-bastia-mondov.it.html

### 28. B&B Torre in Langa
- **id:** `949dc52c-0ac7-4acd-a425-3e0a2733dfd7`
- **source:** onboarding
- **slug:** `b-b-torre-in-langa-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Garibaldi, 67, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-in-langa-bastia-mondov
- **sito:** http://www.torreinlanga.it/
- **Google Maps:** https://maps.google.com/?cid=10517823933481100024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-in-langa-bastia-mondov.it.html

### 29. B&B Vista Sulle Langhe
- **id:** `2dc38dd0-d362-43fc-9078-e8764880788e`
- **source:** onboarding
- **slug:** `b-b-vista-sulle-langhe-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** Via Roma, 1, 12061 Carrù CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vista-sulle-langhe-bastia-mondov
- **sito:** http://www.vistalanghe.it/
- **Google Maps:** https://maps.google.com/?cid=8117030054166709452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vista-sulle-langhe-bastia-mondov.it.html

### 30. ca' del magu
- **id:** `b9e3ce12-11d1-4930-a5f5-a122d9463aca`
- **source:** onboarding
- **slug:** `ca-del-magu-bastia-mondov`
- **città:** Bastia Mondovì
- **indirizzo:** via valmoretto, 9, 12080 San Michele Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-magu-bastia-mondov
- **sito:** https://cadelmagu.it/
- **Google Maps:** https://maps.google.com/?cid=9604780268410481614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-magu-bastia-mondov.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
