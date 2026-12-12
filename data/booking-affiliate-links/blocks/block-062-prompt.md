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

## Batch 062 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Le Anfore B&B Anacapri
- **id:** `d8709822-da59-459d-9601-7f9bf8a22a2f`
- **source:** onboarding
- **slug:** `casa-le-anfore-b-b-anacapri-anacapri`
- **città:** Anacapri
- **indirizzo:** Str. Faro di Carena, 15, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-le-anfore-b-b-anacapri-anacapri
- **sito:** https://web.facebook.com/profile.php?id=100094486245626&locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=9704176194624164340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-le-anfore-b-b-anacapri-anacapri.it.html

### 2. Casa Mariantonia
- **id:** `4e1d0acb-62b9-4506-9e75-5c386fd8f0fb`
- **source:** onboarding
- **slug:** `casa-mariantonia-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Giuseppe Orlandi, 180, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mariantonia-anacapri
- **sito:** http://www.casamariantonia.com/
- **Google Maps:** https://maps.google.com/?cid=7032530676657345700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mariantonia-anacapri.it.html

### 3. Da Gelsomina - Ristorante
- **id:** `6e16e9c6-615f-46cb-a68d-f39c55594a92`
- **source:** onboarding
- **slug:** `da-gelsomina-ristorante-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Migliara, 72, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-gelsomina-ristorante-anacapri
- **sito:** http://www.dagelsomina.com/
- **Google Maps:** https://maps.google.com/?cid=8753650511328616794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-gelsomina-ristorante-anacapri.it.html

### 4. Hotel Bellavista Anacapri
- **id:** `d34f9b68-d5ad-495e-b25a-6f440f4aff86`
- **source:** onboarding
- **slug:** `hotel-bellavista-anacapri-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Giuseppe Orlandi, 10, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-anacapri-anacapri
- **sito:** http://www.bellavistacapri.com/
- **Google Maps:** https://maps.google.com/?cid=5866461003037531290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-anacapri-anacapri.it.html

### 5. Hotel Caesar Augustus
- **id:** `8e5eb652-357e-4dbb-812e-449044cb6e4c`
- **source:** onboarding
- **slug:** `hotel-caesar-augustus-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Giuseppe Orlandi, 4, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caesar-augustus-anacapri
- **sito:** http://www.caesar-augustus.com/
- **Google Maps:** https://maps.google.com/?cid=17116939787789198119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caesar-augustus-anacapri.it.html

### 6. Hotel il Girasole Capri
- **id:** `70822089-3499-4589-bf37-76d582140e44`
- **source:** onboarding
- **slug:** `hotel-il-girasole-capri-capri`
- **città:** Anacapri
- **indirizzo:** Via Rio Linciano, 47, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-girasole-capri-capri
- **sito:** http://www.ilgirasole.com/
- **Google Maps:** https://maps.google.com/?cid=17192330570412978166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-girasole-capri-capri.it.html

### 7. Il Carrubo Capri
- **id:** `0c25550c-8f54-43ca-ac7e-641b3ee92487`
- **source:** onboarding
- **slug:** `il-carrubo-capri-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Damecuta, 21, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-carrubo-capri-anacapri
- **sito:** https://www.ilcarrubocapri.com/
- **Google Maps:** https://maps.google.com/?cid=8189878287936160471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-carrubo-capri-anacapri.it.html

### 8. iltruciolosuite
- **id:** `df6ab687-5bf4-4af8-84bb-4ad84908b2d1`
- **source:** onboarding
- **slug:** `iltruciolosuite-anacapri`
- **città:** Anacapri
- **indirizzo:** Traversa I Carlo Ferraro, 12/12A, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iltruciolosuite-anacapri
- **sito:** http://www.iltruciolobbsuite.com/
- **Google Maps:** https://maps.google.com/?cid=3420338338110570130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iltruciolosuite-anacapri.it.html

### 9. La Cicas
- **id:** `150b82a8-a120-4675-a6d5-c8a07dbab439`
- **source:** onboarding
- **slug:** `la-cicas-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Vigna, 60, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cicas-anacapri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=459391218539528430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cicas-anacapri.it.html

### 10. La Draghina B&B Capri Island
- **id:** `313fb9dd-b1cd-4e17-921f-31d50cc8d4dc`
- **source:** onboarding
- **slug:** `la-draghina-b-b-capri-island-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Tuoro, 57, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-draghina-b-b-capri-island-anacapri
- **sito:** http://www.ladraghina.it/
- **Google Maps:** https://maps.google.com/?cid=2454097125789136896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-draghina-b-b-capri-island-anacapri.it.html

### 11. La Minucciola
- **id:** `ccf9fa33-0ce9-4fc3-9afb-0a91e29d3cfc`
- **source:** onboarding
- **slug:** `la-minucciola-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Rio Caprile, 32, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-minucciola-anacapri
- **sito:** https://laminucciolacapri.it/
- **Google Maps:** https://maps.google.com/?cid=1900539887964467289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-minucciola-anacapri.it.html

