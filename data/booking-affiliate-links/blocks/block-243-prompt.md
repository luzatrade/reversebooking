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

## Batch 243 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Baia Dello Stretto
- **id:** `d8220c2c-f7b6-4c5c-a7b6-ef093b37e699`
- **source:** onboarding
- **slug:** `baia-dello-stretto-calanna`
- **città:** Calanna
- **indirizzo:** Lungomare Natale de Grazia, 267, 89135 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baia-dello-stretto-calanna
- **sito:** http://www.baiadellostretto.com/
- **Google Maps:** https://maps.google.com/?cid=14232898137750704770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baia-dello-stretto-calanna.it.html

### 2. Sun and Beach
- **id:** `733a5080-ae06-4646-a6c1-837daba4172a`
- **source:** onboarding
- **slug:** `sun-and-beach-calanna`
- **città:** Calanna
- **indirizzo:** Via Nazionale, 144, 89135 Catona RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sun-and-beach-calanna
- **sito:** https://www.hotelitaliaweb.com/sun-and-beach/
- **Google Maps:** https://maps.google.com/?cid=18240342216630514863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sun-and-beach-calanna.it.html

### 3. Agriturismo In Valle Sul Fiume
- **id:** `38ff9e86-5e47-4737-8933-117fe64ff6ec`
- **source:** onboarding
- **slug:** `agriturismo-in-valle-sul-fiume-calasca-castiglione`
- **città:** Calasca-Castiglione
- **indirizzo:** 3, Località Due Ponti, 28873, 28873 Calasca-Castiglione VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-in-valle-sul-fiume-calasca-castiglione
- **sito:** http://www.invallesulfiume.it/
- **Google Maps:** https://maps.google.com/?cid=10244557946298273286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-in-valle-sul-fiume-calasca-castiglione.it.html

### 4. Casa Shanty
- **id:** `471ad3d8-04c9-4bcf-ad10-a146b750a225`
- **source:** onboarding
- **slug:** `casa-shanty-calasca-castiglione`
- **città:** Calasca-Castiglione
- **indirizzo:** Località Duiamen, 28873 Duiamen VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-shanty-calasca-castiglione
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3901465774849765507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-shanty-calasca-castiglione.it.html

### 5. Calascibetta B&B LE DUE PALME
- **id:** `1c13d735-a307-40ef-b2fb-6fcc9e66ee79`
- **source:** onboarding
- **slug:** `calascibetta-b-b-le-due-palme-calascibetta`
- **città:** Calascibetta
- **indirizzo:** Via Roma, 45, 94010 Calascibetta EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calascibetta-b-b-le-due-palme-calascibetta
- **sito:** https://leduepalmecalascibetta.it/
- **Google Maps:** https://maps.google.com/?cid=7557218493264796953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calascibetta-b-b-le-due-palme-calascibetta.it.html

### 6. Sicily Center rooms
- **id:** `6b25143c-b2f2-48e4-a737-5c99ee02ba69`
- **source:** onboarding
- **slug:** `sicily-center-rooms-calascibetta`
- **città:** Calascibetta
- **indirizzo:** Via Annunziata, 53, 94010 Calascibetta EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicily-center-rooms-calascibetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10813836063454263061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicily-center-rooms-calascibetta.it.html

### 7. Angeli in Terrazza
- **id:** `7d3b9902-d089-4860-9b6a-8d9dbc32126d`
- **source:** onboarding
- **slug:** `angeli-in-terrazza-calascio`
- **città:** Calascio
- **indirizzo:** Via di Mezzo la Terra, 23, 67020 Calascio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angeli-in-terrazza-calascio
- **sito:** https://angeli.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=3569387975754799061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angeli-in-terrazza-calascio.it.html

### 8. B&B Acca' Lascio
- **id:** `f70cef49-17f9-40dc-a58c-a4b4438fe36e`
- **source:** onboarding
- **slug:** `b-b-acca-lascio-calascio`
- **città:** Calascio
- **indirizzo:** Via Preta Jerta, 10, 67020 Calascio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acca-lascio-calascio
- **sito:** https://www.calasciocamere.it/
- **Google Maps:** https://maps.google.com/?cid=11487448758943590754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acca-lascio-calascio.it.html

### 9. Palazzo Diamante
- **id:** `e3e9c9b8-eb0b-45e1-9186-f4a654dafa63`
- **source:** onboarding
- **slug:** `palazzo-diamante-calascio`
- **città:** Calascio
- **indirizzo:** Via Diamante Volpe, 67020 Calascio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-diamante-calascio
- **sito:** https://palazzodiamante-roccacalascio.it/
- **Google Maps:** https://maps.google.com/?cid=18391168659874639491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-diamante-calascio.it.html

