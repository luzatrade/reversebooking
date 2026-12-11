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

## Batch 499 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Millepini
- **id:** `946e2a97-a759-4549-971e-dafe046a9655`
- **source:** onboarding
- **slug:** `hotel-millepini-ovindoli`
- **città:** Ovindoli
- **indirizzo:** Via Dante Alighieri, 67046 Ovindoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-millepini-ovindoli
- **sito:** http://www.hotelmillepini.it/
- **Google Maps:** https://maps.google.com/?cid=2011078639924028321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-millepini-ovindoli.it.html

### 2. Magnola Palace Hotel
- **id:** `eff5dfb4-e698-4a95-b7bb-b4fee6b7c201`
- **source:** onboarding
- **slug:** `magnola-palace-hotel-ovindoli`
- **città:** Ovindoli
- **indirizzo:** Via del Ceraso, 89, 67046 Ovindoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magnola-palace-hotel-ovindoli
- **sito:** https://magnolapalace.it/
- **Google Maps:** https://maps.google.com/?cid=12388246174119088175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magnola-palace-hotel-ovindoli.it.html

### 3. Park Hotel Benessere Spa & Sport
- **id:** `d50850a6-9ad1-449c-8659-3bfafa09c6ce`
- **source:** onboarding
- **slug:** `park-hotel-benessere-spa-sport-ovindoli`
- **città:** Ovindoli
- **indirizzo:** Via del Ceraso, 178, 67046 Ovindoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-benessere-spa-sport-ovindoli
- **sito:** https://www.ovindoliparkhotel.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=6145893784941555669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-benessere-spa-sport-ovindoli.it.html

### 4. La Tour
- **id:** `130498a3-86e6-4a57-aadf-a9096118c52d`
- **source:** onboarding
- **slug:** `la-tour-oyace`
- **città:** Oyace
- **indirizzo:** loc, Les Gallians, 1, 11010 Oyace AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tour-oyace
- **sito:** https://www.latouroyace.it/it
- **Google Maps:** https://maps.google.com/?cid=10255738453258766786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tour-oyace.it.html

### 5. Affittacamere Monteinni
- **id:** `c08a7c50-bce8-4241-99b8-484372d8e5fe`
- **source:** onboarding
- **slug:** `affittacamere-monteinni-ozieri`
- **città:** Ozieri
- **indirizzo:** Via Mercato, 3, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-monteinni-ozieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2446241135573546303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-monteinni-ozieri.it.html

### 6. Agriturismo Sa Tanca 'e Muros Rujos
- **id:** `90203ae7-fdcc-4f23-99f0-854e685c6248`
- **source:** onboarding
- **slug:** `agriturismo-sa-tanca-e-muros-rujos-ozieri`
- **città:** Ozieri
- **indirizzo:** Reg. Mesu e' Rios, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-tanca-e-muros-rujos-ozieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1328561729412615691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-tanca-e-muros-rujos-ozieri.it.html

### 7. Albergo Ristorante Terradoro
- **id:** `7936ee02-13d4-4070-900b-0e1165ce13ad`
- **source:** onboarding
- **slug:** `albergo-ristorante-terradoro-ozieri`
- **città:** Ozieri
- **indirizzo:** SP1, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-terradoro-ozieri
- **sito:** https://www.hotelterradoro.it/
- **Google Maps:** https://maps.google.com/?cid=11217397701521056771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-terradoro-ozieri.it.html

### 8. B&B dal Cardinale
- **id:** `816484c0-9286-4fda-badb-95134ba20976`
- **source:** onboarding
- **slug:** `b-b-dal-cardinale-ozieri`
- **città:** Ozieri
- **indirizzo:** Via Cirenaica, 8, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-cardinale-ozieri
- **sito:** https://bb-dal-cardinale.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=6380798888144798031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-cardinale-ozieri.it.html

