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

## Batch 471 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Bike La Stalla Guest House
- **id:** `ddfccfcb-979b-4ec4-abbd-e1e17b7d2dbf`
- **source:** onboarding
- **slug:** `bed-bike-la-stalla-guest-house-montecrestese`
- **città:** Montecrestese
- **indirizzo:** Via Pontetto, 50, 28864 Montecrestese VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bike-la-stalla-guest-house-montecrestese
- **sito:** https://bedandbikelastalla.it/
- **Google Maps:** https://maps.google.com/?cid=13799246343654774665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bike-la-stalla-guest-house-montecrestese.it.html

### 2. Hotel Del Duca
- **id:** `b5b179ac-779c-4aed-8fd0-a3c64439dc69`
- **source:** onboarding
- **slug:** `hotel-del-duca-montedinove`
- **città:** Montedinove
- **indirizzo:** Via Giosuè del Duca, 15, 63069 Montedinove AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-duca-montedinove
- **sito:** http://www.hoteldelduca.com/
- **Google Maps:** https://maps.google.com/?cid=1238508451004926676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-duca-montedinove.it.html

### 3. Albergo Diffuso Montedoro
- **id:** `9db3fe5e-4110-4fb3-9143-389bdc3f0063`
- **source:** onboarding
- **slug:** `albergo-diffuso-montedoro-montedoro`
- **città:** Montedoro
- **indirizzo:** Via Flaminia, 1, 93010 Montedoro CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-montedoro-montedoro
- **sito:** https://albergo.tourmontedoro.com/albergo
- **Google Maps:** https://maps.google.com/?cid=12261456621016098895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-montedoro-montedoro.it.html

### 4. Bellavigna Country House
- **id:** `a1e9edd0-bbcd-457b-9fca-3e60cbe83934`
- **source:** onboarding
- **slug:** `bellavigna-country-house-montefalcione`
- **città:** Montefalcione
- **indirizzo:** Contrada Carrani, 83030 Montefalcione AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavigna-country-house-montefalcione
- **sito:** http://www.bellavigna.it/
- **Google Maps:** https://maps.google.com/?cid=12406779764103639004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavigna-country-house-montefalcione.it.html

### 5. Agriturismo Villaggio Green
- **id:** `2c837238-458d-4f1c-84a9-756b3ed8e585`
- **source:** onboarding
- **slug:** `agriturismo-villaggio-green-montefalco`
- **città:** Montefalco
- **indirizzo:** Località Polzella, 35, 06036 Montefalco PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villaggio-green-montefalco
- **sito:** http://montefalcoagriturismovillaggiogreen.it/
- **Google Maps:** https://maps.google.com/?cid=2963241734042307842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villaggio-green-montefalco.it.html

### 6. Monolocale Lori
- **id:** `90387c0b-f8e8-4930-bcca-c044730c59a3`
- **source:** onboarding
- **slug:** `monolocale-lori-montefalco`
- **città:** Montefalco
- **indirizzo:** via pietrauta, 54, 06036 Montefalco PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monolocale-lori-montefalco
- **sito:** http://monolocale-lori.com.es/
- **Google Maps:** https://maps.google.com/?cid=3853466276431023655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monolocale-lori-montefalco.it.html

### 7. Nuovo Mondo
- **id:** `d69df285-f03e-4783-b228-b195bdc4f6e5`
- **source:** onboarding
- **slug:** `nuovo-mondo-montefalco`
- **città:** Montefalco
- **indirizzo:** Viale della Vittoria, 7, 06036 Montefalco PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-mondo-montefalco
- **sito:** http://www.bbnuovomondo.it/
- **Google Maps:** https://maps.google.com/?cid=10319662305303260679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-mondo-montefalco.it.html

