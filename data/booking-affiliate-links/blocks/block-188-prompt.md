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

## Batch 188 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Sa Mola Hotel Ristorante
- **id:** `c12728e3-99c2-493a-997c-8f7ee8568b84`
- **source:** onboarding
- **slug:** `sa-mola-hotel-ristorante-bonarcado`
- **città:** Bonarcado
- **indirizzo:** Via Superga, 09070 Bonarcado OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-mola-hotel-ristorante-bonarcado
- **sito:** https://www.villamariafrancesca.net/
- **Google Maps:** https://maps.google.com/?cid=6402527282644470780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-mola-hotel-ristorante-bonarcado.it.html

### 2. villa maria francesca srl
- **id:** `c3c38e3e-3b40-481e-b15d-1daba32252b1`
- **source:** onboarding
- **slug:** `villa-maria-francesca-srl-bonarcado`
- **città:** Bonarcado
- **indirizzo:** Via Deledda, 25, 09070 Bonarcado OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-francesca-srl-bonarcado
- **sito:** https://www.samola.it/
- **Google Maps:** https://maps.google.com/?cid=8324540351766219505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-francesca-srl-bonarcado.it.html

### 3. A Ca Mè
- **id:** `f8701903-fd5c-4d12-8fe8-99aadeb8b7a9`
- **source:** onboarding
- **slug:** `a-ca-me-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Ammiraglio Serra, 82 bis, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-ca-me-bonassola
- **sito:** https://a-ca-m.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=18088170839474145303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-ca-me-bonassola.it.html

### 4. Affittacamere "Da Luca"
- **id:** `ddec2772-fcfd-46a8-bac9-0f626e146c6b`
- **source:** onboarding
- **slug:** `affittacamere-da-luca-bonassola`
- **città:** Bonassola
- **indirizzo:** Via gavazzo, 18, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-da-luca-bonassola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3830211223469003081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-da-luca-bonassola.it.html

### 5. Affittacamere da Caterina B&B
- **id:** `c3da9b70-ad51-416d-bca6-2167df811968`
- **source:** onboarding
- **slug:** `affittacamere-da-caterina-b-b-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Sivori, 15, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-da-caterina-b-b-bonassola
- **sito:** https://lakesit.cyou/affittacamere-da-caterina-huniuo
- **Google Maps:** https://maps.google.com/?cid=16237444054654846478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-da-caterina-b-b-bonassola.it.html

### 6. Albergo Feluca
- **id:** `33ea137b-d419-4540-b2c1-602249fbe327`
- **source:** onboarding
- **slug:** `albergo-feluca-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Maxinara, 1, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-feluca-bonassola
- **sito:** http://www.hotelfelucabonassola.com/
- **Google Maps:** https://maps.google.com/?cid=17626269877771074442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-feluca-bonassola.it.html

### 7. Albergo Lungomare
- **id:** `b688991d-969b-4610-8c90-5d235990274a`
- **source:** onboarding
- **slug:** `albergo-lungomare-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Giacomo Matteotti, 2, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lungomare-bonassola
- **sito:** http://www.albergolungomare.net/
- **Google Maps:** https://maps.google.com/?cid=14983974435617228276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lungomare-bonassola.it.html

### 8. Cà du Ferrà Farm & Relax
- **id:** `7f235752-d2a8-4ec9-9d37-3d63d93552ee`
- **source:** onboarding
- **slug:** `ca-du-ferra-farm-relax-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Gavazzo, snc, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-du-ferra-farm-relax-bonassola
- **sito:** http://www.caduferra.it/
- **Google Maps:** https://maps.google.com/?cid=18413430176482084549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-du-ferra-farm-relax-bonassola.it.html

### 9. Curpi de Ma
- **id:** `f6c0c885-8109-462d-b29f-21ab710e1264`
- **source:** onboarding
- **slug:** `curpi-de-ma-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Gino Daneri, 18, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/curpi-de-ma-bonassola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15977921997823715690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/curpi-de-ma-bonassola.it.html

### 10. Fabienne
- **id:** `9e608c0c-5e6f-498b-9de8-98bb60878225`
- **source:** onboarding
- **slug:** `fabienne-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Gino Daneri, 2/Int. 4, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fabienne-bonassola
- **sito:** https://chloerecommends.eu/fabienne-italy
- **Google Maps:** https://maps.google.com/?cid=13912825099609729543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fabienne-bonassola.it.html

### 11. Hotel Bonassola Vista Mare
- **id:** `fcba89ec-5067-4581-9a36-dddf9ad938be`
- **source:** onboarding
- **slug:** `hotel-bonassola-vista-mare-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Ammiraglio Serra, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonassola-vista-mare-bonassola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=923309902825705694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonassola-vista-mare-bonassola.it.html

