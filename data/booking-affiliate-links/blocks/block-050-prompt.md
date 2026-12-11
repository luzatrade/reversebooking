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

## Batch 050 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Bocca d’Orso
- **id:** `6e31192d-bf84-4000-981f-c51fbf554f74`
- **source:** onboarding
- **slug:** `affittacamere-bocca-d-orso-altare`
- **città:** Altare
- **indirizzo:** Via Verne, 17041 Altare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bocca-d-orso-altare
- **sito:** https://completedstay.com/affittacamere-bocca-d-orso-altare/
- **Google Maps:** https://maps.google.com/?cid=3272540344363172614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bocca-d-orso-altare.it.html

### 2. Albergo della Stazione
- **id:** `dfdf227d-2dd7-4291-98fb-2aabe4df7961`
- **source:** onboarding
- **slug:** `albergo-della-stazione-altare`
- **città:** Altare
- **indirizzo:** Via dell' Indipendenza, 8, 17014 San Giuseppe SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-stazione-altare
- **sito:** https://alistraveltips.com/albergo-della-stazione-italy
- **Google Maps:** https://maps.google.com/?cid=8339724957834915602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-stazione-altare.it.html

### 3. Elfo degli Ulivi
- **id:** `0e11919d-f3db-4d12-a78a-46e9294d7e2d`
- **source:** onboarding
- **slug:** `elfo-degli-ulivi-altare`
- **città:** Altare
- **indirizzo:** Via Guardia, 29, 17026 Tosse SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elfo-degli-ulivi-altare
- **sito:** http://www.elfodegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=14703319545698417375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elfo-degli-ulivi-altare.it.html

### 4. La Dolce Vita
- **id:** `c739fc7a-e3c4-49c1-88bc-12da0c57cd55`
- **source:** onboarding
- **slug:** `la-dolce-vita-altare`
- **città:** Altare
- **indirizzo:** Via Guardia, 3, 17026 Tosse SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vita-altare
- **sito:** https://la-dolce-vita.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=8949889522619049417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vita-altare.it.html

### 5. Trattoria Locanda San Rocco
- **id:** `d0fd9b14-634c-4499-8fb8-8ae9cf3f17d8`
- **source:** onboarding
- **slug:** `trattoria-locanda-san-rocco-altare`
- **città:** Altare
- **indirizzo:** Via Restagno Annibale, 1, 17041 Altare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-locanda-san-rocco-altare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9759004456622463443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-locanda-san-rocco-altare.it.html

### 6. Affittacamere da Silvia
- **id:** `0e4d388b-3691-46e2-9807-90f1b4a36489`
- **source:** onboarding
- **slug:** `affittacamere-da-silvia-altavalle`
- **città:** Altavalle
- **indirizzo:** Loc. Bissina- Valle, di, 38091 Daone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-da-silvia-altavalle
- **sito:** https://silvias-room-rental.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=14730790463817430852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-da-silvia-altavalle.it.html

### 7. Agritur All'OLIVO
- **id:** `a5646498-9c43-4682-9455-172334ac709a`
- **source:** onboarding
- **slug:** `agritur-all-olivo-altavalle`
- **città:** Altavalle
- **indirizzo:** Località Vallata, n° 1, 38092 Faver TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-all-olivo-altavalle
- **sito:** https://www.booking.com/hotel/it/agritur-all-39-olivo.it.html
- **Google Maps:** https://maps.google.com/?cid=129442078986101597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-all-olivo-altavalle.it.html

### 8. Agritur Calvola
- **id:** `72036c22-ef0d-4817-a239-5a52922f745e`
- **source:** onboarding
- **slug:** `agritur-calvola-altavalle`
- **città:** Altavalle
- **indirizzo:** Via Villa Calvola, 62, 38060 Ville del Monte TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-calvola-altavalle
- **sito:** http://www.agriturcalvola.it/
- **Google Maps:** https://maps.google.com/?cid=13281966113843848311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-calvola-altavalle.it.html

### 9. Agritur le Cavade
- **id:** `e2b1e98b-48ce-4385-b4b0-b46dd5636a80`
- **source:** onboarding
- **slug:** `agritur-le-cavade-altavalle`
- **città:** Altavalle
- **indirizzo:** Localita Cavade, 1, 38034 Cembra TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-le-cavade-altavalle
- **sito:** http://www.agriturlecavade.it/
- **Google Maps:** https://maps.google.com/?cid=1236493007416178207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-le-cavade-altavalle.it.html

### 10. Agritur Leita
- **id:** `10e3c0e4-89b0-471b-9e75-3950f7f1a9f7`
- **source:** onboarding
- **slug:** `agritur-leita-altavalle`
- **città:** Altavalle
- **indirizzo:** Via S. Emerenziana, 70, 38019 Tuenno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-leita-altavalle
- **sito:** http://www.agriturismoleita.it/
- **Google Maps:** https://maps.google.com/?cid=4724998088843911377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-leita-altavalle.it.html

