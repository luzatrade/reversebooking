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

## Batch 052 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Valle del Savuto
- **id:** `07ae319f-8454-42f2-8a43-e466b3a8cdeb`
- **source:** onboarding
- **slug:** `hotel-ristorante-valle-del-savuto-altilia`
- **città:** Altilia
- **indirizzo:** SS 18 Tirrena Inferiore, n 15, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-valle-del-savuto-altilia
- **sito:** http://www.hotelvalledelsavuto.com/
- **Google Maps:** https://maps.google.com/?cid=15401542077036307132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-valle-del-savuto-altilia.it.html

### 2. La scala del libro
- **id:** `1fabc4b6-4c52-46d7-aa93-f0f18f482fd2`
- **source:** onboarding
- **slug:** `la-scala-del-libro-altilia`
- **città:** Altilia
- **indirizzo:** Via Nazionale, 87056 Santo Stefano di Rogliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scala-del-libro-altilia
- **sito:** http://lascala-dellibro.com.es/
- **Google Maps:** https://maps.google.com/?cid=3590270015658467592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scala-del-libro-altilia.it.html

### 3. B&B Il Glicine Campagnolo
- **id:** `7016d37b-5bac-4444-bfe3-558139458716`
- **source:** onboarding
- **slug:** `b-b-il-glicine-campagnolo-altino`
- **città:** Altino
- **indirizzo:** 66041 Castelluccio CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-campagnolo-altino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6985960939674401731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-campagnolo-altino.it.html

### 4. Hotel Domus
- **id:** `7b70abcf-6f7c-4f5b-af9e-b8ee74444e2c`
- **source:** onboarding
- **slug:** `hotel-domus-altino`
- **città:** Altino
- **indirizzo:** Via Nazionale, 351, 66040 Altino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-domus-altino
- **sito:** https://staysit.cyou/domus-lodge-vitf50
- **Google Maps:** https://maps.google.com/?cid=8224561702147560066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-domus-altino.it.html

### 5. Il Giardinotto Bed&Breakfast
- **id:** `648ee057-b2ff-451c-b1ee-a91f1f68ee26`
- **source:** onboarding
- **slug:** `il-giardinotto-bed-breakfast-altino`
- **città:** Altino
- **indirizzo:** Via Supportico, 15, 66040 Altino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardinotto-bed-breakfast-altino
- **sito:** http://www.giardinotto.it/it/
- **Google Maps:** https://maps.google.com/?cid=360386341865665532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardinotto-bed-breakfast-altino.it.html

### 6. Il pettirosso
- **id:** `d1b78f51-4831-4d14-ab42-1652f3a652df`
- **source:** onboarding
- **slug:** `il-pettirosso-altino`
- **città:** Altino
- **indirizzo:** Contrada Fonte, 11, 66040 Altino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pettirosso-altino
- **sito:** https://www.alloggi-in-italia.it/il-pettirosso/
- **Google Maps:** https://maps.google.com/?cid=7408478667854388883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pettirosso-altino.it.html

### 7. Palazzo Pulieri, dimora storica del 1500
- **id:** `40b1edc2-cdf1-4225-83a2-c98fdf733ef6`
- **source:** onboarding
- **slug:** `palazzo-pulieri-dimora-storica-del-1500-altino`
- **città:** Altino
- **indirizzo:** Via Roma, 45, 66040 Altino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-pulieri-dimora-storica-del-1500-altino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2805523144498610649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-pulieri-dimora-storica-del-1500-altino.it.html

### 8. Rosato Casa Vacanze
- **id:** `be3eeb8c-0be8-448e-95a1-9d5a97efac6b`
- **source:** onboarding
- **slug:** `rosato-casa-vacanze-altino`
- **città:** Altino
- **indirizzo:** Via della Chiesa, n°10, 66040 Altino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosato-casa-vacanze-altino
- **sito:** https://myhotelexperience.eu/rosato-b-and-b-italy
- **Google Maps:** https://maps.google.com/?cid=10522793162134039097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosato-casa-vacanze-altino.it.html

### 9. Amagi Home
- **id:** `bb468c11-9f32-4db3-96a5-185283e775dc`
- **source:** onboarding
- **slug:** `amagi-home-altissimo`
- **città:** Altissimo
- **indirizzo:** Via Vicentini, 7, 37030 Montecchia di Crosara VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amagi-home-altissimo
- **sito:** https://beb.it/amagihome
- **Google Maps:** https://maps.google.com/?cid=321776600485201067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amagi-home-altissimo.it.html

### 10. Angolo di Paradiso
- **id:** `04db0f59-4566-4b25-83d9-2dc88633f0e0`
- **source:** onboarding
- **slug:** `angolo-di-paradiso-altissimo`
- **città:** Altissimo
- **indirizzo:** Via Laita S. Pietro, 36070 Altissimo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angolo-di-paradiso-altissimo
- **sito:** http://angolodiparadisoaltissimo.it/
- **Google Maps:** https://maps.google.com/?cid=9195362049183083525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angolo-di-paradiso-altissimo.it.html

