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

## Batch 591 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Wonderful Italy Suites
- **id:** `4f9e2b94-64e2-481a-9cc4-72bec93c088c`
- **source:** onboarding
- **slug:** `wonderful-italy-suites-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Francesco Crispi, 66, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wonderful-italy-suites-siracusa
- **sito:** https://wonderfulitaly.eu/it/case/studio/dioniso-smart-suite-with-balcony-279746?utm_source=google&utm_medium=mybusiness&utm_campaign=96100
- **Google Maps:** https://maps.google.com/?cid=7638694119913662957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wonderful-italy-suites-siracusa.it.html

### 2. Agriturismo Sirignano Wine Resort
- **id:** `5081a4b2-3a0f-4a75-abe5-a6cafb15c7b9`
- **source:** onboarding
- **slug:** `agriturismo-sirignano-wine-resort-camporeale`
- **città:** Sirignano
- **indirizzo:** 90046 Sirignano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sirignano-wine-resort-camporeale
- **sito:** http://www.sirignanowineresort.it/
- **Google Maps:** https://maps.google.com/?cid=10863072165365930040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sirignano-wine-resort-camporeale.it.html

### 3. B&B I Due Angeli
- **id:** `ca3f0d94-d5b9-4e53-a9e7-faa0e4345834`
- **source:** onboarding
- **slug:** `b-b-i-due-angeli-sirignano`
- **città:** Sirignano
- **indirizzo:** Via Quercia, 41, 83020 Sirignano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-due-angeli-sirignano
- **sito:** https://gratis-5606024.webadorsite.com/
- **Google Maps:** https://maps.google.com/?cid=4158610859838276516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-due-angeli-sirignano.it.html

### 4. Hotel Le Cave Sirolo
- **id:** `86bd93f3-a699-484a-9890-bb2f06f22e32`
- **source:** onboarding
- **slug:** `hotel-le-cave-sirolo-sirolo`
- **città:** Sirolo
- **indirizzo:** Via Monte Conero, 2, 60020 Sirolo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-cave-sirolo-sirolo
- **sito:** https://www.le-cave.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=11072566815213478887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-cave-sirolo-sirolo.it.html

### 5. Hotel Monteconero
- **id:** `eed4b0e4-dc99-4566-af3b-23b91a3ba8af`
- **source:** onboarding
- **slug:** `hotel-monteconero-sirolo`
- **città:** Sirolo
- **indirizzo:** Via Monte Conero, 26, 60020 Sirolo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monteconero-sirolo
- **sito:** http://www.hotelmonteconero.it/
- **Google Maps:** https://maps.google.com/?cid=13743942542684961952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monteconero-sirolo.it.html

### 6. B&B Lago Mulargia
- **id:** `2f3dfce3-af3b-4c26-bf6a-54494e748113`
- **source:** onboarding
- **slug:** `b-b-lago-mulargia-siurgus-donigala`
- **città:** Siurgus Donigala
- **indirizzo:** Via Tirso, 25, 09040 Siurgus Donigala CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lago-mulargia-siurgus-donigala
- **sito:** http://lagomulargia.com.es/
- **Google Maps:** https://maps.google.com/?cid=15416155784758938632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lago-mulargia-siurgus-donigala.it.html

### 7. Albergo Pizzeria La Fortuna
- **id:** `0c11138f-2c20-45f8-ae6e-1cb07860e876`
- **source:** onboarding
- **slug:** `albergo-pizzeria-la-fortuna-siziano`
- **città:** Siziano
- **indirizzo:** Via Vigentina, 5, 27010 Siziano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pizzeria-la-fortuna-siziano
- **sito:** https://albergo-pizzeria-la-fortuna.avventurainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=3819918731751803786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pizzeria-la-fortuna-siziano.it.html

### 8. Hotel Moonlight
- **id:** `90240637-6847-453b-968c-e0a329146450`
- **source:** onboarding
- **slug:** `hotel-moonlight-siziano`
- **città:** Siziano
- **indirizzo:** Sp40, Km .10700, 27010 Siziano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moonlight-siziano
- **sito:** http://www.hotelmoonlight.it/home.htm
- **Google Maps:** https://maps.google.com/?cid=8282743611522988973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moonlight-siziano.it.html

### 9. Agriturismo Corte Tamellini
- **id:** `9526d2c5-e517-4de6-94d3-c9f302b42527`
- **source:** onboarding
- **slug:** `agriturismo-corte-tamellini-bastiglia`
- **città:** Soave
- **indirizzo:** Località Tamellini, 13, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-tamellini-bastiglia
- **sito:** http://www.cortetamellini.com/
- **Google Maps:** https://maps.google.com/?cid=7383399402056505708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-tamellini-bastiglia.it.html

### 10. Albergo Al Gambero
- **id:** `9eb268a5-bda3-415d-86e5-0a7338330a76`
- **source:** onboarding
- **slug:** `albergo-al-gambero-soave`
- **città:** Soave
- **indirizzo:** Corso Vittorio Emanuele II, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-gambero-soave
- **sito:** https://www.ristorantealgambero.it/
- **Google Maps:** https://maps.google.com/?cid=12864823503980191454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-gambero-soave.it.html

### 11. B&B Antique Maison
- **id:** `f699c63b-6570-4075-8ff6-ae17592fbee4`
- **source:** onboarding
- **slug:** `b-b-antique-maison-soave`
- **città:** Soave
- **indirizzo:** Via Fontana, 2f, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antique-maison-soave
- **sito:** http://www.bedandbreakfastantiquemaison.com/#localbnb
- **Google Maps:** https://maps.google.com/?cid=10071311820391509347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antique-maison-soave.it.html

### 12. Borgo Antico Affittacamere Soave Verona
- **id:** `201f97a1-ef71-4d32-a7da-00e9f1ef67cd`
- **source:** onboarding
- **slug:** `borgo-antico-affittacamere-soave-verona-soave`
- **città:** Soave
- **indirizzo:** Corso Vittorio Emanuele, 43, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-antico-affittacamere-soave-verona-soave
- **sito:** http://www.borgoanticodisoave.com/
- **Google Maps:** https://maps.google.com/?cid=11070110785628698991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-antico-affittacamere-soave-verona-soave.it.html

### 13. DAMARANTO RISTORANTE CON CAMERE
- **id:** `6a1298c5-d3f3-42bb-9eb4-7da343938365`
- **source:** onboarding
- **slug:** `damaranto-ristorante-con-camere-soave`
- **città:** Soave
- **indirizzo:** Corso Vittorio Emanuele II, 50, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/damaranto-ristorante-con-camere-soave
- **sito:** http://www.damaranto.com/
- **Google Maps:** https://maps.google.com/?cid=9745030626289117392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/damaranto-ristorante-con-camere-soave.it.html

### 14. Hotel Cangrande
- **id:** `92f1b55a-5264-4299-82c5-0d4fd71b5e20`
- **source:** onboarding
- **slug:** `hotel-cangrande-soave`
- **città:** Soave
- **indirizzo:** Viale del Commercio, 20, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cangrande-soave
- **sito:** http://www.hotelcangrande.it/
- **Google Maps:** https://maps.google.com/?cid=16740396369886606703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cangrande-soave.it.html

### 15. Hotel Roxy Plaza
- **id:** `bfc11392-8a95-4393-ba55-3b0de48cf594`
- **source:** onboarding
- **slug:** `hotel-roxy-plaza-soave`
- **città:** Soave
- **indirizzo:** Via S. Matteo, 4, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roxy-plaza-soave
- **sito:** http://www.hotelroxyplaza.it/
- **Google Maps:** https://maps.google.com/?cid=10600576741283823825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roxy-plaza-soave.it.html

### 16. Soave Guest House - Locazione Turistica
- **id:** `0488c180-4d2b-4ea8-b61d-3fee123b0d8f`
- **source:** onboarding
- **slug:** `soave-guest-house-locazione-turistica-soave`
- **città:** Soave
- **indirizzo:** Via Giuseppe Mazzini, 18, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soave-guest-house-locazione-turistica-soave
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9563201017039200779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soave-guest-house-locazione-turistica-soave.it.html

### 17. Star Soave Rooms
- **id:** `c8714d15-6059-45ad-89cc-92d5d19df6f1`
- **source:** onboarding
- **slug:** `star-soave-rooms-soave`
- **città:** Soave
- **indirizzo:** Corso Vittorio Emanuele II, 135, 37038 Soave VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/star-soave-rooms-soave
- **sito:** https://www.starsoaverooms.com/
- **Google Maps:** https://maps.google.com/?cid=12183309738572876262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/star-soave-rooms-soave.it.html

### 18. Il Ghetto agriturismo holiday farm
- **id:** `bd9b69d6-c6fc-4604-bda9-86c415e3ac52`
- **source:** onboarding
- **slug:** `il-ghetto-agriturismo-holiday-farm-soiano-del-lago`
- **città:** Soiano del Lago
- **indirizzo:** Via Castellana, 46/C, 25080 Soiano del Lago BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ghetto-agriturismo-holiday-farm-soiano-del-lago
- **sito:** http://www.agriturismoilghetto.it/
- **Google Maps:** https://maps.google.com/?cid=17760324215115368196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ghetto-agriturismo-holiday-farm-soiano-del-lago.it.html

### 19. San Rocco Relais
- **id:** `fb8b7f46-fd11-442e-8640-789d1b8708f5`
- **source:** onboarding
- **slug:** `san-rocco-relais-soiano-del-lago`
- **città:** Soiano del Lago
- **indirizzo:** Via Paolo ed Enrico Avanzi, 7, 25080 Soiano del Lago BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-rocco-relais-soiano-del-lago
- **sito:** https://www.sanroccorelais.it/
- **Google Maps:** https://maps.google.com/?cid=7567381303887751563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-rocco-relais-soiano-del-lago.it.html

### 20. Zaiera Resort 4 stelle
- **id:** `16db3e08-677d-4fbc-93d2-4435e168ed8d`
- **source:** onboarding
- **slug:** `zaiera-resort-4-stelle-solarino`
- **città:** Solarino
- **indirizzo:** SS124, CONTRADA ZAIERA, SNC, 96010 Solarino SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zaiera-resort-4-stelle-solarino
- **sito:** https://www.zaieraresort.it/
- **Google Maps:** https://maps.google.com/?cid=17570157018163694376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zaiera-resort-4-stelle-solarino.it.html

### 21. La Compagnia B&B
- **id:** `a8d7ea6f-fc3a-4477-aa6c-8a5c39c42252`
- **source:** onboarding
- **slug:** `la-compagnia-b-b-borgo-tossignano`
- **città:** Solarolo
- **indirizzo:** Via Gaiano Casanola, 123, 48027 Solarolo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-compagnia-b-b-borgo-tossignano
- **sito:** http://www.lacompagniabb.it/
- **Google Maps:** https://maps.google.com/?cid=4912996915231742085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-compagnia-b-b-borgo-tossignano.it.html

### 22. Ristorante Hotel La Clochette
- **id:** `96a07fc7-0bc0-435c-a92f-4a6495d04efa`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-clochette-solarolo-rainerio`
- **città:** Solarolo Rainerio
- **indirizzo:** Via Giuseppina, 137, 26030 Solarolo Rainerio CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-clochette-solarolo-rainerio
- **sito:** http://www.ristorantelaclochette.com/
- **Google Maps:** https://maps.google.com/?cid=13577718842037214461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-clochette-solarolo-rainerio.it.html

