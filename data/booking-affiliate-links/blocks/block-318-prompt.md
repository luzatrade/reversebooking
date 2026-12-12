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

## Batch 318 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casino del Monaco
- **id:** `11d72cba-4f5d-45e5-b5bf-a0569b98a9ab`
- **source:** onboarding
- **slug:** `b-b-casino-del-monaco-casalvieri`
- **città:** Casalvieri
- **indirizzo:** Via Casino del Monaco, 1, 03034 Casalvieri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casino-del-monaco-casalvieri
- **sito:** https://casinodelmonaco.it/
- **Google Maps:** https://maps.google.com/?cid=7243943272879278993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casino-del-monaco-casalvieri.it.html

### 2. Pistillo
- **id:** `7dda1346-8613-469b-83f0-4d3e383768cc`
- **source:** onboarding
- **slug:** `pistillo-casalvieri`
- **città:** Casalvieri
- **indirizzo:** PistilloCASALVIERI, 03034 Casalvieri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pistillo-casalvieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3838211158576921154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pistillo-casalvieri.it.html

### 3. Antico Borgo Sanda - Lago Maggiore
- **id:** `1c4ca811-7026-4600-9e2e-8c9e57727950`
- **source:** onboarding
- **slug:** `antico-borgo-sanda-lago-maggiore-casalzuigno`
- **città:** Casalzuigno
- **indirizzo:** Via Sanda, 16, 21030 Casalzuigno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-sanda-lago-maggiore-casalzuigno
- **sito:** https://www.borgosanda.com/
- **Google Maps:** https://maps.google.com/?cid=14353411575033468024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-sanda-lago-maggiore-casalzuigno.it.html

### 4. Il Cortile
- **id:** `7884b3ed-d755-4899-822f-ddc8efb30286`
- **source:** onboarding
- **slug:** `il-cortile-casalzuigno`
- **città:** Casalzuigno
- **indirizzo:** Via Liberta', 87, 21030 Casalzuigno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-casalzuigno
- **sito:** http://www.ilcortile.biz/
- **Google Maps:** https://maps.google.com/?cid=8187723605096955057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-casalzuigno.it.html

### 5. casa vacanze Villa Aurora
- **id:** `6ae25613-bb82-4c27-8491-8188f6705b37`
- **source:** onboarding
- **slug:** `casa-vacanze-villa-aurora-casamarciano`
- **città:** Casamarciano
- **indirizzo:** Via Circumvallazione, 64, 80032 Casamarciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-villa-aurora-casamarciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9131111167166623317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-villa-aurora-casamarciano.it.html

### 6. B&B Guarini
- **id:** `bd1d1056-f09e-4fe8-90ab-101d9bda9754`
- **source:** onboarding
- **slug:** `b-b-guarini-casamassima`
- **città:** Casamassima
- **indirizzo:** area residenziale Barialto, via Guarino Guarini, 2, 70010 Casamassima BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-guarini-casamassima
- **sito:** http://bnbguarini.it/
- **Google Maps:** https://maps.google.com/?cid=10377594270844721487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-guarini-casamassima.it.html

### 7. B&B Le Tre Rose
- **id:** `994669f8-da09-4a5d-834f-072e52460e12`
- **source:** onboarding
- **slug:** `b-b-le-tre-rose-casamassima`
- **città:** Casamassima
- **indirizzo:** Via Imbriani, 27, 70010 Casamassima BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tre-rose-casamassima
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9058593575589732811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tre-rose-casamassima.it.html

### 8. Bed and Breakfast Gaia
- **id:** `81fad166-2f11-4a47-9949-9d765aef0196`
- **source:** onboarding
- **slug:** `bed-and-breakfast-gaia-casamassima`
- **città:** Casamassima
- **indirizzo:** Via Cellamare, 59, 70010 Casamassima BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-gaia-casamassima
- **sito:** https://www.airbnb.com/h/bebgaia
- **Google Maps:** https://maps.google.com/?cid=17841748816544415902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-gaia-casamassima.it.html

### 9. Dimore Chialè
- **id:** `9e485317-2c17-442f-abef-08287f3592ec`
- **source:** onboarding
- **slug:** `dimore-chiale-casamassima`
- **città:** Casamassima
- **indirizzo:** Viale Angelo Pende, 44, 70010 Casamassima BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-chiale-casamassima
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16615781452448073331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-chiale-casamassima.it.html

### 10. Hotel Esperia
- **id:** `b9f0da55-4163-4699-b844-961774c0edbe`
- **source:** onboarding
- **slug:** `hotel-esperia-casamassima`
- **città:** Casamassima
- **indirizzo:** Via Giovanni Verga, 18, 70010 Sammichele di Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-esperia-casamassima
- **sito:** http://www.hotel-esperia.it/index_file/bari.htm
- **Google Maps:** https://maps.google.com/?cid=16266054852106499367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-esperia-casamassima.it.html

