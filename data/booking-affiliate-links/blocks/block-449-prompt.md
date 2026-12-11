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

## Batch 449 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Terrazza San Vettore
- **id:** `b9533b5e-38a8-4200-8087-9f1d15b3d7f6`
- **source:** onboarding
- **slug:** `terrazza-san-vettore-maser`
- **città:** Maser
- **indirizzo:** Via S. Vettore, 25, 31010 Maser TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-san-vettore-maser
- **sito:** http://www.meloinfiore.it/
- **Google Maps:** https://maps.google.com/?cid=3953834620232706657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-san-vettore-maser.it.html

### 2. B&B Casa Tomà
- **id:** `aa1ce650-69c0-4a01-9455-bfc7be59e4e3`
- **source:** onboarding
- **slug:** `b-b-casa-toma-masera`
- **città:** Masera
- **indirizzo:** Via Menogno, 5, 28855 Masera VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-toma-masera
- **sito:** https://www.casatoma.it/
- **Google Maps:** https://maps.google.com/?cid=7157788128389168692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-toma-masera.it.html

### 3. Ca' Murà, Natura e Resort
- **id:** `9627bbfd-650f-450b-b46b-08e170232667`
- **source:** onboarding
- **slug:** `ca-mura-natura-e-resort-cartura`
- **città:** Maserà
- **indirizzo:** Via Ca' Mura', 21/B, 35020 Maserà di Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-mura-natura-e-resort-cartura
- **sito:** http://www.ca-mura.com/
- **Google Maps:** https://maps.google.com/?cid=12790675722576885892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-mura-natura-e-resort-cartura.it.html

### 4. Alla Nave di Corradin Ivan e Filippo Snc
- **id:** `5f5cf891-598c-4ea3-b856-1abf94f30fb9`
- **source:** onboarding
- **slug:** `alla-nave-di-corradin-ivan-e-filippo-snc-badia-polesine`
- **città:** Masi
- **indirizzo:** Via Garibaldi, 2, 35040 Masi PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-nave-di-corradin-ivan-e-filippo-snc-badia-polesine
- **sito:** http://www.allanave-dal1916.it/
- **Google Maps:** https://maps.google.com/?cid=4203920871899599187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-nave-di-corradin-ivan-e-filippo-snc-badia-polesine.it.html

### 5. Hotel Alla Nave
- **id:** `459da69a-05e5-409e-92a0-e0e7b4314cc7`
- **source:** onboarding
- **slug:** `hotel-alla-nave-badia-polesine`
- **città:** Masi
- **indirizzo:** Via Garibaldi, N°2, 35040 Masi PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-nave-badia-polesine
- **sito:** http://www.allanave-dal1916.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=9127816259098420811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-nave-badia-polesine.it.html

### 6. Residence Appartamenti Villa Masi
- **id:** `fca664ca-a37c-45db-a625-7033af9f44c2`
- **source:** onboarding
- **slug:** `residence-appartamenti-villa-masi-masi-torello`
- **città:** Masi Torello
- **indirizzo:** Viale Adriatico, 2, 44124 Masi Torello FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-appartamenti-villa-masi-masi-torello
- **sito:** https://www.residencevillamasi.it/
- **Google Maps:** https://maps.google.com/?cid=17726521372875606009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-appartamenti-villa-masi-masi-torello.it.html

### 7. B&B Il giardino botanico
- **id:** `45426a40-80bb-482b-9949-58fc977d4bb4`
- **source:** onboarding
- **slug:** `b-b-il-giardino-botanico-maslianico`
- **città:** Maslianico
- **indirizzo:** Via Mazzini, 21, 22026 Maslianico CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-botanico-maslianico
- **sito:** http://www.ilgiardinobotanico.com/
- **Google Maps:** https://maps.google.com/?cid=1986663531042805805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-botanico-maslianico.it.html

### 8. Agriturismo I Giunchi
- **id:** `66164700-ea21-4e98-a6e2-3a6641746893`
- **source:** onboarding
- **slug:** `agriturismo-i-giunchi-massa`
- **città:** Massa
- **indirizzo:** Località Leugio, 10, 54021 Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-giunchi-massa
- **sito:** https://www.agriturismoigiunchi.com/
- **Google Maps:** https://maps.google.com/?cid=11940372077046663577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-giunchi-massa.it.html

### 9. Hotel Marina
- **id:** `013c9021-9e10-493c-b165-72d2b9e6a337`
- **source:** onboarding
- **slug:** `hotel-marina-massa`
- **città:** Massa
- **indirizzo:** Via Magliano, 3, 54039 Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marina-massa
- **sito:** http://www.marina-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=16860012566787724839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marina-massa.it.html

### 10. B&B mo si
- **id:** `45e2fe8d-aa65-4b21-a8ec-1801e9a7fdfa`
- **source:** onboarding
- **slug:** `b-b-mo-si-borgorose`
- **città:** Massa D'Albe
- **indirizzo:** Via Ottavio Liberatore, 13, 67050 Massa D'Albe AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mo-si-borgorose
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=776108462570035031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mo-si-borgorose.it.html

