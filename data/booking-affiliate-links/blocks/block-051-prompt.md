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

## Batch 051 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. I Castagnoni - Country Resort & Wellness
- **id:** `ceaa9157-ccf5-400e-84ac-d386f14baa08`
- **source:** onboarding
- **slug:** `i-castagnoni-country-resort-wellness-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Varenghino e Buscarolo, 67, 15030 Castagnoni AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-castagnoni-country-resort-wellness-altavilla-monferrato
- **sito:** http://www.icastagnoni.it/
- **Google Maps:** https://maps.google.com/?cid=4922082870009359731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-castagnoni-country-resort-wellness-altavilla-monferrato.it.html

### 2. Relais dal Cavaliere
- **id:** `f2d0ccf3-dee2-41f2-9e83-813088e3165c`
- **source:** onboarding
- **slug:** `relais-dal-cavaliere-altavilla-monferrato`
- **città:** Altavilla Monferrato
- **indirizzo:** Str. Bricco, 11, 14036 Castellino AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-dal-cavaliere-altavilla-monferrato
- **sito:** https://www.relaisdalcavaliere.com/
- **Google Maps:** https://maps.google.com/?cid=7337357443273773984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-dal-cavaliere-altavilla-monferrato.it.html

### 3. Agriturismo Mammarella
- **id:** `0e0263fe-cadc-433f-9bc0-695fee20e67e`
- **source:** onboarding
- **slug:** `agriturismo-mammarella-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** C.da Scalareta, 77, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mammarella-altavilla-silentina
- **sito:** http://www.damammarella.it/
- **Google Maps:** https://maps.google.com/?cid=3575159280940021971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mammarella-altavilla-silentina.it.html

### 4. Astrea Wellness & Spa
- **id:** `e9731c53-fee4-4c8a-bd97-bb344f4d9739`
- **source:** onboarding
- **slug:** `astrea-wellness-spa-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Via Falagato, 39, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astrea-wellness-spa-altavilla-silentina
- **sito:** https://www.astreaspa.com/
- **Google Maps:** https://maps.google.com/?cid=8551681956862521807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astrea-wellness-spa-altavilla-silentina.it.html

### 5. Biancolivo Country House
- **id:** `fb081adb-c6c5-4330-b33d-147a5b596b07`
- **source:** onboarding
- **slug:** `biancolivo-country-house-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Contrada Scalareta, 74, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/biancolivo-country-house-altavilla-silentina
- **sito:** https://www.biancolivocountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=8701928994167936793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/biancolivo-country-house-altavilla-silentina.it.html

### 6. Casale Degli Ulivi Prestige
- **id:** `e406caae-ead8-4207-82a7-d0f02cb6140b`
- **source:** onboarding
- **slug:** `casale-degli-ulivi-prestige-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Via Frolla, 1, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-degli-ulivi-prestige-altavilla-silentina
- **sito:** https://surilovestotravel.com/casale-degli-ulivi-prestige-italy
- **Google Maps:** https://maps.google.com/?cid=11318369196230888001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-degli-ulivi-prestige-altavilla-silentina.it.html

### 7. Country House L'ippocastano
- **id:** `4ea7f07c-ebf7-4402-b69f-af7378630966`
- **source:** onboarding
- **slug:** `country-house-l-ippocastano-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Località Campoluongo, 9, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-l-ippocastano-altavilla-silentina
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?ID=7712&IDregione=4
- **Google Maps:** https://maps.google.com/?cid=11808114442728449588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-l-ippocastano-altavilla-silentina.it.html

### 8. L'Araba Fenice Hotel & Resort
- **id:** `2083b3c4-cbc6-4aa7-a3c0-b0e0f5d811bd`
- **source:** onboarding
- **slug:** `l-araba-fenice-hotel-resort-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Contrada Falagato, 39, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-araba-fenice-hotel-resort-altavilla-silentina
- **sito:** http://www.arabafenicespa.com/
- **Google Maps:** https://maps.google.com/?cid=14939883453372254974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-araba-fenice-hotel-resort-altavilla-silentina.it.html

### 9. Pietra del Colle Agriturismo
- **id:** `c42af4b3-f7a8-495d-8a8a-5848c6b8675a`
- **source:** onboarding
- **slug:** `pietra-del-colle-agriturismo-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** via cassile, 24, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietra-del-colle-agriturismo-altavilla-silentina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16930951421262817974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietra-del-colle-agriturismo-altavilla-silentina.it.html

