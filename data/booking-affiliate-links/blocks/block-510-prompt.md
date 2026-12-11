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

## Batch 510 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Al Battistero d'Oro
- **id:** `a63b1953-23a2-472b-a077-a376670cb819`
- **source:** onboarding
- **slug:** `b-b-al-battistero-d-oro-parma`
- **città:** Parma
- **indirizzo:** Str. Sant'Anna, 22, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-battistero-d-oro-parma
- **sito:** https://www.albattisterodoro.it/
- **Google Maps:** https://maps.google.com/?cid=16410494545550878929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-battistero-d-oro-parma.it.html

### 2. B&B Il Borgo
- **id:** `5ca94fad-e21b-4c46-bc30-fdd7c0737821`
- **source:** onboarding
- **slug:** `b-b-il-borgo-parma`
- **città:** Parma
- **indirizzo:** Borgo Claudio Merulo, 12, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-parma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14375071702761574675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-parma.it.html

### 3. B&B Le Grazie
- **id:** `29c4eb5b-3644-426f-a6f7-cc416bf65d67`
- **source:** onboarding
- **slug:** `b-b-le-grazie-parma`
- **città:** Parma
- **indirizzo:** Borgo delle Grazie, 20, 43125 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-grazie-parma
- **sito:** http://www.legrazieparma.it/
- **Google Maps:** https://maps.google.com/?cid=18218384520704749199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-grazie-parma.it.html

### 4. B&B Le Stanze di Rigoletto
- **id:** `e260f2b5-a451-4f20-8855-595290115889`
- **source:** onboarding
- **slug:** `b-b-le-stanze-di-rigoletto-parma`
- **città:** Parma
- **indirizzo:** Str. Felice Cavallotti, 19, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-di-rigoletto-parma
- **sito:** http://www.bebrigoletto.com/
- **Google Maps:** https://maps.google.com/?cid=18168487296608428724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-di-rigoletto-parma.it.html

### 5. B&B Opera 1
- **id:** `7b5027cb-9e07-4a83-9964-ff7901478428`
- **source:** onboarding
- **slug:** `b-b-opera-1-parma`
- **città:** Parma
- **indirizzo:** Str. Giuseppe Garibaldi, 11, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-opera-1-parma
- **sito:** http://www.operaparma.it/
- **Google Maps:** https://maps.google.com/?cid=3203105702183328368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-opera-1-parma.it.html

### 6. B&B Opera 11 R&B Parma
- **id:** `f6c28fac-a57a-4838-8885-2543f99d7a9f`
- **source:** onboarding
- **slug:** `b-b-opera-11-r-b-parma-parma`
- **città:** Parma
- **indirizzo:** Borgo Schizzati, 11, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-opera-11-r-b-parma-parma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7505662507165534494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-opera-11-r-b-parma-parma.it.html

### 7. B&B Parmacentro
- **id:** `52036482-ceab-43d4-a62c-ba3e6dcc84d2`
- **source:** onboarding
- **slug:** `b-b-parmacentro-parma`
- **città:** Parma
- **indirizzo:** Strada Massimo D'Azeglio, 46, 43125 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-parmacentro-parma
- **sito:** http://www.bbparmacentro.com/
- **Google Maps:** https://maps.google.com/?cid=16548137021695939473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-parmacentro-parma.it.html

### 8. B&B Podere Merlo
- **id:** `61d5b9b5-0c0a-488b-bee5-1221434a6559`
- **source:** onboarding
- **slug:** `b-b-podere-merlo-parma`
- **città:** Parma
- **indirizzo:** Str. Burla, 55, 43122 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-podere-merlo-parma
- **sito:** http://www.poderemerlo.it/
- **Google Maps:** https://maps.google.com/?cid=556783294092841150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-podere-merlo-parma.it.html

### 9. B&B San Francesco
- **id:** `c3f032b5-16d0-439b-bac0-4747d2b84079`
- **source:** onboarding
- **slug:** `b-b-san-francesco-parma`
- **città:** Parma
- **indirizzo:** Borgo Retto, 6, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-francesco-parma
- **sito:** https://www.bbsanfrancescoparma.it/
- **Google Maps:** https://maps.google.com/?cid=10166936946422809793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-francesco-parma.it.html

### 10. Bed and Breakfast Garage36 Parma
- **id:** `4dbace59-8c53-44cc-8f06-b00123dc19e7`
- **source:** onboarding
- **slug:** `bed-and-breakfast-garage36-parma-parma`
- **città:** Parma
- **indirizzo:** Borgo delle Colonne, 36, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-garage36-parma-parma
- **sito:** https://www.facebook.com/BB-Garage36-494320654110567/
- **Google Maps:** https://maps.google.com/?cid=8938555870116380915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-garage36-parma-parma.it.html

