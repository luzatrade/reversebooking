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

## Batch 014 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Gilu' Luxury Suite jacuzzi
- **id:** `0c04103b-3b93-42eb-b076-1884a16f49a7`
- **source:** onboarding
- **slug:** `gilu-luxury-suite-jacuzzi-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Santa Maria della Stella, 97, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gilu-luxury-suite-jacuzzi-adelfia
- **sito:** https://www.luxurysuitegilu.it/
- **Google Maps:** https://maps.google.com/?cid=11750653889086840896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gilu-luxury-suite-jacuzzi-adelfia.it.html

### 2. Il Rifugio
- **id:** `1c464531-cf2a-42f0-ba58-d90a9debb8b4`
- **source:** onboarding
- **slug:** `il-rifugio-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Palmucci, 27, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-adelfia
- **sito:** https://timothylovestotravel.com/il-rifugio-adelfia1-italy
- **Google Maps:** https://maps.google.com/?cid=13730936167598587702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-adelfia.it.html

### 3. Luxury Living Suite B&B
- **id:** `b78ab6f7-d943-40a1-b324-55566e36958e`
- **source:** onboarding
- **slug:** `luxury-living-suite-b-b-adelfia`
- **città:** Adelfia
- **indirizzo:** Corso Umberto I, 30, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-living-suite-b-b-adelfia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6778853706058823445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-living-suite-b-b-adelfia.it.html

