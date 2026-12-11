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

## Batch 170 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Casa Orter
- **id:** `63df6d8a-1e72-45a5-ac52-d1e9d7f78e1c`
- **source:** onboarding
- **slug:** `albergo-casa-orter-bicinicco`
- **città:** Bicinicco
- **indirizzo:** Via della Stazione, 13, 33050 Risano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-casa-orter-bicinicco
- **sito:** http://www.casaorter.it/
- **Google Maps:** https://maps.google.com/?cid=1033634790132922682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-casa-orter-bicinicco.it.html

### 2. B&B casa di Giò
- **id:** `d6f0b620-b5c2-4f6c-a66d-892f94677aac`
- **source:** onboarding
- **slug:** `b-b-casa-di-gio-bicinicco`
- **città:** Bicinicco
- **indirizzo:** Via Bolzano, 10, 33048 San Giovanni al Natisone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-gio-bicinicco
- **sito:** http://casadigiobb.it/
- **Google Maps:** https://maps.google.com/?cid=15074919576441308757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-gio-bicinicco.it.html

### 3. B&B Corte Alfier di Alfier Andrea & Francesco
- **id:** `7fc7ef80-1d9c-484a-b581-ad760c1d3436`
- **source:** onboarding
- **slug:** `b-b-corte-alfier-di-alfier-andrea-francesco-bicinicco`
- **città:** Bicinicco
- **indirizzo:** Frazione di, Via Pozzuolo, 2, 33050 Lavariano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-alfier-di-alfier-andrea-francesco-bicinicco
- **sito:** http://www.cortealfier.com/
- **Google Maps:** https://maps.google.com/?cid=6751126267082083595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-alfier-di-alfier-andrea-francesco-bicinicco.it.html

### 4. Villa di Tissano
- **id:** `decbe3c0-0f10-4e80-b072-8ea8963582cb`
- **source:** onboarding
- **slug:** `villa-di-tissano-bicinicco`
- **città:** Bicinicco
- **indirizzo:** Piazza Caimo, 4, 33050 Santa Maria la Longa UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-tissano-bicinicco
- **sito:** http://www.villatissano.com/
- **Google Maps:** https://maps.google.com/?cid=9325799578354479094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-tissano-bicinicco.it.html

### 5. BED & BREAKFAST SUL PONTE - GRAVINA IN PUGLIA
- **id:** `dbf8f34e-f162-4b1e-884c-9a950c37cffc`
- **source:** onboarding
- **slug:** `bed-breakfast-sul-ponte-gravina-in-puglia-bidon`
- **città:** Bidonò
- **indirizzo:** Via Fontana la Stella, 59, 70024 Gravina in Puglia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sul-ponte-gravina-in-puglia-bidon
- **sito:** https://bebsulponte.it/
- **Google Maps:** https://maps.google.com/?cid=3826072443618845906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sul-ponte-gravina-in-puglia-bidon.it.html

### 6. Affittacamere con Camere di Charme
- **id:** `73b7ba61-3617-4334-b6f6-910e3f9c507d`
- **source:** onboarding
- **slug:** `affittacamere-con-camere-di-charme-biella`
- **città:** Biella
- **indirizzo:** Via Santuario d'Oropa, 364, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-con-camere-di-charme-biella
- **sito:** https://lnx.unafranca.it/
- **Google Maps:** https://maps.google.com/?cid=17852001796547326069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-con-camere-di-charme-biella.it.html

### 7. Agorà Palace Hotel
- **id:** `0f36c82f-ce6b-43cb-ba57-825a92d6b925`
- **source:** onboarding
- **slug:** `agora-palace-hotel-biella`
- **città:** Biella
- **indirizzo:** Via Alfonso Lamarmora, 13A, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agora-palace-hotel-biella
- **sito:** http://www.agorapalace.com/
- **Google Maps:** https://maps.google.com/?cid=3172493170727494115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agora-palace-hotel-biella.it.html

### 8. Augustus hotel
- **id:** `6b88bc42-2e22-4c4d-a8b0-a1f8c70fe33b`
- **source:** onboarding
- **slug:** `augustus-hotel-biella`
- **città:** Biella
- **indirizzo:** Via Orfanotrofio, 6, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/augustus-hotel-biella
- **sito:** http://www.augustus.it/
- **Google Maps:** https://maps.google.com/?cid=10106581622775216253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/augustus-hotel-biella.it.html

### 9. B&B Alpaca Biella
- **id:** `877a3ec5-cfad-4faa-8967-0bd1cf9cde88`
- **source:** onboarding
- **slug:** `b-b-alpaca-biella-biella`
- **città:** Biella
- **indirizzo:** Via Azario, 2, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alpaca-biella-biella
- **sito:** https://eden3000.wixsite.com/b-b-alpaca-biella
- **Google Maps:** https://maps.google.com/?cid=13456753061811207971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alpaca-biella-biella.it.html

