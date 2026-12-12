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

## Batch 567 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Palazzo Pirro - Dimora Storica
- **id:** `462432d1-5148-4fa1-98a4-a39a4f30230e`
- **source:** onboarding
- **slug:** `palazzo-pirro-dimora-storica-acciano`
- **città:** San Lorenzo
- **indirizzo:** Via Vittorio Veneto, 4, 67020 San Lorenzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-pirro-dimora-storica-acciano
- **sito:** https://www.palazzopirrodimorastorica.it/
- **Google Maps:** https://maps.google.com/?cid=15144378752297068367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-pirro-dimora-storica-acciano.it.html

### 2. Ristorante Catering Hotel Giardino
- **id:** `923d1668-5a36-4cc4-830e-8d4fb8a53f50`
- **source:** onboarding
- **slug:** `ristorante-catering-hotel-giardino-barbara`
- **città:** San Lorenzo
- **indirizzo:** Via Enrico Mattei, 4, 61047 San Lorenzo In Campo PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-catering-hotel-giardino-barbara
- **sito:** http://www.hotelgiardino.it/
- **Google Maps:** https://maps.google.com/?cid=581045671547606188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-catering-hotel-giardino-barbara.it.html

### 3. Sasso Bianco
- **id:** `0d9dafde-7b18-4e5c-8bf3-ddcd6bf3fd2e`
- **source:** onboarding
- **slug:** `sasso-bianco-bolognola`
- **città:** San Lorenzo
- **indirizzo:** Via Madonna Sasso Bianco, 5, 62033 San Lorenzo Al Lago MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sasso-bianco-bolognola
- **sito:** http://www.albergosassobianco.com/
- **Google Maps:** https://maps.google.com/?cid=7208576664743212709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sasso-bianco-bolognola.it.html

### 4. La Terrazza del Regista ( ex Crocifisso)
- **id:** `8691643c-86d8-460c-a6d5-0ae653d8fa21`
- **source:** onboarding
- **slug:** `la-terrazza-del-regista-ex-crocifisso-san-lorenzo-bellizzi`
- **città:** San Lorenzo Bellizzi
- **indirizzo:** C/da Piano del Medico, 87070 San Lorenzo Bellizzi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-del-regista-ex-crocifisso-san-lorenzo-bellizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7802664439997400569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-del-regista-ex-crocifisso-san-lorenzo-bellizzi.it.html

### 5. B&B al Borgo
- **id:** `7c088766-c90d-42cd-8b6b-5e76e5d25f79`
- **source:** onboarding
- **slug:** `b-b-al-borgo-san-lorenzo-dorsino`
- **città:** San Lorenzo Dorsino
- **indirizzo:** Via di Glolo, 12, 38078 San Lorenzo Dorsino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-borgo-san-lorenzo-dorsino
- **sito:** http://www.bbalborgo.com/
- **Google Maps:** https://maps.google.com/?cid=5307450956073767926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-borgo-san-lorenzo-dorsino.it.html

### 6. Hotel Miravalle
- **id:** `2327f589-6027-4838-bdba-e155387addd4`
- **source:** onboarding
- **slug:** `hotel-miravalle-san-lorenzo-dorsino`
- **città:** San Lorenzo Dorsino
- **indirizzo:** Strada Nòa, 22, 38078 San Lorenzo Dorsino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miravalle-san-lorenzo-dorsino
- **sito:** http://www.hotelmiravalle.info/
- **Google Maps:** https://maps.google.com/?cid=4447415747538832262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miravalle-san-lorenzo-dorsino.it.html

### 7. Ombra degli Ulivi B&B
- **id:** `c00c9a55-af66-4a70-819e-a1f155deb100`
- **source:** onboarding
- **slug:** `ombra-degli-ulivi-b-b-san-marcello`
- **città:** San Marcello
- **indirizzo:** Via dell'Unione, 17, 60030 San Marcello AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ombra-degli-ulivi-b-b-san-marcello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11466289806788983937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ombra-degli-ulivi-b-b-san-marcello.it.html

