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

## Batch 604 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Olimpo - Sila Hotel
- **id:** `fe669bfe-85c3-4312-9fe3-e17598ea9774`
- **source:** onboarding
- **slug:** `olimpo-sila-hotel-taverna`
- **città:** Taverna
- **indirizzo:** SS179dir, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olimpo-sila-hotel-taverna
- **sito:** https://www.olimposilahotel.com/
- **Google Maps:** https://maps.google.com/?cid=13325031540926528947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olimpo-sila-hotel-taverna.it.html

### 2. Parco dei Pini - Sila Wellness Hotel
- **id:** `7deba840-fbd3-4255-8005-263ea6f823a9`
- **source:** onboarding
- **slug:** `parco-dei-pini-sila-wellness-hotel-taverna`
- **città:** Taverna
- **indirizzo:** Viale Eugenio Mancuso, 56, 88055 Taverna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-dei-pini-sila-wellness-hotel-taverna
- **sito:** http://parcodeipinihotel.com/
- **Google Maps:** https://maps.google.com/?cid=4944367830759928294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-dei-pini-sila-wellness-hotel-taverna.it.html

### 3. Al cervo tra i laghi CIN: IT013222C1GHPFPIJH
- **id:** `0109f394-e62d-4ed3-8210-b8de0ff0e0d5`
- **source:** onboarding
- **slug:** `al-cervo-tra-i-laghi-cin-it013222c1ghpfpijh-tavernerio`
- **città:** Tavernerio
- **indirizzo:** Via Giorgio Morandi, 5 All’incrocio con, Via per Montorfano, 22038 Tavernerio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-cervo-tra-i-laghi-cin-it013222c1ghpfpijh-tavernerio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2709486094693621022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-cervo-tra-i-laghi-cin-it013222c1ghpfpijh-tavernerio.it.html

### 4. Cucina Delle Agridee - Azienda Agricola
- **id:** `c08f9043-b7bb-435c-bdee-e94efdab5438`
- **source:** onboarding
- **slug:** `cucina-delle-agridee-azienda-agricola-tavernerio`
- **città:** Tavernerio
- **indirizzo:** Via Urago, 13b, 22038 Tavernerio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cucina-delle-agridee-azienda-agricola-tavernerio
- **sito:** http://www.cucinadelleidee.it/
- **Google Maps:** https://maps.google.com/?cid=9407890494431218877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cucina-delle-agridee-azienda-agricola-tavernerio.it.html

### 5. Residence Campo Rotondo
- **id:** `764b7149-feeb-4436-868e-5bb05e12f593`
- **source:** onboarding
- **slug:** `residence-campo-rotondo-tavernerio`
- **città:** Tavernerio
- **indirizzo:** Via Provinciale, 84, 22038 Tavernerio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-campo-rotondo-tavernerio
- **sito:** http://residencecamporotondo.com/
- **Google Maps:** https://maps.google.com/?cid=17661817299578329664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-campo-rotondo-tavernerio.it.html

### 6. Villa Cuore
- **id:** `4c6518b0-355e-44ef-97de-413ca942415e`
- **source:** onboarding
- **slug:** `villa-cuore-tavernerio`
- **città:** Tavernerio
- **indirizzo:** Via ai Monti, 2, 22038 Tavernerio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cuore-tavernerio
- **sito:** http://www.villacuore.it/
- **Google Maps:** https://maps.google.com/?cid=17344775330178345021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cuore-tavernerio.it.html

### 7. Villaghira
- **id:** `ffe6dd6b-9b79-484a-838a-091c70a778f6`
- **source:** onboarding
- **slug:** `villaghira-tavernerio`
- **città:** Tavernerio
- **indirizzo:** Via Aldo Moro, 3, 22038 Tavernerio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaghira-tavernerio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2392415932595960086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaghira-tavernerio.it.html

