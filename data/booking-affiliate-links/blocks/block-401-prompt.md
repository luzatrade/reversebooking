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

## Batch 401 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Aurora
- **id:** `6d2fcc21-e454-41e4-b18b-3907761f5ffc`
- **source:** onboarding
- **slug:** `villa-aurora-francavilla-di-sicilia`
- **città:** Francavilla di Sicilia
- **indirizzo:** SP5, 98034 Francavilla di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aurora-francavilla-di-sicilia
- **sito:** https://vacation-stays.eu/villa-aurora-francavilla-di-sicilia12-italy
- **Google Maps:** https://maps.google.com/?cid=2778927235448702012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aurora-francavilla-di-sicilia.it.html

### 2. Tenuta Sorìa - Az. Agricola Baroni di Ramursura
- **id:** `b774808f-47f3-472b-8292-f4dfaaf9a667`
- **source:** onboarding
- **slug:** `tenuta-soria-az-agricola-baroni-di-ramursura-francofonte`
- **città:** Francofonte
- **indirizzo:** S.P. 5 per Buccheri, 96015 Francofonte SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-soria-az-agricola-baroni-di-ramursura-francofonte
- **sito:** http://www.arancedifrancofonte.it/
- **Google Maps:** https://maps.google.com/?cid=12229158656233676228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-soria-az-agricola-baroni-di-ramursura-francofonte.it.html

### 3. VacanzeSiciliaOrientale
- **id:** `ea0f5cfb-473f-4bc2-96a5-ae8bcfdac0dc`
- **source:** onboarding
- **slug:** `vacanzesiciliaorientale-francofonte`
- **città:** Francofonte
- **indirizzo:** SP28i, 39, 95048 Militello In Val di Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vacanzesiciliaorientale-francofonte
- **sito:** http://vacanzesiciliaorientale.it/
- **Google Maps:** https://maps.google.com/?cid=13326329705473210816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vacanzesiciliaorientale-francofonte.it.html

### 4. Agriturismo La Caffettiera
- **id:** `b664543f-3592-4f61-815b-09cddf13b40e`
- **source:** onboarding
- **slug:** `agriturismo-la-caffettiera-francolise`
- **città:** Francolise
- **indirizzo:** Via masseria Caffettiera, 54, 81040 Francolise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-caffettiera-francolise
- **sito:** https://www.agriturismolacaffettiera.com/
- **Google Maps:** https://maps.google.com/?cid=14962288433444232021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-caffettiera-francolise.it.html

### 5. Consoli Crispino
- **id:** `4902364f-e52f-481b-8399-d74d7ba3c6a3`
- **source:** onboarding
- **slug:** `consoli-crispino-francolise`
- **città:** Francolise
- **indirizzo:** Via Circumvallazione, 11, 81050 Francolise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/consoli-crispino-francolise
- **sito:** https://amalfit.cyou/consoli-crispino-06c1ri
- **Google Maps:** https://maps.google.com/?cid=9849357133051294393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/consoli-crispino-francolise.it.html

### 6. Con Mario e Almerina
- **id:** `712a4a95-5057-465a-a781-742406207569`
- **source:** onboarding
- **slug:** `con-mario-e-almerina-accumoli`
- **città:** Frascaro
- **indirizzo:** Via G. Leopardi, 72, 06046 Frascaro PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/con-mario-e-almerina-accumoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=748697053319561030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/con-mario-e-almerina-accumoli.it.html

### 7. B&B Il Vicoletto
- **id:** `49305edf-cad6-4bb7-ba8e-cb85c08f0217`
- **source:** onboarding
- **slug:** `b-b-il-vicoletto-frascineto`
- **città:** Frascineto
- **indirizzo:** Via Pietro Pompilio Rodotà, 87010 Frascineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicoletto-frascineto
- **sito:** https://recommendedbygeorge.eu/il-vicoletto-frascineto-italy
- **Google Maps:** https://maps.google.com/?cid=2104188832406646183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicoletto-frascineto.it.html

### 8. Ka Millordi
- **id:** `1f1dd810-73e7-4e5e-aa05-e34b44fc3f8c`
- **source:** onboarding
- **slug:** `ka-millordi-frascineto`
- **città:** Frascineto
- **indirizzo:** Vico Ruga Carso, 87010 Frascineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ka-millordi-frascineto
- **sito:** https://www.kamillordi.it/
- **Google Maps:** https://maps.google.com/?cid=5849508064285708447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ka-millordi-frascineto.it.html

### 9. B&B Castello di Frassinello
- **id:** `a6ce6db1-60ee-4e06-8739-2dbc5c954dde`
- **source:** onboarding
- **slug:** `b-b-castello-di-frassinello-frassinello-monferrato`
- **città:** Frassinello Monferrato
- **indirizzo:** Via Giuseppe Garibaldi, 1, 15035 Frassinello Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castello-di-frassinello-frassinello-monferrato
- **sito:** http://www.castellodifrassinello.it/
- **Google Maps:** https://maps.google.com/?cid=635014588761680931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castello-di-frassinello-frassinello-monferrato.it.html