### 11. Hotel Ristorante Ponte Nuovo
- **id:** `a6703575-8a5c-4a6b-b192-a279103dcc85`
- **source:** onboarding
- **slug:** `hotel-ristorante-ponte-nuovo-altissimo`
- **città:** Altissimo
- **indirizzo:** Via Molino, 33, 36070 Altissimo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ponte-nuovo-altissimo
- **sito:** http://www.pontenuovo.it/
- **Google Maps:** https://maps.google.com/?cid=5653200323031750195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ponte-nuovo-altissimo.it.html

### 12. La Rindola
- **id:** `de4c34a2-cf17-4a8e-919b-ea46d0f043d5`
- **source:** onboarding
- **slug:** `la-rindola-altissimo`
- **città:** Altissimo
- **indirizzo:** Via Campanella, 18, 36070 Altissimo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rindola-altissimo
- **sito:** https://www.larindola.it/
- **Google Maps:** https://maps.google.com/?cid=4218787173250411271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rindola-altissimo.it.html

### 13. Le Camere di Marietta
- **id:** `816f3473-1778-4b65-8aaf-99cbc95449a6`
- **source:** onboarding
- **slug:** `le-camere-di-marietta-altissimo`
- **città:** Altissimo
- **indirizzo:** Piazza S. Rocco, 9, 37028 San Rocco VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-marietta-altissimo
- **sito:** https://lecameredimarietta.it/
- **Google Maps:** https://maps.google.com/?cid=9653179328792107843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-marietta-altissimo.it.html

### 14. Agriturismo Barco Di De Faveri Lucio E Mario S.s.
- **id:** `47995a5e-86a6-4350-aa6b-ac33fd31e22e`
- **source:** onboarding
- **slug:** `agriturismo-barco-di-de-faveri-lucio-e-mario-s-s-altivole`
- **città:** Altivole
- **indirizzo:** Via Cornere, 5, 31030 Altivole TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-barco-di-de-faveri-lucio-e-mario-s-s-altivole
- **sito:** https://www.instagram.com/agriturismobarco_fam.defaveri/
- **Google Maps:** https://maps.google.com/?cid=5551257588609313976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-barco-di-de-faveri-lucio-e-mario-s-s-altivole.it.html

### 15. Agriturismo Le Vele
- **id:** `e50e15dd-acfb-40d5-ab32-5cda86c32b27`
- **source:** onboarding
- **slug:** `agriturismo-le-vele-altivole`
- **città:** Altivole
- **indirizzo:** Via Vallà, 15, 31030 Altivole TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-vele-altivole
- **sito:** https://agriturismolevele.it/
- **Google Maps:** https://maps.google.com/?cid=12461204575328267241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-vele-altivole.it.html

### 16. Al Giorgione
- **id:** `4bdd35ba-2dd8-4e93-a5f5-3ed47440413d`
- **source:** onboarding
- **slug:** `al-giorgione-altivole`
- **città:** Altivole
- **indirizzo:** Via Giorgione, 7b, 31030 Caselle TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-giorgione-altivole
- **sito:** https://www.algiorgione.it/
- **Google Maps:** https://maps.google.com/?cid=776769947683726662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-giorgione-altivole.it.html

### 17. ALLOGGIO AGRITURISTICO ZAMBON
- **id:** `016d830a-b781-453e-8495-a5e785621da1`
- **source:** onboarding
- **slug:** `alloggio-agrituristico-zambon-altivole`
- **città:** Altivole
- **indirizzo:** Via Minarello, 29, 31050 Loc. Fossalunga, Vedelago TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-agrituristico-zambon-altivole
- **sito:** http://www.agriturismozambon.it/
- **Google Maps:** https://maps.google.com/?cid=2230997237480551866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-agrituristico-zambon-altivole.it.html

### 18. B&B Al Lauro
- **id:** `8d61a321-4abd-4ca5-97f3-c9467101f2de`
- **source:** onboarding
- **slug:** `b-b-al-lauro-altivole`
- **città:** Altivole
- **indirizzo:** Via Lauro, 4, 31011 Villa D'asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-lauro-altivole
- **sito:** http://www.beballauro.com/
- **Google Maps:** https://maps.google.com/?cid=17778617047979970385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-lauro-altivole.it.html

### 19. Fara1911
- **id:** `0543fd8c-a6c9-4b41-8a98-b536ccf26243`
- **source:** onboarding
- **slug:** `fara1911-altivole`
- **città:** Altivole
- **indirizzo:** Via Piovega, 22, 31010 Fonte Alto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fara1911-altivole
- **sito:** http://www.fara1911.com/
- **Google Maps:** https://maps.google.com/?cid=17565484508714303093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fara1911-altivole.it.html

### 20. Hotel Corone
- **id:** `6a6d9611-9eff-4e7c-99c9-6325503bd385`
- **source:** onboarding
- **slug:** `hotel-corone-altivole`
- **città:** Altivole
- **indirizzo:** Via Padova, 35, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corone-altivole
- **sito:** http://www.hotelcorone.it/
- **Google Maps:** https://maps.google.com/?cid=6719276589071974207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corone-altivole.it.html

