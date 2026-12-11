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

## Batch 384 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B La Dimora dell'ereoporto anche a ore
- **id:** `d91538fb-8d12-4931-b969-c26683af5c07`
- **source:** onboarding
- **slug:** `b-b-la-dimora-dell-ereoporto-anche-a-ore-falconara-marittima`
- **città:** Falconara Marittima
- **indirizzo:** Via Gino Tommasi, 11, 60015 Falconara Marittima AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-dell-ereoporto-anche-a-ore-falconara-marittima
- **sito:** https://www.ladimoradellaeroporto.it/
- **Google Maps:** https://maps.google.com/?cid=12421618182771941664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-dell-ereoporto-anche-a-ore-falconara-marittima.it.html

### 2. B&B Residenza Leonardo Falconara Marittima
- **id:** `3e6292f9-a8d6-4d5a-8e8a-1fd8333847f4`
- **source:** onboarding
- **slug:** `b-b-residenza-leonardo-falconara-marittima-falconara-marittima`
- **città:** Falconara Marittima
- **indirizzo:** Via Andrea Costa, 19, 60015 Falconara Marittima AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-leonardo-falconara-marittima-falconara-marittima
- **sito:** https://www.residenzaleonardo.com/it
- **Google Maps:** https://maps.google.com/?cid=12905824792230514810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-leonardo-falconara-marittima-falconara-marittima.it.html

### 3. Touring Hotel Falconara
- **id:** `613a6ea1-a76d-4f6d-950f-29b123de7593`
- **source:** onboarding
- **slug:** `touring-hotel-falconara-falconara-marittima`
- **città:** Falconara Marittima
- **indirizzo:** Via Spagnoli, 18, 60015 Falconara Marittima AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/touring-hotel-falconara-falconara-marittima
- **sito:** https://www.touringhotel.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=9217973693784154057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/touring-hotel-falconara-falconara-marittima.it.html

### 4. Ermes B&B
- **id:** `536ee758-98e0-484e-b856-4eb138a8ca4a`
- **source:** onboarding
- **slug:** `ermes-b-b-falcone`
- **città:** Falcone
- **indirizzo:** Via Nazionale, 296, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ermes-b-b-falcone
- **sito:** https://danielstravelexperience.eu/ermes-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=12120988819167091823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ermes-b-b-falcone.it.html

### 5. Hotel Europa - Falcone, Sicily
- **id:** `ecfa3321-bd04-4dfd-87a0-6852ae3efdb4`
- **source:** onboarding
- **slug:** `hotel-europa-falcone-sicily-falcone`
- **città:** Falcone
- **indirizzo:** Via Nazionale, 306, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-falcone-sicily-falcone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1802659305178321868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-falcone-sicily-falcone.it.html

### 6. Hotel Trattoria 4 Stagioni
- **id:** `465b8758-c7fa-4656-8f68-c06ddadd9f09`
- **source:** onboarding
- **slug:** `hotel-trattoria-4-stagioni-falcone`
- **città:** Falcone
- **indirizzo:** Via Comunale Fiume, 7, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trattoria-4-stagioni-falcone
- **sito:** http://www.urlaub-sizilienit.de/
- **Google Maps:** https://maps.google.com/?cid=8715950328244096406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trattoria-4-stagioni-falcone.it.html

### 7. La Brezza B & B
- **id:** `8e032292-4186-40e4-8067-20b0789df54c`
- **source:** onboarding
- **slug:** `la-brezza-b-b-falcone`
- **città:** Falcone
- **indirizzo:** Via Maiolino, 165, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-brezza-b-b-falcone
- **sito:** http://www.labrezzabeb.it/
- **Google Maps:** https://maps.google.com/?cid=8422101716330340128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-brezza-b-b-falcone.it.html

### 8. La Casa Du Barone
- **id:** `43b5fd0e-cf97-437c-ba23-116f37c241a2`
- **source:** onboarding
- **slug:** `la-casa-du-barone-falcone`
- **città:** Falcone
- **indirizzo:** Via Nazionale, 168, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-du-barone-falcone
- **sito:** https://romeit.cyou/casa-barone-rha822
- **Google Maps:** https://maps.google.com/?cid=11274374901760614722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-du-barone-falcone.it.html

