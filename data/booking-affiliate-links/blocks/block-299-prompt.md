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

## Batch 299 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Nina B&B
- **id:** `63a01b16-ba86-4660-8f30-fe2b2245a635`
- **source:** onboarding
- **slug:** `nina-b-b-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Sebastiano Satta, 65, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nina-b-b-carbonia
- **sito:** https://www.facebook.com/ninabadandbreakfast
- **Google Maps:** https://maps.google.com/?cid=13999094407761010845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nina-b-b-carbonia.it.html

### 2. Salvia B&B
- **id:** `f8770bb6-eb2e-416a-ae53-669788737453`
- **source:** onboarding
- **slug:** `salvia-b-b-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Catania, 20, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salvia-b-b-carbonia
- **sito:** http://www.booking.com/hotel/it/salvia-b-amp-b.it.html?label=gen173nr-1DCAsocUIOc2FsdmlhLWItYW1wLWJIM2IFbm9yZWZocYgBAZgBFMIBA2FibsgBD9gBA-gBAagCBA;sid=b707977d770db1cdc221fdc1e0414de0;dist=0&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=10953856684543620434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salvia-b-b-carbonia.it.html

### 3. B&B Villa degli Aceri
- **id:** `417e4449-98db-4f37-86d0-5f753f949d1d`
- **source:** onboarding
- **slug:** `b-b-villa-degli-aceri-carcare`
- **città:** Carcare
- **indirizzo:** Largo Don Minzoni, 2, 17043 Carcare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-degli-aceri-carcare
- **sito:** https://www.bebvilladegliaceri.it/
- **Google Maps:** https://maps.google.com/?cid=12059633195320080490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-degli-aceri-carcare.it.html

### 4. Er Mirin il mulino di Carcare
- **id:** `90791d3a-4d06-4a24-b249-ddfa6cd61dbd`
- **source:** onboarding
- **slug:** `er-mirin-il-mulino-di-carcare-carcare`
- **città:** Carcare
- **indirizzo:** Via S. Giovanni del Monte, 137, 17043 Carcare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/er-mirin-il-mulino-di-carcare-carcare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7006523436851196961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/er-mirin-il-mulino-di-carcare-carcare.it.html

### 5. Se mi vuoi lasciare
- **id:** `dbca2589-b4ea-45eb-8d20-d0ce132aa9cf`
- **source:** onboarding
- **slug:** `se-mi-vuoi-lasciare-carcare`
- **città:** Carcare
- **indirizzo:** Via Vecchia di Plodio, 14, 17043 Carcare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/se-mi-vuoi-lasciare-carcare
- **sito:** http://semivuoilasciare.com/
- **Google Maps:** https://maps.google.com/?cid=9902856432283133397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/se-mi-vuoi-lasciare-carcare.it.html

### 6. B&B La Casa Del Folletto
- **id:** `8c93815e-d8c4-4552-818b-848cfd7850b3`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-folletto-carcoforo`
- **città:** Carcoforo
- **indirizzo:** Via Centro, 34, 13026 Carcoforo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-folletto-carcoforo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9317375855189488207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-folletto-carcoforo.it.html

### 7. Rifugio Alpenrose
- **id:** `4b994e2e-af9e-4023-bc7c-ad221c889781`
- **source:** onboarding
- **slug:** `rifugio-alpenrose-carcoforo`
- **città:** Carcoforo
- **indirizzo:** Località Tetto Minocco, 12, 13026 Carcoforo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-alpenrose-carcoforo
- **sito:** http://rifugioalpenrosegta.com/
- **Google Maps:** https://maps.google.com/?cid=15229972524052902828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-alpenrose-carcoforo.it.html

### 8. Rifugio Massero
- **id:** `7583266f-aa68-4c00-9028-6942a4b2ceaf`
- **source:** onboarding
- **slug:** `rifugio-massero-carcoforo`
- **città:** Carcoforo
- **indirizzo:** Localita' Alpe Massero, 13026 Carcoforo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-massero-carcoforo
- **sito:** http://www.alpinerunner.it/
- **Google Maps:** https://maps.google.com/?cid=4640250333087286690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-massero-carcoforo.it.html

### 9. A casa di Alfonso Malpensa Airport
- **id:** `477ed33d-5c59-4e30-9a4b-b7e82c0bdce4`
- **source:** onboarding
- **slug:** `a-casa-di-alfonso-malpensa-airport-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Ceresio, 10, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-alfonso-malpensa-airport-cardano-al-campo
- **sito:** https://www.acasadialfonso.com/
- **Google Maps:** https://maps.google.com/?cid=2896420753214628333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-alfonso-malpensa-airport-cardano-al-campo.it.html

### 10. B&B GRANDSON
- **id:** `f1e1d28b-0d03-4cf1-9d9a-d22c93417e7a`
- **source:** onboarding
- **slug:** `b-b-grandson-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Falcone e Borsellino, 16, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-grandson-cardano-al-campo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7748760947549513194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-grandson-cardano-al-campo.it.html

### 11. B&B Le Betulle
- **id:** `63705942-1ea8-48f9-81c8-89fb94559546`
- **source:** onboarding
- **slug:** `b-b-le-betulle-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Parma, 1, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-betulle-cardano-al-campo
- **sito:** http://lebetullemalpensa.site123.me/
- **Google Maps:** https://maps.google.com/?cid=12416677366589880053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-betulle-cardano-al-campo.it.html

