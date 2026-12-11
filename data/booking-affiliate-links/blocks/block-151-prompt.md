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

## Batch 151 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Masseria Belfiore
- **id:** `e47eb94c-231c-4021-85e6-356d6059acc9`
- **source:** onboarding
- **slug:** `masseria-belfiore-belfiore`
- **città:** Belfiore
- **indirizzo:** S.P. 28 Ostuni – Francavilla Fontana Km 6, 72017 Contrada Boccadoro, Ostuni BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-belfiore-belfiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10385225019270592197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-belfiore-belfiore.it.html

### 2. B&B "La Pace"
- **id:** `5048ee63-63a6-440f-8661-b8f86df30b04`
- **source:** onboarding
- **slug:** `b-b-la-pace-belforte-all-isauro`
- **città:** Belforte all'Isauro
- **indirizzo:** Località Campo Località Bottegno snc, 61026 Belforte all'isauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pace-belforte-all-isauro
- **sito:** http://www.la-pace.it/
- **Google Maps:** https://maps.google.com/?cid=3065389131446055693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pace-belforte-all-isauro.it.html

### 3. Hotel Arca
- **id:** `21379895-ce4d-4e61-bb48-8d2f1f3caa9e`
- **source:** onboarding
- **slug:** `hotel-arca-belforte-all-isauro`
- **città:** Belforte all'Isauro
- **indirizzo:** Via P. Gori, 71, 61028 Sassocorvaro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arca-belforte-all-isauro
- **sito:** https://hotel-arca.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=6813041177492868567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arca-belforte-all-isauro.it.html

### 4. Hotel Ristorante Santa Chiara da Franco
- **id:** `281dc980-73ad-4cf1-92a7-ed0a51fa17be`
- **source:** onboarding
- **slug:** `hotel-ristorante-santa-chiara-da-franco-belforte-all-isauro`
- **città:** Belforte all'Isauro
- **indirizzo:** Corso Giuseppe Garibaldi, 26, 61048 Sant'Angelo in Vado PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-santa-chiara-da-franco-belforte-all-isauro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9928426784820008594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-santa-chiara-da-franco-belforte-all-isauro.it.html

### 5. Palazzo Santinelli B&b
- **id:** `ac3cfe3a-e08e-4178-803d-b8e900a418bf`
- **source:** onboarding
- **slug:** `palazzo-santinelli-b-b-belforte-all-isauro`
- **città:** Belforte all'Isauro
- **indirizzo:** Corso Giuseppe Garibaldi, 20, 61048 Sant'Angelo in Vado PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-santinelli-b-b-belforte-all-isauro
- **sito:** https://palazzosantinelli.it/
- **Google Maps:** https://maps.google.com/?cid=178844235363607869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-santinelli-b-b-belforte-all-isauro.it.html

### 6. Azzurro di Vallepietra
- **id:** `e36e28e4-ff7a-4123-ac16-07f2ba9736e0`
- **source:** onboarding
- **slug:** `azzurro-di-vallepietra-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Contrada Case Nuove 13/a, 62020 Camporotondo di Fiastrone MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azzurro-di-vallepietra-belforte-del-chienti
- **sito:** https://www.azzurrodivallepietra.it/
- **Google Maps:** https://maps.google.com/?cid=11827304921259884521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azzurro-di-vallepietra-belforte-del-chienti.it.html

### 7. b&b antegiano
- **id:** `5a73b268-5c50-4ab8-81c3-794962addbc0`
- **source:** onboarding
- **slug:** `b-b-antegiano-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Madonna d'Antegiano, 3, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antegiano-belforte-del-chienti
- **sito:** http://www.bbantegiano.com/
- **Google Maps:** https://maps.google.com/?cid=16057234776842265327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antegiano-belforte-del-chienti.it.html

