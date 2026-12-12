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

## Batch 473 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Mondianese D&Vine
- **id:** `228c7147-6e9d-42fc-935f-aa3823798940`
- **source:** onboarding
- **slug:** `la-mondianese-d-vine-montemagno-monferrato`
- **città:** Montemagno Monferrato
- **indirizzo:** Cascina Mondianese, 12, 14030 Montemagno Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mondianese-d-vine-montemagno-monferrato
- **sito:** http://www.lamondianese.com/
- **Google Maps:** https://maps.google.com/?cid=2749655855780640784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mondianese-d-vine-montemagno-monferrato.it.html

### 2. Magalocanda | Stanze sotto il Castello
- **id:** `6e826137-bf33-4c44-8b0b-a1d561f370af`
- **source:** onboarding
- **slug:** `magalocanda-stanze-sotto-il-castello-alfiano-natta`
- **città:** Montemagno Monferrato
- **indirizzo:** Via Castello, 7, 14030 Montemagno Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magalocanda-stanze-sotto-il-castello-alfiano-natta
- **sito:** https://magalocanda.it/
- **Google Maps:** https://maps.google.com/?cid=7440142422485459575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magalocanda-stanze-sotto-il-castello-alfiano-natta.it.html

### 3. Tenuta Montemagno Relais & Wines
- **id:** `82590fa7-2316-462f-b21f-8864e1dda93c`
- **source:** onboarding
- **slug:** `tenuta-montemagno-relais-wines-altavilla-monferrato`
- **città:** Montemagno Monferrato
- **indirizzo:** Via Cascina Valfossato, 9, 14030 Montemagno Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-montemagno-relais-wines-altavilla-monferrato
- **sito:** http://www.tenutamontemagno.it/
- **Google Maps:** https://maps.google.com/?cid=16405117980121972224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-montemagno-relais-wines-altavilla-monferrato.it.html

### 4. B&B "La casa della Nonna"
- **id:** `fe9dbdd9-1b63-4363-9b94-e8ce423ed1ef`
- **source:** onboarding
- **slug:** `b-b-la-casa-della-nonna-montemiletto`
- **città:** Montemiletto
- **indirizzo:** Via Provinciale 56 n.23, Passo Serra, 83038 Montemiletto AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-della-nonna-montemiletto
- **sito:** https://instagram.com/lacasadellanonna_bb?igshid=NmZiMzY2Mjc=
- **Google Maps:** https://maps.google.com/?cid=17971681178988914886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-della-nonna-montemiletto.it.html

### 5. Lo Scrigno B&B
- **id:** `d6fc0f1d-2fdc-4078-ab1c-167341d56e77`
- **source:** onboarding
- **slug:** `lo-scrigno-b-b-calvi`
- **città:** Montemiletto
- **indirizzo:** Via Francesco di Benedetto, 27, 83038 Montemiletto AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scrigno-b-b-calvi
- **sito:** https://www.loscrignobedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=478622403302477684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scrigno-b-b-calvi.it.html

### 6. Agriturismo La Cittadella dei Sibillini
- **id:** `e4d3cf04-7451-4b13-b6cb-56755d184f48`
- **source:** onboarding
- **slug:** `agriturismo-la-cittadella-dei-sibillini-montemonaco`
- **città:** Montemonaco
- **indirizzo:** Loc. Cittadella, 63048 Montemonaco AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cittadella-dei-sibillini-montemonaco
- **sito:** http://www.cittadelladeisibillini.it/
- **Google Maps:** https://maps.google.com/?cid=1087142094706791785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cittadella-dei-sibillini-montemonaco.it.html

### 7. Agriturismo le Castellare
- **id:** `5321a254-fa3f-4ccc-8060-f4df8ab8d7a8`
- **source:** onboarding
- **slug:** `agriturismo-le-castellare-montemonaco`
- **città:** Montemonaco
- **indirizzo:** Colleregnone, 1, 63088 Montemonaco AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-castellare-montemonaco
- **sito:** http://www.lecastellare.it/
- **Google Maps:** https://maps.google.com/?cid=16897586831201977043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-castellare-montemonaco.it.html

