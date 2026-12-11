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

## Batch 560 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. DiVino Rooms Deluxe
- **id:** `bd8ab4f0-9168-438e-8909-829f6c656def`
- **source:** onboarding
- **slug:** `divino-rooms-deluxe-sabbio-chiese`
- **città:** Sabbio Chiese
- **indirizzo:** Via Parrocchiale, 22/B, 25070 Sabbio Chiese BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/divino-rooms-deluxe-sabbio-chiese
- **sito:** http://www.piccolomondo1977.it/
- **Google Maps:** https://maps.google.com/?cid=13104073011185639205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/divino-rooms-deluxe-sabbio-chiese.it.html

### 2. Albergo Ristorante Al Duca Sabbioneta
- **id:** `1e132aa0-e50c-4ef5-b936-ff6dd2766fe2`
- **source:** onboarding
- **slug:** `albergo-ristorante-al-duca-sabbioneta-sabbioneta`
- **città:** Sabbioneta
- **indirizzo:** Via della Stamperia, 18, 46018 Sabbioneta MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-al-duca-sabbioneta-sabbioneta
- **sito:** http://www.albergoalduca.com/
- **Google Maps:** https://maps.google.com/?cid=11997599897962791048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-al-duca-sabbioneta-sabbioneta.it.html

### 3. BeB da Nina
- **id:** `3c30976e-9624-44ee-9a12-e7e6293bbced`
- **source:** onboarding
- **slug:** `beb-da-nina-sabbioneta`
- **città:** Sabbioneta
- **indirizzo:** Via Pesenti, 40, 46018 Sabbioneta MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-da-nina-sabbioneta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5377938728592723223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-da-nina-sabbioneta.it.html

### 4. Hotel Il Duca Barbablù
- **id:** `0f244704-eef6-4413-8d0b-8b83a57ea228`
- **source:** onboarding
- **slug:** `hotel-il-duca-barbablu-sabbioneta`
- **città:** Sabbioneta
- **indirizzo:** Via della Stamperia, 18, 46018 Sabbioneta MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-duca-barbablu-sabbioneta
- **sito:** http://www.ilducabarbablu.it/
- **Google Maps:** https://maps.google.com/?cid=10120964573166993049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-duca-barbablu-sabbioneta.it.html

### 5. Albergo Due Fiumi
- **id:** `91ebe66e-b3cc-434a-915c-d9d96217903a`
- **source:** onboarding
- **slug:** `albergo-due-fiumi-sacile`
- **città:** Sacile
- **indirizzo:** Via Bertolissi, 35, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-due-fiumi-sacile
- **sito:** http://www.due-fiumi.it/
- **Google Maps:** https://maps.google.com/?cid=9506817408150975262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-due-fiumi-sacile.it.html

### 6. cà livenza sacile b&b
- **id:** `c002368f-c835-43be-a8c6-dff9d60d2ff7`
- **source:** onboarding
- **slug:** `ca-livenza-sacile-b-b-sacile`
- **città:** Sacile
- **indirizzo:** Via Ronche, 72, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-livenza-sacile-b-b-sacile
- **sito:** http://www.calivenza.it/
- **Google Maps:** https://maps.google.com/?cid=11596570865178661107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-livenza-sacile-b-b-sacile.it.html

### 7. Casa Carrer B&B
- **id:** `2d74dc8f-10a6-431a-807d-ca724b44c07c`
- **source:** onboarding
- **slug:** `casa-carrer-b-b-sacile`
- **città:** Sacile
- **indirizzo:** Str. Valle Brugnera, 7, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-carrer-b-b-sacile
- **sito:** http://www.casacarrer.it/
- **Google Maps:** https://maps.google.com/?cid=14509437815627997463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-carrer-b-b-sacile.it.html

### 8. Hotel Italia
- **id:** `f217ab7f-80c0-458b-824c-eba316fa2f9b`
- **source:** onboarding
- **slug:** `hotel-italia-sacile`
- **città:** Sacile
- **indirizzo:** Vicolo dal Fabbro Mario, 1, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-sacile
- **sito:** https://hotelsacile.it/it/
- **Google Maps:** https://maps.google.com/?cid=6626675219216429613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-sacile.it.html

