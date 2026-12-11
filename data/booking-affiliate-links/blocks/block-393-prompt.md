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

## Batch 393 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Palazzo dal Borgo
- **id:** `139f1d68-ee81-4b1f-bed1-d2892f445ef0`
- **source:** onboarding
- **slug:** `hotel-palazzo-dal-borgo-firenze`
- **città:** Firenze
- **indirizzo:** Via della Scala, 6, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-dal-borgo-firenze
- **sito:** http://www.hotelpalazzodalborgo.it/
- **Google Maps:** https://maps.google.com/?cid=10135848130570129766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-dal-borgo-firenze.it.html

### 2. Hotel Palazzo Ognissanti
- **id:** `7a29d050-237f-4cbb-92c6-88296e30e68d`
- **source:** onboarding
- **slug:** `hotel-palazzo-ognissanti-firenze`
- **città:** Firenze
- **indirizzo:** Via Maso Finiguerra, 12/r, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-ognissanti-firenze
- **sito:** http://www.ognissantihotel.it/
- **Google Maps:** https://maps.google.com/?cid=960218115243740409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-ognissanti-firenze.it.html

### 3. Hotel Palazzuolo
- **id:** `b0e53e73-73b3-4e34-bee9-4b8260f33744`
- **source:** onboarding
- **slug:** `hotel-palazzuolo-firenze`
- **città:** Firenze
- **indirizzo:** Via Palazzuolo, 71, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzuolo-firenze
- **sito:** http://www.hotelpalazzuolo.com/
- **Google Maps:** https://maps.google.com/?cid=14850589162069240012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzuolo-firenze.it.html

### 4. Hotel Ponte Vecchio Suites & Spa
- **id:** `f329f56c-4890-4e9f-b94a-52aea4996b31`
- **source:** onboarding
- **slug:** `hotel-ponte-vecchio-suites-spa-firenze`
- **città:** Firenze
- **indirizzo:** Via Dè Belfredelli, 9, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ponte-vecchio-suites-spa-firenze
- **sito:** http://www.pontevecchiosuites.com/
- **Google Maps:** https://maps.google.com/?cid=5992120234175198526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ponte-vecchio-suites-spa-firenze.it.html

### 5. Hotel Por Santa Maria
- **id:** `7477919b-1913-4b77-8299-ecc6d0bd694f`
- **source:** onboarding
- **slug:** `hotel-por-santa-maria-firenze`
- **città:** Firenze
- **indirizzo:** Via Calimaruzza, 3 nero, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-por-santa-maria-firenze
- **sito:** http://www.hotelporsantamaria.it/
- **Google Maps:** https://maps.google.com/?cid=10001277939243383953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-por-santa-maria-firenze.it.html

### 6. Hotel Regina
- **id:** `1048839f-68c0-4213-ac7b-d5e7ff7b8e01`
- **source:** onboarding
- **slug:** `hotel-regina-firenze`
- **città:** Firenze
- **indirizzo:** Borgo la Noce, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-firenze
- **sito:** http://www.hotelreginafirenze.it/
- **Google Maps:** https://maps.google.com/?cid=13712697895676461001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-firenze.it.html

### 7. Hotel Rex
- **id:** `5b6dae74-1c4e-4a8b-9743-6b63c4725fb8`
- **source:** onboarding
- **slug:** `hotel-rex-firenze`
- **città:** Firenze
- **indirizzo:** Via Faenza, 6, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rex-firenze
- **sito:** http://www.hotelrexflorence.com/
- **Google Maps:** https://maps.google.com/?cid=17473507241713157315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rex-firenze.it.html

### 8. Hotel Roma
- **id:** `ba016dbc-c3d4-4ff5-8f1a-60931e951a7e`
- **source:** onboarding
- **slug:** `hotel-roma-firenze`
- **città:** Firenze
- **indirizzo:** P.za di Santa Maria Novella, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-firenze
- **sito:** http://www.hotelromaflorence.com/
- **Google Maps:** https://maps.google.com/?cid=16887992335231575341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-firenze.it.html

### 9. Hotel Romagna
- **id:** `8586c858-e268-47ee-aab7-eb06df8abab3`
- **source:** onboarding
- **slug:** `hotel-romagna-firenze`
- **città:** Firenze
- **indirizzo:** Via Panzani, 4, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-romagna-firenze
- **sito:** http://www.hotelromagna.it/
- **Google Maps:** https://maps.google.com/?cid=8623000254741587786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-romagna-firenze.it.html

### 10. Hotel Rosso 23
- **id:** `fce3a482-09e9-44fa-affd-2e39a33f1a3d`
- **source:** onboarding
- **slug:** `hotel-rosso-23-firenze`
- **città:** Firenze
- **indirizzo:** P.za di Santa Maria Novella, 21, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosso-23-firenze
- **sito:** https://www.hotelrosso23.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15505494657757128010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosso-23-firenze.it.html