### 10. Rocca Calascio - Albergo Diffuso
- **id:** `e5ce5ba7-7834-4727-bedb-ad19ef2cd57e`
- **source:** onboarding
- **slug:** `rocca-calascio-albergo-diffuso-calascio`
- **città:** Calascio
- **indirizzo:** Localita' Rocca, 67020 Calascio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rocca-calascio-albergo-diffuso-calascio
- **sito:** http://www.rifugiodellarocca.it/
- **Google Maps:** https://maps.google.com/?cid=1784633211375401315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rocca-calascio-albergo-diffuso-calascio.it.html

### 11. Sextantio Albergo Diffuso, Santo Stefano di Sessanio
- **id:** `f2ead490-3c36-4272-8824-5f7f65055e31`
- **source:** onboarding
- **slug:** `sextantio-albergo-diffuso-santo-stefano-di-sessa-calascio`
- **città:** Calascio
- **indirizzo:** Via Principe Umberto, 67020 Santo Stefano di Sessanio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sextantio-albergo-diffuso-santo-stefano-di-sessa-calascio
- **sito:** https://www.sextantio.it/santostefano/abruzzo/
- **Google Maps:** https://maps.google.com/?cid=3588952247780021292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sextantio-albergo-diffuso-santo-stefano-di-sessa-calascio.it.html

### 12. Affittacamere Calabisso
- **id:** `fb9b9b6c-d89f-4e78-91e6-0b0a541d9f55`
- **source:** onboarding
- **slug:** `affittacamere-calabisso-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Savoia, 19, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-calabisso-calasetta
- **sito:** http://www.calabisso.it/
- **Google Maps:** https://maps.google.com/?cid=314931959443906264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-calabisso-calasetta.it.html

### 13. B&B Bella Calasetta
- **id:** `0998a93a-ce0a-4c5c-90c5-2317e694e9d5`
- **source:** onboarding
- **slug:** `b-b-bella-calasetta-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Giuseppe Mazzini, 67, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bella-calasetta-calasetta
- **sito:** https://bb-bella-calasetta.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=11488227365582169559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bella-calasetta-calasetta.it.html

### 14. B&B Ca' Margò
- **id:** `79dfe774-a009-4cc1-8811-67eddaefa103`
- **source:** onboarding
- **slug:** `b-b-ca-margo-calasetta`
- **città:** Calasetta
- **indirizzo:** Piazza Villanova, 34, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-margo-calasetta
- **sito:** https://ca-margo-bb.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=15093864336113180238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-margo-calasetta.it.html

### 15. B&B Four Seasons
- **id:** `069f923b-6e0e-48ce-a7af-2bfd839f6031`
- **source:** onboarding
- **slug:** `b-b-four-seasons-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Str. Vecchia, 63, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-four-seasons-calasetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15768570682147617456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-four-seasons-calasetta.it.html

### 16. B&B La Vela Latina
- **id:** `d4ccaf0c-f159-4b52-b0e3-434029f532ea`
- **source:** onboarding
- **slug:** `b-b-la-vela-latina-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Solferino, 60, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vela-latina-calasetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1914096669700782457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vela-latina-calasetta.it.html

### 17. B&B Le Tre Spiagge
- **id:** `19372f90-7120-4a79-8186-e3f681a0a728`
- **source:** onboarding
- **slug:** `b-b-le-tre-spiagge-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Dante, 1, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tre-spiagge-calasetta
- **sito:** http://bnb-le-tre-spiagge.com.es/
- **Google Maps:** https://maps.google.com/?cid=17561480747066484572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tre-spiagge-calasetta.it.html

### 18. B&B Margherita
- **id:** `e71a963c-4d06-475b-9030-0cd9a87d6645`
- **source:** onboarding
- **slug:** `b-b-margherita-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Guglielmo Oberdan, 30, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margherita-calasetta
- **sito:** http://bnbmargheritacalasetta.com.es/
- **Google Maps:** https://maps.google.com/?cid=14936739697979372448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margherita-calasetta.it.html

### 19. B&B Villa Acquamarina
- **id:** `150b91e1-5654-4c9b-95cf-9420487db148`
- **source:** onboarding
- **slug:** `b-b-villa-acquamarina-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Bonifacio, 11, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-acquamarina-calasetta
- **sito:** http://www.villacquamarina.it/
- **Google Maps:** https://maps.google.com/?cid=5097342379276210189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-acquamarina-calasetta.it.html

### 20. Bobo House Calasetta
- **id:** `857e1bf9-4f79-4c50-abe7-522a042012f0`
- **source:** onboarding
- **slug:** `bobo-house-calasetta-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Savoia, 42, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bobo-house-calasetta-calasetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4921828926935918147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bobo-house-calasetta-calasetta.it.html

