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

## Batch 306 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'Angolo di Sarah
- **id:** `3c85aedd-b026-446b-9290-11e26ec8968a`
- **source:** onboarding
- **slug:** `l-angolo-di-sarah-caronia`
- **città:** Caronia
- **indirizzo:** Via Brofferio, 13, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angolo-di-sarah-caronia
- **sito:** https://katelinstravelexperience.eu/angolo-di-sarah-italy
- **Google Maps:** https://maps.google.com/?cid=13692599280974344845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angolo-di-sarah-caronia.it.html

### 2. Nnakkara Guest House
- **id:** `7a4a511f-40ad-4e26-8972-93e508252880`
- **source:** onboarding
- **slug:** `nnakkara-guest-house-caronia`
- **città:** Caronia
- **indirizzo:** Via Libero Grassi, 5, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nnakkara-guest-house-caronia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4798164734787170305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nnakkara-guest-house-caronia.it.html

### 3. Palazzo Pagliaro
- **id:** `950b8896-31a8-4708-a5b8-86b3089fa86e`
- **source:** onboarding
- **slug:** `palazzo-pagliaro-caronia`
- **città:** Caronia
- **indirizzo:** Via Manzoni, 14, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-pagliaro-caronia
- **sito:** http://www.palazzopagliaro.it/italiano/index.html
- **Google Maps:** https://maps.google.com/?cid=4419050518287915646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-pagliaro-caronia.it.html

### 4. B&B Elisa
- **id:** `3b132989-b031-4e46-a012-9171dacbc81a`
- **source:** onboarding
- **slug:** `b-b-elisa-barlassina`
- **città:** Caronno Pertusella
- **indirizzo:** Via Bainsizza, 773, 21042 Caronno Pertusella VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elisa-barlassina
- **sito:** https://bedandbreakfast-elisa-fieramilano.com/b-b-elisa
- **Google Maps:** https://maps.google.com/?cid=14110925993439706655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elisa-barlassina.it.html

### 5. Casa Amalia
- **id:** `d9f337f8-af2b-4715-87f3-65eac9c11c9e`
- **source:** onboarding
- **slug:** `casa-amalia-caronno-pertusella`
- **città:** Caronno Pertusella
- **indirizzo:** Via Isonzo, 71, 21042 Caronno Pertusella VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-amalia-caronno-pertusella
- **sito:** https://casa-amalia.it/contact/
- **Google Maps:** https://maps.google.com/?cid=14686197726400186550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-amalia-caronno-pertusella.it.html

### 6. Hotel del Ponte
- **id:** `28a085d8-3f52-40ab-b6f5-e8f31c16b1e9`
- **source:** onboarding
- **slug:** `hotel-del-ponte-caronno-pertusella`
- **città:** Caronno Pertusella
- **indirizzo:** Via Enrico Toti, 417, 21042 Caronno Pertusella VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-ponte-caronno-pertusella
- **sito:** http://www.hoteldelponte.it/
- **Google Maps:** https://maps.google.com/?cid=10297198239765450906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-ponte-caronno-pertusella.it.html

### 7. B&B La Casa Di Tella
- **id:** `2189f2d6-c18b-4e06-b440-cd23e8d83132`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-tella-carosino`
- **città:** Carosino
- **indirizzo:** Viale Risorgimento, 73, 74021 Carosino TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-tella-carosino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11930666772611859920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-tella-carosino.it.html

### 8. B&B Nanze' e Rete' - Esperienze Pugliesi
- **id:** `a2bab1e7-2c39-4720-a5b1-7b7348c6dde0`
- **source:** onboarding
- **slug:** `b-b-nanze-e-rete-esperienze-pugliesi-carosino`
- **città:** Carosino
- **indirizzo:** Via Dandolo, 4, 74021 Carosino TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nanze-e-rete-esperienze-pugliesi-carosino
- **sito:** http://www.bebnanzeerete.it/
- **Google Maps:** https://maps.google.com/?cid=6616654604972821194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nanze-e-rete-esperienze-pugliesi-carosino.it.html

### 9. Gm Le Palme
- **id:** `e545a1cb-0056-4d74-a9ef-4f37e27b6717`
- **source:** onboarding
- **slug:** `gm-le-palme-carosino`
- **città:** Carosino
- **indirizzo:** Via Giuseppe Toniolo, 2, 74021 Carosino TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gm-le-palme-carosino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9637607502279823333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gm-le-palme-carosino.it.html

### 10. up
- **id:** `74f954d4-9f81-49fd-bc05-5f4199c2419e`
- **source:** onboarding
- **slug:** `up-carosino`
- **città:** Carosino
- **indirizzo:** Via Dandolo, 63, 74021 Carosino TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/up-carosino
- **sito:** https://up.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11019372736070224882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/up-carosino.it.html

### 11. Arcate B&B
- **id:** `1a8ac0f2-5629-4abc-b9aa-3e756b8ad347`
- **source:** onboarding
- **slug:** `arcate-b-b-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Santa Sabina, 11, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcate-b-b-carovigno
- **sito:** http://www.arcatebedrooms.com/
- **Google Maps:** https://maps.google.com/?cid=8734262060995461784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcate-b-b-carovigno.it.html

