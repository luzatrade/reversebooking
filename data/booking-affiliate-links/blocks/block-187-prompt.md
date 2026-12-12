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

## Batch 187 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Youth Hostel Bolzano
- **id:** `cd2079ce-f2dc-4d2b-a881-4dc70a31f204`
- **source:** onboarding
- **slug:** `youth-hostel-bolzano-bolzano`
- **città:** Bolzano
- **indirizzo:** Via Renon, 23, 39100 Bolzano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/youth-hostel-bolzano-bolzano
- **sito:** https://www.jugendherberge.bz/it/bolzano/ostello/
- **Google Maps:** https://maps.google.com/?cid=9155889502618149839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/youth-hostel-bolzano-bolzano.it.html

### 2. B&B La corte di Alzo
- **id:** `1a5458ca-aeb4-4f3d-994d-34563b561d35`
- **source:** onboarding
- **slug:** `b-b-la-corte-di-alzo-bolzano-novarese`
- **città:** Bolzano Novarese
- **indirizzo:** Via Pietro Durio, 60, 28010 Alzo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-di-alzo-bolzano-novarese
- **sito:** http://www.lacortedialzo.it/
- **Google Maps:** https://maps.google.com/?cid=5965584686293081474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-di-alzo-bolzano-novarese.it.html

### 3. Eli's House
- **id:** `3f70fd8d-0313-478b-9067-537b6341cbae`
- **source:** onboarding
- **slug:** `eli-s-house-bolzano-novarese`
- **città:** Bolzano Novarese
- **indirizzo:** Via Santa Maria, 14, 28010 Bolzano Novarese NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eli-s-house-bolzano-novarese
- **sito:** https://staying-at.eu/eli-39-s-house-italy
- **Google Maps:** https://maps.google.com/?cid=13096412654692328058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eli-s-house-bolzano-novarese.it.html

### 4. Fattoria del Pino
- **id:** `4ff3dfea-1ade-4cf6-bdaf-7e5ee31badcc`
- **source:** onboarding
- **slug:** `fattoria-del-pino-bolzano-novarese`
- **città:** Bolzano Novarese
- **indirizzo:** Regione Brascino, 30, 28010 Pisogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-del-pino-bolzano-novarese
- **sito:** https://www.fattoriadelpino.it/
- **Google Maps:** https://maps.google.com/?cid=9584805940096266527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-del-pino-bolzano-novarese.it.html

### 5. Agriturismo Ae Noseare
- **id:** `fa558d91-7559-43ca-9dd6-5d15f190935b`
- **source:** onboarding
- **slug:** `agriturismo-ae-noseare-bolzano-vicentino`
- **città:** Bolzano Vicentino
- **indirizzo:** Via Adige, 37, 36040 Marola VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ae-noseare-bolzano-vicentino
- **sito:** https://aenoseare.it/
- **Google Maps:** https://maps.google.com/?cid=10747364898497867378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ae-noseare-bolzano-vicentino.it.html

### 6. B&B Kristina
- **id:** `45322fb4-edef-4daa-8c09-424b7cb82b0c`
- **source:** onboarding
- **slug:** `b-b-kristina-bolzano-vicentino`
- **città:** Bolzano Vicentino
- **indirizzo:** Via Piave, 81, 36050 Valproto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-kristina-bolzano-vicentino
- **sito:** http://kristina.com.es/
- **Google Maps:** https://maps.google.com/?cid=4370355865149579049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-kristina-bolzano-vicentino.it.html

### 7. Hotel le Sorgenti
- **id:** `ff54ebaf-3e32-42cd-bffd-35d33791b326`
- **source:** onboarding
- **slug:** `hotel-le-sorgenti-bolzano-vicentino`
- **città:** Bolzano Vicentino
- **indirizzo:** Via Acque, 6, 36050 Bolzano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-sorgenti-bolzano-vicentino
- **sito:** http://www.hotellesorgenti.com/
- **Google Maps:** https://maps.google.com/?cid=12644045264111130613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-sorgenti-bolzano-vicentino.it.html

