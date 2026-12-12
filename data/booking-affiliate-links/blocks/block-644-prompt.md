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

## Batch 644 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Suite di Giulietta
- **id:** `58cf4257-9e8b-4e70-9464-0537f6eef548`
- **source:** onboarding
- **slug:** `suite-di-giulietta-verona`
- **città:** Verona
- **indirizzo:** Vicolo Crocioni, 8, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-di-giulietta-verona
- **sito:** http://www.suitedigiulietta.it/
- **Google Maps:** https://maps.google.com/?cid=14128690585673173565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-di-giulietta-verona.it.html

### 2. Truly Verona Delle Erbe Suites
- **id:** `4cdac2d9-fa42-42ae-b746-59b72f3adc49`
- **source:** onboarding
- **slug:** `truly-verona-delle-erbe-suites-verona`
- **città:** Verona
- **indirizzo:** Vicoletto Cieco Pozzo S. Marco, 11/A, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/truly-verona-delle-erbe-suites-verona
- **sito:** https://erbesuites.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=13271106440023070051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/truly-verona-delle-erbe-suites-verona.it.html

### 3. Verona Enjoy Locazione Turistica
- **id:** `dc212f80-78d6-4806-9765-7713f18acd26`
- **source:** onboarding
- **slug:** `verona-enjoy-locazione-turistica-verona`
- **città:** Verona
- **indirizzo:** Via Giovanni della Casa, 12, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verona-enjoy-locazione-turistica-verona
- **sito:** http://www.veronaenjoy.it/
- **Google Maps:** https://maps.google.com/?cid=10133777569793416594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verona-enjoy-locazione-turistica-verona.it.html

### 4. Verona Rooms
- **id:** `b595067f-fc17-46d1-93a3-eff81bfb17d3`
- **source:** onboarding
- **slug:** `verona-rooms-verona`
- **città:** Verona
- **indirizzo:** Interrato dell'Acqua Morta, 42, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verona-rooms-verona
- **sito:** http://www.veronarooms.com/
- **Google Maps:** https://maps.google.com/?cid=3942624154262453483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verona-rooms-verona.it.html

### 5. Verona Rooms 109
- **id:** `fe0bfe22-5367-43e8-ae59-48ebf77928c6`
- **source:** onboarding
- **slug:** `verona-rooms-109-verona`
- **città:** Verona
- **indirizzo:** Stradone Santa Lucia, 109, 37136 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verona-rooms-109-verona
- **sito:** https://www.veronarooms109.com/
- **Google Maps:** https://maps.google.com/?cid=15960931561897173139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verona-rooms-109-verona.it.html

### 6. VERONETTA 52
- **id:** `9dcb5c5b-d621-4a1d-9ffa-e3bb16773b71`
- **source:** onboarding
- **slug:** `veronetta-52-verona`
- **città:** Verona
- **indirizzo:** Via Venti Settembre, 52, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veronetta-52-verona
- **sito:** http://www.veronajourneys.com/
- **Google Maps:** https://maps.google.com/?cid=13984145802542125670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veronetta-52-verona.it.html

### 7. Wega Hotel Verona
- **id:** `24f99971-3424-4b4e-b0a9-565a90751496`
- **source:** onboarding
- **slug:** `wega-hotel-verona-verona`
- **città:** Verona
- **indirizzo:** Via della Valverde, 91, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wega-hotel-verona-verona
- **sito:** https://www.wegahotelverona.com/
- **Google Maps:** https://maps.google.com/?cid=18430431774182269872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wega-hotel-verona-verona.it.html

### 8. Camere Solidea
- **id:** `17f33e48-4b36-4bc5-8cab-a028a06e6cd3`
- **source:** onboarding
- **slug:** `camere-solidea-veronella`
- **città:** Veronella
- **indirizzo:** Via Desmontà, 17A, 37040 Veronella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-solidea-veronella
- **sito:** http://www.bbsolidea.it/
- **Google Maps:** https://maps.google.com/?cid=16283924484604231915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-solidea-veronella.it.html

