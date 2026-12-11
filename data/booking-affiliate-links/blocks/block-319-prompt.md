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

## Batch 319 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Stella Maris Terme
- **id:** `c21f59ca-a291-4872-909f-28ee1653c935`
- **source:** onboarding
- **slug:** `stella-maris-terme-casamicciola-terme`
- **città:** Casamicciola Terme
- **indirizzo:** Via Salvatore Girardi, 21, 80074 Casamicciola Terme NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-maris-terme-casamicciola-terme
- **sito:** http://hoteltermestellamaris.com/
- **Google Maps:** https://maps.google.com/?cid=7267982431630609704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-maris-terme-casamicciola-terme.it.html

### 2. Hotel El Pamas
- **id:** `9ec954e7-4d95-423f-8df3-010f5b1190d1`
- **source:** onboarding
- **slug:** `hotel-el-pamas-casandrino`
- **città:** Casandrino
- **indirizzo:** Via Pietro Nenni, 29, 80018 Mugnano di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-el-pamas-casandrino
- **sito:** https://elpamas.com/
- **Google Maps:** https://maps.google.com/?cid=15493138742687913869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-el-pamas-casandrino.it.html

### 3. Hotel Lento
- **id:** `ea111043-6c00-4653-b6f7-5b17122520c2`
- **source:** onboarding
- **slug:** `hotel-lento-casandrino`
- **città:** Casandrino
- **indirizzo:** Via Roma, 193, 80017 Melito di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lento-casandrino
- **sito:** https://hotellento.it/
- **Google Maps:** https://maps.google.com/?cid=4610592418205705467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lento-casandrino.it.html

### 4. Hotel Runa
- **id:** `8a931383-5652-40f9-b143-d744709b0653`
- **source:** onboarding
- **slug:** `hotel-runa-casandrino`
- **città:** Casandrino
- **indirizzo:** Via Pietro Nenni, 26, 80018 Mugnano di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-runa-casandrino
- **sito:** https://hotelruna.com/
- **Google Maps:** https://maps.google.com/?cid=507013842442394528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-runa-casandrino.it.html

### 5. Hotel Stefano a Melito
- **id:** `507e22fa-e8a6-4973-87a2-c32eb2878d1e`
- **source:** onboarding
- **slug:** `hotel-stefano-a-melito-casandrino`
- **città:** Casandrino
- **indirizzo:** Via Cristoforo Colombo, 12, 80017 Melito di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stefano-a-melito-casandrino
- **sito:** http://www.hotelstefanoamelito.it/
- **Google Maps:** https://maps.google.com/?cid=1041582564174819187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stefano-a-melito-casandrino.it.html

### 6. Terra Mia Residence
- **id:** `4a7469ba-8959-4ef8-be68-6ed298c71fd6`
- **source:** onboarding
- **slug:** `terra-mia-residence-casandrino`
- **città:** Casandrino
- **indirizzo:** Via Volpe, 6, 80018 Mugnano di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-mia-residence-casandrino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2284591174333706450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-mia-residence-casandrino.it.html

### 7. Agriturismo A Canonica
- **id:** `0eb672a9-c7a3-4b01-9f82-6a3122e77910`
- **source:** onboarding
- **slug:** `agriturismo-a-canonica-casanova-lerrone`
- **città:** Casanova Lerrone
- **indirizzo:** Borgata Benecci, 24, 17033 Casanova Lerrone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-canonica-casanova-lerrone
- **sito:** http://www.agriturismo-acanonica.com/
- **Google Maps:** https://maps.google.com/?cid=11895350046453769666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-canonica-casanova-lerrone.it.html

### 8. Agriturismo Cascina il Poggio
- **id:** `89e47557-ce49-44ad-a9a8-88a593807feb`
- **source:** onboarding
- **slug:** `agriturismo-cascina-il-poggio-aquila-d-arroscia`
- **città:** Casanova Lerrone
- **indirizzo:** Frazione Marmoreo, 97, 17033 Casanova Lerrone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-il-poggio-aquila-d-arroscia
- **sito:** http://www.agriturismocascinailpoggio.it/
- **Google Maps:** https://maps.google.com/?cid=9289996540617332194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-il-poggio-aquila-d-arroscia.it.html