### 23. Is scabas Guestrooms
- **id:** `372efaf2-b5a6-4cd5-9f0e-0a2ed7dda9ec`
- **source:** onboarding
- **slug:** `is-scabas-guestrooms-solarussa`
- **città:** Solarussa
- **indirizzo:** Via Cannelles, 9, 09077 Solarussa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/is-scabas-guestrooms-solarussa
- **sito:** https://www.isscabas.com/
- **Google Maps:** https://maps.google.com/?cid=11840868855693502731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/is-scabas-guestrooms-solarussa.it.html

### 24. La Casa sui Campi B&B
- **id:** `d57cfa0e-7e32-4575-a84e-28308904bd54`
- **source:** onboarding
- **slug:** `la-casa-sui-campi-b-b-solbiate-con-cagno`
- **città:** Solbiate con Cagno
- **indirizzo:** Via Monte Rosa, 27, 22043 Solbiate con Cagno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sui-campi-b-b-solbiate-con-cagno
- **sito:** http://lacasasuicampi.com/
- **Google Maps:** https://maps.google.com/?cid=4082622568488110075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sui-campi-b-b-solbiate-con-cagno.it.html

### 25. Albergo Sant'Anna
- **id:** `fb1173ec-6b4e-4c61-88d7-461210f906f7`
- **source:** onboarding
- **slug:** `albergo-sant-anna-solbiate-olona`
- **città:** Solbiate Olona
- **indirizzo:** Via Giuseppe Mazzini, 29, 21058 Solbiate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sant-anna-solbiate-olona
- **sito:** http://www.albergosantanna.eu/
- **Google Maps:** https://maps.google.com/?cid=14611174127284183268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sant-anna-solbiate-olona.it.html

