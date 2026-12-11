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

## Batch 152 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B LA LOCANDA
- **id:** `456974c8-8e12-4f49-b864-6c111f63c84a`
- **source:** onboarding
- **slug:** `b-b-la-locanda-bella`
- **città:** Bella
- **indirizzo:** Via Barricate, 85051 Bella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-bella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17019977898224419608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-bella.it.html

### 2. Bed & Breakfast Bella Basilicata
- **id:** `f8b8d3a3-6832-427f-95cf-6e20d4b2a9f7`
- **source:** onboarding
- **slug:** `bed-breakfast-bella-basilicata-bella`
- **città:** Bella
- **indirizzo:** Corso Italia 6 QG6R+P7, 85051 Bella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-bella-basilicata-bella
- **sito:** http://bellabasilicata.it/
- **Google Maps:** https://maps.google.com/?cid=14805642485420189203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-bella-basilicata-bella.it.html

### 3. Terrazza sul Cielo
- **id:** `97007d6c-1d68-49c3-b473-a83eb8c7ccd4`
- **source:** onboarding
- **slug:** `terrazza-sul-cielo-bella`
- **città:** Bella
- **indirizzo:** Via Mattinella, 9, 85051 Bella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-sul-cielo-bella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8050400530576207892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-sul-cielo-bella.it.html

### 4. Agriturismo Il Colle Bellagio
- **id:** `ae0ea0ca-c346-4e9a-9111-dd4cc0ac4905`
- **source:** onboarding
- **slug:** `agriturismo-il-colle-bellagio-bellagio`
- **città:** Bellagio
- **indirizzo:** Viale Domenico Vitali, 44, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-colle-bellagio-bellagio
- **sito:** https://www.agriturismoilcollebellagio.it/
- **Google Maps:** https://maps.google.com/?cid=5502208228401709835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-colle-bellagio-bellagio.it.html

### 5. Agriturismo La Derta
- **id:** `2c6c3c40-9fac-459f-a9bb-529590a425b7`
- **source:** onboarding
- **slug:** `agriturismo-la-derta-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Teresa Ciceri, 15, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-derta-bellagio
- **sito:** http://www.laderta.it/
- **Google Maps:** https://maps.google.com/?cid=5956016458146311259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-derta-bellagio.it.html

### 6. Alla Torretta
- **id:** `e4930f7c-49e6-448e-b4a6-19a9ad5ba3b3`
- **source:** onboarding
- **slug:** `alla-torretta-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Nuova, 3, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-torretta-bellagio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15994910830304659522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-torretta-bellagio.it.html

### 7. Andirivieni Bellagio Guest House
- **id:** `d64305eb-b7f1-46bf-8cec-ee4445dd3cbb`
- **source:** onboarding
- **slug:** `andirivieni-bellagio-guest-house-bellagio`
- **città:** Bellagio
- **indirizzo:** Piazza Pietro Redaelli, 3, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/andirivieni-bellagio-guest-house-bellagio
- **sito:** http://www.andirivienibellagio.com/
- **Google Maps:** https://maps.google.com/?cid=8442303978926457826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/andirivieni-bellagio-guest-house-bellagio.it.html

### 8. Aqua&co
- **id:** `9db9ef37-5e25-4114-addc-0ee64ae718bf`
- **source:** onboarding
- **slug:** `aqua-co-bellagio`
- **città:** Bellagio
- **indirizzo:** V. Privata Cava, 3, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqua-co-bellagio
- **sito:** http://www.aquaecobellagio.com/en/contacts/
- **Google Maps:** https://maps.google.com/?cid=14090294350350675030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqua-co-bellagio.it.html

### 9. B&B Selve di Rògaro
- **id:** `df097ade-f259-4f23-a879-8179cecc3152`
- **source:** onboarding
- **slug:** `b-b-selve-di-rogaro-bellagio`
- **città:** Bellagio
- **indirizzo:** Via IV Novembre, 4, 22010 Tremezzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-selve-di-rogaro-bellagio
- **sito:** http://www.bbselvedirogaro.com/
- **Google Maps:** https://maps.google.com/?cid=8532276270073285184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-selve-di-rogaro-bellagio.it.html

### 10. B&B Villa la Rosa
- **id:** `d42b96af-2a9a-4115-9c48-d8695ef69d0c`
- **source:** onboarding
- **slug:** `b-b-villa-la-rosa-bellagio`
- **città:** Bellagio
- **indirizzo:** Via dei Pini, 26, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-la-rosa-bellagio
- **sito:** https://www.villalarosabellagio.it/
- **Google Maps:** https://maps.google.com/?cid=10084667526364509435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-la-rosa-bellagio.it.html

