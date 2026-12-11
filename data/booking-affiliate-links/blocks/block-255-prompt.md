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

## Batch 255 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta Santa Cristina
- **id:** `d86db075-752a-4f63-a724-413468a94a08`
- **source:** onboarding
- **slug:** `tenuta-santa-cristina-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Vocabolo Santa Cristina, 02046 Calvi dell'Umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-santa-cristina-calvi-dell-umbria
- **sito:** http://www.tenutasantacristina.it/
- **Google Maps:** https://maps.google.com/?cid=16101824305154782981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-santa-cristina-calvi-dell-umbria.it.html

### 2. Villa Gabriella B&B
- **id:** `51bdd76e-2cbf-47b4-bb1f-8833827fbb7f`
- **source:** onboarding
- **slug:** `villa-gabriella-b-b-calvi-dell-umbria`
- **città:** Calvi dell'Umbria
- **indirizzo:** Voc San Silvestro, 5, 05032 Calvi dell'Umbria TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gabriella-b-b-calvi-dell-umbria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10391542120412495013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gabriella-b-b-calvi-dell-umbria.it.html

### 3. Alessia Sweet Home
- **id:** `58d67c06-26e0-4502-826b-9d431afd1a96`
- **source:** onboarding
- **slug:** `alessia-sweet-home-calvi-risorta`
- **città:** Calvi Risorta
- **indirizzo:** Via IV Novembre, 57, 81043 Sant'Angelo In Formis CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alessia-sweet-home-calvi-risorta
- **sito:** https://www.alessiasweethome.it/
- **Google Maps:** https://maps.google.com/?cid=6537077665493314836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alessia-sweet-home-calvi-risorta.it.html

### 4. INFORMIS B&B - Bed & Breakfast Capua
- **id:** `6c94e4c2-2575-411d-a8d1-ac22cdf7d436`
- **source:** onboarding
- **slug:** `informis-b-b-bed-breakfast-capua-calvi-risorta`
- **città:** Calvi Risorta
- **indirizzo:** Via Trebula, 2, 81043 Sant'Angelo In Formis CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/informis-b-b-bed-breakfast-capua-calvi-risorta
- **sito:** https://www.informis.it/
- **Google Maps:** https://maps.google.com/?cid=978082511463401962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/informis-b-b-bed-breakfast-capua-calvi-risorta.it.html

### 5. Tenuta Cerreto
- **id:** `89f23e01-1ff3-4ed2-814a-913664765e46`
- **source:** onboarding
- **slug:** `tenuta-cerreto-calvi-risorta`
- **città:** Calvi Risorta
- **indirizzo:** Località Cerreto, 81042 Calvi Risorta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-cerreto-calvi-risorta
- **sito:** https://tenutacerreto.it/
- **Google Maps:** https://maps.google.com/?cid=9520222743401821016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-cerreto-calvi-risorta.it.html

### 6. Castello di Mornico Losana
- **id:** `b3e6f423-58e5-4212-b2f3-e6af31008ec5`
- **source:** onboarding
- **slug:** `castello-di-mornico-losana-calvignano`
- **città:** Calvignano
- **indirizzo:** Via Cesare Bevilacqua, 2, 27040 Mornico PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-mornico-losana-calvignano
- **sito:** http://www.castellodimornico.it/
- **Google Maps:** https://maps.google.com/?cid=13480230171917684078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-mornico-losana-calvignano.it.html

### 7. HOTEL LE VIGNE DI CORVINO - Ristorante Pizzeria
- **id:** `e4eee0e0-c2e9-4d9d-b29b-5d7fcc3821b7`
- **source:** onboarding
- **slug:** `hotel-le-vigne-di-corvino-ristorante-pizzeria-calvignano`
- **città:** Calvignano
- **indirizzo:** Via Emilia, 42, 27050 Fumo, Corvino San Quirico PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-vigne-di-corvino-ristorante-pizzeria-calvignano
- **sito:** https://levignedicorvino.it/
- **Google Maps:** https://maps.google.com/?cid=16081164238353581051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-vigne-di-corvino-ristorante-pizzeria-calvignano.it.html

### 8. B&B COCO
- **id:** `548dc55b-bc88-482a-8ad3-250cbcef7692`
- **source:** onboarding
- **slug:** `b-b-coco-asola`
- **città:** Calvisano
- **indirizzo:** Via Giuseppe Garibaldi, 9, 25012 Calvisano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-coco-asola
- **sito:** https://bandbcoco.top/
- **Google Maps:** https://maps.google.com/?cid=3087613484869265074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-coco-asola.it.html

### 9. B&B Villa in Campagna
- **id:** `65ea0732-25a4-4195-9d7f-39d10b82794b`
- **source:** onboarding
- **slug:** `b-b-villa-in-campagna-calvisano`
- **città:** Calvisano
- **indirizzo:** di, Via J.F. Kennedy, 74/b, 25012 Viadana Bresciana BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-in-campagna-calvisano
- **sito:** http://www.villaincampagna.it/
- **Google Maps:** https://maps.google.com/?cid=15486125692315651120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-in-campagna-calvisano.it.html

### 10. Locanda La Torre B&B
- **id:** `942d04ea-c712-4d9d-950a-15886133c732`
- **source:** onboarding
- **slug:** `locanda-la-torre-b-b-calvisano`
- **città:** Calvisano
- **indirizzo:** Via Dante, 6, 25012 Calvisano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-torre-b-b-calvisano
- **sito:** https://www.latorrebedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=5713783181706255550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-torre-b-b-calvisano.it.html

### 11. Agriturismo La Casa Del Ghiro
- **id:** `47987aeb-1c53-49e9-bff6-b812f05f4ce7`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-del-ghiro-calvizzano`
- **città:** Calvizzano
- **indirizzo:** Via S. Nicola, 15, 80050 Franche NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-del-ghiro-calvizzano
- **sito:** https://www.lacasadelghiro.it/
- **Google Maps:** https://maps.google.com/?cid=9219379927199502473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-del-ghiro-calvizzano.it.html

