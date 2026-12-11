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

## Batch 282 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agri b&b Lou Col, Canosio (CN)
- **id:** `d160fd62-6e30-467c-85c9-20348cd2a00d`
- **source:** onboarding
- **slug:** `agri-b-b-lou-col-canosio-cn-canosio`
- **città:** Canosio
- **indirizzo:** Via, 12020 Colle San Giovanni CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agri-b-b-lou-col-canosio-cn-canosio
- **sito:** https://agri-bb-lou-col-canosio-cn.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=16283274679102941835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agri-b-b-lou-col-canosio-cn-canosio.it.html

### 2. RIFUGIO LOU LINDAL
- **id:** `91797c20-68e2-4a53-8630-ea84664c4c9b`
- **source:** onboarding
- **slug:** `rifugio-lou-lindal-canosio`
- **città:** Canosio
- **indirizzo:** Borgata Preit, 1, 12020 Canosio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-lou-lindal-canosio
- **sito:** http://www.rifugioloulindal.com/
- **Google Maps:** https://maps.google.com/?cid=10391687894091180402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-lou-lindal-canosio.it.html

### 3. B&B Canossalpaca
- **id:** `b3e23cde-0812-43b4-b49f-30bf3c5ed738`
- **source:** onboarding
- **slug:** `b-b-canossalpaca-canossa`
- **città:** Canossa
- **indirizzo:** Via Ceredolo dei coppi 149, 42026 Canossa RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-canossalpaca-canossa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9114883659684778284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-canossalpaca-canossa.it.html

### 4. B&B da Max e Lory
- **id:** `e3df5763-ffd9-481c-a8f6-728713b40091`
- **source:** onboarding
- **slug:** `b-b-da-max-e-lory-canossa`
- **città:** Canossa
- **indirizzo:** Località Le Rette, 43024 La Villa PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-max-e-lory-canossa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3512314452103753726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-max-e-lory-canossa.it.html

### 5. B&B Il Tempo Ritrovato
- **id:** `beae1c3d-e97b-40f4-814e-50e095b9dc37`
- **source:** onboarding
- **slug:** `b-b-il-tempo-ritrovato-canossa`
- **città:** Canossa
- **indirizzo:** Località Rossena, 85, 42026 Rossena RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tempo-ritrovato-canossa
- **sito:** http://www.iltempo-ritrovato.it/
- **Google Maps:** https://maps.google.com/?cid=17598058247042021424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tempo-ritrovato-canossa.it.html

### 6. Bar - Hotel Vignale
- **id:** `b46ba5de-c2df-4c9e-b084-230522df6fcb`
- **source:** onboarding
- **slug:** `bar-hotel-vignale-canossa`
- **città:** Canossa
- **indirizzo:** Strada Pedemontana, 73, 43029 Vignale PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-hotel-vignale-canossa
- **sito:** https://hotelvignale.it/
- **Google Maps:** https://maps.google.com/?cid=10281735772950675745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-hotel-vignale-canossa.it.html

### 7. Dimidium B&B in Emilia
- **id:** `c331c752-322d-43f7-a8c6-60850dbe65d5`
- **source:** onboarding
- **slug:** `dimidium-b-b-in-emilia-canossa`
- **città:** Canossa
- **indirizzo:** Via Selvapiana, 99, 42026 Canossa RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimidium-b-b-in-emilia-canossa
- **sito:** https://www.dimidiumbnb.it/
- **Google Maps:** https://maps.google.com/?cid=14298079026493029629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimidium-b-b-in-emilia-canossa.it.html

### 8. Fattoria Branciana
- **id:** `40d2ca30-4036-4b40-9e43-b63ac15b4739`
- **source:** onboarding
- **slug:** `fattoria-branciana-canossa`
- **città:** Canossa
- **indirizzo:** Via Rossena, 93, 42026 Canossa RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-branciana-canossa
- **sito:** http://fattoriabranciana.github.io/
- **Google Maps:** https://maps.google.com/?cid=6290968502355832913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-branciana-canossa.it.html

### 9. Villa Marconi B&B
- **id:** `6944a744-b285-473a-bb7e-3ab85d02bdfa`
- **source:** onboarding
- **slug:** `villa-marconi-b-b-canossa`
- **città:** Canossa
- **indirizzo:** Località Castello di Canossa, 5, 42026 Canossa RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marconi-b-b-canossa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8711740787204043566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marconi-b-b-canossa.it.html

### 10. Agripark
- **id:** `6a2b3191-a1df-4dcb-a133-dc2dd5c2f5cb`
- **source:** onboarding
- **slug:** `agripark-cansano`
- **città:** Cansano
- **indirizzo:** Strada Comunale della Difesa, 1, 67030 Cansano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agripark-cansano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3655782065807596655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agripark-cansano.it.html

### 11. Agriturismo Capriccio di Giove
- **id:** `2595e2ad-1dba-42d8-b2bc-f686193ad8dd`
- **source:** onboarding
- **slug:** `agriturismo-capriccio-di-giove-cansano`
- **città:** Cansano
- **indirizzo:** Via della Stazione, n 8, 67030 Cansano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-capriccio-di-giove-cansano
- **sito:** https://www.capricciodigiove.it/
- **Google Maps:** https://maps.google.com/?cid=1369993516417151358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-capriccio-di-giove-cansano.it.html

