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

## Batch 078 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Angelina
- **id:** `1cfa672c-36c3-4526-a0db-3ba7d4199d09`
- **source:** onboarding
- **slug:** `villa-angelina-aquino`
- **città:** Aquino
- **indirizzo:** Via Filippo Turati, 14, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-angelina-aquino
- **sito:** http://www.villangelina.com/
- **Google Maps:** https://maps.google.com/?cid=13088248888900703201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-angelina-aquino.it.html

### 2. Casetta Vacanza in Campagna
- **id:** `14140fb8-75ad-4a11-a140-0044c174dc39`
- **source:** onboarding
- **slug:** `casetta-vacanza-in-campagna-aradeo`
- **città:** Aradeo
- **indirizzo:** Via San Luigi, Snc, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casetta-vacanza-in-campagna-aradeo
- **sito:** https://recommendedbykarin.eu/casetta-vacanza-in-campagna-italy
- **Google Maps:** https://maps.google.com/?cid=14726513617516709440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casetta-vacanza-in-campagna-aradeo.it.html

### 3. Dimora Nonna Ada
- **id:** `aa522ed1-49ad-4b8b-876f-4fd354fa21a7`
- **source:** onboarding
- **slug:** `dimora-nonna-ada-aradeo`
- **città:** Aradeo
- **indirizzo:** Via Adige, 37, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-nonna-ada-aradeo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1336638439841110809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-nonna-ada-aradeo.it.html

### 4. Essegi
- **id:** `c3b3d94b-146b-4f9f-a26a-3584f18acec3`
- **source:** onboarding
- **slug:** `essegi-aradeo`
- **città:** Aradeo
- **indirizzo:** Via Eugenio Montale, 17, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/essegi-aradeo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12740229227783897064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/essegi-aradeo.it.html

### 5. Felisia home
- **id:** `b35815a0-71de-4c3a-99a3-37d3087dca7f`
- **source:** onboarding
- **slug:** `felisia-home-aradeo`
- **città:** Aradeo
- **indirizzo:** Via Giacomo Matteotti, 20, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/felisia-home-aradeo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=512089459013476741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/felisia-home-aradeo.it.html

### 6. La casa della nonna B&B
- **id:** `3e36e3ae-c2ee-4e66-ba31-438bd75e29a6`
- **source:** onboarding
- **slug:** `la-casa-della-nonna-b-b-aradeo`
- **città:** Aradeo
- **indirizzo:** Via della Costituzione, 28, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-della-nonna-b-b-aradeo
- **sito:** https://surilovestotravel.com/b-amp-b-la-casa-della-nonna-aradeo-italy
- **Google Maps:** https://maps.google.com/?cid=7884403080375555864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-della-nonna-b-b-aradeo.it.html

### 7. Le Vallonee B&B
- **id:** `986982e1-c887-4914-bd8f-58f2e313f27b`
- **source:** onboarding
- **slug:** `le-vallonee-b-b-aradeo`
- **città:** Aradeo
- **indirizzo:** Via R. Grieco, 69, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vallonee-b-b-aradeo
- **sito:** https://recommendedbypeter.eu/le-vallonee-b-b-italy
- **Google Maps:** https://maps.google.com/?cid=15566207058024519797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vallonee-b-b-aradeo.it.html

### 8. Palazzo Francesco Grassi B&B
- **id:** `d0c33836-7662-494c-8d6b-728727d0daca`
- **source:** onboarding
- **slug:** `palazzo-francesco-grassi-b-b-aradeo`
- **città:** Aradeo
- **indirizzo:** Via Palmiro Togliatti, 2, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-francesco-grassi-b-b-aradeo
- **sito:** http://www.palazzofrancescograssi.it/
- **Google Maps:** https://maps.google.com/?cid=13066877234035019275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-francesco-grassi-b-b-aradeo.it.html

