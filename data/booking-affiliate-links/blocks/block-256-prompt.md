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

## Batch 256 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Stagione dell'Arte B&B LGBTQ+ Friendly
- **id:** `b217787b-b041-4035-9780-147d2d4dcd34`
- **source:** onboarding
- **slug:** `la-stagione-dell-arte-b-b-lgbtq-friendly-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Sotto la Chiesa, 227, 55040 Stiava LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stagione-dell-arte-b-b-lgbtq-friendly-camaiore
- **sito:** http://www.lastagionedellarte.it/
- **Google Maps:** https://maps.google.com/?cid=3431873598108267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stagione-dell-arte-b-b-lgbtq-friendly-camaiore.it.html

### 2. Locanda al Colle
- **id:** `fc274b34-2fa5-4e7c-ae89-4bed268a755e`
- **source:** onboarding
- **slug:** `locanda-al-colle-camaiore`
- **città:** Camaiore
- **indirizzo:** Via La Stretta, 231, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-colle-camaiore
- **sito:** http://www.locandaalcolle.com/
- **Google Maps:** https://maps.google.com/?cid=11873288390813952309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-colle-camaiore.it.html

### 3. locanda le monache
- **id:** `63098363-0e58-4f07-8bad-d3978903e882`
- **source:** onboarding
- **slug:** `locanda-le-monache-camaiore`
- **città:** Camaiore
- **indirizzo:** Piazza XXIX Maggio, 36, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-le-monache-camaiore
- **sito:** http://www.lemonache.com/
- **Google Maps:** https://maps.google.com/?cid=16797198537821943286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-le-monache-camaiore.it.html

### 4. Villa Borgovecchio B&B
- **id:** `82942ebf-7bbe-4205-8c0a-ccbb39259888`
- **source:** onboarding
- **slug:** `villa-borgovecchio-b-b-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Marcello Lucchesi, 1639, 55041 Pedona LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-borgovecchio-b-b-camaiore
- **sito:** http://www.villaborgovecchio.it/
- **Google Maps:** https://maps.google.com/?cid=10032937709612766718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-borgovecchio-b-b-camaiore.it.html

### 5. Villa La Bianca
- **id:** `53a69497-3b67-4dad-8b82-f8da75779c95`
- **source:** onboarding
- **slug:** `villa-la-bianca-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Nuova, Località Lombrici, 825, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-bianca-camaiore
- **sito:** http://www.villalabianca.com/
- **Google Maps:** https://maps.google.com/?cid=13621522575677471281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-bianca-camaiore.it.html

### 6. Villa Liberty Versilia
- **id:** `d766da57-72e0-4942-85dd-2ae07450383f`
- **source:** onboarding
- **slug:** `villa-liberty-versilia-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Cardinale Pellegrinetti, 27, 55041 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-liberty-versilia-camaiore
- **sito:** https://www.villalibertyversilia.it/
- **Google Maps:** https://maps.google.com/?cid=7800907646166945953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-liberty-versilia-camaiore.it.html