### 8. La Fattoria dei Sibillini
- **id:** `45b93b76-3571-43e6-9905-4e0b7706bd4c`
- **source:** onboarding
- **slug:** `la-fattoria-dei-sibillini-montemonaco`
- **città:** Montemonaco
- **indirizzo:** Colleregnone, 6, 63088 Montemonaco AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fattoria-dei-sibillini-montemonaco
- **sito:** https://www.fattoriadeisibillini.com/
- **Google Maps:** https://maps.google.com/?cid=10339406009533021739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fattoria-dei-sibillini-montemonaco.it.html

### 9. I Vivai Hotel
- **id:** `5c1545a8-e666-44bd-8c79-0111ce1d5a61`
- **source:** onboarding
- **slug:** `i-vivai-hotel-montemurlo`
- **città:** Montemurlo
- **indirizzo:** Via Parugiano di Sopra, 33, 59013 Montemurlo PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-vivai-hotel-montemurlo
- **sito:** https://www.ivivaialparugiano.it/
- **Google Maps:** https://maps.google.com/?cid=1710030849979295806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-vivai-hotel-montemurlo.it.html

### 10. Hotel San Giacomo
- **id:** `62173dd3-4447-4da4-a5a1-569fe55981c7`
- **source:** onboarding
- **slug:** `hotel-san-giacomo-monteprandone`
- **città:** Monteprandone
- **indirizzo:** Via Giacomo Leopardi, 4, 63076 Monteprandone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giacomo-monteprandone
- **sito:** http://www.hotel-sangiacomo.it/
- **Google Maps:** https://maps.google.com/?cid=8285030751124420633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giacomo-monteprandone.it.html

### 11. Residence Borgo da Mare
- **id:** `064ff25b-e60a-4e22-9eb1-66ddf6bdb516`
- **source:** onboarding
- **slug:** `residence-borgo-da-mare-monteprandone`
- **città:** Monteprandone
- **indirizzo:** Via Allegretti, 13, 63030 Monteprandone AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borgo-da-mare-monteprandone
- **sito:** http://www.borgodamare.it/
- **Google Maps:** https://maps.google.com/?cid=10889727899926582913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borgo-da-mare-monteprandone.it.html

### 12. Bed & Breakfast La Vecchia Osteria
- **id:** `bf71f1fb-dde1-479b-a66c-4bcbbd722cc9`
- **source:** onboarding
- **slug:** `bed-breakfast-la-vecchia-osteria-antrodoco`
- **città:** Montereale
- **indirizzo:** S.R. 471, 67015 Montereale AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-vecchia-osteria-antrodoco
- **sito:** https://www.booking.com/hotel/it/b-amp-b-la-vecchia-osteria.it.html
- **Google Maps:** https://maps.google.com/?cid=2446137390503577032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-vecchia-osteria-antrodoco.it.html

### 13. Casale Virginia
- **id:** `f6966a93-d9f2-4610-9b3d-de972c3095c4`
- **source:** onboarding
- **slug:** `casale-virginia-montereale`
- **città:** Montereale
- **indirizzo:** Località San Matteo, 64010 Montereale AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-virginia-montereale
- **sito:** http://www.casalevirginia.com/
- **Google Maps:** https://maps.google.com/?cid=4291838031390789384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-virginia-montereale.it.html

### 14. Casa Valcellina | Albergo e Ristorante
- **id:** `87954b99-bb19-4955-ba3a-58c4fd79ccfc`
- **source:** onboarding
- **slug:** `casa-valcellina-albergo-e-ristorante-montereale-valcellina`
- **città:** Montereale Valcellina
- **indirizzo:** Viale Stazione, 26, 33086 Montereale Valcellina PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-valcellina-albergo-e-ristorante-montereale-valcellina
- **sito:** http://www.casavalcellina.it/
- **Google Maps:** https://maps.google.com/?cid=4136650313891305550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-valcellina-albergo-e-ristorante-montereale-valcellina.it.html