### 8. Tenuta San Marcello Cantina con Cucina
- **id:** `ec399b2c-23b9-4c01-ac64-13cac81c7e53`
- **source:** onboarding
- **slug:** `tenuta-san-marcello-cantina-con-cucina-san-marcello`
- **città:** San Marcello
- **indirizzo:** Via Melano, 30, 60030 San Marcello AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-marcello-cantina-con-cucina-san-marcello
- **sito:** http://www.tenutasanmarcello.net/
- **Google Maps:** https://maps.google.com/?cid=12578762748906065558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-marcello-cantina-con-cucina-san-marcello.it.html

### 9. Agriturismo le Dogane
- **id:** `9f291f7d-1474-4c44-a786-788b80a86516`
- **source:** onboarding
- **slug:** `agriturismo-le-dogane-san-marcello-piteglio`
- **città:** San Marcello Piteglio
- **indirizzo:** Località Lambure, 1, 51028 San Marcello Piteglio PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-dogane-san-marcello-piteglio
- **sito:** https://www.agriturismoledogane.it/
- **Google Maps:** https://maps.google.com/?cid=8924952896386539524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-dogane-san-marcello-piteglio.it.html

### 10. B&B del Castagneto
- **id:** `230eb1c6-d518-48a3-b297-79dd05269853`
- **source:** onboarding
- **slug:** `b-b-del-castagneto-san-marco-argentano`
- **città:** San Marco Argentano
- **indirizzo:** Via Don Vincenzo Balsano, 40, 87018 San Marco Argentano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-castagneto-san-marco-argentano
- **sito:** http://bnb-del-castagneto.com.es/
- **Google Maps:** https://maps.google.com/?cid=18232006642104124285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-castagneto-san-marco-argentano.it.html

### 11. La Collina Dei Nebrodi
- **id:** `b7416bbb-8791-4a29-9b02-b6ca7eee7532`
- **source:** onboarding
- **slug:** `la-collina-dei-nebrodi-san-marco-d-alunzio`
- **città:** San Marco d'Alunzio
- **indirizzo:** c/da Asa, 98070 San Marco d'Alunzio ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-dei-nebrodi-san-marco-d-alunzio
- **sito:** http://www.lacollinadeinebrodi.it/
- **Google Maps:** https://maps.google.com/?cid=8311820619507635934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-dei-nebrodi-san-marco-d-alunzio.it.html

### 12. La Tela di Penelope
- **id:** `76777b7b-3367-4064-8d34-0eec6f74b8ca`
- **source:** onboarding
- **slug:** `la-tela-di-penelope-san-marco-d-alunzio`
- **città:** San Marco d'Alunzio
- **indirizzo:** V. Aluntina, 47, 98070 San Marco d'Alunzio ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tela-di-penelope-san-marco-d-alunzio
- **sito:** http://www.lateladipenelope.org/
- **Google Maps:** https://maps.google.com/?cid=8246928436207980533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tela-di-penelope-san-marco-d-alunzio.it.html

### 13. Ristorante Monte San Giovanni Nebrodi Rooms
- **id:** `81e49ef7-4216-4b2a-b7c8-58213c844b1a`
- **source:** onboarding
- **slug:** `ristorante-monte-san-giovanni-nebrodi-rooms-san-marco-d-alunzio`
- **città:** San Marco d'Alunzio
- **indirizzo:** Contrada S. Giovanni, 1, 98070 San Marco d'Alunzio ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-monte-san-giovanni-nebrodi-rooms-san-marco-d-alunzio
- **sito:** http://www.ristorantemontesangiovanni.com/
- **Google Maps:** https://maps.google.com/?cid=18054040380160457399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-monte-san-giovanni-nebrodi-rooms-san-marco-d-alunzio.it.html

### 14. Affitta camere Bellavista
- **id:** `abcb130d-c8de-43c7-a51e-2d409db61a21`
- **source:** onboarding
- **slug:** `affitta-camere-bellavista-casalbore`
- **città:** San Marco dei Cavoti
- **indirizzo:** Via Calisi, 21, 82029 San Marco dei Cavoti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-bellavista-casalbore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13171721710152879633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-bellavista-casalbore.it.html

### 15. Bed And Breakfast I Capurali
- **id:** `b73bb4c8-a0f2-4741-a80c-c4b2b4c07472`
- **source:** onboarding
- **slug:** `bed-and-breakfast-i-capurali-san-marco-dei-cavoti`
- **città:** San Marco dei Cavoti
- **indirizzo:** Via Rovagnera, 82029 San Marco dei Cavoti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-i-capurali-san-marco-dei-cavoti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14516907471817058130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-i-capurali-san-marco-dei-cavoti.it.html

