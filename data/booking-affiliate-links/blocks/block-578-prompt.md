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

## Batch 578 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Stella Alpina
- **id:** `92cbfcf2-dde1-4c66-8641-8ff7c0d97163`
- **source:** onboarding
- **slug:** `hotel-ristorante-stella-alpina-sarnonico`
- **città:** Sarnonico
- **indirizzo:** Via Cesare Battisti, 56, 38011 Sarnonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-stella-alpina-sarnonico
- **sito:** http://www.stellaalpinavaldinon.com/
- **Google Maps:** https://maps.google.com/?cid=2268509684467527857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-stella-alpina-sarnonico.it.html

### 2. B&B Casa Emma
- **id:** `1836667a-0bf0-4206-9dcc-8946df4c0623`
- **source:** onboarding
- **slug:** `b-b-casa-emma-barlassina`
- **città:** Saronno
- **indirizzo:** Via Giovanni Randaccio, 10, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-emma-barlassina
- **sito:** https://www.airbnb.it/users/show/164684377
- **Google Maps:** https://maps.google.com/?cid=8487615595597318356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-emma-barlassina.it.html

### 3. B&B Honey Rooms
- **id:** `e91d046b-f248-46e3-bd91-5bd0e69dcff4`
- **source:** onboarding
- **slug:** `b-b-honey-rooms-barlassina`
- **città:** Saronno
- **indirizzo:** Via S. Solutore, 34, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-honey-rooms-barlassina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5722771186535256185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-honey-rooms-barlassina.it.html

### 4. Hotel Cyrano
- **id:** `0c379427-6545-42e9-b7e4-c4bcba900a19`
- **source:** onboarding
- **slug:** `hotel-cyrano-barlassina`
- **città:** Saronno
- **indirizzo:** Via IV Novembre, 11/13, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cyrano-barlassina
- **sito:** https://www.hotelcyranosaronno.com/
- **Google Maps:** https://maps.google.com/?cid=16412648600191124977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cyrano-barlassina.it.html

### 5. Hotel della Rotonda
- **id:** `a97ac9ea-1405-49bd-ba46-a8ff81e8fb74`
- **source:** onboarding
- **slug:** `hotel-della-rotonda-barlassina`
- **città:** Saronno
- **indirizzo:** Via Novara, 53, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-rotonda-barlassina
- **sito:** http://www.hoteldellarotonda.it/
- **Google Maps:** https://maps.google.com/?cid=9446543500063645555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-rotonda-barlassina.it.html

### 6. Just Hotel Saronno
- **id:** `256ef42d-9bee-4a64-82bb-a3cfe69f9d82`
- **source:** onboarding
- **slug:** `just-hotel-saronno-bregnano`
- **città:** Saronno
- **indirizzo:** Via Strà Madonna, 15, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/just-hotel-saronno-bregnano
- **sito:** http://www.justhotelgroup.it/
- **Google Maps:** https://maps.google.com/?cid=2838307943240278428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/just-hotel-saronno-bregnano.it.html

### 7. Residence Principe
- **id:** `e9165a63-38e2-4816-a3bf-a1bc6e4efd4b`
- **source:** onboarding
- **slug:** `residence-principe-barlassina`
- **città:** Saronno
- **indirizzo:** Via Caduti della Liberazione, 18, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-principe-barlassina
- **sito:** http://residenceprincipedisaronno.com/
- **Google Maps:** https://maps.google.com/?cid=12911191467014023742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-principe-barlassina.it.html

### 8. Starhotels Grand Milan
- **id:** `a20906b4-f02b-4cd0-b79e-30dbdac112a4`
- **source:** onboarding
- **slug:** `starhotels-grand-milan-saronno`
- **città:** Saronno
- **indirizzo:** Via Varese, 23, 21047 Saronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/starhotels-grand-milan-saronno
- **sito:** https://www.starhotels.com/it/i-nostri-hotel/grand-milan-saronno/
- **Google Maps:** https://maps.google.com/?cid=1867886699364105879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/starhotels-grand-milan-saronno.it.html

### 9. Hotel Étoile Du Nord
- **id:** `bdccfd16-9465-4599-8021-6efd00ef19ba`
- **source:** onboarding
- **slug:** `hotel-etoile-du-nord-sarre`
- **città:** Sarre
- **indirizzo:** Frazione Arensod, 43, 11010 Sarre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-etoile-du-nord-sarre
- **sito:** https://www.etoiledunord.info/
- **Google Maps:** https://maps.google.com/?cid=11195206345723832285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-etoile-du-nord-sarre.it.html

### 10. Hotel Panoramique
- **id:** `e529c980-cf62-4455-afd3-d5128aa33e2d`
- **source:** onboarding
- **slug:** `hotel-panoramique-sarre`
- **città:** Sarre
- **indirizzo:** Frazione Pont D'Avisod, 90, 11010 Sarre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panoramique-sarre
- **sito:** http://www.htlpanoramique.com/
- **Google Maps:** https://maps.google.com/?cid=14713079023795916618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panoramique-sarre.it.html

