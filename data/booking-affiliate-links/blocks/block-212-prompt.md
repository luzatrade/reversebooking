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

## Batch 212 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Aktivhotel Panorama Hotel
- **id:** `c0708eb5-339c-4c12-bf9d-b9334845df22`
- **source:** onboarding
- **slug:** `aktivhotel-panorama-hotel-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Sant'Antonio, 176, 39041 Brennero BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aktivhotel-panorama-hotel-brennero-brenner
- **sito:** http://www.hotel-panorama.it/
- **Google Maps:** https://maps.google.com/?cid=1654052817537250656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aktivhotel-panorama-hotel-brennero-brenner.it.html

### 2. Albergo Moarwirt
- **id:** `a34a2b9b-2e96-4b02-9e8e-990263f05051`
- **source:** onboarding
- **slug:** `albergo-moarwirt-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Roma, 11, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-moarwirt-brennero-brenner
- **sito:** http://www.moarwirt.com/
- **Google Maps:** https://maps.google.com/?cid=12838588426989031563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-moarwirt-brennero-brenner.it.html

### 3. Almarett B&B
- **id:** `f370b304-0597-4cb1-b448-1f9bfeeac6ff`
- **source:** onboarding
- **slug:** `almarett-b-b-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Localita' Durach, 5, 39040 Racines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almarett-b-b-brennero-brenner
- **sito:** https://www.almarett.it/it?utm_source=google&utm_medium=cpc&utm_campaign=bed-and-breakfast&gad_source=1&gbraid=0AAAAA-pn3A-1ONdeEbwg8L0a7TXZjII3g&gclid=Cj0KCQiAoJC-BhCSARIsAPhdfSj1yHcINRiTDqzMngobxDiEzrBjk5l7UbGK_wRjyGbgWscouNnj4pUaApUqEALw_wcB
- **Google Maps:** https://maps.google.com/?cid=14637179656657261830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almarett-b-b-brennero-brenner.it.html

### 4. Feuerstein Nature Family Resort
- **id:** `4bfd5fe6-9369-416f-a0d8-09b4a0d9b7e8`
- **source:** onboarding
- **slug:** `feuerstein-nature-family-resort-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Pflersch, 185, 39041 Brenner, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feuerstein-nature-family-resort-brennero-brenner
- **sito:** https://www.feuerstein.info/
- **Google Maps:** https://maps.google.com/?cid=12048269284569386144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feuerstein-nature-family-resort-brennero-brenner.it.html

### 5. Goldenes Kreuz Hotel
- **id:** `9b2df641-1f9c-437e-9dfa-ab9d79a5dfcf`
- **source:** onboarding
- **slug:** `goldenes-kreuz-hotel-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Città Nuova, 36, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/goldenes-kreuz-hotel-brennero-brenner
- **sito:** https://www.hotel-goldenes-kreuz.com/
- **Google Maps:** https://maps.google.com/?cid=8712316220863373601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/goldenes-kreuz-hotel-brennero-brenner.it.html

### 6. Hotel Alpin Val di Fleres
- **id:** `66010d39-44bc-4e9b-ad69-c7a6f92ab156`
- **source:** onboarding
- **slug:** `hotel-alpin-val-di-fleres-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Fleres, 84, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpin-val-di-fleres-brennero-brenner
- **sito:** http://www.hotelalpin.it/
- **Google Maps:** https://maps.google.com/?cid=7375470757873269567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpin-val-di-fleres-brennero-brenner.it.html

### 7. Hotel Argentum
- **id:** `d98357a9-e80a-4030-b4f2-6d2e07814a1c`
- **source:** onboarding
- **slug:** `hotel-argentum-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Pflerschtal, St. Anton 157, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-argentum-brennero-brenner
- **sito:** https://hotelargentum.it/de
- **Google Maps:** https://maps.google.com/?cid=7337068700216357430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-argentum-brennero-brenner.it.html

### 8. Hotel Bergkristall
- **id:** `092503be-551c-4ded-a928-25304c6e5699`
- **source:** onboarding
- **slug:** `hotel-bergkristall-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Fleres, 88, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bergkristall-brennero-brenner
- **sito:** https://www.bergkristall.it/
- **Google Maps:** https://maps.google.com/?cid=14385059208572010791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bergkristall-brennero-brenner.it.html

### 9. Hotel Brenner
- **id:** `6825ef0c-b37b-44c7-8ecf-d2f3aad81034`
- **source:** onboarding
- **slug:** `hotel-brenner-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Reifenstein, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brenner-brennero-brenner
- **sito:** http://www.hotel-brenner.com/
- **Google Maps:** https://maps.google.com/?cid=8410117977882527955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brenner-brennero-brenner.it.html

### 10. Hotel Café Schuster
- **id:** `519c7f99-eb02-4cdc-9670-9b6fe1ff2cb4`
- **source:** onboarding
- **slug:** `hotel-cafe-schuster-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Parrocchia, 1, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cafe-schuster-brennero-brenner
- **sito:** http://www.hotelschuster.it/
- **Google Maps:** https://maps.google.com/?cid=3910548324863667619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cafe-schuster-brennero-brenner.it.html

