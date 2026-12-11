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

## Batch 428 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast DONNA TERESA Guest House Lecce
- **id:** `8030d4fc-fe9b-4ea4-9bad-49986a040dfa`
- **source:** onboarding
- **slug:** `bed-breakfast-donna-teresa-guest-house-lecce-lecce`
- **città:** Lecce
- **indirizzo:** Via Giuseppe Libertini, 41, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-donna-teresa-guest-house-lecce-lecce
- **sito:** https://www.donnateresabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=2423474071527883355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-donna-teresa-guest-house-lecce-lecce.it.html

### 2. Bed and Breakfast Lecce - B&B Aranceto
- **id:** `227ad80a-7943-4230-bca1-b87540c59a31`
- **source:** onboarding
- **slug:** `bed-and-breakfast-lecce-b-b-aranceto-lecce`
- **città:** Lecce
- **indirizzo:** Corte della Torre dei Carretti, 7, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-lecce-b-b-aranceto-lecce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2052206957833346168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-lecce-b-b-aranceto-lecce.it.html

### 3. BnB FICO - B&B - Bed&Breakfast
- **id:** `e7312546-b910-4b1f-993b-8598b4067e3b`
- **source:** onboarding
- **slug:** `bnb-fico-b-b-bed-breakfast-condr`
- **città:** Lecce
- **indirizzo:** Via de Jacobis, 30, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-fico-b-b-bed-breakfast-condr
- **sito:** https://www.bnbfico.com/
- **Google Maps:** https://maps.google.com/?cid=6255793160975044742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-fico-b-b-bed-breakfast-condr.it.html

### 4. Corte Dei Taralli B&B
- **id:** `f24c3eaa-1fe0-460f-9206-b22bed757e7d`
- **source:** onboarding
- **slug:** `corte-dei-taralli-b-b-frazzan`
- **città:** Lecce
- **indirizzo:** Corte dei Taralli, 1, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-taralli-b-b-frazzan
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16811108094010834584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-taralli-b-b-frazzan.it.html

### 5. Country House Borgo Fiore
- **id:** `5362af0c-d293-466b-bcb0-0c44c4c6f3a2`
- **source:** onboarding
- **slug:** `country-house-borgo-fiore-lecce`
- **città:** Lecce
- **indirizzo:** SS 7ter, 73015 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-borgo-fiore-lecce
- **sito:** https://country-house-borgo-flower.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=1336024408227435565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-borgo-fiore-lecce.it.html

### 6. Dimora dei Salentini B&B
- **id:** `08260dc3-52ca-4602-b823-7b7ce63c3c39`
- **source:** onboarding
- **slug:** `dimora-dei-salentini-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via di Casanello, 18, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-dei-salentini-b-b-condr
- **sito:** https://www.dimoradeisalentini.com/
- **Google Maps:** https://maps.google.com/?cid=11922415940808543762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-dei-salentini-b-b-condr.it.html

### 7. Dimora Donna Rita
- **id:** `b0ca2ae0-d4bf-4837-80e0-f2bd33a3482c`
- **source:** onboarding
- **slug:** `dimora-donna-rita-lecce`
- **città:** Lecce
- **indirizzo:** Via Francesco Perulli, 1, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-donna-rita-lecce
- **sito:** https://www.dimoradonnarita.it/
- **Google Maps:** https://maps.google.com/?cid=789768876494529544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-donna-rita-lecce.it.html

### 8. Dimora Vico dei Nohi B&B
- **id:** `4b2d2369-3a06-4c2b-92e6-4dbf4381029c`
- **source:** onboarding
- **slug:** `dimora-vico-dei-nohi-b-b-frazzan`
- **città:** Lecce
- **indirizzo:** Vico dei Nohi, 7, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-vico-dei-nohi-b-b-frazzan
- **sito:** https://www.hotelsitalic.com/dimora-vico-dei-nohi/
- **Google Maps:** https://maps.google.com/?cid=1657894320894177793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-vico-dei-nohi-b-b-frazzan.it.html

### 9. Distinto Suite & Rooms B&B
- **id:** `972f0cdc-86ba-4cca-acaf-214fa0653f0a`
- **source:** onboarding
- **slug:** `distinto-suite-rooms-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via G. Oberdan, 43, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/distinto-suite-rooms-b-b-condr
- **sito:** http://distintolecce.it/
- **Google Maps:** https://maps.google.com/?cid=5510607414307391625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/distinto-suite-rooms-b-b-condr.it.html

