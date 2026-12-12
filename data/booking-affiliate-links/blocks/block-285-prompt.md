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

## Batch 285 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Paestum Inn Beach Resort
- **id:** `0234e092-6fb3-426a-98e4-b0dc45572050`
- **source:** onboarding
- **slug:** `paestum-inn-beach-resort-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Via Litoranea Linora, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paestum-inn-beach-resort-capaccio-paestum
- **sito:** http://www.paestuminn.com/
- **Google Maps:** https://maps.google.com/?cid=15157757387287331383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paestum-inn-beach-resort-capaccio-paestum.it.html

### 2. Tafuri Hotel Ristorante
- **id:** `cf2b532e-66d1-446d-a796-8ad874b47aa9`
- **source:** onboarding
- **slug:** `tafuri-hotel-ristorante-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** Viale della Repubblica, 153, 84047 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tafuri-hotel-ristorante-capaccio-paestum
- **sito:** https://www.tafurihotel.com/
- **Google Maps:** https://maps.google.com/?cid=13712094982329003064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tafuri-hotel-ristorante-capaccio-paestum.it.html

### 3. Villa di Bartolomeo
- **id:** `546c213c-1e1c-48d8-af22-a65355fe6807`
- **source:** onboarding
- **slug:** `villa-di-bartolomeo-capaccio-paestum`
- **città:** Capaccio Paestum
- **indirizzo:** SS166, n° 324, 84069 Capaccio Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-bartolomeo-capaccio-paestum
- **sito:** https://hugorecommends.eu/villa-di-bartolomeo-italy
- **Google Maps:** https://maps.google.com/?cid=4101834299454117467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-bartolomeo-capaccio-paestum.it.html

### 4. Al tempio della pace
- **id:** `4341e262-d081-40f2-8589-ca282ff28984`
- **source:** onboarding
- **slug:** `al-tempio-della-pace-capaci`
- **città:** Capaci
- **indirizzo:** Via Paride, 5, 90044 Parco degli Ulivi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-tempio-della-pace-capaci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1085544716311232825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-tempio-della-pace-capaci.it.html

### 5. Terra e Mare
- **id:** `b4045ed1-5aed-4aca-9a7b-5831b0bab77c`
- **source:** onboarding
- **slug:** `terra-e-mare-capaci`
- **città:** Capaci
- **indirizzo:** Via Francesco Crispi, 142, 90040 Capaci PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-e-mare-capaci
- **sito:** http://terra-e-mare.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=5845863376656800675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-e-mare-capaci.it.html

### 6. A CASA DI LELE, CAPALBIO camere e appartamenti
- **id:** `e0d5e023-f1a0-490f-9808-a2280e638862`
- **source:** onboarding
- **slug:** `a-casa-di-lele-capalbio-camere-e-appartamenti-capalbio`
- **città:** Capalbio
- **indirizzo:** Via del Cutignolo, 43, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-lele-capalbio-camere-e-appartamenti-capalbio
- **sito:** https://www.booking.com/Share-eMT0kb4
- **Google Maps:** https://maps.google.com/?cid=13888764107065292577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-lele-capalbio-camere-e-appartamenti-capalbio.it.html

### 7. Affittacamere L’Oleandro
- **id:** `6083c663-8c4b-4efc-9537-c2165a7c53c8`
- **source:** onboarding
- **slug:** `affittacamere-l-oleandro-capalbio`
- **città:** Capalbio
- **indirizzo:** Via del Cutignolo, 37, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-oleandro-capalbio
- **sito:** https://www.maremmavillas.it/loleandro/
- **Google Maps:** https://maps.google.com/?cid=10027825925517347913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-oleandro-capalbio.it.html