### 12. Hotel Delle Rose
- **id:** `e414f14c-f184-40c7-a222-30d7cb82589a`
- **source:** onboarding
- **slug:** `hotel-delle-rose-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Giuseppe Garibaldi, 8, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-rose-bonassola
- **sito:** https://www.hoteldellerosebonassola.it/
- **Google Maps:** https://maps.google.com/?cid=12293122697226820189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-rose-bonassola.it.html

### 13. Hotel Villa Belvedere
- **id:** `31ac4efa-a600-4711-9e54-515be2fffc68`
- **source:** onboarding
- **slug:** `hotel-villa-belvedere-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Ammiraglio Serra, 33, 19100 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-belvedere-bonassola
- **sito:** https://bonassolahotelvillabelvedere.com/it/
- **Google Maps:** https://maps.google.com/?cid=161220673380819289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-belvedere-bonassola.it.html

### 14. La Rossola
- **id:** `864111a1-90ba-4b48-b8b0-c938562b9c78`
- **source:** onboarding
- **slug:** `la-rossola-bonassola`
- **città:** Bonassola
- **indirizzo:** Localita' Rossola, 11, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rossola-bonassola
- **sito:** http://la-rossola-resort.com.es/
- **Google Maps:** https://maps.google.com/?cid=14555106468554384688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rossola-bonassola.it.html

