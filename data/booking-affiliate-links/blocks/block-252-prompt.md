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

## Batch 252 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. agritur costabaira
- **id:** `a1d201b6-ee85-41eb-9ae7-0a872296f3ee`
- **source:** onboarding
- **slug:** `agritur-costabaira-caltagirone`
- **città:** Caltagirone
- **indirizzo:** s.nstrada provinciale, km 2, 95041 Costabaira CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-costabaira-caltagirone
- **sito:** http://www.agriturcostabaira.com/
- **Google Maps:** https://maps.google.com/?cid=18441137294771734883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-costabaira-caltagirone.it.html

### 2. Agriturismo Russa Belladonna
- **id:** `e96c4615-8c7e-4cfa-bb2a-58c642073a32`
- **source:** onboarding
- **slug:** `agriturismo-russa-belladonna-caltagirone`
- **città:** Caltagirone
- **indirizzo:** 95041 Piano San Paolo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-russa-belladonna-caltagirone
- **sito:** https://russabelladonna.it/
- **Google Maps:** https://maps.google.com/?cid=10985459860716157700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-russa-belladonna-caltagirone.it.html

### 3. Agriturismo San Bartolomeo SoleLuna
- **id:** `867502d1-d576-412f-b86c-49a5ecb286a0`
- **source:** onboarding
- **slug:** `agriturismo-san-bartolomeo-soleluna-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via San Bartolomeo, 3, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-bartolomeo-soleluna-caltagirone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10073365942467506855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-bartolomeo-soleluna-caltagirone.it.html

### 4. B&B la Pilozza Infiorata a Caltagirone
- **id:** `7940214f-3309-4707-968c-65e44785053e`
- **source:** onboarding
- **slug:** `b-b-la-pilozza-infiorata-a-caltagirone-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via SS. Salvatore, 97, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pilozza-infiorata-a-caltagirone-caltagirone
- **sito:** http://bb-la-pilozza-infiorata.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=13914478958011391486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pilozza-infiorata-a-caltagirone-caltagirone.it.html

### 5. B&B Palazzo Taranto
- **id:** `c148947a-edd7-437b-b957-23b82056607a`
- **source:** onboarding
- **slug:** `b-b-palazzo-taranto-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via S. Giuseppe, 1, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-taranto-caltagirone
- **sito:** https://www.palazzotaranto.it/
- **Google Maps:** https://maps.google.com/?cid=17413060124980339639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-taranto-caltagirone.it.html

### 6. Caltagirone Casa Serena
- **id:** `feace6be-540e-4a97-b8b5-11aa5e994650`
- **source:** onboarding
- **slug:** `caltagirone-casa-serena-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Circonvallazione, 136, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caltagirone-casa-serena-caltagirone
- **sito:** http://caltagirone-casa-serena.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=16814224925056045447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caltagirone-casa-serena-caltagirone.it.html

### 7. Carruggiu Casavacanze
- **id:** `4e40f4d0-0955-413a-89dc-eb2910511c79`
- **source:** onboarding
- **slug:** `carruggiu-casavacanze-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Bongiovanni, 48, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carruggiu-casavacanze-caltagirone
- **sito:** http://www.carruggiu-casavacanze.com/
- **Google Maps:** https://maps.google.com/?cid=12796949644276052179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carruggiu-casavacanze-caltagirone.it.html

### 8. Casa Silvia
- **id:** `60d1dd5a-7f39-4a2c-96fb-c4ab62eeabbe`
- **source:** onboarding
- **slug:** `casa-silvia-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Palo, 10, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-silvia-caltagirone
- **sito:** https://timothyrecommends.com/casa-silvia-caltagirone-italy
- **Google Maps:** https://maps.google.com/?cid=13633524104896741580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-silvia-caltagirone.it.html

### 9. Colle San Mauro
- **id:** `8c208b41-b028-4fa4-a71b-ce03a789b525`
- **source:** onboarding
- **slug:** `colle-san-mauro-caltagirone`
- **città:** Caltagirone
- **indirizzo:** contrada san mauro di sotto sn, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-san-mauro-caltagirone
- **sito:** http://www.collesanmauro.it/
- **Google Maps:** https://maps.google.com/?cid=4295229939384454926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-san-mauro-caltagirone.it.html

### 10. Guest House al Viale Affittacamere
- **id:** `164f61ae-1a7a-4d63-a2c2-fc620315a793`
- **source:** onboarding
- **slug:** `guest-house-al-viale-affittacamere-mazzarrone`
- **città:** Caltagirone
- **indirizzo:** Via Giuseppe Mazzini, 5, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-al-viale-affittacamere-mazzarrone
- **sito:** https://www.guesthousecaltagirone.com/
- **Google Maps:** https://maps.google.com/?cid=7754248381630475045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-al-viale-affittacamere-mazzarrone.it.html