### 8. Agrialbergo Capalbio La Sugherella
- **id:** `3d5cb76e-d89e-4c20-bde6-acd6e276785f`
- **source:** onboarding
- **slug:** `agrialbergo-capalbio-la-sugherella-capalbio`
- **città:** Capalbio
- **indirizzo:** Str. Sugherella, 3, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrialbergo-capalbio-la-sugherella-capalbio
- **sito:** http://www.agrialbergo.it/
- **Google Maps:** https://maps.google.com/?cid=8300975419555460842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrialbergo-capalbio-la-sugherella-capalbio.it.html

### 9. Agriturismo Ghiaccio Bosco Capalbio
- **id:** `e19e93d7-ee0d-4e5d-8738-6907cb0a0f7b`
- **source:** onboarding
- **slug:** `agriturismo-ghiaccio-bosco-capalbio-capalbio`
- **città:** Capalbio
- **indirizzo:** Str. della Sgrilla, 4, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ghiaccio-bosco-capalbio-capalbio
- **sito:** https://www.ghiacciobosco.com/
- **Google Maps:** https://maps.google.com/?cid=292131999859395215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ghiaccio-bosco-capalbio-capalbio.it.html

### 10. Agriturismo Il Quarto
- **id:** `70e8b723-71cf-4bef-9baf-bcf33c358a53`
- **source:** onboarding
- **slug:** `agriturismo-il-quarto-capalbio`
- **città:** Capalbio
- **indirizzo:** IV Ebreo, 15, 58014 Campigliola GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-quarto-capalbio
- **sito:** http://www.agriturismoilquarto.it/
- **Google Maps:** https://maps.google.com/?cid=13788384242205594012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-quarto-capalbio.it.html

### 11. Agriturismo La Siesta
- **id:** `52e0505c-e236-4e91-8ace-38ab80672dfc`
- **source:** onboarding
- **slug:** `agriturismo-la-siesta-capalbio`
- **città:** Capalbio
- **indirizzo:** 58010 Marsiliana GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-siesta-capalbio
- **sito:** https://www.agriturismolasiesta.com/
- **Google Maps:** https://maps.google.com/?cid=10835088099224306617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-siesta-capalbio.it.html

### 12. Agriturismo La Verde Rosa
- **id:** `e5a9a18e-bbc8-4a2f-a580-c04b89956379`
- **source:** onboarding
- **slug:** `agriturismo-la-verde-rosa-capalbio`
- **città:** Capalbio
- **indirizzo:** Strada Valle Lunga, 3A, 01014 Montalto di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-verde-rosa-capalbio
- **sito:** https://www.agriturismolaverderosa.it/
- **Google Maps:** https://maps.google.com/?cid=16350267342762793322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-verde-rosa-capalbio.it.html

### 13. Agriturismo Podere del Sole
- **id:** `5e02b1d5-5485-4165-bd81-aa04936c5d85`
- **source:** onboarding
- **slug:** `agriturismo-podere-del-sole-capalbio`
- **città:** Capalbio
- **indirizzo:** Località il fodero, 01014 Montalto di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-del-sole-capalbio
- **sito:** https://www.agriturismopoderedelsole.com/
- **Google Maps:** https://maps.google.com/?cid=149646952442035926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-del-sole-capalbio.it.html

### 14. Agriturismo podere l'Olmaia
- **id:** `d3dfd85f-2020-4cc0-979a-19b2b6d982e7`
- **source:** onboarding
- **slug:** `agriturismo-podere-l-olmaia-capalbio`
- **città:** Capalbio
- **indirizzo:** via Maremmana Spinicci, n.55, 58014 Marsiliana GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-l-olmaia-capalbio
- **sito:** http://www.poderelolmaia.it/
- **Google Maps:** https://maps.google.com/?cid=1958152210831802442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-l-olmaia-capalbio.it.html

### 15. Albergo Del Lago
- **id:** `4299d5ed-f291-4c6c-8462-fced7fa22c46`
- **source:** onboarding
- **slug:** `albergo-del-lago-capalbio`
- **città:** Capalbio
- **indirizzo:** Via Umbria, 22, 58011 Capalbio Scalo GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-lago-capalbio
- **sito:** https://www.hotelscheck-in.com/albergodellagocapalbioscalo/it/
- **Google Maps:** https://maps.google.com/?cid=16647768179343153714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-lago-capalbio.it.html

