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

## Batch 513 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta del Barone
- **id:** `26d6db77-f1fd-4148-a323-b0c1b89d3305`
- **source:** onboarding
- **slug:** `tenuta-del-barone-penango`
- **città:** Penango
- **indirizzo:** Via Barone, 18, 14030 Penango AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-del-barone-penango
- **sito:** http://www.tenutadelbarone.it/
- **Google Maps:** https://maps.google.com/?cid=5023493169301121861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-del-barone-penango.it.html

### 2. B&B Arcobaleno
- **id:** `bcc9ea8a-6b33-4146-adb9-62f2e683e955`
- **source:** onboarding
- **slug:** `b-b-arcobaleno-penna-sant-andrea`
- **città:** Penna Sant'Andrea
- **indirizzo:** Via Benedetto Croce, 23, 64039 Penna Sant'Andrea TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcobaleno-penna-sant-andrea
- **sito:** https://www.facebook.com/BB-Arcobaleno-126574578087356/
- **Google Maps:** https://maps.google.com/?cid=6723109261517982465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcobaleno-penna-sant-andrea.it.html

### 3. Hotel il Duca del Montefeltro
- **id:** `cfa530c5-b1e4-46da-a464-e3682411d16f`
- **source:** onboarding
- **slug:** `hotel-il-duca-del-montefeltro-carpegna`
- **città:** Pennabilli
- **indirizzo:** Via Moro Aldo, 12, 47864 Pennabilli RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-duca-del-montefeltro-carpegna
- **sito:** http://www.hotelducamontefeltro.it/
- **Google Maps:** https://maps.google.com/?cid=15127845843253141552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-duca-del-montefeltro-carpegna.it.html

### 4. Podere Fabbrani
- **id:** `ab5013a1-fd8f-4a10-8d0b-011be59ee578`
- **source:** onboarding
- **slug:** `podere-fabbrani-carpegna`
- **città:** Pennabilli
- **indirizzo:** Rovine di Cavedale, 47864 Pennabilli RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-fabbrani-carpegna
- **sito:** https://beb.it/poderefabbrani
- **Google Maps:** https://maps.google.com/?cid=12613910736877163142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-fabbrani-carpegna.it.html

### 5. i tre falchi Bed & Breakfast
- **id:** `33ca6042-6bea-43cb-ad94-32cc7d6fb098`
- **source:** onboarding
- **slug:** `i-tre-falchi-bed-breakfast-pennadomo`
- **città:** Pennadomo
- **indirizzo:** Contrada Tutoglio, 14, 66040 Pennadomo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-falchi-bed-breakfast-pennadomo
- **sito:** http://www.itrefalchi.eu/
- **Google Maps:** https://maps.google.com/?cid=5747970517377505545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-falchi-bed-breakfast-pennadomo.it.html

### 6. Pennadomo Climbing House
- **id:** `6e9ac58a-05d1-4a04-88b1-a40325ce743d`
- **source:** onboarding
- **slug:** `pennadomo-climbing-house-pennadomo`
- **città:** Pennadomo
- **indirizzo:** Via Orientale, 66040 Pennadomo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pennadomo-climbing-house-pennadomo
- **sito:** https://www.pennadomoclimbinghouse.com/
- **Google Maps:** https://maps.google.com/?cid=9286499969116986855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pennadomo-climbing-house-pennadomo.it.html

### 7. B&B Lo Gnomo
- **id:** `e8e30ac7-43ca-4efc-af6e-fe017b9d64b4`
- **source:** onboarding
- **slug:** `b-b-lo-gnomo-pennapiedimonte`
- **città:** Pennapiedimonte
- **indirizzo:** via Capocciato - via Umberto Primo 43, 66010 Pennapiedimonte CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-gnomo-pennapiedimonte
- **sito:** https://www.bedandbreakfastlognomo.it/
- **Google Maps:** https://maps.google.com/?cid=5088277701643339007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-gnomo-pennapiedimonte.it.html

