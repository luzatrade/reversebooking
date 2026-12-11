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

## Batch 456 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. The Savoy Hotel & Beach Club
- **id:** `28bbc518-c019-4535-ac3b-2cab17dd9580`
- **source:** onboarding
- **slug:** `the-savoy-hotel-beach-club-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 425 Ocean Dr, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-savoy-hotel-beach-club-miami-beach
- **sito:** https://www.savoy-miami.com/
- **Google Maps:** https://maps.google.com/?cid=12779626427325572426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-savoy-hotel-beach-club-miami-beach.it.html

### 2. The Setai, Miami Beach
- **id:** `3f6ca3d1-7c12-4a22-9f2b-56a93d9c849e`
- **source:** onboarding
- **slug:** `the-setai-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 2001 Collins Ave, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-setai-miami-beach
- **sito:** https://www.thesetaihotel.com/?utm_source=local&utm_campaign=GMB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7179072685434826191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-setai-miami-beach.it.html

### 3. Albergo Ristorante La Genzianella
- **id:** `e4cbc984-1e0f-4111-8cca-98948565805a`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-genzianella-miasino`
- **città:** Miasino
- **indirizzo:** Via per Armeno, 10, 28010 Miasino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-genzianella-miasino
- **sito:** http://www.lagenzianellahotel.it/
- **Google Maps:** https://maps.google.com/?cid=2093772068166539960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-genzianella-miasino.it.html

### 4. B&B Lavanda e Rosmarino
- **id:** `d0ac8274-fe5e-4e78-84f3-fbfc0639105a`
- **source:** onboarding
- **slug:** `b-b-lavanda-e-rosmarino-miasino`
- **città:** Miasino
- **indirizzo:** Via Martelli, 33, 28010 Miasino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lavanda-e-rosmarino-miasino
- **sito:** http://www.beblavandaerosmarino.it/
- **Google Maps:** https://maps.google.com/?cid=11746737176010647817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lavanda-e-rosmarino-miasino.it.html

### 5. Locanda Tempi Lontani
- **id:** `27b02475-2b4e-4f7b-a3ca-10b68324757b`
- **source:** onboarding
- **slug:** `locanda-tempi-lontani-miasino`
- **città:** Miasino
- **indirizzo:** Via Umberto I, 3, 28010 Miasino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-tempi-lontani-miasino
- **sito:** http://www.tempilontani.com/
- **Google Maps:** https://maps.google.com/?cid=9887733315836737811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-tempi-lontani-miasino.it.html

### 6. Hotel Milano e Ristorante Carpinus
- **id:** `ddc92514-c1ff-4cc1-bf26-0d4420affec3`
- **source:** onboarding
- **slug:** `hotel-milano-e-ristorante-carpinus-miazzina`
- **città:** Miazzina
- **indirizzo:** Piazza Luigi Secchi, 3, 28817 Miazzina VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-e-ristorante-carpinus-miazzina
- **sito:** https://hotelmilanomiazzina.com/
- **Google Maps:** https://maps.google.com/?cid=10356395169895020540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-e-ristorante-carpinus-miazzina.it.html

### 7. Agriturismo Montupoli
- **id:** `c95256a6-d9bd-4c15-a1de-56669e29d62b`
- **source:** onboarding
- **slug:** `agriturismo-montupoli-miglianico`
- **città:** Miglianico
- **indirizzo:** Via Montupoli Avenna, 99, 66010 Miglianico CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-montupoli-miglianico
- **sito:** https://agriturismomontupoli.hotelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1940982294232664311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-montupoli-miglianico.it.html

### 8. Via Vico IV San Rocco ,7
- **id:** `df76abb3-42e7-4503-8b29-0eb32bebb40f`
- **source:** onboarding
- **slug:** `via-vico-iv-san-rocco-7-miglianico`
- **città:** Miglianico
- **indirizzo:** Vico III S. Rocco, 2, 66010 Miglianico CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-vico-iv-san-rocco-7-miglianico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9511716241696687616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-vico-iv-san-rocco-7-miglianico.it.html

### 9. Albergo Diffuso Il Miglio
- **id:** `6fefa371-a295-4cf3-bcac-02e09e96dd47`
- **source:** onboarding
- **slug:** `albergo-diffuso-il-miglio-miglierina`
- **città:** Miglierina
- **indirizzo:** Via Francesco Cilea, 1, 88040 Miglierina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-il-miglio-miglierina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3122174198019298478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-il-miglio-miglierina.it.html

### 10. Agriturismo La Costa
- **id:** `ec294099-43e5-4119-a2e8-c4cc31925d14`
- **source:** onboarding
- **slug:** `agriturismo-la-costa-mignanego`
- **città:** Mignanego
- **indirizzo:** Via Monte Pasubio, 55, 16018 Mignanego GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-costa-mignanego
- **sito:** https://lacosta-agriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=665665381538341802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-costa-mignanego.it.html

### 11. 7BA Hotel Milano
- **id:** `57afd763-142c-46e8-8710-bb682bd9d750`
- **source:** onboarding
- **slug:** `7ba-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Corso Buenos Aires, 7, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/7ba-hotel-milano-milano
- **sito:** https://7bahotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=6511340485029032234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/7ba-hotel-milano-milano.it.html