### 9. Borgoameno
- **id:** `14be6270-7cf5-44ec-8b53-75602febc524`
- **source:** onboarding
- **slug:** `borgoameno-casanova-lerrone`
- **città:** Casanova Lerrone
- **indirizzo:** Via Case Soprane, 2, 17033 Casanova Lerrone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgoameno-casanova-lerrone
- **sito:** http://www.agriturismoborgoameno.it/
- **Google Maps:** https://maps.google.com/?cid=7733807032090302556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgoameno-casanova-lerrone.it.html

### 10. Gli Ulivi
- **id:** `88e05918-0ef2-46e4-b507-458da7151560`
- **source:** onboarding
- **slug:** `gli-ulivi-aquila-d-arroscia`
- **città:** Casanova Lerrone
- **indirizzo:** frazione maremo, 9, 17033 Casanova Lerrone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-ulivi-aquila-d-arroscia
- **sito:** http://www.agrigliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=1374220109953430419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-ulivi-aquila-d-arroscia.it.html

### 11. VILLA BARCA (Casa Carpe Diem)
- **id:** `4ba19017-063b-411c-b1a2-37be27490314`
- **source:** onboarding
- **slug:** `villa-barca-casa-carpe-diem-casanova-lerrone`
- **città:** Casanova Lerrone
- **indirizzo:** Frazione, Via Case Soprane, 25, 17033 Casanova Lerrone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-barca-casa-carpe-diem-casanova-lerrone
- **sito:** https://www.villabarca.com/
- **Google Maps:** https://maps.google.com/?cid=10537156121569029443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-barca-casa-carpe-diem-casanova-lerrone.it.html

### 12. Cesaranum B&B
- **id:** `8c1552fa-7c9b-412b-b233-1729bd43e5c1`
- **source:** onboarding
- **slug:** `cesaranum-b-b-cesar`
- **città:** Casarano
- **indirizzo:** Via Socrate, 9, 73042 Casarano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cesaranum-b-b-cesar
- **sito:** http://www.cesaranum.it/
- **Google Maps:** https://maps.google.com/?cid=15445595454453248972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cesaranum-b-b-cesar.it.html

### 13. Central Casarile - Suite & Rooms
- **id:** `fca504b1-aea8-4ffa-ac91-241e6f8428c8`
- **source:** onboarding
- **slug:** `central-casarile-suite-rooms-battuda`
- **città:** Casarile
- **indirizzo:** Piazza Unita d'Italia, 8, 20059 Casarile MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-casarile-suite-rooms-battuda
- **sito:** https://www.centralcasarile.com/bed-and-breakfast-le-nostre-camere/
- **Google Maps:** https://maps.google.com/?cid=7151426509681271843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-casarile-suite-rooms-battuda.it.html

### 14. Il Castelletto Hotel Ristorante Spa
- **id:** `ad50d92a-fa68-4963-8e91-980f314b8b32`
- **source:** onboarding
- **slug:** `il-castelletto-hotel-ristorante-spa-casarile`
- **città:** Casarile
- **indirizzo:** Via dell'Ecologia, 7, 20080 Casarile MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castelletto-hotel-ristorante-spa-casarile
- **sito:** https://www.ilcastelletto.com/
- **Google Maps:** https://maps.google.com/?cid=8426162709299707565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castelletto-hotel-ristorante-spa-casarile.it.html

### 15. Villa Yemaya
- **id:** `3b8bd75d-50ad-45ce-af7b-fff77ec679ea`
- **source:** onboarding
- **slug:** `villa-yemaya-casarsa-della-delizia`
- **città:** Casarsa della Delizia
- **indirizzo:** Via Divisione Julia, 1, 33072 Casarsa della Delizia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-yemaya-casarsa-della-delizia
- **sito:** https://villayemaya.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=11792613121939681548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-yemaya-casarsa-della-delizia.it.html