### 12. Villetta relax Cansano
- **id:** `1acbaf67-4470-4fd2-87ea-79b1babb61e1`
- **source:** onboarding
- **slug:** `villetta-relax-cansano-cansano`
- **città:** Cansano
- **indirizzo:** Via Vicenne, 67030 Cansano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villetta-relax-cansano-cansano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2958812690223170570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villetta-relax-cansano-cansano.it.html

### 13. Agriturismo Ca' De' Magnani
- **id:** `f1d35bbd-ae40-4d27-90a1-6d2ad7ea1256`
- **source:** onboarding
- **slug:** `agriturismo-ca-de-magnani-cantagallo`
- **città:** Cantagallo
- **indirizzo:** Via Ca' dei Bravi, 2, 40035 Baragazza BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-de-magnani-cantagallo
- **sito:** http://www.cademagnani.it/
- **Google Maps:** https://maps.google.com/?cid=3254245575014777081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-de-magnani-cantagallo.it.html

### 14. Agriturismo Il Frantoio di Colle Alberto
- **id:** `44406323-682b-4954-acc2-85b299a8f1f2`
- **source:** onboarding
- **slug:** `agriturismo-il-frantoio-di-colle-alberto-cantagallo`
- **città:** Cantagallo
- **indirizzo:** Via Risorgimento, 76, 51037 Fognano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-frantoio-di-colle-alberto-cantagallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7503550143341023826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-frantoio-di-colle-alberto-cantagallo.it.html

### 15. Agriturismo Selvapiana
- **id:** `78f158f9-4da5-4bbd-9eb4-7671f33661e8`
- **source:** onboarding
- **slug:** `agriturismo-selvapiana-cantagallo`
- **città:** Cantagallo
- **indirizzo:** Via selvapiana, 5, 59025 Cantagallo PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-selvapiana-cantagallo
- **sito:** http://www.agriturismoselvapiana.it/
- **Google Maps:** https://maps.google.com/?cid=12575784114797402468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-selvapiana-cantagallo.it.html

### 16. Rifugio le Cave
- **id:** `c129760e-d507-409f-bc07-08aa8acad570`
- **source:** onboarding
- **slug:** `rifugio-le-cave-cantagallo`
- **città:** Cantagallo
- **indirizzo:** Cave, 59025 Cantagallo PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-le-cave-cantagallo
- **sito:** http://www.rifugiolecave.it/
- **Google Maps:** https://maps.google.com/?cid=12266580525436744588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-le-cave-cantagallo.it.html

### 17. Rifugio Pacini - Pian della Rasa
- **id:** `4ec95c7c-c123-4132-a3dc-18891ce9933f`
- **source:** onboarding
- **slug:** `rifugio-pacini-pian-della-rasa-cantagallo`
- **città:** Cantagallo
- **indirizzo:** 59025, SP24, 33, 59025 Cantagallo PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-pacini-pian-della-rasa-cantagallo
- **sito:** https://www.rifugioluigipacini.it/
- **Google Maps:** https://maps.google.com/?cid=4604763575886686232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-pacini-pian-della-rasa-cantagallo.it.html

### 18. Albergo Ristorante Tre Denti
- **id:** `ec8728f3-9064-4865-b8ab-38a817265a80`
- **source:** onboarding
- **slug:** `albergo-ristorante-tre-denti-cantalupa`
- **città:** Cantalupa
- **indirizzo:** Via Roma, 25, 10060 Cantalupa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-tre-denti-cantalupa
- **sito:** https://www.albergotredenti.it/
- **Google Maps:** https://maps.google.com/?cid=1060605358362985285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-tre-denti-cantalupa.it.html

### 19. B&B Il Furtin
- **id:** `111beb4c-48b9-4d71-8f12-f7f3aebf28ba`
- **source:** onboarding
- **slug:** `b-b-il-furtin-cantalupa`
- **città:** Cantalupa
- **indirizzo:** Via Rocca, 28, 10060 Cantalupa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-furtin-cantalupa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15031927989171839595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-furtin-cantalupa.it.html

### 20. La Locanda della Maison Verte
- **id:** `5c082948-031e-4d86-8249-d31f35e64439`
- **source:** onboarding
- **slug:** `la-locanda-della-maison-verte-cantalupa`
- **città:** Cantalupa
- **indirizzo:** Via Rossi, 34, 10060 Cantalupa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-della-maison-verte-cantalupa
- **sito:** https://www.maisonvertehotel.com/
- **Google Maps:** https://maps.google.com/?cid=4379541250794590866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-della-maison-verte-cantalupa.it.html