### 11. Albergo l'Approdo
- **id:** `8585244f-a23e-40bf-bf19-c64ecbc79ece`
- **source:** onboarding
- **slug:** `albergo-l-approdo-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Eddomade, 29, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-l-approdo-casamicciola-terme
- **sito:** http://albergolapprodo.it/
- **Google Maps:** https://maps.google.com/?cid=9174411937430878843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-l-approdo-casamicciola-terme.it.html

### 12. B&B Verde
- **id:** `95ebb019-aa41-4926-85bb-4e6bac1e5718`
- **source:** onboarding
- **slug:** `b-b-verde-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Fundera, 8, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verde-casamicciola-terme
- **sito:** https://bnbverdeischia.com/
- **Google Maps:** https://maps.google.com/?cid=5150764517078686336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verde-casamicciola-terme.it.html

### 13. ELMA Park Hotel Terme & Spa
- **id:** `59b8f620-5cb9-4f38-b931-60d1e22a632e`
- **source:** onboarding
- **slug:** `elma-park-hotel-terme-spa-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Corso Vittorio Emanuele, 57, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elma-park-hotel-terme-spa-casamicciola-terme
- **sito:** https://www.hotelscheck-in.com/hotelelmaischia/it/
- **Google Maps:** https://maps.google.com/?cid=6258744009917290647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elma-park-hotel-terme-spa-casamicciola-terme.it.html

### 14. Excelsior Mare Suites
- **id:** `84109547-33a5-4ddc-af8b-66978a12fd46`
- **source:** onboarding
- **slug:** `excelsior-mare-suites-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Corso Luigi Manzi, 12, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/excelsior-mare-suites-casamicciola-terme
- **sito:** https://www.excelsiormare.it/
- **Google Maps:** https://maps.google.com/?cid=13719646133516097975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/excelsior-mare-suites-casamicciola-terme.it.html

### 15. GRIFO HOTEL CHARME & SPA
- **id:** `5aeeaf33-b39e-4556-931f-a7700078db26`
- **source:** onboarding
- **slug:** `grifo-hotel-charme-spa-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Parnaso dello Spalatriello, 28, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grifo-hotel-charme-spa-casamicciola-terme
- **sito:** http://grifohotel.it/
- **Google Maps:** https://maps.google.com/?cid=1903948457726940037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grifo-hotel-charme-spa-casamicciola-terme.it.html

### 16. Hotel Bel Tramonto
- **id:** `17791859-a7fc-4f76-8291-6f9697f6dded`
- **source:** onboarding
- **slug:** `hotel-bel-tramonto-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Castanito, 124A, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bel-tramonto-casamicciola-terme
- **sito:** http://www.hotelbeltramonto.it/
- **Google Maps:** https://maps.google.com/?cid=14105331007006807281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bel-tramonto-casamicciola-terme.it.html

### 17. Hotel Casa Di Meglio
- **id:** `62aa6ec6-2a00-4df9-8b57-cdae2b208804`
- **source:** onboarding
- **slug:** `hotel-casa-di-meglio-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Corso Vittorio Emanuele, 46, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-di-meglio-casamicciola-terme
- **sito:** http://www.casadimeglio.it/
- **Google Maps:** https://maps.google.com/?cid=9282157859380762338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-di-meglio-casamicciola-terme.it.html

### 18. Hotel e B&b Parco Conte Ischia
- **id:** `91c3d5a4-2308-46b5-b777-a0c1d56d3c25`
- **source:** onboarding
- **slug:** `hotel-e-b-b-parco-conte-ischia-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Eddomade, 42, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-e-b-b-parco-conte-ischia-casamicciola-terme
- **sito:** http://www.parcoconteischia.it/
- **Google Maps:** https://maps.google.com/?cid=11828183463313585850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-e-b-b-parco-conte-ischia-casamicciola-terme.it.html

### 19. Hotel Italia Ischia - Beach hotel
- **id:** `a658740f-301c-4808-bcea-7977f5706eb5`
- **source:** onboarding
- **slug:** `hotel-italia-ischia-beach-hotel-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Salvatore Girardi, 59, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-ischia-beach-hotel-casamicciola-terme
- **sito:** https://www.hotelitaliaischia.com/
- **Google Maps:** https://maps.google.com/?cid=2029904610786369537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-ischia-beach-hotel-casamicciola-terme.it.html

### 20. Hotel La Madonnina
- **id:** `df4bf833-c269-4a03-846a-831bb83db12e`
- **source:** onboarding
- **slug:** `hotel-la-madonnina-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Salvatore Girardi, 8, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-madonnina-casamicciola-terme
- **sito:** http://www.hotellamadonnina.it/
- **Google Maps:** https://maps.google.com/?cid=13037149683598030408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-madonnina-casamicciola-terme.it.html

