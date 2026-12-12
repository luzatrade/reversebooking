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

## Batch 074 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Belle Epoque
- **id:** `03c6d7a9-a91b-4333-8117-c9701d2c66bb`
- **source:** onboarding
- **slug:** `la-belle-epoque-aosta`
- **città:** Aosta
- **indirizzo:** Rue Claude d'Avise, 18, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-belle-epoque-aosta
- **sito:** http://www.hotelbellepoqueaosta.it/
- **Google Maps:** https://maps.google.com/?cid=156126376491049658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-belle-epoque-aosta.it.html

### 2. La Méizòn de Sara
- **id:** `c5c8dc26-c3a3-47c3-9c6c-1faacd89d9a0`
- **source:** onboarding
- **slug:** `la-meizon-de-sara-aosta`
- **città:** Aosta
- **indirizzo:** Via Sant'Anselmo, 134, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meizon-de-sara-aosta
- **sito:** http://www.lameizondesara.com/
- **Google Maps:** https://maps.google.com/?cid=1397893191261752723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meizon-de-sara-aosta.it.html

### 3. Le Pageot
- **id:** `77d626a7-0419-4c1d-bbe5-9c41c84b3462`
- **source:** onboarding
- **slug:** `le-pageot-aosta`
- **città:** Aosta
- **indirizzo:** Viale Giorgio Carrel, 31, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pageot-aosta
- **sito:** https://www.lepageot.it/
- **Google Maps:** https://maps.google.com/?cid=13849845284208459077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pageot-aosta.it.html

### 4. Mochettaz
- **id:** `67b8e833-5d16-4ba3-983c-0e251c65a327`
- **source:** onboarding
- **slug:** `mochettaz-aosta`
- **città:** Aosta
- **indirizzo:** Corso Ivrea, 107, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mochettaz-aosta
- **sito:** http://www.hotelmochettaz.it/
- **Google Maps:** https://maps.google.com/?cid=8560972664989792731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mochettaz-aosta.it.html

### 5. Norden Palace
- **id:** `86bf4c29-ada2-4584-9de3-b0728e59f67e`
- **source:** onboarding
- **slug:** `norden-palace-aosta`
- **città:** Aosta
- **indirizzo:** Corso Battaglione Aosta, 30, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/norden-palace-aosta
- **sito:** http://www.nordenpalace.it/
- **Google Maps:** https://maps.google.com/?cid=6908860886926154497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/norden-palace-aosta.it.html

### 6. Agriturismo Chignoni
- **id:** `6dc0703e-621a-43c6-83f3-88c37f36cde5`
- **source:** onboarding
- **slug:** `agriturismo-chignoni-apecchio`
- **città:** Apecchio
- **indirizzo:** Vocabolo Chignoni, 61042 Apecchio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-chignoni-apecchio
- **sito:** https://www.chignoni.it/
- **Google Maps:** https://maps.google.com/?cid=12573938031602562047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-chignoni-apecchio.it.html

### 7. Agriturismo Fontesomma
- **id:** `d3b180fb-8d92-4951-9ee8-664ccec5face`
- **source:** onboarding
- **slug:** `agriturismo-fontesomma-apecchio`
- **città:** Apecchio
- **indirizzo:** Vocabolo Fonte Somma, 85, 61042 Apecchio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fontesomma-apecchio
- **sito:** https://www.fontesomma.it/
- **Google Maps:** https://maps.google.com/?cid=10660206262085452742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fontesomma-apecchio.it.html

### 8. Agriturismo Piandimolino
- **id:** `6831ffdf-ef3b-421f-a51c-14cdf6877a66`
- **source:** onboarding
- **slug:** `agriturismo-piandimolino-apecchio`
- **città:** Apecchio
- **indirizzo:** Vocabolo Pian di Molino, 16, 61042 Pian di Molino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-piandimolino-apecchio
- **sito:** http://www.agriturismopiandimolino.it/
- **Google Maps:** https://maps.google.com/?cid=6472305163620088759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-piandimolino-apecchio.it.html

