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

## Batch 004 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Nuovo Hotel Italia
- **id:** `fe658ee9-f5f6-4dc3-a5ae-2e1e5c8f7706`
- **source:** onboarding
- **slug:** `nuovo-hotel-italia-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Piazza Castello, 31, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-hotel-italia-abbiategrasso
- **sito:** https://www.nuovoalbergoitalia.it/
- **Google Maps:** https://maps.google.com/?cid=14550501365444009606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-hotel-italia-abbiategrasso.it.html

### 2. SanMartino67
- **id:** `4cf6f316-b180-4899-9ef2-ad757dcf37c9`
- **source:** onboarding
- **slug:** `sanmartino67-abbiategrasso`
- **città:** Abbiategrasso
- **indirizzo:** Corso S. Martino, 67, 20081 Abbiategrasso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sanmartino67-abbiategrasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14098239643417385731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sanmartino67-abbiategrasso.it.html

### 3. Albergo Ristorante Bar Sichi
- **id:** `fce3484c-b9ff-4773-b16f-8abe5dd5bf57`
- **source:** onboarding
- **slug:** `albergo-ristorante-bar-sichi-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Viale Beatrice, 59, 51024 Abetone Cutigliano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bar-sichi-abetone-cutigliano
- **sito:** http://www.albergosichi.com/
- **Google Maps:** https://maps.google.com/?cid=11596469447779288068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bar-sichi-abetone-cutigliano.it.html

### 4. Albergo Ristorante La Villa - Abetone Cutigliano
- **id:** `dfd36fdd-e76f-4a2b-9253-a69e7df4c74b`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-villa-abetone-cutigliano-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via del Sestaione, 118, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-villa-abetone-cutigliano-abetone-cutigliano
- **sito:** http://www.albergolavilla.it/
- **Google Maps:** https://maps.google.com/?cid=16594497586265261728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-villa-abetone-cutigliano-abetone-cutigliano.it.html

### 5. Albergo Sport
- **id:** `0107925a-e0ae-4b9f-a978-715d9b0e3a9e`
- **source:** onboarding
- **slug:** `albergo-sport-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 542, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sport-abetone-cutigliano
- **sito:** http://www.albergosport.com/
- **Google Maps:** https://maps.google.com/?cid=17072620760799673809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sport-abetone-cutigliano.it.html

### 6. B&B Chalet
- **id:** `fe72116f-cbe5-49fb-9563-892c1d595025`
- **source:** onboarding
- **slug:** `b-b-chalet-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 504, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chalet-abetone-cutigliano
- **sito:** https://www.facebook.com/bbchaletabetone/
- **Google Maps:** https://maps.google.com/?cid=9440652323019592990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chalet-abetone-cutigliano.it.html

### 7. B&B Dahu
- **id:** `17f324c9-20c7-4d57-8f59-33e30da83eab`
- **source:** onboarding
- **slug:** `b-b-dahu-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Uccelliera, 47, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dahu-abetone-cutigliano
- **sito:** http://www.bbdahu.it/
- **Google Maps:** https://maps.google.com/?cid=8769203473832843087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dahu-abetone-cutigliano.it.html

### 8. Bed and Breakfast Regina
- **id:** `da1cc0f0-b3a8-4b62-bd93-a79d3cb1e03c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-regina-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via dell'Uccelliera, 9, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-regina-abetone-cutigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10101789512522417273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-regina-abetone-cutigliano.it.html

### 9. Da Tosca
- **id:** `71f9da3c-fa0d-430a-9495-bb6fcad7272c`
- **source:** onboarding
- **slug:** `da-tosca-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 85, 51024 Le Regine PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-tosca-abetone-cutigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16792692980780926656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-tosca-abetone-cutigliano.it.html

### 10. HG Abetone & Piramidi Resort
- **id:** `d88edaad-b80c-4125-a922-da25fcdab00b`
- **source:** onboarding
- **slug:** `hg-abetone-piramidi-resort-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 456, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hg-abetone-piramidi-resort-abetone-cutigliano
- **sito:** https://hotelabetone.italianhotelgroup.it/
- **Google Maps:** https://maps.google.com/?cid=2659528985077630560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hg-abetone-piramidi-resort-abetone-cutigliano.it.html

