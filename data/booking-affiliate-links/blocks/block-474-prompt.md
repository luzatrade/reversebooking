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

## Batch 474 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Corte B&B - Montesarchio
- **id:** `e541e9f8-6a4f-46f5-921f-62d085a37839`
- **source:** onboarding
- **slug:** `la-corte-b-b-montesarchio-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Corso Caudino, 71, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-b-b-montesarchio-montesarchio
- **sito:** http://www.lacortemontesarchio.it/
- **Google Maps:** https://maps.google.com/?cid=17235898893726039273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-b-b-montesarchio-montesarchio.it.html

### 2. Villa Montemma
- **id:** `d0374959-824e-40c3-a833-f53a4e9f57e7`
- **source:** onboarding
- **slug:** `villa-montemma-montesarchio`
- **città:** Montesarchio
- **indirizzo:** Via Monaca 3, 82016 Montesarchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-montemma-montesarchio
- **sito:** http://villa-montemma.org.es/
- **Google Maps:** https://maps.google.com/?cid=9542682830250659162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-montemma-montesarchio.it.html

### 3. Agriturismo La Volpe e la Stella
- **id:** `4ff3b62a-c7e8-45dd-97e4-c559c1c934ab`
- **source:** onboarding
- **slug:** `agriturismo-la-volpe-e-la-stella-montescaglioso`
- **città:** Montescaglioso
- **indirizzo:** C.da Sant'Agata, 75024 Montescaglioso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-volpe-e-la-stella-montescaglioso
- **sito:** https://www.poderecarriero.it/
- **Google Maps:** https://maps.google.com/?cid=7497267016014444101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-volpe-e-la-stella-montescaglioso.it.html

### 4. Albergo diffuso Il Borgo Ritrovato
- **id:** `2e60ca0e-dbc1-4718-9e28-d58960cbc359`
- **source:** onboarding
- **slug:** `albergo-diffuso-il-borgo-ritrovato-montescaglioso`
- **città:** Montescaglioso
- **indirizzo:** Via N. Andrisani, 25, 75024 Montescaglioso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-il-borgo-ritrovato-montescaglioso
- **sito:** http://www.ilborgoritrovato.com/
- **Google Maps:** https://maps.google.com/?cid=11247363126741002381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-il-borgo-ritrovato-montescaglioso.it.html

### 5. B&B IL Sogno
- **id:** `82bc812b-26be-4958-8866-b6d5c9044281`
- **source:** onboarding
- **slug:** `b-b-il-sogno-montescaglioso`
- **città:** Montescaglioso
- **indirizzo:** Via Fiume, 37, 75024 Montescaglioso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-montescaglioso
- **sito:** https://securestay.eu/bnb-il-sogno-a-montescaglioso
- **Google Maps:** https://maps.google.com/?cid=14036314490924257743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-montescaglioso.it.html

### 6. Domus Dams B&B
- **id:** `40de9d23-3ee9-4186-af33-265a8627909a`
- **source:** onboarding
- **slug:** `domus-dams-b-b-montescaglioso`
- **città:** Montescaglioso
- **indirizzo:** Via Giambattista Gattini, 1, 75024 Montescaglioso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-dams-b-b-montescaglioso
- **sito:** https://domus-dams-bb.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=12150054296496651135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-dams-b-b-montescaglioso.it.html

### 7. Foresteria dell'Abbazia
- **id:** `7ee7b3b6-8c08-41f9-9232-4fcf58915210`
- **source:** onboarding
- **slug:** `foresteria-dell-abbazia-montescaglioso`
- **città:** Montescaglioso
- **indirizzo:** Piazza Cavalieri di Vittorio Veneto, 75024 Montescaglioso MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-dell-abbazia-montescaglioso
- **sito:** https://www.foresteriabbazia.com/
- **Google Maps:** https://maps.google.com/?cid=8650370349661252740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-dell-abbazia-montescaglioso.it.html

### 8. B&b LA CASA COLONICA
- **id:** `b17087b3-3e89-4b5b-9f70-b965e060969a`
- **source:** onboarding
- **slug:** `b-b-la-casa-colonica-alta-val-tidone`
- **città:** Montescano
- **indirizzo:** Via Piane, 20, 27040 Montescano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-colonica-alta-val-tidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8847593634573236609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-colonica-alta-val-tidone.it.html

### 9. B&B La Macina
- **id:** `01b544cf-bbd5-4e01-9a5f-1b3b9f082238`
- **source:** onboarding
- **slug:** `b-b-la-macina-montescudaio`
- **città:** Montescudaio
- **indirizzo:** S. P. dei tre comuni 62 Loc, Via Vallileggia, 56040 Montescudaio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-macina-montescudaio
- **sito:** https://www.beblamacina.com/
- **Google Maps:** https://maps.google.com/?cid=6252678207845588774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-macina-montescudaio.it.html

### 10. Le Camere del Borgo
- **id:** `43d3db7f-e3f2-4bf6-b1f8-87cf5be0b216`
- **source:** onboarding
- **slug:** `le-camere-del-borgo-montescudaio`
- **città:** Montescudaio
- **indirizzo:** Via della Madonna, 6, 56040 Montescudaio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-del-borgo-montescudaio
- **sito:** https://www.lecameredelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=13964512072060678292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-del-borgo-montescudaio.it.html

### 11. Le Camere di Nonna Mara
- **id:** `352b112d-f227-4237-a081-41db875a62e8`
- **source:** onboarding
- **slug:** `le-camere-di-nonna-mara-montescudaio`
- **città:** Montescudaio
- **indirizzo:** Via, Strada Provinciale dei Tre Comuni, 76, 56040 Montescudaio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-nonna-mara-montescudaio
- **sito:** https://le-camere-di-nonna-mara.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=3804754222464384414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-nonna-mara-montescudaio.it.html

### 12. Residence Le Fontanelle
- **id:** `14f6ae2f-4741-4261-8b7b-7e0299f2a3a2`
- **source:** onboarding
- **slug:** `residence-le-fontanelle-montescudaio`
- **città:** Montescudaio
- **indirizzo:** Via delle Fontanelle, 1, 56040 Montescudaio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-fontanelle-montescudaio
- **sito:** https://www.tuscanyresidence.it/
- **Google Maps:** https://maps.google.com/?cid=16236511948373144353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-fontanelle-montescudaio.it.html

### 13. Ristorante & Agriturismo Podere Santa Rita
- **id:** `a5f9f9cd-9dbe-4abd-a40a-193f5d005a44`
- **source:** onboarding
- **slug:** `ristorante-agriturismo-podere-santa-rita-montescudaio`
- **città:** Montescudaio
- **indirizzo:** Agriturismo Podere Santa Rita - Deluxe Double Room (2 Adults + 1 Child), Strada Provinciale dei Tre Comuni, 95, 56040 Montescudaio PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-agriturismo-podere-santa-rita-montescudaio
- **sito:** https://www.agriturismo.it/it/agriturismi/toscana/pisa/PodereSantaRita-5800918/index.html
- **Google Maps:** https://maps.google.com/?cid=14826991576997869686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-agriturismo-podere-santa-rita-montescudaio.it.html

### 14. B&B Alèsia
- **id:** `68c043f3-9d4c-4a35-859d-f0c7d42c6f07`
- **source:** onboarding
- **slug:** `b-b-alesia-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Piceni, 33, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alesia-montesilvano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17652511668800024034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alesia-montesilvano.it.html