### 11. La vieille Meison de Pappa
- **id:** `5ca8aaac-044e-4715-a0c2-0f470c96274e`
- **source:** onboarding
- **slug:** `la-vieille-meison-de-pappa-sarre`
- **città:** Sarre
- **indirizzo:** Frazione Lalex, 53, 11010 Sarre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vieille-meison-de-pappa-sarre
- **sito:** http://www.bbsarre.com/
- **Google Maps:** https://maps.google.com/?cid=12355525262788141817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vieille-meison-de-pappa-sarre.it.html

### 12. B&B Perbacco
- **id:** `4707a925-bcb3-428d-b95e-b193018c57bc`
- **source:** onboarding
- **slug:** `b-b-perbacco-bassignana`
- **città:** Sartirana Lomellina
- **indirizzo:** Via Mazzini, 7, 27020 Sartirana Lomellina PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-perbacco-bassignana
- **sito:** http://bbperbacco.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=5765326163896793755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-perbacco-bassignana.it.html

### 13. B&B la collina dei ciliegi.
- **id:** `104510bc-ab3b-4ffd-b474-67340fba2d2f`
- **source:** onboarding
- **slug:** `b-b-la-collina-dei-ciliegi-sarule`
- **città:** Sarule
- **indirizzo:** Vico Gonare, 4, 08020 Sarule NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-dei-ciliegi-sarule
- **sito:** http://www.bblacollinadeiciliegi.it/
- **Google Maps:** https://maps.google.com/?cid=17539688134497113620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-dei-ciliegi-sarule.it.html

### 14. La Taverna Del Gufo
- **id:** `50f6d407-bb13-4427-a13a-b35ca4c650b4`
- **source:** onboarding
- **slug:** `la-taverna-del-gufo-bottidda`
- **città:** Sarule
- **indirizzo:** Via Giuseppe Mazzini, 08020 Sarule NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-taverna-del-gufo-bottidda
- **sito:** https://hotelprovider.eu/la-taverna-del-gufo-sarule
- **Google Maps:** https://maps.google.com/?cid=11793094468770060966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-taverna-del-gufo-bottidda.it.html

### 15. B&B Alla Fortezza
- **id:** `7aa08f0f-8cd6-4fcb-9c63-e67e4a96e3e8`
- **source:** onboarding
- **slug:** `b-b-alla-fortezza-sarzana`
- **città:** Sarzana
- **indirizzo:** Via fusicchio, 18, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-fortezza-sarzana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13543328691124791617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-fortezza-sarzana.it.html

### 16. Firmafede Guest House - Affittacamere
- **id:** `2f74e652-5f2b-4a77-a3a0-f97974aff6c8`
- **source:** onboarding
- **slug:** `firmafede-guest-house-affittacamere-sarzana`
- **città:** Sarzana
- **indirizzo:** Via Aurelia, 135/B, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/firmafede-guest-house-affittacamere-sarzana
- **sito:** https://www.instagram.com/firmafede_guesthouse/
- **Google Maps:** https://maps.google.com/?cid=16715408091934938510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/firmafede-guest-house-affittacamere-sarzana.it.html

### 17. Hotel al Sant'Andrea | BZAR hotels
- **id:** `8fb4e78e-ef3b-492e-aedb-e01a0c125ecc`
- **source:** onboarding
- **slug:** `hotel-al-sant-andrea-bzar-hotels-sarzana`
- **città:** Sarzana
- **indirizzo:** Via Variante Aurelia, 34, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-sant-andrea-bzar-hotels-sarzana
- **sito:** https://www.hotelalsantandrea.com/
- **Google Maps:** https://maps.google.com/?cid=12534369247640168012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-sant-andrea-bzar-hotels-sarzana.it.html

### 18. La Bianca Fattoria
- **id:** `54c566c5-515a-4dea-bd4b-9f181e78b96c`
- **source:** onboarding
- **slug:** `la-bianca-fattoria-aulla`
- **città:** Sarzana
- **indirizzo:** Via Turì, 120, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bianca-fattoria-aulla
- **sito:** http://www.agriturismobiancafattoria.it/
- **Google Maps:** https://maps.google.com/?cid=1349215106261807034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bianca-fattoria-aulla.it.html

### 19. Sarzana Park Hotel | BZAR hotels
- **id:** `851d7ae5-b9d1-4525-b174-33c7d34c4fa6`
- **source:** onboarding
- **slug:** `sarzana-park-hotel-bzar-hotels-sarzana`
- **città:** Sarzana
- **indirizzo:** Via della Cisa, Terza Traversa, 1, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sarzana-park-hotel-bzar-hotels-sarzana
- **sito:** https://sarzanaparkhotel.com/it/
- **Google Maps:** https://maps.google.com/?cid=5359767996445203771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sarzana-park-hotel-bzar-hotels-sarzana.it.html

### 20. Un Angelo Alla Mia Tavola
- **id:** `74bc71aa-8d67-4a28-9020-09f2c42bcde3`
- **source:** onboarding
- **slug:** `un-angelo-alla-mia-tavola-sarzana`
- **città:** Sarzana
- **indirizzo:** Via Canaletto, 45, 19038 Sarzana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-angelo-alla-mia-tavola-sarzana
- **sito:** http://www.agriturismounangeloallamiatavola.it/
- **Google Maps:** https://maps.google.com/?cid=7827473812764966339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-angelo-alla-mia-tavola-sarzana.it.html