### 11. Hotel Bellavista
- **id:** `bbe315e3-226b-49b1-a8e3-c32b3241afb7`
- **source:** onboarding
- **slug:** `hotel-bellavista-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 383, 51024 Abetone Cutigliano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-abetone-cutigliano
- **sito:** http://www.abetonebellavista.it/
- **Google Maps:** https://maps.google.com/?cid=12747412851611030545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-abetone-cutigliano.it.html

### 12. Hotel Bristol
- **id:** `9221b98c-4be2-40f6-b24f-61a87ec008cd`
- **source:** onboarding
- **slug:** `hotel-bristol-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Giardini, 274, 41022 Dogana Nuova MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bristol-abetone-cutigliano
- **sito:** http://www.hotelbristol.tv/
- **Google Maps:** https://maps.google.com/?cid=8832127915655740741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bristol-abetone-cutigliano.it.html

### 13. Hotel La Valle
- **id:** `93c9e387-94cc-4b8a-9301-8de0cfb552d9`
- **source:** onboarding
- **slug:** `hotel-la-valle-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Carega, 10, 51024 Cutigliano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-valle-abetone-cutigliano
- **sito:** http://www.hotellavalle.it/
- **Google Maps:** https://maps.google.com/?cid=13277576991926823727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-valle-abetone-cutigliano.it.html

### 14. Hotel Ristorante Pizzeria Primula
- **id:** `157a5fc5-04cf-46b7-82a2-fd63ee974b28`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-primula-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 195, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-primula-abetone-cutigliano
- **sito:** http://www.hotelprimula.com/
- **Google Maps:** https://maps.google.com/?cid=5959596646808118124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-primula-abetone-cutigliano.it.html

### 15. I Pionieri
- **id:** `3582415c-3a20-4ad3-bc97-54193c52acdf`
- **source:** onboarding
- **slug:** `i-pionieri-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Val di Luce, 54, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-pionieri-abetone-cutigliano
- **sito:** http://www.hotelipionieri.com/
- **Google Maps:** https://maps.google.com/?cid=2532730982891486174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-pionieri-abetone-cutigliano.it.html

### 16. Pensione Ristorante Noemi
- **id:** `21072603-f91b-4300-93ed-7700dde858bd`
- **source:** onboarding
- **slug:** `pensione-ristorante-noemi-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 244, 51024 Le Regine PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-ristorante-noemi-abetone-cutigliano
- **sito:** http://www.weloveabetone.it/
- **Google Maps:** https://maps.google.com/?cid=977089786082442655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-ristorante-noemi-abetone-cutigliano.it.html

### 17. Residenza Riva
- **id:** `89563e75-11a1-4571-aa1f-2c378810a985`
- **source:** onboarding
- **slug:** `residenza-riva-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Brennero, 407, 51024 Abetone Cutigliano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-riva-abetone-cutigliano
- **sito:** https://residenzariva.it/
- **Google Maps:** https://maps.google.com/?cid=8489605331224721835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-riva-abetone-cutigliano.it.html

