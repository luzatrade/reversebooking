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

## Batch 421 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Sunstar Hotel Piemont
- **id:** `0cff9935-7650-4fb7-ba65-71705d8ef3ec`
- **source:** onboarding
- **slug:** `sunstar-hotel-piemont-isola-d-asti`
- **città:** Isola d'Asti
- **indirizzo:** Via Mario Bausola, 2, 14057 Isola d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunstar-hotel-piemont-isola-d-asti
- **sito:** https://piemont.sunstar.ch/
- **Google Maps:** https://maps.google.com/?cid=15360108242007124051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunstar-hotel-piemont-isola-d-asti.it.html

### 2. Hotel Pina
- **id:** `07b22736-a826-446a-9b76-8fac5f068587`
- **source:** onboarding
- **slug:** `hotel-pina-isola-del-gran-sasso-d-italia`
- **città:** Isola del Gran Sasso d'Italia
- **indirizzo:** Contrada S. Gabriele, 183, 64045 Isola del Gran Sasso d'Italia TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pina-isola-del-gran-sasso-d-italia
- **sito:** https://www.hotelpina.it/
- **Google Maps:** https://maps.google.com/?cid=16671048947891181543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pina-isola-del-gran-sasso-d-italia.it.html

### 3. A casa di Manu
- **id:** `07213db9-7a96-44d3-b6e4-c6f11ed5c94f`
- **source:** onboarding
- **slug:** `a-casa-di-manu-isola-del-liri`
- **città:** Isola del Liri
- **indirizzo:** Via Siracusa, 12, 03036 Isola del Liri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-manu-isola-del-liri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9752255037705801613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-manu-isola-del-liri.it.html

### 4. Borgocinquanta
- **id:** `01b8d5fe-1655-400f-94d8-136462ec5bda`
- **source:** onboarding
- **slug:** `borgocinquanta-isola-della-scala`
- **città:** Isola della Scala
- **indirizzo:** Via Doltra, 50, 37063 Isola della Scala VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgocinquanta-isola-della-scala
- **sito:** http://www.borgocinquanta.it/
- **Google Maps:** https://maps.google.com/?cid=10259983971910896142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgocinquanta-isola-della-scala.it.html

### 5. AR Palace Hotel - Palermo
- **id:** `7f22c6d5-a294-4ac0-8191-ab952cf04967`
- **source:** onboarding
- **slug:** `ar-palace-hotel-palermo-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Viale dei Saraceni, 75A, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ar-palace-hotel-palermo-isola-delle-femmine
- **sito:** http://www.argrouphotels.it/
- **Google Maps:** https://maps.google.com/?cid=16811996490622447576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ar-palace-hotel-palermo-isola-delle-femmine.it.html

### 6. Azzurro Mare
- **id:** `d555cce4-024d-46d8-bfc8-9fb8d42f75c6`
- **source:** onboarding
- **slug:** `azzurro-mare-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Via Piano Ponente, 41, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azzurro-mare-isola-delle-femmine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9008620305851623341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azzurro-mare-isola-delle-femmine.it.html

### 7. Casa di Alice
- **id:** `1a2e74a1-7cbc-4f5b-a6b0-383b86e167ac`
- **source:** onboarding
- **slug:** `casa-di-alice-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Via di Maggio, 50, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-alice-isola-delle-femmine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11330488539663532658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-alice-isola-delle-femmine.it.html

### 8. Eufemia Hotel
- **id:** `56d5b26b-60ed-4be2-a4f3-7ca671cc3d66`
- **source:** onboarding
- **slug:** `eufemia-hotel-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Via Nazionale, 30, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eufemia-hotel-isola-delle-femmine
- **sito:** https://www.hoteleufemia.com/
- **Google Maps:** https://maps.google.com/?cid=6287724727877094372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eufemia-hotel-isola-delle-femmine.it.html

