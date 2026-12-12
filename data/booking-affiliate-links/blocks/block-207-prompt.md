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

## Batch 207 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Da Politano
- **id:** `4d1055f2-ce2a-4ade-9d6a-3b31ba2b3190`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-politano-boves`
- **città:** Boves
- **indirizzo:** Via Santuario, 125, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-politano-boves
- **sito:** https://www.hotelpolitano.it/
- **Google Maps:** https://maps.google.com/?cid=1858780568056268563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-politano-boves.it.html

### 2. I Pini bed and breakfast
- **id:** `1f678757-5162-4e05-ad87-9b7ef0369e7b`
- **source:** onboarding
- **slug:** `i-pini-bed-and-breakfast-boves`
- **città:** Boves
- **indirizzo:** Vicolo Roncaia, 6, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-pini-bed-and-breakfast-boves
- **sito:** https://ipinidiboves.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=18303999402509578366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-pini-bed-and-breakfast-boves.it.html

### 3. La Terrazza
- **id:** `f7178bb1-5808-432f-88a8-e822df256724`
- **source:** onboarding
- **slug:** `la-terrazza-boves`
- **città:** Boves
- **indirizzo:** Via XXXI Dicembre, 6, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-boves
- **sito:** https://francescastraveltips.com/la-terrazza-boves-italy
- **Google Maps:** https://maps.google.com/?cid=8788557469898020228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-boves.it.html

### 4. RICETTO SUITE DESIGN
- **id:** `8a1a9bed-6394-46fb-b6a2-7b31a4a6f482`
- **source:** onboarding
- **slug:** `ricetto-suite-design-boves`
- **città:** Boves
- **indirizzo:** Via Ignazio Vian, 22, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ricetto-suite-design-boves
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14501339664567786170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ricetto-suite-design-boves.it.html

### 5. ROSBed & Breakfast
- **id:** `6a8ad4de-6941-4314-ab82-38ea07722e96`
- **source:** onboarding
- **slug:** `rosbed-breakfast-boves`
- **città:** Boves
- **indirizzo:** Via Rosbella, 36, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosbed-breakfast-boves
- **sito:** https://rosbed-breakfast.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5557104559080532230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosbed-breakfast-boves.it.html

### 6. B&B Dormire nel Borgo
- **id:** `8062424d-95fd-4011-a955-c08f2a155ff9`
- **source:** onboarding
- **slug:** `b-b-dormire-nel-borgo-bovino`
- **città:** Bovino
- **indirizzo:** Via Annunziata, 10, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dormire-nel-borgo-bovino
- **sito:** https://francescastraveltips.com/la-casa-del-borgo-italy
- **Google Maps:** https://maps.google.com/?cid=2764642114067744772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dormire-nel-borgo-bovino.it.html

### 7. B&B La Casetta di Nonna Carmela
- **id:** `abc3900b-9e7c-43d2-b4b6-64debfea7af5`
- **source:** onboarding
- **slug:** `b-b-la-casetta-di-nonna-carmela-bovino`
- **città:** Bovino
- **indirizzo:** Piazza Bizantina, 6, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-di-nonna-carmela-bovino
- **sito:** https://completedstay.com/la-casetta-di-nonna-carmela-bovino/
- **Google Maps:** https://maps.google.com/?cid=16994848641087751127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-di-nonna-carmela-bovino.it.html

### 8. B&B Residenza Ducale
- **id:** `8664bc9a-e996-47bb-9031-23fe4fc7e00c`
- **source:** onboarding
- **slug:** `b-b-residenza-ducale-bovino`
- **città:** Bovino
- **indirizzo:** Via Guevara, 5, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-ducale-bovino
- **sito:** http://www.residenzaducale.it/
- **Google Maps:** https://maps.google.com/?cid=10885473091702907633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-ducale-bovino.it.html

### 9. Bed & Breakfast La Posta
- **id:** `2447deee-0d32-47ce-a126-b93722fda77e`
- **source:** onboarding
- **slug:** `bed-breakfast-la-posta-bovino`
- **città:** Bovino
- **indirizzo:** Piazza Conti di Loretello, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-posta-bovino
- **sito:** https://www.laposta-bovino.it/
- **Google Maps:** https://maps.google.com/?cid=14077002263239748061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-posta-bovino.it.html

### 10. Bed & Wine Rocco Zambri
- **id:** `c8cf7e75-1c16-4c73-b579-96aaac46b8f3`
- **source:** onboarding
- **slug:** `bed-wine-rocco-zambri-bovino`
- **città:** Bovino
- **indirizzo:** Largo Impisi, 5, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-wine-rocco-zambri-bovino
- **sito:** https://francescastraveltips.com/rocco-zambri-bed-amp-wine-italy
- **Google Maps:** https://maps.google.com/?cid=11071860642512014422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-wine-rocco-zambri-bovino.it.html

### 11. Camera a Sud
- **id:** `8f487954-6195-4248-a7a2-9b0c8816c4f0`
- **source:** onboarding
- **slug:** `camera-a-sud-bovino`
- **città:** Bovino
- **indirizzo:** Piazza Marino Boffa, 13, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-a-sud-bovino
- **sito:** https://alistraveltips.com/camera-a-sud-italy
- **Google Maps:** https://maps.google.com/?cid=3893800663441232957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-a-sud-bovino.it.html

### 12. La casetta dei racconti
- **id:** `4c58b3f3-faae-4344-80f5-5c3ffc6e8796`
- **source:** onboarding
- **slug:** `la-casetta-dei-racconti-bovino`
- **città:** Bovino
- **indirizzo:** Via Vincenzo Barone, 1, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-dei-racconti-bovino
- **sito:** https://francescastraveltips.com/la-casetta-dei-racconti-italy
- **Google Maps:** https://maps.google.com/?cid=17283313764576138430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-dei-racconti-bovino.it.html

### 13. LE STAGIONI DELLA VITA
- **id:** `73861257-3eb2-457f-a797-ec5530efb4cd`
- **source:** onboarding
- **slug:** `le-stagioni-della-vita-bovino`
- **città:** Bovino
- **indirizzo:** Via Michelangelo Buonarroti, 16, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stagioni-della-vita-bovino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18130562571619167378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stagioni-della-vita-bovino.it.html

### 14. Residenza dei Reali
- **id:** `f1785889-ee18-4e9c-bbd9-5cb02f8abd2a`
- **source:** onboarding
- **slug:** `residenza-dei-reali-bovino`
- **città:** Bovino
- **indirizzo:** Via Bertrando dei Reali, 11, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-dei-reali-bovino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8710879671429188298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-dei-reali-bovino.it.html

### 15. residenza le ginestre
- **id:** `15873314-8f9e-400a-8ae3-f88165ac5c5b`
- **source:** onboarding
- **slug:** `residenza-le-ginestre-bovino`
- **città:** Bovino
- **indirizzo:** Via Delfina Loffredo, 4, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-le-ginestre-bovino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9582534856992345262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-le-ginestre-bovino.it.html

### 16. Residenza sulla Roccia
- **id:** `532cd780-4226-4a29-9ead-7c797ccc753b`
- **source:** onboarding
- **slug:** `residenza-sulla-roccia-bovino`
- **città:** Bovino
- **indirizzo:** via s 71023, Via S. Sebastiano, 26, 71023 Bovino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-sulla-roccia-bovino
- **sito:** https://alistraveltips.com/residenza-sulla-roccia-italy
- **Google Maps:** https://maps.google.com/?cid=11619915106348059438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-sulla-roccia-bovino.it.html

### 17. Va Oltre - La Tenuta
- **id:** `b7d4b04a-7b8a-430d-bc0d-fe9dfe590207`
- **source:** onboarding
- **slug:** `va-oltre-la-tenuta-bovolenta`
- **città:** Bovolenta
- **indirizzo:** Via Candiana, 2, 35024 Bovolenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/va-oltre-la-tenuta-bovolenta
- **sito:** https://www.vaoltrelatenuta.it/
- **Google Maps:** https://maps.google.com/?cid=5108368791156397066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/va-oltre-la-tenuta-bovolenta.it.html

### 18. Villa Casa Country
- **id:** `8d7aca84-de19-41a8-a606-61ce26278b30`
- **source:** onboarding
- **slug:** `villa-casa-country-bovolenta`
- **città:** Bovolenta
- **indirizzo:** Via Gorgo, 35024 Bovolenta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-casa-country-bovolenta
- **sito:** http://www.casa-country.it/
- **Google Maps:** https://maps.google.com/?cid=6728509035988573857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-casa-country-bovolenta.it.html

### 19. Hotel Nuovo Sole
- **id:** `5da9c52a-1dc6-46e9-b36f-df914c3443fa`
- **source:** onboarding
- **slug:** `hotel-nuovo-sole-bovolone`
- **città:** Bovolone
- **indirizzo:** Via Madonna, 332, 37051 Bovolone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-sole-bovolone
- **sito:** https://www.hotelnuovosolehns.com/
- **Google Maps:** https://maps.google.com/?cid=5214722317708179345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-sole-bovolone.it.html

### 20. Hotel Ristorante da Gianni
- **id:** `30a385ee-e2fa-4fbb-a520-0eef973703eb`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-gianni-bovolone`
- **città:** Bovolone
- **indirizzo:** Via S. Pierino, 109, 37051 Bovolone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-gianni-bovolone
- **sito:** https://hotelristorantedagianni.it/
- **Google Maps:** https://maps.google.com/?cid=12008226599614515786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-gianni-bovolone.it.html

