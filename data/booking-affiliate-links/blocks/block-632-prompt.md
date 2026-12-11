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

## Batch 632 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Al Theatro Palace
- **id:** `1bbd3d40-45a7-49a3-bb61-594e5a2d71d9`
- **source:** onboarding
- **slug:** `al-theatro-palace-venezia`
- **città:** Venezia
- **indirizzo:** Campiello Marinoni o de la Fenice, 1925a, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-theatro-palace-venezia
- **sito:** http://altheatropalace.com/
- **Google Maps:** https://maps.google.com/?cid=15184563011151845036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-theatro-palace-venezia.it.html

### 2. Albergo Al Nuovo Teson
- **id:** `3198656d-bb6a-4c86-a44b-f400a027afe8`
- **source:** onboarding
- **slug:** `albergo-al-nuovo-teson-venezia`
- **città:** Venezia
- **indirizzo:** Campiello de la Pescaria, 3979/3980, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-nuovo-teson-venezia
- **sito:** http://www.hotelalnuovoteson.com/
- **Google Maps:** https://maps.google.com/?cid=4027369153139998480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-nuovo-teson-venezia.it.html

### 3. Albergo Marin
- **id:** `c683573e-afc7-4f87-886b-f648a1f5f59b`
- **source:** onboarding
- **slug:** `albergo-marin-venezia`
- **città:** Venezia
- **indirizzo:** Ramo alle, Ramo de le Chioverete, 670/B, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-marin-venezia
- **sito:** https://www.albergomarin.it/
- **Google Maps:** https://maps.google.com/?cid=9836303879015044419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-marin-venezia.it.html

### 4. All'Angelo Art Hotel
- **id:** `94e66e4a-0573-4bed-b033-0a450ff27335`
- **source:** onboarding
- **slug:** `all-angelo-art-hotel-venezia`
- **città:** Venezia
- **indirizzo:** C. va al Ponte de l'Anzolo, 403, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-angelo-art-hotel-venezia
- **sito:** http://www.allangelo.it/
- **Google Maps:** https://maps.google.com/?cid=4660608713744791764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-angelo-art-hotel-venezia.it.html

### 5. Alloggi Vacation Venice
- **id:** `ce0a0b4a-19d5-43f8-b1f1-2846ad2a4b9b`
- **source:** onboarding
- **slug:** `alloggi-vacation-venice-venezia`
- **città:** Venezia
- **indirizzo:** Via Montello, 8, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-vacation-venice-venezia
- **sito:** https://hotelvacationvenice.com/
- **Google Maps:** https://maps.google.com/?cid=8990027876079529873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-vacation-venice-venezia.it.html

### 6. Aman Venice
- **id:** `eb45d885-f20d-4d1e-927b-06a0d2513400`
- **source:** onboarding
- **slug:** `aman-venice-venezia`
- **città:** Venezia
- **indirizzo:** Palazzo Papadopoli, Calle Tiepolo, 1364, 30215 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aman-venice-venezia
- **sito:** https://www.aman.com/hotels/aman-venice?utm_source=Google&utm_medium=Yext&y_source=1_MTU3MDc2OTUtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D
- **Google Maps:** https://maps.google.com/?cid=5156055032933021398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aman-venice-venezia.it.html

### 7. Angeles Inn Venice
- **id:** `96d3bb22-22f1-4fe1-9709-faf3b64c0160`
- **source:** onboarding
- **slug:** `angeles-inn-venice-venezia`
- **città:** Venezia
- **indirizzo:** Calle Piero Favretti già Colombina, 2010, 30121 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angeles-inn-venice-venezia
- **sito:** https://www.angelesinnvenice.com/
- **Google Maps:** https://maps.google.com/?cid=13082822790611149636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angeles-inn-venice-venezia.it.html

### 8. Antica Locanda Al Gambero
- **id:** `dd1762fb-8ad1-464b-9398-2c6e4df9679b`
- **source:** onboarding
- **slug:** `antica-locanda-al-gambero-venezia`
- **città:** Venezia
- **indirizzo:** Calle dei Fabbri, 4687, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-al-gambero-venezia
- **sito:** https://www.locandaalgambero.com/
- **Google Maps:** https://maps.google.com/?cid=14423763661598308774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-al-gambero-venezia.it.html

### 9. Apostoli Garden
- **id:** `13e01924-3c49-4d58-9ca4-ea0a17bda156`
- **source:** onboarding
- **slug:** `apostoli-garden-venezia`
- **città:** Venezia
- **indirizzo:** Cannaregio, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apostoli-garden-venezia
- **sito:** http://www.hotelapostoligarden.com/
- **Google Maps:** https://maps.google.com/?cid=10727174258053082765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apostoli-garden-venezia.it.html

