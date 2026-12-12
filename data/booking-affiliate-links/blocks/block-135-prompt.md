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

## Batch 135 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Wanderlust Hotel Bardolino
- **id:** `c5dc6a1d-fec7-4551-b033-5cfff91117bf`
- **source:** onboarding
- **slug:** `wanderlust-hotel-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Marconi, 11, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wanderlust-hotel-bardolino-bardolino
- **sito:** https://wanderlusthotelbardolino.it/
- **Google Maps:** https://maps.google.com/?cid=15233897792106907073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wanderlust-hotel-bardolino-bardolino.it.html

### 2. Ca' Fiore Hotel
- **id:** `547000d0-7c5c-4715-a8f4-57a042d53a60`
- **source:** onboarding
- **slug:** `ca-fiore-hotel-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Campo Principe, 4, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-fiore-hotel-bardonecchia
- **sito:** http://www.cafiore.it/
- **Google Maps:** https://maps.google.com/?cid=7414073174075641961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-fiore-hotel-bardonecchia.it.html

### 3. Case Verdi Bardonecchia
- **id:** `27b5425b-2a16-41c2-b104-e6a389c61afc`
- **source:** onboarding
- **slug:** `case-verdi-bardonecchia-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Cesare Battisti, 1, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-verdi-bardonecchia-bardonecchia
- **sito:** http://www.caseverdi.it/
- **Google Maps:** https://maps.google.com/?cid=7291857554096823466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-verdi-bardonecchia-bardonecchia.it.html

### 4. Chalet Bellevue, hotel meublé
- **id:** `a28ff942-65ed-46e9-ae43-7bb4bfb2f492`
- **source:** onboarding
- **slug:** `chalet-bellevue-hotel-meuble-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Str. Millaures, 17 bis, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-bellevue-hotel-meuble-bardonecchia
- **sito:** http://www.bellevuechalet.it/
- **Google Maps:** https://maps.google.com/?cid=4563305962227249063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-bellevue-hotel-meuble-bardonecchia.it.html

### 5. HOTEL BUCANEVE
- **id:** `5bb2815d-0e8c-4742-9344-5c83597f4e1f`
- **source:** onboarding
- **slug:** `hotel-bucaneve-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Viale G. dalla Vecchia, 2, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bucaneve-bardonecchia
- **sito:** http://www.hotelbucanevebardonecchia.it/
- **Google Maps:** https://maps.google.com/?cid=3437153529025548499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bucaneve-bardonecchia.it.html

### 6. Hotel Europa - Hotel Bardonecchia
- **id:** `5f3ccf08-0b67-444e-bb8e-c5aeaffb01be`
- **source:** onboarding
- **slug:** `hotel-europa-hotel-bardonecchia-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via la Rho, 80/82, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-hotel-bardonecchia-bardonecchia
- **sito:** http://www.heuropa.com/
- **Google Maps:** https://maps.google.com/?cid=9165686270479838203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-hotel-bardonecchia-bardonecchia.it.html

### 7. Hotel La Nigritella Bardonecchia
- **id:** `958ec673-eb13-40c0-9282-38b640eab589`
- **source:** onboarding
- **slug:** `hotel-la-nigritella-bardonecchia-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Melezet, 96, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-nigritella-bardonecchia-bardonecchia
- **sito:** http://bb-la-nigritella-04.it/
- **Google Maps:** https://maps.google.com/?cid=5767691563551943312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-nigritella-bardonecchia-bardonecchia.it.html

### 8. Hotel Rosa Serenella Bar.
- **id:** `032a38cc-c7ef-4e2d-a3d9-5351b576eae5`
- **source:** onboarding
- **slug:** `hotel-rosa-serenella-bar-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** www.hotelrosaserenella.net, Viale della Vittoria, 37, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosa-serenella-bar-bardonecchia
- **sito:** http://www.hotelrosaserenella.net/
- **Google Maps:** https://maps.google.com/?cid=3175922805269390231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosa-serenella-bar-bardonecchia.it.html

### 9. Hotel Sommeiller
- **id:** `fff38eaa-02e0-4b38-857e-a66156b927a7`
- **source:** onboarding
- **slug:** `hotel-sommeiller-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Piazza Statuto, 3, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sommeiller-bardonecchia
- **sito:** http://www.hotelsommeiller.com/
- **Google Maps:** https://maps.google.com/?cid=3124884750380950408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sommeiller-bardonecchia.it.html

### 10. Hotel Villa Myosotis - Ristorante Biovey Bardonecchia
- **id:** `d6cca199-8558-443d-b1e6-b8423aa37bea`
- **source:** onboarding
- **slug:** `hotel-villa-myosotis-ristorante-biovey-bardonecc-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Gen. Cantore, 2, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-myosotis-ristorante-biovey-bardonecc-bardonecchia
- **sito:** http://www.villamyosotis.it/
- **Google Maps:** https://maps.google.com/?cid=2255365840267796795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-myosotis-ristorante-biovey-bardonecc-bardonecchia.it.html

