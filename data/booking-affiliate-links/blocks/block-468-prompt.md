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

## Batch 468 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Antica Tosca
- **id:** `e406b4c3-b3d1-4af7-af45-78e7ce2e030c`
- **source:** onboarding
- **slug:** `albergo-ristorante-antica-tosca-montagnana`
- **città:** Montagnana
- **indirizzo:** Viale Trento, 36, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-antica-tosca-montagnana
- **sito:** https://albergo-ristorante-antica-tosca.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17428146498978474000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-antica-tosca-montagnana.it.html

### 2. B&B Ca` del Sole
- **id:** `da59406e-b468-4d60-b514-5fca1ae2c3e5`
- **source:** onboarding
- **slug:** `b-b-ca-del-sole-montagnana`
- **città:** Montagnana
- **indirizzo:** Via Mure Sud, 8, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-del-sole-montagnana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6800418761366635212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-del-sole-montagnana.it.html

### 3. Bed&Bike.Belfiore
- **id:** `768274f6-b6b5-4bc0-98c4-09a68e41838b`
- **source:** onboarding
- **slug:** `bed-bike-belfiore-agugliaro`
- **città:** Montagnana
- **indirizzo:** V. Belfiore, 2, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bike-belfiore-agugliaro
- **sito:** http://bedandbikebelfiore.it/
- **Google Maps:** https://maps.google.com/?cid=9657652995408341129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bike-belfiore-agugliaro.it.html

### 4. CASA STEFY
- **id:** `383d8025-0cb7-4035-80e8-e5576a388e25`
- **source:** onboarding
- **slug:** `casa-stefy-asigliano-veneto`
- **città:** Montagnana
- **indirizzo:** Via Alberi, 34, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-stefy-asigliano-veneto
- **sito:** http://www.casastefybb.com/
- **Google Maps:** https://maps.google.com/?cid=3276187351409264496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-stefy-asigliano-veneto.it.html

### 5. Dimore Al Borgo
- **id:** `aa4263a6-c09a-49c3-a3f6-208ab3a39210`
- **source:** onboarding
- **slug:** `dimore-al-borgo-bevilacqua`
- **città:** Montagnana
- **indirizzo:** Via Papa Giovanni Paolo, 2-4, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-al-borgo-bevilacqua
- **sito:** https://www.dimorealborgo.com/
- **Google Maps:** https://maps.google.com/?cid=14322616328039491387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-al-borgo-bevilacqua.it.html

### 6. Hotel Aldo Moro
- **id:** `56ecf5db-68f5-46d3-89e7-3987c1f3c43c`
- **source:** onboarding
- **slug:** `hotel-aldo-moro-angiari`
- **città:** Montagnana
- **indirizzo:** Via Guglielmo Marconi, 27, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aldo-moro-angiari
- **sito:** https://www.hotelaldomoro.com/hotel-a-montagnana
- **Google Maps:** https://maps.google.com/?cid=8252801614748256098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aldo-moro-angiari.it.html

### 7. LA VILLA
- **id:** `96d55400-151a-4d82-9670-f9434c1ba56d`
- **source:** onboarding
- **slug:** `la-villa-asigliano-veneto`
- **città:** Montagnana
- **indirizzo:** Via Alberi, 45, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-asigliano-veneto
- **sito:** http://www.affittacamerelavilla.com/
- **Google Maps:** https://maps.google.com/?cid=1023487955938848300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-asigliano-veneto.it.html

### 8. Macri
- **id:** `e648c750-3b5e-48dd-a6af-ab2d0a9175cb`
- **source:** onboarding
- **slug:** `macri-montagnana`
- **città:** Montagnana
- **indirizzo:** Via Giacomo Matteotti, 88, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/macri-montagnana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8714084621825023140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/macri-montagnana.it.html