### 9. B&B La Casa sui Tetti
- **id:** `2727bf77-e2b9-4725-b314-2f791f60f348`
- **source:** onboarding
- **slug:** `b-b-la-casa-sui-tetti-ozieri`
- **città:** Ozieri
- **indirizzo:** Via Monserrato, 16, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-sui-tetti-ozieri
- **sito:** https://mammainsardegna.com/bed-breakfast-a-ozieri-la-casa-sui-tetti
- **Google Maps:** https://maps.google.com/?cid=2486436841514007786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-sui-tetti-ozieri.it.html

### 10. Bed & Breakfast Montiju
- **id:** `afcb4e53-ac0a-439e-b080-aebca23bb4ee`
- **source:** onboarding
- **slug:** `bed-breakfast-montiju-ozieri`
- **città:** Ozieri
- **indirizzo:** Via Alessandro Volta, 11, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-montiju-ozieri
- **sito:** http://www.montiju.it/
- **Google Maps:** https://maps.google.com/?cid=3981200254307448921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-montiju-ozieri.it.html

### 11. Carru de Ammentos
- **id:** `02f0c2f0-cab5-4778-8559-353c00a6e73c`
- **source:** onboarding
- **slug:** `carru-de-ammentos-ozieri`
- **città:** Ozieri
- **indirizzo:** Via Roma, 24, 07014 Ozieri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carru-de-ammentos-ozieri
- **sito:** http://carrudeammentos.com.es/
- **Google Maps:** https://maps.google.com/?cid=13780262067240722170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carru-de-ammentos-ozieri.it.html