### 16. Bed and Breakfast Vicidomini
- **id:** `2a8ba362-d875-47b0-a6c4-54b1f3a410de`
- **source:** onboarding
- **slug:** `bed-and-breakfast-vicidomini-san-marco-dei-cavoti`
- **città:** San Marco dei Cavoti
- **indirizzo:** Codice UNIVOCO STRUTTURE RICETTIVE 15062064EXT0021, CIN IT062064B4353N9IHH, Via Vicidomini, 26, 82029 San Marco dei Cavoti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-vicidomini-san-marco-dei-cavoti
- **sito:** http://www.bbvicidomini.it/
- **Google Maps:** https://maps.google.com/?cid=7543054257520391019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-vicidomini-san-marco-dei-cavoti.it.html

### 17. B&B Benny
- **id:** `814b2800-a5f3-4dea-ae44-a1e6ce0fc01a`
- **source:** onboarding
- **slug:** `b-b-benny-san-marco-evangelista`
- **città:** San Marco Evangelista
- **indirizzo:** Via A. Manzoni, 42, 81020 San Marco Evangelista CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benny-san-marco-evangelista
- **sito:** https://www.bbbenny.com/it
- **Google Maps:** https://maps.google.com/?cid=1232123273046189457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benny-san-marco-evangelista.it.html

### 18. B&B San Marco Hotel
- **id:** `d78a6797-c9b7-450c-932a-aed554807021`
- **source:** onboarding
- **slug:** `b-b-san-marco-hotel-san-marco-evangelista`
- **città:** San Marco Evangelista
- **indirizzo:** Viale della Libertà, 177, 81020 San Marco Evangelista CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-marco-hotel-san-marco-evangelista
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3462061033847708361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-marco-hotel-san-marco-evangelista.it.html

### 19. Grand Hotel Vanvitelli
- **id:** `5f4041bd-d629-440f-8455-8906c27a2afc`
- **source:** onboarding
- **slug:** `grand-hotel-vanvitelli-san-marco-evangelista`
- **città:** San Marco Evangelista
- **indirizzo:** Viale Carlo III, 81100 San Marco Evangelista CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-vanvitelli-san-marco-evangelista
- **sito:** https://www.grandhotelvanvitelli.it/
- **Google Maps:** https://maps.google.com/?cid=3797434712829554023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-vanvitelli-san-marco-evangelista.it.html

### 20. La Granda agrirelax
- **id:** `d12bdee8-6cea-404b-93b4-46336c2cae44`
- **source:** onboarding
- **slug:** `la-granda-agrirelax-san-martino-alfieri`
- **città:** San Martino Alfieri
- **indirizzo:** Via Asti, 41, 14010 San Martino Alfieri AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-granda-agrirelax-san-martino-alfieri
- **sito:** https://www.agrirelaxlagranda.it/
- **Google Maps:** https://maps.google.com/?cid=5418898105308503549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-granda-agrirelax-san-martino-alfieri.it.html

### 21. B&B Acquagrossa
- **id:** `435d5b33-f922-4077-a5da-595bf8a54258`
- **source:** onboarding
- **slug:** `b-b-acquagrossa-san-martino-buon-albergo`
- **città:** San Martino Buon Albergo
- **indirizzo:** Via Acquagrossa, 6a, 37036 San Martino Buon Albergo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acquagrossa-san-martino-buon-albergo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7546367139242920187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acquagrossa-san-martino-buon-albergo.it.html

### 22. Best Western Hotel Turismo
- **id:** `49c5ace0-574e-4877-a58b-9f54ce9b6260`
- **source:** onboarding
- **slug:** `best-western-hotel-turismo-san-martino-buon-albergo`
- **città:** San Martino Buon Albergo
- **indirizzo:** Via Nazionale, 58, 37036 San Martino Buon Albergo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-turismo-san-martino-buon-albergo
- **sito:** http://www.hotelturismo.it/
- **Google Maps:** https://maps.google.com/?cid=13123959193197657395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-turismo-san-martino-buon-albergo.it.html