### 12. Agriturismo Restaurant Fattoria Terranova
- **id:** `e91b2e9f-283c-4a11-bd27-4113669f81e6`
- **source:** onboarding
- **slug:** `agriturismo-restaurant-fattoria-terranova-calvizzano`
- **città:** Calvizzano
- **indirizzo:** Via Pontone, 10, 80061 Sant'Agata sui Due Golfi NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-restaurant-fattoria-terranova-calvizzano
- **sito:** http://fattoriaterranova.it/
- **Google Maps:** https://maps.google.com/?cid=5397863329743658211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-restaurant-fattoria-terranova-calvizzano.it.html

### 13. Antico Casale Colli Di San Pietro
- **id:** `ab18cd19-fa87-4edb-af04-c19ee0901c6d`
- **source:** onboarding
- **slug:** `antico-casale-colli-di-san-pietro-calvizzano`
- **città:** Calvizzano
- **indirizzo:** Via Cermenna, 47, 80063 Piano di Sorrento NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-colli-di-san-pietro-calvizzano
- **sito:** http://www.ilcasaleantico.com/
- **Google Maps:** https://maps.google.com/?cid=1698895665801506078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-colli-di-san-pietro-calvizzano.it.html

### 14. Hotel Ristorante Donato S.R.L.
- **id:** `f11e56e4-7ef9-42b2-a6a4-91305adf0045`
- **source:** onboarding
- **slug:** `hotel-ristorante-donato-s-r-l-calvizzano`
- **città:** Calvizzano
- **indirizzo:** Viale della Resistenza, 73, 80012 Calvizzano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-donato-s-r-l-calvizzano
- **sito:** http://www.hotelristorantedonato.com/
- **Google Maps:** https://maps.google.com/?cid=7440323852443946698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-donato-s-r-l-calvizzano.it.html