### 12. B&B Villa Bucceri
- **id:** `784696a9-93ec-4ab0-a79d-5726f6ea6bf9`
- **source:** onboarding
- **slug:** `b-b-villa-bucceri-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via G. Oberdan, 7, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-bucceri-cardano-al-campo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15008906039131171811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-bucceri-cardano-al-campo.it.html

### 13. Cardano Hotel
- **id:** `b5c2bea7-ae6e-4523-8fa4-71be13d3d35e`
- **source:** onboarding
- **slug:** `cardano-hotel-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Al Campo, 10, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cardano-hotel-cardano-al-campo
- **sito:** http://www.cardanohotel.com/
- **Google Maps:** https://maps.google.com/?cid=1879370962942036279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cardano-hotel-cardano-al-campo.it.html

### 14. Cristel Malpensa Bed & Breakfast
- **id:** `160448bd-f85c-4a27-af34-efc4d26a5288`
- **source:** onboarding
- **slug:** `cristel-malpensa-bed-breakfast-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via dei Chiosetti, 20, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristel-malpensa-bed-breakfast-cardano-al-campo
- **sito:** https://cristelmalpensa.wixsite.com/cristelmalpensa/
- **Google Maps:** https://maps.google.com/?cid=1473261934908474021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristel-malpensa-bed-breakfast-cardano-al-campo.it.html

### 15. Fly Bed - For
- **id:** `996a286c-bc89-4fa4-8e31-9331960903c2`
- **source:** onboarding
- **slug:** `fly-bed-for-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Papa Giovanni XXIII, 166, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fly-bed-for-cardano-al-campo
- **sito:** https://www.bedgruppo.com/it
- **Google Maps:** https://maps.google.com/?cid=6126418376972955531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fly-bed-for-cardano-al-campo.it.html

### 16. Foresteria Villa Ormeni Malpensa
- **id:** `6849856c-20af-450f-981f-96dda7638efd`
- **source:** onboarding
- **slug:** `foresteria-villa-ormeni-malpensa-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Gabriele D'annunzio, 10, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-villa-ormeni-malpensa-cardano-al-campo
- **sito:** https://www.booking.com/hotel/it/villa-ormeni.html
- **Google Maps:** https://maps.google.com/?cid=5500594751883641846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-villa-ormeni-malpensa-cardano-al-campo.it.html

### 17. La casa delle Betulle
- **id:** `3d3a4e91-8368-4e65-ae8d-747cf631f694`
- **source:** onboarding
- **slug:** `la-casa-delle-betulle-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via XX Settembre, 16, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-delle-betulle-cardano-al-campo
- **sito:** https://lebetullemalpensa.site123.me/
- **Google Maps:** https://maps.google.com/?cid=5903050970977060856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-delle-betulle-cardano-al-campo.it.html

### 18. La Siesta Bed & Residence
- **id:** `b10c8093-d142-4856-be80-2e451954919d`
- **source:** onboarding
- **slug:** `la-siesta-bed-residence-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Viale Europa Ovest, 21, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-siesta-bed-residence-cardano-al-campo
- **sito:** https://viewit.cyou/siesta-hotel-on0c6v
- **Google Maps:** https://maps.google.com/?cid=14837851247089482435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-siesta-bed-residence-cardano-al-campo.it.html

### 19. Le Quattro Stelle Villa CIN: IT012032B4U8Y7CGSB
- **id:** `b072228d-9738-4fe3-801d-2d043c631db9`
- **source:** onboarding
- **slug:** `le-quattro-stelle-villa-cin-it012032b4u8y7cgsb-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via Dolomiti, 2A, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-quattro-stelle-villa-cin-it012032b4u8y7cgsb-cardano-al-campo
- **sito:** https://www.rada.homes/
- **Google Maps:** https://maps.google.com/?cid=12447463399143331897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-quattro-stelle-villa-cin-it012032b4u8y7cgsb-cardano-al-campo.it.html

