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

## Batch 137 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Al Caseificio
- **id:** `0de83791-88f2-4232-83c7-584f3827e8d8`
- **source:** onboarding
- **slug:** `b-b-al-caseificio-barghe`
- **città:** Barghe
- **indirizzo:** Via Nazionale, 70, 25070 Barghe BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-caseificio-barghe
- **sito:** https://roomsit.cyou/al-caseificio-2lz6bp
- **Google Maps:** https://maps.google.com/?cid=1242897487300336769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-caseificio-barghe.it.html

### 2. B&B La Gemma
- **id:** `182bb037-7868-4daf-b7fe-31bce7193173`
- **source:** onboarding
- **slug:** `b-b-la-gemma-barghe`
- **città:** Barghe
- **indirizzo:** Via Gardesana, 116, 25077 Roè Volciano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-gemma-barghe
- **sito:** https://www.lagemmadelgarda.it/
- **Google Maps:** https://maps.google.com/?cid=4805564701319867548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-gemma-barghe.it.html

### 3. B&B Settesette6
- **id:** `231a201c-1808-44a3-9d24-33653fd36548`
- **source:** onboarding
- **slug:** `b-b-settesette6-barghe`
- **città:** Barghe
- **indirizzo:** Via Fossane, 15, 25070 Barghe BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-settesette6-barghe
- **sito:** https://settesette6.it/
- **Google Maps:** https://maps.google.com/?cid=8519166474615246249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-settesette6-barghe.it.html

### 4. Affitta camere B&B Due Cuori - Suite
- **id:** `dd9ca57d-67d8-488c-b4a9-68b2b78bdb29`
- **source:** onboarding
- **slug:** `affitta-camere-b-b-due-cuori-suite-al`
- **città:** Bari
- **indirizzo:** Via di Ceglie del Campo Monte Grappa, 46, 70129 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-b-b-due-cuori-suite-al
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13193075541654233141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-b-b-due-cuori-suite-al.it.html

### 5. Airport Rooms Bari
- **id:** `1277d107-537d-42d0-86cb-87f5c6dac506`
- **source:** onboarding
- **slug:** `airport-rooms-bari-bari`
- **città:** Bari
- **indirizzo:** Viale Gabriele d'Annunzio, 19A, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airport-rooms-bari-bari
- **sito:** https://www.airportroomsbari.it/it
- **Google Maps:** https://maps.google.com/?cid=15756696033811024996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airport-rooms-bari-bari.it.html

### 6. B&B Amelì
- **id:** `29b9b562-d7dd-444b-ae70-935ff0f36e34`
- **source:** onboarding
- **slug:** `b-b-ameli-bari`
- **città:** Bari
- **indirizzo:** Via Albert Einstein, 41, 70124 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ameli-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16097300861289617880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ameli-bari.it.html

### 7. B&B AnnaVi
- **id:** `00769bea-aaad-4043-8ea3-8c2c88b06f0d`
- **source:** onboarding
- **slug:** `b-b-annavi-bari`
- **città:** Bari
- **indirizzo:** Via Alfredo Spilotros, 10, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-annavi-bari
- **sito:** https://www.bookitalyhotels.com/en/hotel/annavi.html
- **Google Maps:** https://maps.google.com/?cid=12048513138761624743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-annavi-bari.it.html

### 8. b&b bari
- **id:** `bb09d806-4b74-4929-87fd-58ed71944d5f`
- **source:** onboarding
- **slug:** `b-b-bari-bari`
- **città:** Bari
- **indirizzo:** Via Domenico Nicolai, 278, 70123 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bari-bari
- **sito:** https://aurisa.4wp.it/instant-booking/entire-apartment/
- **Google Maps:** https://maps.google.com/?cid=11526332892819948348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bari-bari.it.html

### 9. B&B Giuseppe & Greta
- **id:** `d11d918a-9a15-4579-86f4-577327f23c5e`
- **source:** onboarding
- **slug:** `b-b-giuseppe-greta-bari`
- **città:** Bari
- **indirizzo:** Via Spalato, 28, 70121 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giuseppe-greta-bari
- **sito:** https://www.hotelsitalo.com/b-b-giuseppe-greta/
- **Google Maps:** https://maps.google.com/?cid=3545156770288002313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giuseppe-greta-bari.it.html

### 10. B&B HOTEL Bari Rondò
- **id:** `1de860aa-dcf3-4089-af02-02bb96a135ae`
- **source:** onboarding
- **slug:** `b-b-hotel-bari-rondo-bari`
- **città:** Bari
- **indirizzo:** Corso Alcide de Gasperi, 308, 70125 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-bari-rondo-bari
- **sito:** https://www.hotel-bb.com/it/hotel/bari-rondo?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=13032348284071664447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-bari-rondo-bari.it.html

