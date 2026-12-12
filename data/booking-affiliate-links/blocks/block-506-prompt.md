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

## Batch 506 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bellevue del Golfo Hotel & Spa
- **id:** `8216c9d8-5165-4070-a1f0-0cc17725dd5a`
- **source:** onboarding
- **slug:** `bellevue-del-golfo-hotel-spa-palermo`
- **città:** Palermo
- **indirizzo:** Via Plauto, 40, 90147 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellevue-del-golfo-hotel-spa-palermo
- **sito:** http://www.hotelbellevuepalermo.com/
- **Google Maps:** https://maps.google.com/?cid=7703330749608432009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellevue-del-golfo-hotel-spa-palermo.it.html

### 2. Belmonte102 Esclusive Suites
- **id:** `85a082ca-f55e-4342-8172-a8e7e4c227d3`
- **source:** onboarding
- **slug:** `belmonte102-esclusive-suites-palermo`
- **città:** Palermo
- **indirizzo:** Via Principe di Belmonte, 102, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmonte102-esclusive-suites-palermo
- **sito:** https://www.hotelsitalian.com/belmonte102-esclusive-suites/
- **Google Maps:** https://maps.google.com/?cid=2133106064908527628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmonte102-esclusive-suites-palermo.it.html

### 3. Best Western Ai Cavalieri Hotel
- **id:** `94fabd3f-9041-4307-820b-d0a4932cde37`
- **source:** onboarding
- **slug:** `best-western-ai-cavalieri-hotel-palermo`
- **città:** Palermo
- **indirizzo:** V. Sant'Oliva, 8, 90141 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-ai-cavalieri-hotel-palermo
- **sito:** http://www.aicavalierihotel.it/
- **Google Maps:** https://maps.google.com/?cid=6068227409071248251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-ai-cavalieri-hotel-palermo.it.html

### 4. BoBnB - Bed and Breakfast
- **id:** `fcd739e7-789b-4ea1-906a-bfece7aab995`
- **source:** onboarding
- **slug:** `bobnb-bed-and-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** Via Tripoli, 18, 90138 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bobnb-bed-and-breakfast-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16983410728363147434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bobnb-bed-and-breakfast-palermo.it.html

### 5. Casa Nostra Hotel - B&B
- **id:** `de4c23e1-b178-4172-b669-a0917d12fa7b`
- **source:** onboarding
- **slug:** `casa-nostra-hotel-b-b-palermo`
- **città:** Palermo
- **indirizzo:** Vicolo Maestro Cristofaro, 2, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nostra-hotel-b-b-palermo
- **sito:** https://www.casanostrapalermo.com/
- **Google Maps:** https://maps.google.com/?cid=12622088440601454546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nostra-hotel-b-b-palermo.it.html

### 6. Casa Vacanza Monviso LeFuoriserieAppartamenti
- **id:** `646bd24d-71e3-446a-b935-5194dade50b9`
- **source:** onboarding
- **slug:** `casa-vacanza-monviso-lefuoriserieappartamenti-palermo`
- **città:** Palermo
- **indirizzo:** Via del Ponticello, 5, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-monviso-lefuoriserieappartamenti-palermo
- **sito:** https://www.lefuoriserieappartamenti.com/
- **Google Maps:** https://maps.google.com/?cid=7767969747150294880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-monviso-lefuoriserieappartamenti-palermo.it.html

### 7. Colors B&B
- **id:** `7dc9498d-f158-489c-a3e4-c336df71e191`
- **source:** onboarding
- **slug:** `colors-b-b-palermo`
- **città:** Palermo
- **indirizzo:** Via Sant'Agostino, 5, 90134 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colors-b-b-palermo
- **sito:** http://colors-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=9499265934436648082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colors-b-b-palermo.it.html

### 8. Cristal Hotel Palermo
- **id:** `07ff01f4-b21f-44e6-a8cf-374707f52f3e`
- **source:** onboarding
- **slug:** `cristal-hotel-palermo-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 477 A, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristal-hotel-palermo-palermo
- **sito:** https://www.cristalhotelpalermo.com/
- **Google Maps:** https://maps.google.com/?cid=17793912533083316963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristal-hotel-palermo-palermo.it.html

### 9. Due Cani Luxury Rooms
- **id:** `7858f18e-23cf-4857-8ca9-f34696b05f63`
- **source:** onboarding
- **slug:** `due-cani-luxury-rooms-palermo`
- **città:** Palermo
- **indirizzo:** Roma - Palazzo Ganci, Via Roma, 118, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/due-cani-luxury-rooms-palermo
- **sito:** https://due-cani.goitaly.top/
- **Google Maps:** https://maps.google.com/?cid=6599031197229696320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/due-cani-luxury-rooms-palermo.it.html

