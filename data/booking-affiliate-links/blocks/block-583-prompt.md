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

## Batch 583 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Locandiera
- **id:** `48ee575e-305b-474e-9c19-8ef09e0a25a6`
- **source:** onboarding
- **slug:** `la-locandiera-scilla`
- **città:** Scilla
- **indirizzo:** Via Prof. Giuseppe Zagari, 34, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locandiera-scilla
- **sito:** http://www.lalocandiera.org/
- **Google Maps:** https://maps.google.com/?cid=4665937530782746096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locandiera-scilla.it.html

### 2. Sea Side Home
- **id:** `2c9063f5-4782-4d63-ae25-0e8f371c833b`
- **source:** onboarding
- **slug:** `sea-side-home-scilla`
- **città:** Scilla
- **indirizzo:** Via Prof. Giuseppe Zagari, 44, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-side-home-scilla
- **sito:** https://alanlovestotravel.eu/sea-side-home-italy
- **Google Maps:** https://maps.google.com/?cid=7258880930437140559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-side-home-scilla.it.html

### 3. Sunset bistrot hotel le sirene
- **id:** `0e0b3d1d-3a89-48d9-9bc9-7c01151e2ab3`
- **source:** onboarding
- **slug:** `sunset-bistrot-hotel-le-sirene-scilla`
- **città:** Scilla
- **indirizzo:** Via Cristoforo Colombo, 34, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunset-bistrot-hotel-le-sirene-scilla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16085861950320127439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunset-bistrot-hotel-le-sirene-scilla.it.html

### 4. AZIENDA AGRICOLA ROCCA DI MEZZOGIORNO
- **id:** `21fd2de4-a870-408a-99cd-b375c5464683`
- **source:** onboarding
- **slug:** `azienda-agricola-rocca-di-mezzogiorno-scillato`
- **città:** Scillato
- **indirizzo:** Contrada, 90020 Scillato PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-rocca-di-mezzogiorno-scillato
- **sito:** http://www.roccadimezzogiorno.it/
- **Google Maps:** https://maps.google.com/?cid=8804123131227430907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-rocca-di-mezzogiorno-scillato.it.html

### 5. Da Carlo
- **id:** `79d23be4-7cba-42d3-8b99-4a648e52186d`
- **source:** onboarding
- **slug:** `da-carlo-scillato`
- **città:** Scillato
- **indirizzo:** Via Luigi Pirandello, 18, 90020 Scillato PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-carlo-scillato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5089621843953343376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-carlo-scillato.it.html

### 6. B&B Il Quadrifoglio
- **id:** `f4e579d1-b9ae-4ef5-9c0a-9ef13125a2f1`
- **source:** onboarding
- **slug:** `b-b-il-quadrifoglio-sciolze`
- **città:** Sciolze
- **indirizzo:** Regione Montariolo, 24, 10090 Sciolze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-quadrifoglio-sciolze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11267584966078998579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-quadrifoglio-sciolze.it.html

### 7. Il Bricco B&B
- **id:** `2728acac-0946-48e7-8186-2c1397427f8e`
- **source:** onboarding
- **slug:** `il-bricco-b-b-sciolze`
- **città:** Sciolze
- **indirizzo:** Bricco Ornesio, 10090 Sciolze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bricco-b-b-sciolze
- **sito:** http://www.ilbricco.it/
- **Google Maps:** https://maps.google.com/?cid=10478106510644243650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bricco-b-b-sciolze.it.html

### 8. Paladino
- **id:** `6ea6671a-092d-4fcb-91b8-442eabc48212`
- **source:** onboarding
- **slug:** `paladino-albugnano`
- **città:** Sciolze
- **indirizzo:** Via General Sachero, 9, 10090 Sciolze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paladino-albugnano
- **sito:** https://locandadellemarionette.it/
- **Google Maps:** https://maps.google.com/?cid=18168221174897029601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paladino-albugnano.it.html

### 9. Agriturismo La Montagna
- **id:** `113c125c-a483-4afc-a296-a25865e294b7`
- **source:** onboarding
- **slug:** `agriturismo-la-montagna-scisciano`
- **città:** Scisciano
- **indirizzo:** Via Rossi, 60, 80030 Scisciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-montagna-scisciano
- **sito:** https://www.facebook.com/agriturismolamontagna/
- **Google Maps:** https://maps.google.com/?cid=11477638398199969181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-montagna-scisciano.it.html

### 10. Le Case di Cardellino - AgriSpa
- **id:** `e7d29ad5-84a2-48b6-9aeb-5b665ddb56e6`
- **source:** onboarding
- **slug:** `le-case-di-cardellino-agrispa-sclafani-bagni`
- **città:** Sclafani Bagni
- **indirizzo:** Statale SS 120, KM 18+700, 90020 Sclafani Bagni PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-case-di-cardellino-agrispa-sclafani-bagni
- **sito:** http://www.lecasedicardellino.it/
- **Google Maps:** https://maps.google.com/?cid=13077301630902345794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-case-di-cardellino-agrispa-sclafani-bagni.it.html