### 11. B&b L' Antico Forno
- **id:** `51221688-69bc-477e-91d2-e4391e02c404`
- **source:** onboarding
- **slug:** `b-b-l-antico-forno-bari`
- **città:** Bari
- **indirizzo:** Str. Corte Spirito Santo, 10, 70122 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-antico-forno-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6335510366345718189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-antico-forno-bari.it.html

### 12. B&B La Casa Particular
- **id:** `9cd8e723-7268-4043-a4be-ef6f51522988`
- **source:** onboarding
- **slug:** `b-b-la-casa-particular-bari`
- **città:** Bari
- **indirizzo:** Via Nazionale, 9/b3, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-particular-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10073685890382506316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-particular-bari.it.html

### 13. B&B La perla
- **id:** `ea79de0a-39d5-4662-8704-fdd5626b659a`
- **source:** onboarding
- **slug:** `b-b-la-perla-bari`
- **città:** Bari
- **indirizzo:** Via Giuseppe Lembo, 6, 70127 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-perla-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10324947011658148374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-perla-bari.it.html

### 14. B&B MIRAGE
- **id:** `d1f4458c-31f9-4f62-97f0-8b879b97a4e6`
- **source:** onboarding
- **slug:** `b-b-mirage-bari`
- **città:** Bari
- **indirizzo:** Via Bitritto, 128/bis, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mirage-bari
- **sito:** http://www.bbmirage.it/
- **Google Maps:** https://maps.google.com/?cid=5365009293991470412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mirage-bari.it.html

### 15. B&B Residenza Piazza Moro
- **id:** `f17a5fed-fb53-49bb-a8ee-e323517ac616`
- **source:** onboarding
- **slug:** `b-b-residenza-piazza-moro-bari`
- **città:** Bari
- **indirizzo:** Piazza Aldo Moro, 8, 70122 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-piazza-moro-bari
- **sito:** https://www.bookitalyhotels.com/en/hotel/residenza-piazza-moro.html
- **Google Maps:** https://maps.google.com/?cid=1010628138486771659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-piazza-moro-bari.it.html

### 16. BARI 102 B&B
- **id:** `5420a2d3-cb99-46c6-bf45-129042f0d425`
- **source:** onboarding
- **slug:** `bari-102-b-b-bari`
- **città:** Bari
- **indirizzo:** Via Andrea da Bari, 102, 70121 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bari-102-b-b-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=108846236063182288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bari-102-b-b-bari.it.html

### 17. BARI ROOMS - Imbriani 15 - Best price guarantee
- **id:** `d2291a4b-e443-446f-b13e-2fee2a66160e`
- **source:** onboarding
- **slug:** `bari-rooms-imbriani-15-best-price-guarantee-bari`
- **città:** Bari
- **indirizzo:** Via Matteo Renato Imbriani, 15, 70121 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bari-rooms-imbriani-15-best-price-guarantee-bari
- **sito:** https://barirooms.it/affittacamere-imbriani-15/
- **Google Maps:** https://maps.google.com/?cid=4449875541432273532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bari-rooms-imbriani-15-best-price-guarantee-bari.it.html

### 18. Bed & Breakfast Santa Fara Residence
- **id:** `5c0b1fa2-677d-4675-8675-06c4a04af13e`
- **source:** onboarding
- **slug:** `bed-breakfast-santa-fara-residence-bari`
- **città:** Bari
- **indirizzo:** Via Bitritto, 100d, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-santa-fara-residence-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3065139319917207657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-santa-fara-residence-bari.it.html

### 19. Bed and Breakfast Il Civico 2
- **id:** `01b5b5b7-a341-41a1-9815-eb2547d8d3dc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-civico-2-basic`
- **città:** Bari
- **indirizzo:** Via Monte S. Michele, 2, 70128 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-civico-2-basic
- **sito:** http://www.bbilcivico2.com/
- **Google Maps:** https://maps.google.com/?cid=11836678058234867186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-civico-2-basic.it.html

### 20. Bed and Breakfast Palese
- **id:** `61fb8960-2bc5-4054-9be0-64f0a4964c0a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-palese-bari`
- **città:** Bari
- **indirizzo:** Via Giovanni Bellardi, 21, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-palese-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17684003694167981186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-palese-bari.it.html