### 11. bed and breakfast Oltretorrente
- **id:** `b6933591-062e-4cde-89e3-b3da058a4bf2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-oltretorrente-parma`
- **città:** Parma
- **indirizzo:** Via Francesco Rismondo, 12, 43125 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-oltretorrente-parma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14431613194842549406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-oltretorrente-parma.it.html

### 12. Bellacorte gentiluogo per viaggiatori
- **id:** `b666248e-0db8-4938-8799-883655648744`
- **source:** onboarding
- **slug:** `bellacorte-gentiluogo-per-viaggiatori-parma`
- **città:** Parma
- **indirizzo:** Borgo della Posta, 10, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellacorte-gentiluogo-per-viaggiatori-parma
- **sito:** http://www.bellacorte.it/
- **Google Maps:** https://maps.google.com/?cid=9285029429231467054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellacorte-gentiluogo-per-viaggiatori-parma.it.html

### 13. Hotel Residence Parma
- **id:** `440f2793-0c64-4101-b930-e8451c43edbc`
- **source:** onboarding
- **slug:** `hotel-residence-parma-boretto`
- **città:** Parma
- **indirizzo:** Via Emilia Est, 250, 43123 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-parma-boretto
- **sito:** https://www.hotelresidenceparma.com/
- **Google Maps:** https://maps.google.com/?cid=9629512756759503374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-parma-boretto.it.html

### 14. La Bugia di Villa Tanzi
- **id:** `7148587e-9184-4ab3-8ab4-3617b57f50f2`
- **source:** onboarding
- **slug:** `la-bugia-di-villa-tanzi-parma`
- **città:** Parma
- **indirizzo:** Via Giovanni Cimabue, 9, 43124 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bugia-di-villa-tanzi-parma
- **sito:** https://www.hotelitalian.com/bb-la-bugia-di-villa-tanzi/
- **Google Maps:** https://maps.google.com/?cid=5454782748659463378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bugia-di-villa-tanzi-parma.it.html