### 9. Hotel Sirenetta 4 stelle
- **id:** `de62c361-c328-4d6b-82c6-740c5609b17c`
- **source:** onboarding
- **slug:** `hotel-sirenetta-4-stelle-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Viale dei Saraceni, 81, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sirenetta-4-stelle-isola-delle-femmine
- **sito:** http://www.sirenetta.it/
- **Google Maps:** https://maps.google.com/?cid=4818950876547472253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sirenetta-4-stelle-isola-delle-femmine.it.html

### 10. La Scogliera Azzurra - Ristorante - Hotel - Lido
- **id:** `3ea26197-0834-47b0-a3e0-7f0ff9483a4d`
- **source:** onboarding
- **slug:** `la-scogliera-azzurra-ristorante-hotel-lido-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Fondo Scalici Simone 8-10, 90040, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scogliera-azzurra-ristorante-hotel-lido-isola-delle-femmine
- **sito:** http://www.scoglieraazzurra.it/
- **Google Maps:** https://maps.google.com/?cid=12322626682118681156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scogliera-azzurra-ristorante-hotel-lido-isola-delle-femmine.it.html

### 11. Saracen Sands Hotel & Congress Centre
- **id:** `3152e24b-b209-4d79-8b35-3440d090e1fc`
- **source:** onboarding
- **slug:** `saracen-sands-hotel-congress-centre-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Via Libertà, 128/A, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/saracen-sands-hotel-congress-centre-isola-delle-femmine
- **sito:** https://www.saracenhotelpalermo.com/
- **Google Maps:** https://maps.google.com/?cid=9057367650632761075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/saracen-sands-hotel-congress-centre-isola-delle-femmine.it.html

### 12. Sul Mare
- **id:** `712364aa-f0f5-4754-95e8-71687120eecc`
- **source:** onboarding
- **slug:** `sul-mare-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Vicolo Argento, 5, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sul-mare-isola-delle-femmine
- **sito:** https://b-b-sul-mare.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=7071277262539429070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sul-mare-isola-delle-femmine.it.html

