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

## Batch 544 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Possidonea 28
- **id:** `ce8510a6-d406-4168-9cb4-0aa8f02a74bb`
- **source:** onboarding
- **slug:** `possidonea-28-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Possidonea, 28, 89125 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/possidonea-28-reggio-calabria
- **sito:** https://www.hotelscheck-in.com/possidonea28/it/
- **Google Maps:** https://maps.google.com/?cid=11098127449900511309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/possidonea-28-reggio-calabria.it.html

### 2. Re Ruggero Rooms
- **id:** `b16d1fce-89fd-460b-a337-d69cb05a66f8`
- **source:** onboarding
- **slug:** `re-ruggero-rooms-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Ruggero Re, 6, 89127 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/re-ruggero-rooms-reggio-calabria
- **sito:** https://www.reruggerorooms.com/
- **Google Maps:** https://maps.google.com/?cid=8794076046346262789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/re-ruggero-rooms-reggio-calabria.it.html

### 3. Residence Sirio
- **id:** `a5ef1891-bd6b-448a-bd63-092daea91136`
- **source:** onboarding
- **slug:** `residence-sirio-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Al Foro Boario, 16, 89129 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-sirio-reggio-calabria
- **sito:** https://hotelresidencesirio.mydirectstay.com/
- **Google Maps:** https://maps.google.com/?cid=16538430097066439548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-sirio-reggio-calabria.it.html

### 4. Torrione Hotel
- **id:** `77a80c55-2345-4b65-82a6-01e0c353c4d8`
- **source:** onboarding
- **slug:** `torrione-hotel-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via del Torrione, 67, 89125 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torrione-hotel-reggio-calabria
- **sito:** http://www.torrionehotel.it/
- **Google Maps:** https://maps.google.com/?cid=8468174091667273885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torrione-hotel-reggio-calabria.it.html

### 5. Trip Room & Breakfast
- **id:** `a1ee3b96-a682-4485-907c-90fed802cd49`
- **source:** onboarding
- **slug:** `trip-room-breakfast-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Possidonea, 10, 89125 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trip-room-breakfast-reggio-calabria
- **sito:** http://www.triproomrc.com/
- **Google Maps:** https://maps.google.com/?cid=11405726870957668581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trip-room-breakfast-reggio-calabria.it.html

### 6. B&B Centrale
- **id:** `8d09f1c8-fc9e-42ba-b32f-721e34fec6c2`
- **source:** onboarding
- **slug:** `b-b-centrale-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Antonio Brancati, 1/C, 89123 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centrale-reggio-di-calabria
- **sito:** http://www.bbcentrale.it/
- **Google Maps:** https://maps.google.com/?cid=4550306293654285504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centrale-reggio-di-calabria.it.html

### 7. Casa Blanca Rooms & Suites
- **id:** `a3cba9b9-63ec-47ad-9115-657456e54b03`
- **source:** onboarding
- **slug:** `casa-blanca-rooms-suites-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Girolamo Arcovito, 24, 89132 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-blanca-rooms-suites-reggio-di-calabria
- **sito:** http://www.bbcasablanca.it/
- **Google Maps:** https://maps.google.com/?cid=4049423456438999892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-blanca-rooms-suites-reggio-di-calabria.it.html

### 8. Didimos Town Hotel
- **id:** `9fa6d7f3-429e-4661-a3f9-dc8feca30281`
- **source:** onboarding
- **slug:** `didimos-town-hotel-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Francesco Cananzi, 6, 89123 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/didimos-town-hotel-reggio-di-calabria
- **sito:** https://www.didimos.it/it/
- **Google Maps:** https://maps.google.com/?cid=1885220453684927005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/didimos-town-hotel-reggio-di-calabria.it.html

### 9. Domus Nova
- **id:** `abbf9ea8-77bf-439e-b932-a0d32590af37`
- **source:** hotel
- **slug:** `domus-nova-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via dei Correttori, 15, 89127 Reggio Calabria (RC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-nova-reggio-di-calabria
- **sito:** —
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Domus%20Nova%2038.10645%2015.64322
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-nova-reggio-di-calabria.it.html

### 10. è Hotel
- **id:** `29ee574c-e5a1-4804-bba7-2f9a90e109f0`
- **source:** onboarding
- **slug:** `e-hotel-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Giunchi, 89121 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/e-hotel-reggio-di-calabria
- **sito:** http://www.ehotelreggiocalabria.it/
- **Google Maps:** https://maps.google.com/?cid=1721416294223333934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/e-hotel-reggio-di-calabria.it.html

