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

## Batch 102 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Cascina Ciapilau
- **id:** `65413ea6-e2a1-4386-9525-864147db6252`
- **source:** onboarding
- **slug:** `b-b-cascina-ciapilau-asti`
- **città:** Asti
- **indirizzo:** Val Ciapilau, 214, 14100 Quarto Inferiore AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-ciapilau-asti
- **sito:** http://www.cascinaciapilau.it/
- **Google Maps:** https://maps.google.com/?cid=12777297981735188657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-ciapilau-asti.it.html

### 2. B&b cascina Patrizia
- **id:** `a829d94e-e118-4e6d-8599-32a6d5089004`
- **source:** onboarding
- **slug:** `b-b-cascina-patrizia-asti`
- **città:** Asti
- **indirizzo:** Frazione Sessant, 257, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-patrizia-asti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14434174478835108054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-patrizia-asti.it.html

### 3. B&B Il Portichetto
- **id:** `46863b97-d53c-4c33-a67d-49354331ef98`
- **source:** onboarding
- **slug:** `b-b-il-portichetto-asti`
- **città:** Asti
- **indirizzo:** Via Vetrai, 15, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-portichetto-asti
- **sito:** http://www.bnbilportichetto.it/
- **Google Maps:** https://maps.google.com/?cid=4814351752074440532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-portichetto-asti.it.html

### 4. B&B La Crota
- **id:** `b8b10a12-8ca2-49e3-a11e-27fa593869d5`
- **source:** onboarding
- **slug:** `b-b-la-crota-asti`
- **città:** Asti
- **indirizzo:** Località Valterza, 68, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-crota-asti
- **sito:** http://www.lacrota.it/
- **Google Maps:** https://maps.google.com/?cid=5307226383385458918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-crota-asti.it.html

### 5. Cà Nostra B&B Home Restaurant
- **id:** `1d564612-f56b-4983-901f-2bc3588684ee`
- **source:** onboarding
- **slug:** `ca-nostra-b-b-home-restaurant-bergolo`
- **città:** Asti
- **indirizzo:** Loc. Valleversa Bricco Colombera 61b, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-nostra-b-b-home-restaurant-bergolo
- **sito:** https://c-nostra-bb-home-restaurant.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=6186946235114660304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-nostra-b-b-home-restaurant-bergolo.it.html

### 6. Casa Tavasso
- **id:** `c7333515-32db-453c-8cda-7f108a2b4705`
- **source:** onboarding
- **slug:** `casa-tavasso-asti`
- **città:** Asti
- **indirizzo:** Strada Sottoripa, 73, 14100 Quarto Superiore AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-tavasso-asti
- **sito:** http://www.casatavasso.com/
- **Google Maps:** https://maps.google.com/?cid=6049493139895976410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-tavasso-asti.it.html

### 7. Cascina Bricchetto
- **id:** `e1ae176a-a40a-4586-86d3-1ae070f0739a`
- **source:** onboarding
- **slug:** `cascina-bricchetto-asti`
- **città:** Asti
- **indirizzo:** Loc. Bramairate 161/A, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-bricchetto-asti
- **sito:** http://www.bricchetto.it/
- **Google Maps:** https://maps.google.com/?cid=14564060176429864977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-bricchetto-asti.it.html

### 8. Cascina Desderi Società Semplice Agricola
- **id:** `6972e96a-fb1a-4c8c-921c-87381a512008`
- **source:** onboarding
- **slug:** `cascina-desderi-societa-semplice-agricola-asti`
- **città:** Asti
- **indirizzo:** Località Quarto Inferiore, 208, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-desderi-societa-semplice-agricola-asti
- **sito:** http://desderi.com/
- **Google Maps:** https://maps.google.com/?cid=8099569655536643230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-desderi-societa-semplice-agricola-asti.it.html

### 9. Cascina Ghitin Relais
- **id:** `dd3c3b89-955e-41c2-891e-f68a49c8178b`
- **source:** onboarding
- **slug:** `cascina-ghitin-relais-asti`
- **città:** Asti
- **indirizzo:** Str. Valle Orfane, 106, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-ghitin-relais-asti
- **sito:** http://www.cascinaghitin.com/
- **Google Maps:** https://maps.google.com/?cid=17483982035517258161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-ghitin-relais-asti.it.html

### 10. Cascina Pontetto
- **id:** `b110eb9b-aa09-4ca6-8b0d-1d8261c8e442`
- **source:** onboarding
- **slug:** `cascina-pontetto-asti`
- **città:** Asti
- **indirizzo:** Corso Alessandria, 526, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-pontetto-asti
- **sito:** http://www.cascinapontetto.it/
- **Google Maps:** https://maps.google.com/?cid=7321656610972322605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-pontetto-asti.it.html

