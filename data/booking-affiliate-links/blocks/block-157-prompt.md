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

## Batch 157 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Club Residence La Castellana
- **id:** `a6d49afd-b618-4b78-98d0-1f77670e5ea9`
- **source:** onboarding
- **slug:** `club-residence-la-castellana-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Località La Praia, 4, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-residence-la-castellana-belvedere-marittimo
- **sito:** https://www.lacastellanaresidence.com/
- **Google Maps:** https://maps.google.com/?cid=457350451906543304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-residence-la-castellana-belvedere-marittimo.it.html

### 2. Ely Sea B&B
- **id:** `12bfce2f-4d24-4300-8b96-3b249bc3dd01`
- **source:** onboarding
- **slug:** `ely-sea-b-b-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** P.za Giovanni Grossi, n16, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ely-sea-b-b-belvedere-marittimo
- **sito:** https://checkstay.eu/ely-sea-belvedere-marittimo
- **Google Maps:** https://maps.google.com/?cid=1258618556980889604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ely-sea-b-b-belvedere-marittimo.it.html

### 3. Hotel La Castellana
- **id:** `80db8efa-9ec7-4b68-9a5f-965b74bcada7`
- **source:** onboarding
- **slug:** `hotel-la-castellana-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Località La Praia, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-castellana-belvedere-marittimo
- **sito:** https://www.lacastellanahotel.com/
- **Google Maps:** https://maps.google.com/?cid=14320430748133376407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-castellana-belvedere-marittimo.it.html

### 4. Hotel Poseidon
- **id:** `22fa1417-f3f0-4ce1-b265-ae6a1043b46f`
- **source:** onboarding
- **slug:** `hotel-poseidon-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Piano delle Donne, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-poseidon-belvedere-marittimo
- **sito:** http://www.hotelclubposeidon.com/
- **Google Maps:** https://maps.google.com/?cid=13516285335375955131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-poseidon-belvedere-marittimo.it.html

### 5. Il Podere dell'Angelo Old Country House
- **id:** `9f43908a-d112-4cfe-a1b8-bce2f1b90624`
- **source:** onboarding
- **slug:** `il-podere-dell-angelo-old-country-house-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Oracchio, 77, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-podere-dell-angelo-old-country-house-belvedere-marittimo
- **sito:** https://www.facebook.com/Il-Podere-dellAngelo-1068132179987991/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=5628136786337202452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-podere-dell-angelo-old-country-house-belvedere-marittimo.it.html

### 6. La dimora del borgo
- **id:** `19273b1b-1144-4ea1-91b7-67d727562d5c`
- **source:** onboarding
- **slug:** `la-dimora-del-borgo-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Viale Giovanni Grossi, 42, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-borgo-belvedere-marittimo
- **sito:** https://ricardostravelexperience.eu/le-rotte-di-ulisse-italy
- **Google Maps:** https://maps.google.com/?cid=11881318747845624611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-borgo-belvedere-marittimo.it.html

### 7. La Marinella
- **id:** `caaee4c3-aad0-4dc3-b24e-54cc07e64a8e`
- **source:** onboarding
- **slug:** `la-marinella-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** P.za Giovanni Grossi, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-marinella-belvedere-marittimo
- **sito:** https://lamarinellabnb.it/
- **Google Maps:** https://maps.google.com/?cid=1832529678801206271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-marinella-belvedere-marittimo.it.html

### 8. La Perla Nascosta
- **id:** `0fce8ec0-7041-4a84-a5d2-239d6d8aa7b5`
- **source:** onboarding
- **slug:** `la-perla-nascosta-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Via dei Normanni, 32/F, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perla-nascosta-belvedere-marittimo
- **sito:** http://la-perla-nascosta.org.es/
- **Google Maps:** https://maps.google.com/?cid=10351495789425058932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perla-nascosta-belvedere-marittimo.it.html

### 9. La Risacca Relais
- **id:** `4e6ecdda-7c10-4bb5-8574-9d60e83856dc`
- **source:** onboarding
- **slug:** `la-risacca-relais-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Via Giannino Losardo, 48, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-risacca-relais-belvedere-marittimo
- **sito:** http://www.larisaccarelais.com/
- **Google Maps:** https://maps.google.com/?cid=9680856604157349348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-risacca-relais-belvedere-marittimo.it.html

### 10. Marè
- **id:** `b69121ea-6c03-4ed7-982c-edaf016307b8`
- **source:** onboarding
- **slug:** `mare-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Via Giustino Fortunato, 35, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mare-belvedere-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8107789955245530776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mare-belvedere-marittimo.it.html