### 12. Acca Palace
- **id:** `c48d931d-4670-4a7c-bd1e-242f46683a01`
- **source:** onboarding
- **slug:** `acca-palace-milano`
- **città:** Milano
- **indirizzo:** Via Giovanni Nicotera, 9, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acca-palace-milano
- **sito:** http://www.accapalace.com/
- **Google Maps:** https://maps.google.com/?cid=6102628636228291598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acca-palace-milano.it.html

### 13. AF Duomo
- **id:** `871e169d-8772-4b57-982e-89813e5759dd`
- **source:** onboarding
- **slug:** `af-duomo-milano`
- **città:** Milano
- **indirizzo:** Passaggio Duomo, 2, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/af-duomo-milano
- **sito:** https://www.afluxurysuites.com/
- **Google Maps:** https://maps.google.com/?cid=9050939326504885074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/af-duomo-milano.it.html

### 14. AH - Collezione Brera
- **id:** `7f6aa9dc-1f2f-4b10-9e19-7f0fc68e28ff`
- **source:** onboarding
- **slug:** `ah-collezione-brera-milano`
- **città:** Milano
- **indirizzo:** C.so di Porta Nuova, 16, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ah-collezione-brera-milano
- **sito:** https://www.aiellohotels.com/
- **Google Maps:** https://maps.google.com/?cid=6239678656510361466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ah-collezione-brera-milano.it.html

### 15. Albergo Corvetto Corso Lodi
- **id:** `f386daf9-4e2d-4ab4-ba4d-de2b41874c9d`
- **source:** onboarding
- **slug:** `albergo-corvetto-corso-lodi-casalmaiocco`
- **città:** Milano
- **indirizzo:** Piazzale Luigi Emanuele Corvetto, 05, 20139 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-corvetto-corso-lodi-casalmaiocco
- **sito:** https://www.hotelcorvettomilano.it/
- **Google Maps:** https://maps.google.com/?cid=10621988376485384415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-corvetto-corso-lodi-casalmaiocco.it.html

### 16. Albergo Liguria
- **id:** `296d8961-c86d-4e3d-9b74-af5a265f9a3f`
- **source:** onboarding
- **slug:** `albergo-liguria-borgo-san-giovanni`
- **città:** Milano
- **indirizzo:** Via Giuseppe Ripamonti, 134, 20141 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-liguria-borgo-san-giovanni
- **sito:** http://www.hotelliguriamilano.it/
- **Google Maps:** https://maps.google.com/?cid=3993941634561039575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-liguria-borgo-san-giovanni.it.html

### 17. Albergo Malta
- **id:** `367e9110-583b-492b-a353-e8db6e1d9fd7`
- **source:** onboarding
- **slug:** `albergo-malta-milano`
- **città:** Milano
- **indirizzo:** Via Giovanni Ricordi, 20, 20131 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-malta-milano
- **sito:** http://www.hotelmalta.it/
- **Google Maps:** https://maps.google.com/?cid=13513599661921837656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-malta-milano.it.html

### 18. Antica Locanda dei Mercanti
- **id:** `b51f10e9-7a4a-44bc-bd44-cf48cb15a8e6`
- **source:** onboarding
- **slug:** `antica-locanda-dei-mercanti-milano`
- **città:** Milano
- **indirizzo:** Via S. Tomaso, 6, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-dei-mercanti-milano
- **sito:** http://www.locanda.it/
- **Google Maps:** https://maps.google.com/?cid=6299832994691195474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-dei-mercanti-milano.it.html

### 19. Aparthotel Casamia
- **id:** `dec42368-ebf1-42bc-8935-f9a1c6fa76c1`
- **source:** onboarding
- **slug:** `aparthotel-casamia-milano`
- **città:** Milano
- **indirizzo:** Viale Vittorio Veneto, 30, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-casamia-milano
- **sito:** http://www.aparthotelcasamia.com/
- **Google Maps:** https://maps.google.com/?cid=6601292295493084939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-casamia-milano.it.html

