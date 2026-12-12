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

## Batch 507 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Palermo Columbia
- **id:** `bddfecb4-fcd7-4cd6-9b55-9bc5669eddf0`
- **source:** onboarding
- **slug:** `hotel-palermo-columbia-palermo`
- **città:** Palermo
- **indirizzo:** Via del Celso, 37, 90143 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palermo-columbia-palermo
- **sito:** http://www.hotelcolumbiapalermo.com/
- **Google Maps:** https://maps.google.com/?cid=17315840881006149156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palermo-columbia-palermo.it.html

### 2. Hotel Plaza Opéra
- **id:** `6593c1d4-291c-4b10-854f-b44d8901a629`
- **source:** onboarding
- **slug:** `hotel-plaza-opera-palermo`
- **città:** Palermo
- **indirizzo:** Via Nicolò Gallo, 2, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-opera-palermo
- **sito:** http://www.hotelplazaopera.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=15784773200487842163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-opera-palermo.it.html

### 3. Hotel Politeama
- **id:** `5e8b19fa-3bd2-45fa-893e-048d147e0a30`
- **source:** onboarding
- **slug:** `hotel-politeama-palermo`
- **città:** Palermo
- **indirizzo:** P.za Ruggero Settimo, 15, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-politeama-palermo
- **sito:** https://www.hotelpoliteama.com/
- **Google Maps:** https://maps.google.com/?cid=10892737248417424005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-politeama-palermo.it.html

### 4. Hotel Porta Felice
- **id:** `bc10eae9-bd95-4a16-992c-b2988467a15b`
- **source:** onboarding
- **slug:** `hotel-porta-felice-palermo`
- **città:** Palermo
- **indirizzo:** Via Butera, 45, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-porta-felice-palermo
- **sito:** https://www.hotelportafelice.it/
- **Google Maps:** https://maps.google.com/?cid=9596464948244780585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-porta-felice-palermo.it.html

### 5. Hotel Posta
- **id:** `00fd349e-e2f6-4b7d-beb6-96fa7a3203de`
- **source:** onboarding
- **slug:** `hotel-posta-palermo`
- **città:** Palermo
- **indirizzo:** Via Antonio Gagini, 77, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-palermo
- **sito:** http://www.hotelpostapalermo.it/
- **Google Maps:** https://maps.google.com/?cid=5561006890517025887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-palermo.it.html

### 6. Hotel San Paolo Palace
- **id:** `bc8416b8-1f81-45bc-9cf6-32920a31fec5`
- **source:** onboarding
- **slug:** `hotel-san-paolo-palace-palermo`
- **città:** Palermo
- **indirizzo:** Via Messina Marine, 91, 90123 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-paolo-palace-palermo
- **sito:** http://www.sanpaolopalace.it/
- **Google Maps:** https://maps.google.com/?cid=14371191393876457468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-paolo-palace-palermo.it.html

### 7. Hotel Tonic
- **id:** `b545b713-7e80-4432-afde-a82d1ed24a89`
- **source:** onboarding
- **slug:** `hotel-tonic-palermo`
- **città:** Palermo
- **indirizzo:** V. Mariano Stabile, 126, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tonic-palermo
- **sito:** http://www.hoteltonic.it/
- **Google Maps:** https://maps.google.com/?cid=16612485683503569109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tonic-palermo.it.html

### 8. Hotel Verdi
- **id:** `adfd6638-5a52-4e01-b843-5be1201d6bfe`
- **source:** onboarding
- **slug:** `hotel-verdi-palermo`
- **città:** Palermo
- **indirizzo:** Via Maqueda, 417, 90133 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verdi-palermo
- **sito:** http://www.albergoverdi.it/
- **Google Maps:** https://maps.google.com/?cid=11633548697504739366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verdi-palermo.it.html

### 9. Hotel Villa D'Amato
- **id:** `f2061e17-9830-4aa0-b8ba-efc4a70c840f`
- **source:** onboarding
- **slug:** `hotel-villa-d-amato-palermo`
- **città:** Palermo
- **indirizzo:** Via Messina Marine, 180, 90121 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-d-amato-palermo
- **sito:** http://www.mmhotels.it/
- **Google Maps:** https://maps.google.com/?cid=1532613201665414745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-d-amato-palermo.it.html

### 10. House Il Conte
- **id:** `7c3019de-d46b-4733-881f-b3c7d96ac3c4`
- **source:** onboarding
- **slug:** `house-il-conte-palermo`
- **città:** Palermo
- **indirizzo:** C.so Calatafimi, 842, 90129 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-il-conte-palermo
- **sito:** https://vacationrentalinspect.com/house-il-conte-italy
- **Google Maps:** https://maps.google.com/?cid=10123869521139567333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-il-conte-palermo.it.html