### 21. Hotel La Maggioressa
- **id:** `dfcc6629-5389-4c60-9218-8f71fb204836`
- **source:** onboarding
- **slug:** `hotel-la-maggioressa-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Giuseppe Garibaldi, 29, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-maggioressa-casamicciola-terme
- **sito:** http://www.hotellamaggioressa.com/it/
- **Google Maps:** https://maps.google.com/?cid=12807084400028340363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-maggioressa-casamicciola-terme.it.html

### 22. Hotel Pensione Monti
- **id:** `c6bc66ef-a433-48e0-ae9f-48e71a830d7e`
- **source:** onboarding
- **slug:** `hotel-pensione-monti-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Calata Sant'Antonio, 7, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pensione-monti-casamicciola-terme
- **sito:** http://www.hotelpensionemonti.com/
- **Google Maps:** https://maps.google.com/?cid=11103578712008256211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pensione-monti-casamicciola-terme.it.html

### 23. Hotel Terme Gran Paradiso
- **id:** `918d54f1-c25f-40b6-8644-1c2932c61b9e`
- **source:** onboarding
- **slug:** `hotel-terme-gran-paradiso-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Principessa Margherita, 20, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-gran-paradiso-casamicciola-terme
- **sito:** https://www.hotelgranparadisoischia.it/
- **Google Maps:** https://maps.google.com/?cid=16832533784739006582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-gran-paradiso-casamicciola-terme.it.html

### 24. Hotel Terme La Pergola & Villa Flavio
- **id:** `b323c09d-599d-4e8a-8911-3b08cc0dc6e2`
- **source:** onboarding
- **slug:** `hotel-terme-la-pergola-villa-flavio-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Casa Mennella, 1, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-la-pergola-villa-flavio-casamicciola-terme
- **sito:** https://www.lapergola-ischia.it/
- **Google Maps:** https://maps.google.com/?cid=11595432236510784067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-la-pergola-villa-flavio-casamicciola-terme.it.html

### 25. Hotel Villa D’Orta
- **id:** `5fc9661f-a3ba-413d-8e6e-67755f0e7870`
- **source:** onboarding
- **slug:** `hotel-villa-d-orta-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Vicinale Castanito, 1, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-d-orta-casamicciola-terme
- **sito:** http://www.hotelvilladorta.it/
- **Google Maps:** https://maps.google.com/?cid=2066998144855616426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-d-orta-casamicciola-terme.it.html

### 26. Hotel Villa Fiorentina
- **id:** `f7fb7120-6f68-4267-bee4-9fbdcf201731`
- **source:** onboarding
- **slug:** `hotel-villa-fiorentina-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Rotaro, 38, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-fiorentina-casamicciola-terme
- **sito:** http://www.villafiorentinaischia.com/
- **Google Maps:** https://maps.google.com/?cid=6491133954512029499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-fiorentina-casamicciola-terme.it.html

### 27. Hotel Villa Ireos
- **id:** `77d08960-a831-47d4-aeec-7bc6b5d8657a`
- **source:** onboarding
- **slug:** `hotel-villa-ireos-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Quercia, 26, 80074 Casamicciola Terme NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ireos-casamicciola-terme
- **sito:** https://www.hotelireosischia.it/
- **Google Maps:** https://maps.google.com/?cid=6582071370214008976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ireos-casamicciola-terme.it.html

### 28. Marina 10 design hotel&SPA
- **id:** `74dcbda5-33b1-4f5f-bc81-8b21e99532af`
- **source:** onboarding
- **slug:** `marina-10-design-hotel-spa-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Piazza Marina, 35, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marina-10-design-hotel-spa-casamicciola-terme
- **sito:** https://www.marina10.it/
- **Google Maps:** https://maps.google.com/?cid=15492619440655086687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marina-10-design-hotel-spa-casamicciola-terme.it.html

### 29. Palazzo Manzi Terme & Spa
- **id:** `74ebd9cd-bce5-461a-baf3-ddcd956a0ee6`
- **source:** onboarding
- **slug:** `palazzo-manzi-terme-spa-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Piazza Bagni di Gurgitello, 4, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-manzi-terme-spa-casamicciola-terme
- **sito:** https://www.palazzomanzi.com/
- **Google Maps:** https://maps.google.com/?cid=1973753724500730072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-manzi-terme-spa-casamicciola-terme.it.html

### 30. Paradise Relais Villa Jantò
- **id:** `e949b586-2bee-4f6a-a748-28f05aab9c8c`
- **source:** onboarding
- **slug:** `paradise-relais-villa-janto-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Grande Sentinella, 32, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradise-relais-villa-janto-casamicciola-terme
- **sito:** http://www.villajanto.com/
- **Google Maps:** https://maps.google.com/?cid=4562734201975294448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradise-relais-villa-janto-casamicciola-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