### 8. Albergo Vittoria 3 stelle
- **id:** `8aff1b8c-f2a8-45f7-8d24-32bc220ab7ea`
- **source:** onboarding
- **slug:** `albergo-vittoria-3-stelle-taviano`
- **città:** Taviano
- **indirizzo:** Piazza San Martino, 11, 73057 Taviano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-vittoria-3-stelle-taviano
- **sito:** http://www.albergovittoriataviano.it/
- **Google Maps:** https://maps.google.com/?cid=6509902513192700696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-vittoria-3-stelle-taviano.it.html

### 9. B&B Casa del Corso
- **id:** `70f7456b-8482-4af9-aa46-65e641f34d3e`
- **source:** onboarding
- **slug:** `b-b-casa-del-corso-taviano`
- **città:** Taviano
- **indirizzo:** Corso Vittorio Emanuele II, 28, 73057 Taviano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-corso-taviano
- **sito:** http://www.casadelcorso.com/
- **Google Maps:** https://maps.google.com/?cid=18223343640761301813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-corso-taviano.it.html

### 10. Lux b&b taviano
- **id:** `6f80ffdb-9ac7-444c-bbe7-67f1d3b9747b`
- **source:** onboarding
- **slug:** `lux-b-b-taviano-taviano`
- **città:** Taviano
- **indirizzo:** Via Acaia, 3, 73057 Taviano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lux-b-b-taviano-taviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5251708452885957021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lux-b-b-taviano-taviano.it.html

### 11. Le Terrazze Di Tavigliano
- **id:** `1dad4d9b-2ad3-4e9b-9f4e-94daa17cea65`
- **source:** onboarding
- **slug:** `le-terrazze-di-tavigliano-tavigliano`
- **città:** Tavigliano
- **indirizzo:** Via Ingegnere, VIa Italo Meliga, 2, 13811 Tavigliano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-di-tavigliano-tavigliano
- **sito:** https://bbtavigliano.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=994088727125186225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-di-tavigliano-tavigliano.it.html

### 12. B&B Il Mercantello
- **id:** `0c391b8a-e74b-4892-a730-819e711eb54f`
- **source:** onboarding
- **slug:** `b-b-il-mercantello-teana`
- **città:** Teana
- **indirizzo:** via Antonio Lauria, 85032 Teana PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mercantello-teana
- **sito:** http://www.ilmercantello.it/
- **Google Maps:** https://maps.google.com/?cid=18428304567579912434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mercantello-teana.it.html

### 13. B&B La Cannalia
- **id:** `6a2a71fb-da6e-4cdf-ab3b-1bc57dd1c35a`
- **source:** onboarding
- **slug:** `b-b-la-cannalia-teana`
- **città:** Teana
- **indirizzo:** CONTRADA CANNALIA, 85032 Teana PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cannalia-teana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4902983491242239198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cannalia-teana.it.html