### 15. Il Giglio della Valle
- **id:** `0d27bab6-bbbb-4171-8625-5e03afb58296`
- **source:** onboarding
- **slug:** `il-giglio-della-valle-calvizzano`
- **città:** Calvizzano
- **indirizzo:** Viale privato Monsignor Vito Moio, 80016 Marano di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-della-valle-calvizzano
- **sito:** http://www.ilgigliodellavalle.it/
- **Google Maps:** https://maps.google.com/?cid=12152579658031441912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-della-valle-calvizzano.it.html

### 16. Ca’ Magna
- **id:** `2abc6eb6-cd0a-478e-b8a6-f47d6b83072f`
- **source:** onboarding
- **slug:** `ca-magna-camagna-monferrato`
- **città:** Camagna Monferrato
- **indirizzo:** Via Sotto Orti, 19, 15030 Camagna Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-magna-camagna-monferrato
- **sito:** http://www.dapaola.it/
- **Google Maps:** https://maps.google.com/?cid=7028296817110652170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-magna-camagna-monferrato.it.html

### 17. Locanda degli Ultimi
- **id:** `ca701bef-3f55-42d6-a397-83abb7e0166a`
- **source:** onboarding
- **slug:** `locanda-degli-ultimi-camagna-monferrato`
- **città:** Camagna Monferrato
- **indirizzo:** Via S. Rocco, 15, 15049 San Rocco AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-degli-ultimi-camagna-monferrato
- **sito:** https://roomsit.top/locandadegliazBNl
- **Google Maps:** https://maps.google.com/?cid=16788946597067121084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-degli-ultimi-camagna-monferrato.it.html

### 18. B&B La Casa Di Alice
- **id:** `76e4283c-c86e-4bfa-9c0c-38ce8e33e4eb`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-alice-camaiore`
- **città:** Camaiore
- **indirizzo:** Via del Leccio, 49, 55041 Montemagno LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-alice-camaiore
- **sito:** https://www.la-casa-di-alice.it/
- **Google Maps:** https://maps.google.com/?cid=18389457395584040588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-alice-camaiore.it.html

### 19. B&B Relais dell'Angelo
- **id:** `a6ac39f1-ee19-4635-9083-9dcb6838f005`
- **source:** onboarding
- **slug:** `b-b-relais-dell-angelo-camaiore`
- **città:** Camaiore
- **indirizzo:** Via XX Settembre, 146, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-dell-angelo-camaiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4031917419262024965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-dell-angelo-camaiore.it.html

### 20. Bed & Breakfast Antica Fattoria La Verdina
- **id:** `c13de2b6-b843-49d2-b864-b1c9c8cc66b4`
- **source:** onboarding
- **slug:** `bed-breakfast-antica-fattoria-la-verdina-camaiore`
- **città:** Camaiore
- **indirizzo:** Via della Verdina, 36, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-antica-fattoria-la-verdina-camaiore
- **sito:** http://www.laverdina.it/
- **Google Maps:** https://maps.google.com/?cid=3631310556971280522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-antica-fattoria-la-verdina-camaiore.it.html

### 21. Bed & Breakfast da Ferro
- **id:** `f2921418-10b4-4247-9c0a-d2920c3cf649`
- **source:** onboarding
- **slug:** `bed-breakfast-da-ferro-camaiore`
- **città:** Camaiore
- **indirizzo:** V. Sarzanese Nord, 5310, 55040 Piano di Conca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-da-ferro-camaiore
- **sito:** https://www.daferro.it/
- **Google Maps:** https://maps.google.com/?cid=13959601552564905842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-da-ferro-camaiore.it.html

### 22. Casa del Sole | Bed & Breakfast
- **id:** `01cc10c4-1fb1-43b5-91d4-b686a1ea0d1d`
- **source:** onboarding
- **slug:** `casa-del-sole-bed-breakfast-camaiore`
- **città:** Camaiore
- **indirizzo:** Via della Verdina, 100, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sole-bed-breakfast-camaiore
- **sito:** http://www.casadelsolecamaiore.it/
- **Google Maps:** https://maps.google.com/?cid=2393854884043349684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sole-bed-breakfast-camaiore.it.html

### 23. Casa Nostra Camaiore
- **id:** `ed22a334-bed9-4378-b181-5e04011a9c26`
- **source:** onboarding
- **slug:** `casa-nostra-camaiore-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Fonda, 93, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nostra-camaiore-camaiore
- **sito:** https://guestdesk.eu/casa-nostra-camaiore
- **Google Maps:** https://maps.google.com/?cid=7718915938842088307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nostra-camaiore-camaiore.it.html