### 10. Don Nino B&B
- **id:** `5b9faf96-74b2-44c7-997e-5ca918d1c2d7`
- **source:** onboarding
- **slug:** `don-nino-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via Giovanni Camillo Palma, 65/A, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/don-nino-b-b-condr
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9523305015983676426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/don-nino-b-b-condr.it.html

### 11. Five Rooms - Dimore Centro Lecce
- **id:** `0d58b43a-e961-4c6f-b20f-2f2792214223`
- **source:** onboarding
- **slug:** `five-rooms-dimore-centro-lecce-condr`
- **città:** Lecce
- **indirizzo:** Via Francesco Casotti, 17, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/five-rooms-dimore-centro-lecce-condr
- **sito:** https://www.dimorecentrolecce.it/
- **Google Maps:** https://maps.google.com/?cid=2972284827159916824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/five-rooms-dimore-centro-lecce-condr.it.html

### 12. Hotel Aloisi
- **id:** `7026c7ae-7c01-4303-a09a-4941660adfbf`
- **source:** onboarding
- **slug:** `hotel-aloisi-lecce`
- **città:** Lecce
- **indirizzo:** Via Taranto, 297, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aloisi-lecce
- **sito:** https://www.hotelaloisi.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15301766780002489298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aloisi-lecce.it.html

### 13. Il Cortile Delle Esperidi B&B
- **id:** `50889d8d-e9c6-4ba3-aea9-d1e77ed8c519`
- **source:** onboarding
- **slug:** `il-cortile-delle-esperidi-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via g. Candido, 20, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-delle-esperidi-b-b-condr
- **sito:** http://www.ilcortiledelleesperidi.it/
- **Google Maps:** https://maps.google.com/?cid=10242836299648714301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-delle-esperidi-b-b-condr.it.html

### 14. La Bella Lecce B&B
- **id:** `8bea6aab-3025-430b-8e37-1d237cdf6df1`
- **source:** onboarding
- **slug:** `la-bella-lecce-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Antonio Galateo, 45, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bella-lecce-b-b-lecce
- **sito:** http://www.labellalecce.it/
- **Google Maps:** https://maps.google.com/?cid=6731680943840717003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bella-lecce-b-b-lecce.it.html

### 15. La Corte B&B
- **id:** `954378c3-246e-459c-934d-88fe043deb63`
- **source:** onboarding
- **slug:** `la-corte-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Roberto Caracciolo, 24, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-b-b-lecce
- **sito:** http://www.lacortebeb.it/
- **Google Maps:** https://maps.google.com/?cid=7441625562037515755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-b-b-lecce.it.html

### 16. La Dimora dei Professori DiffusHotel
- **id:** `3d469593-7306-4f68-b578-ff2cce30ae73`
- **source:** onboarding
- **slug:** `la-dimora-dei-professori-diffushotel-frazzan`
- **città:** Lecce
- **indirizzo:** Via Gioacchino Toma, 71, Via Gioacchino Toma, 65, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-dei-professori-diffushotel-frazzan
- **sito:** http://www.bbleccedimoraprofessori.ea29.com/
- **Google Maps:** https://maps.google.com/?cid=135537603538018774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-dei-professori-diffushotel-frazzan.it.html

### 17. Last Minute Rooms Lecce
- **id:** `7f34932e-4b79-4c53-92d8-6e2a7d96e18c`
- **source:** onboarding
- **slug:** `last-minute-rooms-lecce-lecce`
- **città:** Lecce
- **indirizzo:** Via Dalmazio Birago, 11c, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/last-minute-rooms-lecce-lecce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5071643291499682956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/last-minute-rooms-lecce-lecce.it.html

### 18. le camere di Amelie
- **id:** `ba56900f-811f-4684-90a2-82bf7ddccd40`
- **source:** onboarding
- **slug:** `le-camere-di-amelie-cesar`
- **città:** Lecce
- **indirizzo:** Via Corsica, 25, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-amelie-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6020481540869934799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-amelie-cesar.it.html

### 19. Lecce House B&B
- **id:** `eee4e39f-d382-4e09-93be-79899d5ddd06`
- **source:** onboarding
- **slug:** `lecce-house-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via Michele Saponaro, 9, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lecce-house-b-b-condr
- **sito:** http://www.leccehouse.it/
- **Google Maps:** https://maps.google.com/?cid=6238101869332461365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lecce-house-b-b-condr.it.html

### 20. LecceSalento B&B
- **id:** `5ba61471-6747-4a0a-a73d-e057aaa7c7c2`
- **source:** onboarding
- **slug:** `leccesalento-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via dei Mocenigo, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leccesalento-b-b-lecce
- **sito:** http://www.beb-leccesalento.com/
- **Google Maps:** https://maps.google.com/?cid=10877271502267744623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leccesalento-b-b-lecce.it.html