### 15. Villaggio della Salute Più
- **id:** `8aaf4a1e-08ca-485c-93c8-6b13e8925515`
- **source:** onboarding
- **slug:** `villaggio-della-salute-piu-casola-valsenio`
- **città:** Monterenzio
- **indirizzo:** Via Sillaro, 27, 40050 Monterenzio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-della-salute-piu-casola-valsenio
- **sito:** https://www.villaggiodellasalutepiu.it/it/
- **Google Maps:** https://maps.google.com/?cid=5827020235332356199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-della-salute-piu-casola-valsenio.it.html

### 16. B&b Mariposa
- **id:** `12188dfe-01a6-4961-bee5-5e80c3d4166a`
- **source:** onboarding
- **slug:** `b-b-mariposa-monterosi`
- **città:** Monterosi
- **indirizzo:** Via dei Tigli, 9, 01030 Monterosi VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mariposa-monterosi
- **sito:** http://bbmariposa.it/
- **Google Maps:** https://maps.google.com/?cid=14946765680106554135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mariposa-monterosi.it.html

### 17. 3Rome Salaria
- **id:** `167fd89e-e66c-4c7c-8dd9-6dcb47920665`
- **source:** onboarding
- **slug:** `3rome-salaria-monterotondo`
- **città:** Monterotondo
- **indirizzo:** Via Fluviale, 1, 00015 Monterotondo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/3rome-salaria-monterotondo
- **sito:** https://www.3rome.it/
- **Google Maps:** https://maps.google.com/?cid=3356854972242209749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/3rome-salaria-monterotondo.it.html

### 18. Albergo Dei Leoni
- **id:** `a4cc95e7-a462-48f0-b91a-2c747928ff0d`
- **source:** onboarding
- **slug:** `albergo-dei-leoni-monterotondo`
- **città:** Monterotondo
- **indirizzo:** Via Vincenzo Federici, 23, 00015 Monterotondo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dei-leoni-monterotondo
- **sito:** http://www.albergodeileoni.it/
- **Google Maps:** https://maps.google.com/?cid=3392873022143071393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dei-leoni-monterotondo.it.html

### 19. ALLA QUERCIA - CENTRO STORICO
- **id:** `48b53a79-3ab2-4df3-b73a-a4b60b2addad`
- **source:** onboarding
- **slug:** `alla-quercia-centro-storico-monterotondo`
- **città:** Monterotondo
- **indirizzo:** Via Ricciotti Garibaldi, 3, 00015 Monterotondo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-quercia-centro-storico-monterotondo
- **sito:** https://www.allaquerciacentrostorico.it/
- **Google Maps:** https://maps.google.com/?cid=6253114664606983693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-quercia-centro-storico-monterotondo.it.html

### 20. L'Alighieri B&B
- **id:** `80ed559e-d130-48f7-9c7a-cd3ae569a75d`
- **source:** onboarding
- **slug:** `l-alighieri-b-b-monterotondo`
- **città:** Monterotondo
- **indirizzo:** Via dante Alighieri, 27, 00015 Monterotondo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-alighieri-b-b-monterotondo
- **sito:** https://www.lalighieri.it/
- **Google Maps:** https://maps.google.com/?cid=4980945366135822554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-alighieri-b-b-monterotondo.it.html

### 21. Quality Hotel Green Palace
- **id:** `ada63ef7-096e-4ff1-86b4-003f806bbfe1`
- **source:** onboarding
- **slug:** `quality-hotel-green-palace-monterotondo`
- **città:** Monterotondo
- **indirizzo:** Via Salaria, 207, 00015 Monterotondo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quality-hotel-green-palace-monterotondo
- **sito:** https://www.choicehotels.com/italy/monterotondo/quality-inn-hotels/it067?mc=llgobeeu&pmf=bleu
- **Google Maps:** https://maps.google.com/?cid=17726420341216697285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quality-hotel-green-palace-monterotondo.it.html

### 22. Agriturismo - Affittacamere "Il Tufo"
- **id:** `0b879892-d860-409d-b291-6c9c11a8647b`
- **source:** onboarding
- **slug:** `agriturismo-affittacamere-il-tufo-montesano-sulla-marcellana`
- **città:** Montesano sulla Marcellana
- **indirizzo:** Via Tempa Caselle 9, 84033 Montesano sulla Marcellana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-affittacamere-il-tufo-montesano-sulla-marcellana
- **sito:** http://agriturismo-affittacamere-il-tufo.com.es/
- **Google Maps:** https://maps.google.com/?cid=17758524277758389910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-affittacamere-il-tufo-montesano-sulla-marcellana.it.html