### 26. DoubleTree by Hilton Milan Malpensa Solbiate Olona
- **id:** `4a21c07e-3fb6-4928-941c-f85395e088a7`
- **source:** onboarding
- **slug:** `doubletree-by-hilton-milan-malpensa-solbiate-olo-solbiate-olona`
- **città:** Solbiate Olona
- **indirizzo:** Via per Busto Arsizio, 7, 21058 Solbiate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doubletree-by-hilton-milan-malpensa-solbiate-olo-solbiate-olona
- **sito:** https://www.hilton.com/en/hotels/mxpsodi-doubletree-milan-malpensa-solbiate-olona/?SEO_id=GMB-EMEA-DI-MXPSODI
- **Google Maps:** https://maps.google.com/?cid=17982305009150004342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doubletree-by-hilton-milan-malpensa-solbiate-olo-solbiate-olona.it.html

### 27. La Spia d'Italia Hotel & Ristorante
- **id:** `20476e16-9dd4-4a6c-a2e2-7e6a398436a2`
- **source:** onboarding
- **slug:** `la-spia-d-italia-hotel-ristorante-acquafredda`
- **città:** Solferino
- **indirizzo:** Via dei Francesi, 2, 46040 Solferino MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-spia-d-italia-hotel-ristorante-acquafredda
- **sito:** https://laspiaditaliahotelandristorante.top/
- **Google Maps:** https://maps.google.com/?cid=13588718063942522754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-spia-d-italia-hotel-ristorante-acquafredda.it.html

