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

## Batch 539 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Centrale Hotel RistoPizza Caffè
- **id:** `c4cd7b75-82bc-47aa-a40f-1952a2cb1df7`
- **source:** onboarding
- **slug:** `centrale-hotel-ristopizza-caffe-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Piazza Azuni, 6/7, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centrale-hotel-ristopizza-caffe-burcei
- **sito:** http://www.albergocentralequartu.it/index.htm
- **Google Maps:** https://maps.google.com/?cid=4348675168639472807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centrale-hotel-ristopizza-caffe-burcei.it.html

### 2. Hotel Califfo
- **id:** `9bc7ffb5-1bdf-41e5-8ca0-b20d508f4290`
- **source:** onboarding
- **slug:** `hotel-califfo-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Leonardo Da Vinci, 124, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-califfo-burcei
- **sito:** http://www.hotelcaliffo.com/
- **Google Maps:** https://maps.google.com/?cid=9251932929788744329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-califfo-burcei.it.html

### 3. Hotel Soleo
- **id:** `49a55be4-832e-4e21-b6f2-fedfcaf46680`
- **source:** onboarding
- **slug:** `hotel-soleo-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Firenze, 87, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-soleo-burcei
- **sito:** http://www.hotelsoleo.it/
- **Google Maps:** https://maps.google.com/?cid=8046570714954429154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-soleo-burcei.it.html

### 4. Il Locandiere - affittacamere - Cagliari
- **id:** `9f15794f-7e57-44fc-b3e9-8142afe20f3d`
- **source:** onboarding
- **slug:** `il-locandiere-affittacamere-cagliari-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via delle Fresie, 12 b, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-locandiere-affittacamere-cagliari-burcei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4874124471727256968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-locandiere-affittacamere-cagliari-burcei.it.html

### 5. Old Rooms
- **id:** `abc76946-2249-4936-91af-9fba2110a046`
- **source:** onboarding
- **slug:** `old-rooms-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Sicilia, 37, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/old-rooms-burcei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13988754074560272755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/old-rooms-burcei.it.html

### 6. Phi Hotel Sighientu
- **id:** `10ac0b39-6a42-4603-acc0-bc960dd5d046`
- **source:** onboarding
- **slug:** `phi-hotel-sighientu-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Serchio, 139, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-sighientu-burcei
- **sito:** https://www.phihotelsighientu.com/
- **Google Maps:** https://maps.google.com/?cid=13023620923621527793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-sighientu-burcei.it.html

### 7. Relax tra Mare e Monti-Affittacamere Quartu Sant Elena- vicino Cagliari Villasimius CIN:IT092051C2000P1677
- **id:** `215338c9-79d6-4dbe-9bd5-f87b68cd30fe`
- **source:** onboarding
- **slug:** `relax-tra-mare-e-monti-affittacamere-quartu-sant-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** via Niu Crobu, 44/44a, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-tra-mare-e-monti-affittacamere-quartu-sant-burcei
- **sito:** https://www.relax-tra-mare-e-monti.com/
- **Google Maps:** https://maps.google.com/?cid=14804833833701189249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-tra-mare-e-monti-affittacamere-quartu-sant-burcei.it.html

### 8. Spacebility Beach
- **id:** `a4442bdf-9a4a-4339-b9a3-b9b8f9dca5ce`
- **source:** onboarding
- **slug:** `spacebility-beach-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Neapolis, 12, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spacebility-beach-burcei
- **sito:** http://www.spacebility.com/
- **Google Maps:** https://maps.google.com/?cid=8043352125688782230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spacebility-beach-burcei.it.html