### 11. Bellagio Bed and Breakfast
- **id:** `c0b0738e-41ae-4200-a8a9-7617ef41b8a9`
- **source:** onboarding
- **slug:** `bellagio-bed-and-breakfast-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Paolo Carcano, 79, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellagio-bed-and-breakfast-bellagio
- **sito:** https://bellagiobedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=1602823823359676777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellagio-bed-and-breakfast-bellagio.it.html

### 12. Charming Bellagio Boutique Hotel
- **id:** `a449436d-59e0-4d78-b244-1ce8384ac323`
- **source:** onboarding
- **slug:** `charming-bellagio-boutique-hotel-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Crotto Pescallo, 2, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charming-bellagio-boutique-hotel-bellagio
- **sito:** http://www.charmingbellagio.com/
- **Google Maps:** https://maps.google.com/?cid=6697451880055723934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charming-bellagio-boutique-hotel-bellagio.it.html

### 13. Domus Bellagio
- **id:** `e3d8e378-7ca9-4f9b-8d21-197bca74c603`
- **source:** onboarding
- **slug:** `domus-bellagio-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Parrocchiale, 11, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-bellagio-bellagio
- **sito:** https://domusbellagio.it/
- **Google Maps:** https://maps.google.com/?cid=6521529281135765876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-bellagio-bellagio.it.html

### 14. Hotel Bellagio
- **id:** `a18cf5d6-cfbf-4d45-8e2c-6d1c17d4e9fc`
- **source:** onboarding
- **slug:** `hotel-bellagio-bellagio`
- **città:** Bellagio
- **indirizzo:** Salita Grandi, 6, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellagio-bellagio
- **sito:** http://www.hotelbellagio.it/
- **Google Maps:** https://maps.google.com/?cid=35030320403357461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellagio-bellagio.it.html

### 15. Hotel Ristorante Suisse Bellagio
- **id:** `03d3a776-73fc-43f1-95f5-376d276c23e0`
- **source:** onboarding
- **slug:** `hotel-ristorante-suisse-bellagio-bellagio`
- **città:** Bellagio
- **indirizzo:** P.za Giuseppe Mazzini, 8/10, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-suisse-bellagio-bellagio
- **sito:** http://www.hotelsuissebellagio.it/
- **Google Maps:** https://maps.google.com/?cid=3759007503952025131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-suisse-bellagio-bellagio.it.html

### 16. Locanda Barchetta - Room Rental
- **id:** `8b69dacc-45da-4f91-9909-b239263cd4ee`
- **source:** onboarding
- **slug:** `locanda-barchetta-room-rental-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Centrale, 13, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-barchetta-room-rental-bellagio
- **sito:** https://www.ristorantebarchetta.com/
- **Google Maps:** https://maps.google.com/?cid=16742434247553149880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-barchetta-room-rental-bellagio.it.html