### 11. Hotel NH Caltagirone Villa San Mauro
- **id:** `ccd807c3-0a55-4939-bc71-62b55ff63bc9`
- **source:** onboarding
- **slug:** `hotel-nh-caltagirone-villa-san-mauro-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Portosalvo, 14, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-caltagirone-villa-san-mauro-caltagirone
- **sito:** https://www.nh-hotels.com/en/hotel/nh-caltagirone-villa-san-mauro?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=16356380054987131956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-caltagirone-villa-san-mauro-caltagirone.it.html

### 12. Hotel Villa Sturzo
- **id:** `5d4b738e-a0b6-4613-9159-ba43eb618e61`
- **source:** onboarding
- **slug:** `hotel-villa-sturzo-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Mons. Francesco Fasola, 3, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-sturzo-caltagirone
- **sito:** http://www.hotelvillasturzo.it/
- **Google Maps:** https://maps.google.com/?cid=7645832330671469436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-sturzo-caltagirone.it.html

### 13. Palazzo Aprile Affittacamere - CIN: IT087011C1DWBV3WZX
- **id:** `3a814370-3139-42c3-bfeb-af56f9bb09d9`
- **source:** onboarding
- **slug:** `palazzo-aprile-affittacamere-cin-it087011c1dwbv3-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Luigi Sturzo, 35, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-aprile-affittacamere-cin-it087011c1dwbv3-caltagirone
- **sito:** http://www.palazzoaprile.it/
- **Google Maps:** https://maps.google.com/?cid=14019916402229391743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-aprile-affittacamere-cin-it087011c1dwbv3-caltagirone.it.html

### 14. Palazzo dei Vespri
- **id:** `0275887f-748c-407d-b11d-923ebc0ee725`
- **source:** onboarding
- **slug:** `palazzo-dei-vespri-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via Vespri, 30/palazzo n°30, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-dei-vespri-caltagirone
- **sito:** https://showavailability.eu/palazzo-dei-vespri-caltagirone
- **Google Maps:** https://maps.google.com/?cid=5843683262421949358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-dei-vespri-caltagirone.it.html

### 15. Palazzo Sant'Elia
- **id:** `74f203d4-fb1c-4d99-bb5a-f98d03e8d5ec`
- **source:** onboarding
- **slug:** `palazzo-sant-elia-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Via S. Pietro, 7, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sant-elia-caltagirone
- **sito:** http://www.casavacanze-palazzosantelia.it/
- **Google Maps:** https://maps.google.com/?cid=15028335956752995069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sant-elia-caltagirone.it.html

### 16. Vecchia Masseria
- **id:** `737d0239-c8ac-4277-8dbf-18087188fbf1`
- **source:** onboarding
- **slug:** `vecchia-masseria-caltagirone`
- **città:** Caltagirone
- **indirizzo:** Cda Cutuminello Km 68, SS117bis, 95041 Caltagirone CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecchia-masseria-caltagirone
- **sito:** http://www.vecchiamasseria.com/
- **Google Maps:** https://maps.google.com/?cid=15636746003107224624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecchia-masseria-caltagirone.it.html

### 17. Villa D'Andrea
- **id:** `326caf79-3222-4dab-8693-d04e0b17291c`
- **source:** onboarding
- **slug:** `villa-d-andrea-caltagirone`
- **città:** Caltagirone
- **indirizzo:** S.V. n.102 km 0 Corvacchio, Caltagirone CT IT, 900, 95041 Albanazzo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-d-andrea-caltagirone
- **sito:** http://www.villadandrea.it/
- **Google Maps:** https://maps.google.com/?cid=765000081059007387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-d-andrea-caltagirone.it.html

### 18. Antichi Ricordi Hotel di Charme & SPA
- **id:** `6db7b76c-930d-41a0-b9f6-152218d20552`
- **source:** onboarding
- **slug:** `antichi-ricordi-hotel-di-charme-spa-barrafranca`
- **città:** Caltanissetta
- **indirizzo:** Via Villaglori, 45, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antichi-ricordi-hotel-di-charme-spa-barrafranca
- **sito:** http://antichi-ricordi-2.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=10665902127803614053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antichi-ricordi-hotel-di-charme-spa-barrafranca.it.html

### 19. ART B&B
- **id:** `520b7368-da44-4cfe-9ce1-911e0a607fc1`
- **source:** onboarding
- **slug:** `art-b-b-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Viale della Regione, 45, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-b-b-caltanissetta
- **sito:** https://www.facebook.com/ARTBBCL
- **Google Maps:** https://maps.google.com/?cid=14232756303081209806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-b-b-caltanissetta.it.html