### 11. Molo'93 - RoomsandSea
- **id:** `6f8bd8d5-bc43-4c49-a08a-20ffa4304257`
- **source:** onboarding
- **slug:** `molo-93-roomsandsea-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Castromurro, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/molo-93-roomsandsea-belvedere-marittimo
- **sito:** http://adhoctravel.it/
- **Google Maps:** https://maps.google.com/?cid=1708608272968302643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/molo-93-roomsandsea-belvedere-marittimo.it.html

### 12. Palazzo del Miglio
- **id:** `eef389c1-fe61-4363-8c9e-0cfc36d429f3`
- **source:** onboarding
- **slug:** `palazzo-del-miglio-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Via Flavio Cassiodoro, 67, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-miglio-belvedere-marittimo
- **sito:** https://palazzo-del-miglio.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=12299454542240830501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-miglio-belvedere-marittimo.it.html

### 13. Tenuta dei Biondi Ulivi B&B
- **id:** `7641784c-03c3-4dff-9981-b032f68f9930`
- **source:** onboarding
- **slug:** `tenuta-dei-biondi-ulivi-b-b-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Olivella, 33, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-dei-biondi-ulivi-b-b-belvedere-marittimo
- **sito:** https://beb.it/tenutabiondiulivi
- **Google Maps:** https://maps.google.com/?cid=18248444788953360031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-dei-biondi-ulivi-b-b-belvedere-marittimo.it.html

### 14. The Dream B&B
- **id:** `5c2506a2-e752-4844-b1c2-388ac408cb0a`
- **source:** onboarding
- **slug:** `the-dream-b-b-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Contrada Olivella, 1, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-dream-b-b-belvedere-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=840230731126334207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-dream-b-b-belvedere-marittimo.it.html

### 15. White Club Residence
- **id:** `c9ab94be-9850-4cd0-9c3a-8aaae032da7c`
- **source:** onboarding
- **slug:** `white-club-residence-belvedere-marittimo`
- **città:** Belvedere Marittimo
- **indirizzo:** Campo Minore, 87021 Belvedere Marittimo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-club-residence-belvedere-marittimo
- **sito:** http://www.whiteclubresidence.it/
- **Google Maps:** https://maps.google.com/?cid=16866206436568151565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-club-residence-belvedere-marittimo.it.html

### 16. Agriturismo Al Rifugio DiVino
- **id:** `6b66aeb1-4781-4524-8406-ba7357508d1b`
- **source:** onboarding
- **slug:** `agriturismo-al-rifugio-divino-belvedere-ostrense`
- **città:** Belvedere Ostrense
- **indirizzo:** Via Gavigliano, 16, 60030 Belvedere Ostrense AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-rifugio-divino-belvedere-ostrense
- **sito:** http://www.aziendalandi.it/
- **Google Maps:** https://maps.google.com/?cid=1500396515668168506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-rifugio-divino-belvedere-ostrense.it.html

### 17. Agriturismo Campo Aperto
- **id:** `fb82e84a-f8b1-415b-824a-788ad0f87097`
- **source:** onboarding
- **slug:** `agriturismo-campo-aperto-belvedere-ostrense`
- **città:** Belvedere Ostrense
- **indirizzo:** Via Orti, 18, 60030 Belvedere Ostrense AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campo-aperto-belvedere-ostrense
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7842976322625056174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campo-aperto-belvedere-ostrense.it.html

### 18. AgriturismoTenuta Belvedere
- **id:** `7578cff3-e5f1-40f3-ba4f-90bacf997603`
- **source:** onboarding
- **slug:** `agriturismotenuta-belvedere-belvedere-ostrense`
- **città:** Belvedere Ostrense
- **indirizzo:** Via Ronco, 2, 60030 Belvedere Ostrense AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismotenuta-belvedere-belvedere-ostrense
- **sito:** https://www.tenuta-belvedere.it/
- **Google Maps:** https://maps.google.com/?cid=5291667913369842118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismotenuta-belvedere-belvedere-ostrense.it.html

### 19. Hotel Belvedere
- **id:** `7ab8186a-afc3-479b-84fe-bc8ed748071e`
- **source:** onboarding
- **slug:** `hotel-belvedere-belvedere-ostrense`
- **città:** Belvedere Ostrense
- **indirizzo:** Lungomare Colombo C., 45, 61037 Marotta PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-belvedere-ostrense
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16887177000389396891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-belvedere-ostrense.it.html

### 20. La Collina dei Cavalieri
- **id:** `e1c18d7f-b7c3-4ec0-92a0-54aa39968b9f`
- **source:** onboarding
- **slug:** `la-collina-dei-cavalieri-belvedere-ostrense`
- **città:** Belvedere Ostrense
- **indirizzo:** Via Murello, 43, 60030 Belvedere Ostrense AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-dei-cavalieri-belvedere-ostrense
- **sito:** https://www.lacollinadeicavalieri.it/
- **Google Maps:** https://maps.google.com/?cid=3700326001654640733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-dei-cavalieri-belvedere-ostrense.it.html