### 11. La Cubba
- **id:** `6a8d7e1b-523a-4b6d-8af0-fce5cfe2a547`
- **source:** onboarding
- **slug:** `la-cubba-palermo`
- **città:** Palermo
- **indirizzo:** Via Cuba, 63, 90129 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cubba-palermo
- **sito:** http://www.lacubba.it/
- **Google Maps:** https://maps.google.com/?cid=6569464500918655748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cubba-palermo.it.html

### 12. La Terrazza Sul Centro
- **id:** `0d658165-8736-4e5f-ab75-156c73d24d91`
- **source:** onboarding
- **slug:** `la-terrazza-sul-centro-palermo`
- **città:** Palermo
- **indirizzo:** Via dell'Università, 20, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-centro-palermo
- **sito:** http://www.laterrazzasulcentro.it/
- **Google Maps:** https://maps.google.com/?cid=1237186457348409450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-centro-palermo.it.html

### 13. Massimo Plaza Hotel
- **id:** `393c83a4-0967-4b5e-b01a-e0828f721564`
- **source:** onboarding
- **slug:** `massimo-plaza-hotel-palermo`
- **città:** Palermo
- **indirizzo:** Via Maqueda, 437, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/massimo-plaza-hotel-palermo
- **sito:** https://www.massimoplazahotel.com/
- **Google Maps:** https://maps.google.com/?cid=4547907134583467257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/massimo-plaza-hotel-palermo.it.html

### 14. Palazzo Balsamo Boutique Hotel
- **id:** `4d1892b8-bff6-49b9-b5ec-14644282d199`
- **source:** onboarding
- **slug:** `palazzo-balsamo-boutique-hotel-palermo`
- **città:** Palermo
- **indirizzo:** Via Divisi, 93, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-balsamo-boutique-hotel-palermo
- **sito:** https://www.palazzobalsamo.com/it/
- **Google Maps:** https://maps.google.com/?cid=12770929090435629688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-balsamo-boutique-hotel-palermo.it.html

### 15. Palazzo Benso Bed and Breakfast
- **id:** `bbfdafd6-48a3-40ed-86f2-bd983d6bab08`
- **source:** onboarding
- **slug:** `palazzo-benso-bed-and-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** V. Emerico Amari, 65, 90139 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-benso-bed-and-breakfast-palermo
- **sito:** http://www.palazzobenso.it/
- **Google Maps:** https://maps.google.com/?cid=11501253154736781139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-benso-bed-and-breakfast-palermo.it.html

### 16. Palazzo Brunaccini
- **id:** `ea387d55-d504-4b02-99d3-6334ee396900`
- **source:** onboarding
- **slug:** `palazzo-brunaccini-palermo`
- **città:** Palermo
- **indirizzo:** Piazzetta Lucrezia Brunaccini, 10, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-brunaccini-palermo
- **sito:** http://www.palazzobrunaccini.it/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=9869619491409717513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-brunaccini-palermo.it.html

### 17. Palazzo Cartari
- **id:** `bcc88694-df37-4d79-97aa-33849e7f15c2`
- **source:** onboarding
- **slug:** `palazzo-cartari-palermo`
- **città:** Palermo
- **indirizzo:** V. dei Cartari, 21, 90133 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-cartari-palermo
- **sito:** https://www.palazzocartari.it/
- **Google Maps:** https://maps.google.com/?cid=12769819744740051767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-cartari-palermo.it.html

### 18. Palazzo Sant'Agostino
- **id:** `781f027d-d121-436d-9a44-563879b80c00`
- **source:** onboarding
- **slug:** `palazzo-sant-agostino-palermo`
- **città:** Palermo
- **indirizzo:** Via Sant'Agostino, 174, 90134 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sant-agostino-palermo
- **sito:** https://www.palazzosantagostino.eu/
- **Google Maps:** https://maps.google.com/?cid=13237311997382760704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sant-agostino-palermo.it.html

### 19. Palermo Inn Bed and Breakfast
- **id:** `d4f2ce9e-9865-4181-a1be-da2b29afad50`
- **source:** onboarding
- **slug:** `palermo-inn-bed-and-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** Via Antonello da Messina, 15, 90142 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palermo-inn-bed-and-breakfast-palermo
- **sito:** https://www.palermoinn.it/
- **Google Maps:** https://maps.google.com/?cid=9544418721551108058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palermo-inn-bed-and-breakfast-palermo.it.html

### 20. Palermo Rooms - Bed & Breakfast
- **id:** `511b10ea-d8ba-4eb5-9095-3d0bd9456c6a`
- **source:** onboarding
- **slug:** `palermo-rooms-bed-breakfast-palermo`
- **città:** Palermo
- **indirizzo:** Via Ettore Ximenes, 78, 90139 Palermo PA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palermo-rooms-bed-breakfast-palermo
- **sito:** https://beb.it/palermorooms
- **Google Maps:** https://maps.google.com/?cid=15703135970076430352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palermo-rooms-bed-breakfast-palermo.it.html

