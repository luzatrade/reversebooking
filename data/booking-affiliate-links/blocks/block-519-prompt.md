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

## Batch 519 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa Antonella
- **id:** `5dd1a3a2-b351-484a-b2ec-fb270ab8f2de`
- **source:** onboarding
- **slug:** `b-b-villa-antonella-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Contrada Castani, snc, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-antonella-piazza-armerina
- **sito:** https://villaantonellabb.com/
- **Google Maps:** https://maps.google.com/?cid=1253508460863847429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-antonella-piazza-armerina.it.html

### 2. Camurria Sicilian B&B
- **id:** `be10c30c-758d-4dc8-93eb-f8260583dad9`
- **source:** onboarding
- **slug:** `camurria-sicilian-b-b-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Garibaldi, 76, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camurria-sicilian-b-b-piazza-armerina
- **sito:** http://www.camurriasicilianbb.it/
- **Google Maps:** https://maps.google.com/?cid=5295328199428133577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camurria-sicilian-b-b-piazza-armerina.it.html

### 3. GH Hotel & Restaurant
- **id:** `4c38298f-0975-4334-8778-a38591bdfa93`
- **source:** onboarding
- **slug:** `gh-hotel-restaurant-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Generale Gaeta, 32, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-hotel-restaurant-piazza-armerina
- **sito:** https://hotelgh.it/
- **Google Maps:** https://maps.google.com/?cid=17993328905441062342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-hotel-restaurant-piazza-armerina.it.html

### 4. Giardino delle Zagare
- **id:** `a3045564-9b99-483f-98b0-b217eff15fe1`
- **source:** onboarding
- **slug:** `giardino-delle-zagare-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Favara, 11, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-delle-zagare-piazza-armerina
- **sito:** https://giardinodellezagare.com/
- **Google Maps:** https://maps.google.com/?cid=4276517256485038816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-delle-zagare-piazza-armerina.it.html

### 5. Guest House La Casetta
- **id:** `cf667250-a3e2-464b-b669-161c41b7227b`
- **source:** onboarding
- **slug:** `guest-house-la-casetta-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Chiello, 30, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-la-casetta-piazza-armerina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6442435965726696220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-la-casetta-piazza-armerina.it.html

### 6. Hotel Gangi
- **id:** `65238b86-223d-485b-8246-a47d95f331d4`
- **source:** onboarding
- **slug:** `hotel-gangi-gangi`
- **città:** Piazza Armerina
- **indirizzo:** Viale Generale Ciancio, 68, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gangi-gangi
- **sito:** http://www.hotelgangi.eu/
- **Google Maps:** https://maps.google.com/?cid=6783648427568432020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gangi-gangi.it.html

### 7. Hotel Villa Romana
- **id:** `1d784de6-2a5d-4906-a11c-e8e358198087`
- **source:** onboarding
- **slug:** `hotel-villa-romana-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** P.za Alcide de Gasperi, 18, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-romana-piazza-armerina
- **sito:** https://hotel-villaromana.it/
- **Google Maps:** https://maps.google.com/?cid=2636801042745203402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-romana-piazza-armerina.it.html

### 8. Il Castello
- **id:** `c2e1f88c-3025-4417-83ca-273a5109c730`
- **source:** onboarding
- **slug:** `il-castello-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Contrada Castani, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-piazza-armerina
- **sito:** https://bb-il-castello.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=10967899378043944264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-piazza-armerina.it.html

### 9. La casa rossa
- **id:** `9aad3ee6-fe7e-4db1-96c5-57841cf896b3`
- **source:** onboarding
- **slug:** `la-casa-rossa-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Piersanti Mattarella, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-rossa-piazza-armerina
- **sito:** https://saveit.cyou/casa-rossa-lq5upd
- **Google Maps:** https://maps.google.com/?cid=17284861436308854319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-rossa-piazza-armerina.it.html

### 10. La Dea Bendata
- **id:** `b119c10e-3b9c-473a-8858-2e29957e2aae`
- **source:** onboarding
- **slug:** `la-dea-bendata-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Sette Cantoni, 27, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dea-bendata-piazza-armerina
- **sito:** https://dea-bendata.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=10683144650699048018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dea-bendata-piazza-armerina.it.html

### 11. La Quercia e l'Asino
- **id:** `18b30c4c-be26-4b63-a12a-5095b19b6d3b`
- **source:** onboarding
- **slug:** `la-quercia-e-l-asino-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Martin Luther King, 4, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quercia-e-l-asino-piazza-armerina
- **sito:** https://bbquerciaeasino.it/
- **Google Maps:** https://maps.google.com/?cid=8127531483099206413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quercia-e-l-asino-piazza-armerina.it.html

