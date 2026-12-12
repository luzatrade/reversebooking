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

## Batch 220 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Le Camelie
- **id:** `15cf91fd-54cf-4cc6-ae1d-f1e796c376b5`
- **source:** onboarding
- **slug:** `b-b-le-camelie-brissago-valtravaglia`
- **città:** Brissago-Valtravaglia
- **indirizzo:** Via XXV Aprile, 2, 21030 Brissago-Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camelie-brissago-valtravaglia
- **sito:** http://www.bblecamelie.it/
- **Google Maps:** https://maps.google.com/?cid=3756714346754764739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camelie-brissago-valtravaglia.it.html

### 2. Bed & Breakfast "La Casa del Borgo"
- **id:** `1707213d-a294-446a-8557-b378f5b8e177`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-del-borgo-brissago-valtravaglia`
- **città:** Brissago-Valtravaglia
- **indirizzo:** Via Basso, 10\D, 21030 Brissago-Valtravaglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-del-borgo-brissago-valtravaglia
- **sito:** https://beb.it/lacasadelborgo
- **Google Maps:** https://maps.google.com/?cid=15772980260904703084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-del-borgo-brissago-valtravaglia.it.html

### 3. Affittacamere Le Clocher du Mont Blanc
- **id:** `e866f437-9273-4572-b364-c20ecd404525`
- **source:** onboarding
- **slug:** `affittacamere-le-clocher-du-mont-blanc-brissogne`
- **città:** Brissogne
- **indirizzo:** Località Pallù, 140, 11020 Brissogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-clocher-du-mont-blanc-brissogne
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1047286380398771839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-clocher-du-mont-blanc-brissogne.it.html

### 4. Chambres d'Amis • L'Antico Fienile
- **id:** `51be9cff-864d-40e6-bbb7-0572eae082f3`
- **source:** onboarding
- **slug:** `chambres-d-amis-l-antico-fienile-brissogne`
- **città:** Brissogne
- **indirizzo:** Frazione Bondina, 11020 Brissogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chambres-d-amis-l-antico-fienile-brissogne
- **sito:** http://www.chambresdamis.eu/
- **Google Maps:** https://maps.google.com/?cid=18343962939285531271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chambres-d-amis-l-antico-fienile-brissogne.it.html

### 5. Hotel Biancaneve
- **id:** `91a5092a-5d22-4f0a-a778-f8c533c0ddb1`
- **source:** onboarding
- **slug:** `hotel-biancaneve-brissogne`
- **città:** Brissogne
- **indirizzo:** Frazione Neyran Dessus, 70, 11020 Brissogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-biancaneve-brissogne
- **sito:** http://www.hotelvalledaosta.com/
- **Google Maps:** https://maps.google.com/?cid=14838393473921901893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-biancaneve-brissogne.it.html

### 6. Lo Stambecco Bianco B&B - Camere immerse nella natura vicino piste da sci
- **id:** `c6ef81fc-16d2-4786-9f59-8adc54f27221`
- **source:** onboarding
- **slug:** `lo-stambecco-bianco-b-b-camere-immerse-nella-nat-brissogne`
- **città:** Brissogne
- **indirizzo:** Frazione Grand-Brissogne 72, 11020 Brissogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-stambecco-bianco-b-b-camere-immerse-nella-nat-brissogne
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13836900686532355172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-stambecco-bianco-b-b-camere-immerse-nella-nat-brissogne.it.html

### 7. Clementina B&B
- **id:** `346d22fd-97e6-41e3-8508-c2cb34c49530`
- **source:** onboarding
- **slug:** `clementina-b-b-brittoli`
- **città:** Brittoli
- **indirizzo:** Via Santa Maria, 2, 65010 Brittoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clementina-b-b-brittoli
- **sito:** http://clementina-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=9645324408758942560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clementina-b-b-brittoli.it.html

### 8. 1711 - Luxury Guest House
- **id:** `6f27bdb5-49d5-42ae-8939-cdffc79508bc`
- **source:** onboarding
- **slug:** `1711-luxury-guest-house-brivio`
- **città:** Brivio
- **indirizzo:** Via Fontana, 5, 23885 Arlate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1711-luxury-guest-house-brivio
- **sito:** https://1711.it/
- **Google Maps:** https://maps.google.com/?cid=1074513357642220636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1711-luxury-guest-house-brivio.it.html

### 9. Agriturismo Deviscio B&B
- **id:** `140eaf55-1fe8-4af3-9f96-4be81fce30cf`
- **source:** onboarding
- **slug:** `agriturismo-deviscio-b-b-brivio`
- **città:** Brivio
- **indirizzo:** 23900 Deviscio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-deviscio-b-b-brivio
- **sito:** https://www.deviscio.it/
- **Google Maps:** https://maps.google.com/?cid=968257712640699928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-deviscio-b-b-brivio.it.html

### 10. B&b nina-o
- **id:** `da514dd3-a291-4143-a86a-c0ee049621af`
- **source:** onboarding
- **slug:** `b-b-nina-o-brivio`
- **città:** Brivio
- **indirizzo:** Via ignazio cantu, 2, 23883 Brivio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nina-o-brivio
- **sito:** http://www.nina-o.com/
- **Google Maps:** https://maps.google.com/?cid=1227556400017509301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nina-o-brivio.it.html

### 11. Casetta Canosse
- **id:** `0690d49b-e778-474c-8069-1ea361152fb0`
- **source:** onboarding
- **slug:** `casetta-canosse-brivio`
- **città:** Brivio
- **indirizzo:** Frazione, Via Canosse, 16, 23883 Brivio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casetta-canosse-brivio
- **sito:** http://www.casettacanosse.it/
- **Google Maps:** https://maps.google.com/?cid=2249571507850318419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casetta-canosse-brivio.it.html

### 12. Hotel La Sosta
- **id:** `e703b462-88bf-4246-ad78-58de81be0084`
- **source:** onboarding
- **slug:** `hotel-la-sosta-brivio`
- **città:** Brivio
- **indirizzo:** Via Amatore Sciesa, 7, 24034 Sosta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-sosta-brivio
- **sito:** https://tripit.cyou/sosta-retreat-vlnlcc
- **Google Maps:** https://maps.google.com/?cid=15494417247880439704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-sosta-brivio.it.html

### 13. Ristorante Hotel La Sosta
- **id:** `5f056fcc-939d-4cdc-aebe-a6c04184f28d`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-sosta-brivio`
- **città:** Brivio
- **indirizzo:** Via Amatore Sciesa, 3, 24034 Sosta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-sosta-brivio
- **sito:** http://www.ristorantelasosta.it/
- **Google Maps:** https://maps.google.com/?cid=14406747775599815377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-sosta-brivio.it.html

