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

## Batch 115 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Vecchio Scarpone
- **id:** `951f8c42-bcde-4724-8940-a4af8f34bbe3`
- **source:** onboarding
- **slug:** `albergo-ristorante-vecchio-scarpone-baceno`
- **città:** Baceno
- **indirizzo:** Via Roma, 48, 28861 Baceno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-vecchio-scarpone-baceno
- **sito:** http://www.albergovecchioscarpone.com/
- **Google Maps:** https://maps.google.com/?cid=11437304684697650912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-vecchio-scarpone-baceno.it.html

### 2. B&B Casa Fattorini
- **id:** `01060299-c545-4f54-9ba6-eca6a1660b4a`
- **source:** onboarding
- **slug:** `b-b-casa-fattorini-baceno`
- **città:** Baceno
- **indirizzo:** Via Roma, 77, 28861 Baceno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-fattorini-baceno
- **sito:** https://tripsit.cyou/casa-fattorini-azg4v9
- **Google Maps:** https://maps.google.com/?cid=11443334163165355555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-fattorini-baceno.it.html

### 3. B&B La Beula
- **id:** `5440a79f-6e21-4e08-8c1a-e2b3c7b417e5`
- **source:** onboarding
- **slug:** `b-b-la-beula-baceno`
- **città:** Baceno
- **indirizzo:** Frazione Beola, 2, 28861 Baceno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-beula-baceno
- **sito:** http://www.labeula.it/
- **Google Maps:** https://maps.google.com/?cid=4552138381169449714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-beula-baceno.it.html

### 4. Casa Vacanza
- **id:** `a151660b-e65f-43d9-b9f8-cbed6d8762de`
- **source:** onboarding
- **slug:** `casa-vacanza-baceno`
- **città:** Baceno
- **indirizzo:** Via Roma, 49, 28861 Baceno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-baceno
- **sito:** http://booking.com/
- **Google Maps:** https://maps.google.com/?cid=13872576540327884133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-baceno.it.html

### 5. Baia Flegrea Meublè
- **id:** `60652740-522d-4b22-9dd7-71910e9d940a`
- **source:** onboarding
- **slug:** `baia-flegrea-meuble-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Francesco Petrarca, 19, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baia-flegrea-meuble-bacoli
- **sito:** https://baiaflegrea.it/
- **Google Maps:** https://maps.google.com/?cid=7154799014733693171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baia-flegrea-meuble-bacoli.it.html

### 6. Cala Moresca
- **id:** `91ff36cd-1bb9-4188-af4b-df2bc2579b80`
- **source:** onboarding
- **slug:** `cala-moresca-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Faro, 44, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cala-moresca-bacoli
- **sito:** http://www.calamoresca.it/
- **Google Maps:** https://maps.google.com/?cid=1916700371517317121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cala-moresca-bacoli.it.html

### 7. Calea Hotel
- **id:** `a5f35dec-c28c-4cdf-9d49-aa91d315953c`
- **source:** onboarding
- **slug:** `calea-hotel-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Lido Miliscola, 31, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calea-hotel-bacoli
- **sito:** https://caleahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5528730504509493811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calea-hotel-bacoli.it.html

### 8. Domus Diana Baia
- **id:** `5e57624d-e098-43bb-919f-01be2e30e3b4`
- **source:** onboarding
- **slug:** `domus-diana-baia-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Sella di Baia, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-diana-baia-bacoli
- **sito:** https://www.domusdianabaia.it/
- **Google Maps:** https://maps.google.com/?cid=7956031877027397177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-diana-baia-bacoli.it.html

### 9. Hotel Cocceio
- **id:** `176bb173-818b-4bf5-9000-e3f7acda17df`
- **source:** onboarding
- **slug:** `hotel-cocceio-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Scalandrone, 109, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cocceio-bacoli
- **sito:** https://www.hotelcocceio.it/
- **Google Maps:** https://maps.google.com/?cid=9050907017036206382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cocceio-bacoli.it.html

### 10. Hotel Villa Del Mare Ho.Gi. Srl
- **id:** `973e8997-6018-493c-9ffb-1517cb29839d`
- **source:** onboarding
- **slug:** `hotel-villa-del-mare-ho-gi-srl-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Sacello di Miseno, 69, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-del-mare-ho-gi-srl-bacoli
- **sito:** http://www.hotelvilladelmare.it/
- **Google Maps:** https://maps.google.com/?cid=13992386048067679337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-del-mare-ho-gi-srl-bacoli.it.html

