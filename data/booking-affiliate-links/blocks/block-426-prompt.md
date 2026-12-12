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

## Batch 426 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Muretto
- **id:** `94251121-1bc8-41ed-a949-a9bfea0971f6`
- **source:** onboarding
- **slug:** `il-muretto-lascari`
- **città:** Lascari
- **indirizzo:** Via S. Chiaramonte, 16, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-muretto-lascari
- **sito:** https://ilmuretto.beddy.io/?lang=it
- **Google Maps:** https://maps.google.com/?cid=16958362581093854986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-muretto-lascari.it.html

### 2. Il Vittoria Lascari
- **id:** `3d48ccba-83ee-423f-a4cb-9b4c2598893a`
- **source:** onboarding
- **slug:** `il-vittoria-lascari-lascari`
- **città:** Lascari
- **indirizzo:** Via Gugliuzza Croce, 34, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vittoria-lascari-lascari
- **sito:** https://apservice.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=454045019168723979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vittoria-lascari-lascari.it.html

### 3. Le Due Sicilie B&B - CIN IT082044C1HCL3FJEB
- **id:** `3e8b2eaf-a2d8-485b-a2a0-d911b66e151a`
- **source:** onboarding
- **slug:** `le-due-sicilie-b-b-cin-it082044c1hcl3fjeb-lascari`
- **città:** Lascari
- **indirizzo:** Via Libertà, 45/47, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-due-sicilie-b-b-cin-it082044c1hcl3fjeb-lascari
- **sito:** http://www.leduesiciliebb.it/
- **Google Maps:** https://maps.google.com/?cid=4723621549794305448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-due-sicilie-b-b-cin-it082044c1hcl3fjeb-lascari.it.html

### 4. Le Dune Bed & Breakfast Lascari
- **id:** `f1ebaec7-8c34-4cb6-ae06-0c4a8cff576a`
- **source:** onboarding
- **slug:** `le-dune-bed-breakfast-lascari-lascari`
- **città:** Lascari
- **indirizzo:** via del mare, C.da Salinelle, 15, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-dune-bed-breakfast-lascari-lascari
- **sito:** https://apservice.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=7964878663046738735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-dune-bed-breakfast-lascari-lascari.it.html

### 5. Regina Stella B&B Lascari
- **id:** `669df59b-90f0-44fe-b3b4-27768022f941`
- **source:** onboarding
- **slug:** `regina-stella-b-b-lascari-lascari`
- **città:** Lascari
- **indirizzo:** Via Libertà, 10, 90010 Lascari PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regina-stella-b-b-lascari-lascari
- **sito:** https://www.reginastella.it/
- **Google Maps:** https://maps.google.com/?cid=7681359849687854784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regina-stella-b-b-lascari-lascari.it.html

### 6. Il Capriolo Felice - Agriturismo
- **id:** `84994b1a-3afd-440e-ac9f-e14285091fa3`
- **source:** onboarding
- **slug:** `il-capriolo-felice-agriturismo-lastebasse`
- **città:** Lastebasse
- **indirizzo:** Via Montepiano, 41, 36040 Lastebasse VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-capriolo-felice-agriturismo-lastebasse
- **sito:** http://www.ilcapriolofelice.it/
- **Google Maps:** https://maps.google.com/?cid=822415369298049212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-capriolo-felice-agriturismo-lastebasse.it.html

### 7. Albergo Bellavista
- **id:** `8a8ef152-cfa4-4c91-8354-3acd7f21c09c`
- **source:** onboarding
- **slug:** `albergo-bellavista-latina`
- **città:** Latina
- **indirizzo:** Via delle Medaglie d'Oro, 7, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bellavista-latina
- **sito:** http://www.gruppoflamini.it/ALBERGO_BELLAVISTA/
- **Google Maps:** https://maps.google.com/?cid=9934550893334928002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bellavista-latina.it.html

### 8. B&B HOTEL Latina
- **id:** `2ace429e-75e9-4cd8-8f4d-61ece2e36765`
- **source:** onboarding
- **slug:** `b-b-hotel-latina-latina`
- **città:** Latina
- **indirizzo:** Via dei Volsini, 30, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-latina-latina
- **sito:** https://www.hotel-bb.com/it/hotel/latina?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=12301773264833065234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-latina-latina.it.html

### 9. Casa Blanca B&B
- **id:** `e8367a28-d8e5-4e82-b545-60bc9b54c626`
- **source:** onboarding
- **slug:** `casa-blanca-b-b-latina`
- **città:** Latina
- **indirizzo:** Strada Riserva Pantano del Monsignore, 12, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-blanca-b-b-latina
- **sito:** https://www.facebook.com/Casablanca.latina/
- **Google Maps:** https://maps.google.com/?cid=9859736792538158786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-blanca-b-b-latina.it.html