### 11. Hotel San Giorgio & Olimpic
- **id:** `cacee09c-f24a-413a-a12d-56374ab5a3ef`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-olimpic-firenze`
- **città:** Firenze
- **indirizzo:** Via Sant'Antonino, 3, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-olimpic-firenze
- **sito:** http://www.hotelsangiorgioflorence.com/
- **Google Maps:** https://maps.google.com/?cid=2125683351379067220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-olimpic-firenze.it.html

### 12. Hotel Santa Croce
- **id:** `bbcde28b-bd01-46cb-a8d8-208e3f6e7d70`
- **source:** onboarding
- **slug:** `hotel-santa-croce-firenze`
- **città:** Firenze
- **indirizzo:** Via De' Bentaccordi, 3, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-croce-firenze
- **sito:** https://www.hotelsantacroce.it/
- **Google Maps:** https://maps.google.com/?cid=8549329529235501944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-croce-firenze.it.html

### 13. Hotel Santa Maria Novella
- **id:** `e4a7d133-f9c3-4b7e-9319-e9bf0d2857e3`
- **source:** onboarding
- **slug:** `hotel-santa-maria-novella-firenze`
- **città:** Firenze
- **indirizzo:** P.za di Santa Maria Novella, 1, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-maria-novella-firenze
- **sito:** https://www.hotelsantamarianovella.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=6286678449244840782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-maria-novella-firenze.it.html

### 14. Hotel Silla
- **id:** `5c9409a7-1cfa-4ed7-a9ce-ca3428f1a131`
- **source:** onboarding
- **slug:** `hotel-silla-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Renai, 5, 50100 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-silla-firenze
- **sito:** http://www.hotelsilla.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12331958402486932133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-silla-firenze.it.html

### 15. Hotel Torre Guelfa
- **id:** `a59f2739-8348-49a6-8fa9-7a8c5f7e0faa`
- **source:** onboarding
- **slug:** `hotel-torre-guelfa-firenze`
- **città:** Firenze
- **indirizzo:** Borgo Santi Apostoli, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-guelfa-firenze
- **sito:** http://www.hoteltorreguelfa.com/
- **Google Maps:** https://maps.google.com/?cid=11711740623400303744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-guelfa-firenze.it.html

### 16. Hotel Unicorno
- **id:** `21ada0ad-8bfa-4cc4-a397-dee9595d1d1e`
- **source:** onboarding
- **slug:** `hotel-unicorno-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Fossi, 27, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-unicorno-firenze
- **sito:** https://www.hotelunicorno.it/
- **Google Maps:** https://maps.google.com/?cid=14349485666621195470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-unicorno-firenze.it.html

### 17. Hotel Veneto
- **id:** `aa6e7ec4-4a85-49f0-b40b-d56da6a6c9cc`
- **source:** onboarding
- **slug:** `hotel-veneto-firenze`
- **città:** Firenze
- **indirizzo:** Via Santa Reparata, 33, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-veneto-firenze
- **sito:** http://www.hotelvenetofirenze.com/
- **Google Maps:** https://maps.google.com/?cid=4238972363383542481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-veneto-firenze.it.html

### 18. Hotel Victoria
- **id:** `e0527718-4688-4889-ab47-e465d52c6880`
- **source:** onboarding
- **slug:** `hotel-victoria-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 102, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-firenze
- **sito:** https://www.hotelvictoriaflorence.com/
- **Google Maps:** https://maps.google.com/?cid=9994626379982915988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-firenze.it.html

### 19. Hotel Villa Olmi Firenze
- **id:** `ee52ebe7-585d-4dbd-9988-8b10262ff003`
- **source:** onboarding
- **slug:** `hotel-villa-olmi-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Del Crocifisso Del Lume, 18, 50126 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-olmi-firenze-firenze
- **sito:** http://www.villaolmifirenze.com/
- **Google Maps:** https://maps.google.com/?cid=4444556439816227273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-olmi-firenze-firenze.it.html

### 20. Hotel Villani
- **id:** `9ca0fe3f-e35a-414e-b401-4b79865e4779`
- **source:** onboarding
- **slug:** `hotel-villani-firenze`
- **città:** Firenze
- **indirizzo:** Via dell'Oche, 11, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villani-firenze
- **sito:** https://www.hotelvillani.com/
- **Google Maps:** https://maps.google.com/?cid=2727633046800512136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villani-firenze.it.html

### 21. hu Firenze camping in town
- **id:** `5807d3d6-3aaf-4176-aa7d-3faf535b2290`
- **source:** onboarding
- **slug:** `hu-firenze-camping-in-town-firenze`
- **città:** Firenze
- **indirizzo:** Via Generale C. A. dalla Chiesa, 1/3, 50136 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hu-firenze-camping-in-town-firenze
- **sito:** https://firenze.huopenair.com/
- **Google Maps:** https://maps.google.com/?cid=933196272790383678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hu-firenze-camping-in-town-firenze.it.html

### 22. Il Mercato Centrale B and B
- **id:** `6e34e47e-71bb-4074-abe2-73e52b219b5d`
- **source:** onboarding
- **slug:** `il-mercato-centrale-b-and-b-firenze`
- **città:** Firenze
- **indirizzo:** Via Sant'Antonino, 38, 50123 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mercato-centrale-b-and-b-firenze
- **sito:** http://www.ilmercatocentrale.it/
- **Google Maps:** https://maps.google.com/?cid=9027853020194008239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mercato-centrale-b-and-b-firenze.it.html

### 23. iQ Hotel Firenze
- **id:** `62634ad0-13a1-44ce-859b-439b1637441a`
- **source:** onboarding
- **slug:** `iq-hotel-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Camillo Cavour, 88, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iq-hotel-firenze-firenze
- **sito:** https://www.iqhotelfirenze.it/?utm_source=GMBlisting&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=18159985713488546311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iq-hotel-firenze-firenze.it.html

