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

## Batch 009 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Giulia Gonzaga
- **id:** `774bc838-136b-406b-802a-b33d8111a02f`
- **source:** onboarding
- **slug:** `albergo-giulia-gonzaga-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Vespasiano Gonzaga, 65, 46018 Sabbioneta (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-giulia-gonzaga-acquanegra-sul-chiese
- **sito:** https://albergo-giulia-gonzaga.amenitiz.io/it
- **Google Maps:** https://maps.google.com/?cid=13004380051536194581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-giulia-gonzaga-acquanegra-sul-chiese.it.html

### 2. B&B La Casa sul Fiume
- **id:** `6a068fce-ff70-4bd4-ad3e-d415ce05f2f8`
- **source:** onboarding
- **slug:** `b-b-la-casa-sul-fiume-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Dante Alighieri, 54, 46010 San Martino dall'Argine (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-sul-fiume-acquanegra-sul-chiese
- **sito:** http://www.lacasasulfiumeoglio.com/
- **Google Maps:** https://maps.google.com/?cid=3819653209305462198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-sul-fiume-acquanegra-sul-chiese.it.html

### 3. Bed&Biker
- **id:** `9919e19a-2611-49e3-b97b-159c0b66d512`
- **source:** onboarding
- **slug:** `bed-biker-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via XXIV Aprile, 12, 26042 Cingia de' Botti (CR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-biker-acquanegra-sul-chiese
- **sito:** http://www.bedandbikercr.it/
- **Google Maps:** https://maps.google.com/?cid=294689947145666150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-biker-acquanegra-sul-chiese.it.html

### 4. Camere della Perla
- **id:** `56b361ad-1210-448f-ba19-e6dcd96f86df`
- **source:** onboarding
- **slug:** `camere-della-perla-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Donatore Dell'Avis Aido, 12, 46010 Campitello (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-della-perla-acquanegra-sul-chiese
- **sito:** https://www.booking.com/hotel/it/camere-della-perla.it.html
- **Google Maps:** https://maps.google.com/?cid=6002313652567694331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-della-perla-acquanegra-sul-chiese.it.html