### 12. Arya Nobile Dimora
- **id:** `83306e3e-2f08-46de-ab0d-520ab6302fac`
- **source:** onboarding
- **slug:** `arya-nobile-dimora-carovigno`
- **città:** Carovigno
- **indirizzo:** Corso Vittorio Emanuele, 23, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arya-nobile-dimora-carovigno
- **sito:** https://www.resortarya.com/
- **Google Maps:** https://maps.google.com/?cid=15042032044850777924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arya-nobile-dimora-carovigno.it.html

### 13. B&B Coppularossa
- **id:** `7f3005d0-2920-456b-81e7-0ca4796fbc1f`
- **source:** onboarding
- **slug:** `b-b-coppularossa-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Aldo Palazzeschi, 1, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-coppularossa-carovigno
- **sito:** http://coppulaross.it/
- **Google Maps:** https://maps.google.com/?cid=8071047925423753033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-coppularossa-carovigno.it.html

### 14. B&B da LEO
- **id:** `798d0d8c-7e9d-47d0-9cef-8516a56cf011`
- **source:** onboarding
- **slug:** `b-b-da-leo-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Isaia Pagliara, 30, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-leo-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2931518682828578218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-leo-carovigno.it.html

### 15. B&B Delfinia
- **id:** `090a7e32-67c4-4f53-bd27-69b1070ed9a6`
- **source:** onboarding
- **slug:** `b-b-delfinia-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Francesco Conforti, 4, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delfinia-carovigno
- **sito:** https://roomit.cyou/delfinia-retreat-2nkm59
- **Google Maps:** https://maps.google.com/?cid=14199601702043804458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delfinia-carovigno.it.html

### 16. B&B Dimora d'Azeglio
- **id:** `d1be09c8-89ce-4e07-a6e7-3abd9bb350a5`
- **source:** onboarding
- **slug:** `b-b-dimora-d-azeglio-azeglio`
- **città:** Carovigno
- **indirizzo:** Via Sant'Anna, 1, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-d-azeglio-azeglio
- **sito:** https://danielstravelexperience.eu/dimora-d-39-azeglio-italy
- **Google Maps:** https://maps.google.com/?cid=13203935650470403566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-d-azeglio-azeglio.it.html

### 17. B&B L'Antico Ortale
- **id:** `da3ff63f-7da4-4d15-a891-473b0e2039a2`
- **source:** onboarding
- **slug:** `b-b-l-antico-ortale-carovigno`
- **città:** Carovigno
- **indirizzo:** Via V. Veneto, 21, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-antico-ortale-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12445881970831528955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-antico-ortale-carovigno.it.html

### 18. B&B LUCERTOLA
- **id:** `b4aa697b-97fc-4ee7-995e-0d0ff960d8f0`
- **source:** onboarding
- **slug:** `b-b-lucertola-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Vittorio Alfieri, 3, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lucertola-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13370761098432522655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lucertola-carovigno.it.html

### 19. Bed and Breakfast Demetra
- **id:** `f443598e-78ed-4544-88da-b4be8dd391ea`
- **source:** onboarding
- **slug:** `bed-and-breakfast-demetra-carovigno`
- **città:** Carovigno
- **indirizzo:** C.da Malavera sn, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-demetra-carovigno
- **sito:** http://www.bebdemetracarovigno.it/
- **Google Maps:** https://maps.google.com/?cid=428374603674615248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-demetra-carovigno.it.html

### 20. BED&BREAD Piazza 'Nzegna
- **id:** `022a7153-d682-4949-abbd-6a5126540716`
- **source:** onboarding
- **slug:** `bed-bread-piazza-nzegna-carovigno`
- **città:** Carovigno
- **indirizzo:** Corso Vittorio Emanuele, 99, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bread-piazza-nzegna-carovigno
- **sito:** http://www.bbpiazzanzegna.com/
- **Google Maps:** https://maps.google.com/?cid=2968701723306475979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bread-piazza-nzegna-carovigno.it.html

