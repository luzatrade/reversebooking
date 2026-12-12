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

## Batch 033 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Dulcius ex asperis Bed & breakfast
- **id:** `d02aa154-e3c7-434e-a59b-e3dc50a77f5b`
- **source:** onboarding
- **slug:** `dulcius-ex-asperis-bed-breakfast-albera-ligure`
- **città:** Albera Ligure
- **indirizzo:** Località Casa Lucchelli, 27050 Casa Zanré-lucchelli PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dulcius-ex-asperis-bed-breakfast-albera-ligure
- **sito:** https://dulcius-ex-asperis-bed-breakfast.sumupstore.com/
- **Google Maps:** https://maps.google.com/?cid=3838708944878260682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dulcius-ex-asperis-bed-breakfast-albera-ligure.it.html

### 2. Hotel Ristorante Da Bruno
- **id:** `abba2664-626d-4b70-b611-e231c3e59d4d`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-bruno-albera-ligure`
- **città:** Albera Ligure
- **indirizzo:** Loc. San Nazzaro, 11, 15060 Albera Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-bruno-albera-ligure
- **sito:** https://hotel-ristorante-da-bruno.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=5026978305042104808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-bruno-albera-ligure.it.html

### 3. L'Antica dimora sul fiume
- **id:** `d510c2e9-fd97-4a74-abc0-bbff0dca975b`
- **source:** onboarding
- **slug:** `l-antica-dimora-sul-fiume-albera-ligure`
- **città:** Albera Ligure
- **indirizzo:** Via Vecchia Centro, 7, 15060 Astrata AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antica-dimora-sul-fiume-albera-ligure
- **sito:** http://anticadimorasulfiume.it/
- **Google Maps:** https://maps.google.com/?cid=5130081230565945783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antica-dimora-sul-fiume-albera-ligure.it.html

### 4. La Casa di Nonna Pina
- **id:** `65c4b4fc-0cf9-45a7-8a20-a947841c0778`
- **source:** onboarding
- **slug:** `la-casa-di-nonna-pina-albera-ligure`
- **città:** Albera Ligure
- **indirizzo:** frazione Vigo 13, 15060 Albera Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-nonna-pina-albera-ligure
- **sito:** https://linktr.ee/lacasadinonnapina
- **Google Maps:** https://maps.google.com/?cid=17123225035453242879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-nonna-pina-albera-ligure.it.html

### 5. Arboris Belli Hotel
- **id:** `57efe114-164a-427c-b9d5-7f564d98fa4c`
- **source:** onboarding
- **slug:** `arboris-belli-hotel-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Indipendenza, 49/c, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arboris-belli-hotel-alberobello
- **sito:** http://www.arborisbellihotel.com/
- **Google Maps:** https://maps.google.com/?cid=307579488022001102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arboris-belli-hotel-alberobello.it.html

### 6. Aria di Casa Country Resort
- **id:** `558fbe38-b7d6-4d95-96d5-adac271b0c20`
- **source:** onboarding
- **slug:** `aria-di-casa-country-resort-cant`
- **città:** Alberobello
- **indirizzo:** Via Malvischi, 20, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aria-di-casa-country-resort-cant
- **sito:** http://www.ariadicasabb.it/
- **Google Maps:** https://maps.google.com/?cid=8978996267401412347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aria-di-casa-country-resort-cant.it.html