### 9. Hotel Cristina
- **id:** `c68c952e-d6dd-4ffa-b4fd-decb30a47e1f`
- **source:** onboarding
- **slug:** `hotel-cristina-verrayes`
- **città:** Verrayes
- **indirizzo:** Frazione Champagne, 1, 11020 Verrayes AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristina-verrayes
- **sito:** https://www.hotel-cristina.it/
- **Google Maps:** https://maps.google.com/?cid=15470108093153200836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristina-verrayes.it.html

### 10. Les Vrais Rayons
- **id:** `0da571a5-a248-4d8e-8677-5215f0fd4210`
- **source:** onboarding
- **slug:** `les-vrais-rayons-verrayes`
- **città:** Verrayes
- **indirizzo:** Località Capoluogo, 31, 11020 Verrayes AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-vrais-rayons-verrayes
- **sito:** http://www.lesvraisrayons.it/
- **Google Maps:** https://maps.google.com/?cid=17359329597140867433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-vrais-rayons-verrayes.it.html

### 11. Bed and Breakfast La Streghina Paolina
- **id:** `e19e5f1b-5024-4ad8-abac-237eb4cc405f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-streghina-paolina-verrua-savoia`
- **città:** Verrua Savoia
- **indirizzo:** via Monticelli, 36, 10020 Verrua Savoia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-streghina-paolina-verrua-savoia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14771499630392607328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-streghina-paolina-verrua-savoia.it.html

### 12. Tenuta al Monte
- **id:** `c4ddfbec-fd34-4b75-b130-24f5e25b60cf`
- **source:** onboarding
- **slug:** `tenuta-al-monte-verrua-savoia`
- **città:** Verrua Savoia
- **indirizzo:** Località Monte, 46, 10020 Verrua Savoia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-al-monte-verrua-savoia
- **sito:** http://www.agriturismoalmonte.com/
- **Google Maps:** https://maps.google.com/?cid=2393502725319990131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-al-monte-verrua-savoia.it.html

### 13. Al Fogolâr Rooms & Osteria
- **id:** `25d6a13a-fa46-4e89-aa93-693550bf55fc`
- **source:** onboarding
- **slug:** `al-fogolar-rooms-osteria-verzegnis`
- **città:** Verzegnis
- **indirizzo:** Via Udine, 15, 33020 Verzegnis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-fogolar-rooms-osteria-verzegnis
- **sito:** http://alfogolarvillage.com/
- **Google Maps:** https://maps.google.com/?cid=2370131496371995846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-fogolar-rooms-osteria-verzegnis.it.html

### 14. B&B Casa Lilla
- **id:** `0b6fb095-dca2-47fe-8ec4-52ecfc0146fb`
- **source:** onboarding
- **slug:** `b-b-casa-lilla-verzuolo`
- **città:** Verzuolo
- **indirizzo:** Via Falicetto, 56, 12039 Verzuolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-lilla-verzuolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1432702379137299112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-lilla-verzuolo.it.html

### 15. Agriturismo La Foscarina - Specialità Arrosticini e Carne di Pecora
- **id:** `ddbe1c1e-5d7f-408a-ae30-b9bce59e8fa0`
- **source:** onboarding
- **slug:** `agriturismo-la-foscarina-specialita-arrosticini-vescovana`
- **città:** Vescovana
- **indirizzo:** Via Giuseppe Garibaldi, 31, 35040 Vescovana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-foscarina-specialita-arrosticini-vescovana
- **sito:** https://www.lafoscarina.it/
- **Google Maps:** https://maps.google.com/?cid=7810566502962541216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-foscarina-specialita-arrosticini-vescovana.it.html