### 11. Il Barbacane
- **id:** `fc6d5f32-2c6a-4d89-888c-a40b005510e1`
- **source:** onboarding
- **slug:** `il-barbacane-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Castello, 2, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-barbacane-bacoli
- **sito:** https://www.ilbarbacane.it/
- **Google Maps:** https://maps.google.com/?cid=18192185016041235023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-barbacane-bacoli.it.html

### 12. La Sabbia Rooms
- **id:** `1144c603-4f29-43f4-bebf-cdf772199f9e`
- **source:** onboarding
- **slug:** `la-sabbia-rooms-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Molo di Baia, 1, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sabbia-rooms-bacoli
- **sito:** https://linktr.ee/lasabbiarooms
- **Google Maps:** https://maps.google.com/?cid=15226729133557291754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sabbia-rooms-bacoli.it.html

### 13. Pharus Miseni suites and rooms
- **id:** `558799a0-f76d-46b8-b455-5cc1e2ea70bd`
- **source:** onboarding
- **slug:** `pharus-miseni-suites-and-rooms-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Faro, 42, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pharus-miseni-suites-and-rooms-bacoli
- **sito:** https://www.pharusmiseni.it/
- **Google Maps:** https://maps.google.com/?cid=10840147040335633173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pharus-miseni-suites-and-rooms-bacoli.it.html

### 14. Relais Tiaré Bed and Breakfast
- **id:** `60f6dbf9-9f5b-4f4a-8c6f-2d814a8c47da`
- **source:** onboarding
- **slug:** `relais-tiare-bed-and-breakfast-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Cicerone, 35, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-tiare-bed-and-breakfast-bacoli
- **sito:** http://www.relais-tiare.com/
- **Google Maps:** https://maps.google.com/?cid=12978339355118427050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-tiare-bed-and-breakfast-bacoli.it.html

### 15. Villa Aragonese Rooms
- **id:** `68ca0270-7198-4868-a3d3-dfcabd7b7b4c`
- **source:** onboarding
- **slug:** `villa-aragonese-rooms-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Torregaveta, 123, 80070 Monte di Procida NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aragonese-rooms-bacoli
- **sito:** https://villaaragonese.it/rooms/
- **Google Maps:** https://maps.google.com/?cid=17434994359439166753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aragonese-rooms-bacoli.it.html

### 16. Villa Edelweiss
- **id:** `d8ca4c5b-cc99-4ee1-ab84-b2d77a20c902`
- **source:** onboarding
- **slug:** `villa-edelweiss-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Fusaro, 33, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-edelweiss-bacoli
- **sito:** https://villa-edelweiss.goitalytravel.top/
- **Google Maps:** https://maps.google.com/?cid=7010677290280520025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-edelweiss-bacoli.it.html

### 17. Villa Gervasio
- **id:** `02a18c0b-cbfd-47f5-a0f1-831bf613e422`
- **source:** onboarding
- **slug:** `villa-gervasio-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Bellavista, 176, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gervasio-bacoli
- **sito:** http://www.villagervasio.it/
- **Google Maps:** https://maps.google.com/?cid=12846049395754473811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gervasio-bacoli.it.html

### 18. Villa Oteri Rooms & Bistrot
- **id:** `d729ffd0-bc75-4856-a522-443f4481d1f8`
- **source:** onboarding
- **slug:** `villa-oteri-rooms-bistrot-bacoli`
- **città:** Bacoli
- **indirizzo:** Via Miliscola, 22, 80070 Bacoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-oteri-rooms-bistrot-bacoli
- **sito:** https://www.villaoteri.it/
- **Google Maps:** https://maps.google.com/?cid=18302494744220613611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-oteri-rooms-bistrot-bacoli.it.html

### 19. Agriturismo L'Adagio
- **id:** `5a13cab1-2323-47d0-bcb0-ca4c628ded08`
- **source:** onboarding
- **slug:** `agriturismo-l-adagio-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Ortai, 15, 18010 Badalucco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-adagio-badalucco
- **sito:** http://www.agriturismoladagio.it/
- **Google Maps:** https://maps.google.com/?cid=9375994896812010171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-adagio-badalucco.it.html

### 20. Albergo Graziella Arma di Taggia
- **id:** `1bbb4085-0dc9-40d5-9cdb-961368b2071e`
- **source:** onboarding
- **slug:** `albergo-graziella-arma-di-taggia-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Lido, 3, 18018 Arma di Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-graziella-arma-di-taggia-badalucco
- **sito:** https://graziellahotel.it/
- **Google Maps:** https://maps.google.com/?cid=1252283197329816786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-graziella-arma-di-taggia-badalucco.it.html

### 21. Albergo Lucciola Riviera dei Fiori
- **id:** `e6bd22af-3c39-405f-9259-739a452f1728`
- **source:** onboarding
- **slug:** `albergo-lucciola-riviera-dei-fiori-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Gianni Cozzi, 4, 18010 Santo Stefano al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lucciola-riviera-dei-fiori-badalucco
- **sito:** http://www.albergolucciola.com/
- **Google Maps:** https://maps.google.com/?cid=17244568743831590481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lucciola-riviera-dei-fiori-badalucco.it.html