### 11. Porta Soprana luxury guest House & spa
- **id:** `f88d7c7f-232b-456d-ae3b-43474f70caf6`
- **source:** onboarding
- **slug:** `porta-soprana-luxury-guest-house-spa-sclafani-bagni`
- **città:** Sclafani Bagni
- **indirizzo:** Via Regina Elena, 19, 90020 Sclafani Bagni PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-soprana-luxury-guest-house-spa-sclafani-bagni
- **sito:** https://www.porta-soprana.com/
- **Google Maps:** https://maps.google.com/?cid=937658181022136849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-soprana-luxury-guest-house-spa-sclafani-bagni.it.html

### 12. Campeggio ai Dinelli
- **id:** `e1cbec19-06e6-4c27-83e5-7af430aaddd2`
- **source:** onboarding
- **slug:** `campeggio-ai-dinelli-scopa`
- **città:** Scopa
- **indirizzo:** Via Varallo, 51, 13027 Scopa VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-ai-dinelli-scopa
- **sito:** https://www.campeggiodinelli.com/
- **Google Maps:** https://maps.google.com/?cid=821521983397069917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-ai-dinelli-scopa.it.html

### 13. Al Cantuccio
- **id:** `f63606cd-92fa-4da8-a3e0-282de6f0afc2`
- **source:** onboarding
- **slug:** `al-cantuccio-scopello`
- **città:** Scopello
- **indirizzo:** Via Statale, 17, 13028 Scopello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-cantuccio-scopello
- **sito:** http://www.residencealcantuccio.com/
- **Google Maps:** https://maps.google.com/?cid=10762570146927220038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-cantuccio-scopello.it.html

### 14. Albergo Rosetta
- **id:** `c2a992d6-aabd-4d4c-964f-8d8a0584d820`
- **source:** onboarding
- **slug:** `albergo-rosetta-scopello`
- **città:** Scopello
- **indirizzo:** Via Statale, 24, 13028 Scopello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rosetta-scopello
- **sito:** http://www.albergorosetta.eu/
- **Google Maps:** https://maps.google.com/?cid=4942804057328038076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rosetta-scopello.it.html

### 15. ManuEbbasta
- **id:** `c3cfd41a-d160-4dee-8664-c47c3f7baaf6`
- **source:** onboarding
- **slug:** `manuebbasta-scopello`
- **città:** Scopello
- **indirizzo:** Via Seggiovie, 24, 13028 Scopello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manuebbasta-scopello
- **sito:** http://www.manuebbasta.com/
- **Google Maps:** https://maps.google.com/?cid=1914327357539797170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manuebbasta-scopello.it.html

### 16. Hotel Aquila noleggio e-bike
- **id:** `e1456ab6-c879-4bd6-ac6a-f051e13040dc`
- **source:** onboarding
- **slug:** `hotel-aquila-noleggio-e-bike-scoppito`
- **città:** Scoppito
- **indirizzo:** V. Roma, 208, 67019 Scoppito AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aquila-noleggio-e-bike-scoppito
- **sito:** https://sites.google.com/view/ebikescoppito/home-page
- **Google Maps:** https://maps.google.com/?cid=2233503539753100977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aquila-noleggio-e-bike-scoppito.it.html

### 17. Serenity House di Valeria Favara
- **id:** `80d316a0-8e94-4a05-8588-3f5118efb5a8`
- **source:** onboarding
- **slug:** `serenity-house-di-valeria-favara-francofonte`
- **città:** Scordia
- **indirizzo:** SP197, 95048 Scordia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serenity-house-di-valeria-favara-francofonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6380210641718212814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serenity-house-di-valeria-favara-francofonte.it.html