### 10. Eurostars Centrale Palace
- **id:** `a1c2830b-6b41-427c-9d96-161002ef525e`
- **source:** onboarding
- **slug:** `eurostars-centrale-palace-palermo`
- **città:** Palermo
- **indirizzo:** Via Vittorio Emanuele, 327, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eurostars-centrale-palace-palermo
- **sito:** http://www.eurostarshotels.it/eurostars-centrale-palace.html?referer_code=lb0gg00yx&utm_source=google&utm_medium=business&utm_campaign=lb0gg00yx
- **Google Maps:** https://maps.google.com/?cid=12914851290362708318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eurostars-centrale-palace-palermo.it.html

### 11. Fuddia Room & Suite
- **id:** `7f8d967b-1baa-4da6-85a7-fe83a5ff79bd`
- **source:** onboarding
- **slug:** `fuddia-room-suite-palermo`
- **città:** Palermo
- **indirizzo:** Via Cuba, 29, 90129 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fuddia-room-suite-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4866021997733980844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fuddia-room-suite-palermo.it.html

### 12. Giuspa Bed & Breakfast
- **id:** `d8d05723-46a1-44e6-b514-67e15509ac59`
- **source:** onboarding
- **slug:** `giuspa-bed-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** Via Valerio Villareale, 28, 90141 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giuspa-bed-breakfast-palermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13542204322946623315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giuspa-bed-breakfast-palermo.it.html

### 13. Grand Hotel et des Palmes
- **id:** `05b4c513-d9f3-4d8f-b95f-b69b307c88ec`
- **source:** onboarding
- **slug:** `grand-hotel-et-des-palmes-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 398, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-et-des-palmes-palermo
- **sito:** https://www.grandhotel-et-des-palmes.com/
- **Google Maps:** https://maps.google.com/?cid=12072018717774758101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-et-des-palmes-palermo.it.html

### 14. Grand Hotel Piazza Borsa
- **id:** `caa5bb41-30f1-4e8f-b0fd-cef424df4722`
- **source:** onboarding
- **slug:** `grand-hotel-piazza-borsa-palermo`
- **città:** Palermo
- **indirizzo:** V. dei Cartari, 18, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-piazza-borsa-palermo
- **sito:** https://piazzaborsa.it/
- **Google Maps:** https://maps.google.com/?cid=11908716564668097542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-piazza-borsa-palermo.it.html

### 15. Grand Hotel Wagner
- **id:** `2bf3bd15-64fd-4ea4-8d2d-7d3e13fa8150`
- **source:** onboarding
- **slug:** `grand-hotel-wagner-palermo`
- **città:** Palermo
- **indirizzo:** Via Riccardo Wagner, 2, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-wagner-palermo
- **sito:** https://www.grandhotelwagner.it/
- **Google Maps:** https://maps.google.com/?cid=594797262800998470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-wagner-palermo.it.html

### 16. Hotel Ambasciatori
- **id:** `bf0bb2df-daf4-456c-900d-3ca9ec7d5a95`
- **source:** onboarding
- **slug:** `hotel-ambasciatori-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 111, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambasciatori-palermo
- **sito:** http://www.ambasciatorihotelpalermo.com/
- **Google Maps:** https://maps.google.com/?cid=1278554715736427350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambasciatori-palermo.it.html

### 17. Hotel Concordia
- **id:** `7d86efa2-38ac-4bdb-92ee-e5eeee739ed4`
- **source:** onboarding
- **slug:** `hotel-concordia-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 72, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concordia-palermo
- **sito:** https://www.hotel-concordia.net/
- **Google Maps:** https://maps.google.com/?cid=2668226912386671227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concordia-palermo.it.html

### 18. Hotel d'Orleans
- **id:** `2e03beca-c94d-486e-8729-d8608e73ae04`
- **source:** onboarding
- **slug:** `hotel-d-orleans-palermo`
- **città:** Palermo
- **indirizzo:** Via Monfenera, 106, 90128 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-d-orleans-palermo
- **sito:** https://orleans.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=6516557284235774293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-d-orleans-palermo.it.html