### 12. La Regina di Saba
- **id:** `9e943da6-8d84-4453-922d-0689d351e49c`
- **source:** onboarding
- **slug:** `la-regina-di-saba-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Pergola, 2, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-regina-di-saba-piazza-armerina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2123152166388444698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-regina-di-saba-piazza-armerina.it.html

### 13. La Stazione
- **id:** `5a9d083f-8ec3-4595-87cd-9e92c2480261`
- **source:** onboarding
- **slug:** `la-stazione-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Piazza Senatore Marescalchi, 8, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-piazza-armerina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17024907492751079865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-piazza-armerina.it.html

### 14. Monia rooms&hospitality
- **id:** `9df76d0a-cd64-4532-b4c4-653974dab66a`
- **source:** onboarding
- **slug:** `monia-rooms-hospitality-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Via Chiaranda', 87, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monia-rooms-hospitality-piazza-armerina
- **sito:** https://www.moniabb.com/
- **Google Maps:** https://maps.google.com/?cid=16619037913425156960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monia-rooms-hospitality-piazza-armerina.it.html

### 15. Park Hotel Paradiso
- **id:** `601dd843-c60a-4958-be93-02706028a361`
- **source:** onboarding
- **slug:** `park-hotel-paradiso-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Contrada Sant'Andrea, 94015 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-paradiso-piazza-armerina
- **sito:** http://www.parkhotelparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=7849010397241173575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-paradiso-piazza-armerina.it.html

### 16. Villa Trigona
- **id:** `2422a0e1-e1a2-421a-b5b2-482db303d52c`
- **source:** onboarding
- **slug:** `villa-trigona-piazza-armerina`
- **città:** Piazza Armerina
- **indirizzo:** Contrada, Via Salvatore Bauccio, 94016 Piazza Armerina EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-trigona-piazza-armerina
- **sito:** http://www.villatrigona.com/
- **Google Maps:** https://maps.google.com/?cid=3812569424196970706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-trigona-piazza-armerina.it.html

### 17. Albergo Piazzatorre
- **id:** `65ad6de6-c972-4107-8c1b-c2375847d6c8`
- **source:** onboarding
- **slug:** `albergo-piazzatorre-piazzatorre`
- **città:** Piazzatorre
- **indirizzo:** Via Centro, 21, 24010 Piazzatorre BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-piazzatorre-piazzatorre
- **sito:** http://www.albergopiazzatorre.it/
- **Google Maps:** https://maps.google.com/?cid=890327193426415994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-piazzatorre-piazzatorre.it.html

### 18. Hotel Le Pinete
- **id:** `8d751ad3-2f7b-4a85-8135-e02926ea4d66`
- **source:** onboarding
- **slug:** `hotel-le-pinete-albaredo-per-san-marco`
- **città:** Piazzatorre
- **indirizzo:** Via Monte Secco, 27, 24010 Piazzatorre BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-pinete-albaredo-per-san-marco
- **sito:** http://www.hotellepinete.com/
- **Google Maps:** https://maps.google.com/?cid=16756565052105888989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-pinete-albaredo-per-san-marco.it.html

### 19. Hotel Milano
- **id:** `39e018b6-97e2-45b6-b8a1-b0c6249d047f`
- **source:** onboarding
- **slug:** `hotel-milano-albaredo-per-san-marco`
- **città:** Piazzatorre
- **indirizzo:** Via Centro, 19, 24010 Piazzatorre BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-albaredo-per-san-marco
- **sito:** http://www.hotelmilano.bg.it/
- **Google Maps:** https://maps.google.com/?cid=6711620848466303169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-albaredo-per-san-marco.it.html

### 20. Agriturismo con alloggi Honey Farm
- **id:** `74215459-87d6-446d-845b-235c6bcca998`
- **source:** onboarding
- **slug:** `agriturismo-con-alloggi-honey-farm-piazzola-sul-brenta`
- **città:** Piazzola sul Brenta
- **indirizzo:** Via dell'Orto, 52b, 35016 Piazzola sul Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-con-alloggi-honey-farm-piazzola-sul-brenta
- **sito:** http://swite.com/agriturismohoneyfarm
- **Google Maps:** https://maps.google.com/?cid=5001943061585575784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-con-alloggi-honey-farm-piazzola-sul-brenta.it.html

### 21. B&B El Criveo
- **id:** `c809b135-dad9-4a6f-87c5-5fb34592181c`
- **source:** onboarding
- **slug:** `b-b-el-criveo-piazzola-sul-brenta`
- **città:** Piazzola sul Brenta
- **indirizzo:** Via Tolleo, 32, 35016 Piazzola sul Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-el-criveo-piazzola-sul-brenta
- **sito:** http://www.elcriveo.it/
- **Google Maps:** https://maps.google.com/?cid=9780376650600889710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-el-criveo-piazzola-sul-brenta.it.html

