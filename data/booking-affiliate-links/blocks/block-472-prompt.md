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

## Batch 472 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Prestige Luxury Rooms & Apartment
- **id:** `0c481719-99e2-443a-8620-e25dba166246`
- **source:** onboarding
- **slug:** `prestige-luxury-rooms-apartment-montegiordano`
- **città:** Montegiordano
- **indirizzo:** Piazza Tarsia Vittorio, 1, Via Giuseppe Garibaldi, 39, 87070 Montegiordano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prestige-luxury-rooms-apartment-montegiordano
- **sito:** http://www.prestigeluxuryrooms.com/
- **Google Maps:** https://maps.google.com/?cid=8742788248515379748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prestige-luxury-rooms-apartment-montegiordano.it.html

### 2. Hotel Montegrino Lakeview
- **id:** `b835e7ce-1a53-4cd0-9b6f-5db05a4442a3`
- **source:** onboarding
- **slug:** `hotel-montegrino-lakeview-montegrino-valtravaglia`
- **città:** Montegrino Valtravaglia
- **indirizzo:** Via Cadorna, 26, 21010 Montegrino Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montegrino-lakeview-montegrino-valtravaglia
- **sito:** https://www.hotelmontegrino.it/
- **Google Maps:** https://maps.google.com/?cid=5882534712668203055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montegrino-lakeview-montegrino-valtravaglia.it.html

### 3. Albergo Il borgo vecchio
- **id:** `a7158bd9-d39e-4c01-ae58-eaec7541a498`
- **source:** onboarding
- **slug:** `albergo-il-borgo-vecchio-montegrosso-d-asti`
- **città:** Montegrosso d'Asti
- **indirizzo:** Piazza Vittorio Emanuele III, 14048 Montegrosso d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-borgo-vecchio-montegrosso-d-asti
- **sito:** http://albergo-il-borgo-vecchio.org.es/
- **Google Maps:** https://maps.google.com/?cid=5840825169579453836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-borgo-vecchio-montegrosso-d-asti.it.html

### 4. Hotel Villa Mory
- **id:** `68872e80-4c07-4e6b-892d-0bf16cab4688`
- **source:** onboarding
- **slug:** `hotel-villa-mory-montegrosso-d-asti`
- **città:** Montegrosso d'Asti
- **indirizzo:** Via Asti Mare, 11, 14048 Montegrosso d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-mory-montegrosso-d-asti
- **sito:** http://www.hotelvillamory.com/
- **Google Maps:** https://maps.google.com/?cid=8011707882447369224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-mory-montegrosso-d-asti.it.html

### 5. B&B Dora e Flavio
- **id:** `a494a14e-c2ea-4c78-af20-6f572f17d9f1`
- **source:** onboarding
- **slug:** `b-b-dora-e-flavio-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Pesare, 9/A, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dora-e-flavio-montegrotto-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10101153543540785573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dora-e-flavio-montegrotto-terme.it.html

### 6. Bellavista Terme Resort & Spa
- **id:** `fa6698be-7e04-416a-bffb-644ec8715c12`
- **source:** onboarding
- **slug:** `bellavista-terme-resort-spa-abano-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via dei Colli, 5, 35036 Montegrotto Terme (PD)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-terme-resort-spa-abano-terme
- **sito:** https://www.bellavistaterme.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=4271663736820117524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-terme-resort-spa-abano-terme.it.html

### 7. Continental Terme Hotel
- **id:** `12d89709-8bd5-44fe-ba85-623a349a898f`
- **source:** onboarding
- **slug:** `continental-terme-hotel-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Neroniana, 8, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/continental-terme-hotel-montegrotto-terme
- **sito:** https://continentaltermehotel.it/
- **Google Maps:** https://maps.google.com/?cid=12957132443532840537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/continental-terme-hotel-montegrotto-terme.it.html

### 8. Hotel Des Bains Thermae Resort
- **id:** `0b1ef189-3ef2-4926-9473-ce9a2cc3ef20`
- **source:** onboarding
- **slug:** `hotel-des-bains-thermae-resort-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Mezzavia, 22, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-bains-thermae-resort-montegrotto-terme
- **sito:** http://hoteldesbainsterme.com/
- **Google Maps:** https://maps.google.com/?cid=11601331004136579159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-bains-thermae-resort-montegrotto-terme.it.html

### 9. Hotel Montegrotto Terme Mioni Royal San
- **id:** `96e10bfe-9d2c-4916-862a-2f4f38ca2d74`
- **source:** onboarding
- **slug:** `hotel-montegrotto-terme-mioni-royal-san-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Piazzale Stazione, 10, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montegrotto-terme-mioni-royal-san-montegrotto-terme
- **sito:** https://www.mioni.it/
- **Google Maps:** https://maps.google.com/?cid=1699283712075546425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montegrotto-terme-mioni-royal-san-montegrotto-terme.it.html

### 10. Hotel Petrarca Terme
- **id:** `0910aafe-8cdf-40e6-ab59-fbad2f945e25`
- **source:** onboarding
- **slug:** `hotel-petrarca-terme-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Piazza Roma, 23, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petrarca-terme-montegrotto-terme
- **sito:** https://www.hotelpetrarca.it/
- **Google Maps:** https://maps.google.com/?cid=5048229898213730439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petrarca-terme-montegrotto-terme.it.html

