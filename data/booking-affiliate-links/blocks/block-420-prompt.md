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

## Batch 420 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villaggio La Feluca
- **id:** `8019debd-d0a6-4155-9075-61832e0a351a`
- **source:** onboarding
- **slug:** `villaggio-la-feluca-isca-sullo-ionio`
- **città:** Isca sullo Ionio
- **indirizzo:** Contrada Rugo, 88060 Isca sullo Ionio CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-la-feluca-isca-sullo-ionio
- **sito:** https://www.villaggiolafeluca.com/
- **Google Maps:** https://maps.google.com/?cid=12133338009075979818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-la-feluca-isca-sullo-ionio.it.html

### 2. Agriturismo Prataccio
- **id:** `d74514fa-47c9-420a-bef4-ea7bdbfd118b`
- **source:** onboarding
- **slug:** `agriturismo-prataccio-arlena-di-castro`
- **città:** Ischia
- **indirizzo:** SP Lamone, 36, 01010 Ischia di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-prataccio-arlena-di-castro
- **sito:** http://www.agriturismoprataccio.it/
- **Google Maps:** https://maps.google.com/?cid=13774988349382792463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-prataccio-arlena-di-castro.it.html

### 3. B&B La Piazzetta
- **id:** `6943cddb-3710-4df8-88e1-999348d9e644`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-ischia`
- **città:** Ischia
- **indirizzo:** Corso Vittoria Colonna, 122/1° Piano, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-ischia
- **sito:** https://www.bblapiazzettaischia.it/
- **Google Maps:** https://maps.google.com/?cid=5900167869349216441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-ischia.it.html

### 4. Bed and Breakfast Ischia Villa al Porto
- **id:** `7992df7c-d756-4a72-a3d3-a11021c89ae8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ischia-villa-al-porto-ischia`
- **città:** Ischia
- **indirizzo:** Via Iasolino, 146B, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ischia-villa-al-porto-ischia
- **sito:** https://www.villaalporto.it/
- **Google Maps:** https://maps.google.com/?cid=16674394240288851313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ischia-villa-al-porto-ischia.it.html

### 5. Black Market Hotel
- **id:** `4b1b2355-705d-4793-aadf-8bc3892f47dd`
- **source:** onboarding
- **slug:** `black-market-hotel-ischia`
- **città:** Ischia
- **indirizzo:** Via Baldassarre Cossa, 48, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/black-market-hotel-ischia
- **sito:** http://www.blackmarkethotel.com/
- **Google Maps:** https://maps.google.com/?cid=16368743141755689183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/black-market-hotel-ischia.it.html

### 6. Blu D’Alia Exclusive Rooms
- **id:** `32c31963-3d73-467e-835f-4af5761f72ba`
- **source:** onboarding
- **slug:** `blu-d-alia-exclusive-rooms-ischia`
- **città:** Ischia
- **indirizzo:** Via Michele Mazzella, 82, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-d-alia-exclusive-rooms-ischia
- **sito:** http://www.bludalia.it/
- **Google Maps:** https://maps.google.com/?cid=17555494021409616635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-d-alia-exclusive-rooms-ischia.it.html

### 7. Grand Hotel Ischia & Lido - Aurum Hotels
- **id:** `d0cfaa78-7df5-4a3a-8d7d-36bd53af3b8f`
- **source:** onboarding
- **slug:** `grand-hotel-ischia-lido-aurum-hotels-ischia`
- **città:** Ischia
- **indirizzo:** Via Emanuele Gianturco, 33, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-ischia-lido-aurum-hotels-ischia
- **sito:** http://www.aurumhotels.it/grand-hotel-ischia-lido-ischia-campania/dati-hotel.html
- **Google Maps:** https://maps.google.com/?cid=16035941631936845587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-ischia-lido-aurum-hotels-ischia.it.html

### 8. Hotel Annabelle Ischia
- **id:** `df6b1c60-547d-4e10-9bff-83c9266fea18`
- **source:** onboarding
- **slug:** `hotel-annabelle-ischia-ischia`
- **città:** Ischia
- **indirizzo:** Via Federico Variopinto, 6, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-annabelle-ischia-ischia
- **sito:** https://www.annabelle.it/
- **Google Maps:** https://maps.google.com/?cid=10936345640576015106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-annabelle-ischia-ischia.it.html

### 9. Hotel Atlantic
- **id:** `c13a2ba5-cde0-4107-b3be-704609d7791b`
- **source:** onboarding
- **slug:** `hotel-atlantic-ischia`
- **città:** Ischia
- **indirizzo:** Via Leonardo Mazzella, 40, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantic-ischia
- **sito:** https://www.albergoatlantic.it/
- **Google Maps:** https://maps.google.com/?cid=13369358922308014201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantic-ischia.it.html

### 10. Hotel Europa
- **id:** `089c6570-126e-4890-94d9-274624f4fb3e`
- **source:** onboarding
- **slug:** `hotel-europa-ischia`
- **città:** Ischia
- **indirizzo:** Via Antonio Sogliuzzo, 25, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-ischia
- **sito:** http://www.hoteleuropaischia.it/
- **Google Maps:** https://maps.google.com/?cid=13238982784706301514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-ischia.it.html

### 11. Hotel Myage
- **id:** `35cdef32-d06b-47d2-9ac2-809596055149`
- **source:** onboarding
- **slug:** `hotel-myage-ischia`
- **città:** Ischia
- **indirizzo:** Via Castiglione, 70, 80074 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-myage-ischia
- **sito:** http://www.hotelmyage.it/
- **Google Maps:** https://maps.google.com/?cid=17163827232084626539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-myage-ischia.it.html

### 12. Hotel Ristorante Da Maria
- **id:** `155b693b-1279-47ff-831a-b5068055f54a`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-maria-ischia`
- **città:** Ischia
- **indirizzo:** Via Cartaromana, 79, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-maria-ischia
- **sito:** http://www.albergodamaria.it/
- **Google Maps:** https://maps.google.com/?cid=14349697933954968101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-maria-ischia.it.html