### 11. Hotel Erna
- **id:** `256f9a15-af09-4fc4-a3a9-049c3105b68a`
- **source:** onboarding
- **slug:** `hotel-erna-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Fleres, 2, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-erna-brennero-brenner
- **sito:** http://www.hotel-erna.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=15708876852158877078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-erna-brennero-brenner.it.html

### 12. Hotel Gudrun
- **id:** `193eb7ce-d34b-4ed3-b4f2-30117effbe14`
- **source:** onboarding
- **slug:** `hotel-gudrun-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Posta Vecchia, 8, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gudrun-brennero-brenner
- **sito:** https://www.hotel-gudrun.com/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness
- **Google Maps:** https://maps.google.com/?cid=14726590159918986996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gudrun-brennero-brenner.it.html

### 13. Hotel Residence Lorenz Ristorante Bar Pizzeria
- **id:** `0a48e8a5-2897-4c05-8308-3b7f77c39f4d`
- **source:** onboarding
- **slug:** `hotel-residence-lorenz-ristorante-bar-pizzeria-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Färber, 5, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-lorenz-ristorante-bar-pizzeria-brennero-brenner
- **sito:** http://www.hotellorenz.com/
- **Google Maps:** https://maps.google.com/?cid=2090658392010116643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-lorenz-ristorante-bar-pizzeria-brennero-brenner.it.html

### 14. Hühnerspielhütte - Rifugio Cima Gallina
- **id:** `59fad623-577a-4644-9b17-814f91c021d9`
- **source:** onboarding
- **slug:** `huhnerspielhutte-rifugio-cima-gallina-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Notenburg, 17, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/huhnerspielhutte-rifugio-cima-gallina-brennero-brenner
- **sito:** https://www.schaurhof.it/de/hotel-sterzing/almhuette.html
- **Google Maps:** https://maps.google.com/?cid=444986363555342025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/huhnerspielhutte-rifugio-cima-gallina-brennero-brenner.it.html

### 15. LaMonte Premium Apartments by Feuerstein
- **id:** `1a2c5488-5d4e-43ad-a23f-908a359cf8a6`
- **source:** onboarding
- **slug:** `lamonte-premium-apartments-by-feuerstein-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Pflersch, 89, 39041 Brenner, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lamonte-premium-apartments-by-feuerstein-brennero-brenner
- **sito:** http://www.lamonte.it/
- **Google Maps:** https://maps.google.com/?cid=3948402046156410891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lamonte-premium-apartments-by-feuerstein-brennero-brenner.it.html

### 16. PENSION ALPENBLICK / Sterzing
- **id:** `986f58cb-1868-4536-b83a-2d055c50074e`
- **source:** onboarding
- **slug:** `pension-alpenblick-sterzing-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Fraktion Raminges, 9A, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-alpenblick-sterzing-brennero-brenner
- **sito:** http://www.pension-alpenblick.it/
- **Google Maps:** https://maps.google.com/?cid=5977611700238383254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-alpenblick-sterzing-brennero-brenner.it.html

### 17. Pension Knappenhof
- **id:** `a085b82b-1598-42d6-81cc-106861bb89eb`
- **source:** onboarding
- **slug:** `pension-knappenhof-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Pflersch, 86, 39041 Gossensaß, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-knappenhof-brennero-brenner
- **sito:** http://www.knappenhof.com/
- **Google Maps:** https://maps.google.com/?cid=11602069406758476363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-knappenhof-brennero-brenner.it.html

### 18. Pensione Alpenhof
- **id:** `4601e54b-05a1-4bab-b1cb-a38cc6e2a4a0`
- **source:** onboarding
- **slug:** `pensione-alpenhof-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** Via Stranghe, 4, 39041 Colle Isarco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-alpenhof-brennero-brenner
- **sito:** http://www.pensionalpenhof.it/
- **Google Maps:** https://maps.google.com/?cid=4203472637239396093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-alpenhof-brennero-brenner.it.html

### 19. Smarthotel brenner24
- **id:** `68c923e1-7ae0-4f06-b860-de465427ff38`
- **source:** onboarding
- **slug:** `smarthotel-brenner24-brennero-brenner`
- **città:** Brennero/Brenner
- **indirizzo:** St. Valentin Str., 11, 39041 Brenner, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smarthotel-brenner24-brennero-brenner
- **sito:** https://www.hotelbrenner24.com/de/?utm_source=MyBusiness&utm_medium=klick
- **Google Maps:** https://maps.google.com/?cid=4612108949247829594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smarthotel-brenner24-brennero-brenner.it.html

### 20. Corte Giorgi B&B
- **id:** `195f77c6-05ad-41a3-86a8-1ab07f804ba4`
- **source:** onboarding
- **slug:** `corte-giorgi-b-b-breno`
- **città:** Breno
- **indirizzo:** Via Foppo, 49, 25043 Breno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-giorgi-b-b-breno
- **sito:** https://www.cortegiorgi.com/
- **Google Maps:** https://maps.google.com/?cid=1304171633722945645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-giorgi-b-b-breno.it.html