### 9. Pozzi Dolci B&B
- **id:** `31a896a0-68a1-44e0-a585-d9425c4e5439`
- **source:** onboarding
- **slug:** `pozzi-dolci-b-b-aradeo`
- **città:** Aradeo
- **indirizzo:** Via Pozzi Dolci, 87, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pozzi-dolci-b-b-aradeo
- **sito:** http://www.pozzidolci.it/
- **Google Maps:** https://maps.google.com/?cid=14619009083202412361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pozzi-dolci-b-b-aradeo.it.html

### 10. TENUTA LA MONACA Agriturismo e BeB
- **id:** `3ae04725-3962-430a-9663-00f10539a4f4`
- **source:** onboarding
- **slug:** `tenuta-la-monaca-agriturismo-e-beb-aradeo`
- **città:** Aradeo
- **indirizzo:** LOCALITA MANDRELLE, 73040 Aradeo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-monaca-agriturismo-e-beb-aradeo
- **sito:** http://aradeo.com.es/
- **Google Maps:** https://maps.google.com/?cid=4689643902996458812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-monaca-agriturismo-e-beb-aradeo.it.html

### 11. A Casa Vostra Bed & Breakfast
- **id:** `49d7d96d-0dd7-46ce-a27a-673662e3f7a3`
- **source:** onboarding
- **slug:** `a-casa-vostra-bed-breakfast-aragona`
- **città:** Aragona
- **indirizzo:** Via Giovanni Falcone, 19, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-vostra-bed-breakfast-aragona
- **sito:** https://www.facebook.com/acasavostra.aragona/
- **Google Maps:** https://maps.google.com/?cid=3307008564907735734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-vostra-bed-breakfast-aragona.it.html

### 12. B&B Domus 65
- **id:** `6d5c3c3c-4b0d-446d-9026-d3a578a42bf7`
- **source:** onboarding
- **slug:** `b-b-domus-65-aragona`
- **città:** Aragona
- **indirizzo:** Via Enrico de Nicola, 65, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-65-aragona
- **sito:** https://beb-domus-65.com/
- **Google Maps:** https://maps.google.com/?cid=14752210432455588722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-65-aragona.it.html

### 13. B&B Macalube
- **id:** `cdb84be1-f216-481f-816c-ae7a85b128cb`
- **source:** onboarding
- **slug:** `b-b-macalube-aragona`
- **città:** Aragona
- **indirizzo:** Via Fontes Episcopi, 25, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-macalube-aragona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10285048083315654202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-macalube-aragona.it.html

### 14. B&B ZAHRA ARAGONA
- **id:** `0b4b5e28-4605-4759-8be8-624f3c2d34f3`
- **source:** onboarding
- **slug:** `b-b-zahra-aragona-aragona`
- **città:** Aragona
- **indirizzo:** Via Carmagnola, 1, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-zahra-aragona-aragona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4968507424304058917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-zahra-aragona-aragona.it.html

### 15. Bed and breakfast Agrumi in terrazza
- **id:** `35d58ff8-de5d-43c1-89e8-cbc0d7f136c6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-agrumi-in-terrazza-acquaviva-platani`
- **città:** Aragona
- **indirizzo:** Via Rosario Livatino, 19, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-agrumi-in-terrazza-acquaviva-platani
- **sito:** http://agrumi-in-terrazza.com.es//
- **Google Maps:** https://maps.google.com/?cid=5746316639747672471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-agrumi-in-terrazza-acquaviva-platani.it.html

### 16. Bio Resort Fontes Episcopi
- **id:** `3c69a000-756b-4578-b2b0-4eba46fe7be9`
- **source:** onboarding
- **slug:** `bio-resort-fontes-episcopi-acquaviva-platani`
- **città:** Aragona
- **indirizzo:** Contrada Fontes Episcopi, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-resort-fontes-episcopi-acquaviva-platani
- **sito:** http://www.fontesepiscopi.it/
- **Google Maps:** https://maps.google.com/?cid=8114345425083309462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-resort-fontes-episcopi-acquaviva-platani.it.html

