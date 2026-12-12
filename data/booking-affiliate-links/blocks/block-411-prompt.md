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

## Batch 411 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. b&b La Casa di Nonno Ghilarza
- **id:** `df7cd0b0-c49b-45b0-b753-7ed6565f5b59`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-nonno-ghilarza-ghilarza`
- **città:** Ghilarza
- **indirizzo:** Via Rinascimento, 8, 09074 Ghilarza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-nonno-ghilarza-ghilarza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10418532484484575601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-nonno-ghilarza-ghilarza.it.html

### 2. B&B S'Arenada
- **id:** `3e5ab4df-c6d7-403b-ba2f-1903dfca6d81`
- **source:** onboarding
- **slug:** `b-b-s-arenada-ghilarza`
- **città:** Ghilarza
- **indirizzo:** Via Abruzzi, 3, 09074 Ghilarza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-s-arenada-ghilarza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15846633721986749198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-s-arenada-ghilarza.it.html

### 3. DOMO Anninnìa - Ghilarza Guest House
- **id:** `da9f0788-7665-4fdc-b3c0-acdf94fee3fc`
- **source:** onboarding
- **slug:** `domo-anninnia-ghilarza-guest-house-ghilarza`
- **città:** Ghilarza
- **indirizzo:** Via C. Battisti, 34, 09074 Ghilarza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-anninnia-ghilarza-guest-house-ghilarza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7214357061787755285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-anninnia-ghilarza-guest-house-ghilarza.it.html

### 4. Relais des Alpes
- **id:** `03ae3f97-604e-4459-829a-c6bfa61f51fa`
- **source:** onboarding
- **slug:** `relais-des-alpes-giaglione`
- **città:** Giaglione
- **indirizzo:** Frazione S. Lorenzo, 82, 10050 Giaglione TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-des-alpes-giaglione
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7620692248996477313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-des-alpes-giaglione.it.html

### 5. Albergo Baia Degli Dei
- **id:** `768d9ddc-ed4b-4e5c-a2f5-3c5fa89dbcea`
- **source:** onboarding
- **slug:** `albergo-baia-degli-dei-fiumefreddo-di-sicilia`
- **città:** Giardini-Naxos
- **indirizzo:** Contrada Recanati, snc, 98035 Giardini-Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-baia-degli-dei-fiumefreddo-di-sicilia
- **sito:** http://www.hotelbaiadeglidei.it/
- **Google Maps:** https://maps.google.com/?cid=18116099986985559654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-baia-degli-dei-fiumefreddo-di-sicilia.it.html

### 6. Albergo Sabbie D'oro
- **id:** `ac726dc1-8beb-4ab9-b06f-a2bc0664537b`
- **source:** onboarding
- **slug:** `albergo-sabbie-d-oro-giardini-naxos`
- **città:** Giardini-Naxos
- **indirizzo:** Via Schisò, 12, 98035 Giardini-Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sabbie-d-oro-giardini-naxos
- **sito:** http://www.hotelsabbiedoro.it/
- **Google Maps:** https://maps.google.com/?cid=972110539134537296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sabbie-d-oro-giardini-naxos.it.html

### 7. Hotel Villa Nefele
- **id:** `c2cfd473-a68c-4014-91ec-aac7cf068ff6`
- **source:** onboarding
- **slug:** `hotel-villa-nefele-giardini-naxos`
- **città:** Giardini-Naxos
- **indirizzo:** Via Vulcano, 2, 98035 Giardini-Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-nefele-giardini-naxos
- **sito:** http://www.hotelvillanefele.com/
- **Google Maps:** https://maps.google.com/?cid=11259842799780577923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-nefele-giardini-naxos.it.html

### 8. New Naxos Village
- **id:** `c639a76c-0947-47da-8c7f-2664d69e2ba9`
- **source:** onboarding
- **slug:** `new-naxos-village-giardini-naxos`
- **città:** Giardini-Naxos
- **indirizzo:** Via Consolare Valeria, 118/L, 98035 Giardini-Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-naxos-village-giardini-naxos
- **sito:** https://www.newnaxosvillage.it/it/
- **Google Maps:** https://maps.google.com/?cid=16483773899760867227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-naxos-village-giardini-naxos.it.html

### 9. B&B Castello Sannazzaro - Per soggiorni romantici, vicino Casale Monferrato
- **id:** `fcdae0a4-557a-4ce1-9c50-4d7415d29752`
- **source:** onboarding
- **slug:** `b-b-castello-sannazzaro-per-soggiorni-romantici-breme`
- **città:** Giarole
- **indirizzo:** Via Roma, 5, 15036 Giarole AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castello-sannazzaro-per-soggiorni-romantici-breme
- **sito:** http://www.castellosannazzaro.it/
- **Google Maps:** https://maps.google.com/?cid=468668751623397865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castello-sannazzaro-per-soggiorni-romantici-breme.it.html

### 10. La casa delle fate
- **id:** `1df6291c-85d3-4e0e-8d50-eda0085695c5`
- **source:** onboarding
- **slug:** `la-casa-delle-fate-giave`
- **città:** Giave
- **indirizzo:** Via Vincenzo Gioberti, 14, 07010 Giave SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-delle-fate-giave
- **sito:** https://domusdejanas.vacation-bookings.com/
- **Google Maps:** https://maps.google.com/?cid=11163207883576647997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-delle-fate-giave.it.html

### 11. B&B Pian Savin
- **id:** `0080af50-dff2-4781-8313-9d0f8b1c6231`
- **source:** onboarding
- **slug:** `b-b-pian-savin-giaveno`
- **città:** Giaveno
- **indirizzo:** Via Pian Savin, Borgata Tora, 1, 10094 Giaveno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pian-savin-giaveno
- **sito:** http://bbpiansavin.it/
- **Google Maps:** https://maps.google.com/?cid=1678524656225752560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pian-savin-giaveno.it.html

### 12. Relais Bosco Verde
- **id:** `bd24b3e4-d335-435c-a248-cc9991d844a1`
- **source:** onboarding
- **slug:** `relais-bosco-verde-giaveno`
- **città:** Giaveno
- **indirizzo:** Via Assietta, 14, 10094 Giaveno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-bosco-verde-giaveno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12565278854892661436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-bosco-verde-giaveno.it.html

### 13. Oasi Verde
- **id:** `20561818-0999-4fa4-b07d-a07fa4dfbf10`
- **source:** onboarding
- **slug:** `oasi-verde-giffoni-sei-casali`
- **città:** Giffoni Sei Casali
- **indirizzo:** Via Serroni, 14/B, 84090 Giffoni Sei Casali SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-verde-giffoni-sei-casali
- **sito:** https://caffeit.cyou/oasi-verde-abqtne
- **Google Maps:** https://maps.google.com/?cid=12328610181698418365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-verde-giffoni-sei-casali.it.html

### 14. Annabella Bed and Breakfast
- **id:** `90f7b336-882f-485a-96c3-47740cf5f65f`
- **source:** onboarding
- **slug:** `annabella-bed-and-breakfast-giffoni-valle-piana`
- **città:** Giffoni Valle Piana
- **indirizzo:** Via Pietro Giraldi, 84095 Giffoni Valle Piana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/annabella-bed-and-breakfast-giffoni-valle-piana
- **sito:** https://www.annabellabeb.it/
- **Google Maps:** https://maps.google.com/?cid=10058745609097682000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/annabella-bed-and-breakfast-giffoni-valle-piana.it.html

### 15. B&B Ospiti a Corte
- **id:** `4dc40a7a-fd19-4088-9155-aa30905a99f5`
- **source:** onboarding
- **slug:** `b-b-ospiti-a-corte-giffoni-valle-piana`
- **città:** Giffoni Valle Piana
- **indirizzo:** Via Corte, 10, 84095 Giffoni Valle Piana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ospiti-a-corte-giffoni-valle-piana
- **sito:** https://go2stay.eu/bed-breakfast-ospiti-a-corte-giffoni-valle-piana/
- **Google Maps:** https://maps.google.com/?cid=1901715645704920263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ospiti-a-corte-giffoni-valle-piana.it.html

### 16. Albergo Vittoria
- **id:** `a9160bb5-4464-4db4-a9dc-6018d19b1c38`
- **source:** onboarding
- **slug:** `albergo-vittoria-gignese`
- **città:** Gignese
- **indirizzo:** Via Regina Margherita, 21, 28836 Gignese VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-vittoria-gignese
- **sito:** http://www.hotelristorantevittoria.it/
- **Google Maps:** https://maps.google.com/?cid=9989578357746111852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-vittoria-gignese.it.html

### 17. Chez Magan
- **id:** `09a08961-cd8b-419a-bbbf-b606e7174c3f`
- **source:** onboarding
- **slug:** `chez-magan-gignod`
- **città:** Gignod
- **indirizzo:** Frazione Crè, 35, 11010 Gignod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chez-magan-gignod
- **sito:** http://www.chezmagan.it/
- **Google Maps:** https://maps.google.com/?cid=6446440788514986185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chez-magan-gignod.it.html

### 18. CleMaison Antica Dimora - Appartamenti
- **id:** `3c4acfc7-9ebe-4bfe-b510-f9f997a402eb`
- **source:** onboarding
- **slug:** `clemaison-antica-dimora-appartamenti-gignod`
- **città:** Gignod
- **indirizzo:** Frazione Clémencey, 6, 11010 Gignod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clemaison-antica-dimora-appartamenti-gignod
- **sito:** https://www.clemaison.it/
- **Google Maps:** https://maps.google.com/?cid=17335256293031840403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clemaison-antica-dimora-appartamenti-gignod.it.html

### 19. Hotel Bellevue
- **id:** `b16f8b94-3c21-4375-b199-2aabc2b34b9d`
- **source:** onboarding
- **slug:** `hotel-bellevue-gignod`
- **città:** Gignod
- **indirizzo:** Frazione La Ressaz, 3, 11010 Gignod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellevue-gignod
- **sito:** https://hotel-bellevue.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4402448675308600382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellevue-gignod.it.html

### 20. Locanda La Clusaz
- **id:** `ecafb06e-afb9-421e-af56-ed89d4eeb030`
- **source:** onboarding
- **slug:** `locanda-la-clusaz-gignod`
- **città:** Gignod
- **indirizzo:** SS27, 1/a, 11010 Gignod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-clusaz-gignod
- **sito:** http://www.laclusaz.it/
- **Google Maps:** https://maps.google.com/?cid=9680040518082947852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-clusaz-gignod.it.html

### 21. Agriturismo Nonno Ninuccio
- **id:** `410baa13-22fe-4299-9143-4b9c2adc31d1`
- **source:** onboarding
- **slug:** `agriturismo-nonno-ninuccio-gioi`
- **città:** Gioi
- **indirizzo:** Contrada Vetralongo Località Pantane, 84056 Gioi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonno-ninuccio-gioi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17794144326678811347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonno-ninuccio-gioi.it.html

### 22. B&B LE GRETTE
- **id:** `3849bfda-b42b-425d-af72-6673b7c02792`
- **source:** onboarding
- **slug:** `b-b-le-grette-gioia-dei-marsi`
- **città:** Gioia dei Marsi
- **indirizzo:** Via Gretta, 24, 67055 Gioia dei Marsi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-grette-gioia-dei-marsi
- **sito:** http://bnb-legrette.com.es/
- **Google Maps:** https://maps.google.com/?cid=2618639113180798857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-grette-gioia-dei-marsi.it.html

### 23. Ristorante Hotel Filippone
- **id:** `251e1cae-5844-4b22-bb69-c202309fe579`
- **source:** onboarding
- **slug:** `ristorante-hotel-filippone-gioia-dei-marsi`
- **città:** Gioia dei Marsi
- **indirizzo:** Via Duca degli Abruzzi, n.173, 67055 Gioia dei Marsi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-filippone-gioia-dei-marsi
- **sito:** https://hotelristorantefilippone.com/
- **Google Maps:** https://maps.google.com/?cid=6007735571497000504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-filippone-gioia-dei-marsi.it.html

### 24. La Bianca Dimora BB - Double Room with Balcony
- **id:** `bf295612-918c-4ced-8e1b-3cde5fa166c8`
- **source:** onboarding
- **slug:** `la-bianca-dimora-bb-double-room-with-balcony-basic`
- **città:** Gioia del Colle
- **indirizzo:** 70023 Gioia del Colle BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bianca-dimora-bb-double-room-with-balcony-basic
- **sito:** https://www.bluepillow.it/search/695e8e9fac408a6eb70aee52?dest=bkng&cat=House&lat=40.7911&lng=16.93241&language=it
- **Google Maps:** https://maps.google.com/?cid=18257058425319330238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bianca-dimora-bb-double-room-with-balcony-basic.it.html

### 25. Anima Antiqua
- **id:** `caa0391c-53b9-4166-adf4-c64766f7082c`
- **source:** onboarding
- **slug:** `anima-antiqua-gioia-sannitica`
- **città:** Gioia Sannitica
- **indirizzo:** SP69 +, 600, 81010 Gioia Sannitica CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anima-antiqua-gioia-sannitica
- **sito:** https://www.animaantiqua.it/
- **Google Maps:** https://maps.google.com/?cid=14238355546078772686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anima-antiqua-gioia-sannitica.it.html

### 26. Hotel le Palme
- **id:** `fd341f77-1286-427a-a555-795271370f97`
- **source:** onboarding
- **slug:** `hotel-le-palme-gioia-tauro`
- **città:** Gioia Tauro
- **indirizzo:** Via Degli Ulivi, 9, 89013 Gioia Tauro RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-palme-gioia-tauro
- **sito:** http://www.hotellepalmegt.com/
- **Google Maps:** https://maps.google.com/?cid=12510957836808379944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-palme-gioia-tauro.it.html

### 27. Hotel Palace Gioia Tauro
- **id:** `60152348-d3f8-4793-a964-82f6766b2c7f`
- **source:** onboarding
- **slug:** `hotel-palace-gioia-tauro-gioia-tauro`
- **città:** Gioia Tauro
- **indirizzo:** Via Nazionale, 18/274, 89013 Gioia Tauro RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-gioia-tauro-gioia-tauro
- **sito:** https://www.hotelpalacegioiatauro.it/
- **Google Maps:** https://maps.google.com/?cid=11824539261577156491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-gioia-tauro-gioia-tauro.it.html

### 28. Insonnyroom B&B
- **id:** `40e28dd1-0b1d-4990-a652-1f783cef7852`
- **source:** onboarding
- **slug:** `insonnyroom-b-b-gioia-tauro`
- **città:** Gioia Tauro
- **indirizzo:** SS 18 Tirrena Inferiore, 466, 89013 Gioia Tauro RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/insonnyroom-b-b-gioia-tauro
- **sito:** https://www.insonnyroom.it/
- **Google Maps:** https://maps.google.com/?cid=10527244674702433981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/insonnyroom-b-b-gioia-tauro.it.html

### 29. B&B La Vecchia Stazione
- **id:** `7dd1e55c-c90b-462e-87f1-f0942c2fe649`
- **source:** onboarding
- **slug:** `b-b-la-vecchia-stazione-gioiosa-ionica`
- **città:** Gioiosa Ionica
- **indirizzo:** Via Lazio, 51, 89042 Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vecchia-stazione-gioiosa-ionica
- **sito:** http://la-vecchia-stazione.com.es/
- **Google Maps:** https://maps.google.com/?cid=16259587650331837508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vecchia-stazione-gioiosa-ionica.it.html

### 30. La Pietra Bianca
- **id:** `c4e27860-da51-4b4a-a627-a1ac2305a36b`
- **source:** onboarding
- **slug:** `la-pietra-bianca-gioiosa-ionica`
- **città:** Gioiosa Ionica
- **indirizzo:** Contrada Agliocane, 35/A, 89042 Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pietra-bianca-gioiosa-ionica
- **sito:** https://www.agriturismo-lapietrabianca.it/
- **Google Maps:** https://maps.google.com/?cid=7082735017286508023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pietra-bianca-gioiosa-ionica.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
