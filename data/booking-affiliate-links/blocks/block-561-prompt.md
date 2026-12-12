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

## Batch 561 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Vallisdea
- **id:** `c60b4dbf-ecfd-4cf2-afc6-ee57f0d017a0`
- **source:** onboarding
- **slug:** `hotel-vallisdea-sala-consilina`
- **città:** Sala Consilina
- **indirizzo:** V. San Maria della Misericordia, 84036 Sala Consilina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vallisdea-sala-consilina
- **sito:** http://www.hotelvallisdea.it/
- **Google Maps:** https://maps.google.com/?cid=5648857720485913026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vallisdea-sala-consilina.it.html

### 2. Hotel La Salitella
- **id:** `3663a281-1549-4f32-9206-772888ec8bdc`
- **source:** onboarding
- **slug:** `hotel-la-salitella-salandra`
- **città:** Salandra
- **indirizzo:** SS 407 Basentana, Snc, 75017 Salandra MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-salitella-salandra
- **sito:** https://www.hotelasalitella.com/
- **Google Maps:** https://maps.google.com/?cid=4490084638917434394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-salitella-salandra.it.html

### 3. Motel Basentum
- **id:** `b5c8bc20-eef5-4708-8526-bf75e8a1ef2f`
- **source:** onboarding
- **slug:** `motel-basentum-salandra`
- **città:** Salandra
- **indirizzo:** Scalo MT IT, Contrada Pantano, 75017, 75017 Salandra MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-basentum-salandra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17464386510940828182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-basentum-salandra.it.html

### 4. Albergo La Chiocciola. Pizzeria Ristorante
- **id:** `5ce431fe-ccd8-421c-886e-e3598ace49f7`
- **source:** onboarding
- **slug:** `albergo-la-chiocciola-pizzeria-ristorante-sale`
- **città:** Sale
- **indirizzo:** Via Dante Alighieri, 35, 15045 Sale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-chiocciola-pizzeria-ristorante-sale
- **sito:** http://booking.com/
- **Google Maps:** https://maps.google.com/?cid=12717376563692092852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-chiocciola-pizzeria-ristorante-sale.it.html

### 5. Albergo Ristorante Cannone D'Oro
- **id:** `0b3b82d3-a963-42e5-b6e1-ed0c08a16b53`
- **source:** onboarding
- **slug:** `albergo-ristorante-cannone-d-oro-sale`
- **città:** Sale
- **indirizzo:** Via Dante Alighieri, 6, 15045 Sale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cannone-d-oro-sale
- **sito:** http://www.albergoristorantecannonedoro.it/
- **Google Maps:** https://maps.google.com/?cid=12586125761407743653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cannone-d-oro-sale.it.html

### 6. B&B Antico Pioppo
- **id:** `ca7b87ba-793f-48ff-8aa4-e148deffbb33`
- **source:** onboarding
- **slug:** `b-b-antico-pioppo-sale`
- **città:** Sale
- **indirizzo:** Via Orti Grandi, 21, 15045 Sale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-pioppo-sale
- **sito:** http://www.anticopioppo.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=13143922205798222791
- **Google Maps:** https://maps.google.com/?cid=13616716365930852784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-pioppo-sale.it.html

### 7. Bed & Breakfast “All’Angolo” Sale
- **id:** `2b4f4308-3609-43f7-b1ae-c10200c65427`
- **source:** onboarding
- **slug:** `bed-breakfast-all-angolo-sale-sale`
- **città:** Sale
- **indirizzo:** Piazza Giuseppe Garibaldi, 19, 15045 Sale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-all-angolo-sale-sale
- **sito:** https://www.booking.com/hotel/it/all-angolo.it.html
- **Google Maps:** https://maps.google.com/?cid=4195159657136044224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-all-angolo-sale-sale.it.html

### 8. MA.MI
- **id:** `50793486-5430-4369-b9bd-cf3d8d2e7fb4`
- **source:** onboarding
- **slug:** `ma-mi-sale`
- **città:** Sale
- **indirizzo:** Via Cerchetta, 12, 15045 Sale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ma-mi-sale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=945611630865192937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ma-mi-sale.it.html

### 9. Cascina Grattinera B&B
- **id:** `287741f1-c38e-41f5-9d43-61cb7abaf0ac`
- **source:** onboarding
- **slug:** `cascina-grattinera-b-b-sale-delle-langhe`
- **città:** Sale delle Langhe
- **indirizzo:** Loc. Grattinera 1, SP343 km.5+000, 12070, 12070 Sale delle Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-grattinera-b-b-sale-delle-langhe
- **sito:** http://www.grattinera.it/
- **Google Maps:** https://maps.google.com/?cid=192099997042643850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-grattinera-b-b-sale-delle-langhe.it.html