### 8. Bed and Breakfast Casa Donà
- **id:** `12ed33e5-67bc-4c7e-9320-3b5758fd660f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-dona-arsita`
- **città:** Penne
- **indirizzo:** Contrada Localita Casale, 17, 65017 Penne PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-dona-arsita
- **sito:** http://bnb-casa-dona.com.es/
- **Google Maps:** https://maps.google.com/?cid=11314856451001230548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-dona-arsita.it.html

### 9. Colle degli Angeli
- **id:** `da462e4e-33e6-4b6e-b850-90f16e56be89`
- **source:** onboarding
- **slug:** `colle-degli-angeli-arsita`
- **città:** Penne
- **indirizzo:** Vico de Santis, 65017 Penne PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-degli-angeli-arsita
- **sito:** https://www.bbcolledegliangeli.it/
- **Google Maps:** https://maps.google.com/?cid=4177715026006329347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-degli-angeli-arsita.it.html

### 10. Ducarelli B&B
- **id:** `c2ac021a-46dd-40ea-86a5-10ded590d808`
- **source:** onboarding
- **slug:** `ducarelli-b-b-pentone`
- **città:** Pentone
- **indirizzo:** Via Giardino, 47, 88050 Pentone CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ducarelli-b-b-pentone
- **sito:** https://www.facebook.com/Ducarelli-BB-256681001652410/?ref=page_internal
- **Google Maps:** https://maps.google.com/?cid=14874652658945239879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ducarelli-b-b-pentone.it.html

### 11. B&B La Nuova Stella
- **id:** `8aac2750-5b2d-407f-84f9-0ad6d0b7d1e0`
- **source:** onboarding
- **slug:** `b-b-la-nuova-stella-perano`
- **città:** Perano
- **indirizzo:** Via Quadroni, 160, 66040 Perano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-nuova-stella-perano
- **sito:** https://m.facebook.com/lanuovastella/
- **Google Maps:** https://maps.google.com/?cid=16754545090018260380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-nuova-stella-perano.it.html

### 12. Hotel Ristorante Val di Sangro
- **id:** `72e3c742-78f0-4ca4-bae7-de3870e935cf`
- **source:** onboarding
- **slug:** `hotel-ristorante-val-di-sangro-perano`
- **città:** Perano
- **indirizzo:** c.da san tommaso, 121, 66040 Perano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-val-di-sangro-perano
- **sito:** https://hotelvaldisangro.com/
- **Google Maps:** https://maps.google.com/?cid=11544276644692504949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-val-di-sangro-perano.it.html

### 13. Il Castello di Perano
- **id:** `62b43da1-8cda-413f-b8d3-39fe33e89d61`
- **source:** onboarding
- **slug:** `il-castello-di-perano-perano`
- **città:** Perano
- **indirizzo:** Piane d'Archi-Quadroni, 66040 Perano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-di-perano-perano
- **sito:** https://www.ilcastellodiperano.it/
- **Google Maps:** https://maps.google.com/?cid=2073605193663281153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-di-perano-perano.it.html

### 14. Nonno Peppe B&B
- **id:** `26768023-192c-490f-a79e-06100f13089b`
- **source:** onboarding
- **slug:** `nonno-peppe-b-b-perano`
- **città:** Perano
- **indirizzo:** Via Maligni, 6, 66040 Perano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonno-peppe-b-b-perano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4490346453519117551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonno-peppe-b-b-perano.it.html