### 9. B&B d'Dodò
- **id:** `9627948b-fb46-45ef-b142-68971a302fc0`
- **source:** onboarding
- **slug:** `b-b-d-dodo-apecchio`
- **città:** Apecchio
- **indirizzo:** Via Dante Alighieri, 41, 61042 Apecchio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-d-dodo-apecchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16314862091744391948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-d-dodo-apecchio.it.html

### 10. Casale La Spina
- **id:** `84cd606d-6275-47e8-b3bd-43ff6168479a`
- **source:** onboarding
- **slug:** `casale-la-spina-apecchio`
- **città:** Apecchio
- **indirizzo:** Vocabolo Spina, 61042 Apecchio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-la-spina-apecchio
- **sito:** https://www.casalelaspina.com/
- **Google Maps:** https://maps.google.com/?cid=15423534353049211402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-la-spina-apecchio.it.html

### 11. Castello della Pieve
- **id:** `f962250a-e857-40aa-a134-5500fa9e85e6`
- **source:** onboarding
- **slug:** `castello-della-pieve-apecchio`
- **città:** Apecchio
- **indirizzo:** 61040 Castello della Pieve, Province of Pesaro and Urbino
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-della-pieve-apecchio
- **sito:** http://www.castellodellapieve.it/
- **Google Maps:** https://maps.google.com/?cid=17030787034172263440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-della-pieve-apecchio.it.html

### 12. La Tavola Marche
- **id:** `fc4d3485-84ef-412e-8595-99381fe36437`
- **source:** onboarding
- **slug:** `la-tavola-marche-apecchio`
- **città:** Apecchio
- **indirizzo:** Via Candigliano, Localita Ca'Camone, 61048 Sant'Angelo in Vado PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tavola-marche-apecchio
- **sito:** http://www.latavolamarche.com/
- **Google Maps:** https://maps.google.com/?cid=7042065420456074215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tavola-marche-apecchio.it.html

### 13. Relais Valguerriera
- **id:** `fe80c7cb-9566-4964-8eb0-d8ad65bf932e`
- **source:** onboarding
- **slug:** `relais-valguerriera-apecchio`
- **città:** Apecchio
- **indirizzo:** Località Valguerriera, 61042 Apecchio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-valguerriera-apecchio
- **sito:** http://www.valguerriera.it/
- **Google Maps:** https://maps.google.com/?cid=10216764425319954698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-valguerriera-apecchio.it.html

### 14. Agriturismo "Al Castello del Principe"
- **id:** `9ef796bf-57f1-4ca5-a25f-2068de766a5f`
- **source:** onboarding
- **slug:** `agriturismo-al-castello-del-principe-apice`
- **città:** Apice
- **indirizzo:** Via Federico II, 82018 Località Cubante BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-castello-del-principe-apice
- **sito:** http://alcastello.wixsite.com/sito
- **Google Maps:** https://maps.google.com/?cid=7002058894405528989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-castello-del-principe-apice.it.html

### 15. B&B Artistico Relax
- **id:** `d7835e6a-79be-4fde-814f-1a52c803bfab`
- **source:** onboarding
- **slug:** `b-b-artistico-relax-apice`
- **città:** Apice
- **indirizzo:** Via Appia, 130, 83030 Castello del Lago AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-artistico-relax-apice
- **sito:** https://artisticorelax.com/
- **Google Maps:** https://maps.google.com/?cid=9158695176405994457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-artistico-relax-apice.it.html

### 16. B&B Genti Delle Alture
- **id:** `0b1f61b2-9f64-4077-95b3-7a40dc9a404a`
- **source:** onboarding
- **slug:** `b-b-genti-delle-alture-apice`
- **città:** Apice
- **indirizzo:** Piazza Carbonari, snc, 82021 Apice Vecchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-genti-delle-alture-apice
- **sito:** https://gentidellealture.com/
- **Google Maps:** https://maps.google.com/?cid=5130257001752805469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-genti-delle-alture-apice.it.html