### 10. Le Palme b&b
- **id:** `f1eb7af1-e6bf-4461-8b53-9f54624d0e46`
- **source:** onboarding
- **slug:** `le-palme-b-b-salemi`
- **città:** Salemi
- **indirizzo:** Contrada Sinagia, 1312, 91018 Salemi TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-palme-b-b-salemi
- **sito:** https://www.facebook.com/share/14GMXjnrRef/
- **Google Maps:** https://maps.google.com/?cid=10646733632601502455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-palme-b-b-salemi.it.html

### 11. Agriturismo Salella - Azienda Agricola
- **id:** `1b4f8a8d-90a3-42d4-b781-9604dc75250c`
- **source:** onboarding
- **slug:** `agriturismo-salella-azienda-agricola-salento`
- **città:** Salento
- **indirizzo:** Salella, 84070 Salento SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-salella-azienda-agricola-salento
- **sito:** https://salella.it/
- **Google Maps:** https://maps.google.com/?cid=10284826679093044046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-salella-azienda-agricola-salento.it.html

### 12. Agriturismo San Basilio
- **id:** `8d2969d2-afbc-4f1b-a8c3-7637fd0a84c0`
- **source:** onboarding
- **slug:** `agriturismo-san-basilio-salento`
- **città:** Salento
- **indirizzo:** Località Preolella, 84070 Salento SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-basilio-salento
- **sito:** https://www.agriturismosanbasilio.it/
- **Google Maps:** https://maps.google.com/?cid=4364299839837122722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-basilio-salento.it.html

### 13. 4Rooms Guest House Salerno
- **id:** `476e4fb9-4f23-493e-a91b-a9fc0338b324`
- **source:** onboarding
- **slug:** `4rooms-guest-house-salerno-salerno`
- **città:** Salerno
- **indirizzo:** San, Via Prudente Francesco, 9, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4rooms-guest-house-salerno-salerno
- **sito:** http://www.ukiyohomeapartments.com/
- **Google Maps:** https://maps.google.com/?cid=1074391081112721741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4rooms-guest-house-salerno-salerno.it.html

### 14. Albergo del Centro Storico Salerno
- **id:** `2f8aba6c-4381-466d-8c16-29427a23b754`
- **source:** onboarding
- **slug:** `albergo-del-centro-storico-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Via Roma, 210, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-centro-storico-salerno-salerno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17481390994279689905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-centro-storico-salerno-salerno.it.html

### 15. Albergo Santa Rosa
- **id:** `ae2eb6e4-597f-49cd-b550-56570c1a3618`
- **source:** onboarding
- **slug:** `albergo-santa-rosa-salerno`
- **città:** Salerno
- **indirizzo:** Corso Vittorio Emanuele, 14, 84123 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-santa-rosa-salerno
- **sito:** https://www.albergosantarosa.it/
- **Google Maps:** https://maps.google.com/?cid=5668587827891962207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-santa-rosa-salerno.it.html

### 16. B&B Amalfi Coast - Salerno
- **id:** `b5c0bfd9-8ddb-4cea-9158-774309a5c54c`
- **source:** onboarding
- **slug:** `b-b-amalfi-coast-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Corso Giuseppe Garibaldi, 142, 84123 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amalfi-coast-salerno-salerno
- **sito:** http://www.bebamalficoast.it/
- **Google Maps:** https://maps.google.com/?cid=12764439064525081836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amalfi-coast-salerno-salerno.it.html

### 17. B&B il Duomo Salerno
- **id:** `bd001c37-fcd2-494a-a799-4775bc3361e5`
- **source:** onboarding
- **slug:** `b-b-il-duomo-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Via Fratelli Linguiti, 8, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-duomo-salerno-salerno
- **sito:** https://www.ilduomosalerno.com/
- **Google Maps:** https://maps.google.com/?cid=5606928632909227278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-duomo-salerno-salerno.it.html

### 18. B&B LUXURY SUITE CORSO VITTORIO SALERNO
- **id:** `e9ef06ed-e6b9-47e7-8f5d-968c379b0fb8`
- **source:** onboarding
- **slug:** `b-b-luxury-suite-corso-vittorio-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Corso Vittorio Emanuele, 174, 84122 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luxury-suite-corso-vittorio-salerno-salerno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18116768673321940885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luxury-suite-corso-vittorio-salerno-salerno.it.html

### 19. B&B SalernoWay
- **id:** `5731fd27-994d-464a-aa86-560470fd1ff9`
- **source:** onboarding
- **slug:** `b-b-salernoway-salerno`
- **città:** Salerno
- **indirizzo:** Via Santi Martiri Salernitani, 31, 84123 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salernoway-salerno
- **sito:** https://www.hotelsandiamo.com/bb-salernoway/
- **Google Maps:** https://maps.google.com/?cid=17868230898205101024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salernoway-salerno.it.html

### 20. Bed & Breakfast Antonello
- **id:** `221773e8-4d22-419f-a9a7-a822a940ea80`
- **source:** onboarding
- **slug:** `bed-breakfast-antonello-salerno`
- **città:** Salerno
- **indirizzo:** Via Pietro da Eboli, 18, 84122 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-antonello-salerno
- **sito:** https://www.bebantonello.com/
- **Google Maps:** https://maps.google.com/?cid=3806196014740010711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-antonello-salerno.it.html