### 16. B&B Borgo Vera
- **id:** `3d78a5f8-11de-471a-9efb-d8fa87b652b2`
- **source:** onboarding
- **slug:** `b-b-borgo-vera-capalbio`
- **città:** Capalbio
- **indirizzo:** 58014 Mulino Santa Maria GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-vera-capalbio
- **sito:** http://www.borgovera.com/
- **Google Maps:** https://maps.google.com/?cid=7611871742445180878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-vera-capalbio.it.html

### 17. Capalbio Vacanze
- **id:** `60faa989-cf73-4a27-b74f-68a2221a70c4`
- **source:** onboarding
- **slug:** `capalbio-vacanze-capalbio`
- **città:** Capalbio
- **indirizzo:** Via Genova, 5, 58010 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capalbio-vacanze-capalbio
- **sito:** http://www.capalbiovacanze.it/
- **Google Maps:** https://maps.google.com/?cid=13977535068378928573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capalbio-vacanze-capalbio.it.html

### 18. Casale Artemisia Capalbio
- **id:** `03d444f9-a90b-4e18-a11f-0b1557a1e667`
- **source:** onboarding
- **slug:** `casale-artemisia-capalbio-capalbio`
- **città:** Capalbio
- **indirizzo:** Strada Poggetti, 4/B, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-artemisia-capalbio-capalbio
- **sito:** http://www.casaleartemisia.it/
- **Google Maps:** https://maps.google.com/?cid=12601557014770222610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-artemisia-capalbio-capalbio.it.html

### 19. Hotel Il Cipresso Capalbio
- **id:** `e8b27461-15ae-4ac3-a0d6-e0e0e597a8ba`
- **source:** onboarding
- **slug:** `hotel-il-cipresso-capalbio-capalbio`
- **città:** Capalbio
- **indirizzo:** Str. Sugherella, 3, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-cipresso-capalbio-capalbio
- **sito:** http://www.ilcipressocapalbio.it/
- **Google Maps:** https://maps.google.com/?cid=3326857686287968307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-cipresso-capalbio-capalbio.it.html

### 20. Hotel Valle del Buttero
- **id:** `989d5485-3fee-4ea5-b8f7-22a7b64e3234`
- **source:** onboarding
- **slug:** `hotel-valle-del-buttero-capalbio`
- **città:** Capalbio
- **indirizzo:** Via I. Silone, 21, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-del-buttero-capalbio
- **sito:** https://www.valledelbuttero.it/
- **Google Maps:** https://maps.google.com/?cid=12302751999594826984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-del-buttero-capalbio.it.html

### 21. Il Nido
- **id:** `bde44b86-92a9-4e13-8a5b-38da955f1013`
- **source:** onboarding
- **slug:** `il-nido-capalbio`
- **città:** Capalbio
- **indirizzo:** Via Circonvallazione, 4A, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-capalbio
- **sito:** https://aliastraveltips.com/il-nido-capalbio-italy
- **Google Maps:** https://maps.google.com/?cid=11236149073165431767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-capalbio.it.html

### 22. Locanda Rossa
- **id:** `31af8c9c-e7e2-419b-9e0b-babfef00dd51`
- **source:** onboarding
- **slug:** `locanda-rossa-capalbio`
- **città:** Capalbio
- **indirizzo:** Strada Capalbio Pescia Fiorentina, 11b, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-rossa-capalbio
- **sito:** http://www.locandarossa.com/
- **Google Maps:** https://maps.google.com/?cid=15695553108305281470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-rossa-capalbio.it.html

### 23. Orti di Capalbio
- **id:** `5f118d6b-1f47-4c84-89f5-d823f4cea924`
- **source:** onboarding
- **slug:** `orti-di-capalbio-capalbio`
- **città:** Capalbio
- **indirizzo:** Via Val dei Ceppi, 8/a, 58011 Capalbio GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orti-di-capalbio-capalbio
- **sito:** https://www.agriturismoortidicapalbio.it/
- **Google Maps:** https://maps.google.com/?cid=14012008113972916698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orti-di-capalbio-capalbio.it.html