### 14. Hotel Sirio Life
- **id:** `92e7687e-5759-47d6-b0ba-775fe9630bf4`
- **source:** onboarding
- **slug:** `hotel-sirio-life-brogliano`
- **città:** Brogliano
- **indirizzo:** Via Belvedere, 1, 36070 Selva VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sirio-life-brogliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12493265459184089097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sirio-life-brogliano.it.html

### 15. Locanda Perinella
- **id:** `1d236175-c72d-4fbf-a1c7-fd37117ab4bc`
- **source:** onboarding
- **slug:** `locanda-perinella-brogliano`
- **città:** Brogliano
- **indirizzo:** Via Bregonza, 19, 36070 Brogliano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-perinella-brogliano
- **sito:** http://locandaperinella.it/
- **Google Maps:** https://maps.google.com/?cid=2523996716731041378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-perinella-brogliano.it.html

### 16. B&B Iside
- **id:** `add86b17-31d9-498b-902e-b2c25c8ac573`
- **source:** onboarding
- **slug:** `b-b-iside-brognaturo`
- **città:** Brognaturo
- **indirizzo:** Via Alcide De Gasperi, 47, 88060 Montepaone Lido CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-iside-brognaturo
- **sito:** http://www.bbmontepaone.it/
- **Google Maps:** https://maps.google.com/?cid=8169702955031765471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-iside-brognaturo.it.html

### 17. B&B La Santera
- **id:** `80e7efe4-310d-4225-a3ef-29f59b82c67e`
- **source:** onboarding
- **slug:** `b-b-la-santera-brognaturo`
- **città:** Brognaturo
- **indirizzo:** Via Sandro Pertini, 8, 88060 Marina di Davoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-santera-brognaturo
- **sito:** http://www.beblasantera.it/
- **Google Maps:** https://maps.google.com/?cid=2259771945463137547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-santera-brognaturo.it.html

### 18. FRA.TAS. Agriturismo Belvedere
- **id:** `65d2598d-573a-4b5b-9ad8-4304773dbb8f`
- **source:** onboarding
- **slug:** `fra-tas-agriturismo-belvedere-brognaturo`
- **città:** Brognaturo
- **indirizzo:** Contrada Forgevecchie, 89822 Brognaturo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fra-tas-agriturismo-belvedere-brognaturo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13731719249145387704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fra-tas-agriturismo-belvedere-brognaturo.it.html

### 19. Agriturismo "Il Sole"
- **id:** `f7f68641-7f26-4e97-a0f7-45ab6390a0b8`
- **source:** onboarding
- **slug:** `agriturismo-il-sole-brolo`
- **città:** Brolo
- **indirizzo:** Contrada Scarapulli, 5, 98060 Sant'Angelo di Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-sole-brolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7112933675634739820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-sole-brolo.it.html

### 20. Albergo la Scogliera
- **id:** `b6002e83-94c5-4c72-a216-8aeeef344973`
- **source:** onboarding
- **slug:** `albergo-la-scogliera-brolo`
- **città:** Brolo
- **indirizzo:** Via del Popolo, 5, 98060 Gliaca ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-scogliera-brolo
- **sito:** http://www.lascoglierahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=18105223875418598402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-scogliera-brolo.it.html