### 10. Aqua B
- **id:** `cb84cff8-8f88-4c06-913e-e762a9278a96`
- **source:** onboarding
- **slug:** `aqua-b-venezia`
- **città:** Venezia
- **indirizzo:** Ramo Licini, 5504, 30122 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqua-b-venezia
- **sito:** https://www.aquab.net/
- **Google Maps:** https://maps.google.com/?cid=9089521783936904190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqua-b-venezia.it.html

### 11. Aqua Palace Hotel
- **id:** `df64e4da-5c57-4087-ba47-5355ed9c1a2b`
- **source:** onboarding
- **slug:** `aqua-palace-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Calle de la Malvasia, 5492, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqua-palace-hotel-venezia
- **sito:** https://www.aquapalace.it/
- **Google Maps:** https://maps.google.com/?cid=1740064198409816561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqua-palace-hotel-venezia.it.html

### 12. B&B Al Teatro
- **id:** `359e4101-ee47-432b-8352-e404fc0da5fd`
- **source:** onboarding
- **slug:** `b-b-al-teatro-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta de la Fenice, 2554, 30124 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-teatro-venezia
- **sito:** http://www.bedandbreakfastalteatro.com/
- **Google Maps:** https://maps.google.com/?cid=4406226695158066453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-teatro-venezia.it.html

### 13. B&B Vista sul Canal Grande
- **id:** `716acd4b-97aa-43ba-83b0-cb9bfa7bd18a`
- **source:** onboarding
- **slug:** `b-b-vista-sul-canal-grande-venezia`
- **città:** Venezia
- **indirizzo:** Riva de Biasio, 1265, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vista-sul-canal-grande-venezia
- **sito:** http://www.vistasulcanalgrande.it/
- **Google Maps:** https://maps.google.com/?cid=4044143823526756560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vista-sul-canal-grande-venezia.it.html

### 14. Baglioni Hotel Luna - Venice
- **id:** `3aa0d5fd-7a24-4395-9671-91d3dbbead4a`
- **source:** onboarding
- **slug:** `baglioni-hotel-luna-venice-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 1243, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglioni-hotel-luna-venice-venezia
- **sito:** https://venice.baglionihotels.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing
- **Google Maps:** https://maps.google.com/?cid=5096445464894246861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglioni-hotel-luna-venice-venezia.it.html

### 15. Bauer Palazzo
- **id:** `d91cc9cd-dffd-4da9-a464-5c058e2529bb`
- **source:** onboarding
- **slug:** `bauer-palazzo-venezia`
- **città:** Venezia
- **indirizzo:** San Marco 1459, 30124 Venezia (VE), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bauer-palazzo-venezia
- **sito:** https://www.bauerpalazzo.it/en/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Bauer%20Palazzo%20San%20Marco%201459%2C%2030124%20Venezia%20(VE)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bauer-palazzo-venezia.it.html

### 16. Bed and Breakfast you and me
- **id:** `16733b20-cb58-4bbd-9542-173cd2419a3a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-you-and-me-venezia`
- **città:** Venezia
- **indirizzo:** Calle della Madonnetta, 1459/A, 30125 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-you-and-me-venezia
- **sito:** http://www.bbyouandme.com/
- **Google Maps:** https://maps.google.com/?cid=4214370830767107693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-you-and-me-venezia.it.html

### 17. Belmond Hotel Cipriani
- **id:** `cd966372-624a-44e2-b657-ebab98847c80`
- **source:** onboarding
- **slug:** `belmond-hotel-cipriani-venice`
- **città:** Venezia
- **indirizzo:** Giudecca 10, 30133 Venezia (VE), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmond-hotel-cipriani-venice
- **sito:** https://www.belmond.com/hotels/europe/italy/venice/cipriani
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJIe4qJxCxfkcR8xqzvHqcLJQ
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmond-hotel-cipriani-venice.it.html

### 18. Ca Dalisera B&B Venezia
- **id:** `2b1396d3-d9ca-40a0-83bd-c170dd703e49`
- **source:** onboarding
- **slug:** `ca-dalisera-b-b-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle del Ridotto, 1386, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dalisera-b-b-venezia-venezia
- **sito:** http://www.cadalisera.it/
- **Google Maps:** https://maps.google.com/?cid=11243573968313971170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dalisera-b-b-venezia-venezia.it.html