### 9. Il Giardino Segreto
- **id:** `535ef486-2d38-4f48-ad6a-01dfc1ab3a36`
- **source:** onboarding
- **slug:** `il-giardino-segreto-sacile`
- **città:** Sacile
- **indirizzo:** Via G. Garibaldi, 81, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-segreto-sacile
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=337830551604803739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-segreto-sacile.it.html

### 10. Le Favole Agriturismo B&B
- **id:** `17150746-6306-4078-abdf-29462e6b6356`
- **source:** onboarding
- **slug:** `le-favole-agriturismo-b-b-sacile`
- **città:** Sacile
- **indirizzo:** Via Ronche, 92, 33077 Sacile PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-favole-agriturismo-b-b-sacile
- **sito:** http://www.lefavole.com/
- **Google Maps:** https://maps.google.com/?cid=10799727543165904571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-favole-agriturismo-b-b-sacile.it.html

### 11. Agriturismo su Nuratolu
- **id:** `6ea9cb79-3bb6-4ddb-ad47-92678386b52e`
- **source:** onboarding
- **slug:** `agriturismo-su-nuratolu-sagama`
- **città:** Sagama
- **indirizzo:** Loc. Su Nuratolu, 09090 Sagama OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-nuratolu-sagama
- **sito:** http://www.sunuratolu.it/
- **Google Maps:** https://maps.google.com/?cid=15672501904020719269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-nuratolu-sagama.it.html

### 12. Agriturismo l'Arbo
- **id:** `694b3f48-3a1b-4f45-a590-35e06b262689`
- **source:** onboarding
- **slug:** `agriturismo-l-arbo-balangero`
- **città:** Sagliano Micca
- **indirizzo:** Via Bernardino Ferrari, 13816 Sagliano Micca BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-arbo-balangero
- **sito:** https://www.agriturismolarbo.com/
- **Google Maps:** https://maps.google.com/?cid=3726884513339071718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-arbo-balangero.it.html

### 13. La Nuvola
- **id:** `d10a4ace-3945-48bf-a7ab-a7311cdaba4d`
- **source:** onboarding
- **slug:** `la-nuvola-sagliano-micca`
- **città:** Sagliano Micca
- **indirizzo:** Via Roma, 82, 13816 Sagliano Micca BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-nuvola-sagliano-micca
- **sito:** https://www.guesthouselanuvola.it/
- **Google Maps:** https://maps.google.com/?cid=11140640776963211557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-nuvola-sagliano-micca.it.html

### 14. Hotel Chalet Giasenei - Dolomitic Experience
- **id:** `cfe9f20b-a8b1-4fb4-9648-9cb8d22f19b9`
- **source:** onboarding
- **slug:** `hotel-chalet-giasenei-dolomitic-experience-agordo`
- **città:** Sagron Mis
- **indirizzo:** Via Prà di Là, 4, 38050 Sagron Mis TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-giasenei-dolomitic-experience-agordo
- **sito:** http://www.chaletgiasenei.com/
- **Google Maps:** https://maps.google.com/?cid=16594568818521855106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-giasenei-dolomitic-experience-agordo.it.html

### 15. Mon Emile
- **id:** `7a093eb9-d32a-4e21-81b9-7c16af01f164`
- **source:** onboarding
- **slug:** `mon-emile-saint-christophe`
- **città:** Saint-Christophe
- **indirizzo:** Località Bret, 24, 11020 Saint-Christophe AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mon-emile-saint-christophe
- **sito:** http://www.hotelmonemile.it/
- **Google Maps:** https://maps.google.com/?cid=15641348620508048824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mon-emile-saint-christophe.it.html