### 21. B&B Bricco delle Rose
- **id:** `beccbe4c-8d6e-45b0-8d49-c1f10c203854`
- **source:** onboarding
- **slug:** `b-b-bricco-delle-rose-belveglio`
- **città:** Belveglio
- **indirizzo:** Via Bricco, 13, 14040 Bricco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bricco-delle-rose-belveglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8234249738913797430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bricco-delle-rose-belveglio.it.html

### 22. Casa Del Roseto
- **id:** `57aa3eef-bb3e-4b9d-90ed-bd149076d3ff`
- **source:** onboarding
- **slug:** `casa-del-roseto-belveglio`
- **città:** Belveglio
- **indirizzo:** Via Alessandria, 15-17, 14040 Belveglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-roseto-belveglio
- **sito:** http://www.casadelroseto.com/
- **Google Maps:** https://maps.google.com/?cid=7998535839198048014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-roseto-belveglio.it.html

### 23. Corte dell'uva holiday apartments
- **id:** `77b5c8cf-67d4-4aa1-b105-84d2deeb3ffb`
- **source:** onboarding
- **slug:** `corte-dell-uva-holiday-apartments-belveglio`
- **città:** Belveglio
- **indirizzo:** Via Vittorio Alfieri, 1, 14040 Belveglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dell-uva-holiday-apartments-belveglio
- **sito:** https://www.cortedelluva.com/
- **Google Maps:** https://maps.google.com/?cid=4459107466515043124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dell-uva-holiday-apartments-belveglio.it.html

### 24. Il Bumbunin
- **id:** `71e784c1-1e45-4529-9294-ae39478ac58a`
- **source:** onboarding
- **slug:** `il-bumbunin-belveglio`
- **città:** Belveglio
- **indirizzo:** Via Altina, 23, 14040 Belveglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bumbunin-belveglio
- **sito:** https://thehotelsinspect.com/il-bumbunin-italy
- **Google Maps:** https://maps.google.com/?cid=3454494678554968744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bumbunin-belveglio.it.html

### 25. La Rosa tra le Vigne
- **id:** `1d38eecf-283c-4117-9684-805e5e40a544`
- **source:** onboarding
- **slug:** `la-rosa-tra-le-vigne-belveglio`
- **città:** Belveglio
- **indirizzo:** Via Altina, 4, 14040 Belveglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-tra-le-vigne-belveglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12845009887034616147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-tra-le-vigne-belveglio.it.html

### 26. Una Finestra sulle Alpi
- **id:** `946c7e74-1fb9-45cc-8066-bc3a4abaa8d2`
- **source:** onboarding
- **slug:** `una-finestra-sulle-alpi-bema`
- **città:** Bema
- **indirizzo:** Via Lissi, 2, 23010 Bema SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-finestra-sulle-alpi-bema
- **sito:** https://una-finestra-sulle-alpi.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=877788513472875255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-finestra-sulle-alpi-bema.it.html

### 27. Agriturismo Barcola
- **id:** `886d7604-64ca-4d26-8af1-907c4d68de53`
- **source:** onboarding
- **slug:** `agriturismo-barcola-bene-lario`
- **città:** Bene Lario
- **indirizzo:** Via Barcola, 8, 22010 Grandola ed Uniti CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-barcola-bene-lario
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13317238005741966392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-barcola-bene-lario.it.html

### 28. B&B Casa del Sole
- **id:** `99b46e4e-2a0a-497b-acdf-5013e9f53fb0`
- **source:** onboarding
- **slug:** `b-b-casa-del-sole-bene-lario`
- **città:** Bene Lario
- **indirizzo:** Via G, Via Carlo Galbiati, 4, 22010 Grandola ed Uniti CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-sole-bene-lario
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11961099037768823996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-sole-bene-lario.it.html

### 29. Hotel Merloni
- **id:** `6746be8b-840f-4762-b4d9-cfc0d44940a7`
- **source:** onboarding
- **slug:** `hotel-merloni-bene-lario`
- **città:** Bene Lario
- **indirizzo:** Via Re Magi, 10, 22010 Grandola ed Uniti CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-merloni-bene-lario
- **sito:** https://hotelmerloni.com/
- **Google Maps:** https://maps.google.com/?cid=2357877704990124281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-merloni-bene-lario.it.html

### 30. Hotel Ristorante Bar Pizzeria La Sorgente
- **id:** `80db38ea-11ce-42e2-b0a6-e0991b8f3ee5`
- **source:** onboarding
- **slug:** `hotel-ristorante-bar-pizzeria-la-sorgente-bene-lario`
- **città:** Bene Lario
- **indirizzo:** Via per la Grona, 68, 22010 Ligomena CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bar-pizzeria-la-sorgente-bene-lario
- **sito:** http://www.hotelasorgente.com/
- **Google Maps:** https://maps.google.com/?cid=15146189101855013396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bar-pizzeria-la-sorgente-bene-lario.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