### 21. Bed and Breakfast Salerno
- **id:** `e4a3e7b6-f0a5-42ad-96cb-b61e20056cbc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Via Alfonso Balzico, 43, 84100 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-salerno-salerno
- **sito:** https://www.salerno4house.it/
- **Google Maps:** https://maps.google.com/?cid=9534028689359399971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-salerno-salerno.it.html

### 22. Casa Maria
- **id:** `2c2c5b7c-55f4-4e37-9659-aab241b273ad`
- **source:** onboarding
- **slug:** `casa-maria-salerno`
- **città:** Salerno
- **indirizzo:** Vicolo delle Galesse, 25, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-maria-salerno
- **sito:** https://www.hotelsandiamo.com/casa-maria/
- **Google Maps:** https://maps.google.com/?cid=6784566061983731712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-maria-salerno.it.html

### 23. Costa D'Amalfi
- **id:** `9dbb4119-8882-4970-822e-d677226b14ed`
- **source:** onboarding
- **slug:** `costa-d-amalfi-salerno`
- **città:** Salerno
- **indirizzo:** Via Sandro Pertini, 1, 84121 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/costa-d-amalfi-salerno
- **sito:** https://www.hotelscheck-in.com/costadamalfisalerno/it/
- **Google Maps:** https://maps.google.com/?cid=285679921536283088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/costa-d-amalfi-salerno.it.html

### 24. Grand Hotel Salerno
- **id:** `e7233422-d1ce-44bc-bdea-4a8ed2793ffe`
- **source:** onboarding
- **slug:** `grand-hotel-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Lungomare Clemente Tafuri, 1, 84127 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-salerno-salerno
- **sito:** https://www.grandhotelsalerno.com/
- **Google Maps:** https://maps.google.com/?cid=1508332639580082583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-salerno-salerno.it.html

### 25. Hotel Bruman Salerno
- **id:** `c20e3988-4f86-46a9-9ebf-57100a9e6ae4`
- **source:** onboarding
- **slug:** `hotel-bruman-salerno-salerno`
- **città:** Salerno
- **indirizzo:** Piazza Vittorio Veneto, 30, 84123 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bruman-salerno-salerno
- **sito:** http://www.hotelbrumansalerno.it/
- **Google Maps:** https://maps.google.com/?cid=8073789415979373271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bruman-salerno-salerno.it.html

### 26. Hotel Montestella 1914
- **id:** `c9a5e67b-b308-412c-a998-d28e4d6d9396`
- **source:** onboarding
- **slug:** `hotel-montestella-1914-salerno`
- **città:** Salerno
- **indirizzo:** Corso Vittorio Emanuele, 156, 84122 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montestella-1914-salerno
- **sito:** https://www.hotelmontestella.it/s5/
- **Google Maps:** https://maps.google.com/?cid=8651999646468152167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montestella-1914-salerno.it.html

### 27. Hotel Plaza
- **id:** `23b9116c-d013-4fd5-8558-5a6e3366abd8`
- **source:** onboarding
- **slug:** `hotel-plaza-salerno`
- **città:** Salerno
- **indirizzo:** Piazza Vittorio Veneto, 42, 84123 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-salerno
- **sito:** http://www.plazasalerno.it/
- **Google Maps:** https://maps.google.com/?cid=13070053673971206467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-salerno.it.html

### 28. Hotel Salerno Suite Palazzo Luciani
- **id:** `ce1bf61c-4ce7-4145-9d31-5c3ae4bdb788`
- **source:** onboarding
- **slug:** `hotel-salerno-suite-palazzo-luciani-salerno`
- **città:** Salerno
- **indirizzo:** Via Roma, 258, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salerno-suite-palazzo-luciani-salerno
- **sito:** http://suitesalernopalazzoluciani.com/
- **Google Maps:** https://maps.google.com/?cid=6900988791014086742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salerno-suite-palazzo-luciani-salerno.it.html

### 29. Panoramic Rooms Salerno Affittacamere
- **id:** `80a6b62d-2a3f-48cf-a28b-eff382cddf94`
- **source:** onboarding
- **slug:** `panoramic-rooms-salerno-affittacamere-salerno`
- **città:** Salerno
- **indirizzo:** Via Luigi Guercio, 207, 84134 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panoramic-rooms-salerno-affittacamere-salerno
- **sito:** https://www.panoramicrooms.it/
- **Google Maps:** https://maps.google.com/?cid=8115472598933374634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panoramic-rooms-salerno-affittacamere-salerno.it.html

### 30. Salerno Costiera d'Amalfi
- **id:** `a0240e82-d7a5-4a2d-8d55-d160dd9194c5`
- **source:** onboarding
- **slug:** `salerno-costiera-d-amalfi-salerno`
- **città:** Salerno
- **indirizzo:** Via Salvatore Calenda, 90, 84126 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salerno-costiera-d-amalfi-salerno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15416155482966389776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salerno-costiera-d-amalfi-salerno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
