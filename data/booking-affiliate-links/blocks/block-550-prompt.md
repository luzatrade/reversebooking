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

## Batch 550 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and breakfast-Borgo dei Duchi
- **id:** `0bddad02-cf7c-40bc-8a2f-fc88798f0b79`
- **source:** onboarding
- **slug:** `bed-and-breakfast-borgo-dei-duchi-rivarolo-mantovano`
- **città:** Rivarolo Mantovano
- **indirizzo:** Via Guglielmo Marconi, 88, 46017 Rivarolo Mantovano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-borgo-dei-duchi-rivarolo-mantovano
- **sito:** https://beb.it/borgodeiduchi/it/
- **Google Maps:** https://maps.google.com/?cid=2536053643164301439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-borgo-dei-duchi-rivarolo-mantovano.it.html

### 2. Monferrato Inn
- **id:** `a893848c-090a-4985-bfd6-b859bb4261b8`
- **source:** onboarding
- **slug:** `monferrato-inn-rivarone`
- **città:** Rivarone
- **indirizzo:** Via degli Orti, 9, 15040 Rivarone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monferrato-inn-rivarone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9883929286130042821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monferrato-inn-rivarone.it.html

### 3. Il Portichetto Rivergaro
- **id:** `dafed683-13ae-4d25-aaae-8b0100243caf`
- **source:** onboarding
- **slug:** `il-portichetto-rivergaro-rivergaro`
- **città:** Rivergaro
- **indirizzo:** Via dei Borzoli, 6, 29029 Rivergaro PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portichetto-rivergaro-rivergaro
- **sito:** http://il-portichetto-rivergaro.com.es/
- **Google Maps:** https://maps.google.com/?cid=2269491817774703963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portichetto-rivergaro-rivergaro.it.html

### 4. Aqua Montis Resort & Spa
- **id:** `9a179575-63ac-447a-b4c5-f048d7087202`
- **source:** onboarding
- **slug:** `aqua-montis-resort-spa-rivisondoli`
- **città:** Rivisondoli
- **indirizzo:** Località, Via Difesa, snc, 67036 Rivisondoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqua-montis-resort-spa-rivisondoli
- **sito:** https://www.aquamontisresort.com/
- **Google Maps:** https://maps.google.com/?cid=16600425185153542105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqua-montis-resort-spa-rivisondoli.it.html

