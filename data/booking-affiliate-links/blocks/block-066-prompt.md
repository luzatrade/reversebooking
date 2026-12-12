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

## Batch 066 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Club 64 Bed & Breakfast
- **id:** `680c95d1-64a5-4f31-a68d-75fda5cdf7a4`
- **source:** onboarding
- **slug:** `club-64-bed-breakfast-andria`
- **città:** Andria
- **indirizzo:** Via Bologna, 85, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-64-bed-breakfast-andria
- **sito:** http://www.clubsessantaquattro.com/
- **Google Maps:** https://maps.google.com/?cid=16114579821942146357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-64-bed-breakfast-andria.it.html

### 2. Cristal Palace Hotel
- **id:** `b350e2e9-ca69-47e1-ae0b-fd1f9909d7a9`
- **source:** onboarding
- **slug:** `cristal-palace-hotel-andria`
- **città:** Andria
- **indirizzo:** Via Firenze, 35, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristal-palace-hotel-andria
- **sito:** http://www.cristalpalace.it/
- **Google Maps:** https://maps.google.com/?cid=1369193677318704898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristal-palace-hotel-andria.it.html

### 3. Dimora Delle Vigne
- **id:** `c78215bf-2c08-4c82-bf3b-47a490948f08`
- **source:** onboarding
- **slug:** `dimora-delle-vigne-andria`
- **città:** Andria
- **indirizzo:** Via Pier delle Vigne, 20/22, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-delle-vigne-andria
- **sito:** https://www.booking.com/hotel/it/dimora-delle-vigne-andria.it.html
- **Google Maps:** https://maps.google.com/?cid=9009065933333556552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-delle-vigne-andria.it.html

### 4. Fravina
- **id:** `d5d0b865-fc80-4e3f-bcec-ba03189e12ea`
- **source:** onboarding
- **slug:** `fravina-andria`
- **città:** Andria
- **indirizzo:** 2° Vicolo Antonio Giannotti, 3, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fravina-andria
- **sito:** https://fravina.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=7747042770168300439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fravina-andria.it.html

### 5. Il cortile degli ulivi
- **id:** `89fce56d-7440-42e7-96f0-4ffd5e42d4cd`
- **source:** onboarding
- **slug:** `il-cortile-degli-ulivi-andria`
- **città:** Andria
- **indirizzo:** Vicolo III Tutino, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-degli-ulivi-andria
- **sito:** https://stayoly.eu/il-cortile-degli-ulivi-andria/
- **Google Maps:** https://maps.google.com/?cid=11032913443616364513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-degli-ulivi-andria.it.html

### 6. Netium B&B
- **id:** `d204fb78-d3d2-4676-bab1-66e3cb46b3ff`
- **source:** onboarding
- **slug:** `netium-b-b-andria`
- **città:** Andria
- **indirizzo:** Via arco marchese, 27, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/netium-b-b-andria
- **sito:** https://aparthotelit.top/netiumbbpHB
- **Google Maps:** https://maps.google.com/?cid=14239624852065258900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/netium-b-b-andria.it.html

### 7. Orizzonte MHotel
- **id:** `f8eb752f-7556-4705-9eb8-4d706cd1b539`
- **source:** onboarding
- **slug:** `orizzonte-mhotel-andria`
- **città:** Andria
- **indirizzo:** 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orizzonte-mhotel-andria
- **sito:** https://www.orizzontemhotel.com/it/
- **Google Maps:** https://maps.google.com/?cid=10509200563417736822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orizzonte-mhotel-andria.it.html

### 8. Poggio della Guardia - Montegrosso Rooms
- **id:** `4654ab4e-6790-4252-b51f-79bbc25fc2e6`
- **source:** onboarding
- **slug:** `poggio-della-guardia-montegrosso-rooms-andria`
- **città:** Andria
- **indirizzo:** Viale dei Combattenti, 31, 76123 Montegrosso BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-della-guardia-montegrosso-rooms-andria
- **sito:** https://www.booking.com/hotel/it/poggio-della-guardia-montegrosso-rooms.it.html
- **Google Maps:** https://maps.google.com/?cid=8241386668296888137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-della-guardia-montegrosso-rooms-andria.it.html

### 9. ROBERTO's Guest House
- **id:** `4cd540bd-647c-4d68-ba76-0de97a085180`
- **source:** onboarding
- **slug:** `roberto-s-guest-house-andria`
- **città:** Andria
- **indirizzo:** Via Sonnino, 8, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roberto-s-guest-house-andria
- **sito:** https://directroom.eu/robertos-guest-house-andria
- **Google Maps:** https://maps.google.com/?cid=13464283868462062988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roberto-s-guest-house-andria.it.html