### 16. Barchessa Le Quattro Rose
- **id:** `5e5e1bbc-86af-42fe-ac17-eb24bea455ea`
- **source:** onboarding
- **slug:** `barchessa-le-quattro-rose-vescovana`
- **città:** Vescovana
- **indirizzo:** Via Bassa, 60, 35040 Vescovana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barchessa-le-quattro-rose-vescovana
- **sito:** http://www.lequattrorose.com/
- **Google Maps:** https://maps.google.com/?cid=3064355975658063322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barchessa-le-quattro-rose-vescovana.it.html

### 17. Villa Pisani Bolognesi Scalabrin
- **id:** `b883c0f7-d604-4b92-9f4c-8bd81bd598e5`
- **source:** onboarding
- **slug:** `villa-pisani-bolognesi-scalabrin-vescovana`
- **città:** Vescovana
- **indirizzo:** Via Roma, 25, 35040 Vescovana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pisani-bolognesi-scalabrin-vescovana
- **sito:** http://www.villapisani.it/
- **Google Maps:** https://maps.google.com/?cid=2524900686468514958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pisani-bolognesi-scalabrin-vescovana.it.html

### 18. Tenuta MonteOliveto - Agriturismo nelle Langhe
- **id:** `c9118af7-d803-43df-95ee-09efe4eaa4f0`
- **source:** onboarding
- **slug:** `tenuta-monteoliveto-agriturismo-nelle-langhe-belvedere-langhe`
- **città:** Vesime
- **indirizzo:** Regione Monteoliveto, 5, 14059 Vesime AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-monteoliveto-agriturismo-nelle-langhe-belvedere-langhe
- **sito:** https://tenutamonteoliveto.it/
- **Google Maps:** https://maps.google.com/?cid=10434593044075860033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-monteoliveto-agriturismo-nelle-langhe-belvedere-langhe.it.html

### 19. La Sosta di Nozza Ristorante Hotel e Catering
- **id:** `d201d5e1-9ebc-4fa2-a6b7-91ba71d6dfd8`
- **source:** onboarding
- **slug:** `la-sosta-di-nozza-ristorante-hotel-e-catering-vestone`
- **città:** Vestone
- **indirizzo:** Via T. Secchi, 117, 25078 Vestone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sosta-di-nozza-ristorante-hotel-e-catering-vestone
- **sito:** http://www.lasostadinozza.it/
- **Google Maps:** https://maps.google.com/?cid=3780993197975236405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sosta-di-nozza-ristorante-hotel-e-catering-vestone.it.html

### 20. Ristorante Hotel Centrale
- **id:** `14e56cbc-79db-4dc5-ba39-a375fe199fd6`
- **source:** onboarding
- **slug:** `ristorante-hotel-centrale-vestone`
- **città:** Vestone
- **indirizzo:** Via Casimiro Bonomi, 2, 25078 Vestone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-centrale-vestone
- **sito:** https://www.hotelcentralevestone.it/
- **Google Maps:** https://maps.google.com/?cid=4030728468389549075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-centrale-vestone.it.html

### 21. Agriturismo il Poggio
- **id:** `aa259b93-3015-41eb-9641-9fee872530f5`
- **source:** onboarding
- **slug:** `agriturismo-il-poggio-vetralla`
- **città:** Vetralla
- **indirizzo:** Via Giordano Campo, 64, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-poggio-vetralla
- **sito:** http://www.agriturismoilpoggio.org/
- **Google Maps:** https://maps.google.com/?cid=4074713896431080358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-poggio-vetralla.it.html

### 22. Albergo "Da Benedetta"
- **id:** `e2aa7910-31c3-41ae-bbc2-da7182b64a9f`
- **source:** onboarding
- **slug:** `albergo-da-benedetta-vetralla`
- **città:** Vetralla
- **indirizzo:** Via Francesco Petrarca, 4, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-benedetta-vetralla
- **sito:** http://www.albergodabenedetta.it/
- **Google Maps:** https://maps.google.com/?cid=16534968799084469074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-benedetta-vetralla.it.html