### 21. President Hotel Palermo
- **id:** `a3ba9c11-8e90-4f91-a3c1-30f13353e44c`
- **source:** onboarding
- **slug:** `president-hotel-palermo-palermo`
- **città:** Palermo
- **indirizzo:** V. Francesco Crispi, 230, 90139 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/president-hotel-palermo-palermo
- **sito:** https://www.presidenthotelpalermo.it/
- **Google Maps:** https://maps.google.com/?cid=9625963344569274950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/president-hotel-palermo-palermo.it.html

### 22. Quintocanto Hotel & Spa
- **id:** `06031a8d-e4cf-4da7-8fb7-e249a68f3d10`
- **source:** onboarding
- **slug:** `quintocanto-hotel-spa-palermo`
- **città:** Palermo
- **indirizzo:** Via Vittorio Emanuele, 310, 90134 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quintocanto-hotel-spa-palermo
- **sito:** http://www.quintocantohotel.com/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=4795578446870559299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quintocanto-hotel-spa-palermo.it.html

### 23. Residence Hotel Gloria
- **id:** `36a607f8-e7cc-454d-a56b-8b8e140a7b33`
- **source:** onboarding
- **slug:** `residence-hotel-gloria-palermo`
- **città:** Palermo
- **indirizzo:** Via Enrico Toti, 30, 90128 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-gloria-palermo
- **sito:** https://www.albergogloria.it/
- **Google Maps:** https://maps.google.com/?cid=16777693899186543569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-gloria-palermo.it.html

### 24. Stardust Home
- **id:** `9c51c178-b712-4009-a370-fafb1c7b02a2`
- **source:** onboarding
- **slug:** `stardust-home-palermo`
- **città:** Palermo
- **indirizzo:** Vicolo Sciacca, 6, 90124 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stardust-home-palermo
- **sito:** https://stardust.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=3278950735485457530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stardust-home-palermo.it.html

### 25. Villa Bonocore Maletto
- **id:** `99039bc7-f746-4f1d-9555-5235252cfafd`
- **source:** onboarding
- **slug:** `villa-bonocore-maletto-palermo`
- **città:** Palermo
- **indirizzo:** Via Salvatore Minutilla, 3, 90147 Palermo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bonocore-maletto-palermo
- **sito:** http://www.villabonocoremaletto.it/
- **Google Maps:** https://maps.google.com/?cid=8982002558291392249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bonocore-maletto-palermo.it.html

### 26. Albergo Ristorante Stella
- **id:** `a807b892-3b04-4c88-a9d7-897cfea19ab5`
- **source:** onboarding
- **slug:** `albergo-ristorante-stella-palestrina`
- **città:** Palestrina
- **indirizzo:** Piazza della Liberazione, 3, 00036 Palestrina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-stella-palestrina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4458047729770518678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-stella-palestrina.it.html

### 27. Cascina 1956
- **id:** `a245d893-75d4-4993-acf7-f7e5a891c5c4`
- **source:** onboarding
- **slug:** `cascina-1956-palestrina`
- **città:** Palestrina
- **indirizzo:** Via Cori, 6, 00036 Palestrina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-1956-palestrina
- **sito:** https://cascina1956.montiprenestini.info/cascina/
- **Google Maps:** https://maps.google.com/?cid=3005275137777371240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-1956-palestrina.it.html

### 28. Palestrina-Valmontone B&B
- **id:** `e0cf4408-cd19-4d26-93e6-41207dd4a724`
- **source:** onboarding
- **slug:** `palestrina-valmontone-b-b-palestrina`
- **città:** Palestrina
- **indirizzo:** Via Prenestina Nuova, 57, 00036 Palestrina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palestrina-valmontone-b-b-palestrina
- **sito:** https://palestrina-valmontone-bb.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=8737828034131140202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palestrina-valmontone-b-b-palestrina.it.html

### 29. L'Antico Granaio
- **id:** `dd3763ce-5cd5-433a-a9df-bda1788e32c9`
- **source:** onboarding
- **slug:** `l-antico-granaio-affile`
- **città:** Paliano
- **indirizzo:** Via Palianese Sud, 03018 Paliano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-granaio-affile
- **sito:** http://linktree.com/anticogranaio
- **Google Maps:** https://maps.google.com/?cid=12428193709986792037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-granaio-affile.it.html

### 30. AGUNI' Agriturismo & Locanda
- **id:** `2ed8d729-30ea-4fb4-bf69-f33034e35952`
- **source:** onboarding
- **slug:** `aguni-agriturismo-locanda-palizzi`
- **città:** Palizzi
- **indirizzo:** Contrada Gunì, snc, 89030 Palizzi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aguni-agriturismo-locanda-palizzi
- **sito:** http://www.aguni.it/
- **Google Maps:** https://maps.google.com/?cid=7960462601221066936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aguni-agriturismo-locanda-palizzi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