### 9. Villa Mari
- **id:** `4466c660-bcaf-4a13-b543-0c83f5f322a7`
- **source:** onboarding
- **slug:** `villa-mari-montagnana`
- **città:** Montagnana
- **indirizzo:** Via S Zeno, 25, 35044 Montagnana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mari-montagnana
- **sito:** http://villamari.net/
- **Google Maps:** https://maps.google.com/?cid=8530228125221207134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mari-montagnana.it.html

### 10. Agriturismo eco-bio Belmonte Vacanze
- **id:** `950f9035-5a80-4a73-858f-cb69fedb7bd9`
- **source:** onboarding
- **slug:** `agriturismo-eco-bio-belmonte-vacanze-belmonte-castello`
- **città:** Montaione
- **indirizzo:** Via Torri, 62, 50050 Montaione FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-eco-bio-belmonte-vacanze-belmonte-castello
- **sito:** https://www.belmontevacanze.com/?utm_source=google&utm_medium=organic&utm_campaign=gmb
- **Google Maps:** https://maps.google.com/?cid=9404408262011295392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-eco-bio-belmonte-vacanze-belmonte-castello.it.html

### 11. Boccioleto Resort&Spa
- **id:** `609d9332-1fd4-4d73-a19e-2a03d88512c7`
- **source:** onboarding
- **slug:** `boccioleto-resort-spa-boccioleto`
- **città:** Montaione
- **indirizzo:** Via Collegalli, 3, 50050 Montaione FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boccioleto-resort-spa-boccioleto
- **sito:** https://www.boccioletoresortspa.it/
- **Google Maps:** https://maps.google.com/?cid=2726372091023726407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boccioleto-resort-spa-boccioleto.it.html

### 12. ALBERGO DIFFUSO MONTALBANO BORGO ANTICO
- **id:** `1abf653b-e8fe-4c3f-a2e3-1ce35452a926`
- **source:** onboarding
- **slug:** `albergo-diffuso-montalbano-borgo-antico-montalbano-elicona`
- **città:** Montalbano Elicona
- **indirizzo:** Via Livatera, 3, 98065 Montalbano Elicona ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-montalbano-borgo-antico-montalbano-elicona
- **sito:** https://www.handmademontalbano.com/eventi/ospitalita/
- **Google Maps:** https://maps.google.com/?cid=7276755593553825723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-montalbano-borgo-antico-montalbano-elicona.it.html

### 13. B&B - Dolmen House
- **id:** `4723c62a-e5ae-436c-b837-01bc9b9a3e0f`
- **source:** onboarding
- **slug:** `b-b-dolmen-house-montalbano-elicona`
- **città:** Montalbano Elicona
- **indirizzo:** Via Provinciale, 107, 98065 Montalbano Elicona ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolmen-house-montalbano-elicona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11600157473771998480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolmen-house-montalbano-elicona.it.html