### 11. Hotel Medinblu
- **id:** `6fb93f73-3e70-4699-bacf-7275c78cc732`
- **source:** onboarding
- **slug:** `hotel-medinblu-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Demetrio Tripepi, 98, 89125 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-medinblu-reggio-di-calabria
- **sito:** http://www.hotelmedinblu.com/
- **Google Maps:** https://maps.google.com/?cid=17666905598370792573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-medinblu-reggio-di-calabria.it.html

### 12. Lungomare Hotel
- **id:** `ddc3b9d5-eec8-4f81-b9e6-e4247d66511f`
- **source:** onboarding
- **slug:** `lungomare-hotel-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Viale Genoese Zerbi, 13, 89123 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lungomare-hotel-reggio-di-calabria
- **sito:** http://www.lungomarehotelrc.com/
- **Google Maps:** https://maps.google.com/?cid=10715398358771403005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lungomare-hotel-reggio-di-calabria.it.html

### 13. Palazzo Bibbi - Rooms to Live
- **id:** `f1c26cf2-0bda-4718-9ed4-ca213297b45d`
- **source:** onboarding
- **slug:** `palazzo-bibbi-rooms-to-live-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via San Francesco da Paola, 63, 89127 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bibbi-rooms-to-live-reggio-di-calabria
- **sito:** https://www.palazzobibbi.it/
- **Google Maps:** https://maps.google.com/?cid=7826898561643658258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bibbi-rooms-to-live-reggio-di-calabria.it.html

### 14. Town House Cavour
- **id:** `fcef4a01-28a5-451d-88a1-a1c4736dbb53`
- **source:** onboarding
- **slug:** `town-house-cavour-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Cavour, 19, 89127 Reggio Calabria (RC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/town-house-cavour-reggio-di-calabria
- **sito:** —
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Town%20House%20Cavour%2038.10756%2015.64412
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/town-house-cavour-reggio-di-calabria.it.html

### 15. Town House Morgana
- **id:** `8fe0965c-e6cc-4a0f-b9ca-6adde55cbbcc`
- **source:** hotel
- **slug:** `town-house-morgana-reggio-di-calabria`
- **città:** Reggio di Calabria
- **indirizzo:** Via Fata Morgana, 2c, 89125 Reggio Calabria (RC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/town-house-morgana-reggio-di-calabria
- **sito:** —
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Town%20House%20Morgana%2038.11314%2015.64955
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/town-house-morgana-reggio-di-calabria.it.html

### 16. Agriturismo Corte dei Landi
- **id:** `6b3badde-3165-41d8-a3c0-0459a35bb222`
- **source:** onboarding
- **slug:** `agriturismo-corte-dei-landi-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via del Castello, 33, 42124 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-dei-landi-reggio-nell-emilia
- **sito:** http://www.cortedeilandi.it/
- **Google Maps:** https://maps.google.com/?cid=7511095802037355947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-dei-landi-reggio-nell-emilia.it.html

### 17. Agriturismo La Razza
- **id:** `65335bb2-c003-456d-baae-b5638d951652`
- **source:** onboarding
- **slug:** `agriturismo-la-razza-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via Monterampino, 3, 42123 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-razza-reggio-nell-emilia
- **sito:** http://www.larazza.it/
- **Google Maps:** https://maps.google.com/?cid=4661911319456865707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-razza-reggio-nell-emilia.it.html

### 18. Albergo Ariosto
- **id:** `aad4e681-0a31-4f6a-a22d-039a7430dd17`
- **source:** onboarding
- **slug:** `albergo-ariosto-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via S. Rocco, 12/D, 42121 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ariosto-reggio-nell-emilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12848028422276796784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ariosto-reggio-nell-emilia.it.html

### 19. Antico Podere Emilia
- **id:** `742fba6a-2dc9-4026-b229-2b7c4b596ada`
- **source:** onboarding
- **slug:** `antico-podere-emilia-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via Carlo Darwin, 2, 42123 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-podere-emilia-reggio-nell-emilia
- **sito:** http://anticopodereemilia.it/
- **Google Maps:** https://maps.google.com/?cid=6173759705697059769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-podere-emilia-reggio-nell-emilia.it.html

### 20. Azienda Agricola Il Contadino di Punghellini
- **id:** `bb2a0d8f-aa7f-4a79-a099-8f163d8618c0`
- **source:** onboarding
- **slug:** `azienda-agricola-il-contadino-di-punghellini-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** V. Carlo Marx, 97, 42124 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-il-contadino-di-punghellini-reggio-nell-emilia
- **sito:** https://www.campagnamica.it/la-nostra-rete/agriturismo/azienda-agricola-il-contadino/
- **Google Maps:** https://maps.google.com/?cid=4305096820423727959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-il-contadino-di-punghellini-reggio-nell-emilia.it.html

### 21. B&B Dei Paduli
- **id:** `a52211c3-fc1c-4078-94be-b526794b9dbd`
- **source:** onboarding
- **slug:** `b-b-dei-paduli-campogalliano`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via Zimella, 77, 42122 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-paduli-campogalliano
- **sito:** https://bebreggioemilia.com/prenota/
- **Google Maps:** https://maps.google.com/?cid=17645477507853008946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-paduli-campogalliano.it.html

### 22. Bed&Basta City
- **id:** `d0f62ef4-3013-4c1c-aad1-fdb27d052229`
- **source:** onboarding
- **slug:** `bed-basta-city-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via Curtatone, 6, 42123 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-basta-city-reggio-nell-emilia
- **sito:** http://www.bedebasta.it/
- **Google Maps:** https://maps.google.com/?cid=6075388765459750222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-basta-city-reggio-nell-emilia.it.html

### 23. CONFIDENCE HOTEL NOVA
- **id:** `2d0f9bca-02c8-4954-b164-bd6758adeee2`
- **source:** onboarding
- **slug:** `confidence-hotel-nova-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via Guglielmo Tirelli, 9, 42123 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confidence-hotel-nova-reggio-nell-emilia
- **sito:** http://www.novahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16924222970754826098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confidence-hotel-nova-reggio-nell-emilia.it.html

### 24. CONFIDENCE HOTEL SAN MARCO
- **id:** `37b12e87-684b-415d-ad89-7e96fb0e00ec`
- **source:** onboarding
- **slug:** `confidence-hotel-san-marco-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Piazzale Guglielmo Marconi, 1, 42121 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confidence-hotel-san-marco-reggio-nell-emilia
- **sito:** http://www.hotelsanmarco-re.it/
- **Google Maps:** https://maps.google.com/?cid=8280064425797697301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confidence-hotel-san-marco-reggio-nell-emilia.it.html

### 25. CSHRE - City Style Hotel Reggio Emilia
- **id:** `7a117dbc-c490-439f-b2be-4441923f4d61`
- **source:** onboarding
- **slug:** `cshre-city-style-hotel-reggio-emilia-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Viale Regina Margherita, 30, 42124 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cshre-city-style-hotel-reggio-emilia-reggio-nell-emilia
- **sito:** http://www.citystylehotelreggioemilia.it/
- **Google Maps:** https://maps.google.com/?cid=17652955950268052782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cshre-city-style-hotel-reggio-emilia-reggio-nell-emilia.it.html

### 26. Locanda Sant'Ambrogio
- **id:** `9f1eca26-ed4c-4e01-b585-0732171bbead`
- **source:** onboarding
- **slug:** `locanda-sant-ambrogio-reggio-nell-emilia`
- **città:** Reggio nell'Emilia
- **indirizzo:** Via della Tibbia, 2/1, 42123 Reggio nell'Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sant-ambrogio-reggio-nell-emilia
- **sito:** http://www.locandasantambrogio.eu
- **Google Maps:** https://maps.google.com/?cid=17419700846899132208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sant-ambrogio-reggio-nell-emilia.it.html

### 27. Agriturismo Lucchetta
- **id:** `5a01518e-29fe-4f04-89a3-7dcb81e86173`
- **source:** onboarding
- **slug:** `agriturismo-lucchetta-reggiolo`
- **città:** Reggiolo
- **indirizzo:** Str. S. Venerio, n°86, 42046 Reggiolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lucchetta-reggiolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16836897412955351396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lucchetta-reggiolo.it.html

### 28. Hotel dei Gonzaga - Reggiolo, Reggio Emilia
- **id:** `eb7c43a8-1f74-4759-a7c1-08e4e0e12f4a`
- **source:** onboarding
- **slug:** `hotel-dei-gonzaga-reggiolo-reggio-emilia-reggiolo`
- **città:** Reggiolo
- **indirizzo:** Str. Malagoli, 5, 42046 Reggiolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-gonzaga-reggiolo-reggio-emilia-reggiolo
- **sito:** https://www.hoteldeigonzaga.com/
- **Google Maps:** https://maps.google.com/?cid=2934088601820868906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-gonzaga-reggiolo-reggio-emilia-reggiolo.it.html

### 29. Hotel Villa Nabila
- **id:** `610063fd-3552-4e8c-b4f6-950bbe314c11`
- **source:** onboarding
- **slug:** `hotel-villa-nabila-reggiolo`
- **città:** Reggiolo
- **indirizzo:** Viale Marconi, 4, 42046 Reggiolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-nabila-reggiolo
- **sito:** http://www.hotelvillanabila.it/
- **Google Maps:** https://maps.google.com/?cid=15369758730562240736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-nabila-reggiolo.it.html

### 30. Best Western Plus Eastgate Inn & Suites
- **id:** `55bfb1bd-7e45-4945-acb2-4aee35d64611`
- **source:** onboarding
- **slug:** `best-western-plus-eastgate-inn-suites-regina`
- **città:** Regina
- **indirizzo:** 3840 Eastgate Drive, Regina, SK S4Z 1A5, Canada
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-eastgate-inn-suites-regina
- **sito:** https://www.bestwestern.com/en_US/book/hotels-in-regina/best-western-plus-eastgate-inn-suites/propertyCode.68028.html
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Best%20Western%20Plus%20Eastgate%20Inn%20%26%20Suites%2050.4739%20-104.5694
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-eastgate-inn-suites-regina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