### 13. Villa Seven Palms
- **id:** `3b4e0d6f-5de8-49d9-ae4b-f18eba43a9f4`
- **source:** onboarding
- **slug:** `villa-seven-palms-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Passaggio delle Ginestre, 9, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-seven-palms-isola-delle-femmine
- **sito:** https://villasevenpalms.com/
- **Google Maps:** https://maps.google.com/?cid=968195016624193467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-seven-palms-isola-delle-femmine.it.html

### 14. Villaggio Dei Saraceni
- **id:** `18b0e29e-ccaf-4202-ad42-8d2d8306cfd9`
- **source:** onboarding
- **slug:** `villaggio-dei-saraceni-isola-delle-femmine`
- **città:** Isola delle Femmine
- **indirizzo:** Via Libertà, 128/A, 90040 Isola delle Femmine PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-dei-saraceni-isola-delle-femmine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8364824125728197053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-dei-saraceni-isola-delle-femmine.it.html

### 15. Hotel Ristorante Palazzo Quaranta
- **id:** `112d73a2-4cc9-410d-8ca1-fa1ad7e234bb`
- **source:** onboarding
- **slug:** `hotel-ristorante-palazzo-quaranta-isola-dovarese`
- **città:** Isola Dovarese
- **indirizzo:** Via Largo della Vittoria, Snc, 26031 Isola Dovarese CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-palazzo-quaranta-isola-dovarese
- **sito:** https://www.palazzoquaranta.it/
- **Google Maps:** https://maps.google.com/?cid=4472621806473815497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-palazzo-quaranta-isola-dovarese.it.html

### 16. B&B Home Restaurant AGAI
- **id:** `97346153-745b-4b3f-9072-e45122ddc7b8`
- **source:** onboarding
- **slug:** `b-b-home-restaurant-agai-isolabona`
- **città:** Isolabona
- **indirizzo:** Località Morchetto, 25, 18030 Isolabona IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-home-restaurant-agai-isolabona
- **sito:** http://cinque-valli.com/listing/agai-bb-home-restaurant
- **Google Maps:** https://maps.google.com/?cid=7355927045525902663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-home-restaurant-agai-isolabona.it.html

### 17. Camping Delle Rose
- **id:** `b7514d3d-3fd3-4fdc-8f42-121cf357b831`
- **source:** onboarding
- **slug:** `camping-delle-rose-isolabona`
- **città:** Isolabona
- **indirizzo:** SS64, 18030 Isolabona IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-delle-rose-isolabona
- **sito:** http://www.campingdellerose.eu/
- **Google Maps:** https://maps.google.com/?cid=18096894892371793242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-delle-rose-isolabona.it.html

### 18. Albergo Villa Francesca Beauty Spa Isorella
- **id:** `a4ed3be4-e940-4b97-98df-db4a7e93ffb3`
- **source:** onboarding
- **slug:** `albergo-villa-francesca-beauty-spa-isorella-isorella`
- **città:** Isorella
- **indirizzo:** via statale, 45, 25010 Isorella BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-francesca-beauty-spa-isorella-isorella
- **sito:** http://villafrancesca.info/
- **Google Maps:** https://maps.google.com/?cid=6885219393108171987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-francesca-beauty-spa-isorella-isorella.it.html

### 19. Incanto di Luna
- **id:** `d1fc8da3-73c8-4124-94c7-5cd214c2c83e`
- **source:** onboarding
- **slug:** `incanto-di-luna-ispani`
- **città:** Ispani
- **indirizzo:** via Piscioli 7A, 84050 Ispani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/incanto-di-luna-ispani
- **sito:** http://www.incantodiluna.it/
- **Google Maps:** https://maps.google.com/?cid=16272287112595060908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/incanto-di-luna-ispani.it.html

### 20. Ispani Inn Resort
- **id:** `da1614db-7104-4ab5-a912-848cbbdf7f54`
- **source:** onboarding
- **slug:** `ispani-inn-resort-ispani`
- **città:** Ispani
- **indirizzo:** Via Flavio Gioia, 7, 84050 Ispani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ispani-inn-resort-ispani
- **sito:** http://www.ispaniinnresort.it/
- **Google Maps:** https://maps.google.com/?cid=7827106880140994835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ispani-inn-resort-ispani.it.html

### 21. DKamping Village
- **id:** `c9946825-5514-4cd0-afc3-8820928a3eb3`
- **source:** onboarding
- **slug:** `dkamping-village-ispra`
- **città:** Ispra
- **indirizzo:** via Carducci, 943, 21027 Ispra VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dkamping-village-ispra
- **sito:** https://dkampingvillage.it/
- **Google Maps:** https://maps.google.com/?cid=16385710373382858530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dkamping-village-ispra.it.html

### 22. Hotel Europa
- **id:** `9d15240b-af17-4075-b98b-b935d6dd8663`
- **source:** onboarding
- **slug:** `hotel-europa-ispra`
- **città:** Ispra
- **indirizzo:** Via al Porto, 68, 21027 Ispra VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-ispra
- **sito:** http://www.isprahoteleuropa.it/
- **Google Maps:** https://maps.google.com/?cid=14795358929223376069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-ispra.it.html

### 23. Casa Omnia B&B
- **id:** `20826a22-2cd4-40d9-ba6c-724eb6f2c0db`
- **source:** onboarding
- **slug:** `casa-omnia-b-b-issiglio`
- **città:** Issiglio
- **indirizzo:** Strada Provinciale 61 per, 10080 Issiglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-omnia-b-b-issiglio
- **sito:** http://www.bbcasaomnia.it/
- **Google Maps:** https://maps.google.com/?cid=10500219950918352671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-omnia-b-b-issiglio.it.html

### 24. Hotel Posta
- **id:** `c99ededa-86e3-4aee-9916-a089fa6a0293`
- **source:** onboarding
- **slug:** `hotel-posta-issime`
- **città:** Issime
- **indirizzo:** Duarf, 29, 11020 Issime AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-issime
- **sito:** http://www.hotelpostaissime.com/
- **Google Maps:** https://maps.google.com/?cid=14850312998970119517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-issime.it.html

### 25. AHC Grand Bazaar Hotel
- **id:** `461adc24-85a9-4ad5-9da9-faac971c82c8`
- **source:** onboarding
- **slug:** `ahc-grand-bazaar-hotel-istanbul`
- **città:** Istanbul
- **indirizzo:** Mimar Kemalettin, Abıhayat Sok. No:1, 34490 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ahc-grand-bazaar-hotel-istanbul
- **sito:** https://grandbazaar.ahchotels.com/
- **Google Maps:** https://maps.google.com/?cid=5151830603918964549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ahc-grand-bazaar-hotel-istanbul.it.html

### 26. Blue Ottoman Hotel
- **id:** `663e0a9e-9fc0-45c8-9677-697b91659044`
- **source:** onboarding
- **slug:** `blue-ottoman-hotel-istanbul`
- **città:** Istanbul
- **indirizzo:** Sultan Ahmet, Tavukhane Sk. NO:13, 34122 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-ottoman-hotel-istanbul
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=222815003104269382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-ottoman-hotel-istanbul.it.html

### 27. City Center Hotel
- **id:** `18b154f6-b7f0-40b7-8a5a-0de564da3d3b`
- **source:** onboarding
- **slug:** `city-center-hotel-istanbul`
- **città:** Istanbul
- **indirizzo:** Katip Mustafa Çelebi, Sıraselviler Caddesi & Billurcu Çıkmazı No:1, 34433 Beyoğlu/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-center-hotel-istanbul
- **sito:** https://www.citycenterhotel.com.tr/
- **Google Maps:** https://maps.google.com/?cid=8173836001626502157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-center-hotel-istanbul.it.html

### 28. Crowne Plaza Istanbul - Old City, an IHG Hotel
- **id:** `c54d3bf4-c6b7-4c1d-a7db-7143877a5696`
- **source:** onboarding
- **slug:** `crowne-plaza-istanbul-old-city-an-ihg-hotel-istanbul`
- **città:** Istanbul
- **indirizzo:** Balabanağa, Fethibey Cd. Laleli, 34134 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crowne-plaza-istanbul-old-city-an-ihg-hotel-istanbul
- **sito:** https://www.ihg.com/crowneplaza/hotels/gb/en//istanbul/istbm/hoteldetail
- **Google Maps:** https://maps.google.com/?cid=4049514587384332580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crowne-plaza-istanbul-old-city-an-ihg-hotel-istanbul.it.html

### 29. Grand Bazaar Hotel
- **id:** `2bf592c0-a42f-4231-a4a8-e86e0ac9bf06`
- **source:** onboarding
- **slug:** `grand-bazaar-hotel-istanbul`
- **città:** Istanbul
- **indirizzo:** Mimar Kemalettin, Beyazıt Karakol Sk., 34126 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-bazaar-hotel-istanbul
- **sito:** http://www.grandbazaarhotel.com/
- **Google Maps:** https://maps.google.com/?cid=10806187074073973918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-bazaar-hotel-istanbul.it.html

### 30. Grand Hyatt Istanbul
- **id:** `60abdf90-e5c7-4d99-89ca-87665458f1c4`
- **source:** onboarding
- **slug:** `grand-hyatt-istanbul-istanbul`
- **città:** Istanbul
- **indirizzo:** Harbiye, Taşkışla Cd. No:1, 34367 Şişli/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hyatt-istanbul-istanbul
- **sito:** https://www.hyatt.com/grand-hyatt/en-US/istan-grand-hyatt-istanbul?src=corp_lclb_google_seo_istan&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=5856750495182464117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hyatt-istanbul-istanbul.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