### 11. Cascina Tre Tigli
- **id:** `97e90631-0638-4582-abb0-8ca4ba4e7aec`
- **source:** onboarding
- **slug:** `cascina-tre-tigli-balangero`
- **città:** Asti
- **indirizzo:** Frazione Montegrosso, 120, 14010 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-tre-tigli-balangero
- **sito:** http://www.tretigli.com/
- **Google Maps:** https://maps.google.com/?cid=10147647775727902346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-tre-tigli-balangero.it.html

### 12. Hotel Aleramo
- **id:** `274cfc39-f09d-4748-b2d5-fd2613ab9dd0`
- **source:** onboarding
- **slug:** `hotel-aleramo-asti`
- **città:** Asti
- **indirizzo:** Via Emanuele Filiberto, 13, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aleramo-asti
- **sito:** http://www.aleramo.it/
- **Google Maps:** https://maps.google.com/?cid=13028472003845177575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aleramo-asti.it.html

### 13. Hotel Asti Albergo Etico
- **id:** `6861f1b0-4ca1-4e8e-bc17-4c35548c262e`
- **source:** onboarding
- **slug:** `hotel-asti-albergo-etico-asti`
- **città:** Asti
- **indirizzo:** Via Don Urbano Isnardi, 11, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-asti-albergo-etico-asti
- **sito:** http://www.albergoetico.asti.it/
- **Google Maps:** https://maps.google.com/?cid=6788932162373220219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-asti-albergo-etico-asti.it.html

### 14. Hotel Cavour
- **id:** `caa519ac-f91b-4442-8550-c61668b6c327`
- **source:** onboarding
- **slug:** `hotel-cavour-camerano-casasco`
- **città:** Asti
- **indirizzo:** Piazza Guglielmo Marconi, 18, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavour-camerano-casasco
- **sito:** http://hotelcavour-asti.it/le-camere
- **Google Maps:** https://maps.google.com/?cid=7461578248535290000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavour-camerano-casasco.it.html

### 15. Hotel Genova
- **id:** `42f73dfd-71b1-4efd-bead-f2a6b264e61b`
- **source:** onboarding
- **slug:** `hotel-genova-camerano-casasco`
- **città:** Asti
- **indirizzo:** Corso Alessandria, 26, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-genova-camerano-casasco
- **sito:** http://www.hotelgenova.at.it/contatti.php
- **Google Maps:** https://maps.google.com/?cid=6056108678032411448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-genova-camerano-casasco.it.html

### 16. Hotel Rainero
- **id:** `8e5d140d-3045-413c-a4f9-8a7950473688`
- **source:** onboarding
- **slug:** `hotel-rainero-asti`
- **città:** Asti
- **indirizzo:** Via C. Benso di Cavour, 85, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rainero-asti
- **sito:** http://www.hotelrainero.it/
- **Google Maps:** https://maps.google.com/?cid=13116949711205575614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rainero-asti.it.html

### 17. La Casa Celeste B&B - Asti, Italy
- **id:** `1963e2bc-4be8-489c-ac70-bb9963dfe8e4`
- **source:** onboarding
- **slug:** `la-casa-celeste-b-b-asti-italy-asti`
- **città:** Asti
- **indirizzo:** Strada Valmolina, Località Cappuccini, 32, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-celeste-b-b-asti-italy-asti
- **sito:** https://www.lacasa-celeste.com/
- **Google Maps:** https://maps.google.com/?cid=10285274302038452974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-celeste-b-b-asti-italy-asti.it.html

### 18. La Cascina del Castello
- **id:** `90c70b07-4b54-4053-b7fc-b086b79a8e65`
- **source:** onboarding
- **slug:** `la-cascina-del-castello-asti`
- **città:** Asti
- **indirizzo:** Frazione S. Marzanotto, 151, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-del-castello-asti
- **sito:** http://www.lacascinadelcastello.it/
- **Google Maps:** https://maps.google.com/?cid=8276186763168483502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-del-castello-asti.it.html

### 19. La Fabbrica dell'Oro
- **id:** `02b26e3a-e0ea-41a5-8e78-5e275a61022f`
- **source:** onboarding
- **slug:** `la-fabbrica-dell-oro-asti`
- **città:** Asti
- **indirizzo:** Via Carlo Lessona, 8, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fabbrica-dell-oro-asti
- **sito:** http://www.lafabbricadelloro.com/
- **Google Maps:** https://maps.google.com/?cid=17926328609332596910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fabbrica-dell-oro-asti.it.html

### 20. La Ferte' Restaurant And Suites
- **id:** `f943f0ce-47f1-4d29-8ae8-0ab1a58afb60`
- **source:** onboarding
- **slug:** `la-ferte-restaurant-and-suites-camerano-casasco`
- **città:** Asti
- **indirizzo:** Str. Valmanera, 150, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ferte-restaurant-and-suites-camerano-casasco
- **sito:** http://www.laferteasti.com/
- **Google Maps:** https://maps.google.com/?cid=1267428534264539606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ferte-restaurant-and-suites-camerano-casasco.it.html