### 11. HOTEL PERLA
- **id:** `10262efc-32d1-4d44-bd91-c9cd2498f352`
- **source:** onboarding
- **slug:** `hotel-perla-massa-lombarda`
- **città:** Massa Lombarda
- **indirizzo:** Viale della Resistenza, 22, 48024 Massa Lombarda RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-perla-massa-lombarda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12238744076986041978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-perla-massa-lombarda.it.html

### 12. Agriturismo il Turuziello
- **id:** `fe2012b5-f0cf-4853-9afe-4caa4e0c21a7`
- **source:** onboarding
- **slug:** `agriturismo-il-turuziello-massa-lubrense`
- **città:** Massa Lubrense
- **indirizzo:** Via Turiello, 5, 80061 Massa Lubrense NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-turuziello-massa-lubrense
- **sito:** http://www.agriturismoturuziello.com/
- **Google Maps:** https://maps.google.com/?cid=9421539157588640737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-turuziello-massa-lubrense.it.html

### 13. Agriturismo La Lobra
- **id:** `8b608fcf-2b1c-45ce-bca1-95c013fb2762`
- **source:** onboarding
- **slug:** `agriturismo-la-lobra-massa-lubrense`
- **città:** Massa Lubrense
- **indirizzo:** Via Fontanella, 17, 80061 Massa Lubrense NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-lobra-massa-lubrense
- **sito:** http://www.lalobra.it/
- **Google Maps:** https://maps.google.com/?cid=8181627064923428426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-lobra-massa-lubrense.it.html

### 14. AGRITURISMO LA CASA DI GELSOMINO
- **id:** `26b77e93-1bc5-4ee4-859b-2acacd68464e`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-di-gelsomino-acquasparta`
- **città:** Massa Martana
- **indirizzo:** Località Cicognola, 417, 06056 Massa Martana PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-di-gelsomino-acquasparta
- **sito:** https://www.dormireinumbria.com/la-casa-di-gelsomino/
- **Google Maps:** https://maps.google.com/?cid=2921332868278402477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-di-gelsomino-acquasparta.it.html

### 15. B&B Il Pizzagiallo
- **id:** `b0a7c378-23f5-43c6-b98d-872110f7b309`
- **source:** onboarding
- **slug:** `b-b-il-pizzagiallo-acquasparta`
- **città:** Massa Martana
- **indirizzo:** Località Rottomario, 49, 06056 Massa Martana PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pizzagiallo-acquasparta
- **sito:** http://www.ilpizzagiallo.it/
- **Google Maps:** https://maps.google.com/?cid=14507033619312068574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pizzagiallo-acquasparta.it.html

### 16. La maison Bed & Breakfast
- **id:** `25bafc85-54d6-4091-8fef-c2966f4750ff`
- **source:** onboarding
- **slug:** `la-maison-bed-breakfast-acquasparta`
- **città:** Massa Martana
- **indirizzo:** Strada Regionale, 316, 06056 Massa Martana PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-bed-breakfast-acquasparta
- **sito:** http://la-maison.com.es/
- **Google Maps:** https://maps.google.com/?cid=11901264249796264280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-bed-breakfast-acquasparta.it.html

### 17. Agriturismo Alle Rose
- **id:** `b64a9323-65fe-4141-a456-0df63374b76e`
- **source:** onboarding
- **slug:** `agriturismo-alle-rose-massanzago`
- **città:** Massanzago
- **indirizzo:** V. Arzaroni Nord, 13, 35010 Massanzago PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alle-rose-massanzago
- **sito:** https://agriturismoallerose.it/
- **Google Maps:** https://maps.google.com/?cid=16830220631378702698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alle-rose-massanzago.it.html

### 18. Cascina Cottignano
- **id:** `63a5070b-2e9f-413c-8723-d30febfed22a`
- **source:** onboarding
- **slug:** `cascina-cottignano-masserano`
- **città:** Masserano
- **indirizzo:** Località Cascina Cottignano, 1, 13866 Masserano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-cottignano-masserano
- **sito:** http://www.cottignano.com/
- **Google Maps:** https://maps.google.com/?cid=10478687083837071970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-cottignano-masserano.it.html

### 19. StarsBOX Le Moline
- **id:** `df4b2182-9886-4bd1-b6d7-be14349671af`
- **source:** onboarding
- **slug:** `starsbox-le-moline-masserano`
- **città:** Masserano
- **indirizzo:** frazione bozzone 3, 13866 Masserano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/starsbox-le-moline-masserano
- **sito:** http://www.starsboxlemoline.it/
- **Google Maps:** https://maps.google.com/?cid=12515166869400903465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/starsbox-le-moline-masserano.it.html

### 20. Alba sul Mare Guest House
- **id:** `b75165ed-1bdf-4d64-9bc0-d33a095ed71d`
- **source:** onboarding
- **slug:** `alba-sul-mare-guest-house-altidona`
- **città:** Massignano
- **indirizzo:** Contrada Montecantino, 47/a, 63061 Massignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-sul-mare-guest-house-altidona
- **sito:** https://bbalbasulmare.it/
- **Google Maps:** https://maps.google.com/?cid=17810346060295796251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-sul-mare-guest-house-altidona.it.html

### 21. B&B Da Fiorò
- **id:** `913474ac-15ad-46ba-92b8-bde81a00483d`
- **source:** onboarding
- **slug:** `b-b-da-fioro-campofilone`
- **città:** Massignano
- **indirizzo:** Contrada Piana Santi, 86, 63061 Massignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-fioro-campofilone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16244129109499202800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-fioro-campofilone.it.html

### 22. Il Girasole
- **id:** `789f14f6-d44a-4a2e-8337-184d6a46c5c3`
- **source:** onboarding
- **slug:** `il-girasole-campofilone`
- **città:** Massignano
- **indirizzo:** Contrada S. Pietro, 38, 63061 Massignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-girasole-campofilone
- **sito:** https://www.ilgirasolevillage.com/
- **Google Maps:** https://maps.google.com/?cid=15555749755223603083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-girasole-campofilone.it.html

### 23. La Sorgente Country House
- **id:** `428a3d8f-e8cc-40d4-93b8-2c1896cbd1e3`
- **source:** onboarding
- **slug:** `la-sorgente-country-house-altidona`
- **città:** Massignano
- **indirizzo:** Contrada Marezi, 36/a, 63061 Massignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sorgente-country-house-altidona
- **sito:** http://countryhouselasorgente.it/
- **Google Maps:** https://maps.google.com/?cid=16019361982404639509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sorgente-country-house-altidona.it.html

### 24. B&B il Ciliegio di Maura
- **id:** `40a4ab01-4252-4e40-b407-3756377db315`
- **source:** onboarding
- **slug:** `b-b-il-ciliegio-di-maura-massimeno`
- **città:** Massimeno
- **indirizzo:** Via Massimeno, 22, 38086 Massimeno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ciliegio-di-maura-massimeno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=819233950740626185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ciliegio-di-maura-massimeno.it.html

### 25. Hotel Lo Scoiattolo
- **id:** `de5fbae6-f3ca-4a58-a514-a83ea2e6a6ba`
- **source:** onboarding
- **slug:** `hotel-lo-scoiattolo-massino-visconti`
- **città:** Massino Visconti
- **indirizzo:** Via per Nebbiuno, 20, 28040 Massino Visconti NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lo-scoiattolo-massino-visconti
- **sito:** https://hotelloscoiattolo.com/
- **Google Maps:** https://maps.google.com/?cid=6480178177974858589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lo-scoiattolo-massino-visconti.it.html

### 26. Hotel Ristorante La Capannina
- **id:** `a627201a-8735-4f17-927b-05cc6841f122`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-capannina-brovello-carpugnino`
- **città:** Massino Visconti
- **indirizzo:** Via Crose, 57, 28040 Massino Visconti NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-capannina-brovello-carpugnino
- **sito:** https://www.hotellacapannina.net/
- **Google Maps:** https://maps.google.com/?cid=6132585071207840606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-capannina-brovello-carpugnino.it.html