### 21. Belvedere | Bed & Breakfast
- **id:** `1e2621e9-f5e3-4bf2-8ad9-b44fbd5b9c71`
- **source:** onboarding
- **slug:** `belvedere-bed-breakfast-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Mario Pagano, 3, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-bed-breakfast-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16354846638034432749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-bed-breakfast-carovigno.it.html

### 22. Carovigno
- **id:** `a26d375d-35ec-4490-8319-a4dc2b579cc9`
- **source:** onboarding
- **slug:** `carovigno-carovigno`
- **città:** Carovigno
- **indirizzo:** Corso Umberto I, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carovigno-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17815860479595116944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carovigno-carovigno.it.html

### 23. Casa Angela Rosa
- **id:** `297b7d5f-1ffd-4ffa-924c-d6113328d742`
- **source:** onboarding
- **slug:** `casa-angela-rosa-carovigno`
- **città:** Carovigno
- **indirizzo:** Via V. Veneto, 95, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-angela-rosa-carovigno
- **sito:** http://www.angelarosa.it/
- **Google Maps:** https://maps.google.com/?cid=3644198823249459427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-angela-rosa-carovigno.it.html

### 24. CASA PASTEUR a due passi da Ostuni
- **id:** `afded872-5428-4f3d-9bf8-ec5f4718af3a`
- **source:** onboarding
- **slug:** `casa-pasteur-a-due-passi-da-ostuni-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Luigi Pasteur, 9, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-pasteur-a-due-passi-da-ostuni-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10749251876503257208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-pasteur-a-due-passi-da-ostuni-carovigno.it.html

### 25. GH Dimora Sant'Anna
- **id:** `3f7ba121-f039-46f0-8e36-7cbadcfb2499`
- **source:** onboarding
- **slug:** `gh-dimora-sant-anna-carovigno`
- **città:** Carovigno
- **indirizzo:** Via G. Matteotti, 100, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-dimora-sant-anna-carovigno
- **sito:** https://www.dimorasantanna.it/
- **Google Maps:** https://maps.google.com/?cid=4708763191208838994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-dimora-sant-anna-carovigno.it.html

### 26. Hotel Eden
- **id:** `d3d6a11b-360b-487b-8d26-acea2278c852`
- **source:** onboarding
- **slug:** `hotel-eden-carovigno`
- **città:** Carovigno
- **indirizzo:** Contrada Catanzani, sn, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-carovigno
- **sito:** https://ourhotelexperience.com/eden-carovigno-italy
- **Google Maps:** https://maps.google.com/?cid=18148962290578093182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-carovigno.it.html

### 27. Hotel green gerden
- **id:** `5948a396-6258-445f-b7fb-ff799345c081`
- **source:** onboarding
- **slug:** `hotel-green-gerden-carovigno`
- **città:** Carovigno
- **indirizzo:** 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-green-gerden-carovigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6016515407350253965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-green-gerden-carovigno.it.html

### 28. Hotel Victoria
- **id:** `57f057f5-721b-4cd8-8f56-70841dcb5285`
- **source:** onboarding
- **slug:** `hotel-victoria-carovigno`
- **città:** Carovigno
- **indirizzo:** Via Vesuvio, 49, 72012 Torre Santa Sabina BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-carovigno
- **sito:** http://www.hotelvictoriapuglia.it/
- **Google Maps:** https://maps.google.com/?cid=12497699750859616943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-carovigno.it.html

### 29. Isola Verde Agriturismo
- **id:** `c6f11faf-e738-4ab9-a8d2-f2d6579d15ae`
- **source:** onboarding
- **slug:** `isola-verde-agriturismo-carovigno`
- **città:** Carovigno
- **indirizzo:** Strada Provinciale 34, 84, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isola-verde-agriturismo-carovigno
- **sito:** http://www.isolaverdeagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=1775356386964847791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isola-verde-agriturismo-carovigno.it.html

### 30. La Caletta B&B
- **id:** `acc70e75-d5ea-404e-958f-1e204af936c0`
- **source:** onboarding
- **slug:** `la-caletta-b-b-carovigno`
- **città:** Carovigno
- **indirizzo:** Contrada Carisciola-Monacelle, 72012 Torre Santa Sabina, Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-caletta-b-b-carovigno
- **sito:** http://www.lacalettabb.it/
- **Google Maps:** https://maps.google.com/?cid=16610972423326994310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-caletta-b-b-carovigno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