### 7. Villa Lombardi Bed & Breakfast
- **id:** `f44ee2b3-a6cd-4b00-8e1e-3b915b3c572e`
- **source:** onboarding
- **slug:** `villa-lombardi-bed-breakfast-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Cesare Battisti, 17, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lombardi-bed-breakfast-camaiore
- **sito:** http://www.villalombardi.it/
- **Google Maps:** https://maps.google.com/?cid=11377223049118681784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lombardi-bed-breakfast-camaiore.it.html

### 8. Ai 4 Gatti B&B
- **id:** `01a046ff-f050-4b43-a716-310da77f7e88`
- **source:** onboarding
- **slug:** `ai-4-gatti-b-b-ailoche`
- **città:** Camandona
- **indirizzo:** Frazione Vacchiero, 21, 13821 Camandona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-4-gatti-b-b-ailoche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14578484934616500008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-4-gatti-b-b-ailoche.it.html

### 9. Albergo Ristorante Bucaneve
- **id:** `913983c7-acee-46c6-8422-ed9dac14d0e6`
- **source:** onboarding
- **slug:** `albergo-ristorante-bucaneve-camandona`
- **città:** Camandona
- **indirizzo:** SP232, 232, 13824 Bielmonte BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bucaneve-camandona
- **sito:** http://www.bucaneve.eu/
- **Google Maps:** https://maps.google.com/?cid=2272640403838043727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bucaneve-camandona.it.html

### 10. B&B Emanuela
- **id:** `959a4f82-eea4-4515-ad88-0b924c4ea4bf`
- **source:** onboarding
- **slug:** `b-b-emanuela-camandona`
- **città:** Camandona
- **indirizzo:** Frazione Bianco, 19, 13821 Camandona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-emanuela-camandona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9340248040029058594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-emanuela-camandona.it.html

### 11. Black-rose
- **id:** `13c09434-e1ff-45cf-9226-e92a2dc93308`
- **source:** onboarding
- **slug:** `black-rose-camandona`
- **città:** Camandona
- **indirizzo:** Frazione Bianco, 32, 13821 Camandona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/black-rose-camandona
- **sito:** http://black-rose.it/
- **Google Maps:** https://maps.google.com/?cid=5142026007738029999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/black-rose-camandona.it.html

### 12. Agrigento Valle Dei Templi Pool Garden
- **id:** `f138a3be-98b0-46e4-974f-d3b4dea67f42`
- **source:** onboarding
- **slug:** `agrigento-valle-dei-templi-pool-garden-camastra`
- **città:** Camastra
- **indirizzo:** Via Vecchio, 19/interno 1, 92020 Camastra AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrigento-valle-dei-templi-pool-garden-camastra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12061272969523028640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrigento-valle-dei-templi-pool-garden-camastra.it.html

### 13. Agriturismo Baglio San Nicola
- **id:** `779a4222-20c7-4c8c-837e-e6f2a68276db`
- **source:** onboarding
- **slug:** `agriturismo-baglio-san-nicola-camastra`
- **città:** Camastra
- **indirizzo:** snc, 92028 San Nicola AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-baglio-san-nicola-camastra
- **sito:** http://www.bagliosannicola.it/
- **Google Maps:** https://maps.google.com/?cid=16403862163755692782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-baglio-san-nicola-camastra.it.html

### 14. Agriturismo Raffo
- **id:** `e38639f5-05aa-44b1-88cc-e73493e48c77`
- **source:** onboarding
- **slug:** `agriturismo-raffo-camastra`
- **città:** Camastra
- **indirizzo:** S.P. 12 Naro - Campobello di Licata, 92028 C.da Bongiorno, Naro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-raffo-camastra
- **sito:** http://www.agriturismoraffo.it/
- **Google Maps:** https://maps.google.com/?cid=4582454235652177898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-raffo-camastra.it.html

### 15. B&B MEDITERRANEO mare e sole
- **id:** `7216d705-c4e3-4e1d-9055-ed8d5f07dd01`
- **source:** onboarding
- **slug:** `b-b-mediterraneo-mare-e-sole-camastra`
- **città:** Camastra
- **indirizzo:** Viale Gibildolce, 73, 92044 Marina di Palma AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mediterraneo-mare-e-sole-camastra
- **sito:** http://www.mediterraneobb.com/
- **Google Maps:** https://maps.google.com/?cid=6709189976898677845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mediterraneo-mare-e-sole-camastra.it.html

### 16. B&B The Liberty Palace
- **id:** `eea07132-97d7-428f-82dc-64d407934020`
- **source:** onboarding
- **slug:** `b-b-the-liberty-palace-camastra`
- **città:** Camastra
- **indirizzo:** Via Libertà, 50, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-liberty-palace-camastra
- **sito:** https://thelibertypalacecampobello.com/
- **Google Maps:** https://maps.google.com/?cid=10915006244529593740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-liberty-palace-camastra.it.html

### 17. Daedalium Cultural Resort - B&B
- **id:** `43bb8612-0705-4f20-9585-5f3caaddcf09`
- **source:** onboarding
- **slug:** `daedalium-cultural-resort-b-b-camastra`
- **città:** Camastra
- **indirizzo:** Capreria Contrada, Viale Gibildolce, 92044 Palma di Montechiaro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/daedalium-cultural-resort-b-b-camastra
- **sito:** https://www.daedalium.it/
- **Google Maps:** https://maps.google.com/?cid=7808019953397040834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/daedalium-cultural-resort-b-b-camastra.it.html

### 18. Il Covo degli Artisti
- **id:** `e40af87e-eeb5-49a5-8b0a-795ac47d2c97`
- **source:** onboarding
- **slug:** `il-covo-degli-artisti-camastra`
- **città:** Camastra
- **indirizzo:** Via Falcone e Borsellino, 22, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-covo-degli-artisti-camastra
- **sito:** http://www.covoartistibeb.it/
- **Google Maps:** https://maps.google.com/?cid=9150697447623409975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-covo-degli-artisti-camastra.it.html

### 19. La Collina sul Mare
- **id:** `4157accb-1e9b-4df7-b167-54b43711aea4`
- **source:** onboarding
- **slug:** `la-collina-sul-mare-camastra`
- **città:** Camastra
- **indirizzo:** Viale Gibildolce, 125, 92044 Palma di Montechiaro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-sul-mare-camastra
- **sito:** https://lacollinasulmareresort.it/
- **Google Maps:** https://maps.google.com/?cid=5555012640729910180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-sul-mare-camastra.it.html

### 20. La Dimora del Duca
- **id:** `509a0dc5-0db2-4126-9021-26ae3bdbbac7`
- **source:** onboarding
- **slug:** `la-dimora-del-duca-camastra`
- **città:** Camastra
- **indirizzo:** Via Abate Meli, 28, 92044 Palma di Montechiaro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-duca-camastra
- **sito:** https://www.ladimoradelduca.com/
- **Google Maps:** https://maps.google.com/?cid=6896029188460449696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-duca-camastra.it.html

### 21. TERRAZZE CHIARAMONTANE | B&B | HOTEL | SICILIA | VALLE DEI TEMPLI | AGRIGENTO | GATTOPARDO | VISTA MARE | VIAGGI | GATTOPARDO
- **id:** `1e665685-df4e-4aac-bfc0-ed5d0e1dbf87`
- **source:** onboarding
- **slug:** `terrazze-chiaramontane-b-b-hotel-sicilia-valle-d-camastra`
- **città:** Camastra
- **indirizzo:** Via Lipari, 21, 92044 Marina di Palma AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazze-chiaramontane-b-b-hotel-sicilia-valle-d-camastra
- **sito:** https://www.terrazzechiaramontane.it/
- **Google Maps:** https://maps.google.com/?cid=11695087598070656252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazze-chiaramontane-b-b-hotel-sicilia-valle-d-camastra.it.html

### 22. White House R&B
- **id:** `aaa33af8-477b-4f49-8bcb-fbf4adf5cae8`
- **source:** onboarding
- **slug:** `white-house-r-b-camastra`
- **città:** Camastra
- **indirizzo:** Contrada Giangaragano, 92029 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-house-r-b-camastra
- **sito:** https://www.booking.com/hotel/it/white-house-r-amp-b.it.html?aid=2311236&label=it-it-booking-mobile-STJe0EVLbA4wAwDsp5OoTwSM652829000329:pl:ta:p1:p2:ac:ap:neg:fi:tikwd-65526620:lp1008279:li:dem:dm&sid=88347b059713cbdfab5677127195c624&all_sr_blocks=1400064601_412000634_2_1_0&checkin=2025-04-22&checkout=2025-04-23&dest_id=-112799&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1400064601_412000634_2_1_0&hpos=1&matching_block_id=1400064601_412000634_2_1_0&no_rooms=1&req_adults=2&req_children=0&room1=A,A&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1400064601_412000634_2_1_0__5000&srepoch=1745339044&srpvid=483d7351802103be&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=9027998160938980916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-house-r-b-camastra.it.html

### 23. Agriturismo La Torrazza
- **id:** `9f0d5bba-c103-412a-ae22-853c3217a63c`
- **source:** onboarding
- **slug:** `agriturismo-la-torrazza-brugherio`
- **città:** Cambiago
- **indirizzo:** Via G. Matteotti, 2C, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-torrazza-brugherio
- **sito:** https://www.agriturismolatorrazza.com/
- **Google Maps:** https://maps.google.com/?cid=6831978778592613766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-torrazza-brugherio.it.html

### 24. Albergo Brioschi
- **id:** `27dd2966-5c20-4e2f-9d92-b7e31631962a`
- **source:** onboarding
- **slug:** `albergo-brioschi-bernareggio`
- **città:** Cambiago
- **indirizzo:** Via G. Matteotti, 20, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-brioschi-bernareggio
- **sito:** https://www.albergobrioschitorrazza.it/
- **Google Maps:** https://maps.google.com/?cid=5778284652066453121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-brioschi-bernareggio.it.html

### 25. AS Hotel Cambiago
- **id:** `a2724646-0f6b-4a00-bc10-0f249107c865`
- **source:** onboarding
- **slug:** `as-hotel-cambiago-cambiago`
- **città:** Cambiago
- **indirizzo:** Vle delle Industrie, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/as-hotel-cambiago-cambiago
- **sito:** http://www.ashotelcambiago.it/
- **Google Maps:** https://maps.google.com/?cid=654197675583696428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/as-hotel-cambiago-cambiago.it.html

### 26. B&B La Casetta Cambiago
- **id:** `8b6876ba-5b68-48d0-883b-e07662b880be`
- **source:** onboarding
- **slug:** `b-b-la-casetta-cambiago-aicurzio`
- **città:** Cambiago
- **indirizzo:** Via Cavour, 41, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-cambiago-aicurzio
- **sito:** https://www.lacasettacambiago.it/it
- **Google Maps:** https://maps.google.com/?cid=16032754061248844832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-cambiago-aicurzio.it.html

### 27. Chiuso
- **id:** `5f69ffa5-4dd5-4796-a9df-3794d9c34ee9`
- **source:** onboarding
- **slug:** `chiuso-cambiago`
- **città:** Cambiago
- **indirizzo:** Via Oberdan, 14, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiuso-cambiago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14724218391500548911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiuso-cambiago.it.html

### 28. Garden Clorofilla Cambiago MI
- **id:** `56d80a05-f7b5-4e43-b1f5-1143f52926bf`
- **source:** onboarding
- **slug:** `garden-clorofilla-cambiago-mi-cambiago`
- **città:** Cambiago
- **indirizzo:** Via A. Manzoni, 60, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-clorofilla-cambiago-mi-cambiago
- **sito:** http://gardenclorofilla.it/
- **Google Maps:** https://maps.google.com/?cid=10909583267629977994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-clorofilla-cambiago-mi-cambiago.it.html

### 29. Locanda Clorofilla Agriturismo Cambiago
- **id:** `97895dbd-b836-48a8-8aec-73e9af05dc9b`
- **source:** onboarding
- **slug:** `locanda-clorofilla-agriturismo-cambiago-cambiago`
- **città:** Cambiago
- **indirizzo:** Via A. Manzoni, 60, 20040 Cambiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-clorofilla-agriturismo-cambiago-cambiago
- **sito:** http://www.gardenclorofilla.it/
- **Google Maps:** https://maps.google.com/?cid=9061490153077272650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-clorofilla-agriturismo-cambiago-cambiago.it.html

### 30. Hotel Panorama
- **id:** `e8fb53f0-dc55-49d5-8112-1951cdafe476`
- **source:** onboarding
- **slug:** `hotel-panorama-cambiano`
- **città:** Cambiano
- **indirizzo:** Via Alessandro Volta, 2, 10020 Cambiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-cambiano
- **sito:** http://www.hotelpanorama.org/
- **Google Maps:** https://maps.google.com/?cid=8265651457946403680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-cambiano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