### 8. Locanda Grego
- **id:** `00cdc271-8d28-4454-ad19-5b5ecd0a7623`
- **source:** onboarding
- **slug:** `locanda-grego-bolzano-vicentino`
- **città:** Bolzano Vicentino
- **indirizzo:** Via Roma, 24, 36050 Bolzano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-grego-bolzano-vicentino
- **sito:** http://www.locandagrego.it/
- **Google Maps:** https://maps.google.com/?cid=6149252503675318228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-grego-bolzano-vicentino.it.html

### 9. Residenza Capitello 48
- **id:** `057dd2bd-9194-4959-9d6b-051502ec52a0`
- **source:** onboarding
- **slug:** `residenza-capitello-48-bolzano-vicentino`
- **città:** Bolzano Vicentino
- **indirizzo:** Via Capitello, 48, 36010 Provincia di Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-capitello-48-bolzano-vicentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14059655551073765826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-capitello-48-bolzano-vicentino.it.html

### 10. Agriturismo Le Querce
- **id:** `a65d8404-8b06-49d2-9014-6ea3227d050a`
- **source:** onboarding
- **slug:** `agriturismo-le-querce-attigliano`
- **città:** Bomarzo
- **indirizzo:** Via Pontone Lucia, 31, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-querce-attigliano
- **sito:** http://www.agriturismobomarzolequerce.it/
- **Google Maps:** https://maps.google.com/?cid=4025762740788176352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-querce-attigliano.it.html

### 11. Agriturismo Poggio Degli Ulivi
- **id:** `f2a65404-0e43-4963-ae8d-dcfc1ff481ca`
- **source:** onboarding
- **slug:** `agriturismo-poggio-degli-ulivi-attigliano`
- **città:** Bomarzo
- **indirizzo:** Località Poggio Sant'Anselmo, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-poggio-degli-ulivi-attigliano
- **sito:** https://agriturismopoggiodegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=1028364626270144238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-poggio-degli-ulivi-attigliano.it.html

### 12. Anthurium GuestHouse
- **id:** `bfadb233-78a3-4d7b-a3d7-cdcc6eb0a406`
- **source:** onboarding
- **slug:** `anthurium-guesthouse-bomarzo`
- **città:** Bomarzo
- **indirizzo:** Via Vigna della Corte, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anthurium-guesthouse-bomarzo
- **sito:** http://albergo-anthurium.com.es/
- **Google Maps:** https://maps.google.com/?cid=4021512478251588023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anthurium-guesthouse-bomarzo.it.html

### 13. B&B Il Grifo
- **id:** `23101080-833c-46e2-acf1-0c6bfa467fb7`
- **source:** onboarding
- **slug:** `b-b-il-grifo-bomarzo`
- **città:** Bomarzo
- **indirizzo:** Piazza Pepe, 4, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-grifo-bomarzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12360400336691796795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-grifo-bomarzo.it.html

### 14. Il Buongiorno B&B
- **id:** `93d37c41-a8db-43eb-b725-3f1495243f68`
- **source:** onboarding
- **slug:** `il-buongiorno-b-b-bomarzo`
- **città:** Bomarzo
- **indirizzo:** Via Madonna del Piano, 27, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-buongiorno-b-b-bomarzo
- **sito:** http://www.ilbuongiornobb.it/
- **Google Maps:** https://maps.google.com/?cid=2119813394360310142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-buongiorno-b-b-bomarzo.it.html

### 15. La Casa Del Sole
- **id:** `8baa9f10-f61c-452b-9d89-c29e0ca1cec8`
- **source:** onboarding
- **slug:** `la-casa-del-sole-bomarzo`
- **città:** Bomarzo
- **indirizzo:** Via della Rupe, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-sole-bomarzo
- **sito:** http://www.lacasadelsoledibomarzo.com/
- **Google Maps:** https://maps.google.com/?cid=823958430777339777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-sole-bomarzo.it.html