### 21. HOTEL RISTORANTE SASSO
- **id:** `ea22f7e3-46e5-494e-9f1d-08030a4609c1`
- **source:** onboarding
- **slug:** `hotel-ristorante-sasso-bovolone`
- **città:** Bovolone
- **indirizzo:** Via S. Pierino, 318, 37051 Bovolone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sasso-bovolone
- **sito:** http://www.hotelsasso.com/
- **Google Maps:** https://maps.google.com/?cid=13439306845013316451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sasso-bovolone.it.html

### 22. B&B Casa Mortarino in 15040 Bozzole (Alessandria)
- **id:** `e5e0307b-d22c-4507-963f-c03dd0704e66`
- **source:** onboarding
- **slug:** `b-b-casa-mortarino-in-15040-bozzole-alessandria-bozzole`
- **città:** Bozzole
- **indirizzo:** Via Vittorio Emanuele, 8, 15040 Bozzole AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-mortarino-in-15040-bozzole-alessandria-bozzole
- **sito:** http://www.casa-mortarino.com/
- **Google Maps:** https://maps.google.com/?cid=3876329574222059503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-mortarino-in-15040-bozzole-alessandria-bozzole.it.html

### 23. B&B La Corte delle Rose
- **id:** `5f5310bb-c481-4f49-92b6-4c07a0ff9608`
- **source:** onboarding
- **slug:** `b-b-la-corte-delle-rose-bozzole`
- **città:** Bozzole
- **indirizzo:** Viale Marchesi della Valle, 17, 15040 Bozzole AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-delle-rose-bozzole
- **sito:** https://beb.it/lacortedellerosebozzole
- **Google Maps:** https://maps.google.com/?cid=7695993322181889367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-delle-rose-bozzole.it.html

