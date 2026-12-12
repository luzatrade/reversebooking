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

## Batch 198 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Corte LOIOL
- **id:** `7f9ef463-95ad-4c6f-a0a4-d086431dda19`
- **source:** onboarding
- **slug:** `corte-loiol-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via Tre Teste, 1, 46034 Borgo Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-loiol-borgo-virgilio
- **sito:** https://www.corteloiol.com/
- **Google Maps:** https://maps.google.com/?cid=5602498984394406523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-loiol-borgo-virgilio.it.html

### 2. Virgilio Residence
- **id:** `38e87646-cd5d-4f69-8f1d-10742e8ff671`
- **source:** onboarding
- **slug:** `virgilio-residence-borgo-virgilio`
- **città:** Borgo Virgilio
- **indirizzo:** Via Parenza Bassa, 7, 46034 Virgilio MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/virgilio-residence-borgo-virgilio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9968749280672476022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/virgilio-residence-borgo-virgilio.it.html

### 3. Hotel Eolo
- **id:** `7071ea70-2442-4cd7-b276-43400a2f4bb7`
- **source:** onboarding
- **slug:** `hotel-eolo-borgocarbonara`
- **città:** Borgocarbonara
- **indirizzo:** Viale Rinascita, 46, 46028 Sermide MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eolo-borgocarbonara
- **sito:** http://www.hotel-eolo.it/
- **Google Maps:** https://maps.google.com/?cid=11827046103000185178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eolo-borgocarbonara.it.html

### 4. La Locanda nel Frutteto Room & Breakfast - Eventi
- **id:** `e190a526-db51-4a4c-b6e1-689120f8d9db`
- **source:** onboarding
- **slug:** `la-locanda-nel-frutteto-room-breakfast-eventi-borgocarbonara`
- **città:** Borgocarbonara
- **indirizzo:** Via Mazzarana, 87, 41016 Novi di Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-nel-frutteto-room-breakfast-eventi-borgocarbonara
- **sito:** http://www.lalocandanelfrutteto.it/
- **Google Maps:** https://maps.google.com/?cid=7591486103971325201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-nel-frutteto-room-breakfast-eventi-borgocarbonara.it.html

### 5. B&B I Tre Ciliegi
- **id:** `5c17c149-6d70-4516-9e89-47f0ffa8f08d`
- **source:** onboarding
- **slug:** `b-b-i-tre-ciliegi-borgofranco-d-ivrea`
- **città:** Borgofranco d'Ivrea
- **indirizzo:** Via Mulini, 24, 10013 Borgofranco d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-tre-ciliegi-borgofranco-d-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7656815998525017338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-tre-ciliegi-borgofranco-d-ivrea.it.html

### 6. B&B L'Albero Maestro
- **id:** `b8865b11-1c80-4c15-8673-ea219976cb96`
- **source:** onboarding
- **slug:** `b-b-l-albero-maestro-borgofranco-d-ivrea`
- **città:** Borgofranco d'Ivrea
- **indirizzo:** Via Torrazza, 18, 10013 Borgofranco d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albero-maestro-borgofranco-d-ivrea
- **sito:** http://www.alberomaestro.it/
- **Google Maps:** https://maps.google.com/?cid=4883302808947057865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albero-maestro-borgofranco-d-ivrea.it.html

### 7. Ostello di San Germano di Ferrando Patrizia
- **id:** `c930567d-7afc-4d45-b3d1-900f5c0318c1`
- **source:** onboarding
- **slug:** `ostello-di-san-germano-di-ferrando-patrizia-borgofranco-d-ivrea`
- **città:** Borgofranco d'Ivrea
- **indirizzo:** Via Sandro Pertini, 3, 10013 Borgofranco d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-di-san-germano-di-ferrando-patrizia-borgofranco-d-ivrea
- **sito:** https://www.ostellosangermano.it/
- **Google Maps:** https://maps.google.com/?cid=17881315638103808903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-di-san-germano-di-ferrando-patrizia-borgofranco-d-ivrea.it.html

### 8. Albergo Hotel Milano Di Lugani Giovanna & C. Snc
- **id:** `7c6795c9-640c-4bfc-8206-c3e8dbd4714e`
- **source:** onboarding
- **slug:** `albergo-hotel-milano-di-lugani-giovanna-c-snc-borgolavezzaro`
- **città:** Borgolavezzaro
- **indirizzo:** Via Roma, 18, 27025 Gambolo' PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-milano-di-lugani-giovanna-c-snc-borgolavezzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5352280469287643288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-milano-di-lugani-giovanna-c-snc-borgolavezzaro.it.html

### 9. B&B La Castellana
- **id:** `e3d00a4c-a3f6-4cd4-ae4e-243b8e17a685`
- **source:** onboarding
- **slug:** `b-b-la-castellana-albonese`
- **città:** Borgolavezzaro
- **indirizzo:** Via Castellana, 4, 28071 Borgolavezzaro NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-castellana-albonese
- **sito:** http://bblacastellananovara.com/
- **Google Maps:** https://maps.google.com/?cid=12287051271027762875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-castellana-albonese.it.html

### 10. Agriturismo Cascina Pajanòt
- **id:** `8ee212b6-ff67-47af-8171-106159ba4762`
- **source:** onboarding
- **slug:** `agriturismo-cascina-pajanot-borgomale`
- **città:** Borgomale
- **indirizzo:** via Alba, 12050 Borgomale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-pajanot-borgomale
- **sito:** https://cascinapajanot.com/
- **Google Maps:** https://maps.google.com/?cid=14557179491635326720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-pajanot-borgomale.it.html

### 11. B&B Le Stanze della Musica
- **id:** `6f22991f-87fb-4e48-afbd-44c442e581bf`
- **source:** onboarding
- **slug:** `b-b-le-stanze-della-musica-borgomale`
- **città:** Borgomale
- **indirizzo:** Via Berria, 14, 12050 Borgomale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-della-musica-borgomale
- **sito:** http://www.lestanzedellamusica.com/
- **Google Maps:** https://maps.google.com/?cid=2905301783877204117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-della-musica-borgomale.it.html

### 12. Hotel Relais Montemarino
- **id:** `6bd38627-2536-4f22-a129-c276af9a7eee`
- **source:** onboarding
- **slug:** `hotel-relais-montemarino-borgomale`
- **città:** Borgomale
- **indirizzo:** Via Alba, 66, 12050 Borgomale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-montemarino-borgomale
- **sito:** http://www.relaismontemarino.it/
- **Google Maps:** https://maps.google.com/?cid=17676963904375929565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-montemarino-borgomale.it.html

### 13. 'L SASS
- **id:** `f4371128-4442-4aa1-b8f1-4ab79f929716`
- **source:** onboarding
- **slug:** `l-sass-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Barcellini, 14A, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-sass-borgomanero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9946319306591209496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-sass-borgomanero.it.html