### 16. Agriturismo La Tavola di Cherubino
- **id:** `50d922af-96b4-477a-9c81-96c67e9a53ed`
- **source:** onboarding
- **slug:** `agriturismo-la-tavola-di-cherubino-casatenovo`
- **città:** Casatenovo
- **indirizzo:** Via Giovenigo, 4, 23880 Casatenovo LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-tavola-di-cherubino-casatenovo
- **sito:** https://www.agriturismolatavoladicherubino.it/
- **Google Maps:** https://maps.google.com/?cid=6661855069214776785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-tavola-di-cherubino-casatenovo.it.html

### 17. Hotel Ristorante Kataclisma
- **id:** `075ba4b1-aad4-4597-b400-3bd734ba2278`
- **source:** onboarding
- **slug:** `hotel-ristorante-kataclisma-casatisma`
- **città:** Casatisma
- **indirizzo:** Via Alessandro Manzoni, 1, 27040 Casatisma PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-kataclisma-casatisma
- **sito:** https://www.hotelristorantekataclisma.it/
- **Google Maps:** https://maps.google.com/?cid=8482292397355068707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-kataclisma-casatisma.it.html

### 18. Hotel Cesirja
- **id:** `55c178a6-f0a7-4fa0-b927-ecde72094f4a`
- **source:** onboarding
- **slug:** `hotel-cesirja-casavatore`
- **città:** Casavatore
- **indirizzo:** Via Eleonora Pimentel Fonseca, 20bis, 80020 Casavatore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cesirja-casavatore
- **sito:** https://www.hotelcesirja.it/
- **Google Maps:** https://maps.google.com/?cid=10931791934417750639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cesirja-casavatore.it.html

### 19. Hotel Martini
- **id:** `222df2eb-fe10-458d-9d25-63eb94d008c8`
- **source:** onboarding
- **slug:** `hotel-martini-casavatore`
- **città:** Casavatore
- **indirizzo:** Viale Guglielmo Marconi, 203, 80020 Casavatore NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-martini-casavatore
- **sito:** http://www.martinihotel.it/
- **Google Maps:** https://maps.google.com/?cid=11846017537403306173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-martini-casavatore.it.html

### 20. Agriturismo Valle Tezze
- **id:** `8ed55dbf-9621-4312-b101-73750891b56a`
- **source:** onboarding
- **slug:** `agriturismo-valle-tezze-accumoli`
- **città:** Cascia
- **indirizzo:** Località Valle Tezze, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-tezze-accumoli
- **sito:** http://www.agriturismovalletezze.it/
- **Google Maps:** https://maps.google.com/?cid=16329492748596760978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-tezze-accumoli.it.html

### 21. Bed & Breakfast Palazzo Sassatelli
- **id:** `6b12ffcd-4a7e-4626-add7-8e640601a00d`
- **source:** onboarding
- **slug:** `bed-breakfast-palazzo-sassatelli-amatrice`
- **città:** Cascia
- **indirizzo:** Via Nicola Zabaglia, 10, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palazzo-sassatelli-amatrice
- **sito:** https://palazzosassatelli.it/
- **Google Maps:** https://maps.google.com/?cid=430921036842298707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palazzo-sassatelli-amatrice.it.html

### 22. GANS Bed & Breakfast
- **id:** `2130ee6b-d862-426f-8b6c-f6080f26fc5c`
- **source:** onboarding
- **slug:** `gans-bed-breakfast-accumoli`
- **città:** Cascia
- **indirizzo:** Via Tranquillo Graziani, 10/A, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gans-bed-breakfast-accumoli
- **sito:** http://www.ganscascia.it/
- **Google Maps:** https://maps.google.com/?cid=5341746042091321973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gans-bed-breakfast-accumoli.it.html