### 23. Be and Be
- **id:** `60f95410-9809-493b-a33f-8b6075d0625b`
- **source:** onboarding
- **slug:** `be-and-be-montesano-sulla-marcellana`
- **città:** Montesano sulla Marcellana
- **indirizzo:** Via Giuseppe Garibaldi, 35, 84030 Montesano sulla Marcellana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/be-and-be-montesano-sulla-marcellana
- **sito:** https://be-and-be.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=296861761034900631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/be-and-be-montesano-sulla-marcellana.it.html

### 24. Hotel Palazzo Cestari
- **id:** `62c5ffff-da4f-4831-bf99-759843f0b975`
- **source:** onboarding
- **slug:** `hotel-palazzo-cestari-montesano-sulla-marcellana`
- **città:** Montesano sulla Marcellana
- **indirizzo:** Via Dottor Nicola Cestari, 60, 84033 Montesano sulla Marcellana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-cestari-montesano-sulla-marcellana
- **sito:** https://www.palazzocestarihotel.it/
- **Google Maps:** https://maps.google.com/?cid=10368618966569762033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-cestari-montesano-sulla-marcellana.it.html

### 25. Il Giardino di Lavanda
- **id:** `0fdc4a9a-17ff-4152-b042-fd0fccfbbf35`
- **source:** onboarding
- **slug:** `il-giardino-di-lavanda-montesano-sulla-marcellana`
- **città:** Montesano sulla Marcellana
- **indirizzo:** via Tempa Carrozza 17, 84033 Montesano sulla Marcellana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-lavanda-montesano-sulla-marcellana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14924346477020151278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-lavanda-montesano-sulla-marcellana.it.html

### 26. Affittacamere simona
- **id:** `66cea96e-6d53-43dc-b53b-7a393975d58e`
- **source:** onboarding
- **slug:** `affittacamere-simona-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Via S. Giuseppe, 24, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-simona-montesarchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2158360684016490085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-simona-montesarchio.it.html

### 27. Agatea b&b
- **id:** `26425fc9-4ea1-4a3a-a78a-8fb11af9c2ff`
- **source:** onboarding
- **slug:** `agatea-b-b-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Via Benevento, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agatea-b-b-montesarchio
- **sito:** https://m.facebook.com/profile.php?id=61563326076366
- **Google Maps:** https://maps.google.com/?cid=2623879413928495081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agatea-b-b-montesarchio.it.html

### 28. Agriturismo Bed and Breakfast La Vista Del Taburno
- **id:** `d6f317e2-5d2d-433c-88f0-8e4d2afc83af`
- **source:** onboarding
- **slug:** `agriturismo-bed-and-breakfast-la-vista-del-tabur-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Via Cirignano, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bed-and-breakfast-la-vista-del-tabur-montesarchio
- **sito:** http://www.lavistadeltaburno.it/
- **Google Maps:** https://maps.google.com/?cid=14543864026813703321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bed-and-breakfast-la-vista-del-tabur-montesarchio.it.html

### 29. B&B Tre Passi dalla Torre
- **id:** `3cbdf980-1eeb-4d9b-85bb-ee78398c7fee`
- **source:** onboarding
- **slug:** `b-b-tre-passi-dalla-torre-montesarchio`
- **città:** Montesarchio
- **indirizzo:** SS7, 60, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tre-passi-dalla-torre-montesarchio
- **sito:** https://trepassidallatorre.it/
- **Google Maps:** https://maps.google.com/?cid=16637200085318707455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tre-passi-dalla-torre-montesarchio.it.html

### 30. Hotel Ristorante Il Castello
- **id:** `92dae736-9b9e-49ac-a4e1-054454017738`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-castello-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Via Vitulanese, 188, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-castello-montesarchio
- **sito:** https://hotel-il-castello-srl.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=7219112840500421943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-castello-montesarchio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