### 18. B&B Francesca
- **id:** `fac5e571-7796-4559-8f59-e0fd4871d45f`
- **source:** onboarding
- **slug:** `b-b-francesca-scorrano`
- **città:** Scorrano
- **indirizzo:** Vico Malvicina 2 Via Malvicina ,66 ( di fronte, 73020 Scorrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-francesca-scorrano
- **sito:** https://infobebfrancesca.wixsite.com/bebfrancesca
- **Google Maps:** https://maps.google.com/?cid=13551385767194374194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-francesca-scorrano.it.html

### 19. B&B Li Curti
- **id:** `88552be8-ce0c-40ba-91cd-71ab72af95fe`
- **source:** onboarding
- **slug:** `b-b-li-curti-scorrano`
- **città:** Scorrano
- **indirizzo:** Via Madonna della Luce, 9, 73020 Scorrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-li-curti-scorrano
- **sito:** https://hotelsit.cyou/li-curti-cckho2
- **Google Maps:** https://maps.google.com/?cid=13791210136626560335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-li-curti-scorrano.it.html

### 20. Luci del Salento Guest House
- **id:** `c1eaa7e4-ec8d-4565-abb0-ffea9c00d578`
- **source:** onboarding
- **slug:** `luci-del-salento-guest-house-scorrano`
- **città:** Scorrano
- **indirizzo:** Via Giuseppina Delli Ponti, 73, 73020 Scorrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luci-del-salento-guest-house-scorrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6059080659642106309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luci-del-salento-guest-house-scorrano.it.html

### 21. B & B CASALE FREZZINI
- **id:** `40cdc5f4-058f-4055-ad5d-6deeb5c52f94`
- **source:** onboarding
- **slug:** `b-b-casale-frezzini-arsoli`
- **città:** Scurcola Marsicana
- **indirizzo:** CONTRADA COLLI, N 6, 67068 Scurcola Marsicana AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casale-frezzini-arsoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8914505455704840374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casale-frezzini-arsoli.it.html

### 22. B&B Sole e Luna
- **id:** `5a660c1d-e10d-4811-9244-5ebb4619928a`
- **source:** onboarding
- **slug:** `b-b-sole-e-luna-borgorose`
- **città:** Scurcola Marsicana
- **indirizzo:** Via Aranoria, 15, 67068 Scurcola Marsicana AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sole-e-luna-borgorose
- **sito:** https://bandbsoleluna.it/
- **Google Maps:** https://maps.google.com/?cid=11448129570806821563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sole-e-luna-borgorose.it.html

### 23. B&B Le Soleil
- **id:** `ecb3f770-273f-459d-bc41-6d91fa252bc5`
- **source:** onboarding
- **slug:** `b-b-le-soleil-scurelle`
- **città:** Scurelle
- **indirizzo:** B&B le soleil, Via Alcide Degasperi, 1, 38050 Scurelle TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-soleil-scurelle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11998763959043820585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-soleil-scurelle.it.html

### 24. B&B Catedda
- **id:** `4297972f-15af-4533-94a1-c868c2368479`
- **source:** onboarding
- **slug:** `b-b-catedda-sedilo`
- **città:** Sedilo
- **indirizzo:** Via S. Pietro, 46, 09076 Sedilo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-catedda-sedilo
- **sito:** https://amalfit.cyou/catedda-villa-6hlywq
- **Google Maps:** https://maps.google.com/?cid=17391843544532181731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-catedda-sedilo.it.html

### 25. Binzas Betzas Agriturismo
- **id:** `73ace700-931d-40a7-a761-9850b771c17e`
- **source:** onboarding
- **slug:** `binzas-betzas-agriturismo-sedilo`
- **città:** Sedilo
- **indirizzo:** Via Marconi, 16, 09076 Sedilo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/binzas-betzas-agriturismo-sedilo
- **sito:** https://binzas-betzas-agriturismo.italiatrip.top/
- **Google Maps:** https://maps.google.com/?cid=16383465269767144734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/binzas-betzas-agriturismo-sedilo.it.html

### 26. Agriturismo Sa Sughereta
- **id:** `fa0fa351-8309-4c8d-b567-d877efd395e9`
- **source:** onboarding
- **slug:** `agriturismo-sa-sughereta-sedini`
- **città:** Sedini
- **indirizzo:** Strada Statale 134 di Castel Sardo, Castelsardo, 07035 Sedini SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-sughereta-sedini
- **sito:** https://agriturismosasughereta.it/
- **Google Maps:** https://maps.google.com/?cid=12583354249821711815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-sughereta-sedini.it.html

### 27. B&B Domus De Janas
- **id:** `a41ced13-d030-4015-b11a-15190668c9f1`
- **source:** onboarding
- **slug:** `b-b-domus-de-janas-sedini`
- **città:** Sedini
- **indirizzo:** Via Vittorio Emanuele, 72, 07035 Sedini SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-de-janas-sedini
- **sito:** http://bnbdomusdejanas.com/
- **Google Maps:** https://maps.google.com/?cid=4511992294636618612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-de-janas-sedini.it.html

### 28. Il Vecchio Casale
- **id:** `e50b87cc-cb3e-4d92-afee-5694185b65de`
- **source:** onboarding
- **slug:** `il-vecchio-casale-sedini`
- **città:** Sedini
- **indirizzo:** Regione l'Ena di Preddi Larentu, 44, 07035 Sedini SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-casale-sedini
- **sito:** http://ilvecchiocasalebnb.com/
- **Google Maps:** https://maps.google.com/?cid=8575343114240504653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-casale-sedini.it.html

### 29. B&B da Isa di Pesenti Isabella
- **id:** `c28a89ac-3aac-4380-b99f-4dff7658f522`
- **source:** onboarding
- **slug:** `b-b-da-isa-di-pesenti-isabella-sedrina`
- **città:** Sedrina
- **indirizzo:** Via Roma, 87/A, 24010 Sedrina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-isa-di-pesenti-isabella-sedrina
- **sito:** https://beb.it/daisasedrina
- **Google Maps:** https://maps.google.com/?cid=6985071621328988668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-isa-di-pesenti-isabella-sedrina.it.html

### 30. Hotel Ristorante Da Faustina | Sefro
- **id:** `e697c41d-e760-4401-b0b1-e874a188ac29`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-faustina-sefro-sefro`
- **città:** Sefro
- **indirizzo:** Via Roma, 3, 62025 Sefro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-faustina-sefro-sefro
- **sito:** https://www.dafaustina.com/
- **Google Maps:** https://maps.google.com/?cid=15922365991993848648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-faustina-sefro-sefro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