### 21. El Concept Room
- **id:** `3df9fc0f-9396-45b2-b150-14694aa2e8ee`
- **source:** onboarding
- **slug:** `el-concept-room-brolo`
- **città:** Brolo
- **indirizzo:** Via Luigi Pirandello, 1, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/el-concept-room-brolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3938185747808385506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/el-concept-room-brolo.it.html

### 22. Five Rooms Brolo
- **id:** `3acc6fe6-1b54-4a58-9ab3-4a3d08740ea6`
- **source:** onboarding
- **slug:** `five-rooms-brolo-brolo`
- **città:** Brolo
- **indirizzo:** Via Alcide de Gasperi, 34, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/five-rooms-brolo-brolo
- **sito:** http://www.fiveroomsbrolo.it/
- **Google Maps:** https://maps.google.com/?cid=15909186895746435828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/five-rooms-brolo-brolo.it.html

### 23. Hotel Il Gattopardo
- **id:** `9e34f484-f9ae-4546-9063-67e814ef1e98`
- **source:** onboarding
- **slug:** `hotel-il-gattopardo-brolo`
- **città:** Brolo
- **indirizzo:** Via Marina, 69, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-gattopardo-brolo
- **sito:** http://www.gattopardobrolo.it/
- **Google Maps:** https://maps.google.com/?cid=2118361174672933568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-gattopardo-brolo.it.html

### 24. Le Vele Residence&Pool
- **id:** `fc8652d5-50df-4dec-94c0-63e536e68874`
- **source:** onboarding
- **slug:** `le-vele-residence-pool-brolo`
- **città:** Brolo
- **indirizzo:** Via Santa Barbara, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vele-residence-pool-brolo
- **sito:** https://le-vele-resort.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=9875449221579117193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vele-residence-pool-brolo.it.html

### 25. Residence Bianca Lancia Brolo
- **id:** `7b25939d-7bb8-456a-84e4-f873a0dfd4a7`
- **source:** onboarding
- **slug:** `residence-bianca-lancia-brolo-brolo`
- **città:** Brolo
- **indirizzo:** Via Onorevole A. Germanà, 27, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-bianca-lancia-brolo-brolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10538897879662445279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-bianca-lancia-brolo-brolo.it.html

### 26. Villaggio La Cicala (Fuoriluogo s.a.s)
- **id:** `688d1d6e-786f-4bc1-8e22-f6977a8ace00`
- **source:** onboarding
- **slug:** `villaggio-la-cicala-fuoriluogo-s-a-s-brolo`
- **città:** Brolo
- **indirizzo:** Via Lungomare Ammiraglio Luigi Rizzo, 17, 98061 Brolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-la-cicala-fuoriluogo-s-a-s-brolo
- **sito:** https://luxeit.cyou/villaggio-cicala-fuoriluogo-k1v1mc
- **Google Maps:** https://maps.google.com/?cid=12748768201658292713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-la-cicala-fuoriluogo-s-a-s-brolo.it.html

### 27. Agricamping La Meyra
- **id:** `da4eaaf4-3266-48f4-8f30-aa1aba4547f2`
- **source:** onboarding
- **slug:** `agricamping-la-meyra-brondello`
- **città:** Brondello
- **indirizzo:** Meira Gian Flip 19, 44.5187414122097, 7.375720693055697, 12020 Lemma CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricamping-la-meyra-brondello
- **sito:** https://www.agricampinglameyra.it/
- **Google Maps:** https://maps.google.com/?cid=691042651117925641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricamping-la-meyra-brondello.it.html

### 28. B&B La Torre
- **id:** `549fa5d3-2057-4337-a779-788bb7e70899`
- **source:** onboarding
- **slug:** `b-b-la-torre-brondello`
- **città:** Brondello
- **indirizzo:** Via Villa, 35/A, 12030 Brondello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-brondello
- **sito:** https://www.lemozioneprendeforma.it/
- **Google Maps:** https://maps.google.com/?cid=7801493111904915252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-brondello.it.html

### 29. IO SONO FIOR DI LOTO - B&B
- **id:** `e2a01ea2-7e0e-495c-8b9f-80fa62638bd3`
- **source:** onboarding
- **slug:** `io-sono-fior-di-loto-b-b-brondello`
- **città:** Brondello
- **indirizzo:** Via dei Gossi, 21, 12022 San Chiaffredo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/io-sono-fior-di-loto-b-b-brondello
- **sito:** https://www.iosono-fiordiloto.it/
- **Google Maps:** https://maps.google.com/?cid=15768952804711971983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/io-sono-fior-di-loto-b-b-brondello.it.html

### 30. M-Hotel Don Carlo
- **id:** `45a04989-c67a-4451-9553-e19471466b1c`
- **source:** onboarding
- **slug:** `m-hotel-don-carlo-broni`
- **città:** Broni
- **indirizzo:** Strada Bronese, SP617, 37, 27043 Broni PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-hotel-don-carlo-broni
- **sito:** https://www.mhoteldoncarlo.com/
- **Google Maps:** https://maps.google.com/?cid=9290701241395172386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-hotel-don-carlo-broni.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