### 8. B&B I-relais
- **id:** `993100f7-ea74-4b5c-ac5a-d4c435db8474`
- **source:** onboarding
- **slug:** `b-b-i-relais-montefalcone-nel-sannio`
- **città:** Montefalcone nel Sannio
- **indirizzo:** Contrada Serra, 1, 86033 Montefalcone nel Sannio CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-relais-montefalcone-nel-sannio
- **sito:** https://staylio.eu/i-relais-bb-montefalcone-del-sannio
- **Google Maps:** https://maps.google.com/?cid=17259810471081584718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-relais-montefalcone-nel-sannio.it.html

### 9. La Vecchia Scuola
- **id:** `642d6f93-0a56-4bd0-9cc6-cc41eaaa32f0`
- **source:** onboarding
- **slug:** `la-vecchia-scuola-montefano`
- **città:** Montefano
- **indirizzo:** Contrada Monocchia, 13/14, 62010 Montefano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vecchia-scuola-montefano
- **sito:** https://www.lemarchebedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=3078222329592464656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vecchia-scuola-montefano.it.html

### 10. Relais Il Margarito
- **id:** `5187451a-30a4-470a-8725-fbac7453123c`
- **source:** onboarding
- **slug:** `relais-il-margarito-montefano`
- **città:** Montefano
- **indirizzo:** Contrada Intriglione, 8, 62010 Montefano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-margarito-montefano
- **sito:** https://www.relaisilmargarito.it/
- **Google Maps:** https://maps.google.com/?cid=14005322416696966646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-margarito-montefano.it.html

### 11. Al Centesimo Chilometro 100: Ristoro del Pellegrino
- **id:** `9289e3e6-96ee-4f10-a6df-cb6f9b0db4d4`
- **source:** onboarding
- **slug:** `al-centesimo-chilometro-100-ristoro-del-pellegri-montefiascone`
- **città:** Montefiascone
- **indirizzo:** Via Asinello, 164, 01027 Montefiascone VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-centesimo-chilometro-100-ristoro-del-pellegri-montefiascone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8060063689856540257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-centesimo-chilometro-100-ristoro-del-pellegri-montefiascone.it.html

### 12. Locanda Maddalena - Accoglienza pellegrini - Alloggio turistico
- **id:** `36a921fd-573a-4507-ac11-714d34a8d1d4`
- **source:** onboarding
- **slug:** `locanda-maddalena-accoglienza-pellegrini-alloggi-montefiascone`
- **città:** Montefiascone
- **indirizzo:** Via Verentana, 71, 01027 Montefiascone VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-maddalena-accoglienza-pellegrini-alloggi-montefiascone
- **sito:** https://www.locandamaddalena.it/
- **Google Maps:** https://maps.google.com/?cid=8583990247319509662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-maddalena-accoglienza-pellegrini-alloggi-montefiascone.it.html

### 13. Agriturismo La Favella
- **id:** `6def578c-c6ee-445f-a12d-8c8a16e32dd4`
- **source:** onboarding
- **slug:** `agriturismo-la-favella-montefiore-dell-aso`
- **città:** Montefiore dell'Aso
- **indirizzo:** Contrada Menocchia, 54, 63062 Montefiore dell'Aso AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-favella-montefiore-dell-aso
- **sito:** https://agriturismolafavella.it/
- **Google Maps:** https://maps.google.com/?cid=2405187738087490680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-favella-montefiore-dell-aso.it.html

### 14. Hotel Boutique Magnolia
- **id:** `5ddf3347-7d7c-4bc1-ad11-2800023d8466`
- **source:** onboarding
- **slug:** `hotel-boutique-magnolia-montefiore-dell-aso`
- **città:** Montefiore dell'Aso
- **indirizzo:** Contrada Menocchia, 212/a, 63062 Montefiore dell'Aso AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boutique-magnolia-montefiore-dell-aso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10606409485759988581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boutique-magnolia-montefiore-dell-aso.it.html

### 15. Agriturismo Tre Morene
- **id:** `e52bbfbe-4dde-4462-a7a3-26809d8e9bb2`
- **source:** onboarding
- **slug:** `agriturismo-tre-morene-monteforte-cilento`
- **città:** Monteforte Cilento
- **indirizzo:** 84060 Monteforte Cilento SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tre-morene-monteforte-cilento
- **sito:** https://agriturismo-tre-morene.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=7217601212189652208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tre-morene-monteforte-cilento.it.html