### 8. B&B La Mimosa
- **id:** `e463ed0f-0373-4c3b-9dac-3354bacbdfc5`
- **source:** onboarding
- **slug:** `b-b-la-mimosa-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Palmiro Togliatti, 10, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mimosa-belforte-del-chienti
- **sito:** http://www.beb-lamimosa.it/
- **Google Maps:** https://maps.google.com/?cid=8133348237397299262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mimosa-belforte-del-chienti.it.html

### 9. Bed & Breakfast La Pinturetta
- **id:** `73278808-60a4-4409-8a27-d4e2f4850a87`
- **source:** onboarding
- **slug:** `bed-breakfast-la-pinturetta-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Fornaci, 26, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-pinturetta-belforte-del-chienti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10136500235698193053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-pinturetta-belforte-del-chienti.it.html

### 10. Chiaroscuro Belforte Del Chienti Hotel
- **id:** `fc1b0065-12c5-4ee4-b86c-66a7fb28cac1`
- **source:** onboarding
- **slug:** `chiaroscuro-belforte-del-chienti-hotel-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Nazionale, 29, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiaroscuro-belforte-del-chienti-hotel-belforte-del-chienti
- **sito:** https://www.ristorantechiaroscuro.it/belforte-del-chienti-hotel/
- **Google Maps:** https://maps.google.com/?cid=11198501534126203261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiaroscuro-belforte-del-chienti-hotel-belforte-del-chienti.it.html

### 11. Collina d’Oro
- **id:** `6ea36e1e-6b4b-4a0b-b418-2a0f3b8c42c0`
- **source:** onboarding
- **slug:** `collina-d-oro-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Fornaci sabine, 6, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/collina-d-oro-belforte-del-chienti
- **sito:** http://www.collinadoro.it/
- **Google Maps:** https://maps.google.com/?cid=6945333981089505330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/collina-d-oro-belforte-del-chienti.it.html

### 12. Coroncina Country Relais
- **id:** `23bf77a1-ceaa-45b8-94d5-1528106aec56`
- **source:** onboarding
- **slug:** `coroncina-country-relais-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Fossa, 1, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/coroncina-country-relais-belforte-del-chienti
- **sito:** https://coroncina.it/
- **Google Maps:** https://maps.google.com/?cid=1157702469198977095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/coroncina-country-relais-belforte-del-chienti.it.html

### 13. Country House L'Incanto dei Sibillini
- **id:** `d09db1bb-1359-490b-9a4e-0df7fb98d624`
- **source:** onboarding
- **slug:** `country-house-l-incanto-dei-sibillini-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** SP 502, Km 68/750, 62020 Casigliano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-l-incanto-dei-sibillini-belforte-del-chienti
- **sito:** https://www.lincantodeisibillini.com/
- **Google Maps:** https://maps.google.com/?cid=13540508371439179491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-l-incanto-dei-sibillini-belforte-del-chienti.it.html

### 14. Hotel Ristorante Il Cavaliere
- **id:** `58dad9e6-0355-49b0-8cb2-3e33dbd9774b`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-cavaliere-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Mariani, 33, 62032 Polverina MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-cavaliere-belforte-del-chienti
- **sito:** http://www.hotelilcavaliere.com/
- **Google Maps:** https://maps.google.com/?cid=4822796155412531090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-cavaliere-belforte-del-chienti.it.html

