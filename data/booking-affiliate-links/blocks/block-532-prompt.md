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

## Batch 532 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. LUMIE DI SICILIA
- **id:** `a3891a5a-2ba4-4ae9-b94b-6773ce00567f`
- **source:** onboarding
- **slug:** `lumie-di-sicilia-porto-empedocle`
- **città:** Porto Empedocle
- **indirizzo:** Via Platani PIANO, TERRA, 92014 Porto Empedocle AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lumie-di-sicilia-porto-empedocle
- **sito:** https://evelynstravelexperience.eu/lumie-di-sicilia-porto-empedocle-italy
- **Google Maps:** https://maps.google.com/?cid=16882402048541118540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lumie-di-sicilia-porto-empedocle.it.html

### 2. Albergo RISTO' Italia
- **id:** `ca7854f5-94b8-4cc5-aeca-8976bfcc8d63`
- **source:** onboarding
- **slug:** `albergo-risto-italia-porto-tolle`
- **città:** Porto Tolle
- **indirizzo:** Via Giacomo Matteotti, 471, 45018 Porto Tolle RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-risto-italia-porto-tolle
- **sito:** http://albergoitalia.octosite.net/
- **Google Maps:** https://maps.google.com/?cid=13548702916048351408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-risto-italia-porto-tolle.it.html

### 3. Ponte Molo - Hotel
- **id:** `584d5728-92be-456f-ac6f-0fc5c4842ed8`
- **source:** onboarding
- **slug:** `ponte-molo-hotel-porto-tolle`
- **città:** Porto Tolle
- **indirizzo:** Via Borgo Molo, 5, 45018 Porto Tolle RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ponte-molo-hotel-porto-tolle
- **sito:** https://pontemolo.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=10301557437595734039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ponte-molo-hotel-porto-tolle.it.html

### 4. Hotel Libyssonis
- **id:** `bd7d3cda-f522-4254-90e5-df587be578d4`
- **source:** onboarding
- **slug:** `hotel-libyssonis-porto-torres`
- **città:** Porto Torres
- **indirizzo:** Via del Lentischio, 1, 07046 Porto Torres SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-libyssonis-porto-torres
- **sito:** http://www.hotellibyssonis.it/camere.htm#.WnltWK7iaUk
- **Google Maps:** https://maps.google.com/?cid=8466116657409350054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-libyssonis-porto-torres.it.html

### 5. Albergo del Sole
- **id:** `e0f95560-1e1d-4eaf-84c0-32df0a7dc22e`
- **source:** onboarding
- **slug:** `albergo-del-sole-aurano`
- **città:** Porto Valtravaglia
- **indirizzo:** Piazza Imbarcadero, 18, 21010 Porto Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-sole-aurano
- **sito:** https://www.hoteldelsolelagomaggiore.com/
- **Google Maps:** https://maps.google.com/?cid=15437683316979758368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-sole-aurano.it.html