### 10. B&B Casa di Lia
- **id:** `2d4ff918-b83e-4394-98c8-a2f5b0e8f9fe`
- **source:** onboarding
- **slug:** `b-b-casa-di-lia-carisio`
- **città:** Biella
- **indirizzo:** Via Guido Mentegazzi, 28, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-lia-carisio
- **sito:** http://www.bebcasadilia.it/
- **Google Maps:** https://maps.google.com/?cid=2394065004705059585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-lia-carisio.it.html

### 11. b&b Cascina Belsito Guest House
- **id:** `e22b5c81-8128-40ca-bb58-c6ad1ec1c7c3`
- **source:** onboarding
- **slug:** `b-b-cascina-belsito-guest-house-biella`
- **città:** Biella
- **indirizzo:** Via Bel Sito, 7, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-belsito-guest-house-biella
- **sito:** http://www.bookingbelsito.info/
- **Google Maps:** https://maps.google.com/?cid=18190195209787907198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-belsito-guest-house-biella.it.html

### 12. B&B Del Piazzo
- **id:** `7a496430-1d82-4a38-a42e-9b197ef19766`
- **source:** onboarding
- **slug:** `b-b-del-piazzo-biella`
- **città:** Biella
- **indirizzo:** Corso del Piazzo, 14, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-piazzo-biella
- **sito:** http://www.bbdelpiazzo.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=11783147584275998379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-piazzo-biella.it.html

### 13. B&B Il Cortile
- **id:** `2949ddad-bbb4-40ab-a946-0512d066bcc8`
- **source:** onboarding
- **slug:** `b-b-il-cortile-ailoche`
- **città:** Biella
- **indirizzo:** Via Pietro Bora, 22, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cortile-ailoche
- **sito:** https://www.bbilcortile.it/
- **Google Maps:** https://maps.google.com/?cid=97402422687654993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cortile-ailoche.it.html

### 14. B&B Sans égal
- **id:** `9b3a4f62-4139-4293-a83d-dd59065406ab`
- **source:** onboarding
- **slug:** `b-b-sans-egal-biella`
- **città:** Biella
- **indirizzo:** Str. dei Campi, 14, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sans-egal-biella
- **sito:** https://amandastraveltips.com/sans-egal-biella-italy
- **Google Maps:** https://maps.google.com/?cid=11713535302880357052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sans-egal-biella.it.html

### 15. Hotel Agata
- **id:** `81d86723-4c50-4fdb-b6b9-02098e37c8f9`
- **source:** onboarding
- **slug:** `hotel-agata-biella`
- **città:** Biella
- **indirizzo:** Str. alla Fornace, 6/A, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agata-biella
- **sito:** http://lnx.hotelagata.it/wp/language/it/camere/
- **Google Maps:** https://maps.google.com/?cid=15016818639515985170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agata-biella.it.html

### 16. Hotel Astoria
- **id:** `c8d4cdd2-8c5d-4167-82ef-1263e5ba796c`
- **source:** onboarding
- **slug:** `hotel-astoria-biella`
- **città:** Biella
- **indirizzo:** Viale Roma, 09, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-biella
- **sito:** http://hotelastoriabiella.com/
- **Google Maps:** https://maps.google.com/?cid=16955481432247161220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-biella.it.html

### 17. Hotel Bugella
- **id:** `27b48387-4e05-4e6a-8ce5-dd348e8f41fc`
- **source:** onboarding
- **slug:** `hotel-bugella-biella`
- **città:** Biella
- **indirizzo:** Via S. Giuseppe Cottolengo, 65, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bugella-biella
- **sito:** http://www.hotelbugella.it/
- **Google Maps:** https://maps.google.com/?cid=11120137476365506792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bugella-biella.it.html

### 18. Hotel Europa
- **id:** `bf46b83b-8616-45a8-8c17-2a4886f09af5`
- **source:** onboarding
- **slug:** `hotel-europa-biella`
- **città:** Biella
- **indirizzo:** Corso Europa, 7/D, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-biella
- **sito:** http://www.hoteleuropa-bi.com/
- **Google Maps:** https://maps.google.com/?cid=5050633867869376374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-biella.it.html

### 19. Hotel Michelangelo
- **id:** `bc3d9f5d-e288-4691-9fef-8b881c9643ae`
- **source:** onboarding
- **slug:** `hotel-michelangelo-biella`
- **città:** Biella
- **indirizzo:** Piazza Adua, 5, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-michelangelo-biella
- **sito:** https://www.hotelmichelangelo.com/
- **Google Maps:** https://maps.google.com/?cid=462556973569955296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-michelangelo-biella.it.html

### 20. Hotel Repubblica 55
- **id:** `e9242e50-f8e1-4a06-b00c-eb2368ca25c4`
- **source:** onboarding
- **slug:** `hotel-repubblica-55-biella`
- **città:** Biella
- **indirizzo:** Via della Repubblica, Via Dante Alighieri, 55, 13900 Biella BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-repubblica-55-biella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15163355030524583665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-repubblica-55-biella.it.html