### 10. Quota 424
- **id:** `597af259-0f9f-41cc-9257-d03e338e1ab1`
- **source:** onboarding
- **slug:** `quota-424-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Contrada Piano delle Rose, 9, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quota-424-altavilla-silentina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3509771196422410596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quota-424-altavilla-silentina.it.html

### 11. Tenuta Ferrara Hauteville
- **id:** `5c60942d-c17a-44c7-9c9b-df8e7db566f9`
- **source:** onboarding
- **slug:** `tenuta-ferrara-hauteville-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** Via Vigna delle Canne, 42, 84045 Cerrelli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-ferrara-hauteville-altavilla-silentina
- **sito:** http://tenuta-ferrara.sud-italia.it/
- **Google Maps:** https://maps.google.com/?cid=6748938927576228846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-ferrara-hauteville-altavilla-silentina.it.html

### 12. Villa Lucilla
- **id:** `65a7fa18-4b82-4766-8b7d-4e5a882a302b`
- **source:** onboarding
- **slug:** `villa-lucilla-altavilla-silentina`
- **città:** Altavilla Silentina
- **indirizzo:** via molino vecchio, 15, 84045 Altavilla Silentina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lucilla-altavilla-silentina
- **sito:** https://surilovestotravel.com/villa-lucilla-altavilla-silentina-italy
- **Google Maps:** https://maps.google.com/?cid=10427590271633554811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lucilla-altavilla-silentina.it.html

### 13. Albergo Ristorante Tavernelle
- **id:** `ebb018f6-39e6-4f56-add9-ba87565788bf`
- **source:** onboarding
- **slug:** `albergo-ristorante-tavernelle-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Viale Verona, 6, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-tavernelle-altavilla-vicentina
- **sito:** https://albergoristorantetavernelle.com/
- **Google Maps:** https://maps.google.com/?cid=13147528540088368059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-tavernelle-altavilla-vicentina.it.html

### 14. Best Western Hotel Tre Torri
- **id:** `9c9aaa73-a422-4ab4-8632-81799dcb5b43`
- **source:** onboarding
- **slug:** `best-western-hotel-tre-torri-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Via Tavernelle, 71, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-tre-torri-altavilla-vicentina
- **sito:** http://www.hoteltretorri.it/
- **Google Maps:** https://maps.google.com/?cid=7710301678901545649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-tre-torri-altavilla-vicentina.it.html

### 15. Casa Clara
- **id:** `4c2c31a9-a9d6-4c8d-ae80-f16dfcd9ea8a`
- **source:** onboarding
- **slug:** `casa-clara-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Via Alessandro Manzoni, 6, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-clara-altavilla-vicentina
- **sito:** https://casa-clara.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=8008199518903487591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-clara-altavilla-vicentina.it.html

### 16. HOTEL CORONA
- **id:** `33ed4e0b-26ae-4d92-b43e-81b26f1a3406`
- **source:** onboarding
- **slug:** `hotel-corona-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** 36077 Altavilla Vicentina VI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-altavilla-vicentina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14173196069636681976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-altavilla-vicentina.it.html

### 17. Hotel New Genziana
- **id:** `224e5e03-3d00-45a9-97d0-004a2c861670`
- **source:** onboarding
- **slug:** `hotel-new-genziana-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Via G. Mazzini, 75, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-new-genziana-altavilla-vicentina
- **sito:** http://hotelnewgenziana.com/
- **Google Maps:** https://maps.google.com/?cid=13254088996847962326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-new-genziana-altavilla-vicentina.it.html

### 18. Ristorante Crichelon
- **id:** `6f560b43-de4b-490d-8efd-c21ed1f3265e`
- **source:** onboarding
- **slug:** `ristorante-crichelon-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Via Napoleone Bonaparte, 4, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-crichelon-altavilla-vicentina
- **sito:** http://www.crichelon.com/
- **Google Maps:** https://maps.google.com/?cid=7201083277310956573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-crichelon-altavilla-vicentina.it.html

### 19. Valmarana Morosini Hotel
- **id:** `6201939a-02cd-4737-aef5-b0d6c381d609`
- **source:** onboarding
- **slug:** `valmarana-morosini-hotel-altavilla-vicentina`
- **città:** Altavilla Vicentina
- **indirizzo:** Via G. Marconi, 97, 36077 Altavilla Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valmarana-morosini-hotel-altavilla-vicentina
- **sito:** http://www.valmaranamorosinihotel.it/
- **Google Maps:** https://maps.google.com/?cid=4421779904519211054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valmarana-morosini-hotel-altavilla-vicentina.it.html

### 20. Agriturismo La Pieve
- **id:** `738b2953-b3d6-4415-bec5-490edbfd434c`
- **source:** onboarding
- **slug:** `agriturismo-la-pieve-altidona`
- **città:** Altidona
- **indirizzo:** Contrada latrocella, 11, 63873 Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-pieve-altidona
- **sito:** https://www.agriturismolapieve.net/
- **Google Maps:** https://maps.google.com/?cid=9007218769610619779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-pieve-altidona.it.html