### 24. Hotel Bozzole
- **id:** `6c4ed0ae-4fbc-440f-99ef-530ab27c21ff`
- **source:** onboarding
- **slug:** `hotel-bozzole-bozzole`
- **città:** Bozzole
- **indirizzo:** Vicolo Bonacossa, 1/11, 15040 Bozzole AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bozzole-bozzole
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2824724633365792362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bozzole-bozzole.it.html

### 25. Albergo Cantine Ascheri
- **id:** `5fe2c5d3-d973-4633-a801-aeac56570416`
- **source:** onboarding
- **slug:** `albergo-cantine-ascheri-bra`
- **città:** Bra
- **indirizzo:** Via G. Piumati, 25, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cantine-ascheri-bra
- **sito:** http://www.ascherihotel.it/
- **Google Maps:** https://maps.google.com/?cid=13471728729108848988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cantine-ascheri-bra.it.html

### 26. B&B Asfodelo Rooms e Camere
- **id:** `250b0e59-903c-49cc-a5cb-48e6dd34522a`
- **source:** onboarding
- **slug:** `b-b-asfodelo-rooms-e-camere-bra`
- **città:** Bra
- **indirizzo:** Via Vittorio Emanuele II, 23, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-asfodelo-rooms-e-camere-bra
- **sito:** http://www.asfodelorooms.it/
- **Google Maps:** https://maps.google.com/?cid=9996422026336381241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-asfodelo-rooms-e-camere-bra.it.html

### 27. Bed&Bra
- **id:** `63383023-4fd9-4a97-a3b6-336d313555fe`
- **source:** onboarding
- **slug:** `bed-bra-bra`
- **città:** Bra
- **indirizzo:** Via Tagliamento, 13, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bra-bra
- **sito:** http://www.bedandbra.it/
- **Google Maps:** https://maps.google.com/?cid=16730434263562782047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bra-bra.it.html

### 28. Bra Inn
- **id:** `723c7a7e-9918-47b5-856f-ceadae0d2cea`
- **source:** onboarding
- **slug:** `bra-inn-bra`
- **città:** Bra
- **indirizzo:** Via Provvidenza, 8, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bra-inn-bra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1408481292509520705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bra-inn-bra.it.html

### 29. Casa degli Orti
- **id:** `3341ae92-01c3-4c26-82ec-e3b32e67344e`
- **source:** onboarding
- **slug:** `casa-degli-orti-bra`
- **città:** Bra
- **indirizzo:** Strada Orti, 22 L, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-degli-orti-bra
- **sito:** https://my-stay-experience.eu/b-amp-b-da-luisa-italy
- **Google Maps:** https://maps.google.com/?cid=10956819322102261691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-degli-orti-bra.it.html

### 30. Guest house LangAmore
- **id:** `44f565f2-e9d3-4a39-8e51-5927fd4803c8`
- **source:** onboarding
- **slug:** `guest-house-langamore-bra`
- **città:** Bra
- **indirizzo:** Via Regina Margherita, 6, 12042 Pollenzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-langamore-bra
- **sito:** http://www.langamorepollenzo.it/
- **Google Maps:** https://maps.google.com/?cid=13557577458670035636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-langamore-bra.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