### 14. B&B Benvenuti Al Nord
- **id:** `704ab15b-9304-4377-98b1-c77fdcd48b80`
- **source:** onboarding
- **slug:** `b-b-benvenuti-al-nord-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Piovale, 4, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benvenuti-al-nord-borgomanero
- **sito:** http://benvenutialnord.com/
- **Google Maps:** https://maps.google.com/?cid=11961128917667929955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benvenuti-al-nord-borgomanero.it.html

### 15. Corte 22 Bed and Breakfast e Appartamento
- **id:** `0b68fdb3-2079-4eff-94da-e06ac37d9def`
- **source:** onboarding
- **slug:** `corte-22-bed-and-breakfast-e-appartamento-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Don Giovanni Bosco, 22, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-22-bed-and-breakfast-e-appartamento-borgomanero
- **sito:** https://timrecommends.eu/corte-22-italy
- **Google Maps:** https://maps.google.com/?cid=9065722390515582882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-22-bed-and-breakfast-e-appartamento-borgomanero.it.html

### 16. Hotel del Corso
- **id:** `373ff503-911c-4fe8-a347-709344248045`
- **source:** onboarding
- **slug:** `hotel-del-corso-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Corso Sempione, 110, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-corso-borgomanero
- **sito:** http://www.hoteldelcorsoborgomanero.it/
- **Google Maps:** https://maps.google.com/?cid=14083685560310955511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-corso-borgomanero.it.html

### 17. Hotel Ramoverde
- **id:** `d1a728e3-f66d-43e0-92b1-27d911c01212`
- **source:** onboarding
- **slug:** `hotel-ramoverde-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via G. Matteotti, 1, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ramoverde-borgomanero
- **sito:** https://www.hotelramoverde.it/
- **Google Maps:** https://maps.google.com/?cid=3460548712335377192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ramoverde-borgomanero.it.html

### 18. Hotel Rinaldo Apartments
- **id:** `9641225a-bf82-48ee-ba66-ff9e5e382013`
- **source:** onboarding
- **slug:** `hotel-rinaldo-apartments-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via U. Foscolo, 31, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rinaldo-apartments-borgomanero
- **sito:** https://hotelrinaldo.it/
- **Google Maps:** https://maps.google.com/?cid=10601400115142151202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rinaldo-apartments-borgomanero.it.html

### 19. Hotel San Francesco
- **id:** `f319e31a-63b0-4003-90f3-4287243051fa`
- **source:** onboarding
- **slug:** `hotel-san-francesco-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Maggiate, 107, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-francesco-borgomanero
- **sito:** http://www.hotelsfrancesco.com/
- **Google Maps:** https://maps.google.com/?cid=13987764328519446538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-francesco-borgomanero.it.html