### 21. 14bnb
- **id:** `e3624a2a-7ab9-40e5-a61e-edff440a6a41`
- **source:** onboarding
- **slug:** `14bnb-sassari`
- **città:** Sassari
- **indirizzo:** Via Giorgio Asproni, 14b, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/14bnb-sassari
- **sito:** http://14bnb.it/
- **Google Maps:** https://maps.google.com/?cid=14616718963682922355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/14bnb-sassari.it.html

### 22. Affittacamere Chiaro di Luna
- **id:** `33fa7a96-8b63-4825-a13c-e83626e2a256`
- **source:** onboarding
- **slug:** `affittacamere-chiaro-di-luna-sassari`
- **città:** Sassari
- **indirizzo:** Viale Italia, 5, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-chiaro-di-luna-sassari
- **sito:** https://www.bbchiarodiluna.com/
- **Google Maps:** https://maps.google.com/?cid=16787381193808147598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-chiaro-di-luna-sassari.it.html

### 23. Antiche Conce rooms
- **id:** `359186cb-c53d-4121-8c6d-fdb8ed181232`
- **source:** onboarding
- **slug:** `antiche-conce-rooms-sassari`
- **città:** Sassari
- **indirizzo:** Via Piandanna, 2, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antiche-conce-rooms-sassari
- **sito:** http://www.anticheconcerooms.it/it/
- **Google Maps:** https://maps.google.com/?cid=4621096400642353602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antiche-conce-rooms-sassari.it.html

### 24. B.I.C. (bnb in centro)
- **id:** `0d92eb6e-e9aa-4f09-ad92-8b9299ba7460`
- **source:** onboarding
- **slug:** `b-i-c-bnb-in-centro-sassari`
- **città:** Sassari
- **indirizzo:** Via Usai, 19, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-i-c-bnb-in-centro-sassari
- **sito:** https://checkrooms.eu/bic-bnb-in-centro-sassari
- **Google Maps:** https://maps.google.com/?cid=11423118658867552615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-i-c-bnb-in-centro-sassari.it.html

### 25. B&B "Il Pavone"
- **id:** `a7df5359-3934-47e5-89a6-caa72a3e2fc0`
- **source:** onboarding
- **slug:** `b-b-il-pavone-sassari`
- **città:** Sassari
- **indirizzo:** Via Ginevra Zanetti, 93, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pavone-sassari
- **sito:** https://bestit.cyou/il-pavone-q2v36k
- **Google Maps:** https://maps.google.com/?cid=16696001733015218965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pavone-sassari.it.html

### 26. B&B 2000 - Bed and Breakfast
- **id:** `d467b84f-5e91-4df6-b59b-61f41528c2ef`
- **source:** onboarding
- **slug:** `b-b-2000-bed-and-breakfast-sassari`
- **città:** Sassari
- **indirizzo:** V. Giovanni Maria Angioy, 55, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-2000-bed-and-breakfast-sassari
- **sito:** http://www.beb2000.it/
- **Google Maps:** https://maps.google.com/?cid=17169727166781104993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-2000-bed-and-breakfast-sassari.it.html

### 27. B&B Attico25
- **id:** `0e2f68ff-a883-48f5-b55d-37c5f7427c8a`
- **source:** onboarding
- **slug:** `b-b-attico25-sassari`
- **città:** Sassari
- **indirizzo:** Viale Italia, 25, 07100 Sassari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-attico25-sassari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11257920036956282282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-attico25-sassari.it.html

### 28. B&B Dell' Abbaddu
- **id:** `ae2902d2-773c-43fd-9bd0-0b9bee4bce7b`
- **source:** onboarding
- **slug:** `b-b-dell-abbaddu-sassari`
- **città:** Sassari
- **indirizzo:** Via Abbadu, 13, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-abbaddu-sassari
- **sito:** https://www.hotelsitaloweb.com/bb-dell-abbaddu/
- **Google Maps:** https://maps.google.com/?cid=16688716030317381323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-abbaddu-sassari.it.html

### 29. B&B HOTEL Sassari
- **id:** `d93793f5-9cc6-4e62-861f-edc8dc83f2a1`
- **source:** onboarding
- **slug:** `b-b-hotel-sassari-sassari`
- **città:** Sassari
- **indirizzo:** Via Padre Zirano, 5, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-sassari-sassari
- **sito:** https://www.hotel-bb.com/it/hotel/sassari?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=16773268956295341677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-sassari-sassari.it.html

### 30. B&B La Terrazza di Anna
- **id:** `b8a61f47-3fb3-4248-9b80-78f9d076078f`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-di-anna-sassari`
- **città:** Sassari
- **indirizzo:** Viale Italia, 3, 07100 Sassari SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-di-anna-sassari
- **sito:** https://guestcentre.eu/la-terrazza-di-anna-sassari-italy
- **Google Maps:** https://maps.google.com/?cid=16422184483627417078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-di-anna-sassari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