### 11. Agriturismo Margone Trento
- **id:** `01e93d97-4be8-4cf8-b4b0-d9a55b67aad9`
- **source:** onboarding
- **slug:** `agriturismo-margone-trento-altavalle`
- **città:** Altavalle
- **indirizzo:** Via Margone, 37, 38123 Ravina TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-margone-trento-altavalle
- **sito:** https://www.agriturismomargone.it/
- **Google Maps:** https://maps.google.com/?cid=12156710797203563428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-margone-trento-altavalle.it.html

### 12. Appartamenti Altavalle M&M
- **id:** `3395035f-b7d7-407f-925d-e4e6b24909ab`
- **source:** onboarding
- **slug:** `appartamenti-altavalle-m-m-altavalle`
- **città:** Altavalle
- **indirizzo:** Via Perlaia, 9/D, 38092 Faver TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-altavalle-m-m-altavalle
- **sito:** http://www.appartamentialtavalle.it/
- **Google Maps:** https://maps.google.com/?cid=10766005527965567836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-altavalle-m-m-altavalle.it.html

### 13. BeB Trattoria Miravalle
- **id:** `9d5a19b7-64c7-4df0-ad1e-cb510f0e4a69`
- **source:** onboarding
- **slug:** `beb-trattoria-miravalle-altavalle`
- **città:** Altavalle
- **indirizzo:** Localita, Zona Artigianale Polina, 6, 38087 Roncone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-trattoria-miravalle-altavalle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7407505968002041284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-trattoria-miravalle-altavalle.it.html

### 14. Bed & Breakfast "Casa delle fate"
- **id:** `cb00f293-9923-4fe6-9410-c154f1662d87`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-delle-fate-altavalle`
- **città:** Altavalle
- **indirizzo:** Via Castel la Santa 04 Termon Termon di, Via Castel la Santa, 4, 38010 Termon TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-delle-fate-altavalle
- **sito:** http://www.casadellefate.it/
- **Google Maps:** https://maps.google.com/?cid=14555878501013144050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-delle-fate-altavalle.it.html

### 15. Locanda Del Passatore - Home Restaurant - B&B
- **id:** `a167e494-bdb9-4e05-96b9-a19e518b5878`
- **source:** onboarding
- **slug:** `locanda-del-passatore-home-restaurant-b-b-altavalle`
- **città:** Altavalle
- **indirizzo:** Via Campagna, 16, 38092 Faver TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-passatore-home-restaurant-b-b-altavalle
- **sito:** http://www.locandadelpassatore.com/
- **Google Maps:** https://maps.google.com/?cid=9917102820004463945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-passatore-home-restaurant-b-b-altavalle.it.html

### 16. B&B - VILLA NOEMI EVENTI
- **id:** `81e7e7a7-2d82-46f0-9ff6-160d3435dcd6`
- **source:** onboarding
- **slug:** `b-b-villa-noemi-eventi-altavilla-irpina`
- **città:** Altavilla Irpina
- **indirizzo:** Contrada Bosco della Corte, 1, 83030 Prata di Principato Ultra AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-noemi-eventi-altavilla-irpina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14576554001630604752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-noemi-eventi-altavilla-irpina.it.html

### 17. Villa Verde Agriturismo
- **id:** `95746983-e55c-471e-b1e5-c4ee5a24033c`
- **source:** onboarding
- **slug:** `villa-verde-agriturismo-altavilla-irpina`
- **città:** Altavilla Irpina
- **indirizzo:** Contrada Agliano, 83030 Prata di Principato Ultra AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-verde-agriturismo-altavilla-irpina
- **sito:** https://villa-verde-agriturismo.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=14194348462947250673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-verde-agriturismo-altavilla-irpina.it.html

### 18. Antico Casale Formica
- **id:** `6dca5c2c-dce7-47c7-a8d3-facc5fed1cbb`
- **source:** onboarding
- **slug:** `antico-casale-formica-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Via Primo Consona, 3, 90011 Consona 1 PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-formica-altavilla-milicia
- **sito:** https://casaleformica.it/
- **Google Maps:** https://maps.google.com/?cid=5803495489599759288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-formica-altavilla-milicia.it.html

### 19. Casa Giardinetto
- **id:** `b8c3d0b2-2a27-456b-b238-e88d06231e72`
- **source:** onboarding
- **slug:** `casa-giardinetto-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Via S. Michele, 34, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giardinetto-altavilla-milicia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17774333811499015151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giardinetto-altavilla-milicia.it.html

### 20. Hotel Sporting Club
- **id:** `8eb938d7-61e9-431d-897f-c80b8585ec3f`
- **source:** onboarding
- **slug:** `hotel-sporting-club-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Via Consolare, 16, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-club-altavilla-milicia
- **sito:** https://hotelsportingclub.it/
- **Google Maps:** https://maps.google.com/?cid=6715961563687288011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-club-altavilla-milicia.it.html

