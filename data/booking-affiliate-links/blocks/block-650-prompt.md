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

## Batch 650 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Santamaria
- **id:** `a09b24f1-39a4-4e75-a76e-24974ef30be0`
- **source:** onboarding
- **slug:** `hotel-santamaria-villa-santa-maria`
- **città:** Villa Santa Maria
- **indirizzo:** Piazza Guglielmo Marconi, 19, 66047 Villa Santa Maria CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santamaria-villa-santa-maria
- **sito:** https://www.facebook.com/HOTEL-Ristorante-Santamaria-733353960104865/
- **Google Maps:** https://maps.google.com/?cid=6696071789544544268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santamaria-villa-santa-maria.it.html

### 2. b&b antoclo
- **id:** `ce955b24-3072-40bc-8950-0326f628c20f`
- **source:** onboarding
- **slug:** `b-b-antoclo-villacidro`
- **città:** Villacidro
- **indirizzo:** Via Sassari, 103, 09039 Villacidro VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antoclo-villacidro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8093413984865752877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antoclo-villacidro.it.html

### 3. B&B Monferrato La Casa sui Tetti
- **id:** `db600f67-55a1-4046-bce6-5fd94fa163c4`
- **source:** onboarding
- **slug:** `b-b-monferrato-la-casa-sui-tetti-villadeati`
- **città:** Villadeati
- **indirizzo:** Via Vittorio Veneto, 4, 15020 Villadeati AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monferrato-la-casa-sui-tetti-villadeati
- **sito:** https://www.monferratolacasasuitetti.it/%20www.lacasasuitetti.com
- **Google Maps:** https://maps.google.com/?cid=13237981820084194083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monferrato-la-casa-sui-tetti-villadeati.it.html

### 4. La Villa di Pà
- **id:** `d7387f31-93ec-4c89-b7be-fbf179fdb6b3`
- **source:** onboarding
- **slug:** `la-villa-di-pa-villadeati`
- **città:** Villadeati
- **indirizzo:** Via Vittorio Veneto, 2, 15020 Villadeati AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-di-pa-villadeati
- **sito:** http://www.ilmondodipa.it/lavilladipa
- **Google Maps:** https://maps.google.com/?cid=18129785532578737253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-di-pa-villadeati.it.html

### 5. Albergo Emiliana
- **id:** `f254b366-eb2d-403f-951e-e794b91d9168`
- **source:** onboarding
- **slug:** `albergo-emiliana-villadossola`
- **città:** Villadossola
- **indirizzo:** Via Sempione, 11, 28844 Villadossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-emiliana-villadossola
- **sito:** http://www.hotelemiliana.com/
- **Google Maps:** https://maps.google.com/?cid=2607453791777332650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-emiliana-villadossola.it.html

### 6. Agli Alteni
- **id:** `c41128ae-3869-48dc-a3b1-b0a75638dddb`
- **source:** onboarding
- **slug:** `agli-alteni-villafalletto`
- **città:** Villafalletto
- **indirizzo:** Via Circonvallazione Est, 18/b, 12020 Villafalletto CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agli-alteni-villafalletto
- **sito:** https://aglialteni.inn.fan/
- **Google Maps:** https://maps.google.com/?cid=4814125952212557148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agli-alteni-villafalletto.it.html

### 7. Agriturismo Villa Bordone
- **id:** `5b5dc102-4cd2-4eea-a85d-e899969bda4c`
- **source:** onboarding
- **slug:** `agriturismo-villa-bordone-villafranca-d-asti`
- **città:** Villafranca d'Asti
- **indirizzo:** Regione San Grato, 37, 14018 Villafranca d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-bordone-villafranca-d-asti
- **sito:** https://villabordone.it/
- **Google Maps:** https://maps.google.com/?cid=9470882460825425805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-bordone-villafranca-d-asti.it.html

### 8. cascinaborio
- **id:** `94fd1630-14b4-4e52-8b19-69e8c9921717`
- **source:** onboarding
- **slug:** `cascinaborio-villafranca-d-asti`
- **città:** Villafranca d'Asti
- **indirizzo:** Regione San Grato, 28, 14018 Villafranca d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascinaborio-villafranca-d-asti
- **sito:** http://www.cascinaborio.it/
- **Google Maps:** https://maps.google.com/?cid=3893834794342745306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascinaborio-villafranca-d-asti.it.html

### 9. La Rondinella da Zulmira
- **id:** `dd0b1cb2-cf2d-4363-9af6-bf4213861b2c`
- **source:** onboarding
- **slug:** `la-rondinella-da-zulmira-villafranca-d-asti`
- **città:** Villafranca d'Asti
- **indirizzo:** Regione San Grato, 82, 14018 Villafranca d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rondinella-da-zulmira-villafranca-d-asti
- **sito:** http://la-rondinella-da-zulmira.org.es/
- **Google Maps:** https://maps.google.com/?cid=587323035515343678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rondinella-da-zulmira-villafranca-d-asti.it.html