### 5. Casa delle Rondini B&B
- **id:** `6cfcab02-f951-46d7-ab20-1e507451c79c`
- **source:** onboarding
- **slug:** `casa-delle-rondini-b-b-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Giuseppe Mazzini, 5, 26040 Castelponzone (CR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-rondini-b-b-acquanegra-sul-chiese
- **sito:** https://www.casadellerondini.eu/
- **Google Maps:** https://maps.google.com/?cid=8233746488405511564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-rondini-b-b-acquanegra-sul-chiese.it.html

### 6. Castellucchio Hotel | Castellucchio (Mantova)
- **id:** `b6d77d51-a54d-4507-bae2-fd5c564e4c87`
- **source:** onboarding
- **slug:** `castellucchio-hotel-castellucchio-mantova-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Roma, 112, 46014 Castellucchio (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castellucchio-hotel-castellucchio-mantova-acquanegra-sul-chiese
- **sito:** https://castellucchio-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=1572196600288198915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castellucchio-hotel-castellucchio-mantova-acquanegra-sul-chiese.it.html

### 7. Corte Manzoglio
- **id:** `5b7230e5-8aec-4e14-aba0-6816e924165b`
- **source:** onboarding
- **slug:** `corte-manzoglio-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Europa Unita, 35, 46010 Gazzuolo (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-manzoglio-acquanegra-sul-chiese
- **sito:** https://corte-manzoglio.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=3000782627069463212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-manzoglio-acquanegra-sul-chiese.it.html

### 8. Corte Pioppazza
- **id:** `a9af6fba-7cf3-4fbc-a2eb-05bad43c9960`
- **source:** onboarding
- **slug:** `corte-pioppazza-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Pioppazza, 1, 46040 Ceresara (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-pioppazza-acquanegra-sul-chiese
- **sito:** http://www.cortepioppazza.it/web/
- **Google Maps:** https://maps.google.com/?cid=16759919517687474448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-pioppazza-acquanegra-sul-chiese.it.html

### 9. Corte Rachele
- **id:** `303e16c7-2ac7-4e38-abae-7f6c7de9ce31`
- **source:** onboarding
- **slug:** `corte-rachele-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Magnalupo, 28, 46014 Castellucchio (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-rachele-acquanegra-sul-chiese
- **sito:** https://corterachele.it/
- **Google Maps:** https://maps.google.com/?cid=10209603754304821791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-rachele-acquanegra-sul-chiese.it.html

### 10. Hotel Gambara
- **id:** `afb4603e-390e-4519-bdc8-26a0277f786f`
- **source:** onboarding
- **slug:** `hotel-gambara-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Campo Fiera, 22, 25020 Gambara (BS), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gambara-acquanegra-sul-chiese
- **sito:** http://www.hotelgambara.com/?utm_source=GoogleMyBusiness&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15178582618903417271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gambara-acquanegra-sul-chiese.it.html

### 11. Hotel La Quercia con Ristorante
- **id:** `b1abcef7-758e-4f56-99f3-68c62f6f4aa0`
- **source:** onboarding
- **slug:** `hotel-la-quercia-con-ristorante-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** SS343 (SP343R), 9, 26037 San Giovanni in Croce (CR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-quercia-con-ristorante-acquanegra-sul-chiese
- **sito:** https://hotel-la-quercia-con-ristorante.amenitiz.io/it/booking/room
- **Google Maps:** https://maps.google.com/?cid=13471740155455603609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-quercia-con-ristorante-acquanegra-sul-chiese.it.html

### 12. Hotel Paris
- **id:** `a05a4d98-1bfd-453f-a29e-1e8256f56993`
- **source:** onboarding
- **slug:** `hotel-paris-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Giuseppe Garibaldi, 3, 46042 Castel Goffredo (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paris-acquanegra-sul-chiese
- **sito:** https://travellingmark.com/paris-castel-goffredo-italy
- **Google Maps:** https://maps.google.com/?cid=8751482480155876956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paris-acquanegra-sul-chiese.it.html

### 13. House Sabbioneta
- **id:** `5e681634-4028-48de-a589-fce4242b399f`
- **source:** onboarding
- **slug:** `house-sabbioneta-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Colonna, 10, 46018 Sabbioneta (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-sabbioneta-acquanegra-sul-chiese
- **sito:** http://www.house-sabbioneta.it/
- **Google Maps:** https://maps.google.com/?cid=10199180323296957632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-sabbioneta-acquanegra-sul-chiese.it.html

### 14. il Giglio B&B
- **id:** `82def61e-89a7-4b83-a2f8-4cd6a24d6415`
- **source:** onboarding
- **slug:** `il-giglio-b-b-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Strada Strada Caminate, 2, 46041 Asola (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-b-b-acquanegra-sul-chiese
- **sito:** https://www.ilgigliobnb.it/
- **Google Maps:** https://maps.google.com/?cid=12513676560173718376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-b-b-acquanegra-sul-chiese.it.html

### 15. L'Alveare
- **id:** `990f292e-430b-48fd-a7b6-5a38f216a190`
- **source:** onboarding
- **slug:** `l-alveare-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via Gambino, 11, 46034 Scorzarolo di Borgo Virgilio (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-alveare-acquanegra-sul-chiese
- **sito:** http://www.bbalveare.com/
- **Google Maps:** https://maps.google.com/?cid=11585517391446842259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-alveare-acquanegra-sul-chiese.it.html

### 16. La Piazzetta Goito
- **id:** `a9055068-e1d8-4549-a6c4-614e24c9987b`
- **source:** onboarding
- **slug:** `la-piazzetta-goito-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Piazza Giacomo Matteotti, 35 (Contrada XXX Maggio 1848, n.2), 46044 Goito (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-goito-acquanegra-sul-chiese
- **sito:** https://www.lapiazzettabnb.it/
- **Google Maps:** https://maps.google.com/?cid=4113736842482306520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-goito-acquanegra-sul-chiese.it.html

### 17. Toson d'Oro Bed & Breakfast
- **id:** `4955fd9d-276f-4e0b-97d6-03e29ee66b06`
- **source:** onboarding
- **slug:** `toson-d-oro-bed-breakfast-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Via dei Serviti, 10, 46018 Sabbioneta (MN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/toson-d-oro-bed-breakfast-acquanegra-sul-chiese
- **sito:** https://www.tosondorobnb.com/
- **Google Maps:** https://maps.google.com/?cid=15867227049389033396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/toson-d-oro-bed-breakfast-acquanegra-sul-chiese.it.html

### 18. Acquapendente Casa Howard
- **id:** `d1363926-8c9d-4280-9777-f5b70fb9e15a`
- **source:** onboarding
- **slug:** `acquapendente-casa-howard-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Porta S. Leonardo, 5, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquapendente-casa-howard-acquapendente
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6219622881086748354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquapendente-casa-howard-acquapendente.it.html

### 19. Agriturismo Il Sentiero
- **id:** `42eef45f-f0b2-4839-81d4-6c0d228aa93b`
- **source:** onboarding
- **slug:** `agriturismo-il-sentiero-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Strada Vicinale di Montepetrocco, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-sentiero-acquapendente
- **sito:** https://agriturismoilsentiero.it/
- **Google Maps:** https://maps.google.com/?cid=11907628578975602178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-sentiero-acquapendente.it.html

### 20. Agriturismo Podernuovo Acquapendente
- **id:** `7f93ee12-4a67-4b45-9734-b919a65398fa`
- **source:** onboarding
- **slug:** `agriturismo-podernuovo-acquapendente-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Str. della Falconiera, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podernuovo-acquapendente-acquapendente
- **sito:** https://www.podernuovo.it/
- **Google Maps:** https://maps.google.com/?cid=11122043570126553854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podernuovo-acquapendente-acquapendente.it.html

### 21. Albergo Ristorante Toscana
- **id:** `6d917644-0ff5-4e7c-a9c7-b669d19c526b`
- **source:** onboarding
- **slug:** `albergo-ristorante-toscana-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Piazza Nazario Sauro, 5, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-toscana-acquapendente
- **sito:** http://www.albergotoscana.net/
- **Google Maps:** https://maps.google.com/?cid=12957658422830349569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-toscana-acquapendente.it.html

### 22. Alloggi Per Uso Turistico A&M
- **id:** `80e3c1ab-9840-4a6a-8c7a-2be5dd63c1b8`
- **source:** onboarding
- **slug:** `alloggi-per-uso-turistico-a-m-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Cesare Battisti, 28, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-per-uso-turistico-a-m-acquapendente
- **sito:** http://alloggi-per-uso-turistico-am.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=5242665350002056954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-per-uso-turistico-a-m-acquapendente.it.html

### 23. Alloggio 76
- **id:** `002825b9-9d3d-47cf-afcb-97d4c7f967fa`
- **source:** onboarding
- **slug:** `alloggio-76-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Poggio Graziano, 70, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-76-acquapendente
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10738380893104370679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-76-acquapendente.it.html

### 24. Alloggio Turistico San Pietro
- **id:** `8744722b-c8f4-4264-9ad4-b06c35297003`
- **source:** onboarding
- **slug:** `alloggio-turistico-san-pietro-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Oriolo, 33, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-turistico-san-pietro-acquapendente
- **sito:** https://staycentral.eu/alloggio-turistico-san-pietro-acquapendente/
- **Google Maps:** https://maps.google.com/?cid=449941594647505536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-turistico-san-pietro-acquapendente.it.html

### 25. B&B Predio San Fernando
- **id:** `57ff26de-568f-4537-8a33-ce5522bfe4da`
- **source:** onboarding
- **slug:** `b-b-predio-san-fernando-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Predio San Fernando, Str. della Falconiera, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-predio-san-fernando-acquapendente
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14739298430629619609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-predio-san-fernando-acquapendente.it.html

### 26. B&B Quasi Toscana
- **id:** `27421a57-4b0a-478c-bab3-9a13161b1d0d`
- **source:** onboarding
- **slug:** `b-b-quasi-toscana-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via della Libertà, 7, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quasi-toscana-acquapendente
- **sito:** http://www.quasitoscana.com/
- **Google Maps:** https://maps.google.com/?cid=5811845885648621921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quasi-toscana-acquapendente.it.html

### 27. Casa Girolamo
- **id:** `0768e75f-96d4-41be-9791-06d3b7ae88d1`
- **source:** onboarding
- **slug:** `casa-girolamo-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Fabrizio G., 7, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-girolamo-acquapendente
- **sito:** https://www.booking.com/hotel/it/casa-girolamo-acquapendente.it.html?aid=318615&label=New_Italian_IT_IT_21439067065-4KmDdPqe%2AivFEb5u%2A8ZI0gS217290189040%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg&sid=d0535d9840a76d1c139a3d78c652b362
- **Google Maps:** https://maps.google.com/?cid=855224557954376730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-girolamo-acquapendente.it.html

### 28. EcoAlbergo Monte Rufeno
- **id:** `e2c4e578-cfd1-4b8a-8e1e-712c2a90909b`
- **source:** onboarding
- **slug:** `ecoalbergo-monte-rufeno-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Roma, 116, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ecoalbergo-monte-rufeno-acquapendente
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16644947797563537414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ecoalbergo-monte-rufeno-acquapendente.it.html

### 29. Il Teatro alloggio turistico
- **id:** `9e2563ae-739e-42a7-b0d0-099b49bb3bed`
- **source:** onboarding
- **slug:** `il-teatro-alloggio-turistico-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Piazza della Costituente, 8 A, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-teatro-alloggio-turistico-acquapendente
- **sito:** https://www.ilteatrobb.it/
- **Google Maps:** https://maps.google.com/?cid=6632324970584412392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-teatro-alloggio-turistico-acquapendente.it.html

### 30. L'Antico Camino Alloggio Turistico
- **id:** `d88a2657-b5d6-46ac-98d8-f646b9c61e79`
- **source:** onboarding
- **slug:** `l-antico-camino-alloggio-turistico-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Corgnolo, 36, 01021 Acquapendente VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-camino-alloggio-turistico-acquapendente
- **sito:** http://lantico-camino-alloggio.com.es/
- **Google Maps:** https://maps.google.com/?cid=8211884751075237788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-camino-alloggio-turistico-acquapendente.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