### 17. Bombrelais
- **id:** `91442798-875d-4088-9a63-79baae412031`
- **source:** onboarding
- **slug:** `bombrelais-apice`
- **città:** Apice
- **indirizzo:** Via Federico II, 82021 Apice BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bombrelais-apice
- **sito:** https://sites.google.com/view/bombrelais/home?fbclid=PAZXh0bgNhZW0CMTEAAab2UKsbqVZsSyaYf2y0pgynuIR8z_pWdrLRxTbu0gqBA8divUJIgHGXG5c_aem_UHgbos9U7aveZY9H8Ve1gw
- **Google Maps:** https://maps.google.com/?cid=9759694119570547638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bombrelais-apice.it.html

### 18. Country Relais La Torretta Baronale
- **id:** `65380a26-6929-4858-aaba-6e702c1dc5a8`
- **source:** onboarding
- **slug:** `country-relais-la-torretta-baronale-apice`
- **città:** Apice
- **indirizzo:** a Morcopio, Via San Vito, 37, 82018 San Giovanni BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-relais-la-torretta-baronale-apice
- **sito:** https://www.residenzeboscolucarelli.it/torretta-baronale/
- **Google Maps:** https://maps.google.com/?cid=13293716871526702779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-relais-la-torretta-baronale-apice.it.html

### 19. Agriturismo L'Orizzonte
- **id:** `5b25b540-f49b-4ca1-82a6-00e4838324af`
- **source:** onboarding
- **slug:** `agriturismo-l-orizzonte-apiro`
- **città:** Apiro
- **indirizzo:** Contrada Montalvello, 38, 62021 Apiro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-orizzonte-apiro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1720146019744905518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-orizzonte-apiro.it.html

### 20. Agriturismo La Casa del Sole
- **id:** `ec660df9-0146-417b-969e-87b298acc609`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-del-sole-apiro`
- **città:** Apiro
- **indirizzo:** Via S. Salvatore, 22, 62021 Apiro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-del-sole-apiro
- **sito:** http://www.casadelsolepineta.it/
- **Google Maps:** https://maps.google.com/?cid=6023529795280264656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-del-sole-apiro.it.html

### 21. Agriturismo Ristorante Colleverde
- **id:** `0d4c2b8c-38b7-404c-b5eb-2debe23dd1ee`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-colleverde-apiro`
- **città:** Apiro
- **indirizzo:** Contrada Cozzi, 1, 62021 Apiro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-colleverde-apiro
- **sito:** https://www.agriturismocolleverde.eu/
- **Google Maps:** https://maps.google.com/?cid=15488929531420723023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-colleverde-apiro.it.html

### 22. Agriturismo Santa Maria del Gallo
- **id:** `c4e59083-408f-44cc-b691-b7dfbef2d7b3`
- **source:** onboarding
- **slug:** `agriturismo-santa-maria-del-gallo-apiro`
- **città:** Apiro
- **indirizzo:** Contrada Santa Maria, 7, 62021 Apiro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santa-maria-del-gallo-apiro
- **sito:** http://www.santamariadelgallo.com/
- **Google Maps:** https://maps.google.com/?cid=6395484667445690519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santa-maria-del-gallo-apiro.it.html

### 23. Hotel Eldorado
- **id:** `e11adf27-e2eb-4bfa-9e2a-26bfa97b42b4`
- **source:** onboarding
- **slug:** `hotel-eldorado-apiro`
- **città:** Apiro
- **indirizzo:** Piazza Cesare Battisti, 12, 62021 Apiro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eldorado-apiro
- **sito:** https://www.eldoradohotel.it/
- **Google Maps:** https://maps.google.com/?cid=41077843692814639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eldorado-apiro.it.html

### 24. B&B NoveUnoNoveQuattro
- **id:** `6c2ff3f1-7d46-477f-81a4-39e9ea5f4f50`
- **source:** onboarding
- **slug:** `b-b-noveunonovequattro-apollosa`
- **città:** Apollosa
- **indirizzo:** Via Angelo Mazzoni, 22, 82030 Apollosa BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-noveunonovequattro-apollosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16923806902192425329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-noveunonovequattro-apollosa.it.html