### 11. Residence "La Tana del Ghiro"
- **id:** `95a2a9fc-408d-4b79-91d8-b19649edd3d7`
- **source:** onboarding
- **slug:** `residence-la-tana-del-ghiro-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Giovanni Giolitti, 12, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-tana-del-ghiro-bardonecchia
- **sito:** https://www.latanadelghiro.it/
- **Google Maps:** https://maps.google.com/?cid=18161752236331836602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-tana-del-ghiro-bardonecchia.it.html

### 12. Residence LES LACS
- **id:** `c889ed23-b985-4c9d-8e16-ed5836994644`
- **source:** onboarding
- **slug:** `residence-les-lacs-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Stazione, 4, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-les-lacs-bardonecchia
- **sito:** http://www.bardonecchiaresidence.it/
- **Google Maps:** https://maps.google.com/?cid=17430832158445640910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-les-lacs-bardonecchia.it.html

### 13. Residence Tabor
- **id:** `b17129d9-f774-434b-a2aa-1cf505344c3e`
- **source:** onboarding
- **slug:** `residence-tabor-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Via Stazione, 6, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-tabor-bardonecchia
- **sito:** http://www.frejuscasevacanza.it/
- **Google Maps:** https://maps.google.com/?cid=16892888769182354746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-tabor-bardonecchia.it.html

### 14. Residence Villa Frejus
- **id:** `b5f8a3fe-0789-4812-8b7f-cee19ad7c876`
- **source:** onboarding
- **slug:** `residence-villa-frejus-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Viale della Vittoria, 12, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-frejus-bardonecchia
- **sito:** http://www.frejuscasevacanza.it/
- **Google Maps:** https://maps.google.com/?cid=12719038166730334335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-frejus-bardonecchia.it.html