### 22. B&B Serenella
- **id:** `14f33e20-d0e7-4062-891e-247934ba66da`
- **source:** onboarding
- **slug:** `b-b-serenella-piazzola-sul-brenta`
- **città:** Piazzola sul Brenta
- **indirizzo:** Curtarolo P.te R, 35016 Piazzola sul Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-serenella-piazzola-sul-brenta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3768641056355414149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-serenella-piazzola-sul-brenta.it.html

### 23. Bed and Breakfast Casarosa
- **id:** `9543b6df-544b-4fe9-a254-3a7b288565a1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casarosa-camisano-vicentino`
- **città:** Piazzola sul Brenta
- **indirizzo:** Via Boschiera, 43, 35016 Piazzola sul Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casarosa-camisano-vicentino
- **sito:** http://www.bbcasarosa.it/
- **Google Maps:** https://maps.google.com/?cid=16911812299251503203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casarosa-camisano-vicentino.it.html

### 24. Camerini Guest House
- **id:** `e3df8c39-dc0d-4255-8421-7ff394b52932`
- **source:** onboarding
- **slug:** `camerini-guest-house-piazzola-sul-brenta`
- **città:** Piazzola sul Brenta
- **indirizzo:** Via XX Settembre, 71, 35016 Piazzola sul Brenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camerini-guest-house-piazzola-sul-brenta
- **sito:** https://cameriniguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=8580390288772238012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camerini-guest-house-piazzola-sul-brenta.it.html

### 25. Hotel Ristorante Pizzeria Molinari
- **id:** `745fcc96-3680-4681-b20c-76fc69c43c3f`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-molinari-piazzolo`
- **città:** Piazzolo
- **indirizzo:** z, Via Cari a Tutti, 34, 24010 Piazzolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-molinari-piazzolo
- **sito:** http://www.albergoristorantemolinari.it/contatti.html
- **Google Maps:** https://maps.google.com/?cid=4900621332623647783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-molinari-piazzolo.it.html

### 26. B&B Don Pasquale
- **id:** `da2c2a40-3517-4771-be01-fa464d378b57`
- **source:** onboarding
- **slug:** `b-b-don-pasquale-picciano`
- **città:** Picciano
- **indirizzo:** Piazza Duca Abruzzi, 18, 65010 Picciano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-don-pasquale-picciano
- **sito:** https://www.fontartana.it/
- **Google Maps:** https://maps.google.com/?cid=286339306159120060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-don-pasquale-picciano.it.html

### 27. Bouganville Hill Resort & Wellness Space
- **id:** `704da14c-65d2-4a52-a1cc-105a93be7f34`
- **source:** onboarding
- **slug:** `bouganville-hill-resort-wellness-space-picerno`
- **città:** Picerno
- **indirizzo:** S.P. 83, Snc, 85055 Picerno PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bouganville-hill-resort-wellness-space-picerno
- **sito:** https://www.hotelbouganville.it/
- **Google Maps:** https://maps.google.com/?cid=16830379720454730010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bouganville-hill-resort-wellness-space-picerno.it.html

### 28. Locanda Arcadia
- **id:** `7df2d548-b58a-4d59-92b1-852a4ea4321f`
- **source:** onboarding
- **slug:** `locanda-arcadia-picerno`
- **città:** Picerno
- **indirizzo:** Via Forra, 1, 85055 Picerno PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-arcadia-picerno
- **sito:** http://www.locandarcadia.it/
- **Google Maps:** https://maps.google.com/?cid=6145814783778280077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-arcadia-picerno.it.html

### 29. Albergo Sotto le Stelle
- **id:** `9d27f51f-c57e-464d-bf43-655d8a327b59`
- **source:** onboarding
- **slug:** `albergo-sotto-le-stelle-picinisco`
- **città:** Picinisco
- **indirizzo:** Via Giustino Ferri, 1, 03040 Picinisco FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sotto-le-stelle-picinisco
- **sito:** http://www.iciacca.com/
- **Google Maps:** https://maps.google.com/?cid=7637647691100254736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sotto-le-stelle-picinisco.it.html

### 30. Chez Nous Bed and Breakfast
- **id:** `8d353df8-8bff-4b58-b695-e9a51dc2357e`
- **source:** onboarding
- **slug:** `chez-nous-bed-and-breakfast-picinisco`
- **città:** Picinisco
- **indirizzo:** 03040 Picinisco FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chez-nous-bed-and-breakfast-picinisco
- **sito:** http://www.bbcheznous.it/
- **Google Maps:** https://maps.google.com/?cid=14409907262287108343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chez-nous-bed-and-breakfast-picinisco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