### 10. Foro Appio Mansio Hotel
- **id:** `5bb9ff57-306b-40f4-a9bd-27de3b371671`
- **source:** onboarding
- **slug:** `foro-appio-mansio-hotel-latina`
- **città:** Latina
- **indirizzo:** Via Appia Est, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foro-appio-mansio-hotel-latina
- **sito:** http://www.foroappiohotel.it/
- **Google Maps:** https://maps.google.com/?cid=5560569370088932566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foro-appio-mansio-hotel-latina.it.html

### 11. Garden Hotel
- **id:** `8bd408cc-e4b9-4acb-a55c-e3cc9cb11ccc`
- **source:** onboarding
- **slug:** `garden-hotel-latina`
- **città:** Latina
- **indirizzo:** Via del Lido, 129, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-latina
- **sito:** http://www.hotelgardenlatina.it/
- **Google Maps:** https://maps.google.com/?cid=3861492000544283054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-latina.it.html

### 12. Hotel Tirreno
- **id:** `351e5105-b67f-49ea-90ba-3bb479751a6a`
- **source:** onboarding
- **slug:** `hotel-tirreno-latina`
- **città:** Latina
- **indirizzo:** Via Lungomare, 4174, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tirreno-latina
- **sito:** https://www.hoteltirrenolatina.it/
- **Google Maps:** https://maps.google.com/?cid=5349755325510788918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tirreno-latina.it.html

### 13. Il Paradiso
- **id:** `8998158a-cade-4ca2-b688-913c42fbb5c9`
- **source:** onboarding
- **slug:** `il-paradiso-carpineto-romano`
- **città:** Latina
- **indirizzo:** Via Monti Appennini, 27, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paradiso-carpineto-romano
- **sito:** https://www.hotelsitaloweb.com/il-paradiso/
- **Google Maps:** https://maps.google.com/?cid=8056451456241062278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paradiso-carpineto-romano.it.html

### 14. La Tenuta del Passero - Fraz.Le Ferriere
- **id:** `d214da1e-df51-4203-8332-ceb6a46f5bbd`
- **source:** onboarding
- **slug:** `la-tenuta-del-passero-fraz-le-ferriere-latina`
- **città:** Latina
- **indirizzo:** Via Corsira, 2, 04011 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tenuta-del-passero-fraz-le-ferriere-latina
- **sito:** https://latenutadelpassero.top/
- **Google Maps:** https://maps.google.com/?cid=17626486734704153696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tenuta-del-passero-fraz-le-ferriere-latina.it.html

### 15. Park Hotel
- **id:** `b5b1df2e-512a-461f-a784-8d38b36b59aa`
- **source:** onboarding
- **slug:** `park-hotel-latina`
- **città:** Latina
- **indirizzo:** Via dei Monti Lepini, 25, 04100 Latina LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-latina
- **sito:** https://www.parkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5774427147050370111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-latina.it.html

### 16. Hotel Bella Venezia
- **id:** `fe6c26e7-e0df-4c5a-bb5e-80023a3169e8`
- **source:** onboarding
- **slug:** `hotel-bella-venezia-latisana`
- **città:** Latisana
- **indirizzo:** Via del Marinaio, 3, 33053 Latisana UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-venezia-latisana
- **sito:** http://www.hotelbellavenezia.it/
- **Google Maps:** https://maps.google.com/?cid=3045348481021452488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-venezia-latisana.it.html

### 17. Hotel & Ricevimenti Piccolo Paradiso – Latronico
- **id:** `5235b34b-2b8b-49c7-a701-cfbd3922aded`
- **source:** onboarding
- **slug:** `hotel-ricevimenti-piccolo-paradiso-latronico-latronico`
- **città:** Latronico
- **indirizzo:** Contrada Torre, KM 17,470, 85043 Latronico PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ricevimenti-piccolo-paradiso-latronico-latronico
- **sito:** https://www.piccoloparadisohotel.com/
- **Google Maps:** https://maps.google.com/?cid=3318437620537019696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ricevimenti-piccolo-paradiso-latronico-latronico.it.html

### 18. La casa di Gio
- **id:** `35a7368d-2cf4-4d54-9396-1e0e114b7cbc`
- **source:** onboarding
- **slug:** `la-casa-di-gio-laurenzana`
- **città:** Laurenzana
- **indirizzo:** Contrada Braida, SNC, 85014 Laurenzana PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-gio-laurenzana
- **sito:** https://lacasadigio.it/
- **Google Maps:** https://maps.google.com/?cid=31198786468833472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-gio-laurenzana.it.html

### 19. Agriturismo Casa Matilde
- **id:** `6a9f46e1-fdb3-4156-b28e-0bdd19eac264`
- **source:** onboarding
- **slug:** `agriturismo-casa-matilde-lauriano`
- **città:** Lauriano
- **indirizzo:** Via Giacomo Leopardi, 1, 10020 Lauriano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-matilde-lauriano
- **sito:** https://www.agriturismocasamatilde.it/
- **Google Maps:** https://maps.google.com/?cid=18317077959192314799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-matilde-lauriano.it.html