### 16. B&B I Tre Pini (CIN: IT023050B4AMRIMKGE)
- **id:** `1fd639b5-6b98-4324-a4d2-17d7e5109d92`
- **source:** onboarding
- **slug:** `b-b-i-tre-pini-cin-it023050b4amrimkge-monteforte-d-alpone`
- **città:** Monteforte d'Alpone
- **indirizzo:** Via Moreno Zoppi, 8, 37032 Monteforte d'Alpone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-tre-pini-cin-it023050b4amrimkge-monteforte-d-alpone
- **sito:** https://www.itrepinibb.it/
- **Google Maps:** https://maps.google.com/?cid=6014432875182422464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-tre-pini-cin-it023050b4amrimkge-monteforte-d-alpone.it.html

### 17. La casa del sogno
- **id:** `af16d721-12c7-433e-8d58-7b19c5269204`
- **source:** onboarding
- **slug:** `la-casa-del-sogno-monteforte-d-alpone`
- **città:** Monteforte d'Alpone
- **indirizzo:** Via Vittorio Veneto, 20, 37032 Monteforte d'Alpone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-sogno-monteforte-d-alpone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15625236571550829389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-sogno-monteforte-d-alpone.it.html

### 18. Agriturismo Antico Mulino dei Sibillini
- **id:** `6118bfaa-5fec-4fbb-b8bd-e689b7941cbc`
- **source:** onboarding
- **slug:** `agriturismo-antico-mulino-dei-sibillini-montefortino`
- **città:** Montefortino
- **indirizzo:** Via Tenna, 3, 63047 Montefortino FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antico-mulino-dei-sibillini-montefortino
- **sito:** http://www.anticomulino.it/IT/
- **Google Maps:** https://maps.google.com/?cid=2678187721253782808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antico-mulino-dei-sibillini-montefortino.it.html

### 19. B&B Borgofortino
- **id:** `9fb6c36b-14b6-4235-805f-389722599b26`
- **source:** onboarding
- **slug:** `b-b-borgofortino-montefortino`
- **città:** Montefortino
- **indirizzo:** Località Bugione, 7, 63858 Montefortino FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgofortino-montefortino
- **sito:** https://www.borgofortino.it/
- **Google Maps:** https://maps.google.com/?cid=11605451948465325673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgofortino-montefortino.it.html

### 20. Hotel ristorante Ambro dei f.lli Bocci
- **id:** `3f7d177b-c1a0-461f-98fa-3a4b5ff60d5a`
- **source:** onboarding
- **slug:** `hotel-ristorante-ambro-dei-f-lli-bocci-montefortino`
- **città:** Montefortino
- **indirizzo:** Località Ambro, 63858 Montefortino FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ambro-dei-f-lli-bocci-montefortino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9598764353675377919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ambro-dei-f-lli-bocci-montefortino.it.html

### 21. Convento San Bernardino
- **id:** `db063ca3-51a2-4d25-9200-ea8103ecaefb`
- **source:** onboarding
- **slug:** `convento-san-bernardino-montefranco`
- **città:** Montefranco
- **indirizzo:** Loc. Monzano, 05030 Montefranco TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convento-san-bernardino-montefranco
- **sito:** http://www.casaperferiesanbernardino.it/
- **Google Maps:** https://maps.google.com/?cid=14793107760393655952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convento-san-bernardino-montefranco.it.html

### 22. Hotel Villa De Santis
- **id:** `5299ebcc-d7b0-4ab6-96c0-3e9791a36bd3`
- **source:** onboarding
- **slug:** `hotel-villa-de-santis-montefranco`
- **città:** Montefranco
- **indirizzo:** Via de Santis, Dionino, 56, 05030 Montefranco TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-de-santis-montefranco
- **sito:** http://www.hotelvilladesantis.it/
- **Google Maps:** https://maps.google.com/?cid=12818046811161377226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-de-santis-montefranco.it.html