### 19. Ca' Amadi
- **id:** `6bba9bc1-6607-4708-8a87-988f6f73ff33`
- **source:** onboarding
- **slug:** `ca-amadi-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Trapolin, 5815, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-amadi-venezia
- **sito:** https://www.caamadi.com/
- **Google Maps:** https://maps.google.com/?cid=3770595558503877502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-amadi-venezia.it.html

### 20. Ca' Angeli Luxury Guest House
- **id:** `6797bad3-fb01-4cf2-9cea-3dc0aab51dff`
- **source:** onboarding
- **slug:** `ca-angeli-luxury-guest-house-venezia`
- **città:** Venezia
- **indirizzo:** Calle del Tragheto della, Sotoportego de la Madoneta, 1434, 30125 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-angeli-luxury-guest-house-venezia
- **sito:** http://www.caangeli.it/
- **Google Maps:** https://maps.google.com/?cid=10367201390234034849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-angeli-luxury-guest-house-venezia.it.html

### 21. Ca' Bragadin Carabba
- **id:** `04195417-dbc2-4c9c-b60f-757729c8541e`
- **source:** onboarding
- **slug:** `ca-bragadin-carabba-venezia`
- **città:** Venezia
- **indirizzo:** Calle Scaleta, 6041, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-bragadin-carabba-venezia
- **sito:** http://www.cabragadin.com/
- **Google Maps:** https://maps.google.com/?cid=3991455628174125327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-bragadin-carabba-venezia.it.html

### 22. Ca' Dogaressa
- **id:** `52ff4e78-263e-47d0-8099-4641c506e6ff`
- **source:** onboarding
- **slug:** `ca-dogaressa-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Cannaregio, 1018/A, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dogaressa-venezia
- **sito:** https://www.cadogaressa.com/
- **Google Maps:** https://maps.google.com/?cid=15576757388095450198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dogaressa-venezia.it.html

### 23. Ca' Gottardi
- **id:** `a013b514-629b-45b2-822a-09cab7a43df9`
- **source:** onboarding
- **slug:** `ca-gottardi-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Trapolin, 2283, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-gottardi-venezia
- **sito:** http://www.cagottardi.com/
- **Google Maps:** https://maps.google.com/?cid=8991391275555731118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-gottardi-venezia.it.html

### 24. Ca' Rielo
- **id:** `95091eb3-efbe-4c52-8a52-dee93175611e`
- **source:** onboarding
- **slug:** `ca-rielo-venezia`
- **città:** Venezia
- **indirizzo:** Calle Riello Cannaregio, 456, 30121 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-rielo-venezia
- **sito:** http://www.venicerent.it/
- **Google Maps:** https://maps.google.com/?cid=5329785654072487218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-rielo-venezia.it.html

### 25. Ca' Sagredo Hotel, an SLH Hotel
- **id:** `b59e0cc9-2fb4-4d72-b0f7-956f30c9feeb`
- **source:** onboarding
- **slug:** `ca-sagredo-hotel-an-slh-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Campo Santa Sofia, 4198/99, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-sagredo-hotel-an-slh-hotel-venezia
- **sito:** http://www.casagredohotel.com/
- **Google Maps:** https://maps.google.com/?cid=7459734214135645347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-sagredo-hotel-an-slh-hotel-venezia.it.html

### 26. Ca' San Giorgio Relais&Suites
- **id:** `247f2107-931c-434a-902c-af90353c8df0`
- **source:** onboarding
- **slug:** `ca-san-giorgio-relais-suites-venezia`
- **città:** Venezia
- **indirizzo:** Salizada del Fontego dei Turchi, 1725, 30135 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-san-giorgio-relais-suites-venezia
- **sito:** http://www.casangiorgio.com/
- **Google Maps:** https://maps.google.com/?cid=5848712638921508960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-san-giorgio-relais-suites-venezia.it.html

### 27. Ca' San Rocco
- **id:** `fc1a7de5-d42f-4e9d-ae8c-fa5f913a1f80`
- **source:** onboarding
- **slug:** `ca-san-rocco-venezia`
- **città:** Venezia
- **indirizzo:** Ramo Cimesin, 3078, 30125 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-san-rocco-venezia
- **sito:** https://www.casanrocco.it/
- **Google Maps:** https://maps.google.com/?cid=5260639009921923671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-san-rocco-venezia.it.html

### 28. Ca' Vendramin Zago
- **id:** `daabc644-1dcf-4ab8-83e6-d9751e60e3c5`
- **source:** onboarding
- **slug:** `ca-vendramin-zago-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Trapolin, 2400, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-vendramin-zago-venezia
- **sito:** https://www.hotelcavendramin.it/
- **Google Maps:** https://maps.google.com/?cid=3728294009402052095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-vendramin-zago-venezia.it.html

### 29. Campanile Venice-Mestre
- **id:** `21e19bdc-69e8-4425-a8fc-a2a586e8e30e`
- **source:** onboarding
- **slug:** `campanile-venice-mestre-venezia`
- **città:** Venezia
- **indirizzo:** Via Ca' Marcello, 8G, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campanile-venice-mestre-venezia
- **sito:** https://venice-mestre.campanile.com/en-us/
- **Google Maps:** https://maps.google.com/?cid=4841448308922756667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campanile-venice-mestre-venezia.it.html

### 30. Camping Serenissima
- **id:** `5fa111d4-0fd0-4f76-b483-a99214986786`
- **source:** onboarding
- **slug:** `camping-serenissima-venezia`
- **città:** Venezia
- **indirizzo:** Via Padana, 30176 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-serenissima-venezia
- **sito:** http://www.campingserenissima.com/
- **Google Maps:** https://maps.google.com/?cid=15878898706995509832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-serenissima-venezia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