### 11. Hotel Terme Apollo
- **id:** `2c626e13-b525-4b02-97d5-7e95ee797c2c`
- **source:** onboarding
- **slug:** `hotel-terme-apollo-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via S. Pio X, 4, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-apollo-montegrotto-terme
- **sito:** https://www.termeapollo.it/
- **Google Maps:** https://maps.google.com/?cid=10803386552717002449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-apollo-montegrotto-terme.it.html

### 12. Hotel Terme Delle Nazioni
- **id:** `22c5e4cf-8160-44a8-a623-11e823c2a42a`
- **source:** onboarding
- **slug:** `hotel-terme-delle-nazioni-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Mezzavia, 20, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-delle-nazioni-montegrotto-terme
- **sito:** https://www.termedellenazioni.it/
- **Google Maps:** https://maps.google.com/?cid=9912859040917526571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-delle-nazioni-montegrotto-terme.it.html

### 13. Hotel Terme Millepini
- **id:** `059b3c2d-1257-4810-81ea-99a998392211`
- **source:** onboarding
- **slug:** `hotel-terme-millepini-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Cataio, 42, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-millepini-montegrotto-terme
- **sito:** http://www.millepini.it/
- **Google Maps:** https://maps.google.com/?cid=17624532786976569657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-millepini-montegrotto-terme.it.html

### 14. Hotel Terme Neroniane
- **id:** `41b60ce7-10fb-4491-9274-e9f7a647c425`
- **source:** onboarding
- **slug:** `hotel-terme-neroniane-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Neroniana, 21, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-neroniane-montegrotto-terme
- **sito:** http://www.neroniane.it/
- **Google Maps:** https://maps.google.com/?cid=15785745246333480719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-neroniane-montegrotto-terme.it.html

### 15. Il Casale al Colle
- **id:** `961a2016-2f83-458b-9aa4-560acbbf9176`
- **source:** onboarding
- **slug:** `il-casale-al-colle-montegrotto-terme`
- **città:** Montegrotto Terme
- **indirizzo:** Via Regazzoni Bassa, 7/a, 35036 Montegrotto Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-al-colle-montegrotto-terme
- **sito:** http://www.ilcasalealcolle.it/
- **Google Maps:** https://maps.google.com/?cid=4575560242463076125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-al-colle-montegrotto-terme.it.html

### 16. Hotel La Tana Del Lupo
- **id:** `ea9aa6e8-6462-4234-bf15-ba774538fe74`
- **source:** onboarding
- **slug:** `hotel-la-tana-del-lupo-monteiasi`
- **città:** Monteiasi
- **indirizzo:** Via Roma, 229, 74020 Monteiasi TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-tana-del-lupo-monteiasi
- **sito:** https://sites.google.com/view/hotel-la-tana-del-lupo/
- **Google Maps:** https://maps.google.com/?cid=6680492654817214774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-tana-del-lupo-monteiasi.it.html

### 17. Hotel Ristorante Castello di Giuliano
- **id:** `4ecab3eb-a425-4d35-9a91-d9aa68df0375`
- **source:** onboarding
- **slug:** `hotel-ristorante-castello-di-giuliano-montelepre`
- **città:** Montelepre
- **indirizzo:** Via Pietro Merra, 50, 90040 Montelepre PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-castello-di-giuliano-montelepre
- **sito:** https://www.hotelcastellodigiuliano.it/
- **Google Maps:** https://maps.google.com/?cid=6241607479793616822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-castello-di-giuliano-montelepre.it.html

### 18. Agriturismo Il Solengo
- **id:** `6bf9f7cd-b1ab-4103-b132-79cf7c334f39`
- **source:** onboarding
- **slug:** `agriturismo-il-solengo-montelibretti`
- **città:** Montelibretti
- **indirizzo:** via cupicci, snc, 00010 Montelibretti RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-solengo-montelibretti
- **sito:** http://ilsolengo.it/
- **Google Maps:** https://maps.google.com/?cid=3368399003523113423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-solengo-montelibretti.it.html

### 19. Agriturismo La Follonella
- **id:** `4155c4c1-fb97-4efa-a87a-844e0a9a7c61`
- **source:** onboarding
- **slug:** `agriturismo-la-follonella-montella`
- **città:** Montella
- **indirizzo:** Via S. Francesco, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-follonella-montella
- **sito:** https://lafollonella.it/
- **Google Maps:** https://maps.google.com/?cid=16565928927008367052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-follonella-montella.it.html

### 20. B&B Affittacamere Soggiorno Boccuti
- **id:** `28cfa8d1-c2d3-4976-be46-d000e22f91c6`
- **source:** onboarding
- **slug:** `b-b-affittacamere-soggiorno-boccuti-montella`
- **città:** Montella
- **indirizzo:** Via Ippolita Panico, 28, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-affittacamere-soggiorno-boccuti-montella
- **sito:** http://www.soggiornoboccuti.it/
- **Google Maps:** https://maps.google.com/?cid=11149834981371613639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-affittacamere-soggiorno-boccuti-montella.it.html