### 25. Relais Il Feudo
- **id:** `6cd9c45c-a481-4b9c-973c-f768a419b3ad`
- **source:** onboarding
- **slug:** `relais-il-feudo-apollosa`
- **città:** Apollosa
- **indirizzo:** Via Trocchia, 82010 Trocchia BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-feudo-apollosa
- **sito:** http://www.relaisilfeudo.com/
- **Google Maps:** https://maps.google.com/?cid=3439095959897213592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-feudo-apollosa.it.html

### 26. Dreamhotel
- **id:** `2370186a-0c7e-432e-bfc8-0998047adab6`
- **source:** onboarding
- **slug:** `dreamhotel-appiano-gentile`
- **città:** Appiano Gentile
- **indirizzo:** Via Vignetta, 22070 Appiano Gentile CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dreamhotel-appiano-gentile
- **sito:** http://www.dreamhotelcomo.com/
- **Google Maps:** https://maps.google.com/?cid=9735641061402442628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dreamhotel-appiano-gentile.it.html

### 27. Il Faggio Rosso
- **id:** `f8e5066c-b901-4000-ae0a-1a0d33659a2c`
- **source:** onboarding
- **slug:** `il-faggio-rosso-appiano-gentile`
- **città:** Appiano Gentile
- **indirizzo:** Via Petagna, 22A, 22070 Appiano Gentile CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-faggio-rosso-appiano-gentile
- **sito:** https://myhotelinspect.com/il-faggio-rosso-appiano-gentile-italy
- **Google Maps:** https://maps.google.com/?cid=14010383682371649564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-faggio-rosso-appiano-gentile.it.html

### 28. Appiano Sulla Strada Del vino
- **id:** `0dfdc0b6-3d77-4599-a276-9dee35661cea`
- **source:** onboarding
- **slug:** `appiano-sulla-strada-del-vino-appiano-sulla-strada-del-vino-ep`
- **città:** Appiano sulla strada del vino/Eppan an der Weinstraße
- **indirizzo:** 39057 Appiano Sulla Strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appiano-sulla-strada-del-vino-appiano-sulla-strada-del-vino-ep
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1353371057488692391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appiano-sulla-strada-del-vino-appiano-sulla-strada-del-vino-ep.it.html

### 29. APPIUS DESIGN SUITES - your place to enjoy
- **id:** `f91414b7-21e8-474d-87f0-5d8b5ef9a94b`
- **source:** onboarding
- **slug:** `appius-design-suites-your-place-to-enjoy-appiano-sulla-strada-del-vino-ep`
- **città:** Appiano sulla strada del vino/Eppan an der Weinstraße
- **indirizzo:** Via delle Castagne, 10, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appius-design-suites-your-place-to-enjoy-appiano-sulla-strada-del-vino-ep
- **sito:** http://www.appius-suites.com/
- **Google Maps:** https://maps.google.com/?cid=3746754917670654012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appius-design-suites-your-place-to-enjoy-appiano-sulla-strada-del-vino-ep.it.html

### 30. Kreuzstein - Bar - Bed&Breakfast
- **id:** `fa79b66c-4d6a-400e-a10f-f1311c66e81d`
- **source:** onboarding
- **slug:** `kreuzstein-bar-bed-breakfast-appiano-sulla-strada-del-vino-ep`
- **città:** Appiano sulla strada del vino/Eppan an der Weinstraße
- **indirizzo:** Bergweg, 60, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kreuzstein-bar-bed-breakfast-appiano-sulla-strada-del-vino-ep
- **sito:** http://www.kreuzstein.com/de/allgemein/index/1-0.html?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness&utm_term=hotel
- **Google Maps:** https://maps.google.com/?cid=3515615853977371929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kreuzstein-bar-bed-breakfast-appiano-sulla-strada-del-vino-ep.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