### 16. La mansarda del Sacro Bosco
- **id:** `5a145451-39f5-476b-9227-ced851210da4`
- **source:** onboarding
- **slug:** `la-mansarda-del-sacro-bosco-bomarzo`
- **città:** Bomarzo
- **indirizzo:** vicolo del Sole, 8, 01020 Bomarzo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mansarda-del-sacro-bosco-bomarzo
- **sito:** https://travellingjoshua.eu/la-mansarda-del-sacro-bosco-italy
- **Google Maps:** https://maps.google.com/?cid=12200379348253124018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mansarda-del-sacro-bosco-bomarzo.it.html

### 17. BB/Casavacanze Corneto
- **id:** `6f4bc510-8d9d-4786-8183-413521dcffb0`
- **source:** onboarding
- **slug:** `bb-casavacanze-corneto-bomba`
- **città:** Bomba
- **indirizzo:** Contrada Corneto, 66042 Bomba CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-casavacanze-corneto-bomba
- **sito:** https://www.bbcorneto.it/
- **Google Maps:** https://maps.google.com/?cid=596612466094181338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-casavacanze-corneto-bomba.it.html

### 18. Corte dei Monaci
- **id:** `530d9537-939e-4bf1-9810-9bf27f1797cd`
- **source:** onboarding
- **slug:** `corte-dei-monaci-bompensiere`
- **città:** Bompensiere
- **indirizzo:** C.da Cannarozzo. Strada Prov. 78, km 1, direzione diga di Naro., Prosecuzione via Sen. Sammartino, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-monaci-bompensiere
- **sito:** https://corte-dei-monaci.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=3867007948384606625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-monaci-bompensiere.it.html

### 19. Giallo Ficodindia Bed & Breakfast
- **id:** `01c44a32-8630-4723-83a8-95ed4cb703bd`
- **source:** onboarding
- **slug:** `giallo-ficodindia-bed-breakfast-bompensiere`
- **città:** Bompensiere
- **indirizzo:** C/da Montagna Scalilli, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giallo-ficodindia-bed-breakfast-bompensiere
- **sito:** https://gialloficodindia.it/
- **Google Maps:** https://maps.google.com/?cid=17924673317924573567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giallo-ficodindia-bed-breakfast-bompensiere.it.html

### 20. Hotel Belvedere
- **id:** `c1956d1f-5db8-448d-87d7-db21eee9397f`
- **source:** onboarding
- **slug:** `hotel-belvedere-bompensiere`
- **città:** Bompensiere
- **indirizzo:** Via Resistenza, 22, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-bompensiere
- **sito:** http://www.hotel-belvedere.org/
- **Google Maps:** https://maps.google.com/?cid=10891457304026940262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-bompensiere.it.html

### 21. La Locanda dei Fiori Agriturismo
- **id:** `aac8aa34-2902-4072-a289-27d948c2bd90`
- **source:** onboarding
- **slug:** `la-locanda-dei-fiori-agriturismo-bompensiere`
- **città:** Bompensiere
- **indirizzo:** FQHG+FV, 93010 Bompensiere CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-fiori-agriturismo-bompensiere
- **sito:** https://www.facebook.com/AgriturismoLaLocandaDeiFiori/
- **Google Maps:** https://maps.google.com/?cid=7892123753900146936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-fiori-agriturismo-bompensiere.it.html

### 22. Agriturismo Garuti
- **id:** `68f66a34-ee0f-456c-aa91-fbc2dcafd029`
- **source:** onboarding
- **slug:** `agriturismo-garuti-bomporto`
- **città:** Bomporto
- **indirizzo:** Via Carlo Testa, 16, 41030 Sorbara MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-garuti-bomporto
- **sito:** http://garutivini.it/
- **Google Maps:** https://maps.google.com/?cid=6443080312046199096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-garuti-bomporto.it.html