### 14. B&B La terrazza
- **id:** `4a3002ff-3530-41fc-82ca-35f6c718e6c5`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-montalbano-elicona`
- **città:** Montalbano Elicona
- **indirizzo:** Via bandiera, 9, 98065 Montalbano Elicona ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-montalbano-elicona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8482662789167500476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-montalbano-elicona.it.html

### 15. Domus Aurea
- **id:** `c125ce44-edde-493c-9071-0229de2e9c49`
- **source:** onboarding
- **slug:** `domus-aurea-montalbano-elicona`
- **città:** Montalbano Elicona
- **indirizzo:** Via Mastropaolo, 98065 Montalbano Elicona ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-aurea-montalbano-elicona
- **sito:** https://bnbit.cyou/domus-aurea-5r4u1t
- **Google Maps:** https://maps.google.com/?cid=7041290200832876534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-aurea-montalbano-elicona.it.html

### 16. Villa Argimusco
- **id:** `4f434941-3b73-4c3b-8668-b3bcb2c7557e`
- **source:** onboarding
- **slug:** `villa-argimusco-montalbano-elicona`
- **città:** Montalbano Elicona
- **indirizzo:** Via Placido Fiore, 11, 98065 Montalbano Elicona ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-argimusco-montalbano-elicona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8118595687707132300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-argimusco-montalbano-elicona.it.html

### 17. B&B Soprattutto
- **id:** `c2f3d6be-a850-4d83-bb82-fdbf41cee11d`
- **source:** onboarding
- **slug:** `b-b-soprattutto-montalbano-jonico`
- **città:** Montalbano Jonico
- **indirizzo:** P.za Cirillo, 12, 75023 Montalbano Jonico MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-soprattutto-montalbano-jonico
- **sito:** http://soprattutto.com.es/
- **Google Maps:** https://maps.google.com/?cid=10683151194259226665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-soprattutto-montalbano-jonico.it.html

### 18. Castello Banfi - Hotel Il Borgo
- **id:** `7c1dcc06-d7ea-4f21-8f27-7a520d4d9f9c`
- **source:** onboarding
- **slug:** `castello-banfi-hotel-il-borgo-montalcino`
- **città:** Montalcino
- **indirizzo:** Castello di Poggio alle Mura, 53024 Montalcino (SI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-banfi-hotel-il-borgo-montalcino
- **sito:** https://www.castelbanfi.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Castello%20Banfi%20-%20Hotel%20Il%20Borgo%2042.99721%2011.398601
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-banfi-hotel-il-borgo-montalcino.it.html

### 19. Rosewood Castiglion del Bosco
- **id:** `a8889798-394c-4efb-bc9d-564741fefa63`
- **source:** onboarding
- **slug:** `rosewood-castiglion-del-bosco-montalcino`
- **città:** Montalcino
- **indirizzo:** Località Castiglion del Bosco, 53024 Montalcino (SI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosewood-castiglion-del-bosco-montalcino
- **sito:** https://www.rosewoodhotels.com/en/castiglion-del-bosco
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Rosewood%20Castiglion%20del%20Bosco%2043.0847%2C11.3853
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosewood-castiglion-del-bosco-montalcino.it.html

### 20. B&B Casa Dormiveglia
- **id:** `75b0e186-0fac-410e-aafc-7495ac34510f`
- **source:** onboarding
- **slug:** `b-b-casa-dormiveglia-montaldo-bormida`
- **città:** Montaldo Bormida
- **indirizzo:** Cascina Bartameloni, 40, 15010 Montaldo Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dormiveglia-montaldo-bormida
- **sito:** https://www.casadormiveglia.com/
- **Google Maps:** https://maps.google.com/?cid=43671086263473667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dormiveglia-montaldo-bormida.it.html

### 21. B&B Cascina Bartameloni
- **id:** `591ae439-6ec8-461c-8c65-24a9126af1fa`
- **source:** onboarding
- **slug:** `b-b-cascina-bartameloni-montaldo-bormida`
- **città:** Montaldo Bormida
- **indirizzo:** Cascina Bartameloni, 45, 15010 Montaldo Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-bartameloni-montaldo-bormida
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12992648843387126365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-bartameloni-montaldo-bormida.it.html

### 22. B&B Tre Querce
- **id:** `7c009900-8f81-4dc5-9270-e70e73ab5e20`
- **source:** onboarding
- **slug:** `b-b-tre-querce-montaldo-bormida`
- **città:** Montaldo Bormida
- **indirizzo:** regione caldana, 71, 15010 Montaldo Bormida AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tre-querce-montaldo-bormida
- **sito:** https://journeyjivey.eu/bb-tre-querce-italy
- **Google Maps:** https://maps.google.com/?cid=5716289778781175462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tre-querce-montaldo-bormida.it.html

### 23. Pocoburro Ca' d'arte
- **id:** `d7f18b60-6efc-42c2-b982-d9d1b16ef7cd`
- **source:** onboarding
- **slug:** `pocoburro-ca-d-arte-montaldo-roero`
- **città:** Montaldo Roero
- **indirizzo:** Via Castello, 2, 12040 Montaldo Roero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pocoburro-ca-d-arte-montaldo-roero
- **sito:** https://www.pocoburro.it/
- **Google Maps:** https://maps.google.com/?cid=10851578683646948227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pocoburro-ca-d-arte-montaldo-roero.it.html

### 24. Castello di Montaldo - Hotel Spa Wedding Congress
- **id:** `57c5fbc8-0688-41f5-b01e-23ea98bd3e4f`
- **source:** onboarding
- **slug:** `castello-di-montaldo-hotel-spa-wedding-congress-montaldo-torinese`
- **città:** Montaldo Torinese
- **indirizzo:** Piazza Superga, 1, 10020 Montaldo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-montaldo-hotel-spa-wedding-congress-montaldo-torinese
- **sito:** https://www.castellomontaldotorino.it/
- **Google Maps:** https://maps.google.com/?cid=6255645583552151717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-montaldo-hotel-spa-wedding-congress-montaldo-torinese.it.html

### 25. Agriturismo Il Pianaccio
- **id:** `246e7271-f8a7-4faf-8d1f-397b8c00cc32`
- **source:** onboarding
- **slug:** `agriturismo-il-pianaccio-cantagallo`
- **città:** Montale
- **indirizzo:** Via Maone e Casello, 150, 51037 Montale PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-pianaccio-cantagallo
- **sito:** http://www.agriturismoilpianaccio.it/
- **Google Maps:** https://maps.google.com/?cid=15703879407583642982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-pianaccio-cantagallo.it.html

### 26. B&B Belvedere
- **id:** `d527171e-5fff-465d-b992-19773cc41d1e`
- **source:** onboarding
- **slug:** `b-b-belvedere-montale`
- **città:** Montale
- **indirizzo:** Via Benedetto Petrone, 28, 51037 Montale PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-belvedere-montale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5907747923589440042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-belvedere-montale.it.html

### 27. B&B Locanda La Rotonda
- **id:** `67f8982d-e38f-4fc5-8cff-5eab6243eace`
- **source:** onboarding
- **slug:** `b-b-locanda-la-rotonda-montale`
- **città:** Montale
- **indirizzo:** Via IV Novembre, 90, 51037 Montale PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-la-rotonda-montale
- **sito:** http://www.locandalarotonda.com/
- **Google Maps:** https://maps.google.com/?cid=4885631719914007057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-la-rotonda-montale.it.html

### 28. Locanda La Rotonda Di Gioffredi Tiziano E. Snc
- **id:** `037f934e-352a-4d6a-b51f-b12ec547c99d`
- **source:** onboarding
- **slug:** `locanda-la-rotonda-di-gioffredi-tiziano-e-snc-montale`
- **città:** Montale
- **indirizzo:** Via Sem Benelli, 10, 51037 Montale PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-rotonda-di-gioffredi-tiziano-e-snc-montale
- **sito:** http://www.locandalarotonda.com/
- **Google Maps:** https://maps.google.com/?cid=7361404174076028975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-rotonda-di-gioffredi-tiziano-e-snc-montale.it.html

### 29. Le Antiche Volte bed & breakfast
- **id:** `3d82f62f-c35f-49d9-9589-8c385e40964b`
- **source:** onboarding
- **slug:** `le-antiche-volte-bed-breakfast-montalenghe`
- **città:** Montalenghe
- **indirizzo:** Via XX Settembre, 10, 10090 Montalenghe TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-antiche-volte-bed-breakfast-montalenghe
- **sito:** https://www.leantichevolte.it/
- **Google Maps:** https://maps.google.com/?cid=10597814556063017016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-antiche-volte-bed-breakfast-montalenghe.it.html

### 30. Locanda della Contea
- **id:** `61b948e2-37de-49fa-8874-327104c56f1c`
- **source:** onboarding
- **slug:** `locanda-della-contea-montalenghe`
- **città:** Montalenghe
- **indirizzo:** SP53, 17, 10090 Montalenghe TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-contea-montalenghe
- **sito:** http://locandadellacontea.it/
- **Google Maps:** https://maps.google.com/?cid=18178467783642479780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-contea-montalenghe.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