### 10. Villa San Giovanni
- **id:** `fadaeb45-e341-4c8f-820a-626943f7ed09`
- **source:** onboarding
- **slug:** `villa-san-giovanni-villafranca-d-asti`
- **città:** Villafranca d'Asti
- **indirizzo:** Via Roma, 2, 14018 Villafranca d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-giovanni-villafranca-d-asti
- **sito:** https://maisoncavanna.com/
- **Google Maps:** https://maps.google.com/?cid=2112962419159452604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-giovanni-villafranca-d-asti.it.html

### 11. Sicilian Manor
- **id:** `82f087a1-74bb-46f9-8773-38e6b9bb211a`
- **source:** onboarding
- **slug:** `sicilian-manor-villafranca-sicula`
- **città:** Villafranca Sicula
- **indirizzo:** Via Favorita, 92020 Villafranca Sicula AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicilian-manor-villafranca-sicula
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5892056214845801652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicilian-manor-villafranca-sicula.it.html

### 12. Agriturismo "Le Mandolare"
- **id:** `cf9274c3-b14c-4337-8f2c-de208d59382a`
- **source:** onboarding
- **slug:** `agriturismo-le-mandolare-albettone`
- **città:** Villaga
- **indirizzo:** Via Mandolare, 6, 36021 Villaga VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-mandolare-albettone
- **sito:** http://www.lemandolare.it/
- **Google Maps:** https://maps.google.com/?cid=17453734681527770340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-mandolare-albettone.it.html

### 13. Agriturismo Belvedere
- **id:** `62c1dae6-df3d-4bac-8dc5-aa96cb5632b0`
- **source:** onboarding
- **slug:** `agriturismo-belvedere-villaga`
- **città:** Villaga
- **indirizzo:** Via Croce Nera, 15, 36021 Villaga VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-belvedere-villaga
- **sito:** https://www.facebook.com/agriturismo.belvedere.4
- **Google Maps:** https://maps.google.com/?cid=11608817673653293495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-belvedere-villaga.it.html

### 14. Casa Costabella
- **id:** `43357571-5e6e-4d28-9bbe-b55cff716a1c`
- **source:** onboarding
- **slug:** `casa-costabella-villaga`
- **città:** Villaga
- **indirizzo:** Via Costabella, 39, 36021 Villaga VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-costabella-villaga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4631576429750378560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-costabella-villaga.it.html

### 15. Monte degli Aromi
- **id:** `78f9b795-57bb-4ef6-a471-ed69ab9ff557`
- **source:** onboarding
- **slug:** `monte-degli-aromi-padova`
- **città:** Villaga
- **indirizzo:** Via S. Donato, 5, 36021 Villaga VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-degli-aromi-padova
- **sito:** http://www.montedegliaromi.com/
- **Google Maps:** https://maps.google.com/?cid=11207368598164218158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-degli-aromi-padova.it.html

### 16. Affittacamere il Vicoletto Aria Ona
- **id:** `bc979922-c205-4aac-a079-4ab0c38138e8`
- **source:** onboarding
- **slug:** `affittacamere-il-vicoletto-aria-ona-villagrande-strisaili`
- **città:** Villagrande Strisaili
- **indirizzo:** Via Vittorio Emanuele, 25, 08049 Villagrande Strisaili OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-vicoletto-aria-ona-villagrande-strisaili
- **sito:** https://checkstay.eu/affittacamere-il-vicolett-aria-ona-villagrande-strisaili
- **Google Maps:** https://maps.google.com/?cid=10115023396123918854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-vicoletto-aria-ona-villagrande-strisaili.it.html

### 17. Agriturismo Nuraghe Murtarba
- **id:** `a1b95afb-ec81-4371-89b6-f883c8f211ca`
- **source:** onboarding
- **slug:** `agriturismo-nuraghe-murtarba-villagrande-strisaili`
- **città:** Villagrande Strisaili
- **indirizzo:** Lago Santa Lucia, 08049 Villagrande Strisaili OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nuraghe-murtarba-villagrande-strisaili
- **sito:** https://agriturismonuraghemurtarba.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=16850218456275769604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nuraghe-murtarba-villagrande-strisaili.it.html

### 18. Hotel Orlando Experience
- **id:** `c36d794b-4457-4b03-ab08-a68253115a27`
- **source:** onboarding
- **slug:** `hotel-orlando-experience-villagrande-strisaili`
- **città:** Villagrande Strisaili
- **indirizzo:** Localita Santa Barbara, 08049 Villagrande Strisaili OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orlando-experience-villagrande-strisaili
- **sito:** http://www.hotelorlandosardegna.com/
- **Google Maps:** https://maps.google.com/?cid=17853094801510144050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orlando-experience-villagrande-strisaili.it.html

### 19. B&B CASA ANACETA
- **id:** `f04ab342-fc72-4708-9cad-29c23ddeaae9`
- **source:** onboarding
- **slug:** `b-b-casa-anaceta-villalago`
- **città:** Villalago
- **indirizzo:** Via Roma, 48, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-anaceta-villalago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5288610717172352569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-anaceta-villalago.it.html