### 17. Ciuci's Manor
- **id:** `88431e13-9998-43f3-9cd5-9f341ac6d6db`
- **source:** onboarding
- **slug:** `ciuci-s-manor-aragona`
- **città:** Aragona
- **indirizzo:** Contrada Carbonia, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciuci-s-manor-aragona
- **sito:** http://www.ciucismanor.it/
- **Google Maps:** https://maps.google.com/?cid=10249161968429129512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciuci-s-manor-aragona.it.html

### 18. La casa del corso
- **id:** `6a7fad78-cd27-47b4-a027-41cbdf83962a`
- **source:** onboarding
- **slug:** `la-casa-del-corso-aragona`
- **città:** Aragona
- **indirizzo:** Via Tommaso Grossi, 2, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-corso-aragona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1383053762765727162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-corso-aragona.it.html

### 19. Turismo Rurale "Principe di Aragona"
- **id:** `10ba88f0-6de8-4d81-a487-69ab345ce7d2`
- **source:** onboarding
- **slug:** `turismo-rurale-principe-di-aragona-aragona`
- **città:** Aragona
- **indirizzo:** C.da Fontana Vicario, 92021 Aragona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turismo-rurale-principe-di-aragona-aragona
- **sito:** http://www.principediaragona.it/
- **Google Maps:** https://maps.google.com/?cid=8269446422051992182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turismo-rurale-principe-di-aragona-aragona.it.html

### 20. Affittacamere San Rocco
- **id:** `d5918936-cc33-421d-8456-99b8e119287f`
- **source:** onboarding
- **slug:** `affittacamere-san-rocco-aramengo`
- **città:** Aramengo
- **indirizzo:** Via R. Giuliani, 23, 14020 Aramengo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-san-rocco-aramengo
- **sito:** https://www.instagram.com/affittacameresanrocco?igsh=YW1iajJtc3BvMDAw
- **Google Maps:** https://maps.google.com/?cid=17052717364019005535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-san-rocco-aramengo.it.html

### 21. Agriturismo Arcobaleno fattoria Didattica
- **id:** `e1747b76-6d23-409a-b8a2-d994d7b40fe9`
- **source:** onboarding
- **slug:** `agriturismo-arcobaleno-fattoria-didattica-aramengo`
- **città:** Aramengo
- **indirizzo:** Borgata Pratorotondo, 65, 14020 Aramengo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-arcobaleno-fattoria-didattica-aramengo
- **sito:** https://sites.google.com/view/agriturismo-arcobaleno
- **Google Maps:** https://maps.google.com/?cid=12402744677366435747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-arcobaleno-fattoria-didattica-aramengo.it.html

### 22. Dalla Magna Livia L. & L. Di Cavalitto Alessandro
- **id:** `52b0296d-5120-43e5-af6d-2ffb06741504`
- **source:** onboarding
- **slug:** `dalla-magna-livia-l-l-di-cavalitto-alessandro-aramengo`
- **città:** Aramengo
- **indirizzo:** Via Giulio Romano Vercelli, 83, 10020 Marcorengo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dalla-magna-livia-l-l-di-cavalitto-alessandro-aramengo
- **sito:** https://www.dallamagnalivia.it/
- **Google Maps:** https://maps.google.com/?cid=14239128319244663307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dalla-magna-livia-l-l-di-cavalitto-alessandro-aramengo.it.html

### 23. La Corte del Barbio
- **id:** `c4d176e1-b3ce-43a0-a7c9-032ef6211b8d`
- **source:** onboarding
- **slug:** `la-corte-del-barbio-aramengo`
- **città:** Aramengo
- **indirizzo:** Via Giuseppe Mazzini, 36, 14020 Aramengo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-del-barbio-aramengo
- **sito:** http://www.lacortedelbarbio.it/
- **Google Maps:** https://maps.google.com/?cid=9242740332047596998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-del-barbio-aramengo.it.html