### 21. Hotel Giardino Breno
- **id:** `732fb496-f13a-4a90-ae84-2364a12336d8`
- **source:** onboarding
- **slug:** `hotel-giardino-breno-breno`
- **città:** Breno
- **indirizzo:** Viale 28 Aprile, 7, 25043 Breno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-breno-breno
- **sito:** http://www.hotelgiardinobreno.com/
- **Google Maps:** https://maps.google.com/?cid=17311472630264561124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-breno-breno.it.html

### 22. Hotel Milano
- **id:** `3c69da1f-ab69-4ff0-9f22-997733b5c00f`
- **source:** onboarding
- **slug:** `hotel-milano-breno`
- **città:** Breno
- **indirizzo:** V. Manifattura Vittorio Olcese, 17, 25047 Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-breno
- **sito:** https://www.hotelmilanoboario.it/
- **Google Maps:** https://maps.google.com/?cid=11652604449606444438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-breno.it.html

### 23. Ostello di Vallecamonica
- **id:** `807acb0a-9947-47a4-b1f2-45ff7efe3dd6`
- **source:** onboarding
- **slug:** `ostello-di-vallecamonica-breno`
- **città:** Breno
- **indirizzo:** Via Monsignor Vittorio Bonomelli, 11, 25043 Breno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-di-vallecamonica-breno
- **sito:** http://www.ostellodivallecamonica.com/it/
- **Google Maps:** https://maps.google.com/?cid=5804607257457093973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-di-vallecamonica-breno.it.html

### 24. RoccaVerde Hotel
- **id:** `3078bac8-3713-4029-9448-3715351e8521`
- **source:** onboarding
- **slug:** `roccaverde-hotel-breno`
- **città:** Breno
- **indirizzo:** Via Follo, 1, 25043 Breno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roccaverde-hotel-breno
- **sito:** https://roccaverde.com/
- **Google Maps:** https://maps.google.com/?cid=17237354872480706046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roccaverde-hotel-breno.it.html

### 25. CASALE DEL CANTICO
- **id:** `1e40cd61-a3ae-442f-bf88-395f4d5c2198`
- **source:** onboarding
- **slug:** `casale-del-cantico-brenta`
- **città:** Brenta
- **indirizzo:** Via Valcuvia, 2, 21030 Brenta VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-del-cantico-brenta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7127253684417554609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-del-cantico-brenta.it.html

### 26. Corte di Brenta
- **id:** `8e05b952-172a-4f03-8820-7ea5a68d8af9`
- **source:** onboarding
- **slug:** `corte-di-brenta-brenta`
- **città:** Brenta
- **indirizzo:** Vicolo Superiore, 4, 21030 Brenta VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-di-brenta-brenta
- **sito:** http://cortedibrenta.it/
- **Google Maps:** https://maps.google.com/?cid=9233021612741118139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-di-brenta-brenta.it.html

### 27. Residencehotel Torre del Brenta
- **id:** `cb11a419-eef6-451d-a0fb-80cd1a44f8d7`
- **source:** onboarding
- **slug:** `residencehotel-torre-del-brenta-brenta`
- **città:** Brenta
- **indirizzo:** Via Pradalago, 32, 38086 Madonna di Campiglio TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residencehotel-torre-del-brenta-brenta
- **sito:** http://www.torredelbrentacampiglio.it/
- **Google Maps:** https://maps.google.com/?cid=307065867915315497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residencehotel-torre-del-brenta-brenta.it.html

### 28. AFFITTACAMERE CORTE VALDADIGE GUEST HOUSE
- **id:** `9f8e254a-384f-4c57-840f-a5d448ba7b81`
- **source:** onboarding
- **slug:** `affittacamere-corte-valdadige-guest-house-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Via Santuario, 9, 37020 Brentino Belluno VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-corte-valdadige-guest-house-brentino-belluno
- **sito:** http://www.valdadige360.com/
- **Google Maps:** https://maps.google.com/?cid=16033376694725188989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-corte-valdadige-guest-house-brentino-belluno.it.html

### 29. Agriturismo Revena farm guest house wine holiday
- **id:** `fd03e55e-9685-4826-9327-c041d32e8f8b`
- **source:** onboarding
- **slug:** `agriturismo-revena-farm-guest-house-wine-holiday-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Località Revena, 3, 37020 Brentino Belluno VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-revena-farm-guest-house-wine-holiday-brentino-belluno
- **sito:** http://www.revena.it/
- **Google Maps:** https://maps.google.com/?cid=9937084088829387498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-revena-farm-guest-house-wine-holiday-brentino-belluno.it.html

### 30. b&benantio
- **id:** `0930b81e-38fa-4a67-a930-bc14b8df44e6`
- **source:** onboarding
- **slug:** `b-benantio-brentino-belluno`
- **città:** Brentino Belluno
- **indirizzo:** Piazza della Vittoria, 10, 37020 Belluno Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-benantio-brentino-belluno
- **sito:** http://www.bbenantio.it/
- **Google Maps:** https://maps.google.com/?cid=13534730765925357624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-benantio-brentino-belluno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