### 17. Locanda della Maria
- **id:** `b9496af8-ce31-42b6-9a1c-48def98b631f`
- **source:** onboarding
- **slug:** `locanda-della-maria-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Lodovico Loreti, 5, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-maria-bellagio
- **sito:** http://www.bookingbellagio.com/
- **Google Maps:** https://maps.google.com/?cid=4044801524637292955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-maria-bellagio.it.html

### 18. Luxury Lodges
- **id:** `738bd261-2c0f-4aa6-bece-9427937b92ce`
- **source:** onboarding
- **slug:** `luxury-lodges-bellagio`
- **città:** Bellagio
- **indirizzo:** V. Valassina, 170/C, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-lodges-bellagio
- **sito:** https://www.glampingbellagio.com/
- **Google Maps:** https://maps.google.com/?cid=9845305259741145275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-lodges-bellagio.it.html

### 19. Miralago B&B and Apartments
- **id:** `abbe4c0f-663d-4c53-bf8b-4e71d6de70e3`
- **source:** onboarding
- **slug:** `miralago-b-b-and-apartments-bellagio`
- **città:** Bellagio
- **indirizzo:** Via Pescallo, 19, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miralago-b-b-and-apartments-bellagio
- **sito:** https://www.miralagobellagio.com/
- **Google Maps:** https://maps.google.com/?cid=10107907091209063609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miralago-b-b-and-apartments-bellagio.it.html

### 20. Residence la Limonera
- **id:** `6f78b0f2-6851-4971-96ac-651481e29511`
- **source:** onboarding
- **slug:** `residence-la-limonera-bellagio`
- **città:** Bellagio
- **indirizzo:** Via C. Bellosio, 2, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-limonera-bellagio
- **sito:** http://www.residencelalimonera.com/
- **Google Maps:** https://maps.google.com/?cid=313299765047478172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-limonera-bellagio.it.html

### 21. Ristorante Albergo La Genzianella
- **id:** `9f129a5e-91df-4a6f-b0f4-84eb9a6eaca7`
- **source:** onboarding
- **slug:** `ristorante-albergo-la-genzianella-bellagio`
- **città:** Bellagio
- **indirizzo:** Localita San Primo, 4, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-la-genzianella-bellagio
- **sito:** https://www.ristorantealbergolagenzianella.it/
- **Google Maps:** https://maps.google.com/?cid=15364331113467800829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-la-genzianella-bellagio.it.html

### 22. The Iconic Lodge
- **id:** `55fa7c47-8b0a-460f-b310-d3db6c263569`
- **source:** onboarding
- **slug:** `the-iconic-lodge-bellagio`
- **città:** Bellagio
- **indirizzo:** V. Valassina, 183, 22021 Bellagio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-iconic-lodge-bellagio
- **sito:** https://theiconiclodge.com/pages/hospitality-iconic-lodge
- **Google Maps:** https://maps.google.com/?cid=4625293407531263283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-iconic-lodge-bellagio.it.html

### 23. Albergo Ristorante All'Orrido
- **id:** `30ebec6a-2f27-4c1b-bdc5-6baf6519d008`
- **source:** onboarding
- **slug:** `albergo-ristorante-all-orrido-bellano`
- **città:** Bellano
- **indirizzo:** Via XX Settembre, 19, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-all-orrido-bellano
- **sito:** https://albergo-ristorante-allorrido.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=14547937468476147746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-all-orrido-bellano.it.html

### 24. B&B Il Vicolo agli Orti
- **id:** `622c4d4e-d808-4b60-9208-8d7522fd833f`
- **source:** onboarding
- **slug:** `b-b-il-vicolo-agli-orti-bellano`
- **città:** Bellano
- **indirizzo:** Via Agli Orti, 1, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicolo-agli-orti-bellano
- **sito:** https://bebvicoloagliorti.it/
- **Google Maps:** https://maps.google.com/?cid=11271035086904089813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicolo-agli-orti-bellano.it.html

### 25. Bed and Breakfast del Viandante
- **id:** `ba4acf2c-835e-44b6-848d-7dc95ad54aa7`
- **source:** onboarding
- **slug:** `bed-and-breakfast-del-viandante-bellano`
- **città:** Bellano
- **indirizzo:** Frazione Lezzeno, 19, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-del-viandante-bellano
- **sito:** http://www.bebviandante.com/
- **Google Maps:** https://maps.google.com/?cid=12329918515388989726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-del-viandante-bellano.it.html

### 26. Bed and Rider "la tana del Biker"
- **id:** `04acb109-0b1f-4f6a-99a6-83eea7266736`
- **source:** onboarding
- **slug:** `bed-and-rider-la-tana-del-biker-bellano`
- **città:** Bellano
- **indirizzo:** Via Taceno, 6, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-rider-la-tana-del-biker-bellano
- **sito:** https://airbnb.com/h/bedandriderroom1
- **Google Maps:** https://maps.google.com/?cid=16764271928559074453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-rider-la-tana-del-biker-bellano.it.html

### 27. Hotel Il Portichetto
- **id:** `6b73c74d-1abe-41b1-a0f5-6259e916bfbd`
- **source:** hotel
- **slug:** `hotel-il-portichetto-bellano`
- **città:** Bellano
- **indirizzo:** Via del Castellano, 9, 23828 Vezio LC, Italy
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-portichetto-bellano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17983514358692089232&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-portichetto-bellano.it.html

### 28. Hotel Lauro
- **id:** `31d99266-f385-44b6-9f57-0ad05b79a826`
- **source:** onboarding
- **slug:** `hotel-lauro-bellano`
- **città:** Bellano
- **indirizzo:** Contrada Larga, 12, 22010 Santa Maria Rezzonico CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lauro-bellano
- **sito:** http://www.hotellauro.com/
- **Google Maps:** https://maps.google.com/?cid=9905485510613332615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lauro-bellano.it.html

### 29. Hotel Restaurant Meridiana
- **id:** `40c865fe-8b43-4e63-b559-34e0f2efdfcf`
- **source:** onboarding
- **slug:** `hotel-restaurant-meridiana-bellano`
- **città:** Bellano
- **indirizzo:** Via Carlo Alberto, 19, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-meridiana-bellano
- **sito:** http://www.meridianotel.it/
- **Google Maps:** https://maps.google.com/?cid=1942210767540059604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-meridiana-bellano.it.html

### 30. Il Pontile Historic Center with AC by villavistalago Bellano
- **id:** `f13815dc-e68a-48ef-a741-364f56fd04e5`
- **source:** onboarding
- **slug:** `il-pontile-historic-center-with-ac-by-villavista-bellano`
- **città:** Bellano
- **indirizzo:** Via Vittorio Veneto, 2, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pontile-historic-center-with-ac-by-villavista-bellano
- **sito:** https://www.villavistalago.it/en
- **Google Maps:** https://maps.google.com/?cid=7057802938266840189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pontile-historic-center-with-ac-by-villavista-bellano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