### 23. Albergo Ristorante Antica Locanda della Via Francigena
- **id:** `16bd330e-bbc1-4c2f-8d09-62c1ab76bb61`
- **source:** onboarding
- **slug:** `albergo-ristorante-antica-locanda-della-via-fran-vetralla`
- **città:** Vetralla
- **indirizzo:** Località Pontarello, 6, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-antica-locanda-della-via-fran-vetralla
- **sito:** http://locandafrancigena.it/
- **Google Maps:** https://maps.google.com/?cid=3367771154276952909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-antica-locanda-della-via-fran-vetralla.it.html

### 24. B&B Il Sartore
- **id:** `3fc467bf-9f77-4c29-8d30-c6dcc84ae648`
- **source:** onboarding
- **slug:** `b-b-il-sartore-vetralla`
- **città:** Vetralla
- **indirizzo:** Via Cairoli, 10, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sartore-vetralla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14408335030710430046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sartore-vetralla.it.html

### 25. Casa Francigena
- **id:** `3acc17d4-1a6b-4a38-963d-8644ca108872`
- **source:** onboarding
- **slug:** `casa-francigena-vetralla`
- **città:** Vetralla
- **indirizzo:** Strada Asmara, 76, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-francigena-vetralla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12010847113004336122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-francigena-vetralla.it.html

### 26. Forum Cassii
- **id:** `7b8c8438-13cb-44cd-911b-616ce0ac8055`
- **source:** onboarding
- **slug:** `forum-cassii-vetralla`
- **città:** Vetralla
- **indirizzo:** Strada Foro Cassio, snc, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/forum-cassii-vetralla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13362243156705700036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/forum-cassii-vetralla.it.html

### 27. Il Giardino nell'Orto
- **id:** `44b28395-4a91-4a87-928b-baf58041e967`
- **source:** onboarding
- **slug:** `il-giardino-nell-orto-vetralla`
- **città:** Vetralla
- **indirizzo:** località formale 11 VT 01019 Vetralla, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-nell-orto-vetralla
- **sito:** https://ilgiardinonellorto.com/
- **Google Maps:** https://maps.google.com/?cid=16040603222047516697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-nell-orto-vetralla.it.html

### 28. Le Terrazze di Casa Bonelli
- **id:** `cd515188-e8e3-4e32-977b-69b02de96d22`
- **source:** onboarding
- **slug:** `le-terrazze-di-casa-bonelli-vetralla`
- **città:** Vetralla
- **indirizzo:** Str. Forocassio, 43, 01019 Vetralla VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-di-casa-bonelli-vetralla
- **sito:** http://www.terrazzecasabonelli.it/
- **Google Maps:** https://maps.google.com/?cid=5372287150070469208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-di-casa-bonelli-vetralla.it.html

### 29. Az. Agr. DEMARIE Giovanni di Demarie Aldo
- **id:** `7936b2c5-5de8-4345-9566-295933161ed3`
- **source:** onboarding
- **slug:** `az-agr-demarie-giovanni-di-demarie-aldo-vezza-d-alba`
- **città:** Vezza d'Alba
- **indirizzo:** Via Castellinaldo, 16, 12040 Vezza d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-demarie-giovanni-di-demarie-aldo-vezza-d-alba
- **sito:** http://www.demarie.com/
- **Google Maps:** https://maps.google.com/?cid=3351984901178002722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-demarie-giovanni-di-demarie-aldo-vezza-d-alba.it.html

### 30. Di Vin Roero
- **id:** `ec180e99-c1ef-4b4d-ae9b-44c417d7e898`
- **source:** onboarding
- **slug:** `di-vin-roero-vezza-d-alba`
- **città:** Vezza d'Alba
- **indirizzo:** Piazza S. Bernardo, 11, 12040 Vezza d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/di-vin-roero-vezza-d-alba
- **sito:** http://www.divinroero.com/
- **Google Maps:** https://maps.google.com/?cid=1947001637789237721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/di-vin-roero-vezza-d-alba.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