### 13. Hotel Rivamare
- **id:** `82d737e3-9c69-417d-908d-6fc6f15b8f83`
- **source:** onboarding
- **slug:** `hotel-rivamare-ischia`
- **città:** Ischia
- **indirizzo:** Via Enea, 26, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rivamare-ischia
- **sito:** http://www.rivamareischia.it/
- **Google Maps:** https://maps.google.com/?cid=4593751775320684063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rivamare-ischia.it.html

### 14. Hotel Villa Cecilia
- **id:** `bee8aaf7-e0d9-483b-b1db-34254d4d0068`
- **source:** onboarding
- **slug:** `hotel-villa-cecilia-ischia`
- **città:** Ischia
- **indirizzo:** Via Vincenzo, Traversa Mirabella, 36, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-cecilia-ischia
- **sito:** http://www.villaceciliaischia.it/
- **Google Maps:** https://maps.google.com/?cid=7993565235462601466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-cecilia-ischia.it.html

### 15. Liferooms
- **id:** `f1837283-563d-4bae-8d10-189400422576`
- **source:** onboarding
- **slug:** `liferooms-ischia`
- **città:** Ischia
- **indirizzo:** Corso Vittoria Colonna, 212, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liferooms-ischia
- **sito:** https://www.liferooms.it/
- **Google Maps:** https://maps.google.com/?cid=16495884150740346950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liferooms-ischia.it.html

### 16. Relais Bijoux Bed and Breakfast - Isola d'Ischia
- **id:** `41b2954b-8998-447a-b5d4-1da348293464`
- **source:** onboarding
- **slug:** `relais-bijoux-bed-and-breakfast-isola-d-ischia-ischia`
- **città:** Ischia
- **indirizzo:** Via Pendio di Lapillo, 1b, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-bijoux-bed-and-breakfast-isola-d-ischia-ischia
- **sito:** http://www.relaisbijouxischia.it/
- **Google Maps:** https://maps.google.com/?cid=7324069369209252447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-bijoux-bed-and-breakfast-isola-d-ischia-ischia.it.html

### 17. Villa Bina Sea Hotel
- **id:** `b2b75274-c98d-4191-a9dd-2aedb57d5ec1`
- **source:** onboarding
- **slug:** `villa-bina-sea-hotel-ischia`
- **città:** Ischia
- **indirizzo:** Via Succhivo, 55, 80081 Sant'Angelo NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bina-sea-hotel-ischia
- **sito:** http://www.villabinaischia.it/
- **Google Maps:** https://maps.google.com/?cid=16671158533417205334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bina-sea-hotel-ischia.it.html

### 18. Villa Lieta
- **id:** `34bc9102-64d9-4c99-82db-86dce93a7e1f`
- **source:** onboarding
- **slug:** `villa-lieta-ischia`
- **città:** Ischia
- **indirizzo:** Via Luigi Mazzella, 25, 80077 Ischia NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lieta-ischia
- **sito:** http://www.villalieta.it/
- **Google Maps:** https://maps.google.com/?cid=9575888127085704018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lieta-ischia.it.html

### 19. Agriturismo dai Nonni
- **id:** `07cd3368-4ec8-4298-b0ab-612204c05888`
- **source:** onboarding
- **slug:** `agriturismo-dai-nonni-ischitella`
- **città:** Ischitella
- **indirizzo:** Contrada Montegrande snc, 71010 Ischitella FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dai-nonni-ischitella
- **sito:** https://agriturismodainonni.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=9884005204764227798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dai-nonni-ischitella.it.html

### 20. Bed&Breakfast "Belvedere"
- **id:** `2e63081a-aa15-4ab4-8946-03c774affc40`
- **source:** onboarding
- **slug:** `bed-breakfast-belvedere-ischitella`
- **città:** Ischitella
- **indirizzo:** Contrada Belvedere, Snc, primo piano, 71010 Ischitella FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-belvedere-ischitella
- **sito:** https://www.ctbelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=1407272892883099807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-belvedere-ischitella.it.html