### 21. IDA Boutique Hotel
- **id:** `7e967797-bb8d-4399-ae2b-99297fabc99a`
- **source:** onboarding
- **slug:** `ida-boutique-hotel-altivole`
- **città:** Altivole
- **indirizzo:** Via Bassanese, 327, 31010 Crespignaga TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ida-boutique-hotel-altivole
- **sito:** https://ida.anticaabbazia.com/
- **Google Maps:** https://maps.google.com/?cid=108472923790127807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ida-boutique-hotel-altivole.it.html

### 22. Albergo dell'Angelo
- **id:** `1408c27d-49ac-43da-8815-454dfb12edba`
- **source:** onboarding
- **slug:** `albergo-dell-angelo-alto`
- **città:** Alto
- **indirizzo:** Piazza Carenzi, 11, 18026 Pieve di Teco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dell-angelo-alto
- **sito:** https://albergodellangelo.com/
- **Google Maps:** https://maps.google.com/?cid=14327305770249550590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dell-angelo-alto.it.html

### 23. Albergo Ristorante Da Gin
- **id:** `4968ddb7-c919-4037-80d4-0a410ec84d95`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-gin-alto`
- **città:** Alto
- **indirizzo:** Via Pennavaire, 99, 17030 Colletta SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-gin-alto
- **sito:** http://www.dagin.it/
- **Google Maps:** https://maps.google.com/?cid=8773350717931624449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-gin-alto.it.html

### 24. Albergo Ristorante Payarin
- **id:** `1deb5dbd-31ad-4e68-883e-07a5c7ee33be`
- **source:** onboarding
- **slug:** `albergo-ristorante-payarin-alto`
- **città:** Alto
- **indirizzo:** Ormea, 12078 Aimoni CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-payarin-alto
- **sito:** https://www.payarin.it/
- **Google Maps:** https://maps.google.com/?cid=824913438393131477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-payarin-alto.it.html

### 25. B&B Rossociliegia
- **id:** `41d004a0-a4da-4a20-b6fc-170072c5771b`
- **source:** onboarding
- **slug:** `b-b-rossociliegia-alto`
- **città:** Alto
- **indirizzo:** Via Pennavaire, 53, 17030 Magliocca SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rossociliegia-alto
- **sito:** http://www.rossociliegia.it/
- **Google Maps:** https://maps.google.com/?cid=5979540198596112355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rossociliegia-alto.it.html

### 26. Sotto Le Stelle Guesthouse
- **id:** `2c796db0-9b86-4bc7-883d-5477b0e02f71`
- **source:** onboarding
- **slug:** `sotto-le-stelle-guesthouse-alto`
- **città:** Alto
- **indirizzo:** Via Oberto Manfredi, 6, 18026 Pieve di Teco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-le-stelle-guesthouse-alto
- **sito:** https://our-stay-experience.eu/sotto-le-stelle-pieve-di-teco-italy
- **Google Maps:** https://maps.google.com/?cid=4654160102872051355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-le-stelle-guesthouse-alto.it.html

### 27. B&B La Presa
- **id:** `1a61878a-7113-4abe-95d9-19564592d5aa`
- **source:** onboarding
- **slug:** `b-b-la-presa-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Località casa Moschini, 40046 Granaglione BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-presa-alto-reno-terme
- **sito:** https://www.lapresabb.com/
- **Google Maps:** https://maps.google.com/?cid=15111155292882832485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-presa-alto-reno-terme.it.html

### 28. B&B Le Limentre
- **id:** `682cd15a-1882-4a22-82ee-d2b47bac056d`
- **source:** onboarding
- **slug:** `b-b-le-limentre-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Località S. Pellegrino al Cassero, 10, 51020 San Pellegrino PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-limentre-alto-reno-terme
- **sito:** http://www.limentre.flazio.com/
- **Google Maps:** https://maps.google.com/?cid=12009211465053078765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-limentre-alto-reno-terme.it.html

### 29. Cà Gennara Agri B&B
- **id:** `fd303f9c-0dac-4a82-b4ba-b3708519bd7b`
- **source:** onboarding
- **slug:** `ca-gennara-agri-b-b-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Località Cà Gennara, 18, 40046 Capugnano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-gennara-agri-b-b-alto-reno-terme
- **sito:** http://www.cagennara.com/
- **Google Maps:** https://maps.google.com/?cid=12299206215079956738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-gennara-agri-b-b-alto-reno-terme.it.html

### 30. Ecochiocciola
- **id:** `9973fe07-45e5-4b10-b6a5-347b91d440a5`
- **source:** onboarding
- **slug:** `ecochiocciola-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Testa, 80, 41055 Maserno MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ecochiocciola-alto-reno-terme
- **sito:** http://www.ecochiocciola.com/
- **Google Maps:** https://maps.google.com/?cid=7984806252711319946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ecochiocciola-alto-reno-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