### 24. Italiana Hotels
- **id:** `eadf4eef-565f-4d51-8bed-c590c3ea9972`
- **source:** onboarding
- **slug:** `italiana-hotels-firenze`
- **città:** Firenze
- **indirizzo:** Viale Europa, 205, 50126 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italiana-hotels-firenze
- **sito:** http://www.hiflorence.it/
- **Google Maps:** https://maps.google.com/?cid=10367347219738171382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italiana-hotels-firenze.it.html

### 25. La Fonderia Firenze Bed and Breakfast in Florence
- **id:** `f210b275-8b67-4672-be25-b473ee1287c0`
- **source:** onboarding
- **slug:** `la-fonderia-firenze-bed-and-breakfast-in-florenc-firenze`
- **città:** Firenze
- **indirizzo:** Via Della Fonderia, 65/A, 50142 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fonderia-firenze-bed-and-breakfast-in-florenc-firenze
- **sito:** https://www.fonderiafirenze.com/
- **Google Maps:** https://maps.google.com/?cid=13059969212925660296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fonderia-firenze-bed-and-breakfast-in-florenc-firenze.it.html

### 26. Nove Guest House Firenze
- **id:** `ffcb57f2-3043-4a66-84a7-753739e2925f`
- **source:** onboarding
- **slug:** `nove-guest-house-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Giuseppe Verdi, 5, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nove-guest-house-firenze-firenze
- **sito:** http://www.noveguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=2209224167132576784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nove-guest-house-firenze-firenze.it.html

### 27. Oltrarno 9 Apartments
- **id:** `51a501e6-9754-42c0-9af7-0449c2b33e82`
- **source:** onboarding
- **slug:** `oltrarno-9-apartments-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Santo Spirito, 9, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oltrarno-9-apartments-firenze
- **sito:** https://www.palazzoguadagni.com/florence-vacation-apartment-oltrarno-9/
- **Google Maps:** https://maps.google.com/?cid=17159072982233844068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oltrarno-9-apartments-firenze.it.html

### 28. Oltrarno VM48 by Florence Luxury Home
- **id:** `a807502f-53e9-41b3-80ef-bcad02c91160`
- **source:** onboarding
- **slug:** `oltrarno-vm48-by-florence-luxury-home-firenze`
- **città:** Firenze
- **indirizzo:** V. Maggio, 48, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oltrarno-vm48-by-florence-luxury-home-firenze
- **sito:** https://www.florenceluxuryhome.com/
- **Google Maps:** https://maps.google.com/?cid=12448412565010495379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oltrarno-vm48-by-florence-luxury-home-firenze.it.html

### 29. Palazzo Bianca Cappello - Residenza d'Epoca
- **id:** `1bd13ed6-8ed3-4e54-bb27-4ad1792ba46f`
- **source:** onboarding
- **slug:** `palazzo-bianca-cappello-residenza-d-epoca-firenze`
- **città:** Firenze
- **indirizzo:** V. Maggio, 26, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bianca-cappello-residenza-d-epoca-firenze
- **sito:** https://www.palazzobiancacappello.com/
- **Google Maps:** https://maps.google.com/?cid=3169000593219966096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bianca-cappello-residenza-d-epoca-firenze.it.html

### 30. Palazzo Castri 1874
- **id:** `d69ed95f-d4da-4043-a9bd-4b8d3bcf5d6a`
- **source:** onboarding
- **slug:** `palazzo-castri-1874-firenze`
- **città:** Firenze
- **indirizzo:** Piazza della Indipendenza, 7, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-castri-1874-firenze
- **sito:** https://www.palazzocastri.com/
- **Google Maps:** https://maps.google.com/?cid=8099192848510183579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-castri-1874-firenze.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