### 21. Hotel Torre Normanna
- **id:** `ef983388-cec9-4766-9c73-edb2334d8a88`
- **source:** onboarding
- **slug:** `hotel-torre-normanna-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Strada Comunale Piano Torre, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-normanna-altavilla-milicia
- **sito:** http://www.torrenormanna.it/
- **Google Maps:** https://maps.google.com/?cid=3977891988964178588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-normanna-altavilla-milicia.it.html

### 22. Hotel Villa Mare
- **id:** `d1d6302d-55bc-4dd6-951c-49143002975f`
- **source:** onboarding
- **slug:** `hotel-villa-mare-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Via Vittorio Veneto, 45, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-mare-altavilla-milicia
- **sito:** http://altavilla-milicia.com.es/
- **Google Maps:** https://maps.google.com/?cid=10427855860414725683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-mare-altavilla-milicia.it.html

### 23. Principe Alogna Hotel & SPA
- **id:** `1d13cfe4-9874-42eb-b3c0-b7b92268224d`
- **source:** onboarding
- **slug:** `principe-alogna-hotel-spa-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Str. Vicinale S. Nicola, 19, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/principe-alogna-hotel-spa-altavilla-milicia
- **sito:** http://www.principealogna.it/
- **Google Maps:** https://maps.google.com/?cid=16316670319393912897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/principe-alogna-hotel-spa-altavilla-milicia.it.html

### 24. Suite le palme
- **id:** `8d3f55e5-78c8-47a3-8325-09253cbd03c5`
- **source:** onboarding
- **slug:** `suite-le-palme-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Corso Italia, 45, 90011 Aspra PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-le-palme-altavilla-milicia
- **sito:** http://suitelepalme.com/
- **Google Maps:** https://maps.google.com/?cid=6097821320447970097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-le-palme-altavilla-milicia.it.html

### 25. Villa Aurora
- **id:** `3117f879-6d13-4749-bfee-6024bbf5a728`
- **source:** onboarding
- **slug:** `villa-aurora-ciminna`
- **città:** Altavilla Milicia
- **indirizzo:** 2H9Q+WF, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aurora-ciminna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6482197094662853529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aurora-ciminna.it.html

### 26. Villa Matilde
- **id:** `b1bbc551-ab3b-49ec-b30f-b93247fee868`
- **source:** onboarding
- **slug:** `villa-matilde-altavilla-milicia`
- **città:** Altavilla Milicia
- **indirizzo:** Via Passi III, 90010 Altavilla Milicia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-matilde-altavilla-milicia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5671517589750545142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-matilde-altavilla-milicia.it.html

### 27. B&B Monferrato Ca' Dei Sogni della Dimora Belloni Pool Relax and Wine Bar
- **id:** `1d9b6bed-36d9-4e63-b7c7-ca452a551518`
- **source:** onboarding
- **slug:** `b-b-monferrato-ca-dei-sogni-della-dimora-belloni-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Via Giuseppe Mazzini, 6, 15041 Altavilla Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monferrato-ca-dei-sogni-della-dimora-belloni-altavilla-monferrato
- **sito:** https://www.cadeisogni.com/
- **Google Maps:** https://maps.google.com/?cid=5311497493433422215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monferrato-ca-dei-sogni-della-dimora-belloni-altavilla-monferrato.it.html

### 28. B&B Monferrato Villa Hortensia
- **id:** `341ebff6-a9eb-46ca-90a4-7ad2305aadfa`
- **source:** onboarding
- **slug:** `b-b-monferrato-villa-hortensia-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Via Felice Bava, 46, 14032 Casorzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monferrato-villa-hortensia-altavilla-monferrato
- **sito:** https://bb-monferrato-villa-hortensia.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=6286754013037695118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monferrato-villa-hortensia-altavilla-monferrato.it.html

### 29. Ca' Frescòt
- **id:** `59d92046-fdaa-4db8-a2a4-1347e20f754a`
- **source:** onboarding
- **slug:** `ca-frescot-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Via Roma, 27, 14032 Casorzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-frescot-altavilla-monferrato
- **sito:** https://www.cafrescot.it/
- **Google Maps:** https://maps.google.com/?cid=5805485616564070891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-frescot-altavilla-monferrato.it.html

### 30. Cascina Trapella
- **id:** `2b053884-3ddf-4bc4-a35f-488f8c4e2be3`
- **source:** onboarding
- **slug:** `cascina-trapella-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Str. S. Martino, 40, 15033 Roncaglia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-trapella-altavilla-monferrato
- **sito:** http://www.cascinatrapella.com/
- **Google Maps:** https://maps.google.com/?cid=5899316203370985844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-trapella-altavilla-monferrato.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