### 27. Hotel della Loggia
- **id:** `6de52bfc-7db6-4be9-be0b-538a5a482a37`
- **source:** onboarding
- **slug:** `hotel-della-loggia-matelica`
- **città:** Matelica
- **indirizzo:** Via S. Maria, 3/A, 62024 Matelica MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-loggia-matelica
- **sito:** https://www.hoteldellaloggiamatelica.it/
- **Google Maps:** https://maps.google.com/?cid=3319171852820173414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-loggia-matelica.it.html

### 28. Hotel Fioriti
- **id:** `a6dd2fde-b3da-41b2-8834-fe1d8e12eb22`
- **source:** onboarding
- **slug:** `hotel-fioriti-matelica`
- **città:** Matelica
- **indirizzo:** Piazza Giuseppe Garibaldi, 12, 62024 Matelica MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fioriti-matelica
- **sito:** http://www.hotelfioriti.it/
- **Google Maps:** https://maps.google.com/?cid=5121432817550847598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fioriti-matelica.it.html

### 29. Agli Archi Dimore Storiche
- **id:** `a25ae326-33d2-44ca-93eb-604e94997120`
- **source:** onboarding
- **slug:** `agli-archi-dimore-storiche-matera`
- **città:** Matera
- **indirizzo:** Rione Pianelle, 3/6, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agli-archi-dimore-storiche-matera
- **sito:** https://agliarchimatera.it/
- **Google Maps:** https://maps.google.com/?cid=6325559653701386361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agli-archi-dimore-storiche-matera.it.html

### 30. Ai Maestri Rooms&Cafe
- **id:** `3b68fb09-e048-43d6-967e-9af07c4812b6`
- **source:** onboarding
- **slug:** `ai-maestri-rooms-cafe-matera`
- **città:** Matera
- **indirizzo:** Via Fiorentini, discesa, Via Sette Dolori, 75100 Matera MT, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-maestri-rooms-cafe-matera
- **sito:** http://www.aimaestri.it/
- **Google Maps:** https://maps.google.com/?cid=4746786200685515076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-maestri-rooms-cafe-matera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