### 12. B&B La Terrazza
- **id:** `62d156bf-ce72-40bd-b3db-1e43c88d4ad7`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-ozzano-dell-emilia`
- **città:** Ozzano dell'Emilia
- **indirizzo:** SS 9 Via Emilia, 52, 40064 Ozzano dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-ozzano-dell-emilia
- **sito:** https://www.beblaterrazzaozzano.it/
- **Google Maps:** https://maps.google.com/?cid=2084275049765910842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-ozzano-dell-emilia.it.html

### 13. Villa Rocco Country House
- **id:** `01b7e91e-920c-4c7b-b608-c2d637734c5b`
- **source:** onboarding
- **slug:** `villa-rocco-country-house-ozzano-monferrato`
- **città:** Ozzano Monferrato
- **indirizzo:** Strada per Rosignano, 11, 15039 Ozzano Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rocco-country-house-ozzano-monferrato
- **sito:** http://www.villarocco.com/
- **Google Maps:** https://maps.google.com/?cid=7731244536523082301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rocco-country-house-ozzano-monferrato.it.html

### 14. B&B Palazzo Barzizza
- **id:** `751790e9-b43a-49af-b3a3-ac2b44922e48`
- **source:** onboarding
- **slug:** `b-b-palazzo-barzizza-ozzero`
- **città:** Ozzero
- **indirizzo:** Via Roma, 13, 20080 Ozzero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-barzizza-ozzero
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?id=3941&idregione=9
- **Google Maps:** https://maps.google.com/?cid=1477489165490157507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-barzizza-ozzero.it.html

### 15. Hotel La Pendola
- **id:** `9bfe2f05-8609-4a63-8695-7686e4c809f9`
- **source:** onboarding
- **slug:** `hotel-la-pendola-ozzero`
- **città:** Ozzero
- **indirizzo:** Località Soria Moderna, snc, tra Abbiategrasso e Vigevano, SS494, 20080 Ozzero MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pendola-ozzero
- **sito:** http://www.lapendolahotel.it/
- **Google Maps:** https://maps.google.com/?cid=773275364624587200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pendola-ozzero.it.html

### 16. Fattoria Tana della Volpe
- **id:** `05c5ea95-1055-48aa-a373-0db231bd4ca3`
- **source:** onboarding
- **slug:** `fattoria-tana-della-volpe-pacentro`
- **città:** Pacentro
- **indirizzo:** Contrada Castelluccio, 67030 Pacentro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-tana-della-volpe-pacentro
- **sito:** http://www.fattoriatanadellavolpe.com/
- **Google Maps:** https://maps.google.com/?cid=2693393204723669806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-tana-della-volpe-pacentro.it.html

### 17. Masseria la Rocca di Alessandro Pelini
- **id:** `1193dc39-e8ba-4574-b4dc-f61af1926c8a`
- **source:** onboarding
- **slug:** `masseria-la-rocca-di-alessandro-pelini-pacentro`
- **città:** Pacentro
- **indirizzo:** Loc. San Pietro, 67030 Pacentro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-la-rocca-di-alessandro-pelini-pacentro
- **sito:** https://masseria-la-rocca-di-alessandro-pelini.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=819555766069547430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-la-rocca-di-alessandro-pelini-pacentro.it.html

### 18. Azienda Agricola Pratello
- **id:** `84dbec35-2873-484f-9b88-308b81a30dd0`
- **source:** onboarding
- **slug:** `azienda-agricola-pratello-besenello`
- **città:** Padenghe sul Garda
- **indirizzo:** Via Pratello, 26, 25080 Padenghe sul Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-pratello-besenello
- **sito:** https://www.pratello.com/
- **Google Maps:** https://maps.google.com/?cid=9403898325856802774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-pratello-besenello.it.html

### 19. Hotel La Bussola
- **id:** `57d02e5c-4e47-4e74-be1b-ce9313437a7f`
- **source:** onboarding
- **slug:** `hotel-la-bussola-padenghe-sul-garda`
- **città:** Padenghe sul Garda
- **indirizzo:** Via G. Marconi, 102, 25080 Padenghe sul Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bussola-padenghe-sul-garda
- **sito:** http://www.labussolahotelpadenghe.it/
- **Google Maps:** https://maps.google.com/?cid=4919339198668196699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bussola-padenghe-sul-garda.it.html

### 20. Le Terrazze sul Lago - Hotel & Residence
- **id:** `937279b2-2f65-4d71-b3bd-7fa6bd73a824`
- **source:** onboarding
- **slug:** `le-terrazze-sul-lago-hotel-residence-padenghe-sul-garda`
- **città:** Padenghe sul Garda
- **indirizzo:** Via Ri Fiochel, 77, 25080 Padenghe sul Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-sul-lago-hotel-residence-padenghe-sul-garda
- **sito:** https://terrazzesullago.com/
- **Google Maps:** https://maps.google.com/?cid=1484414787094022401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-sul-lago-hotel-residence-padenghe-sul-garda.it.html

### 21. Hotel Francesco
- **id:** `69249f99-934b-4172-946d-fd65f7ae0b3a`
- **source:** onboarding
- **slug:** `hotel-francesco-padenghe-sul-garda`
- **città:** Padenghe Sul Garda
- **indirizzo:** Via G. Marconi, 18, 25015 Padenghe Sul Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-francesco-padenghe-sul-garda
- **sito:** http://www.hfrancesco.com/
- **Google Maps:** https://maps.google.com/?cid=8913016219598452538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-francesco-padenghe-sul-garda.it.html

### 22. Splendido Bay
- **id:** `70287038-6b52-49c6-a308-966492e75136`
- **source:** onboarding
- **slug:** `splendido-bay-padenghe-sul-garda`
- **città:** Padenghe Sul Garda
- **indirizzo:** Viale Guglielmo Marconi, 99, 25080 Padenghe Sul Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/splendido-bay-padenghe-sul-garda
- **sito:** https://www.splendidobay.com/
- **Google Maps:** https://maps.google.com/?cid=8463610882394210760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/splendido-bay-padenghe-sul-garda.it.html

### 23. Gemma B&B
- **id:** `a9e13467-c29f-4b04-8d46-b91247686915`
- **source:** onboarding
- **slug:** `gemma-b-b-paderna`
- **città:** Paderna
- **indirizzo:** Via Cinque Martiri, 21, 15050 Paderna AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gemma-b-b-paderna
- **sito:** https://www.gemmabnb.com/
- **Google Maps:** https://maps.google.com/?cid=14994892845263567425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gemma-b-b-paderna.it.html

### 24. Agriturismo & Azienda Agricola "Il Granaio"
- **id:** `d23e0ae7-3dcd-4b5d-be35-e1d7d7b5ce2b`
- **source:** onboarding
- **slug:** `agriturismo-azienda-agricola-il-granaio-brugherio`
- **città:** Paderno Dugnano
- **indirizzo:** Via Arcangelo Corelli, 15, 20037 Paderno Dugnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-azienda-agricola-il-granaio-brugherio
- **sito:** http://www.agriturismoilgranaio.eu/
- **Google Maps:** https://maps.google.com/?cid=17423803088941045091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-azienda-agricola-il-granaio-brugherio.it.html

### 25. Best Western Mirage Hotel Fiera
- **id:** `4ad508c9-9d66-44da-9337-c0df302559ed`
- **source:** onboarding
- **slug:** `best-western-mirage-hotel-fiera-paderno-dugnano`
- **città:** Paderno Dugnano
- **indirizzo:** Via Valassina, 95, 20037 Paderno Dugnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-mirage-hotel-fiera-paderno-dugnano
- **sito:** https://www.mirage-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=12459881311794394699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-mirage-hotel-fiera-paderno-dugnano.it.html

### 26. Dalla Linda B&B
- **id:** `99fb5207-e124-4b47-bef2-d444fc4e56af`
- **source:** onboarding
- **slug:** `dalla-linda-b-b-bovisio-masciago`
- **città:** Paderno Dugnano
- **indirizzo:** Via Reali, 68, 20037 Paderno Dugnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dalla-linda-b-b-bovisio-masciago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1456480282692002367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dalla-linda-b-b-bovisio-masciago.it.html

### 27. Hotel Motel Futura
- **id:** `8146f3c0-07d6-495f-831b-aa0e9f7aafd5`
- **source:** onboarding
- **slug:** `hotel-motel-futura-barlassina`
- **città:** Paderno Dugnano
- **indirizzo:** Via Valassina, 97, 20037 Paderno Dugnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-futura-barlassina
- **sito:** http://www.futuramotel.it/
- **Google Maps:** https://maps.google.com/?cid=11197928957195617473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-futura-barlassina.it.html

### 28. Hotel Residence Aurora
- **id:** `6ae76f58-c611-4bb5-a423-8f5ec045fc52`
- **source:** onboarding
- **slug:** `hotel-residence-aurora-albiate`
- **città:** Paderno Dugnano
- **indirizzo:** Via S. Martino, 24, 20037 Paderno Dugnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-aurora-albiate
- **sito:** https://www.residence-aurora.it/it
- **Google Maps:** https://maps.google.com/?cid=3610003219512885346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-aurora-albiate.it.html

### 29. Hotel Franciacorta 3 STELLE
- **id:** `23b8edbf-1341-4832-a2a5-75a828bdea5d`
- **source:** onboarding
- **slug:** `hotel-franciacorta-3-stelle-paderno-franciacorta`
- **città:** Paderno Franciacorta
- **indirizzo:** Via Donatori di Sangue, 10/D, 25050 Paderno Franciacorta BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-franciacorta-3-stelle-paderno-franciacorta
- **sito:** http://www.hotelfranciacorta.it/
- **Google Maps:** https://maps.google.com/?cid=12095807154644343421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-franciacorta-3-stelle-paderno-franciacorta.it.html

### 30. B&B Spaziovitale
- **id:** `79f74def-645b-42c9-bfbf-ad831401efab`
- **source:** onboarding
- **slug:** `b-b-spaziovitale-paderno-ponchielli`
- **città:** Paderno Ponchielli
- **indirizzo:** Via Amilcare Ponchielli, 3/5, 26024 Paderno Ponchielli CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spaziovitale-paderno-ponchielli
- **sito:** https://beb.it/spaziovitale
- **Google Maps:** https://maps.google.com/?cid=284644065356851672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spaziovitale-paderno-ponchielli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