### 6. Albergo Ristorante Il Pescatore
- **id:** `b13a55fe-8992-475f-ade8-766cb0dc91c1`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-pescatore-porto-valtravaglia`
- **città:** Porto Valtravaglia
- **indirizzo:** Via Varese, 4, 21010 Porto Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-pescatore-porto-valtravaglia
- **sito:** http://albergopescatore.com/
- **Google Maps:** https://maps.google.com/?cid=2103964639803394478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-pescatore-porto-valtravaglia.it.html

### 7. B&B Tana del ghiro-Ligurno-Porto Valtravaglia-Lago Maggiore-Varese
- **id:** `3378f2d2-3b14-42d5-99ba-41f1bc20aa6e`
- **source:** onboarding
- **slug:** `b-b-tana-del-ghiro-ligurno-porto-valtravaglia-la-porto-valtravaglia`
- **città:** Porto Valtravaglia
- **indirizzo:** Via San Rocco, 18, 21010 Porto Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tana-del-ghiro-ligurno-porto-valtravaglia-la-porto-valtravaglia
- **sito:** http://www.tanadelghiroligurno.it/
- **Google Maps:** https://maps.google.com/?cid=17008931888183002086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tana-del-ghiro-ligurno-porto-valtravaglia-la-porto-valtravaglia.it.html

### 8. Ristorante Locanda 7 Mari
- **id:** `74503ab3-896f-4f9a-9801-1f32683eeb62`
- **source:** onboarding
- **slug:** `ristorante-locanda-7-mari-porto-viro`
- **città:** Porto Viro
- **indirizzo:** Via Luigi Pirandello, 1, 45014 Porto Viro RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-7-mari-porto-viro
- **sito:** http://www.ristorantelocanda7mari.com/
- **Google Maps:** https://maps.google.com/?cid=17341227481787410631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-7-mari-porto-viro.it.html

### 9. Belmond Hotel Splendido
- **id:** `188ccbdb-6205-4bdc-883d-d94e81bc6582`
- **source:** onboarding
- **slug:** `belmond-hotel-splendido-portofino`
- **città:** Portofino
- **indirizzo:** Via Roma 2, 16034 Portofino (GE), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmond-hotel-splendido-portofino
- **sito:** https://www.belmond.com/hotels/europe/italy/portofino/belmond-hotel-splendido/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Belmond%20Hotel%20Splendido%20Via%20Roma%202%2C%2016034%20Portofino%20(GE)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmond-hotel-splendido-portofino.it.html

### 10. Eight Hotel Portofino, an SLH Hotel
- **id:** `44f6e314-4b23-48cb-a478-5d981f1562ec`
- **source:** onboarding
- **slug:** `eight-hotel-portofino-an-slh-hotel-portofino`
- **città:** Portofino
- **indirizzo:** Via del Fondaco, 11, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eight-hotel-portofino-an-slh-hotel-portofino
- **sito:** https://portofino.eighthotels.it/
- **Google Maps:** https://maps.google.com/?cid=17646413228289847932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eight-hotel-portofino-an-slh-hotel-portofino.it.html

### 11. Hotel Eden
- **id:** `7549a680-7739-4387-ba33-3cd7d1b1bb98`
- **source:** onboarding
- **slug:** `hotel-eden-portofino`
- **città:** Portofino
- **indirizzo:** Vico Dritto, 18/20, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-portofino
- **sito:** http://www.hoteledenportofino.com/
- **Google Maps:** https://maps.google.com/?cid=11008035066738984891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-portofino.it.html

### 12. Hotel Nazionale
- **id:** `12bf207f-4c3f-4970-82d7-60a5f4ce71b9`
- **source:** onboarding
- **slug:** `hotel-nazionale-portofino`
- **città:** Portofino
- **indirizzo:** Vico Dritto, 3, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nazionale-portofino
- **sito:** http://www.nazionaleportofino.com/
- **Google Maps:** https://maps.google.com/?cid=9174884976675911148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nazionale-portofino.it.html

### 13. Hotel Piccolo Portofino
- **id:** `7b42587a-8561-477f-bee8-b9498b1f62bb`
- **source:** onboarding
- **slug:** `hotel-piccolo-portofino-portofino`
- **città:** Portofino
- **indirizzo:** Via Duca degli Abruzzi, 31, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-portofino-portofino
- **sito:** https://uvethotels.com/piccolohotel/?utm_source=google&utm_medium=GMB&utm_campaign=link_profilo
- **Google Maps:** https://maps.google.com/?cid=5796346003264615073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-portofino-portofino.it.html

### 14. Splendido Mare, A Belmond Hotel, Portofino
- **id:** `47a2c4ce-d8b2-4c38-98d5-9bb5a330b390`
- **source:** onboarding
- **slug:** `splendido-mare-a-belmond-hotel-portofino-portofino`
- **città:** Portofino
- **indirizzo:** Via Roma, 2, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/splendido-mare-a-belmond-hotel-portofino-portofino
- **sito:** https://www.belmond.com/hotels/europe/italy/portofino/belmond-splendido-mare/?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=13063967582004449220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/splendido-mare-a-belmond-hotel-portofino-portofino.it.html

### 15. Splendido, a Belmond Hotel,
- **id:** `24b4e918-cf67-4b38-bce1-baaa86347a61`
- **source:** onboarding
- **slug:** `splendido-a-belmond-hotel-portofino`
- **città:** Portofino
- **indirizzo:** Viale Baratta, 16, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/splendido-a-belmond-hotel-portofino
- **sito:** https://www.belmond.com/hotels/europe/italy/portofino/belmond-hotel-splendido/?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=8325248598433590302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/splendido-a-belmond-hotel-portofino.it.html

### 16. Villa Beatrice
- **id:** `e45aaafa-20ae-4b9e-b72b-35ffe0f819fa`
- **source:** onboarding
- **slug:** `villa-beatrice-portofino`
- **città:** Portofino
- **indirizzo:** Via Duca degli Abruzzi, 60, 16034 Portofino GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-beatrice-portofino
- **sito:** https://www.belmond.com/hotels/europe/italy/portofino/belmond-hotel-splendido/villa-beatrice
- **Google Maps:** https://maps.google.com/?cid=4414499381319129926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-beatrice-portofino.it.html

### 17. Hotel Spessotto
- **id:** `686f80dd-a417-4929-87da-948ae37575b5`
- **source:** onboarding
- **slug:** `hotel-spessotto-portogruaro`
- **città:** Portogruaro
- **indirizzo:** Via Roma, 2, 30026 Portogruaro VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spessotto-portogruaro
- **sito:** http://www.hotelspessotto.it/?utm_source=googlemaps&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=3227376670042254933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spessotto-portogruaro.it.html

### 18. Hotel Sport Portogruaro
- **id:** `d1df5b4b-f057-4ed3-85d4-55cab7534f02`
- **source:** onboarding
- **slug:** `hotel-sport-portogruaro-portogruaro`
- **città:** Portogruaro
- **indirizzo:** Via Stadio, 4, 30026 Portogruaro VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sport-portogruaro-portogruaro
- **sito:** http://www.hotelsportportogruaro.it/
- **Google Maps:** https://maps.google.com/?cid=2342234015423709019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sport-portogruaro-portogruaro.it.html

### 19. Hotel Lido degli Spagnoli
- **id:** `62065875-b9d2-47bf-bbee-759912e0cbab`
- **source:** onboarding
- **slug:** `hotel-lido-degli-spagnoli-portoscuso`
- **città:** Portoscuso
- **indirizzo:** Viale Adriatico, 32, 09010 Portoscuso CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-degli-spagnoli-portoscuso
- **sito:** https://www.lidodeglispagnoli.com/
- **Google Maps:** https://maps.google.com/?cid=10882654736830220181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-degli-spagnoli-portoscuso.it.html

### 20. Affittacamere Belvedere - Deluxe Room
- **id:** `6234819b-dc59-45ab-972e-3a513f5c67de`
- **source:** onboarding
- **slug:** `affittacamere-belvedere-deluxe-room-belvedere-langhe`
- **città:** Posada
- **indirizzo:** 08020 Posada NU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-belvedere-deluxe-room-belvedere-langhe
- **sito:** https://www.bluepillow.it/search/64860d4e7f7e24c1922e95cf/872077405?dest=bkng&cat=House&lat=40.63559&lng=9.72051&language=it
- **Google Maps:** https://maps.google.com/?cid=17798763118885610329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-belvedere-deluxe-room-belvedere-langhe.it.html

### 21. Ristorante Albergo Al Garibaldino
- **id:** `513782e9-3677-4309-bfee-a09e6229a13a`
- **source:** onboarding
- **slug:** `ristorante-albergo-al-garibaldino-posina`
- **città:** Posina
- **indirizzo:** Via Sareo, 5, 36010 Posina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-al-garibaldino-posina
- **sito:** http://www.garibaldino.com/
- **Google Maps:** https://maps.google.com/?cid=7394378237023303979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-al-garibaldino-posina.it.html

### 22. Affittacamere - Il Canneto Positano
- **id:** `a7ada140-34ba-40c4-a0a3-6b4272468d2b`
- **source:** onboarding
- **slug:** `affittacamere-il-canneto-positano-positano`
- **città:** Positano
- **indirizzo:** V. G. Marconi, 87, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-canneto-positano-positano
- **sito:** http://www.ilcannetopositano.it/
- **Google Maps:** https://maps.google.com/?cid=15245886148231807433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-canneto-positano-positano.it.html

### 23. Agriturismo Country House "Rifugio Degli Dei"
- **id:** `e90acfce-adf6-4769-a41d-d1ad9bcddb78`
- **source:** onboarding
- **slug:** `agriturismo-country-house-rifugio-degli-dei-calvizzano`
- **città:** Positano
- **indirizzo:** Via Arienzo, 43, 84017 Positano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-country-house-rifugio-degli-dei-calvizzano
- **sito:** http://www.rifugiodeglidei.it/
- **Google Maps:** https://maps.google.com/?cid=10044507021363417829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-country-house-rifugio-degli-dei-calvizzano.it.html

### 24. B&B Mamma Rosa
- **id:** `909cf384-e67f-42e2-8445-fd2d1777ef4f`
- **source:** onboarding
- **slug:** `b-b-mamma-rosa-positano`
- **città:** Positano
- **indirizzo:** V. Tagliata, 79, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mamma-rosa-positano
- **sito:** https://mammarosapositano.com/en/Rates
- **Google Maps:** https://maps.google.com/?cid=10937822254868907178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mamma-rosa-positano.it.html

### 25. Bacio del Sole B&B
- **id:** `be1dc354-2041-4982-bcbb-727148669e48`
- **source:** onboarding
- **slug:** `bacio-del-sole-b-b-positano`
- **città:** Positano
- **indirizzo:** Via Arco, 1, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bacio-del-sole-b-b-positano
- **sito:** http://www.baciodelsole.com/
- **Google Maps:** https://maps.google.com/?cid=15758347114333158090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bacio-del-sole-b-b-positano.it.html

### 26. Bed & Breakfast La Maliosa Di Felice Murano
- **id:** `1234f7e9-fb28-4a80-b28c-ab4f2f0b573e`
- **source:** onboarding
- **slug:** `bed-breakfast-la-maliosa-di-felice-murano-positano`
- **città:** Positano
- **indirizzo:** Via Arienzo, 74, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-maliosa-di-felice-murano-positano
- **sito:** https://hotelscheck-in.com/lamaliosa-d-arienzo/it/
- **Google Maps:** https://maps.google.com/?cid=8943866178878588168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-maliosa-di-felice-murano-positano.it.html

### 27. Bed and Breakfast Il Pertuso
- **id:** `f5a334c0-0c6c-4539-ac51-9c4cd10b83a6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-pertuso-positano`
- **città:** Positano
- **indirizzo:** Via Monsignor Vito Talamo, 45, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-pertuso-positano
- **sito:** https://bed-and-breakfast-pertuso.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=215605866854450347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-pertuso-positano.it.html

### 28. Casa Buonocore Bed and Breakfast
- **id:** `34298052-d610-41c8-b00f-186d7f6ba0d5`
- **source:** onboarding
- **slug:** `casa-buonocore-bed-and-breakfast-positano`
- **città:** Positano
- **indirizzo:** Via Cristoforo Colombo, 77, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-buonocore-bed-and-breakfast-positano
- **sito:** https://hotelscheck-in.com/casabuonocore/it/
- **Google Maps:** https://maps.google.com/?cid=15126614622536172741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-buonocore-bed-and-breakfast-positano.it.html

### 29. Casa Mariagrazia b&b Positano
- **id:** `d736475b-8621-4daf-a9ce-e445d746bf1e`
- **source:** onboarding
- **slug:** `casa-mariagrazia-b-b-positano-positano`
- **città:** Positano
- **indirizzo:** Via Montepertuso, 74, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mariagrazia-b-b-positano-positano
- **sito:** http://www.colledellara.it/
- **Google Maps:** https://maps.google.com/?cid=11712583048013214486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mariagrazia-b-b-positano-positano.it.html

### 30. Casa Nilde Positano
- **id:** `567f0988-4111-42c8-9bdd-b0b042d080df`
- **source:** onboarding
- **slug:** `casa-nilde-positano-positano`
- **città:** Positano
- **indirizzo:** Viale Pasitea, 314, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nilde-positano-positano
- **sito:** http://www.bbcasanildepositano.com/
- **Google Maps:** https://maps.google.com/?cid=9526714901182246724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nilde-positano-positano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
