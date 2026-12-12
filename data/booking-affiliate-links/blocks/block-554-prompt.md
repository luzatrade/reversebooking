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

## Batch 554 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Blue Marine Village
- **id:** `4daca81a-1aa9-4529-b76b-faae92ac3357`
- **source:** onboarding
- **slug:** `blue-marine-village-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** via delle Dalie, 11, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-marine-village-rodi-garganico
- **sito:** http://www.bluemarinevillage.it/
- **Google Maps:** https://maps.google.com/?cid=14851852147119656871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-marine-village-rodi-garganico.it.html

### 2. Frontemare Hotel Village & Spa | Gargano
- **id:** `c5f92064-ac96-414b-a6d2-b6d16303c580`
- **source:** onboarding
- **slug:** `frontemare-hotel-village-spa-gargano-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Via Belvedere, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/frontemare-hotel-village-spa-gargano-rodi-garganico
- **sito:** http://www.frontemarepuglia.it/
- **Google Maps:** https://maps.google.com/?cid=6308164863576715198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/frontemare-hotel-village-spa-gargano-rodi-garganico.it.html

### 3. Hotel Miramare
- **id:** `82ab36f8-dcb0-4f0d-a6bb-1d9b7cf5a521`
- **source:** onboarding
- **slug:** `hotel-miramare-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Via XX Settembre, 2, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-rodi-garganico
- **sito:** https://www.miramare.ws/
- **Google Maps:** https://maps.google.com/?cid=16309151217797605391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-rodi-garganico.it.html

### 4. Hotel Poggio degli Ulivi • Rodi Garganico
- **id:** `8c993e2b-e2f2-4b16-afd1-dffd09df9e96`
- **source:** onboarding
- **slug:** `hotel-poggio-degli-ulivi-rodi-garganico-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** SS89, Km. 67,800, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-poggio-degli-ulivi-rodi-garganico-rodi-garganico
- **sito:** https://www.hotelpoggiodegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=5984801535666559975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-poggio-degli-ulivi-rodi-garganico-rodi-garganico.it.html