### 15. Il Villino Bed & Breakfast
- **id:** `16a8ebba-7b9e-4ed6-94f9-8c0d7e65893c`
- **source:** onboarding
- **slug:** `il-villino-bed-breakfast-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Giuseppe Piccioni, 3, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-villino-bed-breakfast-belforte-del-chienti
- **sito:** http://www.il-villino.com/
- **Google Maps:** https://maps.google.com/?cid=3606844165000484389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-villino-bed-breakfast-belforte-del-chienti.it.html

### 16. Palazzo Bonfranceschi - residenza d'epoca
- **id:** `5a6a579e-82a4-4690-9a50-d7a0f625fecd`
- **source:** onboarding
- **slug:** `palazzo-bonfranceschi-residenza-d-epoca-belforte-del-chienti`
- **città:** Belforte del Chienti
- **indirizzo:** Via Camillo Benso Conte di Cavour, 14, 62020 Belforte del Chienti MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bonfranceschi-residenza-d-epoca-belforte-del-chienti
- **sito:** https://palazzobonfranceschi.com/
- **Google Maps:** https://maps.google.com/?cid=2124114289268903642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bonfranceschi-residenza-d-epoca-belforte-del-chienti.it.html

### 17. Cascina Giardini B&B
- **id:** `bd185fd8-b3c7-48f9-94be-7db4a7d3dce2`
- **source:** onboarding
- **slug:** `cascina-giardini-b-b-belforte-monferrato`
- **città:** Belforte Monferrato
- **indirizzo:** 12051 Ricca-San Rocco Cherasca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-giardini-b-b-belforte-monferrato
- **sito:** http://www.cascinagiardini.it/
- **Google Maps:** https://maps.google.com/?cid=17730276461582583718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-giardini-b-b-belforte-monferrato.it.html

### 18. Hotel Belforte
- **id:** `706116ec-fe44-429d-8da2-97dc3e8b951e`
- **source:** onboarding
- **slug:** `hotel-belforte-belforte-monferrato`
- **città:** Belforte Monferrato
- **indirizzo:** Regione Fornace, 6, 15070 Belforte Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belforte-belforte-monferrato
- **sito:** http://www.hotelbelforte.com/
- **Google Maps:** https://maps.google.com/?cid=615229007244279929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belforte-belforte-monferrato.it.html

### 19. Vitae di Langa - Agriturismo
- **id:** `6d98d000-434d-4713-89ff-3f362c0d71c5`
- **source:** onboarding
- **slug:** `vitae-di-langa-agriturismo-belforte-monferrato`
- **città:** Belforte Monferrato
- **indirizzo:** Via Guido Cane, 110, 12055 Valle Talloria CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vitae-di-langa-agriturismo-belforte-monferrato
- **sito:** https://www.vitaedilanga.com/
- **Google Maps:** https://maps.google.com/?cid=15551570277111299656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vitae-di-langa-agriturismo-belforte-monferrato.it.html

### 20. Hotel Cavaliere
- **id:** `fb96f681-918a-43c9-96d0-55a22de48804`
- **source:** onboarding
- **slug:** `hotel-cavaliere-albuzzano`
- **città:** Belgioioso
- **indirizzo:** Via Felice Cavallotti, 50, 27011 Belgioioso PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavaliere-albuzzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13094271615033229629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavaliere-albuzzano.it.html

### 21. B&B " Il Folletto del Lago "
- **id:** `3915d0dc-0df5-4a84-b056-fdf833751917`
- **source:** onboarding
- **slug:** `b-b-il-folletto-del-lago-belgirate`
- **città:** Belgirate
- **indirizzo:** CIN : IT103064C1243MAN4Y, Via Santi Giacomo e Filippo, 1, 28838 Levo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-folletto-del-lago-belgirate
- **sito:** http://www.ilfollettodellago.com/
- **Google Maps:** https://maps.google.com/?cid=17851753093370750650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-folletto-del-lago-belgirate.it.html

### 22. B&B I Carcioni
- **id:** `80dbafde-709d-4dbc-ac67-4f8d2fcf7868`
- **source:** onboarding
- **slug:** `b-b-i-carcioni-belgirate`
- **città:** Belgirate
- **indirizzo:** Via Carcioni, 9a, 28832 Carcioni VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-carcioni-belgirate
- **sito:** https://thehoteldetail.com/apartment-i-carcioni-pool-amp-spa-italy
- **Google Maps:** https://maps.google.com/?cid=10201141715154716641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-carcioni-belgirate.it.html

### 23. B&B Il Cappellaio di Erika
- **id:** `f26eb84d-a04d-4031-999f-1daf385f749a`
- **source:** onboarding
- **slug:** `b-b-il-cappellaio-di-erika-belgirate`
- **città:** Belgirate
- **indirizzo:** Via Italia, 114, 28833 Carpugnino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cappellaio-di-erika-belgirate
- **sito:** http://www.ilcappellaiodierika.com/
- **Google Maps:** https://maps.google.com/?cid=10384949106851838469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cappellaio-di-erika-belgirate.it.html

### 24. B&B il Poggiolo
- **id:** `f95629d5-0f10-44f5-bd4e-c49bb995f055`
- **source:** onboarding
- **slug:** `b-b-il-poggiolo-belgirate`
- **città:** Belgirate
- **indirizzo:** Via della Motta, 3, 28838 Someraro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggiolo-belgirate
- **sito:** http://www.ilpoggiolosomeraro.it/
- **Google Maps:** https://maps.google.com/?cid=6343993033233042066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggiolo-belgirate.it.html

### 25. B&B La Ciliegia Bianca
- **id:** `9b177992-21ee-44d8-a247-2b4e715a2d97`
- **source:** onboarding
- **slug:** `b-b-la-ciliegia-bianca-belgirate`
- **città:** Belgirate
- **indirizzo:** Via per Magognino, 3, 28832 Belgirate VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ciliegia-bianca-belgirate
- **sito:** https://beb.it/laciliegiabianca
- **Google Maps:** https://maps.google.com/?cid=2205009635396332918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ciliegia-bianca-belgirate.it.html

### 26. Bed & Breakfast Torre Lara
- **id:** `a63dee15-c756-4b42-bf43-1c38b0229eb9`
- **source:** onboarding
- **slug:** `bed-breakfast-torre-lara-belgirate`
- **città:** Belgirate
- **indirizzo:** Via per Lesa, 1, 28832 Belgirate VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-torre-lara-belgirate
- **sito:** http://www.bedandbreakfasttorrelara.com/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=7697495381176575008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-torre-lara-belgirate.it.html

### 27. Heavenly Lago Maggiore – Casa Vacanze
- **id:** `874c50e2-f091-4b67-b1e3-6d0add8b5c6a`
- **source:** onboarding
- **slug:** `heavenly-lago-maggiore-casa-vacanze-belgirate`
- **città:** Belgirate
- **indirizzo:** Via Panorama, 7, 28832 Belgirate VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/heavenly-lago-maggiore-casa-vacanze-belgirate
- **sito:** https://heavenlylagomaggiore.com/appartamento
- **Google Maps:** https://maps.google.com/?cid=3319114090761794317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/heavenly-lago-maggiore-casa-vacanze-belgirate.it.html

### 28. Le Orchidee del Lago Maggiore - La Ghirlandina B&B
- **id:** `4f72aca9-6756-4762-a38c-75266dee6dd2`
- **source:** onboarding
- **slug:** `le-orchidee-del-lago-maggiore-la-ghirlandina-b-b-belgirate`
- **città:** Belgirate
- **indirizzo:** Via per Magognino, 21, 28832 Belgirate VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-orchidee-del-lago-maggiore-la-ghirlandina-b-b-belgirate
- **sito:** https://orchidslagomaggiore.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=9130387732481867650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-orchidee-del-lago-maggiore-la-ghirlandina-b-b-belgirate.it.html

### 29. Relais Casali della Cisterna
- **id:** `b2c0b9cb-dabb-4dbb-94b9-c8ae131bfeb8`
- **source:** onboarding
- **slug:** `relais-casali-della-cisterna-belgirate`
- **città:** Belgirate
- **indirizzo:** Str. Vecchia alle Sale, 6, 28832 Belgirate VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-casali-della-cisterna-belgirate
- **sito:** http://www.casalidellacisterna.it/
- **Google Maps:** https://maps.google.com/?cid=14191145361947664400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-casali-della-cisterna-belgirate.it.html

### 30. Agriturismo Zarita
- **id:** `7fee18c2-e029-4b86-aefa-4381d02c427e`
- **source:** onboarding
- **slug:** `agriturismo-zarita-bella`
- **città:** Bella
- **indirizzo:** 85051 Bella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zarita-bella
- **sito:** https://www.facebook.com/pages/Agriturismo-Zarita/133110500154919
- **Google Maps:** https://maps.google.com/?cid=1468193224298890414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zarita-bella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