### 7. Casa Albergo Sant'Antonio
- **id:** `2b32bdb4-4d6c-46d6-a60f-5ba2728d0339`
- **source:** onboarding
- **slug:** `casa-albergo-sant-antonio-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Isonzo, 8A, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-albergo-sant-antonio-alberobello
- **sito:** https://www.santantonioalbergo.com/
- **Google Maps:** https://maps.google.com/?cid=6763402269065095360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-albergo-sant-antonio-alberobello.it.html

### 8. Grand Hotel La Chiusa di Chietri
- **id:** `443a935e-eb90-4d17-bdcd-3a60c2108a22`
- **source:** onboarding
- **slug:** `grand-hotel-la-chiusa-di-chietri-alberobello`
- **città:** Alberobello
- **indirizzo:** SS 172 dei Trulli, km 29, 800, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-la-chiusa-di-chietri-alberobello
- **sito:** https://www.lachiusadichietri.com/entra-2/hotel/
- **Google Maps:** https://maps.google.com/?cid=11304485951298098606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-la-chiusa-di-chietri-alberobello.it.html

### 9. Grand Hotel Olimpo
- **id:** `9c9a5b3b-1d1b-45d9-a080-11413cdf6c5a`
- **source:** onboarding
- **slug:** `grand-hotel-olimpo-alberobello`
- **città:** Alberobello
- **indirizzo:** Via 7 Liberatori della Selva, 4b, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-olimpo-alberobello
- **sito:** http://www.grandhotelolimpo.it/
- **Google Maps:** https://maps.google.com/?cid=13000943499788699664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-olimpo-alberobello.it.html

### 10. Hotel "Ramapendula"
- **id:** `3769b324-b74a-4659-9abf-e7fe29c8e7fe`
- **source:** onboarding
- **slug:** `hotel-ramapendula-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Locorotondo, Snc, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ramapendula-alberobello
- **sito:** https://ramapendula.com-book.com/
- **Google Maps:** https://maps.google.com/?cid=16380862905045247244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ramapendula-alberobello.it.html

### 11. Hotel Astoria
- **id:** `36f65452-5269-4cb1-883a-dbc24f2e293a`
- **source:** onboarding
- **slug:** `hotel-astoria-alberobello`
- **città:** Alberobello
- **indirizzo:** Viale Bari, 11, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-alberobello
- **sito:** http://www.astoriaweb.it/
- **Google Maps:** https://maps.google.com/?cid=2974075216504886297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-alberobello.it.html

### 12. Hotel Colle del Sole
- **id:** `f717e273-e99d-4d1b-82f4-e5c8b4809541`
- **source:** onboarding
- **slug:** `hotel-colle-del-sole-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Indipendenza, 63, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colle-del-sole-alberobello
- **sito:** http://www.hotelcolledelsole.it/
- **Google Maps:** https://maps.google.com/?cid=10316522554979066107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colle-del-sole-alberobello.it.html

### 13. Hotel Cuor Di Puglia
- **id:** `a11ddcdf-2320-4da0-8cd1-ec1dd796a052`
- **source:** onboarding
- **slug:** `hotel-cuor-di-puglia-alberobello`
- **città:** Alberobello
- **indirizzo:** Via M.Viterbo, 3, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cuor-di-puglia-alberobello
- **sito:** http://www.cuordipuglia.it/
- **Google Maps:** https://maps.google.com/?cid=17476442636664979995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cuor-di-puglia-alberobello.it.html

### 14. Hotel Donatello Alberobello
- **id:** `4769911a-d078-46b7-bb73-5312b8185ba0`
- **source:** onboarding
- **slug:** `hotel-donatello-alberobello-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Angelo Turi, 96, 70011 Coreggia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-donatello-alberobello-alberobello
- **sito:** http://www.donatello.it/
- **Google Maps:** https://maps.google.com/?cid=9860363317791252883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-donatello-alberobello-alberobello.it.html

### 15. Hotel Lanzillotta
- **id:** `367363a9-915f-4a9d-af8e-ff4d3bad6018`
- **source:** onboarding
- **slug:** `hotel-lanzillotta-alberobello`
- **città:** Alberobello
- **indirizzo:** Piazza Re Ferdinando IV di Borbone , numero 33, 70011, Piazza Re Ferdinando IV di Borbone, 31, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lanzillotta-alberobello
- **sito:** http://www.hotellanzillotta.it/
- **Google Maps:** https://maps.google.com/?cid=10690171529457660076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lanzillotta-alberobello.it.html