### 15. Link126 Boutique B&B
- **id:** `55c3e36d-b7cd-48d7-9bd6-e71da9a69e04`
- **source:** onboarding
- **slug:** `link126-boutique-bb-parma`
- **città:** Parma
- **indirizzo:** Strada Burla, 126, 43122 Parma (PR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/link126-boutique-bb-parma
- **sito:** https://www.link126parma.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Link126%20Boutique%20B%26B%2044.821045%2010.36512
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/link126-boutique-bb-parma.it.html

### 16. Palazzo Gozzi Bed & Beauty
- **id:** `d94d9f47-e882-4e4c-8636-3b3f4d2be915`
- **source:** onboarding
- **slug:** `palazzo-gozzi-bed-beauty-parma`
- **città:** Parma
- **indirizzo:** Via Antonio Cocconcelli, 1, 43125 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gozzi-bed-beauty-parma
- **sito:** http://www.palazzogozzi.com/
- **Google Maps:** https://maps.google.com/?cid=7803180269990713754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gozzi-bed-beauty-parma.it.html

### 17. Pio Rooms
- **id:** `cd3944cc-4fb8-4f82-b8fb-22ac9aa70b33`
- **source:** onboarding
- **slug:** `pio-rooms-parma`
- **città:** Parma
- **indirizzo:** Borgo Venti Marzo, 14, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pio-rooms-parma
- **sito:** http://www.piorooms.it/
- **Google Maps:** https://maps.google.com/?cid=13715098936033096110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pio-rooms-parma.it.html

### 18. Rooms Don Alfonso
- **id:** `b2b44796-55a1-4350-9e12-1b054180bbfb`
- **source:** onboarding
- **slug:** `rooms-don-alfonso-brescello`
- **città:** Parma
- **indirizzo:** Via Emilia Est, 1/A, 43121 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-don-alfonso-brescello
- **sito:** https://www.roomsdonalfonso.it/
- **Google Maps:** https://maps.google.com/?cid=1188003279899509191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-don-alfonso-brescello.it.html

### 19. Villa D & D
- **id:** `d2317494-5cd3-4fcf-8fd5-21c1ea34a9dd`
- **source:** onboarding
- **slug:** `villa-d-d-parma`
- **città:** Parma
- **indirizzo:** Str. Valera di Sopra, 74/A, 43126 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-d-d-parma
- **sito:** https://hotelddparma.com/
- **Google Maps:** https://maps.google.com/?cid=11784052664418791436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-d-d-parma.it.html

### 20. Villino della Duchessa
- **id:** `4164bed8-b55c-4d18-aaba-a28d4e83a970`
- **source:** onboarding
- **slug:** `villino-della-duchessa-brescello`
- **città:** Parma
- **indirizzo:** Via Cagliari, 7, 43122 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villino-della-duchessa-brescello
- **sito:** https://www.villinodelladuchessa.com/
- **Google Maps:** https://maps.google.com/?cid=16721671260281648658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villino-della-duchessa-brescello.it.html

### 21. Cascina Zan
- **id:** `8a338ab2-85ad-40c2-b496-dc08b9a75236`
- **source:** onboarding
- **slug:** `cascina-zan-paroldo`
- **città:** Paroldo
- **indirizzo:** Loc, Località Viora, 26, 12070 Paroldo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-zan-paroldo
- **sito:** https://www.facebook.com/Cascinazan
- **Google Maps:** https://maps.google.com/?cid=7059493705345607605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-zan-paroldo.it.html

### 22. Il Mulino alloggi foresteria
- **id:** `2454c348-8cf6-4a8f-bd92-05fae157b2ed`
- **source:** onboarding
- **slug:** `il-mulino-alloggi-foresteria-borgolavezzaro`
- **città:** Parona
- **indirizzo:** Via Case Sparse per Cilavegna, 2, 27020 Parona PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-alloggi-foresteria-borgolavezzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10389517984688991639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-alloggi-foresteria-borgolavezzaro.it.html

### 23. Albergo Ristorante La Pesa
- **id:** `63883a8b-a19e-4187-ba24-d8040473c0ff`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pesa-parre`
- **città:** Parre
- **indirizzo:** Via Ercole e Pietro Pozzi, 1, 24020 Parre BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pesa-parre
- **sito:** https://www.albergoristorantelapesa.it/
- **Google Maps:** https://maps.google.com/?cid=12685243823848686896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pesa-parre.it.html

### 24. B&B Camagna Country House
- **id:** `078a5e6a-65eb-4e92-a04e-b15607b759fd`
- **source:** onboarding
- **slug:** `b-b-camagna-country-house-partanna`
- **città:** Partanna
- **indirizzo:** camagna country house, Strada Provinciale Partanna - Gibellina, 91028 Partanna TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camagna-country-house-partanna
- **sito:** http://www.camagnacountryhouse.it/
- **Google Maps:** https://maps.google.com/?cid=8960249971260402278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camagna-country-house-partanna.it.html

### 25. La Terrazza di Harmakhis
- **id:** `be1928c7-e12d-4ae8-a287-03c5d3c8f177`
- **source:** onboarding
- **slug:** `la-terrazza-di-harmakhis-partanna`
- **città:** Partanna
- **indirizzo:** Bivio Cappuccini, Snc, 91028 Partanna TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-harmakhis-partanna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9461783280780036081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-harmakhis-partanna.it.html

### 26. al baglio apartments
- **id:** `75b42197-d669-432c-8149-a47449d881b2`
- **source:** onboarding
- **slug:** `al-baglio-apartments-partinico`
- **città:** Partinico
- **indirizzo:** Vicolo Manganelli, 4, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-baglio-apartments-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8230017564242188207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-baglio-apartments-partinico.it.html

### 27. AmarMare Bed & Breakfast
- **id:** `205a4ad1-ffc2-4d5e-8626-74dc9e9d3310`
- **source:** onboarding
- **slug:** `amarmare-bed-breakfast-partinico`
- **città:** Partinico
- **indirizzo:** Via Panorama, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amarmare-bed-breakfast-partinico
- **sito:** https://www.amarmare.it/
- **Google Maps:** https://maps.google.com/?cid=6883817087357479295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amarmare-bed-breakfast-partinico.it.html

### 28. B&B e SPA Del Centro
- **id:** `c80ac7d6-e3b6-4b85-90ac-8e14a6e07113`
- **source:** onboarding
- **slug:** `b-b-e-spa-del-centro-partinico`
- **città:** Partinico
- **indirizzo:** Via Crupi, 37, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-spa-del-centro-partinico
- **sito:** http://www.bbdelcentro.eu/
- **Google Maps:** https://maps.google.com/?cid=13997177985682380774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-spa-del-centro-partinico.it.html

### 29. B&B Rose Antiche Sicily
- **id:** `fbd8bfb3-23a9-4a44-9227-324e6a2caf70`
- **source:** onboarding
- **slug:** `b-b-rose-antiche-sicily-partinico`
- **città:** Partinico
- **indirizzo:** Via dei Mulini, snc/Pianoterra, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rose-antiche-sicily-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5185005246570069451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rose-antiche-sicily-partinico.it.html

### 30. B&B Torre Turrisi
- **id:** `d7748a36-ceaa-4ea8-a8ea-9c581d4f1e69`
- **source:** onboarding
- **slug:** `b-b-torre-turrisi-partinico`
- **città:** Partinico
- **indirizzo:** Contrada Turrisi, 90047 Partinico PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-turrisi-partinico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13755405402676790615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-turrisi-partinico.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