### 5. B&B La Magnolia
- **id:** `d5fa1234-7c6a-47e1-8313-54c506f0bb43`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-rivoli`
- **città:** Rivoli
- **indirizzo:** Via Bruere, 24, 10098 Rivoli TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-rivoli
- **sito:** http://www.bedandbreakfastrivoli.com/
- **Google Maps:** https://maps.google.com/?cid=1656121773731077967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-rivoli.it.html

### 6. Hotel Davide
- **id:** `21e1b84a-c3d4-40b2-874c-a464f16faa67`
- **source:** onboarding
- **slug:** `hotel-davide-rivoli`
- **città:** Rivoli
- **indirizzo:** Via Legnano, 21, 10098 Rivoli TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-davide-rivoli
- **sito:** https://www.hoteldaviderivoli.com/it/
- **Google Maps:** https://maps.google.com/?cid=9225749312015649461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-davide-rivoli.it.html

### 7. Hotel Garden Rivoli
- **id:** `e6f9364d-de03-4ffe-aa5e-0eb1f8712290`
- **source:** onboarding
- **slug:** `hotel-garden-rivoli-rivoli`
- **città:** Rivoli
- **indirizzo:** Corso Susa, 381, 10098 Rivoli TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-rivoli-rivoli
- **sito:** http://www.gardenrivoli.it/
- **Google Maps:** https://maps.google.com/?cid=12295306396656736114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-rivoli-rivoli.it.html

### 8. Rivoli Hotel
- **id:** `47acd687-5e95-4452-9085-e6f4533de396`
- **source:** onboarding
- **slug:** `rivoli-hotel-rivoli`
- **città:** Rivoli
- **indirizzo:** C.so Primo Levi, 150, 10098 Rivoli TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rivoli-hotel-rivoli
- **sito:** https://www.rivolihotel.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14878405351617024979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rivoli-hotel-rivoli.it.html

### 9. Tulip Inn Turin West Hotel
- **id:** `958dfe43-c3b7-4313-8286-60cccdc946c7`
- **source:** onboarding
- **slug:** `tulip-inn-turin-west-hotel-rivoli`
- **città:** Rivoli
- **indirizzo:** Corso C. G. Allamano, 153, 10098 Rivoli TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tulip-inn-turin-west-hotel-rivoli
- **sito:** https://tulip-inn-turin-west.goldentulip.com/?utm_source=google&utm_medium=maps&utm_content=ITA15115&utm_campaign=GoldenTulip
- **Google Maps:** https://maps.google.com/?cid=17772860359834188784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tulip-inn-turin-west-hotel-rivoli.it.html

### 10. Agriturismo Tre Forti
- **id:** `e3b28380-08c7-4bd6-b0bd-f7036ae983ad`
- **source:** onboarding
- **slug:** `agriturismo-tre-forti-rivoli-veronese`
- **città:** Rivoli Veronese
- **indirizzo:** Località Canova Tessari, 37010 Rivoli Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tre-forti-rivoli-veronese
- **sito:** http://www.agriturismotreforti.com/
- **Google Maps:** https://maps.google.com/?cid=8068317675344916189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tre-forti-rivoli-veronese.it.html

### 11. Relais San Michele
- **id:** `3a4e32ce-d18d-46f6-b09d-55c9fbfbf8f3`
- **source:** onboarding
- **slug:** `relais-san-michele-rivoli-veronese`
- **città:** Rivoli Veronese
- **indirizzo:** Via Barbuzzola, 6, 37010 Rivoli Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-michele-rivoli-veronese
- **sito:** https://www.relaissanmichele.it/
- **Google Maps:** https://maps.google.com/?cid=15594703152632603352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-michele-rivoli-veronese.it.html

### 12. Albergo Hotel Ristorante Miravalle
- **id:** `ff783338-22e3-4d69-b809-cb755518a99c`
- **source:** onboarding
- **slug:** `albergo-hotel-ristorante-miravalle-roana`
- **città:** Roana
- **indirizzo:** Via Campiello, 94, 36010 Roana VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-ristorante-miravalle-roana
- **sito:** https://www.albergoristorantemiravalle.com/
- **Google Maps:** https://maps.google.com/?cid=4550776624390155287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-ristorante-miravalle-roana.it.html

### 13. Hotel Belmonte
- **id:** `8b3d20be-72b3-4ffa-8918-fa39e1df4d48`
- **source:** onboarding
- **slug:** `hotel-belmonte-roana`
- **città:** Roana
- **indirizzo:** Via Fondi, 15, 36010 Roana VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belmonte-roana
- **sito:** https://www.hotelbelmonte.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=17260129409617060973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belmonte-roana.it.html

### 14. Residence Hotel Cimbro
- **id:** `2a642aee-a526-4133-b3ff-84b2dff56a90`
- **source:** onboarding
- **slug:** `residence-hotel-cimbro-roana`
- **città:** Roana
- **indirizzo:** Piazza Cimbri, 4, 36010 Roana VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-cimbro-roana
- **sito:** http://residence-hotel-cimbro.com.es/
- **Google Maps:** https://maps.google.com/?cid=11338344925338877397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-cimbro-roana.it.html

### 15. 'L Calié
- **id:** `6396c92d-092e-4426-b3b6-057d36973bd3`
- **source:** onboarding
- **slug:** `l-calie-roaschia`
- **città:** Roaschia
- **indirizzo:** V. Massimo Barale, 27, 12010 Roaschia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-calie-roaschia
- **sito:** http://www.calie.it/
- **Google Maps:** https://maps.google.com/?cid=7403094948317776958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-calie-roaschia.it.html

### 16. B&B Spada Reale
- **id:** `bccbde33-2b34-4162-8ed9-0cba93cf2bb4`
- **source:** onboarding
- **slug:** `b-b-spada-reale-roaschia`
- **città:** Roaschia
- **indirizzo:** V. Massimo Barale, 11, 12010 Roaschia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spada-reale-roaschia
- **sito:** http://www.spadareale.com/
- **Google Maps:** https://maps.google.com/?cid=1500012883458431644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spada-reale-roaschia.it.html

### 17. Il Principe Rosso
- **id:** `06f75150-a70e-49d5-9520-0b59496b5644`
- **source:** onboarding
- **slug:** `il-principe-rosso-roatto`
- **città:** Roatto
- **indirizzo:** Frazione Gobbi, 8, 14018 Roatto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-principe-rosso-roatto
- **sito:** http://www.principerossoasti.it/
- **Google Maps:** https://maps.google.com/?cid=4422551836197597733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-principe-rosso-roatto.it.html

### 18. Agriturismo La Durinera
- **id:** `e8f116b5-eb11-4744-bcf4-cf31b4006b8f`
- **source:** onboarding
- **slug:** `agriturismo-la-durinera-robassomero`
- **città:** Robassomero
- **indirizzo:** Via Torino, 138, 10070 Robassomero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-durinera-robassomero
- **sito:** https://farmhouse-la-durinera.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=16488674237281892997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-durinera-robassomero.it.html

### 19. Da Mariuccia
- **id:** `754bb70e-d008-4ae8-a2be-91ced6e73780`
- **source:** onboarding
- **slug:** `da-mariuccia-robecchetto-con-induno`
- **città:** Robecchetto con Induno
- **indirizzo:** Via Don Luigi Pozzi, 43, 20020 Robecchetto con Induno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-mariuccia-robecchetto-con-induno
- **sito:** https://damariuccia.com/
- **Google Maps:** https://maps.google.com/?cid=9930916216930140990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-mariuccia-robecchetto-con-induno.it.html

### 20. Villa Bottini - La Limonaia
- **id:** `3af0a2fa-5561-451f-b869-df1c6269f56a`
- **source:** onboarding
- **slug:** `villa-bottini-la-limonaia-robecco-d-oglio`
- **città:** Robecco d'Oglio
- **indirizzo:** Via Cairoli 23 Monasterolo di, 26010 Robecco d'Oglio CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bottini-la-limonaia-robecco-d-oglio
- **sito:** http://www.villabottini.it/
- **Google Maps:** https://maps.google.com/?cid=1692997569993917266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bottini-la-limonaia-robecco-d-oglio.it.html

### 21. La Barcella
- **id:** `dee501e2-7472-489a-93e1-6cc89f2c38e3`
- **source:** onboarding
- **slug:** `la-barcella-robecco-sul-naviglio`
- **città:** Robecco Sul Naviglio
- **indirizzo:** Cascina Barcella, 20087 Robecco Sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-barcella-robecco-sul-naviglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10107063329400051707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-barcella-robecco-sul-naviglio.it.html

### 22. LOCANDA CAVALLO BIANCO
- **id:** `20763ef3-8ca8-43db-bbbc-229ac05e7dbe`
- **source:** onboarding
- **slug:** `locanda-cavallo-bianco-robella`
- **città:** Robella
- **indirizzo:** Via Torino, 94, 14020 Robella AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-cavallo-bianco-robella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15631982861267721168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-cavallo-bianco-robella.it.html

### 23. Nutrilamente
- **id:** `b0851f18-3a55-4355-8f61-d28be70188f2`
- **source:** onboarding
- **slug:** `nutrilamente-brozolo`
- **città:** Robella
- **indirizzo:** Via Montenero, 14, 14020 Robella AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nutrilamente-brozolo
- **sito:** http://www.nutrilamente.com/
- **Google Maps:** https://maps.google.com/?cid=2221656539185686112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nutrilamente-brozolo.it.html

### 24. La Cà ët Mec C.I.N. IT004185C17YCH
- **id:** `85945b2d-e3d0-462c-80b9-67a3826ca662`
- **source:** onboarding
- **slug:** `la-ca-et-mec-c-i-n-it004185c17ych-robilante`
- **città:** Robilante
- **indirizzo:** Str. Santa Margherita, 14, 12017 Robilante CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-et-mec-c-i-n-it004185c17ych-robilante
- **sito:** http://la-ca-et-mec.com.es//
- **Google Maps:** https://maps.google.com/?cid=14664647397857226150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-et-mec-c-i-n-it004185c17ych-robilante.it.html

### 25. Albergo Alpino Cardini
- **id:** `753b33b4-5ed1-42cb-984c-68b1ed7b94f2`
- **source:** onboarding
- **slug:** `albergo-alpino-cardini-roburent`
- **città:** Roburent
- **indirizzo:** Frazione Cardini 33, 12080 Roburent CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alpino-cardini-roburent
- **sito:** http://www.albergoalpinocardini.it/
- **Google Maps:** https://maps.google.com/?cid=16082400165290547361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alpino-cardini-roburent.it.html

### 26. Camping Yoghi e Bubu
- **id:** `6dced02c-ab97-4761-a14a-cefbaf0e8348`
- **source:** onboarding
- **slug:** `camping-yoghi-e-bubu-roburent`
- **città:** Roburent
- **indirizzo:** Strada Provinciale 183, 12080 Roburent CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-yoghi-e-bubu-roburent
- **sito:** http://www.campingyoghiebubu.it/
- **Google Maps:** https://maps.google.com/?cid=2860342942201492341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-yoghi-e-bubu-roburent.it.html

### 27. Ostello Il Girasole
- **id:** `8cdbd96a-c934-4818-9e01-1da72966e23b`
- **source:** onboarding
- **slug:** `ostello-il-girasole-rocca-canterano`
- **città:** Rocca Canterano
- **indirizzo:** Via del Municipio, 5, 00020 Rocca Canterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-il-girasole-rocca-canterano
- **sito:** https://m.facebook.com/pages/category/Hotel/Ostello-Il-Girasole-1284736331644708/?locale2=it_IT&
- **Google Maps:** https://maps.google.com/?cid=5000650139789476563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-il-girasole-rocca-canterano.it.html

### 28. Albergo Villa Conte Riccardi
- **id:** `1fa17e56-9dad-48ec-a718-b64d657fdfa5`
- **source:** onboarding
- **slug:** `albergo-villa-conte-riccardi-rocca-d-arazzo`
- **città:** Rocca D'arazzo
- **indirizzo:** Via al Monte, 9, 14030 Rocca D'arazzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-conte-riccardi-rocca-d-arazzo
- **sito:** http://www.hotelvillacontericcardi.it/
- **Google Maps:** https://maps.google.com/?cid=16351569980130576373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-conte-riccardi-rocca-d-arazzo.it.html

### 29. Agriturismo Tenuta Montebello, azienda vinicola monferrato
- **id:** `c0ffb1ba-dbc9-4c43-912d-d8f6bb0cc801`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-montebello-azienda-vinicola-m-rocca-grimalda`
- **città:** Rocca Grimalda
- **indirizzo:** Loc. Montebello, 249, 15078 Rocca Grimalda AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-montebello-azienda-vinicola-m-rocca-grimalda
- **sito:** http://www.tenutamontebello.com/
- **Google Maps:** https://maps.google.com/?cid=2062746734670716937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-montebello-azienda-vinicola-m-rocca-grimalda.it.html

### 30. B&B Pervinca
- **id:** `74debd8f-286c-4ebc-893c-2aecde83e1a7`
- **source:** onboarding
- **slug:** `b-b-pervinca-rocca-grimalda`
- **città:** Rocca Grimalda
- **indirizzo:** Località Schierano, 182, 15078 Rocca Grimalda AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pervinca-rocca-grimalda
- **sito:** https://www.pervinca-bb.it/
- **Google Maps:** https://maps.google.com/?cid=1937667366618971313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pervinca-rocca-grimalda.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