### 23. Ristorante Locanda Mulino Nera
- **id:** `147d364b-d342-48f7-854f-41180e268e46`
- **source:** onboarding
- **slug:** `ristorante-locanda-mulino-nera-montefranco`
- **città:** Montefranco
- **indirizzo:** Strada Statale Valnerina 209, Località Mola Moretti, 2A, 05030 Montefranco TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-mulino-nera-montefranco
- **sito:** https://www.mulinonera.it/
- **Google Maps:** https://maps.google.com/?cid=5031251430881916618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-mulino-nera-montefranco.it.html

### 24. B&B Le Colonne
- **id:** `07aa45e1-7979-40b6-ac28-8f35d1ef6059`
- **source:** onboarding
- **slug:** `b-b-le-colonne-montefusco`
- **città:** Montefusco
- **indirizzo:** Via Dante, 14/12, 83030 Montefusco AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-colonne-montefusco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2199690878112846908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-colonne-montefusco.it.html

### 25. Agriturismo Il Colombaio
- **id:** `826a066c-09ea-4429-bd34-7f1b9e78e4bc`
- **source:** onboarding
- **slug:** `agriturismo-il-colombaio-montegabbione`
- **città:** Montegabbione
- **indirizzo:** Località Colombaiolo, Via di Parrano, Snc, 05010 Montegabbione TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-colombaio-montegabbione
- **sito:** https://agriturismoilcolombaio.it/
- **Google Maps:** https://maps.google.com/?cid=12306810543335457730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-colombaio-montegabbione.it.html

### 26. Agriturismo Il Palazzone, alloggio con prima colazione
- **id:** `3442020b-30ec-4201-818f-29247ef61e73`
- **source:** onboarding
- **slug:** `agriturismo-il-palazzone-alloggio-con-prima-cola-montegalda`
- **città:** Montegalda
- **indirizzo:** Via Roi G, Sul retro della Trattoria Culata, Via Giuseppe Roi, 51, 36047 Montegalda VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-palazzone-alloggio-con-prima-cola-montegalda
- **sito:** http://www.agriturismobrunello.com/
- **Google Maps:** https://maps.google.com/?cid=5096935779481305628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-palazzone-alloggio-con-prima-cola-montegalda.it.html

### 27. Bed and Breakfast Miotto
- **id:** `77aeeebc-164f-4a63-b0ba-1d60794da56c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-miotto-montegalda`
- **città:** Montegalda
- **indirizzo:** Via Borgo, 75, 36074 Montegalda VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-miotto-montegalda
- **sito:** https://miotto.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=10857585813968865023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-miotto-montegalda.it.html

### 28. Fattoria Grimana
- **id:** `ef5f1e89-c5f4-4dcc-b6d8-b11488468e4b`
- **source:** onboarding
- **slug:** `fattoria-grimana-montegalda`
- **città:** Montegalda
- **indirizzo:** Via Zocco, 101, 36047 Montegalda VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-grimana-montegalda
- **sito:** http://www.agriturismofattoriagrimana.it/
- **Google Maps:** https://maps.google.com/?cid=5459787404073389456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-grimana-montegalda.it.html

### 29. Agriturismo Casavecchia dei Sibillini
- **id:** `27b77fce-35c2-4338-8813-83264d507745`
- **source:** onboarding
- **slug:** `agriturismo-casavecchia-dei-sibillini-montegallo`
- **città:** Montegallo
- **indirizzo:** Frazione Abetito Colle, 31, 63094 Montegallo AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casavecchia-dei-sibillini-montegallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18054545657217794639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casavecchia-dei-sibillini-montegallo.it.html

### 30. Bella Vista Mare
- **id:** `13687325-93eb-49d0-acf1-4f943f0644a0`
- **source:** onboarding
- **slug:** `bella-vista-mare-montegiordano`
- **città:** Montegiordano
- **indirizzo:** Contrada Secolare, 9, 87070 Montegiordano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-vista-mare-montegiordano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5740523839315247310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-vista-mare-montegiordano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