### 4. Marbel Suite
- **id:** `dcdf632f-676e-4def-af4d-4f751ca7739c`
- **source:** onboarding
- **slug:** `marbel-suite-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Vico dei Fiori, 7, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marbel-suite-adelfia
- **sito:** https://www.marbelsuite.it/
- **Google Maps:** https://maps.google.com/?cid=7876274678149281010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marbel-suite-adelfia.it.html

### 5. Nama Stay Bed and Breakfast
- **id:** `a62e12a2-0d8b-4797-ab0f-6c14547205c1`
- **source:** onboarding
- **slug:** `nama-stay-bed-and-breakfast-adelfia`
- **città:** Adelfia
- **indirizzo:** Piazza Vittoriano Cimmarrusti, 2, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nama-stay-bed-and-breakfast-adelfia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2705927782981895028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nama-stay-bed-and-breakfast-adelfia.it.html

### 6. Agriturismo Corte Aragonese
- **id:** `7f4bef92-bcdf-4b39-830b-7023fece0168`
- **source:** onboarding
- **slug:** `agriturismo-corte-aragonese-adrano`
- **città:** Adrano
- **indirizzo:** SS121, Km 30, 95038 Santa Maria di Licodia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-aragonese-adrano
- **sito:** http://www.agriturismocortearagonese.net/
- **Google Maps:** https://maps.google.com/?cid=2756690897485378591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-aragonese-adrano.it.html

### 7. B&B Eurelios
- **id:** `b664eb42-459b-4abb-983c-246a2e3ce6fa`
- **source:** onboarding
- **slug:** `b-b-eurelios-adrano`
- **città:** Adrano
- **indirizzo:** Via Spampinato Aurelio, 33, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-eurelios-adrano
- **sito:** http://www.eurelios.it/
- **Google Maps:** https://maps.google.com/?cid=7814407915304498454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-eurelios-adrano.it.html

### 8. B&B La Marica
- **id:** `d451bdb4-3a2b-43e1-a1f0-85d2aeb6de67`
- **source:** onboarding
- **slug:** `b-b-la-marica-adrano`
- **città:** Adrano
- **indirizzo:** Via Cappuccini, 100/102, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-marica-adrano
- **sito:** http://beblamarica.it/
- **Google Maps:** https://maps.google.com/?cid=10221496360043179276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-marica-adrano.it.html

### 9. B&B Patty's House
- **id:** `2cb25197-d530-4ea6-857f-cba71eb683c6`
- **source:** onboarding
- **slug:** `b-b-patty-s-house-adrano`
- **città:** Adrano
- **indirizzo:** Via Madonna delle Grazie, 16, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-patty-s-house-adrano
- **sito:** http://www.bbadrano.ct.it/
- **Google Maps:** https://maps.google.com/?cid=16711302711544845540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-patty-s-house-adrano.it.html

### 10. Casa Romeo
- **id:** `eaa5ce53-0e5d-4050-8800-1b5fe57eca56`
- **source:** onboarding
- **slug:** `casa-romeo-adrano`
- **città:** Adrano
- **indirizzo:** Via Riganati, 5, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-romeo-adrano
- **sito:** https://www.bella-sicilia.it/casa-romeo-2/
- **Google Maps:** https://maps.google.com/?cid=2728435042426244336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-romeo-adrano.it.html

### 11. Corten Hotel
- **id:** `413df60c-0235-4704-98bf-0689c0f12501`
- **source:** onboarding
- **slug:** `corten-hotel-adrano`
- **città:** Adrano
- **indirizzo:** Via Aldo Moro, 38, 95038 Santa Maria di Licodia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corten-hotel-adrano
- **sito:** http://www.cortenhotel.com/
- **Google Maps:** https://maps.google.com/?cid=7551072723714052879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corten-hotel-adrano.it.html

### 12. Etna Morada Adrano
- **id:** `f5109d15-3ac8-403c-a5a8-ac3d7f3aff01`
- **source:** onboarding
- **slug:** `etna-morada-adrano-adrano`
- **città:** Adrano
- **indirizzo:** Via Casale dei Greci, 41, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-morada-adrano-adrano
- **sito:** http://www.bbthelux.it/
- **Google Maps:** https://maps.google.com/?cid=1049122976708793741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-morada-adrano-adrano.it.html

### 13. Hotel Paradise
- **id:** `dbf90ef5-8c56-4f63-b25f-c16c0429beae`
- **source:** onboarding
- **slug:** `hotel-paradise-adrano`
- **città:** Adrano
- **indirizzo:** Via Alcide de Gasperi, 39, 95038 Santa Maria di Licodia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradise-adrano
- **sito:** http://hotelristoranteparadise.it/
- **Google Maps:** https://maps.google.com/?cid=16471657148623379281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradise-adrano.it.html

### 14. Locale Dimora Rurale
- **id:** `a527b42e-1fb2-483d-999f-dd1efc2b23e7`
- **source:** onboarding
- **slug:** `locale-dimora-rurale-adrano`
- **città:** Adrano
- **indirizzo:** Contrada Naviccia, snc, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locale-dimora-rurale-adrano
- **sito:** https://www.localedimorarurale.com/
- **Google Maps:** https://maps.google.com/?cid=17962947340708910995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locale-dimora-rurale-adrano.it.html

### 15. Siculea Home
- **id:** `dcb3a0a6-7e92-49cc-99d6-d7f9da334265`
- **source:** onboarding
- **slug:** `siculea-home-adrano`
- **città:** Adrano
- **indirizzo:** Via Tagliamento, 47, 95031 Adrano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siculea-home-adrano
- **sito:** http://www.siculeahome.it/
- **Google Maps:** https://maps.google.com/?cid=17589176378069256308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siculea-home-adrano.it.html

### 16. Agriturismo Grammelot
- **id:** `5fb12229-19f6-4860-9bab-530a99715f9e`
- **source:** onboarding
- **slug:** `agriturismo-grammelot-adrara-san-martino`
- **città:** Adrara San Martino
- **indirizzo:** Via Brugali, 31, 24060 Adrara San Martino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-grammelot-adrara-san-martino
- **sito:** https://www.grammelot.it/it
- **Google Maps:** https://maps.google.com/?cid=8645360645674467116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-grammelot-adrara-san-martino.it.html

### 17. B&B Casa del Nonno
- **id:** `cf7d3f07-6005-456c-8734-6508184663e3`
- **source:** onboarding
- **slug:** `b-b-casa-del-nonno-adrara-san-martino`
- **città:** Adrara San Martino
- **indirizzo:** Via Longo, 24, 24060 Adrara San Martino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-nonno-adrara-san-martino
- **sito:** http://www.bebcasadelnonno.com/
- **Google Maps:** https://maps.google.com/?cid=1720987111211230550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-nonno-adrara-san-martino.it.html

### 18. Baita Tosca
- **id:** `3b0855e5-ce80-467e-8ad3-8571deea24de`
- **source:** onboarding
- **slug:** `baita-tosca-adrara-san-martino`
- **città:** Adrara San Martino
- **indirizzo:** Viale dei Fiori, 4, 24060 San Fermo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-tosca-adrara-san-martino
- **sito:** http://www.baitatosca.it/
- **Google Maps:** https://maps.google.com/?cid=14163493258827298730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-tosca-adrara-san-martino.it.html

### 19. Colletto AgriBio Relais
- **id:** `28e3e6fc-88c1-4f7d-a3ad-1e7a8e1c575f`
- **source:** onboarding
- **slug:** `colletto-agribio-relais-adrara-san-martino`
- **città:** Adrara San Martino
- **indirizzo:** Via Colletto, 6, 24060 Adrara San Martino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colletto-agribio-relais-adrara-san-martino
- **sito:** http://www.collettoagribiorelais.com/
- **Google Maps:** https://maps.google.com/?cid=10354509319553177258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colletto-agribio-relais-adrara-san-martino.it.html

### 20. B&B IL SANTO PELLEGRINO CHIUSO DEFINITIVAMENTE
- **id:** `27c9fd5a-39b0-4850-ab52-8c66c45a4c8f`
- **source:** onboarding
- **slug:** `b-b-il-santo-pellegrino-chiuso-definitivamente-adrara-san-rocco`
- **città:** Adrara San Rocco
- **indirizzo:** san, SP79, 26, 24060 Adrara San Rocco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-santo-pellegrino-chiuso-definitivamente-adrara-san-rocco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6057890939943150087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-santo-pellegrino-chiuso-definitivamente-adrara-san-rocco.it.html

### 21. Callort
- **id:** `8c049cf1-87e4-4078-adac-95d75e2dc3fc`
- **source:** onboarding
- **slug:** `callort-adrara-san-rocco`
- **città:** Adrara San Rocco
- **indirizzo:** Via Panoramica, 1, 24060 San Fermo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/callort-adrara-san-rocco
- **sito:** https://callort.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=15715530571615402604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/callort-adrara-san-rocco.it.html

### 22. Hotel Ristorante Miranda
- **id:** `28817dc9-60db-488c-85d1-6a405c3f09c4`
- **source:** onboarding
- **slug:** `hotel-ristorante-miranda-adrara-san-rocco`
- **città:** Adrara San Rocco
- **indirizzo:** Via Cornello, 8, 24060 Riva di Solto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-miranda-adrara-san-rocco
- **sito:** https://www.hotelristorantemiranda.com/
- **Google Maps:** https://maps.google.com/?cid=5846513545604182255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-miranda-adrara-san-rocco.it.html

### 23. La Romanella
- **id:** `0e6d65f8-4581-4c25-abb5-03f1d8b6c80f`
- **source:** onboarding
- **slug:** `la-romanella-adrara-san-rocco`
- **città:** Adrara San Rocco
- **indirizzo:** Via Nazionale, 3600, 24060 Ranzanico Lago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-romanella-adrara-san-rocco
- **sito:** http://www.laromanella.it/
- **Google Maps:** https://maps.google.com/?cid=14424270660234864660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-romanella-adrara-san-rocco.it.html

### 24. Riviera 86
- **id:** `9bab7781-8f11-452a-9e9d-02e67aae77bb`
- **source:** onboarding
- **slug:** `riviera-86-adrara-san-rocco`
- **città:** Adrara San Rocco
- **indirizzo:** Via del Tonale e della Mendola, 184, 24060 Piangaiano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-86-adrara-san-rocco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15079394184456840813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-86-adrara-san-rocco.it.html

### 25. "Le camille" ristorante, pizzeria & locanda
- **id:** `aac7d8e4-622c-48e4-b282-89af4ec8ef0d`
- **source:** onboarding
- **slug:** `le-camille-ristorante-pizzeria-locanda-agna`
- **città:** Adria
- **indirizzo:** Località Scolo Branco, 2, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camille-ristorante-pizzeria-locanda-agna
- **sito:** https://www.facebook.com/LeCamilleRistoPizza
- **Google Maps:** https://maps.google.com/?cid=8350133222029820056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camille-ristorante-pizzeria-locanda-agna.it.html

### 26. Adria bnb Nature Resort
- **id:** `9c5f94a6-335d-41d3-9ee8-4c403cd93946`
- **source:** onboarding
- **slug:** `adria-bnb-nature-resort-adria`
- **città:** Adria
- **indirizzo:** Via Laura Renovati, 35, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adria-bnb-nature-resort-adria
- **sito:** http://www.adriabnb.it/
- **Google Maps:** https://maps.google.com/?cid=7524217913522255813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adria-bnb-nature-resort-adria.it.html

### 27. Albergo Minuetto
- **id:** `0a80bd06-39eb-4e2b-9674-02d4a1358758`
- **source:** onboarding
- **slug:** `albergo-minuetto-adria`
- **città:** Adria
- **indirizzo:** Via Ex Riformati, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-minuetto-adria
- **sito:** http://www.albergominuetto.it/
- **Google Maps:** https://maps.google.com/?cid=6501919829145465367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-minuetto-adria.it.html

### 28. B&B Ca' Bianca
- **id:** `bd77791c-8ce8-4c6f-89b9-a98b3baccfa1`
- **source:** onboarding
- **slug:** `b-b-ca-bianca-adria`
- **città:** Adria
- **indirizzo:** SP45, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-bianca-adria
- **sito:** https://bbcabianca.top/
- **Google Maps:** https://maps.google.com/?cid=5062778953202823119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-bianca-adria.it.html

### 29. B&B La Mandragola
- **id:** `7923a9d1-ea4c-4c2c-a05a-bb50a9be5b27`
- **source:** onboarding
- **slug:** `b-b-la-mandragola-adria`
- **città:** Adria
- **indirizzo:** Via II Febbraio, 94/A, 44033 Berra FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mandragola-adria
- **sito:** https://www.facebook.com/bblamandragola/
- **Google Maps:** https://maps.google.com/?cid=17184888826985705310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mandragola-adria.it.html

### 30. Bed & Breakfast Hotel Corte Zen
- **id:** `4b069b63-a33e-4a05-b60a-ce78a390574b`
- **source:** onboarding
- **slug:** `bed-breakfast-hotel-corte-zen-adria`
- **città:** Adria
- **indirizzo:** Via Arginelli, 45011 Fasana Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-hotel-corte-zen-adria
- **sito:** http://www.cortezen.com/
- **Google Maps:** https://maps.google.com/?cid=1192530777637312293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-hotel-corte-zen-adria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