### 21. Apartment Suite Oasi Verde
- **id:** `ddee78ed-e613-48a9-bfb4-f71c46ec16b7`
- **source:** onboarding
- **slug:** `apartment-suite-oasi-verde-bienno`
- **città:** Bienno
- **indirizzo:** Via dei Tornanti, 4, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apartment-suite-oasi-verde-bienno
- **sito:** https://www.oasi-verde-apartment-suite-prestine.com/
- **Google Maps:** https://maps.google.com/?cid=17947342730853278908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apartment-suite-oasi-verde-bienno.it.html

### 22. B & B La Mela
- **id:** `b07d1761-76d1-4d13-a067-e07f2d9e3f92`
- **source:** onboarding
- **slug:** `b-b-la-mela-bienno`
- **città:** Bienno
- **indirizzo:** Via Grimaldi, 10, 25047 Bessimo Superiore BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mela-bienno
- **sito:** http://www.lamelabeb.it/
- **Google Maps:** https://maps.google.com/?cid=11699914704257720156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mela-bienno.it.html

### 23. B&B a la Ria
- **id:** `35f9d405-028b-42c3-9feb-95acac40d7cd`
- **source:** onboarding
- **slug:** `b-b-a-la-ria-bienno`
- **città:** Bienno
- **indirizzo:** Via Ripa, 117, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-la-ria-bienno
- **sito:** http://www.bbalaria.it/
- **Google Maps:** https://maps.google.com/?cid=956618067544038204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-la-ria-bienno.it.html

### 24. B&B I Viandanti
- **id:** `f40274ed-1a8f-4454-9f61-cc9ec5e4bf7a`
- **source:** onboarding
- **slug:** `b-b-i-viandanti-bienno`
- **città:** Bienno
- **indirizzo:** Via Vanzolino, 13/C, 25052 Piamborno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-viandanti-bienno
- **sito:** http://www.bbiviandanti.it/
- **Google Maps:** https://maps.google.com/?cid=16585732519156427654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-viandanti-bienno.it.html

### 25. Eremo di Bienno
- **id:** `a7b19e5a-dd61-402b-9ee6-c83f57816b36`
- **source:** onboarding
- **slug:** `eremo-di-bienno-bienno`
- **città:** Bienno
- **indirizzo:** Via San Pietro, 11, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eremo-di-bienno-bienno
- **sito:** https://www.eremobienno.it/
- **Google Maps:** https://maps.google.com/?cid=12903078462232913770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eremo-di-bienno-bienno.it.html

### 26. Hotel Ristorante Oasi Verde
- **id:** `e5994177-6edd-4e20-85c8-353793de883a`
- **source:** onboarding
- **slug:** `hotel-ristorante-oasi-verde-bienno`
- **città:** Bienno
- **indirizzo:** Via dei Tornanti, 4, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-oasi-verde-bienno
- **sito:** http://www.hoteloasiverde.it/?utm_source=GoogleMyBusiness&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7167406611855503929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-oasi-verde-bienno.it.html

### 27. I Camuni
- **id:** `bc56cd2c-2834-4507-842f-c21e6bab2091`
- **source:** onboarding
- **slug:** `i-camuni-bienno`
- **città:** Bienno
- **indirizzo:** Via San Rocco, 7, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-camuni-bienno
- **sito:** http://www.camuni.it/
- **Google Maps:** https://maps.google.com/?cid=4277618856196179104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-camuni-bienno.it.html

### 28. Pasticceria Caffetteria Bed and Breakfast Quadretto
- **id:** `d5a15dcd-660f-485f-a95b-e840b45f1873`
- **source:** onboarding
- **slug:** `pasticceria-caffetteria-bed-and-breakfast-quadre-bienno`
- **città:** Bienno
- **indirizzo:** Via Contrizio, 32, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pasticceria-caffetteria-bed-and-breakfast-quadre-bienno
- **sito:** http://www.quadrettobienno.it/
- **Google Maps:** https://maps.google.com/?cid=9629872063670422752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pasticceria-caffetteria-bed-and-breakfast-quadre-bienno.it.html

### 29. Quader nidi nel verde
- **id:** `fa27b75e-1575-47ed-85aa-1821a878eec9`
- **source:** onboarding
- **slug:** `quader-nidi-nel-verde-bienno`
- **città:** Bienno
- **indirizzo:** Via Quadro, 25040 Bienno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quader-nidi-nel-verde-bienno
- **sito:** https://www.quader.it/
- **Google Maps:** https://maps.google.com/?cid=6360206138231026302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quader-nidi-nel-verde-bienno.it.html

### 30. Agriturismo Blum
- **id:** `b9952616-8922-41d3-8ba1-9b88316a8ccf`
- **source:** onboarding
- **slug:** `agriturismo-blum-bieno`
- **città:** Bieno
- **indirizzo:** Strada degli Scondani, 8, 38059 Strigno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-blum-bieno
- **sito:** http://www.agriturblum.com/
- **Google Maps:** https://maps.google.com/?cid=14072837033549069750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-blum-bieno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