### 14. B&B La casa di Anna
- **id:** `abc7e98c-ea7d-4a5b-882f-434acae6d3a7`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-anna-teano`
- **città:** Teano
- **indirizzo:** Via Nicola Gigli, 81057 Teano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-anna-teano
- **sito:** https://checkcalendar.eu/bb-la-casa-di-anna-teano
- **Google Maps:** https://maps.google.com/?cid=8519465152564760637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-anna-teano.it.html

### 15. i Cacciagalli - Wine Resort
- **id:** `1ac39e80-eb2a-4a63-bb94-a974b8669166`
- **source:** onboarding
- **slug:** `i-cacciagalli-wine-resort-teano`
- **città:** Teano
- **indirizzo:** SP91, 81057 Teano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-cacciagalli-wine-resort-teano
- **sito:** http://www.icacciagalli.it/
- **Google Maps:** https://maps.google.com/?cid=9033282088224080537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-cacciagalli-wine-resort-teano.it.html

### 16. Il Moro Bianco
- **id:** `772f8e1d-8256-4af6-8afd-1ff549fde570`
- **source:** onboarding
- **slug:** `il-moro-bianco-teano`
- **città:** Teano
- **indirizzo:** Via Cavone, 6, 81057 Teano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-moro-bianco-teano
- **sito:** http://www.ilmorobianco.it/
- **Google Maps:** https://maps.google.com/?cid=16576913001705982137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-moro-bianco-teano.it.html

### 17. Affittacamere Le Querce
- **id:** `72a02c3b-d41d-453c-8945-44b4847f1910`
- **source:** onboarding
- **slug:** `affittacamere-le-querce-brienza`
- **città:** Teggiano
- **indirizzo:** Via Querce, 43, 84039 Teggiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-querce-brienza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=140400173215324281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-querce-brienza.it.html

### 18. Hotel Antichi Feudi Dimora d'Epoca
- **id:** `777d5c3f-c6b0-4577-abd2-5993f515f26a`
- **source:** onboarding
- **slug:** `hotel-antichi-feudi-dimora-d-epoca-teggiano`
- **città:** Teggiano
- **indirizzo:** Str. S. Francesco, 2, 84039 Teggiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antichi-feudi-dimora-d-epoca-teggiano
- **sito:** http://www.antichifeudi.com/
- **Google Maps:** https://maps.google.com/?cid=11515929150233052141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antichi-feudi-dimora-d-epoca-teggiano.it.html

### 19. Combolo Hotel e Ristorante
- **id:** `f14f8366-19ea-47f0-b7ae-27a84c2142a0`
- **source:** onboarding
- **slug:** `combolo-hotel-e-ristorante-teglio`
- **città:** Teglio
- **indirizzo:** Via Roma, 5, 23036 Teglio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/combolo-hotel-e-ristorante-teglio
- **sito:** https://www.hotelcombolo.it/%20www.ristorantecombolo.it
- **Google Maps:** https://maps.google.com/?cid=10258132230695298922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/combolo-hotel-e-ristorante-teglio.it.html

### 20. Hotel Miravalle
- **id:** `bab1c14b-608a-4ca7-b1d3-377e5554bbdc`
- **source:** onboarding
- **slug:** `hotel-miravalle-teglio`
- **città:** Teglio
- **indirizzo:** Via Roma, 70, 23036 Teglio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miravalle-teglio
- **sito:** http://www.albergomiravalle.it/
- **Google Maps:** https://maps.google.com/?cid=14260559987998537852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miravalle-teglio.it.html

### 21. Hotel Ristorante Bellavista Teglio
- **id:** `ea5fd0cf-4bb5-44c6-8649-9d9dbe073cd7`
- **source:** onboarding
- **slug:** `hotel-ristorante-bellavista-teglio-teglio`
- **città:** Teglio
- **indirizzo:** Via Roma, 32, 23036 Teglio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bellavista-teglio-teglio
- **sito:** http://www.hotelbellavistateglio.it/
- **Google Maps:** https://maps.google.com/?cid=11339915874862489475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bellavista-teglio-teglio.it.html

### 22. Hotel Ristorante Residence La Rosa
- **id:** `20c14cff-b66f-48c7-a351-2e93f878dd5f`
- **source:** onboarding
- **slug:** `hotel-ristorante-residence-la-rosa-teglio`
- **città:** Teglio
- **indirizzo:** Via Fratelli Lazzaroni, 9, 23036 Teglio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-residence-la-rosa-teglio
- **sito:** http://www.hotellarosateglio.it/
- **Google Maps:** https://maps.google.com/?cid=12464885166290547361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-residence-la-rosa-teglio.it.html

### 23. IL POSTO AL SOLE B&B e FORESTERIA LOMBARDA
- **id:** `d076bd0c-bc1b-40fc-abd2-18b3f66829c2`
- **source:** onboarding
- **slug:** `il-posto-al-sole-b-b-e-foresteria-lombarda-teglio`
- **città:** Teglio
- **indirizzo:** Via Somasassa, 31, 23036 Teglio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-posto-al-sole-b-b-e-foresteria-lombarda-teglio
- **sito:** https://www.ilpostoalsolevaltellina.com/
- **Google Maps:** https://maps.google.com/?cid=2019416723453919127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-posto-al-sole-b-b-e-foresteria-lombarda-teglio.it.html

### 24. Choco B&B - Amnesia Experience
- **id:** `69eb9cad-b27f-46f1-8edd-035d2481c7d8`
- **source:** onboarding
- **slug:** `choco-b-b-amnesia-experience-telese-terme`
- **città:** Telese Terme
- **indirizzo:** Via Fausto Coppi, 16D, 82037 Telese Terme BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/choco-b-b-amnesia-experience-telese-terme
- **sito:** https://amnesiaexperience.it/
- **Google Maps:** https://maps.google.com/?cid=593552758093235899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/choco-b-b-amnesia-experience-telese-terme.it.html

### 25. Grand Hotel Telese
- **id:** `186f0b64-def1-4a59-9417-0bc69dc7a13d`
- **source:** onboarding
- **slug:** `grand-hotel-telese-telese-terme`
- **città:** Telese Terme
- **indirizzo:** Strada Provinciale 15, 1 82037 Telese Terme, 82037 09:00 - 17:00Telese BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-telese-telese-terme
- **sito:** http://www.grandhoteltelese.it/
- **Google Maps:** https://maps.google.com/?cid=12444709891239516749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-telese-telese-terme.it.html

### 26. Lvna Telesja B&b Hotel
- **id:** `d026498d-9e85-4c44-b933-a12cdff93ec7`
- **source:** onboarding
- **slug:** `lvna-telesja-b-b-hotel-telese-terme`
- **città:** Telese Terme
- **indirizzo:** Via T. Tasso, 13, 82037 Telese Terme BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvna-telesja-b-b-hotel-telese-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9974840694877714849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvna-telesja-b-b-hotel-telese-terme.it.html

### 27. Il Leone d’Oro - Hotel
- **id:** `c2ef9401-1d8a-44f0-833c-d3291cfbe929`
- **source:** onboarding
- **slug:** `il-leone-d-oro-hotel-telgate`
- **città:** Telgate
- **indirizzo:** Via Dante, 17, 24060 Telgate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-leone-d-oro-hotel-telgate
- **sito:** http://leonedoro.eu/
- **Google Maps:** https://maps.google.com/?cid=13110267991444945579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-leone-d-oro-hotel-telgate.it.html

### 28. Agriturismo Bed Breakfast Tanca Taroni
- **id:** `034c341b-5375-4daa-a624-4d4e8fea4c6e`
- **source:** onboarding
- **slug:** `agriturismo-bed-breakfast-tanca-taroni-telti`
- **città:** Telti
- **indirizzo:** località S. Bachisio, 07020 Telti OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bed-breakfast-tanca-taroni-telti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2474329895199252612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bed-breakfast-tanca-taroni-telti.it.html

### 29. B&B Al Portico
- **id:** `6d3c88f4-b428-419b-9b7c-0a4c6c0ca5e3`
- **source:** onboarding
- **slug:** `b-b-al-portico-telve`
- **città:** Telve
- **indirizzo:** Piazza Maggiore, 12, 38050 Telve TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-portico-telve
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15348369404286269971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-portico-telve.it.html

### 30. B&B Alpentor - Porta delle Alpi
- **id:** `df04f37f-1e97-4bd3-b96c-e54b57d19dcc`
- **source:** onboarding
- **slug:** `b-b-alpentor-porta-delle-alpi-telve`
- **città:** Telve
- **indirizzo:** Vicolo Valletta, 13, 38050 Telve TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alpentor-porta-delle-alpi-telve
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5115304089334738356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alpentor-porta-delle-alpi-telve.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