### 18. Val di Luce SPA Resort
- **id:** `012aaf8d-d6df-458e-b0bd-a704454012b7`
- **source:** onboarding
- **slug:** `val-di-luce-spa-resort-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Via Val di Luce, 22, 51024 Abetone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/val-di-luce-spa-resort-abetone-cutigliano
- **sito:** https://www.chgroup.eu/val-di-luce/
- **Google Maps:** https://maps.google.com/?cid=18241356025764296433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/val-di-luce-spa-resort-abetone-cutigliano.it.html

### 19. Villa Patrizia
- **id:** `5286317a-bc07-44e7-826b-315396c18ebb`
- **source:** onboarding
- **slug:** `villa-patrizia-abetone-cutigliano`
- **città:** Abetone Cutigliano
- **indirizzo:** Viale Europa, 9, 51021 Cutigliano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-patrizia-abetone-cutigliano
- **sito:** http://www.hotelvillapatrizia.it/
- **Google Maps:** https://maps.google.com/?cid=3254281223178664108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-patrizia-abetone-cutigliano.it.html

### 20. Hotel Giubileo
- **id:** `48a7680c-258a-4343-8744-44497f765c36`
- **source:** onboarding
- **slug:** `hotel-giubileo-abriola`
- **città:** Abriola
- **indirizzo:** SS92, 85010 Località Rifreddo, Pignola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giubileo-abriola
- **sito:** https://www.giubileomaison.it/
- **Google Maps:** https://maps.google.com/?cid=9595181016109186256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giubileo-abriola.it.html

### 21. Hotel Sellata
- **id:** `bec42460-1cf0-4405-ba78-4be297d55744`
- **source:** onboarding
- **slug:** `hotel-sellata-abriola`
- **città:** Abriola
- **indirizzo:** sp, Contrada Sellata, 5, 85010 Abriola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sellata-abriola
- **sito:** http://www.hotelsellata.it/
- **Google Maps:** https://maps.google.com/?cid=15913058472187561098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sellata-abriola.it.html

### 22. La Dolce Vita
- **id:** `38bcb356-79c8-4dd4-a95c-0f4654f1a3f4`
- **source:** onboarding
- **slug:** `la-dolce-vita-abriola`
- **città:** Abriola
- **indirizzo:** Contrada Valloni, 85010 Abriola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vita-abriola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15929601362679379771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vita-abriola.it.html

### 23. Parco Ricevimenti Hotel Pierfaone
- **id:** `8755bd48-ffd2-4584-9286-d2c0ba98a636`
- **source:** onboarding
- **slug:** `parco-ricevimenti-hotel-pierfaone-abriola`
- **città:** Abriola
- **indirizzo:** Contrada Pierfaone, 85010 Abriola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-ricevimenti-hotel-pierfaone-abriola
- **sito:** http://www.hotelpierfaone.it/
- **Google Maps:** https://maps.google.com/?cid=8651739925888060800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-ricevimenti-hotel-pierfaone-abriola.it.html

### 24. PIERFAONE HOTEL E SPA
- **id:** `a9a90c9c-0cdd-41cd-88d5-48c21787d5db`
- **source:** onboarding
- **slug:** `pierfaone-hotel-e-spa-abriola`
- **città:** Abriola
- **indirizzo:** Contrada Pierfaone, 85010 Abriola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pierfaone-hotel-e-spa-abriola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5360142411183480362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pierfaone-hotel-e-spa-abriola.it.html

### 25. Baglio Occhipinti
- **id:** `8950bad0-a5ce-43f5-8963-660fbba162cf`
- **source:** onboarding
- **slug:** `baglio-occhipinti-acate`
- **città:** Acate
- **indirizzo:** C.da Fossa di Lupo, Strada Km 5, 4, 97019 Pedalino RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-occhipinti-acate
- **sito:** http://www.bagliocchipinti.com/
- **Google Maps:** https://maps.google.com/?cid=17010240919989733072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-occhipinti-acate.it.html

### 26. GH Baraka Village
- **id:** `88401646-710d-48d9-bc19-1da083480078`
- **source:** onboarding
- **slug:** `gh-baraka-village-acate`
- **città:** Acate
- **indirizzo:** Via Fratelli di Dio, 97019 Scoglitti RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gh-baraka-village-acate
- **sito:** https://barakavillage.it/
- **Google Maps:** https://maps.google.com/?cid=2604956246826412326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gh-baraka-village-acate.it.html

### 27. Hotel Mida
- **id:** `97af25f9-bab4-469d-8747-544a49252a69`
- **source:** onboarding
- **slug:** `hotel-mida-acate`
- **città:** Acate
- **indirizzo:** Via delle Seppie, 4, 97019 Scoglitti RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mida-acate
- **sito:** http://www.hotelmida.it/
- **Google Maps:** https://maps.google.com/?cid=9900811817266626282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mida-acate.it.html

### 28. Rocca
- **id:** `087f0e8a-70bf-4065-8baa-29ded9d05a27`
- **source:** onboarding
- **slug:** `rocca-acate`
- **città:** Acate
- **indirizzo:** SS115, 4, 97011 Acate RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rocca-acate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18263107427910902999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rocca-acate.it.html

### 29. Agriturismo La fortezza
- **id:** `6476fa85-82e7-4c5d-8c3e-1665d9c072a0`
- **source:** onboarding
- **slug:** `agriturismo-la-fortezza-accadia`
- **città:** Accadia
- **indirizzo:** Contrada Orneta, 88, 83031 Orneta AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fortezza-accadia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5026280365813285311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fortezza-accadia.it.html

### 30. B&B Sant Arcangelo
- **id:** `f9e1106a-f35d-4e30-a262-497189f3994e`
- **source:** onboarding
- **slug:** `b-b-sant-arcangelo-accadia`
- **città:** Accadia
- **indirizzo:** Via Francesco Crispi, 6, 71028 Sant'Agata di Puglia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-arcangelo-accadia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9780207933354850603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-arcangelo-accadia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