### 15. Ristorante Pizzeria Hotel La Lanterna nel bosco
- **id:** `d0a8d3ab-4db3-43e4-af21-87bef18b5bd5`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-hotel-la-lanterna-nel-bosco-armungia`
- **città:** Perdasdefogu
- **indirizzo:** Loc. Su tettioni, 08046 Perdasdefogu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-hotel-la-lanterna-nel-bosco-armungia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2113196321358572031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-hotel-la-lanterna-nel-bosco-armungia.it.html

### 16. Agriturismo Casteldoria di Rosso Francesco
- **id:** `b27071a2-661c-4b65-904c-79db174ed4fc`
- **source:** onboarding
- **slug:** `agriturismo-casteldoria-di-rosso-francesco-perfugas`
- **città:** Perfugas
- **indirizzo:** SP92, 07030 Perfugas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casteldoria-di-rosso-francesco-perfugas
- **sito:** https://www.casteldoria.it/
- **Google Maps:** https://maps.google.com/?cid=3183614591809507440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casteldoria-di-rosso-francesco-perfugas.it.html

### 17. B&B Pani Silvio
- **id:** `e04fc4d2-b5ed-4149-8da0-8b5c8e7ebd72`
- **source:** onboarding
- **slug:** `b-b-pani-silvio-perfugas`
- **città:** Perfugas
- **indirizzo:** Via Giacomo Leopardi, 6, 07034 Perfugas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pani-silvio-perfugas
- **sito:** http://bbpanisilvio.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=7145651917792063727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pani-silvio-perfugas.it.html

### 18. Borgo Lu Puleu
- **id:** `c41d461b-cf24-42a1-9de1-03777cc64dbd`
- **source:** onboarding
- **slug:** `borgo-lu-puleu-perfugas`
- **città:** Perfugas
- **indirizzo:** Loc. Su Puleu, 07034 Perfugas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-lu-puleu-perfugas
- **sito:** http://www.borgolupuleu.it/
- **Google Maps:** https://maps.google.com/?cid=8620948751870516121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-lu-puleu-perfugas.it.html

### 19. Albergo Aurora
- **id:** `52389141-309e-4398-b51f-63f8d093d906`
- **source:** onboarding
- **slug:** `albergo-aurora-pergine-valsugana`
- **città:** Pergine Valsugana
- **indirizzo:** Via Lungolago, 16, 38057 Pergine Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aurora-pergine-valsugana
- **sito:** http://www.hotel-aurora.it/
- **Google Maps:** https://maps.google.com/?cid=11031179234084392090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aurora-pergine-valsugana.it.html

### 20. B&B Alba sul Lago
- **id:** `0d065243-c43c-4172-a8db-f9843d5faa07`
- **source:** onboarding
- **slug:** `b-b-alba-sul-lago-pergine-valsugana`
- **città:** Pergine Valsugana
- **indirizzo:** Maso Toldi, 5, 38057 Pergine Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alba-sul-lago-pergine-valsugana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10868763293384379365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alba-sul-lago-pergine-valsugana.it.html

### 21. Hotel Al Ponte
- **id:** `a8ae5c5e-44da-495b-91a9-40e1c7ba4f76`
- **source:** onboarding
- **slug:** `hotel-al-ponte-pergine-valsugana`
- **città:** Pergine Valsugana
- **indirizzo:** Località Maso Grillo, 4, 38057 Pergine Valsugana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-ponte-pergine-valsugana
- **sito:** http://www.alponte.net/
- **Google Maps:** https://maps.google.com/?cid=8539266321253365383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-ponte-pergine-valsugana.it.html

### 22. Agriturismo Alla Vecchia Quercia
- **id:** `22e3165d-4301-4a18-a722-86cb396ba6ea`
- **source:** onboarding
- **slug:** `agriturismo-alla-vecchia-quercia-pergola`
- **città:** Pergola
- **indirizzo:** Via Montaiate, 26, 61045 Pergola PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alla-vecchia-quercia-pergola
- **sito:** http://www.vecchiaquercia.it/
- **Google Maps:** https://maps.google.com/?cid=13889383845005114616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alla-vecchia-quercia-pergola.it.html

### 23. Agriturismo Lo Sgorzolo
- **id:** `b8d8fa86-9fe7-48c1-b40f-8e43cacb6c9e`
- **source:** onboarding
- **slug:** `agriturismo-lo-sgorzolo-barbara`
- **città:** Pergola
- **indirizzo:** Via Montesecco, 67, 61045 Pergola PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lo-sgorzolo-barbara
- **sito:** http://www.losgorzolo.it/
- **Google Maps:** https://maps.google.com/?cid=15872704423323527377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lo-sgorzolo-barbara.it.html

### 24. B&B Il Pianolo
- **id:** `405fdf0e-c071-4a9b-84c0-cd11182222d3`
- **source:** onboarding
- **slug:** `b-b-il-pianolo-perinaldo`
- **città:** Perinaldo
- **indirizzo:** Loc. Villa, 8, 18030 Perinaldo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pianolo-perinaldo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7395191100428497619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pianolo-perinaldo.it.html

### 25. B&B Antonella
- **id:** `4246f4de-ff91-4ce3-97ad-85486fb3215e`
- **source:** onboarding
- **slug:** `b-b-antonella-perito`
- **città:** Perito
- **indirizzo:** Via Ortale, 6, 84060 Perito SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antonella-perito
- **sito:** https://www.bnbantonellacilento.it/
- **Google Maps:** https://maps.google.com/?cid=5892825511794895562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antonella-perito.it.html

### 26. Bed and Breakfast Soffio di Vento
- **id:** `42305d0b-b419-4fc7-bb73-961751f86189`
- **source:** onboarding
- **slug:** `bed-and-breakfast-soffio-di-vento-carema`
- **città:** Perloz
- **indirizzo:** Località Tour d'Hereraz, 11, 11020 Perloz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-soffio-di-vento-carema
- **sito:** https://www.soffiodivento.it/
- **Google Maps:** https://maps.google.com/?cid=6227797683049498468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-soffio-di-vento-carema.it.html

### 27. Cà Borgo delle Rane
- **id:** `2e55b1ef-867e-477f-bc64-0792eb7e13c9`
- **source:** onboarding
- **slug:** `ca-borgo-delle-rane-pernumia`
- **città:** Pernumia
- **indirizzo:** Via Savellon, 24, 35020 Pernumia PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-borgo-delle-rane-pernumia
- **sito:** http://www.caborgodellerane.it/
- **Google Maps:** https://maps.google.com/?cid=1923112475147098050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-borgo-delle-rane-pernumia.it.html

### 28. ALEXA CASA VACANZE
- **id:** `2638a7c2-093b-41be-8f23-d0a2e5d9662e`
- **source:** onboarding
- **slug:** `alexa-casa-vacanze-pero`
- **città:** Pero
- **indirizzo:** Strada Statale del Sempione, 61, 20016 Pero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alexa-casa-vacanze-pero
- **sito:** http://alexa-casa-vacanze.com.es/
- **Google Maps:** https://maps.google.com/?cid=11064760910618795765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alexa-casa-vacanze-pero.it.html

### 29. La casa di M:D M
- **id:** `f778aea5-61cb-4172-b6c0-b4f4b751edd1`
- **source:** onboarding
- **slug:** `la-casa-di-m-d-m-breda-di-piave`
- **città:** Pero
- **indirizzo:** Via Brigata Emilia, 10a, 31030 Pero TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-m-d-m-breda-di-piave
- **sito:** https://airbnb.com/h/la-casa-di-m-dm
- **Google Maps:** https://maps.google.com/?cid=2456284971141318310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-m-d-m-breda-di-piave.it.html

### 30. Affittacamere Maison Manu
- **id:** `f4d462f3-c160-482f-afc7-9696c61dc538`
- **source:** onboarding
- **slug:** `affittacamere-maison-manu-perosa-argentina`
- **città:** Perosa Argentina
- **indirizzo:** Piazza Guglielmo Marconi, 3, 10063 Perosa Argentina TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-maison-manu-perosa-argentina
- **sito:** http://www.maisonmanu.it/
- **Google Maps:** https://maps.google.com/?cid=18800523651733326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-maison-manu-perosa-argentina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