### 21. B&B Vicolo Fiorito
- **id:** `bea4cd0d-879b-4706-961a-1c969fcbbd31`
- **source:** onboarding
- **slug:** `b-b-vicolo-fiorito-altidona`
- **città:** Altidona
- **indirizzo:** Vicolo Matteo Barabucci, 1, 63873 Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vicolo-fiorito-altidona
- **sito:** https://www.facebook.com/BB-Vicolo-Fiorito-224121358183447/?modal=admin_todo_tour
- **Google Maps:** https://maps.google.com/?cid=2368125824814398928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vicolo-fiorito-altidona.it.html

### 22. Bar Hotel Caprice
- **id:** `7a8c63fc-517a-4932-a990-d357122e62f9`
- **source:** onboarding
- **slug:** `bar-hotel-caprice-altidona`
- **città:** Altidona
- **indirizzo:** Via Aprutina, 43/47, 63873 Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-hotel-caprice-altidona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18000301443834255285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-hotel-caprice-altidona.it.html

### 23. Camping Garden River
- **id:** `010b4801-337d-415c-891d-ba1e40bcad85`
- **source:** onboarding
- **slug:** `camping-garden-river-altidona`
- **città:** Altidona
- **indirizzo:** Via Ottorino Respighi, 63873 Marina di Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-garden-river-altidona
- **sito:** https://www.gardenriver.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=Google+MyBusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=14680677319317192036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-garden-river-altidona.it.html

### 24. Hotel Ristorante Rivamare
- **id:** `414b45d2-69a1-4769-ba74-f7af89256afb`
- **source:** onboarding
- **slug:** `hotel-ristorante-rivamare-altidona`
- **città:** Altidona
- **indirizzo:** Via Montecantino, 59, 63061 Marina di Massignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-rivamare-altidona
- **sito:** http://www.rivamare.it/
- **Google Maps:** https://maps.google.com/?cid=15117987093869787008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-rivamare-altidona.it.html

### 25. Monna Terra B&B
- **id:** `42159642-c7e7-47ab-945c-95b3b7730f55`
- **source:** onboarding
- **slug:** `monna-terra-b-b-altidona`
- **città:** Altidona
- **indirizzo:** Via Costa di Chiara 13/14, 63900 Torre di Palme FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monna-terra-b-b-altidona
- **sito:** http://www.monnaterra.com/
- **Google Maps:** https://maps.google.com/?cid=6772303368330938996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monna-terra-b-b-altidona.it.html

### 26. Riva Verde Camping Village Residence Acquapark
- **id:** `6ab225f2-1c06-47d5-92b6-ff1f99258f0b`
- **source:** onboarding
- **slug:** `riva-verde-camping-village-residence-acquapark-altidona`
- **città:** Altidona
- **indirizzo:** SS16, 63873 Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riva-verde-camping-village-residence-acquapark-altidona
- **sito:** https://www.rivaverde.it/
- **Google Maps:** https://maps.google.com/?cid=13282060675613117951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riva-verde-camping-village-residence-acquapark-altidona.it.html

### 27. Vicolo Malavolta 7 - Rooms and Suites
- **id:** `323cd991-3e32-49fe-9ec4-8adfcad73cd7`
- **source:** onboarding
- **slug:** `vicolo-malavolta-7-rooms-and-suites-altidona`
- **città:** Altidona
- **indirizzo:** Largo Adriatico, 63873 Marina di Altidona FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicolo-malavolta-7-rooms-and-suites-altidona
- **sito:** https://www.vicolomalavolta.it/
- **Google Maps:** https://maps.google.com/?cid=8164834657248617883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicolo-malavolta-7-rooms-and-suites-altidona.it.html

### 28. Albergo Carpino
- **id:** `0192925b-015a-4f45-881c-e04490ef3c57`
- **source:** onboarding
- **slug:** `albergo-carpino-altilia`
- **città:** Altilia
- **indirizzo:** Via Parisi, 34, 87050 Pian del Lago CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-carpino-altilia
- **sito:** http://www.albergocarpino.it/
- **Google Maps:** https://maps.google.com/?cid=8970547140662365217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-carpino-altilia.it.html

### 29. Azienda Agrituristica Montebeltrano
- **id:** `a6cbb3d4-f0ff-4920-ab54-3c6ea059a227`
- **source:** onboarding
- **slug:** `azienda-agrituristica-montebeltrano-altilia`
- **città:** Altilia
- **indirizzo:** 87040 Montebeltrano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-montebeltrano-altilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10160152315554154155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-montebeltrano-altilia.it.html

### 30. GH Baia di Tempsa Resort
- **id:** `cf162607-0aa6-4122-a5c3-acb6d5c187e8`
- **source:** onboarding
- **slug:** `gh-baia-di-tempsa-resort-altilia`
- **città:** Altilia
- **indirizzo:** SS 18 Tirrena Inferiore, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-baia-di-tempsa-resort-altilia
- **sito:** http://www.baiaditempsa.it/
- **Google Maps:** https://maps.google.com/?cid=10803528897719597499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-baia-di-tempsa-resort-altilia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