### 16. HOTEL SAINT NICOLAS
- **id:** `2d4192a5-d98b-4d5f-96f1-5a5886f6915e`
- **source:** onboarding
- **slug:** `hotel-saint-nicolas-saint-nicolas`
- **città:** Saint-Nicolas
- **indirizzo:** Localita' Fossaz Dessous, 4, 11010 Saint-Nicolas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saint-nicolas-saint-nicolas
- **sito:** http://hotelsaintnicolas.it/
- **Google Maps:** https://maps.google.com/?cid=4153519544378044587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saint-nicolas-saint-nicolas.it.html

### 17. Ristoro Vagneur
- **id:** `f156a099-d933-4b80-959b-565dcb204981`
- **source:** onboarding
- **slug:** `ristoro-vagneur-saint-nicolas`
- **città:** Saint-Nicolas
- **indirizzo:** Nucleo Vens, 36, 11010 Saint-Nicolas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristoro-vagneur-saint-nicolas
- **sito:** https://hotelristorovagneur.shop/
- **Google Maps:** https://maps.google.com/?cid=2331508225621344109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristoro-vagneur-saint-nicolas.it.html

### 18. Albergo Mont Velan
- **id:** `bc6e5ae8-689c-45a2-a800-7ca83bf415db`
- **source:** onboarding
- **slug:** `albergo-mont-velan-saint-oyen`
- **città:** Saint-Oyen
- **indirizzo:** Rue Du Grand Saint Bernard, 13, 11014 Saint-Oyen AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mont-velan-saint-oyen
- **sito:** http://www.montvelan.it/
- **Google Maps:** https://maps.google.com/?cid=12790743668668089677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mont-velan-saint-oyen.it.html

### 19. Albergo la Meridiana
- **id:** `140da143-667f-4b5c-b7b0-3f76d952aebe`
- **source:** onboarding
- **slug:** `albergo-la-meridiana-saint-pierre`
- **città:** Saint-Pierre
- **indirizzo:** Località Chateau Feuillet, 17, 11010 Saint-Pierre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-meridiana-saint-pierre
- **sito:** https://www.albergomeridiana.it/
- **Google Maps:** https://maps.google.com/?cid=2481887671926976058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-meridiana-saint-pierre.it.html

### 20. Hotel Chateau
- **id:** `2a9cdf1d-b621-4f13-b0f1-695e46055736`
- **source:** onboarding
- **slug:** `hotel-chateau-saint-pierre`
- **città:** Saint-Pierre
- **indirizzo:** Via della Libertà, 10, 11010 Saint-Pierre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chateau-saint-pierre
- **sito:** http://www.hotelresidencechateau.com/
- **Google Maps:** https://maps.google.com/?cid=6855163315280421146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chateau-saint-pierre.it.html

### 21. Hotel Notre Maison
- **id:** `4c6619da-de2c-4bb8-b641-6049c3d869d1`
- **source:** onboarding
- **slug:** `hotel-notre-maison-saint-pierre`
- **città:** Saint-Pierre
- **indirizzo:** Loc Villette, 4, 11010 Saint-Pierre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-notre-maison-saint-pierre
- **sito:** https://www.hotelnotremaison.it/
- **Google Maps:** https://maps.google.com/?cid=3253132392954585552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-notre-maison-saint-pierre.it.html

### 22. Hotel Saint Pierre
- **id:** `3416288c-2c41-4cdf-bedc-ddcf65fd3136`
- **source:** onboarding
- **slug:** `hotel-saint-pierre-saint-pierre`
- **città:** Saint-Pierre
- **indirizzo:** Rue Corrado Gex, 61, 11010 Saint-Pierre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saint-pierre-saint-pierre
- **sito:** http://www.hotelsaintpierre.it/
- **Google Maps:** https://maps.google.com/?cid=4381308176544221224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saint-pierre-saint-pierre.it.html

### 23. Lo Fléyé
- **id:** `9ad701f2-7b35-4e4f-85ca-1fc41fcd11be`
- **source:** onboarding
- **slug:** `lo-fleye-saint-pierre`
- **città:** Saint-Pierre
- **indirizzo:** Località Bussan Dessus, 91, 11010 Saint-Pierre AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-fleye-saint-pierre
- **sito:** http://www.lofleye.it/
- **Google Maps:** https://maps.google.com/?cid=16051904076667475605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-fleye-saint-pierre.it.html