### 22. Best Western Hotel Anthurium
- **id:** `f605ba15-b8ae-437a-a0f3-6f1284400fbc`
- **source:** onboarding
- **slug:** `best-western-hotel-anthurium-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Aurelia Levante, 2/18, 18010 Santo Stefano al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-anthurium-badalucco
- **sito:** http://www.hotelanthurium.it/
- **Google Maps:** https://maps.google.com/?cid=1654743376480057625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-anthurium-badalucco.it.html

### 23. Hotel Arma
- **id:** `09ab2649-998b-4275-869d-c8e0fcaa3f5e`
- **source:** onboarding
- **slug:** `hotel-arma-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Aurelia Levante, 18018 Arma di Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arma-badalucco
- **sito:** http://www.hotelarma.it/
- **Google Maps:** https://maps.google.com/?cid=8420999536419070807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arma-badalucco.it.html

### 24. Hotel Ideal
- **id:** `8c619d5e-5b14-4be0-80b5-a3af16e05369`
- **source:** onboarding
- **slug:** `hotel-ideal-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Lungomare, 25, 18018 Arma di Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ideal-badalucco
- **sito:** http://www.hotel-ideal.it/
- **Google Maps:** https://maps.google.com/?cid=7892840618460912199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ideal-badalucco.it.html

### 25. Hotel Jean Marie
- **id:** `6ffa1af7-fae1-4325-b0bb-f49ab70e883f`
- **source:** onboarding
- **slug:** `hotel-jean-marie-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Andrea Doria, 40, 18018 Arma di Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-jean-marie-badalucco
- **sito:** http://www.hoteljeanmarie.it/
- **Google Maps:** https://maps.google.com/?cid=9673140324060113405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-jean-marie-badalucco.it.html

### 26. Hotel Svizzera
- **id:** `f06217ce-d2ec-4e06-a325-7ae1a1073f45`
- **source:** onboarding
- **slug:** `hotel-svizzera-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Lungomare, 123, 18018 Arma di Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-svizzera-badalucco
- **sito:** http://www.hotelsvizzera.it/
- **Google Maps:** https://maps.google.com/?cid=1757479447789288830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-svizzera-badalucco.it.html

### 27. Il Poggio di Maro'
- **id:** `f5a24eb5-524e-4148-a295-d7d784034b9e`
- **source:** onboarding
- **slug:** `il-poggio-di-maro-badalucco`
- **città:** Badalucco
- **indirizzo:** Regione Poggio, 10, 18010 Badalucco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-di-maro-badalucco
- **sito:** http://www.ilpoggiodimaro.it/
- **Google Maps:** https://maps.google.com/?cid=9230488797866943805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-di-maro-badalucco.it.html

### 28. Il Ricamo
- **id:** `10a11da7-4964-4760-b452-396a4014a44b`
- **source:** onboarding
- **slug:** `il-ricamo-badalucco`
- **città:** Badalucco
- **indirizzo:** Via Giobatta Boeri, 3, 18010 Badalucco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ricamo-badalucco
- **sito:** https://vacationrentalsinspect.com/il-ricamo-italy
- **Google Maps:** https://maps.google.com/?cid=18028287759281914829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ricamo-badalucco.it.html

### 29. Le Macine del Confluente B. & B.
- **id:** `5b16448d-092e-481b-8e6d-ae5cce92ecf0`
- **source:** onboarding
- **slug:** `le-macine-del-confluente-b-b-badalucco`
- **città:** Badalucco
- **indirizzo:** Loc, Località Oxentina, snc, 18010 Badalucco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-macine-del-confluente-b-b-badalucco
- **sito:** https://www.lemacinedelconfluente.com/
- **Google Maps:** https://maps.google.com/?cid=6331707122867378919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-macine-del-confluente-b-b-badalucco.it.html

### 30. Ristorante Albergo Santo Spirito
- **id:** `a1807b96-18cd-4c0d-a54d-111b02cee54e`
- **source:** onboarding
- **slug:** `ristorante-albergo-santo-spirito-badalucco`
- **città:** Badalucco
- **indirizzo:** Piazza Roma, 23, 18010 Molini di Triora IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-santo-spirito-badalucco
- **sito:** http://www.ristorantesantospirito.com/
- **Google Maps:** https://maps.google.com/?cid=3746815600420128223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-santo-spirito-badalucco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