### 21. Calasetta Residence
- **id:** `ced736ed-d7d9-4a9d-bb4b-c0e0d854e517`
- **source:** onboarding
- **slug:** `calasetta-residence-calasetta`
- **città:** Calasetta
- **indirizzo:** Via delle Rondini, 10, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calasetta-residence-calasetta
- **sito:** https://www.calasettaresidence.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=13899219446649044467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calasetta-residence-calasetta.it.html

### 22. Casa Giulia
- **id:** `057717a5-5f17-4f2d-add8-c32fb30d0464`
- **source:** onboarding
- **slug:** `casa-giulia-calasetta`
- **città:** Calasetta
- **indirizzo:** Via Guglielmo Oberdan, 1, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giulia-calasetta
- **sito:** https://casagiulia-calasetta.vediitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15353620297316260824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giulia-calasetta.it.html

### 23. Casa vacanza Asfodelo
- **id:** `962db44a-344d-40b1-bb12-055779b88c24`
- **source:** onboarding
- **slug:** `casa-vacanza-asfodelo-calasetta`
- **città:** Calasetta
- **indirizzo:** Via N. Sauro, 74, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-asfodelo-calasetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15534022775270130062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-asfodelo-calasetta.it.html

### 24. Hotel Cala di Seta Calasetta
- **id:** `561457f4-3733-4d1e-99bf-46f0cae92d56`
- **source:** onboarding
- **slug:** `hotel-cala-di-seta-calasetta-calasetta`
- **città:** Calasetta
- **indirizzo:** Viale R. Margherita, 61, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-di-seta-calasetta-calasetta
- **sito:** http://www.hotelcaladiseta.it/
- **Google Maps:** https://maps.google.com/?cid=5014228414107571280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-di-seta-calasetta-calasetta.it.html

### 25. Hotel Le Sabbie Calasetta
- **id:** `63ba3a1b-5c4e-41d0-893e-4844f4938181`
- **source:** onboarding
- **slug:** `hotel-le-sabbie-calasetta-calasetta`
- **città:** Calasetta
- **indirizzo:** Vico Secondo delle Sabbie, 4, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-sabbie-calasetta-calasetta
- **sito:** http://www.lesabbie.com/
- **Google Maps:** https://maps.google.com/?cid=6772551180016163249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-sabbie-calasetta-calasetta.it.html

### 26. Hotel Luci del Faro
- **id:** `c2fbb356-5303-4c64-9d6c-46aaad1d4d10`
- **source:** onboarding
- **slug:** `hotel-luci-del-faro-calasetta`
- **città:** Calasetta
- **indirizzo:** Località Spiaggia Grande, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luci-del-faro-calasetta
- **sito:** https://www.hotelucidelfaro.com/
- **Google Maps:** https://maps.google.com/?cid=9818865581880276867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luci-del-faro-calasetta.it.html

### 27. Hotel Stella del sud
- **id:** `c75e2355-a00b-445a-8e87-cbef81c02a2f`
- **source:** onboarding
- **slug:** `hotel-stella-del-sud-calasetta`
- **città:** Calasetta
- **indirizzo:** Loc. Spiaggia grande, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-del-sud-calasetta
- **sito:** http://www.hotelstelladelsud.com/
- **Google Maps:** https://maps.google.com/?cid=16536768216717686839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-del-sud-calasetta.it.html

### 28. I Tre Schen - Albergo Rurale
- **id:** `1c227f02-71f6-4766-93d4-932da955b070`
- **source:** onboarding
- **slug:** `i-tre-schen-albergo-rurale-calasetta`
- **città:** Calasetta
- **indirizzo:** Strada Sisineddu, 14, 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-schen-albergo-rurale-calasetta
- **sito:** https://www.itreschen.com/
- **Google Maps:** https://maps.google.com/?cid=14194106192416192848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-schen-albergo-rurale-calasetta.it.html

### 29. Oasi Blu
- **id:** `5ed3302d-8a05-4334-bd7c-58014dde7183`
- **source:** onboarding
- **slug:** `oasi-blu-calasetta`
- **città:** Calasetta
- **indirizzo:** 09011 Calasetta CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-blu-calasetta
- **sito:** http://www.oasiblucalasetta.it/
- **Google Maps:** https://maps.google.com/?cid=11390808190743384122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-blu-calasetta.it.html

### 30. Ristorante 1° Maggio hotel paola
- **id:** `afa79dda-2a5a-46ce-8ec9-1a401c67bcbb`
- **source:** onboarding
- **slug:** `ristorante-1-maggio-hotel-paola-calasetta`
- **città:** Calasetta
- **indirizzo:** strada Punta, km 2, 09014 Tonnare CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-1-maggio-hotel-paola-calasetta
- **sito:** https://www.hotelpaolacarloforte.it/ristorante-1-maggio/
- **Google Maps:** https://maps.google.com/?cid=5268368505809367351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-1-maggio-hotel-paola-calasetta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