### 21. Beb ORCHIDEA
- **id:** `e84ad984-6c27-44ea-b9de-d322ff2eeaec`
- **source:** onboarding
- **slug:** `beb-orchidea-montella`
- **città:** Montella
- **indirizzo:** Via della Libera, 33, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-orchidea-montella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8896666058783336920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-orchidea-montella.it.html

### 22. Hotel Ristorante Zia Carmela
- **id:** `06e5a69b-91b7-4080-9491-b091375cd3fd`
- **source:** onboarding
- **slug:** `hotel-ristorante-zia-carmela-montella`
- **città:** Montella
- **indirizzo:** Via Michelangelo Cianciulli, 23, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-zia-carmela-montella
- **sito:** http://www.ziacarmela.it/
- **Google Maps:** https://maps.google.com/?cid=1851642053501188646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-zia-carmela-montella.it.html

### 23. Irpinia BikeHouse
- **id:** `9224fac6-f4dd-4edc-9770-87cfdf8ee921`
- **source:** onboarding
- **slug:** `irpinia-bikehouse-montella`
- **città:** Montella
- **indirizzo:** Via Santa Lucia, 59, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/irpinia-bikehouse-montella
- **sito:** http://www.irpiniabikehouse.com/
- **Google Maps:** https://maps.google.com/?cid=14066616382665475614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/irpinia-bikehouse-montella.it.html

### 24. Masseria Boutique
- **id:** `c9a57ddb-da21-4814-a161-6669bcd586aa`
- **source:** onboarding
- **slug:** `masseria-boutique-montella`
- **città:** Montella
- **indirizzo:** Via SS salvatore, 2, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-boutique-montella
- **sito:** https://masseria-boutique.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17754673708167182511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-boutique-montella.it.html

### 25. Rurale Home & Garden
- **id:** `575ba486-9903-4fea-852d-69a7ef2ef529`
- **source:** onboarding
- **slug:** `rurale-home-garden-montella`
- **città:** Montella
- **indirizzo:** Contrada Pezze, 4, 83048 Montella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rurale-home-garden-montella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11349702878978538197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rurale-home-garden-montella.it.html

### 26. Agriturismo 'd Raine'
- **id:** `4ab76a89-81d8-4612-8f26-18a5259b03e0`
- **source:** onboarding
- **slug:** `agriturismo-d-raine-montelupo-albese`
- **città:** Montelupo Albese
- **indirizzo:** Via Brantegna, 41, 12050 Montelupo Albese CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-d-raine-montelupo-albese
- **sito:** http://www.giachinovini.it/
- **Google Maps:** https://maps.google.com/?cid=14552522113182731461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-d-raine-montelupo-albese.it.html

### 27. Hotel Ca' del Lupo
- **id:** `8d217386-be61-4dc4-8610-19d871e704b9`
- **source:** onboarding
- **slug:** `hotel-ca-del-lupo-montelupo-albese`
- **città:** Montelupo Albese
- **indirizzo:** Via Ballerina, 14, 12050 Montelupo Albese CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-del-lupo-montelupo-albese
- **sito:** https://www.cadellupo.it/
- **Google Maps:** https://maps.google.com/?cid=1471274570940891963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-del-lupo-montelupo-albese.it.html

### 28. Hotel Granducato
- **id:** `e55e0e36-8f25-4617-a3cd-f70f877103b7`
- **source:** onboarding
- **slug:** `hotel-granducato-montelupo-fiorentino`
- **città:** Montelupo Fiorentino
- **indirizzo:** Piazza Dell'Unione Europea, 33/34, 50056 Montelupo Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-granducato-montelupo-fiorentino
- **sito:** http://granducatohotel.it/
- **Google Maps:** https://maps.google.com/?cid=13500972540080037670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-granducato-montelupo-fiorentino.it.html

### 29. Sweet Emily Bed & Breakfast
- **id:** `be839ab4-e3b6-4caa-99ad-b97c181003f4`
- **source:** onboarding
- **slug:** `sweet-emily-bed-breakfast-montelupo-fiorentino`
- **città:** Montelupo Fiorentino
- **indirizzo:** Via Eugenio Curiel, 2, 50056 Montelupo Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-emily-bed-breakfast-montelupo-fiorentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12754482083876112725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-emily-bed-breakfast-montelupo-fiorentino.it.html

### 30. STONE HOUSE
- **id:** `ca48a04c-3c34-4ec9-ae34-1ed3d920f0f2`
- **source:** onboarding
- **slug:** `stone-house-montemaggiore-belsito`
- **città:** Montemaggiore Belsito
- **indirizzo:** Via Scuole, 22, 90020 Montemaggiore Belsito PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stone-house-montemaggiore-belsito
- **sito:** https://stonehouse.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=338230415458397335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stone-house-montemaggiore-belsito.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