### 23. Albergo Residence Al Passatore
- **id:** `f2cf5476-1b02-4a20-a8e3-c5131a09a478`
- **source:** onboarding
- **slug:** `albergo-residence-al-passatore-bomporto`
- **città:** Bomporto
- **indirizzo:** Via Ravarino Carpi, 113, 41030 Sorbara MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-al-passatore-bomporto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16057283407158499782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-al-passatore-bomporto.it.html

### 24. B&B il salice
- **id:** `6b27ae4b-48f8-4f90-bf7b-b8858bd0264a`
- **source:** onboarding
- **slug:** `b-b-il-salice-bomporto`
- **città:** Bomporto
- **indirizzo:** Str. Nazionale per Carpi Nord, 1388, 41123 Ganaceto MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-salice-bomporto
- **sito:** https://www.locandaparadisoristorante.com/
- **Google Maps:** https://maps.google.com/?cid=10915259802678739686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-salice-bomporto.it.html

### 25. B&B La Quercia di Mery
- **id:** `2ba39394-490e-422f-b902-12005acb4075`
- **source:** onboarding
- **slug:** `b-b-la-quercia-di-mery-bomporto`
- **città:** Bomporto
- **indirizzo:** Via D. Giambi, 2115, 41017 La Villa MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quercia-di-mery-bomporto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12330653260224080457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quercia-di-mery-bomporto.it.html

### 26. B&B Le Ragazze
- **id:** `98f694fe-8ff7-4b8b-adb5-ecf6eed378f9`
- **source:** onboarding
- **slug:** `b-b-le-ragazze-bomporto`
- **città:** Bomporto
- **indirizzo:** Via dell'Olmo, 13, 41030 Sorbara MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-ragazze-bomporto
- **sito:** https://easyit.cyou/ragazze-inn-rggylz
- **Google Maps:** https://maps.google.com/?cid=11754058309729669561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-ragazze-bomporto.it.html

### 27. Hotel Rosso Frizzante
- **id:** `33429b21-6055-439c-8f1f-51458ddc6d54`
- **source:** onboarding
- **slug:** `hotel-rosso-frizzante-bomporto`
- **città:** Bomporto
- **indirizzo:** Via Falcone e Borsellino, 66, 41030 Sorbara MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosso-frizzante-bomporto
- **sito:** http://www.rossofrizzante.it/
- **Google Maps:** https://maps.google.com/?cid=16263862706989154138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosso-frizzante-bomporto.it.html

### 28. Villa Zaira
- **id:** `08f60430-ccd3-4bcd-be7d-3a78c9676e3a`
- **source:** onboarding
- **slug:** `villa-zaira-bomporto`
- **città:** Bomporto
- **indirizzo:** Via Ravarino Carpi, 154, 41030 Sorbara MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-zaira-bomporto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12814344762007246142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-zaira-bomporto.it.html

### 29. B&B Mare Montagna.
- **id:** `4337e61d-cf53-4336-864b-a79c7317a023`
- **source:** onboarding
- **slug:** `b-b-mare-montagna-bonarcado`
- **città:** Bonarcado
- **indirizzo:** Via Antonio Gramsci, 1, 09070 Bonarcado OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mare-montagna-bonarcado
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5209866810178417857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mare-montagna-bonarcado.it.html

### 30. Mare Lughente
- **id:** `f09ae0d5-7a35-4630-8f46-f6974766c14a`
- **source:** onboarding
- **slug:** `mare-lughente-bonarcado`
- **città:** Bonarcado
- **indirizzo:** Via dei Tamerici, 31, 09073 S'Archittu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mare-lughente-bonarcado
- **sito:** http://www.marelughente.com/
- **Google Maps:** https://maps.google.com/?cid=8636647381908366967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mare-lughente-bonarcado.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