### 9. Villa Arya Holiday Rooms
- **id:** `ab2f2727-d8dc-4dd2-b446-c835bb50f825`
- **source:** onboarding
- **slug:** `villa-arya-holiday-rooms-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Versilia, 33, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-arya-holiday-rooms-burcei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1439141342022985230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-arya-holiday-rooms-burcei.it.html

### 10. I Ginepri Ristorante Hotel
- **id:** `67c5cd15-afa7-4ba8-8b27-6b2135a3fe91`
- **source:** onboarding
- **slug:** `i-ginepri-ristorante-hotel-burcei`
- **città:** Quartucciu
- **indirizzo:** SS 125 Orientale Sarda, 12, 09044 Quartucciu CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-ginepri-ristorante-hotel-burcei
- **sito:** http://www.iginepri.com/
- **Google Maps:** https://maps.google.com/?cid=3014870082091715695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-ginepri-ristorante-hotel-burcei.it.html

### 11. Albergo '900
- **id:** `82d1950b-eafa-499b-9a03-06bb79a860c6`
- **source:** onboarding
- **slug:** `albergo-900-quattordio`
- **città:** Quattordio
- **indirizzo:** Via Padana Est, 23, 15028 Quattordio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-900-quattordio
- **sito:** http://www.albergo900.it/
- **Google Maps:** https://maps.google.com/?cid=7107297110738911765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-900-quattordio.it.html

### 12. OttoQuadri
- **id:** `ef3b81ff-6cea-485d-8cf0-de3a5de050e1`
- **source:** onboarding
- **slug:** `ottoquadri-belveglio`
- **città:** Quattordio
- **indirizzo:** Via Tapparone, 1, 15028 Quattordio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ottoquadri-belveglio
- **sito:** http://www.ottoquadri.it/
- **Google Maps:** https://maps.google.com/?cid=7410386333250975257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ottoquadri-belveglio.it.html

### 13. Agriturismo La Vigna Dei Peri
- **id:** `b2cac9f0-6e9c-45c1-bc41-815bc3964c7d`
- **source:** onboarding
- **slug:** `agriturismo-la-vigna-dei-peri-quattro-castella`
- **città:** Quattro Castella
- **indirizzo:** Via Ancona, 10, 42020 Quattro Castella RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-vigna-dei-peri-quattro-castella
- **sito:** http://www.agriturismolavignadeiperi.it/
- **Google Maps:** https://maps.google.com/?cid=17079955562004436764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-vigna-dei-peri-quattro-castella.it.html

### 14. Bed and Breakfast Quattro Colli
- **id:** `5e648494-73ca-4dbe-af25-b48cf59eb35b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-quattro-colli-quattro-castella`
- **città:** Quattro Castella
- **indirizzo:** Via I. Lenin, 81, 42020 Quattro Castella RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-quattro-colli-quattro-castella
- **sito:** http://www.quattrocolli.it/
- **Google Maps:** https://maps.google.com/?cid=5057794787158879503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-quattro-colli-quattro-castella.it.html

### 15. Parco di Montebello
- **id:** `9ffc6f57-0631-46e6-aecc-73d4d507d113`
- **source:** onboarding
- **slug:** `parco-di-montebello-quattro-castella`
- **città:** Quattro Castella
- **indirizzo:** Via Fosse Ardeatine, 1, 42020 Quattro Castella RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-di-montebello-quattro-castella
- **sito:** http://www.parcodimontebello.it/
- **Google Maps:** https://maps.google.com/?cid=17885916938553432217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-di-montebello-quattro-castella.it.html

### 16. Relais Roncolo 1888, an SLH Hotel
- **id:** `6a8a5e82-b54c-473a-af5a-0e3215b43b4a`
- **source:** onboarding
- **slug:** `relais-roncolo-1888-an-slh-hotel-quattro-castella`
- **città:** Quattro Castella
- **indirizzo:** Tenuta di Roncolo (Venturini Baldini, Via Filippo Turati, 42, 42020 Quattro Castella RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-roncolo-1888-an-slh-hotel-quattro-castella
- **sito:** https://roncolo1888.it/
- **Google Maps:** https://maps.google.com/?cid=3168696024192143692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-roncolo-1888-an-slh-hotel-quattro-castella.it.html

### 17. Ristorante Albergo La Maddalena
- **id:** `b7483a1e-9f65-478c-8c91-ed9d98f5082e`
- **source:** onboarding
- **slug:** `ristorante-albergo-la-maddalena-quattro-castella`
- **città:** Quattro Castella
- **indirizzo:** Via Louis Pasteur, 5, 42020 Quattro Castella RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-la-maddalena-quattro-castella
- **sito:** http://www.albergolamaddalena.it/
- **Google Maps:** https://maps.google.com/?cid=14212255809551783603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-la-maddalena-quattro-castella.it.html

### 18. Mini Hotel **
- **id:** `196ad308-067d-4051-bc86-582f442e6156`
- **source:** onboarding
- **slug:** `mini-hotel-quincinetto`
- **città:** Quincinetto
- **indirizzo:** Via Umberto I', 5, 10010 Quincinetto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mini-hotel-quincinetto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7724390039803253335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mini-hotel-quincinetto.it.html

### 19. Garden Hotel & Residence
- **id:** `9924829e-c8f7-4d84-b308-ed3f96854bbb`
- **source:** onboarding
- **slug:** `garden-hotel-residence-quingentole`
- **città:** Quingentole
- **indirizzo:** Via Mazzini, 7, 46020 Quingentole MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-residence-quingentole
- **sito:** http://www.allinsolutions.it/
- **Google Maps:** https://maps.google.com/?cid=4101434670094289203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-residence-quingentole.it.html

### 20. Agriturismo Sartori Terenzio
- **id:** `566eae81-8a63-478b-ae8a-9db77a93b053`
- **source:** onboarding
- **slug:** `agriturismo-sartori-terenzio-quinto-vicentino`
- **città:** Quinto Vicentino
- **indirizzo:** Via Piave, 1, 36050 Quinto Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sartori-terenzio-quinto-vicentino
- **sito:** http://www.agriturismosartori.com/
- **Google Maps:** https://maps.google.com/?cid=9549781989441363867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sartori-terenzio-quinto-vicentino.it.html

### 21. B&B Il Sorriso dei Nonni
- **id:** `06cf42b5-1f75-49d8-9ee3-d296b796d53a`
- **source:** onboarding
- **slug:** `b-b-il-sorriso-dei-nonni-rabbi`
- **città:** Rabbi
- **indirizzo:** Frazione Pracorno, 136, 38020 Rabbi TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sorriso-dei-nonni-rabbi
- **sito:** http://www.ilsorrisodeinonni.it/
- **Google Maps:** https://maps.google.com/?cid=12818533917606984974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sorriso-dei-nonni-rabbi.it.html

### 22. B&B MARESALENTO
- **id:** `ab22a651-3c84-42d1-961a-3238c6b6eb78`
- **source:** onboarding
- **slug:** `b-b-maresalento-racale`
- **città:** Racale
- **indirizzo:** Via Fiumi Marina, 71, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maresalento-racale
- **sito:** http://bnb-maresalento.com.es/
- **Google Maps:** https://maps.google.com/?cid=17615393443310676776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maresalento-racale.it.html

### 23. B&B Palazzo dei Don
- **id:** `77390968-7933-467f-b105-9c4e82eafaef`
- **source:** onboarding
- **slug:** `b-b-palazzo-dei-don-racale`
- **città:** Racale
- **indirizzo:** Via Addolorata, 30, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-dei-don-racale
- **sito:** https://www.facebook.com/profile.php?id=61560399935977
- **Google Maps:** https://maps.google.com/?cid=1642779236912101523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-dei-don-racale.it.html

### 24. Don Alfonso, dimora d'epoca
- **id:** `ba90da88-713a-42a2-9687-9f6bd930f850`
- **source:** onboarding
- **slug:** `don-alfonso-dimora-d-epoca-racale`
- **città:** Racale
- **indirizzo:** Via Dante Alighieri, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/don-alfonso-dimora-d-epoca-racale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5664479829264485589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/don-alfonso-dimora-d-epoca-racale.it.html

### 25. La Gemma del Salento
- **id:** `7e67deb4-b001-4801-93d1-f58a4e8d13b8`
- **source:** onboarding
- **slug:** `la-gemma-del-salento-racale`
- **città:** Racale
- **indirizzo:** Via Mazzini, 35A, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gemma-del-salento-racale
- **sito:** http://www.lagemmadelsalento.it/
- **Google Maps:** https://maps.google.com/?cid=11874820425516161286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gemma-del-salento-racale.it.html

### 26. Le Colonne B&B
- **id:** `a2174da2-b609-44cd-a38c-74e19d10ec0d`
- **source:** onboarding
- **slug:** `le-colonne-b-b-racale`
- **città:** Racale
- **indirizzo:** Via Monte Santo Michele, 3, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colonne-b-b-racale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=858550027114933294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colonne-b-b-racale.it.html

### 27. Salenthouse
- **id:** `2bc34e73-ae41-4a58-bec4-c89278da194a`
- **source:** onboarding
- **slug:** `salenthouse-racale`
- **città:** Racale
- **indirizzo:** Via Gallipoli, 197, 73055 Racale LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salenthouse-racale
- **sito:** http://www.salenthouse.com/
- **Google Maps:** https://maps.google.com/?cid=11777626213221092791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salenthouse-racale.it.html

### 28. B&B La Terrazza degli Scrittori
- **id:** `76560788-1a53-4c99-848c-1a660f5c996b`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-degli-scrittori-acquaviva-platani`
- **città:** Racalmuto
- **indirizzo:** Contrada Bovo, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-degli-scrittori-acquaviva-platani
- **sito:** https://laterrazzadegliscrittori.it/
- **Google Maps:** https://maps.google.com/?cid=16108532135631040649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-degli-scrittori-acquaviva-platani.it.html

### 29. B&B Rose Rosse - Sicily Holiday House
- **id:** `f20dca19-0cb8-4d62-a99e-38458b78e82a`
- **source:** onboarding
- **slug:** `b-b-rose-rosse-sicily-holiday-house-racalmuto`
- **città:** Racalmuto
- **indirizzo:** Via Manzoni, 32, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rose-rosse-sicily-holiday-house-racalmuto
- **sito:** https://www.roserosseracalmuto.it/
- **Google Maps:** https://maps.google.com/?cid=2687217938390815473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rose-rosse-sicily-holiday-house-racalmuto.it.html

### 30. B&B Sogno e Luce
- **id:** `bb1d6f51-2cce-46c5-b1d3-3b2dbc74ec8a`
- **source:** onboarding
- **slug:** `b-b-sogno-e-luce-racalmuto`
- **città:** Racalmuto
- **indirizzo:** Via Camillo Benso Conte di Cavour, 55, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sogno-e-luce-racalmuto
- **sito:** https://bbsogno7jfv.guesthouseit.top/
- **Google Maps:** https://maps.google.com/?cid=10987776944468805011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sogno-e-luce-racalmuto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