### 16. Hotel Silva
- **id:** `ea8ef7b5-a02d-42db-a7e5-778687e5b9e2`
- **source:** onboarding
- **slug:** `hotel-silva-alberobello`
- **città:** Alberobello
- **indirizzo:** Largo Svevo Italo, 7, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-silva-alberobello
- **sito:** http://www.hotel-silva.it/
- **Google Maps:** https://maps.google.com/?cid=9419973587095185300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-silva-alberobello.it.html

### 17. Hotel Sovrano
- **id:** `0984e450-35a9-49a6-9947-d4458bdce9b7`
- **source:** onboarding
- **slug:** `hotel-sovrano-alberobello`
- **città:** Alberobello
- **indirizzo:** Viale Alcide De Gasperi, 2, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sovrano-alberobello
- **sito:** http://hotelsovrano.it/
- **Google Maps:** https://maps.google.com/?cid=17967954354894476524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sovrano-alberobello.it.html

### 18. I Trulli del Fauno
- **id:** `938901ba-f93d-4669-8a5d-d29315f05a98`
- **source:** onboarding
- **slug:** `i-trulli-del-fauno-alberobello`
- **città:** Alberobello
- **indirizzo:** Strada Comunale Gabellota, 15c, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-trulli-del-fauno-alberobello
- **sito:** http://www.itrullidelfauno.it/
- **Google Maps:** https://maps.google.com/?cid=12722569694128762364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-trulli-del-fauno-alberobello.it.html

### 19. Le Alcove Luxury Hotel nei Trulli
- **id:** `f152fcb8-41a9-4cdc-aecc-5a32e5b0e91f`
- **source:** onboarding
- **slug:** `le-alcove-luxury-hotel-nei-trulli-alberobello`
- **città:** Alberobello
- **indirizzo:** Piazza Re Ferdinando IV di Borbone, 7, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-alcove-luxury-hotel-nei-trulli-alberobello
- **sito:** http://www.lealcove.it/
- **Google Maps:** https://maps.google.com/?cid=8430468849017143409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-alcove-luxury-hotel-nei-trulli-alberobello.it.html

### 20. Le Corti del Casale - Bed & Breakfast
- **id:** `d08c0082-fdec-48e1-a4a9-0ec4d6325991`
- **source:** onboarding
- **slug:** `le-corti-del-casale-bed-breakfast-cant`
- **città:** Alberobello
- **indirizzo:** Contrada Monte Olimpo, 17, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-corti-del-casale-bed-breakfast-cant
- **sito:** https://www.lecortidelcasale.it/
- **Google Maps:** https://maps.google.com/?cid=6130962377151147973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-corti-del-casale-bed-breakfast-cant.it.html

### 21. San Marco Boutique Rooms
- **id:** `18e869e2-0ce6-4933-ac9b-56bcbc70789b`
- **source:** onboarding
- **slug:** `san-marco-boutique-rooms-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Monte S. Marco, 17, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-marco-boutique-rooms-alberobello
- **sito:** https://www.trulliexperience.eu/
- **Google Maps:** https://maps.google.com/?cid=3968064736219819358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-marco-boutique-rooms-alberobello.it.html

### 22. Tipico Resort in Trulli
- **id:** `29f9b26b-2879-44be-841e-a953a000a576`
- **source:** onboarding
- **slug:** `tipico-resort-in-trulli-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Brigata Regina, 47, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tipico-resort-in-trulli-alberobello
- **sito:** http://www.tipicoresort.it/
- **Google Maps:** https://maps.google.com/?cid=4362556303512681294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tipico-resort-in-trulli-alberobello.it.html

### 23. Trulli e Puglia Resort
- **id:** `38c8fcb8-ae01-41cd-a4f1-3b7ae21d3a64`
- **source:** onboarding
- **slug:** `trulli-e-puglia-resort-alberobello`
- **città:** Alberobello
- **indirizzo:** P.za Gabriele D'Annunzio, 2, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trulli-e-puglia-resort-alberobello
- **sito:** https://www.trulliepuglia.com/
- **Google Maps:** https://maps.google.com/?cid=2461218599462252820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trulli-e-puglia-resort-alberobello.it.html