### 24. Hotel Biagi
- **id:** `29d080be-0fb6-4592-b53c-08df954d9d3b`
- **source:** onboarding
- **slug:** `hotel-biagi-camaiore`
- **città:** Camaiore
- **indirizzo:** Viale Ermenegildo Pistelli, 12, 55041 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-biagi-camaiore
- **sito:** http://www.hotelbiagi.it/
- **Google Maps:** https://maps.google.com/?cid=5274331742487317459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-biagi-camaiore.it.html

### 25. Hotel Eros
- **id:** `015a6efc-3edb-4572-9fa0-6ce39226ec18`
- **source:** onboarding
- **slug:** `hotel-eros-camaiore`
- **città:** Camaiore
- **indirizzo:** Via del Fortino, 50, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eros-camaiore
- **sito:** http://www.hotel-eros.net/
- **Google Maps:** https://maps.google.com/?cid=17196500703991575784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eros-camaiore.it.html

### 26. Hotel Lido Inn
- **id:** `442014ec-dc1d-4dff-81c9-f7be8c3ca816`
- **source:** onboarding
- **slug:** `hotel-lido-inn-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Adolfo Massei, 4, 55041 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-inn-camaiore
- **sito:** https://www.lidoinnhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8324716016397959478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-inn-camaiore.it.html

### 27. Hotel Liù
- **id:** `b4a03aab-6d55-4bce-87c2-ab6013745918`
- **source:** onboarding
- **slug:** `hotel-liu-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Italica, 48, 55041 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-liu-camaiore
- **sito:** https://hotelliu.it/it/hotel-lido-di-camaiore
- **Google Maps:** https://maps.google.com/?cid=11763890229457971332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-liu-camaiore.it.html

### 28. Hotel Piccadilly
- **id:** `b4493777-f743-41df-8afb-96a9ebb5e272`
- **source:** onboarding
- **slug:** `hotel-piccadilly-camaiore`
- **città:** Camaiore
- **indirizzo:** Viale Ermenegildo Pistelli, 101, 55041 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccadilly-camaiore
- **sito:** http://www.piccadillyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=6418039518566163447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccadilly-camaiore.it.html

### 29. Hotel Regina
- **id:** `39a3feae-012f-4d0c-88a9-6a18b8fceb0f`
- **source:** onboarding
- **slug:** `hotel-regina-camaiore`
- **città:** Camaiore
- **indirizzo:** Via G. Papini, 30, 55043 Lido di Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-camaiore
- **sito:** http://www.reginahotelversilia.it/
- **Google Maps:** https://maps.google.com/?cid=17687302493493381906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-camaiore.it.html

### 30. La Stagione dell'Arte
- **id:** `786f5ec6-1860-4ae5-aaab-ea5ea5ccad5b`
- **source:** onboarding
- **slug:** `la-stagione-dell-arte-camaiore`
- **città:** Camaiore
- **indirizzo:** Via Vittorio Emanuele, 185, 55041 Camaiore LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stagione-dell-arte-camaiore
- **sito:** http://www.lastagionedellarte.it/
- **Google Maps:** https://maps.google.com/?cid=14383092781245672754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stagione-dell-arte-camaiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