### 10. Santa Maria Vetere
- **id:** `ab1634d6-3bf4-4450-bec9-2d6852a79412`
- **source:** onboarding
- **slug:** `santa-maria-vetere-andria`
- **città:** Andria
- **indirizzo:** Piazza Santa Maria Vetere, 37, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-maria-vetere-andria
- **sito:** https://www.santamariavetere.it/
- **Google Maps:** https://maps.google.com/?cid=7598179809212353185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-maria-vetere-andria.it.html

### 11. Terrazzini Cibele
- **id:** `feee85fb-f48a-4ff5-88fa-19a5ac578908`
- **source:** onboarding
- **slug:** `terrazzini-cibele-andria`
- **città:** Andria
- **indirizzo:** Piazza Balilla, 4, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazzini-cibele-andria
- **sito:** https://terrazzinicibele.it/
- **Google Maps:** https://maps.google.com/?cid=2888832039144250173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazzini-cibele-andria.it.html

### 12. Trèscharme
- **id:** `96543d95-b75f-4436-b16b-4e747107fcae`
- **source:** onboarding
- **slug:** `trescharme-andria`
- **città:** Andria
- **indirizzo:** Via Bologna, 107/a, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trescharme-andria
- **sito:** http://www.trescharme.it/
- **Google Maps:** https://maps.google.com/?cid=16678002964489289722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trescharme-andria.it.html

### 13. Villa Ceci Dimora di Storie
- **id:** `e0655bdc-1cb1-4142-a3ba-e2f9cd2eb7ec`
- **source:** onboarding
- **slug:** `villa-ceci-dimora-di-storie-andria`
- **città:** Andria
- **indirizzo:** Via Canosa, 150, 76123 Andria BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ceci-dimora-di-storie-andria
- **sito:** http://villaceci.it/
- **Google Maps:** https://maps.google.com/?cid=17061850751874084414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ceci-dimora-di-storie-andria.it.html

### 14. Aignerhof - Fam. Ausserer
- **id:** `889edffa-abd5-4946-b3e3-bd36c05acfea`
- **source:** onboarding
- **slug:** `aignerhof-fam-ausserer-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Perdoniger Straße, 13, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aignerhof-fam-ausserer-andriano-andrian
- **sito:** http://www.aignerhof.bz.it/
- **Google Maps:** https://maps.google.com/?cid=17092708900443858014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aignerhof-fam-ausserer-andriano-andrian.it.html

### 15. Albergo Aquila Nera
- **id:** `8cc28d51-b527-455b-9ab8-46cafa94a0d1`
- **source:** onboarding
- **slug:** `albergo-aquila-nera-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Piazza S. Urbano, 4, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aquila-nera-andriano-andrian
- **sito:** https://www.schwarzeradler-andrian.net/
- **Google Maps:** https://maps.google.com/?cid=16173952252086706434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aquila-nera-andriano-andrian.it.html

### 16. Albergo Tschaufen
- **id:** `b7b74df8-0aa6-46f6-a42f-e99ad44d1d4b`
- **source:** onboarding
- **slug:** `albergo-tschaufen-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Tschaufen, 4, 39010 Meltina BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tschaufen-andriano-andrian
- **sito:** https://www.tschaufen.com/
- **Google Maps:** https://maps.google.com/?cid=8073749944777601812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tschaufen-andriano-andrian.it.html

### 17. Albergo Wieser
- **id:** `845183e2-ed56-4acb-a0ec-4b18dce33050`
- **source:** onboarding
- **slug:** `albergo-wieser-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Perdonig 29, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-wieser-andriano-andrian
- **sito:** http://www.gasthofwieser.com/
- **Google Maps:** https://maps.google.com/?cid=5654606211335543349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-wieser-andriano-andrian.it.html

### 18. Bed & Breakfast Trübenbach
- **id:** `b2ba0d10-af21-4a66-877b-affe0c6490a5`
- **source:** onboarding
- **slug:** `bed-breakfast-trubenbach-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Hocheppan, 11, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-trubenbach-andriano-andrian
- **sito:** http://www.truebenbach-andrian.it/
- **Google Maps:** https://maps.google.com/?cid=608742884160505934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-trubenbach-andriano-andrian.it.html

### 19. Garni Rebhof
- **id:** `480d59c6-b09a-4ac3-8fe4-14d257f0508c`
- **source:** onboarding
- **slug:** `garni-rebhof-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Vilpiano, 19, 39010 Nalles BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-rebhof-andriano-andrian
- **sito:** https://garni-rebhof.eu/?lang=it
- **Google Maps:** https://maps.google.com/?cid=7081233809576726988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-rebhof-andriano-andrian.it.html