### 21. Albergo Rosa S.N.C. Di Sina Michele E C
- **id:** `f9c81a0c-6798-4c87-9b17-c4383cc4f3de`
- **source:** onboarding
- **slug:** `albergo-rosa-s-n-c-di-sina-michele-e-c-iseo`
- **città:** Iseo
- **indirizzo:** Via Roma, 47, 25049 Iseo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rosa-s-n-c-di-sina-michele-e-c-iseo
- **sito:** https://albergorosasncdisinamicheleec.eatbu.com/?lang=it
- **Google Maps:** https://maps.google.com/?cid=7470311431971773597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rosa-s-n-c-di-sina-michele-e-c-iseo.it.html

### 22. Antica Dimora Isernia
- **id:** `4c657e01-2668-4058-ac64-c9c6c473d830`
- **source:** onboarding
- **slug:** `antica-dimora-isernia-isernia`
- **città:** Isernia
- **indirizzo:** Corso Marcelli, 185/191, 86170 Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-isernia-isernia
- **sito:** http://www.anticadimoraisernia.com/
- **Google Maps:** https://maps.google.com/?cid=6435237031220046684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-isernia-isernia.it.html

### 23. B&B SoleLuna
- **id:** `f13bf52c-2555-48de-8251-c6c5a9fa3ab5`
- **source:** onboarding
- **slug:** `b-b-soleluna-isernia`
- **città:** Isernia
- **indirizzo:** IS, Via Ramiera Vecchia, 23, 86170 Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-soleluna-isernia
- **sito:** https://beb.it/solelunaisernia
- **Google Maps:** https://maps.google.com/?cid=16516339168059207068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-soleluna-isernia.it.html

### 24. B&B Villa Maria Paola Isernia
- **id:** `98d68c20-48be-4cc8-8b46-0a113ed57df4`
- **source:** onboarding
- **slug:** `b-b-villa-maria-paola-isernia-isernia`
- **città:** Isernia
- **indirizzo:** Contrada Pezzelle, Via Colle Roseto, 10, 86170 Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-maria-paola-isernia-isernia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6610226699455580779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-maria-paola-isernia-isernia.it.html

### 25. Grand Hotel Europa Isernia
- **id:** `269431a1-caab-4250-acca-87930f7580bb`
- **source:** onboarding
- **slug:** `grand-hotel-europa-isernia-isernia`
- **città:** Isernia
- **indirizzo:** Viale dei Pentri, 76, 86170 Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-europa-isernia-isernia
- **sito:** http://www.grandhotel-europa.it/
- **Google Maps:** https://maps.google.com/?cid=16796858098314171374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-europa-isernia-isernia.it.html

### 26. Residenza Marcelli
- **id:** `fe6b2166-43e8-41ea-a9da-469dd3bb4983`
- **source:** onboarding
- **slug:** `residenza-marcelli-isernia`
- **città:** Isernia
- **indirizzo:** Corso Marcelli, 300, 86170 Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-marcelli-isernia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16145566986117949964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-marcelli-isernia.it.html

### 27. Hotel Cardellino
- **id:** `4f176dc6-e089-44d4-b9d6-71814db321d2`
- **source:** onboarding
- **slug:** `hotel-cardellino-isili`
- **città:** Isili
- **indirizzo:** Via Dante Alighieri, 36, 09056 Isili CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cardellino-isili
- **sito:** https://www.hotelcardellinoisili.com/
- **Google Maps:** https://maps.google.com/?cid=13054925735340073266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cardellino-isili.it.html

### 28. Is Coronas affittacamere
- **id:** `82302242-96e3-40b8-b2c5-8d3e804ed16f`
- **source:** onboarding
- **slug:** `is-coronas-affittacamere-assolo`
- **città:** Isili
- **indirizzo:** Piazza Costituzione, 4, 09056 Isili CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/is-coronas-affittacamere-assolo
- **sito:** https://iscoronas.it/
- **Google Maps:** https://maps.google.com/?cid=7059918461401232508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/is-coronas-affittacamere-assolo.it.html

### 29. A casa del Nonno
- **id:** `6bd5fbe4-4ebb-4410-96fc-2b444a64bd0b`
- **source:** onboarding
- **slug:** `a-casa-del-nonno-isnello`
- **città:** Isnello
- **indirizzo:** Via 4 Novembre, 23/primo piano, 90010 Isnello PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-del-nonno-isnello
- **sito:** http://acasadelnonnoisnello.com.es/
- **Google Maps:** https://maps.google.com/?cid=4070357269263479172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-del-nonno-isnello.it.html

### 30. Piano Torre Park Hotel
- **id:** `cd64e787-d9f7-43cb-94f8-3ea12f99172b`
- **source:** onboarding
- **slug:** `piano-torre-park-hotel-isnello`
- **città:** Isnello
- **indirizzo:** Contrada Piano Torre, 90010 Isnello PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piano-torre-park-hotel-isnello
- **sito:** https://piano-torre-park-hotel.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=17732027481328752144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piano-torre-park-hotel-isnello.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