### 20. Malpensa House
- **id:** `637fb532-984f-4fbb-a44d-6723b9dc08e5`
- **source:** onboarding
- **slug:** `malpensa-house-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via G. Ferraris, 10, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malpensa-house-cardano-al-campo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7676234459010324466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malpensa-house-cardano-al-campo.it.html

### 21. Suite Room Malpensa B&B
- **id:** `8dfce641-b6ec-4cf3-85cf-c1a872e7342f`
- **source:** onboarding
- **slug:** `suite-room-malpensa-b-b-cardano-al-campo`
- **città:** Cardano al Campo
- **indirizzo:** Via dei Novaj, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-room-malpensa-b-b-cardano-al-campo
- **sito:** https://samanthastraveltips.com/suite-room-malpensa-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=13708297906093684293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-room-malpensa-b-b-cardano-al-campo.it.html

### 22. Bed & Breakfast di Nonna Pina
- **id:** `343ea982-5116-4ca1-8902-bb5f7d6b03c5`
- **source:** onboarding
- **slug:** `bed-breakfast-di-nonna-pina-card`
- **città:** Cardè
- **indirizzo:** Via Leuca, 5, 72015 Torre Canne BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-di-nonna-pina-card
- **sito:** http://www.bbnonnapina.it/
- **Google Maps:** https://maps.google.com/?cid=17741041974802550792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-di-nonna-pina-card.it.html

### 23. Affittacamere Su Maistu e'linna
- **id:** `6cfe7117-4046-4753-b6ca-13c72bd38722`
- **source:** onboarding
- **slug:** `affittacamere-su-maistu-e-linna-cardedu`
- **città:** Cardedu
- **indirizzo:** Via Municipio, 4, 08040 Cardedu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-su-maistu-e-linna-cardedu
- **sito:** https://www.facebook.com/105448151798716/posts/115102984166566/
- **Google Maps:** https://maps.google.com/?cid=8954053208315704487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-su-maistu-e-linna-cardedu.it.html

### 24. Agriturismo Coili Perdefrorisi
- **id:** `74c08fbb-5756-4d0b-86d2-066c51d0cdf7`
- **source:** onboarding
- **slug:** `agriturismo-coili-perdefrorisi-cardedu`
- **città:** Cardedu
- **indirizzo:** Loc. Perd'e froris, 08045 Lanusei (OG)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-coili-perdefrorisi-cardedu
- **sito:** https://www.estateinsardegna.it/dove-mangiare/ogliastra/coili-perdefroris/
- **Google Maps:** https://maps.google.com/?cid=5354402080884037436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-coili-perdefrorisi-cardedu.it.html

### 25. Agriturismo Sa Jana Holidays
- **id:** `588a4358-6b92-4b76-bfdc-066d7655bd51`
- **source:** onboarding
- **slug:** `agriturismo-sa-jana-holidays-cardedu`
- **città:** Cardedu
- **indirizzo:** località Bacu e Ludu, 08040 Cardedu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-jana-holidays-cardedu
- **sito:** http://www.sajanaholidays.it/
- **Google Maps:** https://maps.google.com/?cid=11588496701706760717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-jana-holidays-cardedu.it.html

### 26. Agriturismo Sa Perda Arrubia(Solo pernottamento e uso cucina in comune)
- **id:** `1e57e265-75a2-4480-8fc7-74e21e277078`
- **source:** onboarding
- **slug:** `agriturismo-sa-perda-arrubia-solo-pernottamento-cardedu`
- **città:** Cardedu
- **indirizzo:** loc.perdarubia - strada provinciale s.paolo, 08040 Cardedu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-perda-arrubia-solo-pernottamento-cardedu
- **sito:** http://www.perdaarrubia.it/
- **Google Maps:** https://maps.google.com/?cid=11291426149158442068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-perda-arrubia-solo-pernottamento-cardedu.it.html

### 27. Agriturismo Turudhis
- **id:** `f4b033af-3f32-4ea2-a6de-97dfc8828f02`
- **source:** onboarding
- **slug:** `agriturismo-turudhis-cardedu`
- **città:** Cardedu
- **indirizzo:** Localita Turudhis Marina di Cea, 08048 Tortolì OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-turudhis-cardedu
- **sito:** http://www.turudhis.com/
- **Google Maps:** https://maps.google.com/?cid=5325800112008775169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-turudhis-cardedu.it.html

### 28. B&B Cardedu
- **id:** `5c6f3e19-523f-4fe9-99dd-2774440735b7`
- **source:** onboarding
- **slug:** `b-b-cardedu-cardedu`
- **città:** Cardedu
- **indirizzo:** Via Amsicora, 11, 08040 Cardedu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cardedu-cardedu
- **sito:** http://bbcardedu.org/
- **Google Maps:** https://maps.google.com/?cid=4130374047672844142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cardedu-cardedu.it.html

### 29. Hotel Cardedu
- **id:** `0b0927ec-8fc2-4545-bb19-191fd98871be`
- **source:** onboarding
- **slug:** `hotel-cardedu-cardedu`
- **città:** Cardedu
- **indirizzo:** Localita' Su Scusorgiu, 08040 Cardedu OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cardedu-cardedu
- **sito:** http://www.hotelcardedu.com/
- **Google Maps:** https://maps.google.com/?cid=214400894824961415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cardedu-cardedu.it.html

### 30. @MYHOME
- **id:** `e38f2fd3-18c3-47de-8f16-2253befd48be`
- **source:** onboarding
- **slug:** `myhome-cardeto`
- **città:** Cardeto
- **indirizzo:** Via Vittorio Veneto, 6, 89123 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/myhome-cardeto
- **sito:** https://www.atmyhomebeb.com/
- **Google Maps:** https://maps.google.com/?cid=11108700482950570774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/myhome-cardeto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