### 19. Hotel del Centro
- **id:** `baa24ac1-9f67-4810-82e3-feee5f74fc3a`
- **source:** onboarding
- **slug:** `hotel-del-centro-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 72, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-centro-palermo
- **sito:** https://book.octorate.com/octobook/site/reservation/index.xhtml?codice=905969&lang=it
- **Google Maps:** https://maps.google.com/?cid=10343719705577284538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-centro-palermo.it.html

### 20. Hotel Elite
- **id:** `e2a9bd62-c964-4c09-ac21-59a32a1446ef`
- **source:** onboarding
- **slug:** `hotel-elite-palermo`
- **città:** Palermo
- **indirizzo:** V. Mariano Stabile, 136C, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elite-palermo
- **sito:** http://www.hotelelitepalermo.it/
- **Google Maps:** https://maps.google.com/?cid=6062832871262725572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elite-palermo.it.html

### 21. Hotel Europa
- **id:** `3be92c7b-95ed-404c-b1e4-98fa2cb835a7`
- **source:** onboarding
- **slug:** `hotel-europa-palermo`
- **città:** Palermo
- **indirizzo:** Via Agrigento, 3, 90141 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-palermo
- **sito:** https://www.eurostarshotels.it/crisol-europa.html?referer_code=lb0gg00yx&utm_source=google&utm_medium=business&utm_campaign=lb0gg00yx
- **Google Maps:** https://maps.google.com/?cid=17571557054114010412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-palermo.it.html

### 22. Hotel Federico II Central Palace
- **id:** `6c4ae4f9-eba2-4e7b-94bc-bb121b7021a1`
- **source:** onboarding
- **slug:** `hotel-federico-ii-central-palace-palermo`
- **città:** Palermo
- **indirizzo:** Via Principe di Granatelli, 60, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-federico-ii-central-palace-palermo
- **sito:** http://www.hotelfedericoii.it/
- **Google Maps:** https://maps.google.com/?cid=2096507366644436124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-federico-ii-central-palace-palermo.it.html

### 23. Hotel Garibaldi
- **id:** `5f98eff9-fb33-4470-812a-b6c55df35b3d`
- **source:** onboarding
- **slug:** `hotel-garibaldi-palermo`
- **città:** Palermo
- **indirizzo:** V. Emerico Amari, 146, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garibaldi-palermo
- **sito:** https://www.crbhotels.it/garibaldi
- **Google Maps:** https://maps.google.com/?cid=12411960738641089268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garibaldi-palermo.it.html

### 24. Hotel Giardino Inglese
- **id:** `f367103c-e54f-4208-b1a3-4bf205557f6c`
- **source:** onboarding
- **slug:** `hotel-giardino-inglese-palermo`
- **città:** Palermo
- **indirizzo:** Via della Libertà, 63, 90143 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-inglese-palermo
- **sito:** http://www.hotelgiardinoinglese.it/
- **Google Maps:** https://maps.google.com/?cid=2710176430356848839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-inglese-palermo.it.html

### 25. Hotel Italia
- **id:** `46080724-aa14-4361-ad71-f32ceba48839`
- **source:** onboarding
- **slug:** `hotel-italia-palermo`
- **città:** Palermo
- **indirizzo:** Via Roma, 62, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-palermo
- **sito:** http://www.hotelitalia.eurorentals.info/
- **Google Maps:** https://maps.google.com/?cid=3398357657757135731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-palermo.it.html

### 26. Hotel Joli
- **id:** `7131f858-30a9-4dfc-8ef5-117943026539`
- **source:** onboarding
- **slug:** `hotel-joli-palermo`
- **città:** Palermo
- **indirizzo:** Via Michele Amari, 11, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-joli-palermo
- **sito:** http://www.hoteljoli.com/
- **Google Maps:** https://maps.google.com/?cid=17414246094743906862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-joli-palermo.it.html

### 27. Hotel Mediterraneo
- **id:** `a9c5887a-b2eb-4471-ac44-e57e9b33f870`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-palermo`
- **città:** Palermo
- **indirizzo:** Via Rosolino Pilo, 43, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-palermo
- **sito:** https://hotelmediterraneopalermo.com/
- **Google Maps:** https://maps.google.com/?cid=14179548394437539943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-palermo.it.html

### 28. Hotel Mercure Palermo Centro
- **id:** `c512c7cb-2358-4c1a-8f9b-a2186c01aa9e`
- **source:** onboarding
- **slug:** `hotel-mercure-palermo-centro-palermo`
- **città:** Palermo
- **indirizzo:** V. Mariano Stabile, 112, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-palermo-centro-palermo
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=5932&merchantid=seo-maps-IT-5932&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=4956001513265344397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-palermo-centro-palermo.it.html

### 29. Hotel NH Collection Palermo Palazzo Sitano
- **id:** `356d388a-986b-4a4a-ba06-665604577078`
- **source:** onboarding
- **slug:** `hotel-nh-collection-palermo-palazzo-sitano-palermo`
- **città:** Palermo
- **indirizzo:** Via Vittorio Emanuele, 114, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-palermo-palazzo-sitano-palermo
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-palermo-palazzo-sitano?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=1200124176610900302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-palermo-palazzo-sitano-palermo.it.html

### 30. Hotel NH Palermo
- **id:** `02a3dc88-a21c-45ce-aea3-6816fdcf6deb`
- **source:** onboarding
- **slug:** `hotel-nh-palermo-palermo`
- **città:** Palermo
- **indirizzo:** Foro Italico Umberto I, 22/B, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-palermo-palermo
- **sito:** https://www.nh-hotels.com/en/hotel/nh-palermo?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=7278137342953207445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-palermo-palermo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