### 24. Hotel Bijou
- **id:** `b7768e5e-554c-43e8-9655-ce1cbb4cfa7e`
- **source:** onboarding
- **slug:** `hotel-bijou-saint-vincent`
- **città:** Saint-Vincent
- **indirizzo:** Piazza Cavalieri di Vittorio Veneto, 3, 11027 Saint-Vincent AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bijou-saint-vincent
- **sito:** http://www.bijouhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10995973092291181071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bijou-saint-vincent.it.html

### 25. Anime Salve B&B E-BIKE Home Restaurant
- **id:** `8c217c8c-6dfe-4649-8fd7-7f144668f816`
- **source:** onboarding
- **slug:** `anime-salve-b-b-e-bike-home-restaurant-sala-baganza`
- **città:** Sala Baganza
- **indirizzo:** Via Carpintero, 6, 43038 Sala Baganza PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anime-salve-b-b-e-bike-home-restaurant-sala-baganza
- **sito:** http://animesalve.com.es/
- **Google Maps:** https://maps.google.com/?cid=13280443913294499216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anime-salve-b-b-e-bike-home-restaurant-sala-baganza.it.html

### 26. BB Villa al Parco
- **id:** `a05582fc-6152-4a96-baa2-6e5eb8db142c`
- **source:** onboarding
- **slug:** `bb-villa-al-parco-sala-baganza`
- **città:** Sala Baganza
- **indirizzo:** Via G. Adorni, 2, 43038 Sala Baganza PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-villa-al-parco-sala-baganza
- **sito:** http://www.bb-villa-al-parco.it/
- **Google Maps:** https://maps.google.com/?cid=2004685032044635073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-villa-al-parco-sala-baganza.it.html

### 27. Future Is Nature - Playground
- **id:** `deeb0394-16a2-4cee-ab74-55faea3a0d79`
- **source:** onboarding
- **slug:** `future-is-nature-playground-albiano-d-ivrea`
- **città:** Sala Biellese
- **indirizzo:** Via per Zubiena, 42, 13884 Sala Biellese BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/future-is-nature-playground-albiano-d-ivrea
- **sito:** https://www.futureisnature.com/
- **Google Maps:** https://maps.google.com/?cid=16338862582160037792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/future-is-nature-playground-albiano-d-ivrea.it.html

### 28. B&B i Casali (IT037050C1C59QKUUA)
- **id:** `1b32c0c2-5ce0-458b-957f-04aadc534805`
- **source:** onboarding
- **slug:** `b-b-i-casali-it037050c1c59qkuua-sala-bolognese`
- **città:** Sala Bolognese
- **indirizzo:** Via Longarola, 42, 40010 Sala Bolognese BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-casali-it037050c1c59qkuua-sala-bolognese
- **sito:** https://icasalibologna.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=11438804447723829044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-casali-it037050c1c59qkuua-sala-bolognese.it.html

### 29. CASA PAOLA
- **id:** `f1b20834-66c9-4446-8836-57b53ee81138`
- **source:** onboarding
- **slug:** `casa-paola-sala-bolognese`
- **città:** Sala Bolognese
- **indirizzo:** Via A. Gramsci, 7, 40010 Sala Bolognese BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-paola-sala-bolognese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7293167927790178817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-paola-sala-bolognese.it.html

### 30. B&B - Home Holiday Villa Santa Elena
- **id:** `1d5082b2-bdf6-4fe4-b930-7c187ebb835e`
- **source:** onboarding
- **slug:** `b-b-home-holiday-villa-santa-elena-sala-consilina`
- **città:** Sala Consilina
- **indirizzo:** Via Valle Maura, 61, 84036 Sala Consilina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-home-holiday-villa-santa-elena-sala-consilina
- **sito:** https://petrrecommends.eu/villa-santa-elena-immersa-nel-verde-italy
- **Google Maps:** https://maps.google.com/?cid=17300962744504818029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-home-holiday-villa-santa-elena-sala-consilina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