### 15. B&B Aterno
- **id:** `476aee09-a119-44ea-8032-c3596cde492a`
- **source:** onboarding
- **slug:** `b-b-aterno-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Aterno, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aterno-montesilvano
- **sito:** https://www.booking.com/hotel/it/b-amp-b-aterno.it.html
- **Google Maps:** https://maps.google.com/?cid=16332896707284739784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aterno-montesilvano.it.html

### 16. B&B Raffaello a Mare
- **id:** `7bf9d1f6-1274-42f2-a63a-d3f032b62fa2`
- **source:** onboarding
- **slug:** `b-b-raffaello-a-mare-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Raffaello Sanzio, 6, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-raffaello-a-mare-montesilvano
- **sito:** https://www.bebraffaelloamare.it/
- **Google Maps:** https://maps.google.com/?cid=5107344840734750272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-raffaello-a-mare-montesilvano.it.html

### 17. B&B VILLA MARIA
- **id:** `660ebd6a-2f4e-42ba-b270-95efc2bebc28`
- **source:** onboarding
- **slug:** `b-b-villa-maria-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Danubio, 79, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-maria-montesilvano
- **sito:** http://www.bbvillamaria.it/
- **Google Maps:** https://maps.google.com/?cid=3317585094472023017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-maria-montesilvano.it.html

### 18. Brezza Marina
- **id:** `ffb33c11-90e8-464c-9b18-c1bcad80a621`
- **source:** onboarding
- **slug:** `brezza-marina-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Antonio Gramsci, 5, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brezza-marina-montesilvano
- **sito:** http://montesilvano.com.es/
- **Google Maps:** https://maps.google.com/?cid=16078606678680216769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brezza-marina-montesilvano.it.html

### 19. Hotel Excelsior
- **id:** `0d27713e-f332-4f04-accf-fd9db5d7c660`
- **source:** onboarding
- **slug:** `hotel-excelsior-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Bradano, 5, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-montesilvano
- **sito:** https://www.hotelexcelsiorabruzzo.com/
- **Google Maps:** https://maps.google.com/?cid=707871397286574530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-montesilvano.it.html

### 20. Hotel Sole
- **id:** `9e21a9d6-96dc-4255-84fb-6bfe3df6eff2`
- **source:** onboarding
- **slug:** `hotel-sole-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Aldo Moro, 106 G569+M3, Via Trentino, 4, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-montesilvano
- **sito:** http://www.hsole.com/
- **Google Maps:** https://maps.google.com/?cid=8843119457506819795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-montesilvano.it.html