### 15. Pensione Moderna
- **id:** `c5967a79-4c6e-433a-b6da-ccbb5a989922`
- **source:** onboarding
- **slug:** `pensione-moderna-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Gino Daneri, 79, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-moderna-bonassola
- **sito:** http://www.pensionemoderna.it/
- **Google Maps:** https://maps.google.com/?cid=13842786029043871326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-moderna-bonassola.it.html

### 16. Resort La Francesca
- **id:** `55ef885d-34d1-4e49-a52d-03458f6e4684`
- **source:** onboarding
- **slug:** `resort-la-francesca-bonassola`
- **città:** Bonassola
- **indirizzo:** Località La Francesca, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-la-francesca-bonassola
- **sito:** https://www.lafrancescaresort.it/
- **Google Maps:** https://maps.google.com/?cid=3993752967722258527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-la-francesca-bonassola.it.html

### 17. Rita B&B
- **id:** `56443c4e-4ba1-478d-a29c-a3aac91bac18`
- **source:** onboarding
- **slug:** `rita-b-b-bonassola`
- **città:** Bonassola
- **indirizzo:** Via Sant'Erasmo, 27, 19011 Bonassola SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rita-b-b-bonassola
- **sito:** http://www.ritadaneri.it/
- **Google Maps:** https://maps.google.com/?cid=6926679758658585776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rita-b-b-bonassola.it.html

### 18. Residence Podere San Marco
- **id:** `045a18d5-e08a-4e22-a1fe-356f8c3e01e9`
- **source:** onboarding
- **slug:** `residence-podere-san-marco-bonate-sopra`
- **città:** Bonate Sopra
- **indirizzo:** Via del Gambetto, 22, 24040 Bonate Sopra BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-podere-san-marco-bonate-sopra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8761073894032912896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-podere-san-marco-bonate-sopra.it.html

### 19. B&B Appartamento Dimora San Giorgio LT
- **id:** `02881526-409f-47f2-a8e6-f9c7ca16e1e4`
- **source:** onboarding
- **slug:** `b-b-appartamento-dimora-san-giorgio-lt-bonate-sotto`
- **città:** Bonate Sotto
- **indirizzo:** Via S. Giorgio, 3, 24040 Bonate Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-appartamento-dimora-san-giorgio-lt-bonate-sotto
- **sito:** https://myhotelexperience.eu/dimora-san-giorgio-bonate-sotto-italy
- **Google Maps:** https://maps.google.com/?cid=8312121387728004454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-appartamento-dimora-san-giorgio-lt-bonate-sotto.it.html

### 20. Villa Giulia
- **id:** `53d4ca3c-65c1-4706-bf0f-fd73cb446613`
- **source:** onboarding
- **slug:** `villa-giulia-bonate-sotto`
- **città:** Bonate Sotto
- **indirizzo:** Via Vittorio Veneto, 86, 24040 Bonate Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-giulia-bonate-sotto
- **sito:** https://villagiuliabonate.it/
- **Google Maps:** https://maps.google.com/?cid=11642880563895006192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-giulia-bonate-sotto.it.html

### 21. Agriturismo La Corte di Anna
- **id:** `b1552384-7cf5-4872-a1f9-3df4eaefd15f`
- **source:** onboarding
- **slug:** `agriturismo-la-corte-di-anna-bonavigo`
- **città:** Bonavigo
- **indirizzo:** Via Pontoncello, 9, 37059 Santa Maria VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-corte-di-anna-bonavigo
- **sito:** http://www.lacortedianna.com/home/
- **Google Maps:** https://maps.google.com/?cid=14519358981704843256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-corte-di-anna-bonavigo.it.html

### 22. B&B Corte San Tomaso
- **id:** `15db7c58-fb5c-458b-a15a-571aef0703cf`
- **source:** onboarding
- **slug:** `b-b-corte-san-tomaso-bonavigo`
- **città:** Bonavigo
- **indirizzo:** Via Argine, 13, 37040 Bonavigo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-san-tomaso-bonavigo
- **sito:** http://www.cortesantomaso.it/
- **Google Maps:** https://maps.google.com/?cid=18322390480865107509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-san-tomaso-bonavigo.it.html

### 23. B&B Villa Brenzoni
- **id:** `721e2bcc-4844-43d0-9776-567bce3d04a9`
- **source:** onboarding
- **slug:** `b-b-villa-brenzoni-bonavigo`
- **città:** Bonavigo
- **indirizzo:** Via Martiri di Belfiore, 1, 37040 Bonavigo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-brenzoni-bonavigo
- **sito:** http://www.villabrenzoni.it/
- **Google Maps:** https://maps.google.com/?cid=7059630929265819689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-brenzoni-bonavigo.it.html

### 24. Affittacamere il fagiano
- **id:** `e79de8fe-27c5-4c08-814f-e0319e15147a`
- **source:** onboarding
- **slug:** `affittacamere-il-fagiano-bondeno`
- **città:** Bondeno
- **indirizzo:** Via Comunale, 89, 44012 Bondeno FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-fagiano-bondeno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2117753832638953779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-fagiano-bondeno.it.html

### 25. Albergo New Napoleonico
- **id:** `a7cab406-080e-404c-b0e2-a37d20deada3`
- **source:** onboarding
- **slug:** `albergo-new-napoleonico-bondeno`
- **città:** Bondeno
- **indirizzo:** Via Virgiliana, 129, 44012 Bondeno FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-new-napoleonico-bondeno
- **sito:** https://albergo-new-napoleonico.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=6076653810797422464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-new-napoleonico-bondeno.it.html

### 26. Borgo dei sensi
- **id:** `75a467cc-1de6-42f7-bde0-1e54dad088ae`
- **source:** onboarding
- **slug:** `borgo-dei-sensi-bondeno`
- **città:** Bondeno
- **indirizzo:** Via Ex Dogana, 131, 44041 Casumaro FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-dei-sensi-bondeno
- **sito:** http://borgodeisensi.it/
- **Google Maps:** https://maps.google.com/?cid=14027601732799806109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-dei-sensi-bondeno.it.html

### 27. Hotel Luna Blu - Hotel 3 Stelle a Cento - frazione Casumaro
- **id:** `ffa95b07-c10e-4e2e-a38a-4905e9c74543`
- **source:** onboarding
- **slug:** `hotel-luna-blu-hotel-3-stelle-a-cento-frazione-c-bondeno`
- **città:** Bondeno
- **indirizzo:** Via del Lavoro, 1b, 44042 Casumaro FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luna-blu-hotel-3-stelle-a-cento-frazione-c-bondeno
- **sito:** http://www.hotellunablu.it/
- **Google Maps:** https://maps.google.com/?cid=6794738210120977387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luna-blu-hotel-3-stelle-a-cento-frazione-c-bondeno.it.html

### 28. Ristorante Hotel La Perla
- **id:** `c73f1243-a6d9-4349-a6c5-2b2e04f0219a`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-perla-bondeno`
- **città:** Bondeno
- **indirizzo:** Via per Zerbinate, 30, 44012 Bondeno FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-perla-bondeno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10818006276016413123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-perla-bondeno.it.html

### 29. Ristorante Hotel Tassi
- **id:** `75fa1a8d-b78e-4507-9278-5bff04e5e458`
- **source:** onboarding
- **slug:** `ristorante-hotel-tassi-bondeno`
- **città:** Bondeno
- **indirizzo:** Viale della Repubblica, 23, 44012 Bondeno FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-tassi-bondeno
- **sito:** http://www.ristorantetassi.it/
- **Google Maps:** https://maps.google.com/?cid=14715785302040741503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-tassi-bondeno.it.html

### 30. Agritur Ai Masi Pisoni Germano
- **id:** `47fda1ee-dd15-4f12-aed3-20e7facdc369`
- **source:** onboarding
- **slug:** `agritur-ai-masi-pisoni-germano-bondone`
- **città:** Bondone
- **indirizzo:** Via Guà, 3/a, 38076 Pergolese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-ai-masi-pisoni-germano-bondone
- **sito:** http://www.aimasi.it/
- **Google Maps:** https://maps.google.com/?cid=3033913719958005780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-ai-masi-pisoni-germano-bondone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