### 20. Aparthotel Duomo
- **id:** `13382434-ee9f-4447-a575-1f1d9e2bb932`
- **source:** onboarding
- **slug:** `aparthotel-duomo-milano`
- **città:** Milano
- **indirizzo:** Via Agnello, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-duomo-milano
- **sito:** https://www.aparthotelduomo.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=17594008071837345104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-duomo-milano.it.html

### 21. Aparthotel Porta Nuova
- **id:** `efab6803-2819-4832-8c4b-536e2a1668f8`
- **source:** onboarding
- **slug:** `aparthotel-porta-nuova-milano`
- **città:** Milano
- **indirizzo:** C.so di Porta Nuova, 34, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-porta-nuova-milano
- **sito:** http://www.aparthotelportanuova.com/
- **Google Maps:** https://maps.google.com/?cid=13314858083356285319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-porta-nuova-milano.it.html

### 22. Armani Hotel Milano
- **id:** `93f60b70-cd01-4e07-96c2-ece349ce42cc`
- **source:** onboarding
- **slug:** `armani-hotel-milan`
- **città:** Milano
- **indirizzo:** Via Alessandro Manzoni, 31, 20121 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/armani-hotel-milan
- **sito:** https://www.armanihotels.com/en/hotels/armani-hotel-milano/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Armani%20Hotel%20Milano%2045.470278%209.1925
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/armani-hotel-milan.it.html

### 23. AXYHOTELS InnStyle Milano
- **id:** `9d101d35-fafc-4162-b5e4-b9bdeee47698`
- **source:** onboarding
- **slug:** `axyhotels-innstyle-milano-milano`
- **città:** Milano
- **indirizzo:** Viale Tunisia, 9, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/axyhotels-innstyle-milano-milano
- **sito:** https://www.axyhotels.com/it/innstyle-milano/index
- **Google Maps:** https://maps.google.com/?cid=5182306942072038980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/axyhotels-innstyle-milano-milano.it.html

### 24. B&B Aldebaran
- **id:** `e5e3f832-d5fb-4550-8346-af5efeb578e0`
- **source:** onboarding
- **slug:** `b-b-aldebaran-milano`
- **città:** Milano
- **indirizzo:** Via Claudio Monteverdi, 15, 20131 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aldebaran-milano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3136468499983567166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aldebaran-milano.it.html

### 25. B&b Eros casa
- **id:** `2597b7ed-1212-4b61-8df2-dc955e9c386b`
- **source:** onboarding
- **slug:** `b-b-eros-casa-milano`
- **città:** Milano
- **indirizzo:** Via Luigi Pastro, 10, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-eros-casa-milano
- **sito:** https://www.eroscasamilano.com/
- **Google Maps:** https://maps.google.com/?cid=11120735412933091280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-eros-casa-milano.it.html

### 26. B&B HOTEL Milano Aosta
- **id:** `76bb5d47-7209-4a8a-91bc-5f71aaf115d0`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-aosta-aosta`
- **città:** Milano
- **indirizzo:** Piazza Duca d'Aosta, 16, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-aosta-aosta
- **sito:** https://www.hotel-bb.com/it/hotel/milano-aosta?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14037619517429752037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-aosta-aosta.it.html

### 27. B&B HOTEL Milano La Spezia
- **id:** `7f8704b9-0dfc-4aaa-9b23-e98384759366`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-la-spezia-milano`
- **città:** Milano
- **indirizzo:** Via Spezia, 25, 20145 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-la-spezia-milano
- **sito:** https://www.hotel-bb.com/it/hotel/milano-la-spezia?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=9917110055590669400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-la-spezia-milano.it.html

### 28. B&B HOTEL Milano Ornato
- **id:** `f1bd82ab-edab-41c9-9c92-2ae3f8feb3a0`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-ornato-milano`
- **città:** Milano
- **indirizzo:** Via Luigi Ornato, 64, 20162 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-ornato-milano
- **sito:** https://www.hotel-bb.com/it/hotel/milano-ornato?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=13593589268570054256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-ornato-milano.it.html

### 29. B&B HOTEL Milano San Siro
- **id:** `357a24a2-cee7-40ba-a01d-c8ab6d3a19cc`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-san-siro-milano`
- **città:** Milano
- **indirizzo:** Via Achille, 4, 20151 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-san-siro-milano
- **sito:** https://www.hotel-bb.com/it/hotel/milano-san-siro?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=612484723147089663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-san-siro-milano.it.html

### 30. B&B I Dieci Mondi
- **id:** `2232d156-da6b-406a-ad1a-66e59660822f`
- **source:** onboarding
- **slug:** `b-b-i-dieci-mondi-milano`
- **città:** Milano
- **indirizzo:** 20146 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-dieci-mondi-milano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1831585272079346131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-dieci-mondi-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