### 20. B&B ANGELO
- **id:** `c009669b-0523-40d7-9909-fd09beb58151`
- **source:** onboarding
- **slug:** `b-b-angelo-delia`
- **città:** Caltanissetta
- **indirizzo:** Via Padre Pio da Pietrelcina, 4, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angelo-delia
- **sito:** https://www.bebangelo.it/
- **Google Maps:** https://maps.google.com/?cid=12899646105870976658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angelo-delia.it.html

### 21. B&B Antico Rione
- **id:** `96a4f24e-b64d-4e40-9ad8-083bc9576e39`
- **source:** onboarding
- **slug:** `b-b-antico-rione-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via XX Settembre, 107, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-rione-caltanissetta
- **sito:** https://www.anticorione.it/
- **Google Maps:** https://maps.google.com/?cid=17862711331731498520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-rione-caltanissetta.it.html

### 22. B&B Caltanissetta
- **id:** `7b3cdb06-fb9e-468a-8a72-c41cb91f50be`
- **source:** onboarding
- **slug:** `b-b-caltanissetta-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Gravina, 6, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caltanissetta-caltanissetta
- **sito:** https://bb-caltanissetta.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=884428353575637058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caltanissetta-caltanissetta.it.html

### 23. B&B Caltanissetta Giulia
- **id:** `a4234c04-cec1-48a0-bc30-0d241950f803`
- **source:** onboarding
- **slug:** `b-b-caltanissetta-giulia-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Corso Umberto I, 85, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caltanissetta-giulia-caltanissetta
- **sito:** https://bebgiuliacaltaniss.wixsite.com/my-site
- **Google Maps:** https://maps.google.com/?cid=6655010214024273027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caltanissetta-giulia-caltanissetta.it.html

### 24. B&B Piazza Garibaldi
- **id:** `af43e8d9-d4e1-4c27-b7d5-e1f321aa2ff9`
- **source:** onboarding
- **slug:** `b-b-piazza-garibaldi-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Piazza Giuseppe Garibaldi, 11, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-garibaldi-caltanissetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18874376886738861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-garibaldi-caltanissetta.it.html

### 25. B&B Thule
- **id:** `b3a86956-c0f4-4922-bed6-868063b2a1ab`
- **source:** onboarding
- **slug:** `b-b-thule-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Piazza Guglielmo Marconi, 9, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-thule-caltanissetta
- **sito:** http://www.bbthule.com/
- **Google Maps:** https://maps.google.com/?cid=52558339996057716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-thule-caltanissetta.it.html

### 26. B&B Trieste Caltanissetta
- **id:** `f09f4c89-6b47-4750-962d-1dfb62de5285`
- **source:** onboarding
- **slug:** `b-b-trieste-caltanissetta-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** V.le Trieste, 194, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-trieste-caltanissetta-caltanissetta
- **sito:** https://recommendedbypeter.com/b-amp-b-trieste-caltanissetta-italy
- **Google Maps:** https://maps.google.com/?cid=4349022732798246444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-trieste-caltanissetta-caltanissetta.it.html

### 27. B&B Villa da Antonio
- **id:** `ce826b2b-c84f-4083-887d-da6c047cbbf0`
- **source:** onboarding
- **slug:** `b-b-villa-da-antonio-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Due Fontane, 102, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-da-antonio-caltanissetta
- **sito:** https://bedebreakfastvillantonio.it/
- **Google Maps:** https://maps.google.com/?cid=180460851891620333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-da-antonio-caltanissetta.it.html

### 28. B&B Villa Fiocchi Caltanissetta
- **id:** `70f54288-2c5c-4414-a715-a0a470ca0419`
- **source:** onboarding
- **slug:** `b-b-villa-fiocchi-caltanissetta-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Senatore Giuseppe Alessi, 112, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-fiocchi-caltanissetta-caltanissetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5611316089550230747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-fiocchi-caltanissetta-caltanissetta.it.html

### 29. Giovita Room and Suite
- **id:** `21d8e3d8-5910-48f7-970a-cab2628f4158`
- **source:** onboarding
- **slug:** `giovita-room-and-suite-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via XX Settembre, 16, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giovita-room-and-suite-caltanissetta
- **sito:** https://www.giovitahome.com/
- **Google Maps:** https://maps.google.com/?cid=14544150704903269151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giovita-room-and-suite-caltanissetta.it.html

### 30. Hotel 900
- **id:** `afe39ec8-2bf0-4773-828c-7619190e73b4`
- **source:** onboarding
- **slug:** `hotel-900-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Berengario Gaetani, 5, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-900-caltanissetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6068405173690845082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-900-caltanissetta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