### 23. Hotel Centrale Cascia
- **id:** `27eb022d-2587-4b2f-86d8-d70245cd8c59`
- **source:** onboarding
- **slug:** `hotel-centrale-cascia-amatrice`
- **città:** Cascia
- **indirizzo:** Piazza Giuseppe Garibaldi, 9, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-cascia-amatrice
- **sito:** http://cascia.com.es/
- **Google Maps:** https://maps.google.com/?cid=11564129843201086869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-cascia-amatrice.it.html

### 24. Hotel Delle Rose
- **id:** `e7ea76c3-a1cd-4e01-be51-7ea4ddf8b736`
- **source:** onboarding
- **slug:** `hotel-delle-rose-accumoli`
- **città:** Cascia
- **indirizzo:** Via Fasce, 2, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-rose-accumoli
- **sito:** http://www.hoteldellerose.com/
- **Google Maps:** https://maps.google.com/?cid=1220808886858041784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-rose-accumoli.it.html

### 25. Hotel Il Quadrifoglio
- **id:** `01aefac0-b361-4d22-ad52-ed846c261580`
- **source:** onboarding
- **slug:** `hotel-il-quadrifoglio-accumoli`
- **città:** Cascia
- **indirizzo:** Via Camillo Benso Conte di Cavour, 1, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-quadrifoglio-accumoli
- **sito:** http://www.hotelquadrifogliocascia.com/
- **Google Maps:** https://maps.google.com/?cid=601747222202638529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-quadrifoglio-accumoli.it.html

### 26. Hotel La Corte
- **id:** `c51f1cfb-4ea5-4175-a1e6-85968fa1ae93`
- **source:** onboarding
- **slug:** `hotel-la-corte-accumoli`
- **città:** Cascia
- **indirizzo:** Via Pier Paolo Prosperi, 1, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-corte-accumoli
- **sito:** https://www.magrelli.com/hotel-la-corte/
- **Google Maps:** https://maps.google.com/?cid=2991991742077704736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-corte-accumoli.it.html

### 27. Hotel Villa Stella
- **id:** `5fc082d0-09d7-4620-801d-3247c9805136`
- **source:** onboarding
- **slug:** `hotel-villa-stella-accumoli`
- **città:** Cascia
- **indirizzo:** Via del Tiro a Segno, 28, 06043 Cascia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-stella-accumoli
- **sito:** http://www.hotelvillastellacascia.com/
- **Google Maps:** https://maps.google.com/?cid=3974813001780318098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-stella-accumoli.it.html

### 28. Villa Campo Dei Fiori B.B
- **id:** `1618ac05-295b-49af-b503-e2d0c7f62e0d`
- **source:** onboarding
- **slug:** `villa-campo-dei-fiori-b-b-casciago`
- **città:** Casciago
- **indirizzo:** Via della Piana, 6, 21020 Casciago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-campo-dei-fiori-b-b-casciago
- **sito:** https://www.bbvillacampodeifiori.it/
- **Google Maps:** https://maps.google.com/?cid=6493532292724359243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-campo-dei-fiori-b-b-casciago.it.html

### 29. Agriturismo Polgara
- **id:** `3bb3da9a-b4b5-4893-a7ac-bc94fd6a04b5`
- **source:** onboarding
- **slug:** `agriturismo-polgara-casciana-terme-lari`
- **città:** Casciana Terme Lari
- **indirizzo:** Via Querceto, 28, 56035 Casciana Terme Lari PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-polgara-casciana-terme-lari
- **sito:** https://www.agriturismopolgara.it/
- **Google Maps:** https://maps.google.com/?cid=3942821484027316609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-polgara-casciana-terme-lari.it.html

### 30. San Ruffino Apartments
- **id:** `91d38d42-4c3c-4c5b-b2c7-4230f22f68b9`
- **source:** onboarding
- **slug:** `san-ruffino-apartments-casciana-terme-lari`
- **città:** Casciana Terme Lari
- **indirizzo:** Via Belfiore, 30, 56035 Casciana Terme Lari PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-ruffino-apartments-casciana-terme-lari
- **sito:** http://poggiosanruffino.com/
- **Google Maps:** https://maps.google.com/?cid=1384182746996379843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-ruffino-apartments-casciana-terme-lari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