### 10. B&B I tre gatti
- **id:** `c1cc6a2b-5efb-4c03-953c-fac8fe706963`
- **source:** onboarding
- **slug:** `b-b-i-tre-gatti-frassinello-monferrato`
- **città:** Frassinello Monferrato
- **indirizzo:** Via Carlo Alberto, 15035 Frassinello Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-tre-gatti-frassinello-monferrato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4946330858323615639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-tre-gatti-frassinello-monferrato.it.html

### 11. Barba Bertu Bed&Breakfast
- **id:** `fba82061-2419-4a54-b96b-8371579f96bb`
- **source:** onboarding
- **slug:** `barba-bertu-bed-breakfast-frassino`
- **città:** Frassino
- **indirizzo:** Piazza Marconi, Via Val Varaita, 1, 12020 Frassino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barba-bertu-bed-breakfast-frassino
- **sito:** http://www.barbabertu.com/
- **Google Maps:** https://maps.google.com/?cid=8942298967668303947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barba-bertu-bed-breakfast-frassino.it.html

### 12. Albergo Palladio
- **id:** `6ac514d9-34de-45e6-a191-2d2d0a6340a2`
- **source:** onboarding
- **slug:** `albergo-palladio-fratta-polesine`
- **città:** Fratta Polesine
- **indirizzo:** Via Giovanni Tasso, 29, 45025 Fratta Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-palladio-fratta-polesine
- **sito:** http://www.albergoristorantepalladio.it/
- **Google Maps:** https://maps.google.com/?cid=4413921663519377382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-palladio-fratta-polesine.it.html

### 13. Bed and Breakfast " da Zio Gianni "
- **id:** `0eb276df-96cc-4533-973c-bcab03a4b360`
- **source:** onboarding
- **slug:** `bed-and-breakfast-da-zio-gianni-fratta-polesine`
- **città:** Fratta Polesine
- **indirizzo:** Via Stazione, 581, 45025 Fratta Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-da-zio-gianni-fratta-polesine
- **sito:** http://www.daziogianni.it/
- **Google Maps:** https://maps.google.com/?cid=1761371192122450083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-da-zio-gianni-fratta-polesine.it.html

### 14. Motel Karibe
- **id:** `0cb0b855-8d0c-46df-8e39-a8466677328e`
- **source:** onboarding
- **slug:** `motel-karibe-fratta-polesine`
- **città:** Fratta Polesine
- **indirizzo:** Via G. Monti, 241/1, 45025 Fratta Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-karibe-fratta-polesine
- **sito:** http://www.motelkaribe.it/
- **Google Maps:** https://maps.google.com/?cid=16021316187508333611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-karibe-fratta-polesine.it.html

### 15. B&B CUBE FRATTAMAGGIORE
- **id:** `feda7b87-e3e5-4db9-a571-21ece82bb6bd`
- **source:** onboarding
- **slug:** `b-b-cube-frattamaggiore-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Roma, 12, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cube-frattamaggiore-frattamaggiore
- **sito:** http://bebcube.it/
- **Google Maps:** https://maps.google.com/?cid=15100879219092201500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cube-frattamaggiore-frattamaggiore.it.html

### 16. B&B Dei Vicari
- **id:** `9a5e225f-3045-42b5-8104-104cceb1034a`
- **source:** onboarding
- **slug:** `b-b-dei-vicari-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Riscatto, 43, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-vicari-frattamaggiore
- **sito:** https://radekstravelexperience.eu/b-amp-b-dei-vicari-italy
- **Google Maps:** https://maps.google.com/?cid=16461845148877577192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-vicari-frattamaggiore.it.html

### 17. B&B Frattamaggiore - The Roof Garden
- **id:** `00554ad1-cc93-4ea9-91da-94d78673df5d`
- **source:** onboarding
- **slug:** `b-b-frattamaggiore-the-roof-garden-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Carmelo Pezzullo, 22, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-frattamaggiore-the-roof-garden-frattamaggiore
- **sito:** https://48da1e-c7.myshopify.com/
- **Google Maps:** https://maps.google.com/?cid=1888434094803880482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-frattamaggiore-the-roof-garden-frattamaggiore.it.html

### 18. B&B La Rotonda
- **id:** `c61ef7c6-96b8-46fa-989e-f510f68fd4ba`
- **source:** onboarding
- **slug:** `b-b-la-rotonda-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Massimo Stanzione, 4, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rotonda-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8354331284247231833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rotonda-frattamaggiore.it.html