### 20. Il Nido del Pettirosso
- **id:** `e26c4a7c-1562-4685-a069-dd547a0f6f97`
- **source:** onboarding
- **slug:** `il-nido-del-pettirosso-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Piovale, 14, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-del-pettirosso-borgomanero
- **sito:** http://www.ilnidodelpettirosso.com/
- **Google Maps:** https://maps.google.com/?cid=5662402271409841739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-del-pettirosso-borgomanero.it.html

### 21. La Siesta Borgomanero
- **id:** `82536983-f024-40dd-b9e9-b5f00bb36cd6`
- **source:** onboarding
- **slug:** `la-siesta-borgomanero-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Piovale, 2, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-siesta-borgomanero-borgomanero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12029590693820330200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-siesta-borgomanero-borgomanero.it.html

### 22. LE3STANZE di Loredana
- **id:** `afd27a3b-6fde-40a4-b529-0188cf27b310`
- **source:** onboarding
- **slug:** `le3stanze-di-loredana-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Kennedy, 5/G, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le3stanze-di-loredana-borgomanero
- **sito:** http://www.le3stanze.it/
- **Google Maps:** https://maps.google.com/?cid=7372267411458946288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le3stanze-di-loredana-borgomanero.it.html

### 23. Maison 1706
- **id:** `13bfa7bc-d374-4835-bbe1-103086e47a04`
- **source:** onboarding
- **slug:** `maison-1706-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Via Brunelli Maioni, 17, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-1706-borgomanero
- **sito:** http://www.maison1706.com/
- **Google Maps:** https://maps.google.com/?cid=16899851412230004517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-1706-borgomanero.it.html

### 24. Momi
- **id:** `e94160fd-f326-46f1-ac22-3c52b7ff7777`
- **source:** onboarding
- **slug:** `momi-borgomanero`
- **città:** Borgomanero
- **indirizzo:** Corso Garibaldi, 48, 28021 Borgomanero NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/momi-borgomanero
- **sito:** https://www.momiborgomanero.com/
- **Google Maps:** https://maps.google.com/?cid=3794062896380196636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/momi-borgomanero.it.html

### 25. Agriturismo le meridiane
- **id:** `384006fb-e3a4-49d5-afaf-23eb0a2ae276`
- **source:** onboarding
- **slug:** `agriturismo-le-meridiane-borgomaro`
- **città:** Borgomaro
- **indirizzo:** Via Candeasco, 1, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-meridiane-borgomaro
- **sito:** http://www.agriligurialemeridiane.it/
- **Google Maps:** https://maps.google.com/?cid=3622070674518512152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-meridiane-borgomaro.it.html

### 26. Albergo Diffuso Relais del Maro
- **id:** `b0bfae79-8f99-4af3-9b06-752e272d2d47`
- **source:** onboarding
- **slug:** `albergo-diffuso-relais-del-maro-borgomaro`
- **città:** Borgomaro
- **indirizzo:** Via Guglieri Ambrogio, 1, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-relais-del-maro-borgomaro
- **sito:** http://www.relaisdelmaro.it/
- **Google Maps:** https://maps.google.com/?cid=863318126789075804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-relais-del-maro-borgomaro.it.html

### 27. Casa Torretta
- **id:** `69ebe282-016c-41fe-87cb-a29b6873e291`
- **source:** onboarding
- **slug:** `casa-torretta-borgomaro`
- **città:** Borgomaro
- **indirizzo:** Via Lazzaro, 1, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-torretta-borgomaro
- **sito:** http://www.bellvedere.de/
- **Google Maps:** https://maps.google.com/?cid=13095417835159425128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-torretta-borgomaro.it.html

### 28. Case Vacanze Gli Ulivi
- **id:** `b1c22f2f-49ef-4241-9e32-7caddd0a3336`
- **source:** onboarding
- **slug:** `case-vacanze-gli-ulivi-borgomaro`
- **città:** Borgomaro
- **indirizzo:** SP24, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-vacanze-gli-ulivi-borgomaro
- **sito:** http://www.casevacanzegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=13606306303332239658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-vacanze-gli-ulivi-borgomaro.it.html

### 29. La Casa del Cavaliere
- **id:** `f8dfa41e-7521-4a01-bb94-be70628e8027`
- **source:** onboarding
- **slug:** `la-casa-del-cavaliere-borgomaro`
- **città:** Borgomaro
- **indirizzo:** Via P. Merano, 22, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-cavaliere-borgomaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16535974158542633122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-cavaliere-borgomaro.it.html

### 30. La sosta del Viandante
- **id:** `ff16190b-8b9d-4819-8e2e-4ca1e06d04a7`
- **source:** onboarding
- **slug:** `la-sosta-del-viandante-borgomaro`
- **città:** Borgomaro
- **indirizzo:** Via Vincenzo Ferrari, 8, 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sosta-del-viandante-borgomaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6509244157716482147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sosta-del-viandante-borgomaro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