### 20. Hotel Stella Alpina
- **id:** `82aa926c-bfa1-411e-94f5-f76705d4899e`
- **source:** onboarding
- **slug:** `hotel-stella-alpina-villalago`
- **città:** Villalago
- **indirizzo:** Via Roma, 8/10, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-alpina-villalago
- **sito:** http://www.albergostellaalpina.icalu.com/
- **Google Maps:** https://maps.google.com/?cid=15428910069861735938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-alpina-villalago.it.html

### 21. I Laghetti
- **id:** `02c6748e-0cf0-497a-b012-cb56f0ea3d91`
- **source:** onboarding
- **slug:** `i-laghetti-villalago`
- **città:** Villalago
- **indirizzo:** Piazza Celestino Lupi, 10, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-laghetti-villalago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5866972721976792124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-laghetti-villalago.it.html

### 22. L'Antico Borgo B&B
- **id:** `5a1affd8-549f-42c8-b95d-b9b67cb54748`
- **source:** onboarding
- **slug:** `l-antico-borgo-b-b-villalago`
- **città:** Villalago
- **indirizzo:** Via Risorgimento, 78/A, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-borgo-b-b-villalago
- **sito:** https://lanticoborgo.it/
- **Google Maps:** https://maps.google.com/?cid=17139996212540350355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-borgo-b-b-villalago.it.html

### 23. L'Orsa
- **id:** `a7eadcb5-9488-4cee-ab8c-b0b56a5be2f1`
- **source:** onboarding
- **slug:** `l-orsa-villalago`
- **città:** Villalago
- **indirizzo:** Strada Provinciale 82, Riviera, 20, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-orsa-villalago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10418951481940345793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-orsa-villalago.it.html

### 24. La Locanda Del Lago Lucciola
- **id:** `8d9f36c5-b72b-4a13-91c9-6637d62f6917`
- **source:** onboarding
- **slug:** `la-locanda-del-lago-lucciola-villalago`
- **città:** Villalago
- **indirizzo:** LOCALITA, VIGNARONICA ZONA ARTIGIANALE, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-lago-lucciola-villalago
- **sito:** http://locandalagolucciola-villalago.com/
- **Google Maps:** https://maps.google.com/?cid=661770089798841625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-lago-lucciola-villalago.it.html

### 25. Park Hotel
- **id:** `c4025848-53f8-4ced-875a-2a7ac303813d`
- **source:** onboarding
- **slug:** `park-hotel-villalago`
- **città:** Villalago
- **indirizzo:** Viale della Riviera, 6, 67030 Villalago AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villalago
- **sito:** http://www.parkhotelscanno.it/
- **Google Maps:** https://maps.google.com/?cid=4349846730913172654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villalago.it.html

### 26. Amber Hotel Italy
- **id:** `a8f1176c-a433-4a56-a413-f86eb5f59b96`
- **source:** onboarding
- **slug:** `amber-hotel-italy-villalfonsina`
- **città:** Villalfonsina
- **indirizzo:** Corso del Popolo, 17, 66020 Villalfonsina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amber-hotel-italy-villalfonsina
- **sito:** http://www.amberhotel.it/
- **Google Maps:** https://maps.google.com/?cid=12699133706406085645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amber-hotel-italy-villalfonsina.it.html

### 27. B&B Rosa Dalfonsina
- **id:** `7fea4d0a-cec1-4198-810e-2deadc914aad`
- **source:** onboarding
- **slug:** `b-b-rosa-dalfonsina-villalfonsina`
- **città:** Villalfonsina
- **indirizzo:** Contrada Pallano, 10, 66020 Villalfonsina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosa-dalfonsina-villalfonsina
- **sito:** https://www.rosadalfonsinabb.com/
- **Google Maps:** https://maps.google.com/?cid=1805644225947618935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosa-dalfonsina-villalfonsina.it.html

### 28. La Locanda Del Re
- **id:** `7b832876-f500-45c4-aba6-d2623edb619d`
- **source:** onboarding
- **slug:** `la-locanda-del-re-villalfonsina`
- **città:** Villalfonsina
- **indirizzo:** cda Pallano, 23 cda, Contrada Pallano, 23, 66020 Villalfonsina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-re-villalfonsina
- **sito:** https://la-locanda-del-re.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=10326034341975383870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-re-villalfonsina.it.html

### 29. Domus Ansantica
- **id:** `f53319a9-5cad-455b-8088-846c0584c33a`
- **source:** onboarding
- **slug:** `domus-ansantica-accadia`
- **città:** Villamaina
- **indirizzo:** Contrada Toppoli, 83050, 83050 Villamaina AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-ansantica-accadia
- **sito:** https://www.domusansantica.it/
- **Google Maps:** https://maps.google.com/?cid=11126082110085659082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-ansantica-accadia.it.html

### 30. B&B La Pavoncella
- **id:** `f2b83954-83ff-4210-b2bd-dc049c82cb9f`
- **source:** onboarding
- **slug:** `b-b-la-pavoncella-assolo`
- **città:** Villamar
- **indirizzo:** Vico I Roma, 73, 09020 Villamar VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pavoncella-assolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7525378169058234925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pavoncella-assolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