### 20. Gasthof Restaurant Jäger
- **id:** `594cead9-2d16-4205-9c52-ccd8e274ddcc`
- **source:** onboarding
- **slug:** `gasthof-restaurant-jager-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via S. Apollonia, 5, 39010 Sirmiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-restaurant-jager-andriano-andrian
- **sito:** http://www.gasthof-jaeger.com/
- **Google Maps:** https://maps.google.com/?cid=3035569537497987768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-restaurant-jager-andriano-andrian.it.html

### 21. Haus Malesardi
- **id:** `4c623adc-e69a-4847-a51f-3c73e6613b5e`
- **source:** onboarding
- **slug:** `haus-malesardi-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Johann Gamper, 8, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/haus-malesardi-andriano-andrian
- **sito:** https://www.haus-malesardi.it/
- **Google Maps:** https://maps.google.com/?cid=7200181014157723388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/haus-malesardi-andriano-andrian.it.html

### 22. Hotel Gantkofel
- **id:** `417958cb-3146-4bf5-8fd0-9204ee5e638d`
- **source:** onboarding
- **slug:** `hotel-gantkofel-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via del Sole, 9, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gantkofel-andriano-andrian
- **sito:** https://www.gantkofel.com/
- **Google Maps:** https://maps.google.com/?cid=10747797935202817021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gantkofel-andriano-andrian.it.html

### 23. Hotel Garni Andrianerhof
- **id:** `4c61fad0-e045-4202-b8de-d5fe12f2562f`
- **source:** onboarding
- **slug:** `hotel-garni-andrianerhof-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Gisshübel, 2, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-andrianerhof-andriano-andrian
- **sito:** https://www.andrianerhof.com/
- **Google Maps:** https://maps.google.com/?cid=5045580757314946023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-andrianerhof-andriano-andrian.it.html

### 24. Hotel Garni Sonngart
- **id:** `82a2dc7b-3c7a-4f74-ba9f-ac0c678b2353`
- **source:** onboarding
- **slug:** `hotel-garni-sonngart-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Vigneti, 4, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-sonngart-andriano-andrian
- **sito:** https://www.sonngart.it/
- **Google Maps:** https://maps.google.com/?cid=17548277105471481054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-sonngart-andriano-andrian.it.html

### 25. Hotel Stamserhof
- **id:** `76083361-ed8f-41b2-9a6c-03cf3b42e680`
- **source:** onboarding
- **slug:** `hotel-stamserhof-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via del Sole, 2, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stamserhof-andriano-andrian
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3834020312611326746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stamserhof-andriano-andrian.it.html

### 26. Landhaus Weingut
- **id:** `f9321eb4-8647-4e55-ac7c-dde7ffc34bf3`
- **source:** onboarding
- **slug:** `landhaus-weingut-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Str. del Vino, 32 A, 39057 Appiano sulla strada del vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/landhaus-weingut-andriano-andrian
- **sito:** http://www.landhaus-weingut.com/
- **Google Maps:** https://maps.google.com/?cid=12584352751559454136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/landhaus-weingut-andriano-andrian.it.html

### 27. PENSION FELSENEGG
- **id:** `aa98e89d-59ec-48d2-8b8b-744e6731b0a2`
- **source:** onboarding
- **slug:** `pension-felsenegg-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** V. Casatsch, 8, 39010 Prissiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-felsenegg-andriano-andrian
- **sito:** http://www.felsenegg.it/
- **Google Maps:** https://maps.google.com/?cid=12953659982188574125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-felsenegg-andriano-andrian.it.html

### 28. Pension Grünwald
- **id:** `d3a220c1-f894-4b60-bebb-fe820430daf3`
- **source:** onboarding
- **slug:** `pension-grunwald-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via dei Bottai, 18, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-grunwald-andriano-andrian
- **sito:** http://www.gruenwald-andrian.it/
- **Google Maps:** https://maps.google.com/?cid=11268753847496437747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-grunwald-andriano-andrian.it.html

### 29. Pension Runer
- **id:** `7ff79c92-4790-416c-bdc0-124cda6da2d7`
- **source:** onboarding
- **slug:** `pension-runer-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Silberleiten, 3, 39018 Terlano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-runer-andriano-andrian
- **sito:** https://www.pensionruner.com/
- **Google Maps:** https://maps.google.com/?cid=15521630321265098507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-runer-andriano-andrian.it.html

### 30. Pension Zeder
- **id:** `bd6407e9-5a0c-4dba-b111-a3f84c648900`
- **source:** onboarding
- **slug:** `pension-zeder-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Wolfsthurn, 4, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-zeder-andriano-andrian
- **sito:** https://www.pension-zeder.com/
- **Google Maps:** https://maps.google.com/?cid=280022157411941374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-zeder-andriano-andrian.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