### 9. Le Stelle Del Tirreno
- **id:** `b69a547c-870e-4e1e-94ff-82665ba9b03d`
- **source:** onboarding
- **slug:** `le-stelle-del-tirreno-falcone`
- **città:** Falcone
- **indirizzo:** Via Giuseppe Mazzini, 13, 98060 Falcone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stelle-del-tirreno-falcone
- **sito:** https://le-stelle-del-tirreno.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1055581371117787706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stelle-del-tirreno-falcone.it.html

### 10. Albergo - Residence Mistef
- **id:** `d6b14bd1-b2fa-4db8-bed2-d9560ecb3b16`
- **source:** onboarding
- **slug:** `albergo-residence-mistef-altilia`
- **città:** Falerna
- **indirizzo:** Vincolo Autostradale A3 29, 88042 Falerna CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-mistef-altilia
- **sito:** https://guestdesk.eu/hotel-mistef-falerna
- **Google Maps:** https://maps.google.com/?cid=652249897028517291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-mistef-altilia.it.html

### 11. Hotel Ristorante Pizzeria Nido delle Rondini
- **id:** `6edd8cf0-df18-4c4b-aba4-0c4b1f6a8116`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-nido-delle-rondini-fallo`
- **città:** Fallo
- **indirizzo:** Corso Umberto I, numero 60, 66040 Fallo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-nido-delle-rondini-fallo
- **sito:** http://www.nidodellerondini.net/
- **Google Maps:** https://maps.google.com/?cid=2742800295883145614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-nido-delle-rondini-fallo.it.html

### 12. Hotel Al Giardino
- **id:** `8953d136-23d9-4531-bd6c-029fa8c55e18`
- **source:** onboarding
- **slug:** `hotel-al-giardino-fanna`
- **città:** Fanna
- **indirizzo:** Via Circonvallazione Nuova, 3, 33092 Fanna PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-giardino-fanna
- **sito:** http://www.algiardino.com/
- **Google Maps:** https://maps.google.com/?cid=13402751823936421380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-giardino-fanna.it.html

### 13. B&B Terrazza sul Mare
- **id:** `9baab347-adde-4528-abca-ad21bd4b4fe2`
- **source:** onboarding
- **slug:** `b-b-terrazza-sul-mare-fano`
- **città:** Fano
- **indirizzo:** Via Marzabotto, 10, 61032 Fano PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terrazza-sul-mare-fano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13854205125188376723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terrazza-sul-mare-fano.it.html

### 14. Castello Montegiove Country House
- **id:** `bfb45cd2-631e-49ca-892d-5e2a1f3cd7c8`
- **source:** onboarding
- **slug:** `castello-montegiove-country-house-fano`
- **città:** Fano
- **indirizzo:** Via Forcolo, 26/28/30, 61032 Fano PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-montegiove-country-house-fano
- **sito:** http://www.castellomontegiove.it/
- **Google Maps:** https://maps.google.com/?cid=6545611835582984192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-montegiove-country-house-fano.it.html

### 15. Fanesia Coliving
- **id:** `09c57320-9eed-48ac-a99c-c7e0a77afdbf`
- **source:** onboarding
- **slug:** `fanesia-coliving-campotosto`
- **città:** Fano Adriano
- **indirizzo:** Corso Vittorio Emanuele III', 9, 64044 Fano Adriano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fanesia-coliving-campotosto
- **sito:** https://book.octorate.com/octobook/site/reservation/index.xhtml?codice=35129
- **Google Maps:** https://maps.google.com/?cid=16704261711973987922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fanesia-coliving-campotosto.it.html

### 16. Albergo Ristorante S. Eufemia
- **id:** `f5f1eb19-e518-4435-bd01-817b7fa83cfd`
- **source:** onboarding
- **slug:** `albergo-ristorante-s-eufemia-fara-filiorum-petri`
- **città:** Fara Filiorum Petri
- **indirizzo:** Via Sant'Eufemia, 125, 66010 Fara Filiorum Petri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-s-eufemia-fara-filiorum-petri
- **sito:** https://albergo-ristorante-s.-eufemia.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=12581636085959396102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-s-eufemia-fara-filiorum-petri.it.html

### 17. B&B La Casa Della Nonna
- **id:** `ad50edc7-19b6-4ba3-abcd-f811252cfdf6`
- **source:** onboarding
- **slug:** `b-b-la-casa-della-nonna-fara-filiorum-petri`
- **città:** Fara Filiorum Petri
- **indirizzo:** Via di Rapino, 40, 66010 Fara Filiorum Petri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-della-nonna-fara-filiorum-petri
- **sito:** https://www.lacasadellanonnabb.it/
- **Google Maps:** https://maps.google.com/?cid=15325142285982587124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-della-nonna-fara-filiorum-petri.it.html

### 18. B&B La Dea Maja
- **id:** `4ca6e5f4-9e71-4253-8c6d-644e8ab4b585`
- **source:** onboarding
- **slug:** `b-b-la-dea-maja-fara-filiorum-petri`
- **città:** Fara Filiorum Petri
- **indirizzo:** Via Giardino, 54, 66010 Fara Filiorum Petri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dea-maja-fara-filiorum-petri
- **sito:** https://maja.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=4553824548302592251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dea-maja-fara-filiorum-petri.it.html

### 19. Agriturismo I Pascoli -Azienda Agricola Al Casot- cucina casalinga
- **id:** `ecd77a67-65d4-4aa3-9f1c-9e3f0fcaf180`
- **source:** onboarding
- **slug:** `agriturismo-i-pascoli-azienda-agricola-al-casot-fara-gera-d-adda`
- **città:** Fara Gera d'Adda
- **indirizzo:** Via Treviglio, 986, 24045 Fara Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-pascoli-azienda-agricola-al-casot-fara-gera-d-adda
- **sito:** https://www.agriturismoipascoli.com/
- **Google Maps:** https://maps.google.com/?cid=2376636998371006248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-pascoli-azienda-agricola-al-casot-fara-gera-d-adda.it.html

### 20. Botanique Hotel Vergani
- **id:** `80fd09b9-9d44-4633-b23d-23cac42277ac`
- **source:** onboarding
- **slug:** `botanique-hotel-vergani-fara-gera-d-adda`
- **città:** Fara Gera d'Adda
- **indirizzo:** Via Adda, 22, 24045 Fara Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/botanique-hotel-vergani-fara-gera-d-adda
- **sito:** http://www.botaniquehotelvergani.it/
- **Google Maps:** https://maps.google.com/?cid=8501344831064563335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/botanique-hotel-vergani-fara-gera-d-adda.it.html

### 21. B&b Villa Sofia CIN IT003065B4KE2KB9YH
- **id:** `f993edbf-c22e-473c-b72a-df6637f7ad64`
- **source:** onboarding
- **slug:** `b-b-villa-sofia-cin-it003065b4ke2kb9yh-arborio`
- **città:** Fara Novarese
- **indirizzo:** Via Don Giovanni Francione, 28073 Fara Novarese NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-sofia-cin-it003065b4ke2kb9yh-arborio
- **sito:** http://www.villasofiafaranovarese.it/
- **Google Maps:** https://maps.google.com/?cid=7216907288889622516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-sofia-cin-it003065b4ke2kb9yh-arborio.it.html

### 22. Centenario Affittacamere
- **id:** `8c83089c-8ad6-410e-9e71-5e4e754bd6fc`
- **source:** onboarding
- **slug:** `centenario-affittacamere-fara-novarese`
- **città:** Fara Novarese
- **indirizzo:** Via Mazzini, 10, 28073 Fara Novarese NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centenario-affittacamere-fara-novarese
- **sito:** https://www.centenariofaranovarese.it/
- **Google Maps:** https://maps.google.com/?cid=12139801161693815894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centenario-affittacamere-fara-novarese.it.html

### 23. Le Fare - Your rooms on the hill
- **id:** `8f64c8be-1657-42f8-9ee4-3ef164f6b3f0`
- **source:** onboarding
- **slug:** `le-fare-your-rooms-on-the-hill-fara-novarese`
- **città:** Fara Novarese
- **indirizzo:** Via Stazione, 4, 28073 Fara Novarese NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fare-your-rooms-on-the-hill-fara-novarese
- **sito:** https://lefare.it/
- **Google Maps:** https://maps.google.com/?cid=5491480306930374988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fare-your-rooms-on-the-hill-fara-novarese.it.html

### 24. Hotel Regina 3.0
- **id:** `9abd8a89-c1be-449c-a2db-3cb7787e7586`
- **source:** onboarding
- **slug:** `hotel-regina-3-0-fara-olivana-con-sola`
- **città:** Fara Olivana con Sola
- **indirizzo:** Via Provinciale, 35, 24058 Fara Olivana con Sola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-3-0-fara-olivana-con-sola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8313839669598663213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-3-0-fara-olivana-con-sola.it.html

### 25. La Sorgente
- **id:** `ddb868d1-9b5f-418a-92b7-916092ac25c2`
- **source:** onboarding
- **slug:** `la-sorgente-fara-san-martino`
- **città:** Fara San Martino
- **indirizzo:** Via S. Pietro, 2, 66015 Fara San Martino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sorgente-fara-san-martino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6963649363225927607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sorgente-fara-san-martino.it.html

### 26. Residence La Piazzetta
- **id:** `056558b7-324b-41cb-a7b1-9a52c026a9e2`
- **source:** onboarding
- **slug:** `residence-la-piazzetta-fara-san-martino`
- **città:** Fara San Martino
- **indirizzo:** Viale 4 Novembre, sn, 66015 Fara San Martino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-piazzetta-fara-san-martino
- **sito:** http://www.residencelapiazzetta.it/
- **Google Maps:** https://maps.google.com/?cid=14912516187017642601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-piazzetta-fara-san-martino.it.html

### 27. Agriturismo Dai Gobbi
- **id:** `c9765019-5ebb-4d34-b312-cafc78b8143b`
- **source:** onboarding
- **slug:** `agriturismo-dai-gobbi-fara-vicentino`
- **città:** Fara Vicentino
- **indirizzo:** Via Gobbi, 18, 36030 Fara Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dai-gobbi-fara-vicentino
- **sito:** https://dallavallegobbo.wixsite.com/agriturismo-dai-gobb
- **Google Maps:** https://maps.google.com/?cid=2943414047905645425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dai-gobbi-fara-vicentino.it.html

### 28. Ca' del Viaggiatore
- **id:** `ea554af3-63cc-4be0-b7f6-98d897776a00`
- **source:** onboarding
- **slug:** `ca-del-viaggiatore-farigliano`
- **città:** Farigliano
- **indirizzo:** Località Calcinera 48, 12060 Farigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-viaggiatore-farigliano
- **sito:** https://beb.it/cadelviaggiatore/it/?fbclid=IwAR0crj50G2u-3dIZEQh_ckLuFTmipKxjiPC5YVFJJcHmRwcq7mVfrnZKoo0
- **Google Maps:** https://maps.google.com/?cid=18112300393701206845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-viaggiatore-farigliano.it.html

### 29. Casa Belvedere
- **id:** `53abeb33-8eda-4721-a243-3212a07d7c2f`
- **source:** onboarding
- **slug:** `casa-belvedere-farigliano`
- **città:** Farigliano
- **indirizzo:** 12060 Farigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-belvedere-farigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17760886301456593510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-belvedere-farigliano.it.html

### 30. Cascina Stralla
- **id:** `960d9bed-cc44-45eb-8c29-ca41471b3f21`
- **source:** onboarding
- **slug:** `cascina-stralla-farigliano`
- **città:** Farigliano
- **indirizzo:** Località Piancerreto, 12060 Farigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-stralla-farigliano
- **sito:** http://www.cascinastralla.it/
- **Google Maps:** https://maps.google.com/?cid=807879511542128391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-stralla-farigliano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