### 19. B&B Le Canapine
- **id:** `3691a89c-8b3d-4903-a050-04d3cdac26ab`
- **source:** onboarding
- **slug:** `b-b-le-canapine-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Ovidio, 2, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-canapine-frattamaggiore
- **sito:** https://bb-le-canapine.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=8832291291198065510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-canapine-frattamaggiore.it.html

### 20. B&B Reccia luxury rooms
- **id:** `9c7ce500-e527-47dd-9f14-dbceb9704e4c`
- **source:** onboarding
- **slug:** `b-b-reccia-luxury-rooms-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Traversa I Giuseppe Mazzini, 4, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-reccia-luxury-rooms-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14394346262801968356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-reccia-luxury-rooms-frattamaggiore.it.html

### 21. B&B Villa Milly
- **id:** `072e9fca-aad8-4d04-af76-791f68f71040`
- **source:** onboarding
- **slug:** `b-b-villa-milly-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** III Traversa Pasquale Ianniello, 17, 80020 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-milly-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12980875451337466961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-milly-frattamaggiore.it.html

### 22. Bnb Villa Lendi
- **id:** `ee6c28ba-3d1b-4392-a358-e5a7742d0d91`
- **source:** onboarding
- **slug:** `bnb-villa-lendi-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Carmelo Pezzullo, 22, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-villa-lendi-frattamaggiore
- **sito:** https://www.bnbvillalendi.it/
- **Google Maps:** https://maps.google.com/?cid=2659265151125269026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-villa-lendi-frattamaggiore.it.html

### 23. Casa Ary Bed and breakfast
- **id:** `6ae3b7fe-d30f-4e83-a865-f9c2838566bb`
- **source:** onboarding
- **slug:** `casa-ary-bed-and-breakfast-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** IV, Via Francesco D'Ambrosio, 25, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ary-bed-and-breakfast-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7102078189285480213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ary-bed-and-breakfast-frattamaggiore.it.html

### 24. Hotel Giardino degli Aranci Frattamaggiore
- **id:** `b957dae9-25c4-4bfc-a5b6-c05d4e87717f`
- **source:** onboarding
- **slug:** `hotel-giardino-degli-aranci-frattamaggiore-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Michelarcangelo Lupoli, 19, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-degli-aranci-frattamaggiore-frattamaggiore
- **sito:** http://www.hotelgiardinodegliaranci.it/
- **Google Maps:** https://maps.google.com/?cid=3335371655893780696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-degli-aranci-frattamaggiore-frattamaggiore.it.html

### 25. Maison Comì
- **id:** `57a1c7f8-69b3-4da7-9a7f-b311f614db37`
- **source:** onboarding
- **slug:** `maison-comi-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Riscatto, 4, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-comi-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15914862405653887025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-comi-frattamaggiore.it.html

### 26. Oasi di Frattamaggiore
- **id:** `2d33c4df-83e6-435f-b8d1-abd377cb67ef`
- **source:** onboarding
- **slug:** `oasi-di-frattamaggiore-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Giovanni Pascoli, 15, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-di-frattamaggiore-frattamaggiore
- **sito:** https://oasi-di-frattamaggiore.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=2287362048437584628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-di-frattamaggiore-frattamaggiore.it.html

### 27. Pavean Suites Frattamaggiore
- **id:** `8f50aa3c-c305-4c0f-9a2b-ca86b9d92561`
- **source:** onboarding
- **slug:** `pavean-suites-frattamaggiore-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Corso Durante, 218, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pavean-suites-frattamaggiore-frattamaggiore
- **sito:** https://www.paveansuites.com/
- **Google Maps:** https://maps.google.com/?cid=5096583501342449322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pavean-suites-frattamaggiore-frattamaggiore.it.html

### 28. Villa Mafalda B&B
- **id:** `11077b13-a490-4574-9f0d-e2e3c89d2361`
- **source:** onboarding
- **slug:** `villa-mafalda-b-b-frattamaggiore`
- **città:** Frattamaggiore
- **indirizzo:** Via Padre Mario Vergara, 29, 80027 Frattamaggiore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mafalda-b-b-frattamaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5426783973423932976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mafalda-b-b-frattamaggiore.it.html

### 29. B&B Il Vicoletto
- **id:** `0b452b67-9789-4c5c-ae82-bb9cc1891593`
- **source:** onboarding
- **slug:** `b-b-il-vicoletto-frattaminore`
- **città:** Frattaminore
- **indirizzo:** Via Viggiano, 9, 80020 Frattaminore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicoletto-frattaminore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=931667514785648077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicoletto-frattaminore.it.html

### 30. Casa Affitto Breve Crispino
- **id:** `4562f5d0-7a11-4f0b-b3ad-1e224d65b4ae`
- **source:** onboarding
- **slug:** `casa-affitto-breve-crispino-frattaminore`
- **città:** Frattaminore
- **indirizzo:** Via Giovanni XXIII, 89, 80020 Frattaminore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-affitto-breve-crispino-frattaminore
- **sito:** https://www.booking.com/hotel/it/casa-affitto-breve-crispino.it.html
- **Google Maps:** https://maps.google.com/?cid=6494560700590313038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-affitto-breve-crispino-frattaminore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