### 23. Hotel Catullo
- **id:** `c33c6d69-dcb2-4700-9d94-cea6af2268cc`
- **source:** onboarding
- **slug:** `hotel-catullo-san-martino-buon-albergo`
- **città:** San Martino Buon Albergo
- **indirizzo:** Viale del Lavoro, 35, 37036 San Martino Buon Albergo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-catullo-san-martino-buon-albergo
- **sito:** https://hotelcatulloverona.it/
- **Google Maps:** https://maps.google.com/?cid=30208119497531541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-catullo-san-martino-buon-albergo.it.html

### 24. BnB. Piter Pan
- **id:** `e2871dea-020d-4486-9706-647ed8da2a7f`
- **source:** onboarding
- **slug:** `bnb-piter-pan-aliano`
- **città:** San Martino d'Agri
- **indirizzo:** Via Largo santa Maria della Rupe, per arrivare al parcheggio, Largo S. Lorenzo, 4, 85030 San Martino d'Agri PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-piter-pan-aliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6224665280291001368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-piter-pan-aliano.it.html

### 25. Bed & Breakfast del Corso
- **id:** `5f519e37-b1f6-4edf-92be-dd7565e0a9c4`
- **source:** onboarding
- **slug:** `bed-breakfast-del-corso-aliano`
- **città:** San Martino D'agri
- **indirizzo:** Via Croce, 9, 85030 San Martino D'agri PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-del-corso-aliano
- **sito:** http://bed-breakfast-del-corso.org.es/
- **Google Maps:** https://maps.google.com/?cid=8743719046750544096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-del-corso-aliano.it.html

### 26. B&B Il Glicine
- **id:** `a25f7ff0-e3a0-4cbe-9c55-249e8debd0ae`
- **source:** onboarding
- **slug:** `b-b-il-glicine-san-martino-dall-argine`
- **città:** San Martino Dall'argine
- **indirizzo:** Via Isole, 7 bis/A, 46010 San Martino Dall'argine MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-san-martino-dall-argine
- **sito:** http://ilglicinesanmartino.it/
- **Google Maps:** https://maps.google.com/?cid=15806326966469093799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-san-martino-dall-argine.it.html

### 27. B&B Bed & Breakfast 1906
- **id:** `5b155e6c-2cb0-4a95-b9c4-aefcfcb526fc`
- **source:** onboarding
- **slug:** `b-b-bed-breakfast-1906-abbadia-cerreto`
- **città:** San Martino in Strada
- **indirizzo:** Via Umberto I, 6B, 26817 San Martino in Strada (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bed-breakfast-1906-abbadia-cerreto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16963950960113936096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bed-breakfast-1906-abbadia-cerreto.it.html

### 28. Silk Motel
- **id:** `efa595ed-1215-4f2e-bbb2-b400fb22abb7`
- **source:** onboarding
- **slug:** `silk-motel-abbadia-cerreto`
- **città:** San Martino in Strada
- **indirizzo:** Via del Commercio, 4, 26817 San Martino in Strada (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/silk-motel-abbadia-cerreto
- **sito:** http://www.silkmotel.it/
- **Google Maps:** https://maps.google.com/?cid=8144780931418020511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/silk-motel-abbadia-cerreto.it.html

### 29. Hotel Giannino
- **id:** `7c70779c-b20b-456f-9bf1-118ed3ec1fc9`
- **source:** onboarding
- **slug:** `hotel-giannino-san-martino-siccomario`
- **città:** San Martino Siccomario
- **indirizzo:** Via F .Turati, 18, 27028 San Martino Siccomario PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giannino-san-martino-siccomario
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1571023059525787580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giannino-san-martino-siccomario.it.html

### 30. Plaza Hotel
- **id:** `e06e6151-153c-4514-ba47-2e45f0742e8c`
- **source:** onboarding
- **slug:** `plaza-hotel-san-martino-siccomario`
- **città:** San Martino Siccomario
- **indirizzo:** Via Palmiro Togliatti, 39, 27028 San Martino Siccomario PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/plaza-hotel-san-martino-siccomario
- **sito:** https://www.plazahotel.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=57221330156691647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/plaza-hotel-san-martino-siccomario.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