### 5. Ibisco hotel
- **id:** `e7121b85-cab5-41e3-a9eb-99b1c30c0923`
- **source:** onboarding
- **slug:** `ibisco-hotel-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** Contrada Santa Barbara, 6, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibisco-hotel-rodi-garganico
- **sito:** https://ibiscohotel.it/
- **Google Maps:** https://maps.google.com/?cid=13921716607438400847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibisco-hotel-rodi-garganico.it.html

### 6. La Casa al Gelso
- **id:** `cadccf3c-6ecb-4e8d-8b31-b06737aad1f5`
- **source:** onboarding
- **slug:** `la-casa-al-gelso-rodi-garganico`
- **città:** Rodi Garganico
- **indirizzo:** via Tirolo, 21, 71012 Rodi Garganico FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-al-gelso-rodi-garganico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6338993974548122159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-al-gelso-rodi-garganico.it.html

### 7. Villa Dei Tigli
- **id:** `844ebe8a-fcc9-4f3f-b8b6-f4a2a0377086`
- **source:** onboarding
- **slug:** `villa-dei-tigli-rodigo`
- **città:** Rodigo
- **indirizzo:** Via Cantarana, 20, 46040 Rodigo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-tigli-rodigo
- **sito:** https://www.allinsolutions.it/hotelvilladeitigli
- **Google Maps:** https://maps.google.com/?cid=11014115397374381445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-tigli-rodigo.it.html

### 8. Hotel Palazzo Salerno
- **id:** `f9e0ff99-fbd0-4abe-8ace-c6ceded5fa6f`
- **source:** onboarding
- **slug:** `hotel-palazzo-salerno-roggiano-gravina`
- **città:** Roggiano Gravina
- **indirizzo:** Piazza Giuseppe Garibaldi, 3, 87017 Roggiano Gravina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-salerno-roggiano-gravina
- **sito:** http://www.hotelpalazzosalerno.it/
- **Google Maps:** https://maps.google.com/?cid=18414316968584382115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-salerno-roggiano-gravina.it.html

### 9. B&B IL Girasole
- **id:** `500a6975-83b7-4cfc-921c-d2567935ec3b`
- **source:** onboarding
- **slug:** `b-b-il-girasole-rogliano`
- **città:** Rogliano
- **indirizzo:** Via Stazione, 16, 87054 Rogliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-rogliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5855600538744093289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-rogliano.it.html

### 10. 939 Hotel
- **id:** `ad47c058-e156-4401-a063-cfffbfa7c944`
- **source:** onboarding
- **slug:** `939-hotel-roma`
- **città:** Roma
- **indirizzo:** Via del Clementino, 94, 00186 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/939-hotel-roma
- **sito:** https://939hotel.it/
- **Google Maps:** https://maps.google.com/?cid=17065948339019693396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/939-hotel-roma.it.html

### 11. A+ Bed and Breakfast
- **id:** `85624d06-3a1d-4755-a7a3-0e8591dafd3a`
- **source:** onboarding
- **slug:** `a-bed-and-breakfast-roma`
- **città:** Roma
- **indirizzo:** V. Santa Croce in Gerusalemme, 43, 00185 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-bed-and-breakfast-roma
- **sito:** https://www.hotels-italiano.com/a-bed-and-breakfast/
- **Google Maps:** https://maps.google.com/?cid=4480999032936974599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-bed-and-breakfast-roma.it.html

### 12. Alma Rooms Appia
- **id:** `9b90e88e-6f10-4297-88ff-1b39eed50e1d`
- **source:** onboarding
- **slug:** `alma-rooms-appia-alm`
- **città:** Roma
- **indirizzo:** Via Camilla, 27, 00181 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-rooms-appia-alm
- **sito:** https://almaroomsappia.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=8318305043443781661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-rooms-appia-alm.it.html

### 13. B&B 21 Aprile House
- **id:** `726cc83c-77f8-474d-a0e9-120db43055c0`
- **source:** onboarding
- **slug:** `b-b-21-aprile-house-roma`
- **città:** Roma
- **indirizzo:** Viale XXI Aprile, 12, 00162 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-21-aprile-house-roma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16865703112528370259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-21-aprile-house-roma.it.html

### 14. B&B Bed in Roma
- **id:** `7fb76506-a355-4829-9e45-86acac099e44`
- **source:** onboarding
- **slug:** `b-b-bed-in-roma-roma`
- **città:** Roma
- **indirizzo:** Via dei Mille, 64, 00185 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bed-in-roma-roma
- **sito:** http://www.hotelbedroma.com/
- **Google Maps:** https://maps.google.com/?cid=16906621886305768023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bed-in-roma-roma.it.html

### 15. B&B HOTEL Roma Italia Viminale
- **id:** `cf3e039f-0d34-4b0d-b3a8-3e8971464fb0`
- **source:** onboarding
- **slug:** `b-b-hotel-roma-italia-viminale-roma`
- **città:** Roma
- **indirizzo:** Via Venezia, 18, 00184 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-roma-italia-viminale-roma
- **sito:** https://www.hotel-bb.com/it/hotel/roma-italia-viminale?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=15695354838397252735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-roma-italia-viminale-roma.it.html

### 16. Bed & Breakfast Il Covo Roma
- **id:** `c8203d3f-a31e-474c-a4dc-7897b2b1d2b2`
- **source:** onboarding
- **slug:** `bed-breakfast-il-covo-roma-roma`
- **città:** Roma
- **indirizzo:** Via del Boschetto, 84, 00184 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-covo-roma-roma
- **sito:** http://bbilcovo.com/
- **Google Maps:** https://maps.google.com/?cid=412395071436100980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-covo-roma-roma.it.html

### 17. Bed And Best
- **id:** `f78d55dd-1995-4507-9b7e-f0facf6629b9`
- **source:** onboarding
- **slug:** `bed-and-best-roma`
- **città:** Roma
- **indirizzo:** Via Cola di Rienzo, 190, 00192 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-best-roma
- **sito:** https://www.bedandbest.it/
- **Google Maps:** https://maps.google.com/?cid=11144526779388639954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-best-roma.it.html

### 18. Bed And Breakfast Maribea - Roma Centro
- **id:** `0f5f5e14-0f40-4875-a1ee-66a3c5ed51a3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-maribea-roma-centro-roma`
- **città:** Roma
- **indirizzo:** Via Sora, 47, 00186 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-maribea-roma-centro-roma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9373562956751387155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-maribea-roma-centro-roma.it.html

### 19. Bettoja Hotel Massimo d'Azeglio
- **id:** `30d4c12e-c29b-4b2c-b171-7727d985dea7`
- **source:** onboarding
- **slug:** `bettoja-hotel-massimo-d-azeglio-azeglio`
- **città:** Roma
- **indirizzo:** Via Cavour, 18, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bettoja-hotel-massimo-d-azeglio-azeglio
- **sito:** https://www.romehoteldazeglio.it/
- **Google Maps:** https://maps.google.com/?cid=15276442683911015235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bettoja-hotel-massimo-d-azeglio-azeglio.it.html

### 20. Bye Bye Roma Bed and Breakfast
- **id:** `81b0685b-bf97-4932-8cb2-78c018cd179d`
- **source:** onboarding
- **slug:** `bye-bye-roma-bed-and-breakfast-roma`
- **città:** Roma
- **indirizzo:** Via del Piè di Marmo, 6, 00186 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bye-bye-roma-bed-and-breakfast-roma
- **sito:** http://www.bbromabb.it/
- **Google Maps:** https://maps.google.com/?cid=8884877377845111845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bye-bye-roma-bed-and-breakfast-roma.it.html

### 21. Camplus Hotel Roma Centro
- **id:** `d48bd9cc-1fc4-40de-9a9e-ad3a12bb3ef9`
- **source:** onboarding
- **slug:** `camplus-hotel-roma-centro-roma`
- **città:** Roma
- **indirizzo:** Via Montebello, 8, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camplus-hotel-roma-centro-roma
- **sito:** https://www.camplusguest.it/romacentro/
- **Google Maps:** https://maps.google.com/?cid=13151613028859810731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camplus-hotel-roma-centro-roma.it.html

### 22. Casale della Certosa
- **id:** `63d2560f-82b7-42c6-87fd-ca0ded029d49`
- **source:** onboarding
- **slug:** `casale-della-certosa-roma`
- **città:** Roma
- **indirizzo:** Via Pietrelcina, 6, 00134 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-della-certosa-roma
- **sito:** https://hotelcasalecertosa.com/
- **Google Maps:** https://maps.google.com/?cid=11496600753704659882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-della-certosa-roma.it.html

### 23. Cesar Palace
- **id:** `e50294a5-97b8-4432-9b9b-eaaea4f0de8b`
- **source:** onboarding
- **slug:** `cesar-palace-cesar`
- **città:** Roma
- **indirizzo:** Via Nomentana, 55, 00161 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cesar-palace-cesar
- **sito:** https://www.facebook.com/nomentana55/
- **Google Maps:** https://maps.google.com/?cid=7862272603536397874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cesar-palace-cesar.it.html

### 24. Dharma Luxury Hotel & SPA
- **id:** `ec98832b-3aae-4866-a210-f8865fad098d`
- **source:** onboarding
- **slug:** `dharma-luxury-hotel-spa-roma`
- **città:** Roma
- **indirizzo:** Via Torino, 122, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dharma-luxury-hotel-spa-roma
- **sito:** https://www.dharmagroup.it/hotel/dharma-luxury/
- **Google Maps:** https://maps.google.com/?cid=8142789839265580895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dharma-luxury-hotel-spa-roma.it.html

### 25. Dharma Style Hotel & Spa
- **id:** `2d9e0162-d6e6-49f3-bf90-163cac052a06`
- **source:** onboarding
- **slug:** `dharma-style-hotel-spa-roma`
- **città:** Roma
- **indirizzo:** Via del Viminale, 8, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dharma-style-hotel-spa-roma
- **sito:** https://www.dharmagroup.it/hotel/dharma-style/en/
- **Google Maps:** https://maps.google.com/?cid=1686227379563274751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dharma-style-hotel-spa-roma.it.html

### 26. Dreams Of Rome - Guest House Roma
- **id:** `0e238473-8bf9-4c7d-9391-052a0b69a337`
- **source:** onboarding
- **slug:** `dreams-of-rome-guest-house-roma-roma`
- **città:** Roma
- **indirizzo:** Via Francesco Pacelli, 14, 00165 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dreams-of-rome-guest-house-roma-roma
- **sito:** https://www.dreamsofrome.it/it/
- **Google Maps:** https://maps.google.com/?cid=10769479085468921854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dreams-of-rome-guest-house-roma-roma.it.html

### 27. Gioia Bed and Breakfast
- **id:** `c9782dcb-ccb4-4c0f-a15b-026c160448f6`
- **source:** onboarding
- **slug:** `gioia-bed-and-breakfast-roma`
- **città:** Roma
- **indirizzo:** Via Vittorio Amedeo II, 20, 00185 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gioia-bed-and-breakfast-roma
- **sito:** http://www.gioiabedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=11782123515622182240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gioia-bed-and-breakfast-roma.it.html

### 28. Hotel
- **id:** `706980a8-3315-4bd4-a15f-16094059f8a1`
- **source:** onboarding
- **slug:** `hotel-roma`
- **città:** Roma
- **indirizzo:** Via Palestro, 44, 00185 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma
- **sito:** https://www.bookitalyhotels.com/en/hotel/hotel-arcangelo.html
- **Google Maps:** https://maps.google.com/?cid=6688948156986198382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma.it.html

### 29. Hotel Artemide
- **id:** `875ddc50-c7d7-4cb6-94d4-043af3709746`
- **source:** onboarding
- **slug:** `hotel-artemide-roma`
- **città:** Roma
- **indirizzo:** Via Nazionale, 22, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-artemide-roma
- **sito:** https://www.hotelartemide.it/it?utm_source=google&utm_medium=organic&utm_campaign=gmb_profile
- **Google Maps:** https://maps.google.com/?cid=3376421861092585994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-artemide-roma.it.html

### 30. Hotel Belvedere
- **id:** `6e91d5a7-2ff5-476d-8298-e18d7b3bfed5`
- **source:** onboarding
- **slug:** `hotel-belvedere-roma`
- **città:** Roma
- **indirizzo:** Via Maremmana km2.200, 00030 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-roma
- **sito:** https://hotel-belvedere.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13636276052432641735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-roma.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