### 21. Bed And Breakfast Villa del Mar
- **id:** `1812d2b9-1570-4036-a73c-3cee0ca3b0e2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-del-mar-bari`
- **città:** Bari
- **indirizzo:** Via Napoli, 378T, 70132 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-del-mar-bari
- **sito:** http://www.villadelmar.it/
- **Google Maps:** https://maps.google.com/?cid=3583260579358309420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-del-mar-bari.it.html

### 22. BellHome
- **id:** `1a360424-7fd5-4223-ada6-890ff0447691`
- **source:** onboarding
- **slug:** `bellhome-bari`
- **città:** Bari
- **indirizzo:** Via Argiro, 33, 70122 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellhome-bari
- **sito:** http://www.bellhome.it/
- **Google Maps:** https://maps.google.com/?cid=2481260982311669506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellhome-bari.it.html

### 23. Biscardi Hotel
- **id:** `00084f4b-f7e0-4d88-8d91-bf262484e370`
- **source:** onboarding
- **slug:** `biscardi-hotel-bari`
- **città:** Bari
- **indirizzo:** Via Guglielmo Oberdan, 62, 70126 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/biscardi-hotel-bari
- **sito:** https://biscardihotel.it/
- **Google Maps:** https://maps.google.com/?cid=2090775012155430185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/biscardi-hotel-bari.it.html

### 24. BOSTON HOTEL BARI
- **id:** `3d54119a-2ea4-4571-aa17-c3e0fb7f928a`
- **source:** onboarding
- **slug:** `boston-hotel-bari-bari`
- **città:** Bari
- **indirizzo:** Via Niccolò Piccinni, 155, 70122 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boston-hotel-bari-bari
- **sito:** http://www.bostonbari.it/
- **Google Maps:** https://maps.google.com/?cid=8483006880431459109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boston-hotel-bari-bari.it.html

### 25. Bra Hotel Bari
- **id:** `4241e7b9-f752-4521-8e56-6c8b35fb0e75`
- **source:** onboarding
- **slug:** `bra-hotel-bari-bari`
- **città:** Bari
- **indirizzo:** Via Abate Giacinto Gimma, 35, 70122 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bra-hotel-bari-bari
- **sito:** https://brahotel.com/
- **Google Maps:** https://maps.google.com/?cid=14727242798517265762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bra-hotel-bari-bari.it.html

### 26. Campione 5
- **id:** `245981d9-a5c2-4363-90c9-304b64a2b703`
- **source:** onboarding
- **slug:** `campione-5-campione-d-italia`
- **città:** Bari
- **indirizzo:** Via Francesco Campione, 5, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campione-5-campione-d-italia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8191157872376571756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campione-5-campione-d-italia.it.html

### 27. CasaRA
- **id:** `dd354735-f85a-49c8-9fbc-97ef00fbcbdc`
- **source:** onboarding
- **slug:** `casara-bari`
- **città:** Bari
- **indirizzo:** Via Gian Giuseppe Carulli, 15, 70121 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casara-bari
- **sito:** https://www.casarabari.it/
- **Google Maps:** https://maps.google.com/?cid=6812500997594708822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casara-bari.it.html

### 28. Comeacasatua
- **id:** `6d85501e-0feb-4acf-97e5-4868944d642f`
- **source:** onboarding
- **slug:** `comeacasatua-basic`
- **città:** Bari
- **indirizzo:** Str. Torre Tresca, 22, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/comeacasatua-basic
- **sito:** https://www.booking.com/hotel/it/comeacasatua.it.html?aid=2323143&no_rooms=1&group_adults=2
- **Google Maps:** https://maps.google.com/?cid=18109504167129271364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/comeacasatua-basic.it.html

### 29. Harmony House
- **id:** `2f7a1a14-6c10-4dff-99db-7aff94a74979`
- **source:** onboarding
- **slug:** `harmony-house-bari`
- **città:** Bari
- **indirizzo:** Via dei Mille, 163, 70126 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/harmony-house-bari
- **sito:** https://www.harmonyhousebari.com/
- **Google Maps:** https://maps.google.com/?cid=29372459773947016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/harmony-house-bari.it.html

### 30. Hotel Adria
- **id:** `2e39efcf-d756-464b-b8fb-7b201c1c3e67`
- **source:** onboarding
- **slug:** `hotel-adria-adria-5`
- **città:** Bari
- **indirizzo:** Via Luigi Zuppetta, 10, 70121 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-adria-5
- **sito:** https://www.hoteladriabari.com/
- **Google Maps:** https://maps.google.com/?cid=11094377375513175862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-adria-5.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