### 21. La Tintoria Suites
- **id:** `f54a4e4a-af1b-4ec9-b38f-0e588770122f`
- **source:** onboarding
- **slug:** `la-tintoria-suites-asti`
- **città:** Asti
- **indirizzo:** Corso Vittorio Alfieri, 429, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tintoria-suites-asti
- **sito:** http://www.latintoriasuites.it/
- **Google Maps:** https://maps.google.com/?cid=18202584411058052341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tintoria-suites-asti.it.html

### 22. Luna del Bel Vedere
- **id:** `c83bec2b-ad14-4c3d-9c34-e220585535b3`
- **source:** onboarding
- **slug:** `luna-del-bel-vedere-asti`
- **città:** Asti
- **indirizzo:** Corso Giacomo Matteotti, 129, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-del-bel-vedere-asti
- **sito:** https://www.facebook.com/affittacamere.asti/
- **Google Maps:** https://maps.google.com/?cid=13783956915583806755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-del-bel-vedere-asti.it.html

### 23. Mini Hotel Nuova Gestione
- **id:** `70575020-890e-4581-b45d-e2101744c0d7`
- **source:** onboarding
- **slug:** `mini-hotel-nuova-gestione-asti`
- **città:** Asti
- **indirizzo:** Corso Alessandria, 560, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mini-hotel-nuova-gestione-asti
- **sito:** https://minihotelasti.com/
- **Google Maps:** https://maps.google.com/?cid=3172973695976748074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mini-hotel-nuova-gestione-asti.it.html

### 24. Phi Hotel Palio
- **id:** `72af22e3-b8a0-4125-abeb-669ade661235`
- **source:** onboarding
- **slug:** `phi-hotel-palio-asti`
- **città:** Asti
- **indirizzo:** Via C. Benso di Cavour, 106, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-palio-asti
- **sito:** http://www.phihotelpalio.com/
- **Google Maps:** https://maps.google.com/?cid=3543959826741518723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-palio-asti.it.html

### 25. WellHome Asti
- **id:** `a8137c56-9628-4263-882b-0dd82b1f0b3f`
- **source:** onboarding
- **slug:** `wellhome-asti-asti`
- **città:** Asti
- **indirizzo:** Piazza Leonardo da Vinci, 29, 14100 Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wellhome-asti-asti
- **sito:** https://wellhomeasti.it/
- **Google Maps:** https://maps.google.com/?cid=1857515955340285351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wellhome-asti-asti.it.html

### 26. Albergo Due Monti
- **id:** `cd33b131-15a4-46ad-8350-800da7032c2d`
- **source:** onboarding
- **slug:** `albergo-due-monti-ateleta`
- **città:** Ateleta
- **indirizzo:** Via Sangrina, 11, 67030 Ateleta AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-due-monti-ateleta
- **sito:** https://www.hotelduemonti.com/
- **Google Maps:** https://maps.google.com/?cid=14789786729004512092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-due-monti-ateleta.it.html

### 27. Bed & Breakfast Colle Sisto
- **id:** `9b484247-e2b8-4755-b27b-cdff449cba72`
- **source:** onboarding
- **slug:** `bed-breakfast-colle-sisto-ateleta`
- **città:** Ateleta
- **indirizzo:** Via Conte di Torino, 3A, 67030 Ateleta AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-colle-sisto-ateleta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14356170284354872534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-colle-sisto-ateleta.it.html

### 28. Il Pero Ateleta bed and relax
- **id:** `24c1a3b1-7ba9-4417-8e5b-40f1dc2f3685`
- **source:** onboarding
- **slug:** `il-pero-ateleta-bed-and-relax-ateleta`
- **città:** Ateleta
- **indirizzo:** Via Marconi, 60, 67030 Ateleta AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pero-ateleta-bed-and-relax-ateleta
- **sito:** https://www.ilperoateleta.it/
- **Google Maps:** https://maps.google.com/?cid=6519651667702183594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pero-ateleta-bed-and-relax-ateleta.it.html

### 29. Agriturismo Villa delle Rose
- **id:** `4ced29e2-0e3b-476e-baa0-69b2bff7ca66`
- **source:** onboarding
- **slug:** `agriturismo-villa-delle-rose-atella`
- **città:** Atella
- **indirizzo:** Contrada masseria della croce, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-delle-rose-atella
- **sito:** https://www.agriturismovilladellerose.it/
- **Google Maps:** https://maps.google.com/?cid=9554746849033094336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-delle-rose-atella.it.html

### 30. Azienda Agrituristica Rupe delle Sorbe
- **id:** `1afd2158-a3b8-4baa-93f3-5338fca8b323`
- **source:** onboarding
- **slug:** `azienda-agrituristica-rupe-delle-sorbe-atella`
- **città:** Atella
- **indirizzo:** Contrada Portiello, 8, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-rupe-delle-sorbe-atella
- **sito:** http://www.agriturismorupedellesorbe.com/
- **Google Maps:** https://maps.google.com/?cid=17044384546157462309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-rupe-delle-sorbe-atella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