### 21. Lu Cuccuviu B&B
- **id:** `c2d420ea-7dfc-4ff1-b85d-b50abf33b01b`
- **source:** onboarding
- **slug:** `lu-cuccuviu-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via Filippo Corridoni, 7, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lu-cuccuviu-b-b-condr
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9256206344044788415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lu-cuccuviu-b-b-condr.it.html

### 22. Luxury B&B
- **id:** `b3a17cf3-97fb-42ac-a543-588721a4700e`
- **source:** onboarding
- **slug:** `luxury-b-b-frazzan`
- **città:** Lecce
- **indirizzo:** Via Archimede, 16, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-b-b-frazzan
- **sito:** http://www.bebluxurylecce.it/
- **Google Maps:** https://maps.google.com/?cid=13001851487925087548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-b-b-frazzan.it.html

### 23. Malia B&B
- **id:** `eb9af525-d639-410e-bc9f-3f22701707be`
- **source:** onboarding
- **slug:** `malia-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Guglielmo Paladini, 33, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malia-b-b-lecce
- **sito:** https://beb.it/malialecce
- **Google Maps:** https://maps.google.com/?cid=4815648141390537130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malia-b-b-lecce.it.html

### 24. Mesciu Cesare B&B
- **id:** `33e7a199-bb72-4117-8550-c3d203405213`
- **source:** onboarding
- **slug:** `mesciu-cesare-b-b-cesar`
- **città:** Lecce
- **indirizzo:** Via Martino Marinosci, 45, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mesciu-cesare-b-b-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10175511516480825750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mesciu-cesare-b-b-cesar.it.html

### 25. Nonna Jole B&B
- **id:** `a8bcd864-8187-40b2-8f1a-249b4bb29f02`
- **source:** onboarding
- **slug:** `nonna-jole-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Guglielmo Paladini, 26, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-jole-b-b-lecce
- **sito:** http://www.nonnaiole.it/
- **Google Maps:** https://maps.google.com/?cid=13682429522072645219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-jole-b-b-lecce.it.html

### 26. NovantaNove B&B
- **id:** `58e04417-3324-452a-8804-4a8cd9376566`
- **source:** onboarding
- **slug:** `novantanove-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via Giuseppe Zanardelli, 99, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novantanove-b-b-condr
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2893937337654343634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novantanove-b-b-condr.it.html

### 27. Palazzo Bignami B&B
- **id:** `70328849-fb84-4255-aac7-e933c9b1c8c8`
- **source:** onboarding
- **slug:** `palazzo-bignami-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Lombardia, 6, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bignami-b-b-lecce
- **sito:** http://www.palazzobignami.com/
- **Google Maps:** https://maps.google.com/?cid=9142530908923853500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bignami-b-b-lecce.it.html

### 28. Palazzo dei Dondoli B&B
- **id:** `726aa08f-26e9-41b0-85be-dfec37e65d9b`
- **source:** onboarding
- **slug:** `palazzo-dei-dondoli-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Alfonso Sozy Carafa, 20/A, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-dei-dondoli-b-b-lecce
- **sito:** http://www.palazzodeidondoli.it/
- **Google Maps:** https://maps.google.com/?cid=15232168066286312346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-dei-dondoli-b-b-lecce.it.html

### 29. Palazzo Lecce - Epoca Collection
- **id:** `46a74cd5-4795-4768-9de7-bf3dfe319f7f`
- **source:** onboarding
- **slug:** `palazzo-lecce-epoca-collection-lecce`
- **città:** Lecce
- **indirizzo:** Via Roberto Caracciolo, 22, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-lecce-epoca-collection-lecce
- **sito:** https://palazzolecce.epocacollection.com/
- **Google Maps:** https://maps.google.com/?cid=2846041188251061524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-lecce-epoca-collection-lecce.it.html

### 30. Palazzo Maresgallo Suites & Spa
- **id:** `cd41abda-0fc1-422d-bc97-e8ed01548ab4`
- **source:** onboarding
- **slug:** `palazzo-maresgallo-suites-spa-lecce`
- **città:** Lecce
- **indirizzo:** Via Guglielmo Paladini, 10, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-maresgallo-suites-spa-lecce
- **sito:** http://www.palazzomaresgallo.com/
- **Google Maps:** https://maps.google.com/?cid=9701375409673417528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-maresgallo-suites-spa-lecce.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