### 24. Trulli Holiday Albergo Diffuso
- **id:** `b0e3c0c8-d544-4ec4-ab67-41ab6e62a76d`
- **source:** onboarding
- **slug:** `trulli-holiday-albergo-diffuso-alberobello`
- **città:** Alberobello
- **indirizzo:** Piazza XXVII Maggio, 38, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trulli-holiday-albergo-diffuso-alberobello
- **sito:** https://www.trulliholiday.com/it/
- **Google Maps:** https://maps.google.com/?cid=2574103984553077263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trulli-holiday-albergo-diffuso-alberobello.it.html

### 25. Trullidea Albergo diffuso
- **id:** `8ca89081-4ca9-4720-95a6-905c7b8dc366`
- **source:** onboarding
- **slug:** `trullidea-albergo-diffuso-alberobello`
- **città:** Alberobello
- **indirizzo:** Via Monte Sabotino, 10, 70011 Alberobello BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trullidea-albergo-diffuso-alberobello
- **sito:** https://www.trullidea.it/
- **Google Maps:** https://maps.google.com/?cid=3027154068242853645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trullidea-albergo-diffuso-alberobello.it.html

### 26. Affittacamere Palazzo 1892
- **id:** `b1b3736f-922e-4c6f-ae1b-4f76e8f9482b`
- **source:** onboarding
- **slug:** `affittacamere-palazzo-1892-alberona`
- **città:** Alberona
- **indirizzo:** Corso Vittorio Emanuele III, 16, 82023 Castelvetere in Val Fortore BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-palazzo-1892-alberona
- **sito:** http://www.palazzo1892.it/
- **Google Maps:** https://maps.google.com/?cid=7581545138118080752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-palazzo-1892-alberona.it.html

### 27. Albergo Michelangelo
- **id:** `e526723e-404d-4315-bc4c-fbd8ce3302e1`
- **source:** onboarding
- **slug:** `albergo-michelangelo-alberona`
- **città:** Alberona
- **indirizzo:** Via Michelangelo Buonarroti, 82028 San Bartolomeo In Galdo BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-michelangelo-alberona
- **sito:** https://hotel-michelangelo.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1874175533031201484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-michelangelo-alberona.it.html

### 28. B&B Poggio Marano
- **id:** `663987f1-ae96-4a68-9f0d-d8d410267774`
- **source:** onboarding
- **slug:** `b-b-poggio-marano-alberona`
- **città:** Alberona
- **indirizzo:** Località Marano, 7, 82028 San Bartolomeo in Galdo BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-poggio-marano-alberona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16380582290734219419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-poggio-marano-alberona.it.html

### 29. Casa Al Lago B&B
- **id:** `d2fd0bfd-292e-4bd4-a301-ed59cde81185`
- **source:** onboarding
- **slug:** `casa-al-lago-b-b-alberona`
- **città:** Alberona
- **indirizzo:** Contrada Mazzocca, snc, 82020 Foiao Di Val Forotre BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-al-lago-b-b-alberona
- **sito:** https://completedstay.com/casa-al-lago-foiao-di-val-forotre/
- **Google Maps:** https://maps.google.com/?cid=13076233204073070658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-al-lago-b-b-alberona.it.html

### 30. I Templari di Alberona
- **id:** `fcafceb6-9348-4e64-bad2-fdd856146a6f`
- **source:** onboarding
- **slug:** `i-templari-di-alberona-alberona`
- **città:** Alberona
- **indirizzo:** Via Ripa, 22, 71031 Alberona FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-templari-di-alberona-alberona
- **sito:** http://www.itemplaridialberona.com/
- **Google Maps:** https://maps.google.com/?cid=5205222394549807996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-templari-di-alberona-alberona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