### 12. La Romantique Anacapri
- **id:** `72f00db2-a559-42e2-815e-71567b5c401b`
- **source:** onboarding
- **slug:** `la-romantique-anacapri-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Catena, 41, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-romantique-anacapri-anacapri
- **sito:** https://www.laromantique.it/
- **Google Maps:** https://maps.google.com/?cid=10201678988542020600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-romantique-anacapri-anacapri.it.html

### 13. Villa Mimosa Anacapri
- **id:** `65544376-39c3-4382-a7aa-ce8aa5e79729`
- **source:** onboarding
- **slug:** `villa-mimosa-anacapri-anacapri`
- **città:** Anacapri
- **indirizzo:** Str. Faro di Carena, 48/A, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mimosa-anacapri-anacapri
- **sito:** https://www.villamimosacapri.it/
- **Google Maps:** https://maps.google.com/?cid=12575932330301038568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mimosa-anacapri-anacapri.it.html

### 14. Villa Pollio Guest House
- **id:** `4b037a99-79ce-4433-89e4-ecb0d493f93f`
- **source:** onboarding
- **slug:** `villa-pollio-guest-house-capri`
- **città:** Anacapri
- **indirizzo:** Via Giuseppe Orlandi, 247, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pollio-guest-house-capri
- **sito:** http://www.villapolliocapri.com/
- **Google Maps:** https://maps.google.com/?cid=13955847993091029591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pollio-guest-house-capri.it.html

### 15. Agriturismo Giudici - Tenuta Vico Moricino
- **id:** `ce1db2b6-55d8-4222-9eb4-8e3b3271d747`
- **source:** onboarding
- **slug:** `agriturismo-giudici-tenuta-vico-moricino-anagni`
- **città:** Anagni
- **indirizzo:** km 5, Via Anticolana, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giudici-tenuta-vico-moricino-anagni
- **sito:** http://www.agriturismovico.it/
- **Google Maps:** https://maps.google.com/?cid=3640480423099291686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giudici-tenuta-vico-moricino-anagni.it.html

### 16. Albergo Ristorante Federico
- **id:** `8d72b8a1-1416-4ea6-aad2-11f28a1eb408`
- **source:** onboarding
- **slug:** `albergo-ristorante-federico-anagni`
- **città:** Anagni
- **indirizzo:** Via Anticolana, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-federico-anagni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9155798490163274869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-federico-anagni.it.html

### 17. Antica Dimora Palazzo Ciprani
- **id:** `0676f356-2a4e-4835-9ca4-1fd364f1d8b0`
- **source:** onboarding
- **slug:** `antica-dimora-palazzo-ciprani-anagni`
- **città:** Anagni
- **indirizzo:** Piazza Perfetti, 3, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-palazzo-ciprani-anagni
- **sito:** https://anticadimoraciprani.it/
- **Google Maps:** https://maps.google.com/?cid=3129257659834967348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-palazzo-ciprani-anagni.it.html

### 18. b&b centro storico
- **id:** `0df34c16-cccd-4e85-ab08-aed54d29b419`
- **source:** onboarding
- **slug:** `b-b-centro-storico-anagni`
- **città:** Anagni
- **indirizzo:** Vicolo Cocchetto, n20, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centro-storico-anagni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12470041493446569569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centro-storico-anagni.it.html

### 19. B&B Novecento
- **id:** `fcc38b4e-caf7-4045-9c6c-1fedb6758820`
- **source:** onboarding
- **slug:** `b-b-novecento-anagni`
- **città:** Anagni
- **indirizzo:** Viale Regina Margherita, 39, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-novecento-anagni
- **sito:** http://www.bbnovecentoanagni.com/
- **Google Maps:** https://maps.google.com/?cid=16189255962838928176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-novecento-anagni.it.html

### 20. Best Western Hotel Colaiaco
- **id:** `65a4732d-34ed-4ce1-af43-fad47ecfc258`
- **source:** onboarding
- **slug:** `best-western-hotel-colaiaco-acuto`
- **città:** Anagni
- **indirizzo:** Via Anticolana, 5, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-colaiaco-acuto
- **sito:** http://www.hotelcolaiaco.it/
- **Google Maps:** https://maps.google.com/?cid=860684724234625679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-colaiaco-acuto.it.html

### 21. Casale San Pietro
- **id:** `005cb2b7-853e-4ac6-92e2-a93f32da832f`
- **source:** onboarding
- **slug:** `casale-san-pietro-anagni`
- **città:** Anagni
- **indirizzo:** Vic. Le, Via Loiso Santa Giusta, 03012 San Filippo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-san-pietro-anagni
- **sito:** http://www.casalespietro.com/
- **Google Maps:** https://maps.google.com/?cid=1391733055229631954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-san-pietro-anagni.it.html

### 22. Dimora il Bacio B&B
- **id:** `576ec0e3-4995-4d6a-bcd3-c7ec63b6ec2d`
- **source:** onboarding
- **slug:** `dimora-il-bacio-b-b-anagni`
- **città:** Anagni
- **indirizzo:** Strada Vittorio Emanuele, 289, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-il-bacio-b-b-anagni
- **sito:** https://dimora-il-bacio-bb.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=7652431583293988208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-il-bacio-b-b-anagni.it.html

### 23. Hotel Anagni Le Rose
- **id:** `c1eb44c6-65d0-4757-bdc1-9a0cd305edf5`
- **source:** onboarding
- **slug:** `hotel-anagni-le-rose-anagni`
- **città:** Anagni
- **indirizzo:** Via Anticolana, km 0, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-anagni-le-rose-anagni
- **sito:** http://www.albergolerose.it/
- **Google Maps:** https://maps.google.com/?cid=15444050732831359452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-anagni-le-rose-anagni.it.html

### 24. Hotel Citta' dei Papi
- **id:** `ac53248f-2a6e-4bf0-b879-1c576d38ebbe`
- **source:** onboarding
- **slug:** `hotel-citta-dei-papi-anagni`
- **città:** Anagni
- **indirizzo:** Via di Fontana Sant'Angelo, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-citta-dei-papi-anagni
- **sito:** http://www.cittadeipapi.it/
- **Google Maps:** https://maps.google.com/?cid=4557873018228868804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-citta-dei-papi-anagni.it.html

### 25. Il Viaggiatore
- **id:** `f5545cb5-7bf9-41fe-b2c6-e1839157d073`
- **source:** onboarding
- **slug:** `il-viaggiatore-anagni`
- **città:** Anagni
- **indirizzo:** Strada Vittorio Emanuele, 34, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-viaggiatore-anagni
- **sito:** https://il-viaggiatore.wixsite.com/il-viaggiatore
- **Google Maps:** https://maps.google.com/?cid=13429163465182745188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-viaggiatore-anagni.it.html

### 26. La terrazza Anagni
- **id:** `baee0469-68ba-40eb-8a94-be0c02e1f9aa`
- **source:** onboarding
- **slug:** `la-terrazza-anagni-anagni`
- **città:** Anagni
- **indirizzo:** Via Nino Stoppani, 7, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-anagni-anagni
- **sito:** http://www.laterrazzaanagni.it/
- **Google Maps:** https://maps.google.com/?cid=10488451917772568323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-anagni-anagni.it.html

### 27. Le Stanze del Duomo
- **id:** `9b9b8b33-b04a-40fa-bccf-c312e154ae1a`
- **source:** onboarding
- **slug:** `le-stanze-del-duomo-anagni`
- **città:** Anagni
- **indirizzo:** Via Dante, 68, 03012 Anagni FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-del-duomo-anagni
- **sito:** http://www.lestanzedelduomo.com/
- **Google Maps:** https://maps.google.com/?cid=10502714879608651862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-del-duomo-anagni.it.html

### 28. B&B Bio-Melampo
- **id:** `48b5e6ed-f362-49d8-8313-a58778daaff2`
- **source:** onboarding
- **slug:** `b-b-bio-melampo-ancarano`
- **città:** Ancarano
- **indirizzo:** Str. Vicinale Casette, 19, 64010 Ancarano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bio-melampo-ancarano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14188215933313766724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bio-melampo-ancarano.it.html

### 29. Fly b&b
- **id:** `6f7ce626-a67f-47cf-8b30-0f381d035aaf`
- **source:** onboarding
- **slug:** `fly-b-b-ancarano`
- **città:** Ancarano
- **indirizzo:** Via A. De Gasperi, 6, 64010 Ancarano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fly-b-b-ancarano
- **sito:** https://www.flybedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=5008278146974999154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fly-b-b-ancarano.it.html

### 30. Hotel Ristorante Pizzeria Tramonto
- **id:** `ff3b3013-dbbd-4100-adee-be4c3e44f779`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-tramonto-ancarano`
- **città:** Ancarano
- **indirizzo:** Contrada Madonna della Carità, 45, 64010 Ancarano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-tramonto-ancarano
- **sito:** https://www.hotelristorantetramonto.com/
- **Google Maps:** https://maps.google.com/?cid=18067281215969701110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-tramonto-ancarano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