### 21. Le margherite
- **id:** `5b413e57-138a-4dd1-851e-8940bd2b22e5`
- **source:** onboarding
- **slug:** `le-margherite-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Giovanni Boccaccio, 8, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-margherite-montesilvano
- **sito:** https://bb-le-margherite-montesilvano-2.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=3242706629595842254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-margherite-montesilvano.it.html

### 22. Nasz Hotel Just Blue
- **id:** `00788368-3ff5-47e6-a5cb-84d77ce94e6e`
- **source:** onboarding
- **slug:** `nasz-hotel-just-blue-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Moncenisio, 26, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nasz-hotel-just-blue-montesilvano
- **sito:** https://my-stay-experience.eu/just-blue-italy
- **Google Maps:** https://maps.google.com/?cid=365599180510933568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nasz-hotel-just-blue-montesilvano.it.html

### 23. Presentosa
- **id:** `6d788f26-abef-49ca-a6f4-78d9530f5b6e`
- **source:** onboarding
- **slug:** `presentosa-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Giacomo Medici, 3, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/presentosa-montesilvano
- **sito:** https://www.presentosabb.com/
- **Google Maps:** https://maps.google.com/?cid=649132881394188547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/presentosa-montesilvano.it.html

### 24. Residence Marco Polo
- **id:** `f255d251-9474-4664-a66b-a6f407af95f0`
- **source:** onboarding
- **slug:** `residence-marco-polo-montesilvano`
- **città:** Montesilvano
- **indirizzo:** Via Marco Polo, 1, 65015 Montesilvano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-marco-polo-montesilvano
- **sito:** http://www.residencemarcopolo.it/
- **Google Maps:** https://maps.google.com/?cid=18209999535683901594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-marco-polo-montesilvano.it.html

### 25. Agriturismo Podere Dell'Anselmo
- **id:** `a942c74c-1579-40bc-8756-98e284f540f3`
- **source:** onboarding
- **slug:** `agriturismo-podere-dell-anselmo-montespertoli`
- **città:** Montespertoli
- **indirizzo:** Via Panfi Anselmo, 12, 50025 Montespertoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-dell-anselmo-montespertoli
- **sito:** http://www.poderedellanselmo.it/
- **Google Maps:** https://maps.google.com/?cid=8808403494843800002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-dell-anselmo-montespertoli.it.html

### 26. Casa Clara
- **id:** `a2adf666-3d78-4c63-b346-38acd35d5ce5`
- **source:** onboarding
- **slug:** `casa-clara-monteu-roero`
- **città:** Monteu Roero
- **indirizzo:** Località Roreto, 7, 12040 Monteu Roero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-clara-monteu-roero
- **sito:** https://www.relaiscasaclara.com/
- **Google Maps:** https://maps.google.com/?cid=16550954631451190267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-clara-monteu-roero.it.html

### 27. L'Ottavo Sapore - Ospitalità Rurale
- **id:** `3ce59bef-625a-438e-8251-6d8d33838422`
- **source:** onboarding
- **slug:** `l-ottavo-sapore-ospitalita-rurale-monteu-roero`
- **città:** Monteu Roero
- **indirizzo:** Località Avai, 44.789436009446526, 7.916596136795743, 12040 Monteu Roero CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ottavo-sapore-ospitalita-rurale-monteu-roero
- **sito:** https://www.lottavosaporeospitalita.com/
- **Google Maps:** https://maps.google.com/?cid=11982930619107419011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ottavo-sapore-ospitalita-rurale-monteu-roero.it.html

### 28. Agriturismo Podere Luisa
- **id:** `46895282-a272-4180-83b7-9d0200df7948`
- **source:** onboarding
- **slug:** `agriturismo-podere-luisa-montevarchi`
- **città:** Montevarchi
- **indirizzo:** Via Di Rendola, 152, 52025 Montevarchi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-luisa-montevarchi
- **sito:** http://www.podereluisa.it/
- **Google Maps:** https://maps.google.com/?cid=886082288546340131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-luisa-montevarchi.it.html

### 29. Agriturismo Relais Campiglioni
- **id:** `f8646e67-ac10-42a0-8daa-cf3429685234`
- **source:** onboarding
- **slug:** `agriturismo-relais-campiglioni-montevarchi`
- **città:** Montevarchi
- **indirizzo:** Via Campiglioni Le Selici, 31, 52025 Montevarchi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-relais-campiglioni-montevarchi
- **sito:** http://www.campiglioni.it/
- **Google Maps:** https://maps.google.com/?cid=6745059268404065434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-relais-campiglioni-montevarchi.it.html

### 30. Agriturismo Villa Le Vigne
- **id:** `71989f0c-28fa-456f-b07c-aa876cd00afe`
- **source:** onboarding
- **slug:** `agriturismo-villa-le-vigne-montevarchi`
- **città:** Montevarchi
- **indirizzo:** Via di Caposelvi, 178, 52025 Montevarchi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-le-vigne-montevarchi
- **sito:** http://www.villalevigne.it/
- **Google Maps:** https://maps.google.com/?cid=9613206082399374535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-le-vigne-montevarchi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