### 21. Le Vecchie Scuderie
- **id:** `9d6a619a-6d76-416a-9bf1-047a8517bfe1`
- **source:** onboarding
- **slug:** `le-vecchie-scuderie-cantalupo-in-sabina`
- **città:** Cantalupo in Sabina
- **indirizzo:** Via Difesa, 31 A, 02032 Passo Corese RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vecchie-scuderie-cantalupo-in-sabina
- **sito:** https://fernandostravelexperience.eu/le-vecchie-scuderie-italy
- **Google Maps:** https://maps.google.com/?cid=16184074321342645519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vecchie-scuderie-cantalupo-in-sabina.it.html

### 22. Locanda le GINESTRE
- **id:** `ef3ada38-6343-4a1f-b354-8727acd3554f`
- **source:** onboarding
- **slug:** `locanda-le-ginestre-cantalupo-in-sabina`
- **città:** Cantalupo in Sabina
- **indirizzo:** Via Luigi Chierici, 02040 Cantalupo in Sabina RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-le-ginestre-cantalupo-in-sabina
- **sito:** https://www.locandaleginestre.com/
- **Google Maps:** https://maps.google.com/?cid=17146034942727768797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-le-ginestre-cantalupo-in-sabina.it.html

### 23. Azienda Agricola Saint Hubert
- **id:** `505938b5-99bb-473b-9c78-3f51a429e1f1`
- **source:** onboarding
- **slug:** `azienda-agricola-saint-hubert-cantalupo-ligure`
- **città:** Cantalupo Ligure
- **indirizzo:** Frazione Prato, 64, 15060 Cantalupo Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-saint-hubert-cantalupo-ligure
- **sito:** https://www.saint-hubert.it/
- **Google Maps:** https://maps.google.com/?cid=9054516825633032144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-saint-hubert-cantalupo-ligure.it.html

### 24. B&B Griffondoro
- **id:** `33625c33-50c5-4aa4-9b7e-f6f479a40f3f`
- **source:** onboarding
- **slug:** `b-b-griffondoro-cantalupo-ligure`
- **città:** Cantalupo Ligure
- **indirizzo:** Via Santa Caterina, 26, 15060 Cantalupo Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-griffondoro-cantalupo-ligure
- **sito:** http://bbgriffondoro.com/
- **Google Maps:** https://maps.google.com/?cid=851007685388627580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-griffondoro-cantalupo-ligure.it.html

### 25. Casa Vicino
- **id:** `44ec6412-5f57-41c6-a288-16be50819596`
- **source:** onboarding
- **slug:** `casa-vicino-cantalupo-ligure`
- **città:** Cantalupo Ligure
- **indirizzo:** frazione Pallavicino, 22, 15060 Cantalupo Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vicino-cantalupo-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9545655769723915535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vicino-cantalupo-ligure.it.html

### 26. B&B Donna Livia
- **id:** `69835d68-affc-4db0-ad0b-53526b32b5b4`
- **source:** onboarding
- **slug:** `b-b-donna-livia-cantalupo-nel-sannio`
- **città:** Cantalupo nel Sannio
- **indirizzo:** Piazza Garibaldi, 3, 86092 Cantalupo nel Sannio IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-donna-livia-cantalupo-nel-sannio
- **sito:** https://bb-donna-livia.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=10965264423061176903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-donna-livia-cantalupo-nel-sannio.it.html

### 27. Casandrona
- **id:** `16d8e5a9-f2ee-4707-9d72-3ec8d648a398`
- **source:** onboarding
- **slug:** `casandrona-cantalupo-nel-sannio`
- **città:** Cantalupo nel Sannio
- **indirizzo:** Località Barraccone, 86092 Cantalupo nel Sannio IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casandrona-cantalupo-nel-sannio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9765056141757995048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casandrona-cantalupo-nel-sannio.it.html

### 28. Le Tre Sorelle Holiday Home
- **id:** `f7a3c5da-4313-45e9-885b-1f51ac6230bc`
- **source:** onboarding
- **slug:** `le-tre-sorelle-holiday-home-cantalupo-nel-sannio`
- **città:** Cantalupo nel Sannio
- **indirizzo:** Via Fiume, 112, 86090 Guasto IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-sorelle-holiday-home-cantalupo-nel-sannio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10287702774636227906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-sorelle-holiday-home-cantalupo-nel-sannio.it.html

### 29. Rifugio Jezza
- **id:** `8568cee6-b699-4847-9176-6ab92e2d5f87`
- **source:** onboarding
- **slug:** `rifugio-jezza-cantalupo-nel-sannio`
- **città:** Cantalupo nel Sannio
- **indirizzo:** 86027 Campitello Matese CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-jezza-cantalupo-nel-sannio
- **sito:** http://www.rifugiojezza.com/
- **Google Maps:** https://maps.google.com/?cid=1444021609678065212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-jezza-cantalupo-nel-sannio.it.html

### 30. Bed & Breakfast Al Bricco
- **id:** `01e6e131-1692-4836-b446-ecdd951cac73`
- **source:** onboarding
- **slug:** `bed-breakfast-al-bricco-cantarana`
- **città:** Cantarana
- **indirizzo:** Località Bricco Barrano, 34, 14010 Cantarana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-bricco-cantarana
- **sito:** http://www.albricco.it/
- **Google Maps:** https://maps.google.com/?cid=94845599137651114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-bricco-cantarana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