### 20. La Terrazza di Laurino
- **id:** `7d481515-6752-40cb-a24d-e39c121fd885`
- **source:** onboarding
- **slug:** `la-terrazza-di-laurino-laurino`
- **città:** Laurino
- **indirizzo:** Via Pescorubino, 84057 Laurino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-laurino-laurino
- **sito:** https://www.facebook.com/PinoNeseJoe/?locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=18119055338878509672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-laurino-laurino.it.html

### 21. Guar Country Resort
- **id:** `57a299be-6fe2-43c8-8a51-f504c5c47b05`
- **source:** onboarding
- **slug:** `guar-country-resort-ausonia`
- **città:** Lauro
- **indirizzo:** Via Madonna dei Pozzi, 81037 Lauro CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guar-country-resort-ausonia
- **sito:** https://sardait.cyou/guar-country-resort-2j8w8b
- **Google Maps:** https://maps.google.com/?cid=9083887954534555127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guar-country-resort-ausonia.it.html

### 22. Blu Hotel
- **id:** `7c750e3a-e215-44c0-8f5c-7fc03a889901`
- **source:** onboarding
- **slug:** `blu-hotel-lavagna`
- **città:** Lavagna
- **indirizzo:** Via dei Devoto, 149, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-hotel-lavagna
- **sito:** http://www.bluhotellavagna.it/
- **Google Maps:** https://maps.google.com/?cid=4842614491653893648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-hotel-lavagna.it.html

### 23. Hotel & Trattoria Le Caravelle
- **id:** `e1317d0d-f195-468d-b33e-a8cc2aee0424`
- **source:** onboarding
- **slug:** `hotel-trattoria-le-caravelle-lavagna`
- **città:** Lavagna
- **indirizzo:** Via Como, 31, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trattoria-le-caravelle-lavagna
- **sito:** https://www.instagram.com/hoteletrattorialecaravelle/
- **Google Maps:** https://maps.google.com/?cid=14074871996841439269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trattoria-le-caravelle-lavagna.it.html

### 24. Hotel Alba
- **id:** `284e3771-9476-4e3c-8f3d-188db064ad42`
- **source:** onboarding
- **slug:** `hotel-alba-lavagna`
- **città:** Lavagna
- **indirizzo:** Via Giacomo Matteotti, 36, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alba-lavagna
- **sito:** https://www.hotelalbalavagna.com/
- **Google Maps:** https://maps.google.com/?cid=454428702560717771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alba-lavagna.it.html

### 25. Hotel Ancora Riviera
- **id:** `99bffc2d-a518-447a-8932-56b40b64da62`
- **source:** onboarding
- **slug:** `hotel-ancora-riviera-lavagna`
- **città:** Lavagna
- **indirizzo:** Via dei Devoto, 81, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ancora-riviera-lavagna
- **sito:** http://www.hotelancorariviera.com/
- **Google Maps:** https://maps.google.com/?cid=8276290165447086819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ancora-riviera-lavagna.it.html

### 26. Hotel Miramare
- **id:** `79a998f9-166c-449c-9d43-7f1d66439e94`
- **source:** onboarding
- **slug:** `hotel-miramare-lavagna`
- **città:** Lavagna
- **indirizzo:** Piazza Vittorio Veneto, 20, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-lavagna
- **sito:** https://www.hotelmiramarelavagna.com/it/index.html
- **Google Maps:** https://maps.google.com/?cid=8284641312081167761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-lavagna.it.html

### 27. Hotel Sud Est
- **id:** `d054a3b3-2325-4a3c-bcbc-05c767e2e683`
- **source:** onboarding
- **slug:** `hotel-sud-est-lavagna`
- **città:** Lavagna
- **indirizzo:** Via Gaetano Previati, 200, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sud-est-lavagna
- **sito:** https://www.albergosudest.it/
- **Google Maps:** https://maps.google.com/?cid=7691106524946797163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sud-est-lavagna.it.html

### 28. Hotel Valentino
- **id:** `e8d394e8-35d8-4c81-83ab-9fed1c9e5aba`
- **source:** onboarding
- **slug:** `hotel-valentino-lavagna`
- **città:** Lavagna
- **indirizzo:** Via Aurelia, 793/A, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valentino-lavagna
- **sito:** http://www.albergovalentino.it/
- **Google Maps:** https://maps.google.com/?cid=3476675131714312149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valentino-lavagna.it.html

### 29. Tigullio
- **id:** `05b51c5f-255a-43a9-a39e-42dc059d04d9`
- **source:** onboarding
- **slug:** `tigullio-lavagna`
- **città:** Lavagna
- **indirizzo:** Via Giacomo Matteotti, 1, 16033 Lavagna GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tigullio-lavagna
- **sito:** http://www.hoteltigullio.com/
- **Google Maps:** https://maps.google.com/?cid=7575825802778941251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tigullio-lavagna.it.html

### 30. Alloggio VR est
- **id:** `2b79a627-558b-45ab-a6f5-8172c5d9477a`
- **source:** onboarding
- **slug:** `alloggio-vr-est-lavagno`
- **città:** Lavagno
- **indirizzo:** Via Mazzacanà, 5, 37030 Lavagno VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-vr-est-lavagno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=62365491198835516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-vr-est-lavagno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