### 28. Solofra Palace Hotel & Resort & Spa
- **id:** `a2b39031-2fd3-4a70-9462-da9731859818`
- **source:** onboarding
- **slug:** `solofra-palace-hotel-resort-spa-solofra`
- **città:** Solofra
- **indirizzo:** Via Melito, 28, 83029 Solofra AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solofra-palace-hotel-resort-spa-solofra
- **sito:** http://www.solofrapalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=8212727915266553106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solofra-palace-hotel-resort-spa-solofra.it.html

### 29. Agriturismo Da Davide
- **id:** `90cc1a18-381f-400f-8880-e9a41da81a0a`
- **source:** onboarding
- **slug:** `agriturismo-da-davide-somano`
- **città:** Somano
- **indirizzo:** Borgata Curine, Località Sotto, 9, 12060 Somano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-davide-somano
- **sito:** https://www.agriturismo-davide.it/
- **Google Maps:** https://maps.google.com/?cid=3973329782617770243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-davide-somano.it.html

### 30. Agriturismo Sant'Anna
- **id:** `bdb7e71b-29a6-446e-8c9a-a9a0839270bb`
- **source:** onboarding
- **slug:** `agriturismo-sant-anna-somma-lombardo`
- **città:** Somma Lombardo
- **indirizzo:** Via Eugenio Villoresi, 140, 21019 Somma Lombardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sant-anna-somma-lombardo
- **sito:** http://www.aziendasantanna.com/
- **Google Maps:** https://maps.google.com/?cid=15316526930423440649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sant-anna-somma-lombardo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