### 24. Podere 406
- **id:** `aecdc9ed-0414-4dcb-9a87-99362eb0fe5d`
- **source:** onboarding
- **slug:** `podere-406-capalbio`
- **città:** Capalbio
- **indirizzo:** S.da Querciolare, 19, 01014 Montalto di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-406-capalbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11790198279338088471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-406-capalbio.it.html

### 25. Resort Capalbio
- **id:** `33b6fa10-61e1-4483-adf3-4ce7adfbde59`
- **source:** onboarding
- **slug:** `resort-capalbio-capalbio`
- **città:** Capalbio
- **indirizzo:** Località Poggetti, Strada Provinciale Pedemontana, 58, 58011 Casale Nuovo GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-capalbio-capalbio
- **sito:** https://www.resortcapalbio.it/
- **Google Maps:** https://maps.google.com/?cid=8896571397559293283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-capalbio-capalbio.it.html

### 26. Agriturismo Biologico I Girasoli di Lari
- **id:** `7d97382c-bc57-4652-9887-42901a9f3458`
- **source:** onboarding
- **slug:** `agriturismo-biologico-i-girasoli-di-lari-capannoli`
- **città:** Capannoli
- **indirizzo:** Via Giacomo Leopardi, 5, 56035 Cevoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-biologico-i-girasoli-di-lari-capannoli
- **sito:** http://www.igirasolidilari.it/
- **Google Maps:** https://maps.google.com/?cid=14369954229139060147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-biologico-i-girasoli-di-lari-capannoli.it.html

### 27. Agriturismo Il Bosco
- **id:** `88c6545e-1bd6-470b-b5cd-57332f28e5b3`
- **source:** onboarding
- **slug:** `agriturismo-il-bosco-capannoli`
- **città:** Capannoli
- **indirizzo:** Via del Bosco, 11, 56030 Selvatelle PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-bosco-capannoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10599154398213783663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-bosco-capannoli.it.html

### 28. Agriturismo Podere Chiaromonte farm holiday farmhouse
- **id:** `2e93a008-8cbe-46d9-b7e4-739dad274ad1`
- **source:** onboarding
- **slug:** `agriturismo-podere-chiaromonte-farm-holiday-farm-capannoli`
- **città:** Capannoli
- **indirizzo:** Località La Piaggia, 15, 56036 Forcoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-chiaromonte-farm-holiday-farm-capannoli
- **sito:** http://www.poderechiaromonte.com/
- **Google Maps:** https://maps.google.com/?cid=545898851236830378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-chiaromonte-farm-holiday-farm-capannoli.it.html

### 29. Agriturismo Terra Di Dio Toscanizzazione
- **id:** `c8b80e9b-58ef-404e-b85a-ac17aa1c14eb`
- **source:** onboarding
- **slug:** `agriturismo-terra-di-dio-toscanizzazione-capannoli`
- **città:** Capannoli
- **indirizzo:** S.S. 439 Sarzanese Valdera, Località Bosco, 56033 Capannoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-di-dio-toscanizzazione-capannoli
- **sito:** https://toscanizzazione.com/agroturismo/
- **Google Maps:** https://maps.google.com/?cid=15352241754446375931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-di-dio-toscanizzazione-capannoli.it.html

### 30. Asilo Masi B&B Country House
- **id:** `22a9df33-7be8-42fc-98ba-6f001af00e19`
- **source:** onboarding
- **slug:** `asilo-masi-b-b-country-house-capannoli`
- **città:** Capannoli
- **indirizzo:** Piazza S. Bartolomeo, 4, 56033 Capannoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asilo-masi-b-b-country-house-capannoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4267293234516210023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asilo-masi-b-b-country-house-capannoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