### 15. Rivé Hotel
- **id:** `bdd91978-018a-4cef-9429-705f8eb6813c`
- **source:** onboarding
- **slug:** `rive-hotel-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rive-hotel-bardonecchia
- **sito:** http://www.hotelrive.it/
- **Google Maps:** https://maps.google.com/?cid=8368199566409240792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rive-hotel-bardonecchia.it.html

### 16. Savoia Mountain Resort
- **id:** `52be0407-1444-414d-92b5-dd082c1efda9`
- **source:** onboarding
- **slug:** `savoia-mountain-resort-bardonecchia`
- **città:** Bardonecchia
- **indirizzo:** Località Fregiusia, 10052 Bardonecchia TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savoia-mountain-resort-bardonecchia
- **sito:** https://www.savoiaresort.com/
- **Google Maps:** https://maps.google.com/?cid=5841586802350223210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savoia-mountain-resort-bardonecchia.it.html

### 17. B&B dei Gemelli
- **id:** `1e3cd114-a437-44b5-b99f-f61e6a669306`
- **source:** onboarding
- **slug:** `b-b-dei-gemelli-bareggio`
- **città:** Bareggio
- **indirizzo:** Via Martiri della Libertà, 42/44, 20008 Bareggio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-gemelli-bareggio
- **sito:** http://www.locandadeigemelli.it/il-bb/bed-breakfast-dei-gemelli-stanza-2/
- **Google Maps:** https://maps.google.com/?cid=7077217857458738925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-gemelli-bareggio.it.html

### 18. B&B LE CAMELIE BAREGGIO
- **id:** `0c28d129-23de-49ad-a25f-56b1bdd1609f`
- **source:** onboarding
- **slug:** `b-b-le-camelie-bareggio-bareggio`
- **città:** Bareggio
- **indirizzo:** Via Isonzo, 23, 20008 Brughiera MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camelie-bareggio-bareggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12074730564789108737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camelie-bareggio-bareggio.it.html

### 19. B&B Lo Smeraldo
- **id:** `84b1394e-b237-4870-99dd-4bef0206f1f4`
- **source:** onboarding
- **slug:** `b-b-lo-smeraldo-bareggio`
- **città:** Bareggio
- **indirizzo:** Via S. Protaso, 35, 20008 Bareggio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-smeraldo-bareggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16188783116860811229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-smeraldo-bareggio.it.html

### 20. Hotel Ristorante Novara Expo
- **id:** `bec9cfbc-9897-4605-8785-47925b71e32f`
- **source:** onboarding
- **slug:** `hotel-ristorante-novara-expo-bareggio`
- **città:** Bareggio
- **indirizzo:** V. Santa Maria, 6, 20008 Bareggio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-novara-expo-bareggio
- **sito:** http://www.hotelnovaraexpo.com/
- **Google Maps:** https://maps.google.com/?cid=5095348689752528805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-novara-expo-bareggio.it.html

### 21. Hotel Vecchio Convento
- **id:** `45c2dbe4-6a79-4d56-a94b-7e63eb43c710`
- **source:** onboarding
- **slug:** `hotel-vecchio-convento-bareggio`
- **città:** Bareggio
- **indirizzo:** Via Alcide De Gasperi, 65, 20008 Bareggio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vecchio-convento-bareggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9468548267125767856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vecchio-convento-bareggio.it.html

### 22. Albergo Diffuso Il Mandorlo
- **id:** `ccfbd09f-2e6f-4414-bcea-118803e06e52`
- **source:** onboarding
- **slug:** `albergo-diffuso-il-mandorlo-baradili`
- **città:** Baressa
- **indirizzo:** Via Is Tellaias, 13, 09090 Baressa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-il-mandorlo-baradili
- **sito:** https://www.albergodiffusoilmandorlo.com/
- **Google Maps:** https://maps.google.com/?cid=7688472024980153468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-il-mandorlo-baradili.it.html

### 23. B&B BellaVista Via Roma 150 Baressa
- **id:** `5e16cdb0-76c2-4f34-98d9-434c501d27af`
- **source:** onboarding
- **slug:** `b-b-bellavista-via-roma-150-baressa-baradili`
- **città:** Baressa
- **indirizzo:** SP43, 152, 09090 Baressa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-via-roma-150-baressa-baradili
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17601184670267235057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-via-roma-150-baressa-baradili.it.html

### 24. Bed & Breakfast Grandangolo
- **id:** `a265f5dd-d5a5-4025-bf1c-373565060902`
- **source:** onboarding
- **slug:** `bed-breakfast-grandangolo-barete`
- **città:** Barete
- **indirizzo:** SS17, 45, 67100 Sassa Scalo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-grandangolo-barete
- **sito:** http://www.grandangolobb.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=16294578235372952458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-grandangolo-barete.it.html

### 25. Hotel Canadian Ristorante Bar
- **id:** `090322cb-74b3-46bc-8522-5a05fa5a6c1b`
- **source:** onboarding
- **slug:** `hotel-canadian-ristorante-bar-barete`
- **città:** Barete
- **indirizzo:** SS17, 67100 Località Casermette, L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-canadian-ristorante-bar-barete
- **sito:** http://www.canadianhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2465568341216320551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-canadian-ristorante-bar-barete.it.html

### 26. Il Fienile
- **id:** `c4fcc875-f259-4120-b7a0-c6bc8c5c4ba6`
- **source:** onboarding
- **slug:** `il-fienile-barete`
- **città:** Barete
- **indirizzo:** Via Picente, 7, 67010 Barete AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fienile-barete
- **sito:** https://www.sottolarco.com/
- **Google Maps:** https://maps.google.com/?cid=7391332482023632628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fienile-barete.it.html

### 27. Le Farine Del Maestro - Mulino di Riolitto e Cavalli F.
- **id:** `b619378f-5af8-44f2-85cc-8a078e2714e5`
- **source:** onboarding
- **slug:** `le-farine-del-maestro-mulino-di-riolitto-e-caval-barete`
- **città:** Barete
- **indirizzo:** STRADA PROVINCIALE 29, N.1, 67010 Barete AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-farine-del-maestro-mulino-di-riolitto-e-caval-barete
- **sito:** https://www.lefarinedelmaestro.it/
- **Google Maps:** https://maps.google.com/?cid=13337947047549865856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-farine-del-maestro-mulino-di-riolitto-e-caval-barete.it.html

### 28. Un Passo Dal Cielo
- **id:** `aa77084b-8576-42bc-845a-55f3c9a4bf15`
- **source:** onboarding
- **slug:** `un-passo-dal-cielo-barete`
- **città:** Barete
- **indirizzo:** Via dell'Aquila, 7, 67100 Collebrincioni AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-passo-dal-cielo-barete
- **sito:** https://unpassodalcielo.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=17430030629541672224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-passo-dal-cielo-barete.it.html

### 29. Acchiappasogni Art Boutique Hotel
- **id:** `effe61cc-af83-4078-a7a9-35e78dc4d026`
- **source:** onboarding
- **slug:** `acchiappasogni-art-boutique-hotel-barga`
- **città:** Barga
- **indirizzo:** Via di Mezzo, 21, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acchiappasogni-art-boutique-hotel-barga
- **sito:** http://www.oxocollection.it/
- **Google Maps:** https://maps.google.com/?cid=9480585209419317922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acchiappasogni-art-boutique-hotel-barga.it.html

### 30. Agriturismo I Cedri
- **id:** `726ba65e-22bc-4b53-8242-3d44a6cac7dc`
- **source:** onboarding
- **slug:** `agriturismo-i-cedri-barga`
- **città:** Barga
- **indirizzo:** Localita' alla Villa, 4, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-cedri-barga
- **sito:** http://www.agriturismoicedri.it/
- **Google Maps:** https://maps.google.com/?cid=1601276339618077547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-cedri-barga.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