### 24. Theresa sulla collina b&b
- **id:** `03847310-8c1e-498f-a7e0-092030ede42b`
- **source:** onboarding
- **slug:** `theresa-sulla-collina-b-b-aramengo`
- **città:** Aramengo
- **indirizzo:** VIA RECINTO 25 FRAZ, 14020 Passerano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/theresa-sulla-collina-b-b-aramengo
- **sito:** http://www.theresasullacollina.com/
- **Google Maps:** https://maps.google.com/?cid=6256165788850368082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/theresa-sulla-collina-b-b-aramengo.it.html

### 25. Vecchio Castagno - ristorante albergo
- **id:** `24d99f69-dba8-4da6-a8c3-fb1e5cee943d`
- **source:** onboarding
- **slug:** `vecchio-castagno-ristorante-albergo-aramengo`
- **città:** Aramengo
- **indirizzo:** Str. Cocconito, 1, 14023 Cocconito Vignaretto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecchio-castagno-ristorante-albergo-aramengo
- **sito:** https://www.cannondoro.it/
- **Google Maps:** https://maps.google.com/?cid=3633278585461712047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecchio-castagno-ristorante-albergo-aramengo.it.html

### 26. “Da Nati” Locanda e B&B
- **id:** `626ae2ba-d402-437e-9714-e8e0e4571dc1`
- **source:** onboarding
- **slug:** `da-nati-locanda-e-b-b-arba`
- **città:** Arba
- **indirizzo:** Piazza IV Novembre, 1, 33090 Arba PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nati-locanda-e-b-b-arba
- **sito:** https://www.sndbbdanati.it/
- **Google Maps:** https://maps.google.com/?cid=10578224426446734553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nati-locanda-e-b-b-arba.it.html

### 27. Albergo Julienne
- **id:** `3fa19bd7-c05c-4ba0-9a26-bbbc49ae408e`
- **source:** onboarding
- **slug:** `albergo-julienne-arba`
- **città:** Arba
- **indirizzo:** Via D. Manin, 63, 33090 Arba PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-julienne-arba
- **sito:** https://www.albergojulienne.it/
- **Google Maps:** https://maps.google.com/?cid=15308534886450299172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-julienne-arba.it.html

### 28. Il Grappolo d'Oro
- **id:** `aab386eb-c4bb-483c-b99b-5ebd734346c1`
- **source:** onboarding
- **slug:** `il-grappolo-d-oro-arba`
- **città:** Arba
- **indirizzo:** Via Sequals, 1, 33090 Arba PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-grappolo-d-oro-arba
- **sito:** https://grappolo.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=6037132936850191299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-grappolo-d-oro-arba.it.html

### 29. Ostarie Vecjo Friûl 1901
- **id:** `1269ebb4-168f-4046-93be-f1228225cbd3`
- **source:** onboarding
- **slug:** `ostarie-vecjo-friul-1901-arba`
- **città:** Arba
- **indirizzo:** Via Nazionale, 7, 33039 Rivis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostarie-vecjo-friul-1901-arba
- **sito:** http://www.vecjofriul.it/
- **Google Maps:** https://maps.google.com/?cid=9951798945014748010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostarie-vecjo-friul-1901-arba.it.html

### 30. Portone180 GuestHouse
- **id:** `0aca30c8-7a10-4224-89dd-13b3578d88a2`
- **source:** onboarding
- **slug:** `portone180-guesthouse-arba`
- **città:** Arba
- **indirizzo:** Via XX Settembre, 180, 33080 Roveredo in Piano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/portone180-guesthouse-arba
- **sito:** http://www.portone180.it/
- **Google Maps:** https://maps.google.com/?cid=7380187641581910519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/portone180-guesthouse-arba.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
