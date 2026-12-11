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

## Batch 224 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Garni Hochgruber
- **id:** `a1794ad8-c716-4f3b-b686-6bea10c4f0a1`
- **source:** onboarding
- **slug:** `hotel-garni-hochgruber-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Funivia, 5, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-hochgruber-brunico-bruneck
- **sito:** https://www.hochgruber.com/
- **Google Maps:** https://maps.google.com/?cid=16645448188505484415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-hochgruber-brunico-bruneck.it.html

### 2. Hotel Gissbach
- **id:** `d01e22dc-766d-43ec-b21c-35e0d0219e25`
- **source:** onboarding
- **slug:** `hotel-gissbach-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Gissbach, 27, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gissbach-brunico-bruneck
- **sito:** http://www.gissbach.com/
- **Google Maps:** https://maps.google.com/?cid=17616765854362457054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gissbach-brunico-bruneck.it.html

### 3. Hotel Krondlhof
- **id:** `7c5c3456-6887-472d-a48e-c859e3c0a970`
- **source:** onboarding
- **slug:** `hotel-krondlhof-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Riscone, 35, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-krondlhof-brunico-bruneck
- **sito:** https://www.krondlhof.com/
- **Google Maps:** https://maps.google.com/?cid=8070196871410397343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-krondlhof-brunico-bruneck.it.html

### 4. Hotel Krone
- **id:** `171f2640-d3e4-48cd-9fca-da76fc28d7ab`
- **source:** onboarding
- **slug:** `hotel-krone-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Ragen di Sopra, 8, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-krone-brunico-bruneck
- **sito:** https://hotelkrone-arc.com/
- **Google Maps:** https://maps.google.com/?cid=13440048120278571738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-krone-brunico-bruneck.it.html

### 5. Hotel Lindnerhof
- **id:** `cdc8e19c-bda2-449a-97ea-c0e74400580c`
- **source:** onboarding
- **slug:** `hotel-lindnerhof-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Santo Stefano, 40A, 39030 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lindnerhof-brunico-bruneck
- **sito:** http://www.lindnerhof.it/
- **Google Maps:** https://maps.google.com/?cid=16069549756910848962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lindnerhof-brunico-bruneck.it.html

### 6. Hotel Martha
- **id:** `1fcd4aeb-ed04-4e73-bfd4-223214db4125`
- **source:** onboarding
- **slug:** `hotel-martha-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Harrasser, 11, 39031 Riscone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-martha-brunico-bruneck
- **sito:** http://www.hotel-martha.it/
- **Google Maps:** https://maps.google.com/?cid=16889612924901213511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-martha-brunico-bruneck.it.html

### 7. Hotel Post
- **id:** `989bfa16-9ced-4538-afe6-c75c62ff57b2`
- **source:** onboarding
- **slug:** `hotel-post-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Bastioni, 9, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-post-brunico-bruneck
- **sito:** http://www.hotelpost-bruneck.com/
- **Google Maps:** https://maps.google.com/?cid=9858508753211646408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-post-brunico-bruneck.it.html

### 8. Hotel Reischach
- **id:** `43f45847-e44a-4705-ab61-83b82a5eece7`
- **source:** onboarding
- **slug:** `hotel-reischach-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Prack Zu Asch, 10, 39031 Riscone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-reischach-brunico-bruneck
- **sito:** http://www.hotelreischach.com/
- **Google Maps:** https://maps.google.com/?cid=7621545369866058222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-reischach-brunico-bruneck.it.html

### 9. Hotel Restaurant Blitzburg
- **id:** `2e53e41c-30e6-4921-9c84-24e2d29ea4b0`
- **source:** onboarding
- **slug:** `hotel-restaurant-blitzburg-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Europa, 10, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-blitzburg-brunico-bruneck
- **sito:** https://www.blitzburg.it/
- **Google Maps:** https://maps.google.com/?cid=4216496714691922281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-blitzburg-brunico-bruneck.it.html

### 10. Hotel Waldhof
- **id:** `88a8776f-d0b4-4d03-a91e-7d098ca57eb7`
- **source:** onboarding
- **slug:** `hotel-waldhof-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Sonnberg, 7, 39030 Perca BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-waldhof-brunico-bruneck
- **sito:** https://www.waldhof.bz.it/?utm_source=GMB&utm_medium=Website&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=13716615842271172002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-waldhof-brunico-bruneck.it.html

### 11. B&B Il Boschetto
- **id:** `fce092e4-4ced-432a-a1c0-e796f7053596`
- **source:** onboarding
- **slug:** `b-b-il-boschetto-bergamasco`
- **città:** Bruno
- **indirizzo:** Strada Provinciale Nizza-Alessandria, 14046 Bruno AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-boschetto-bergamasco
- **sito:** https://bb-il-boschetto.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=5958447349400937296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-boschetto-bergamasco.it.html

### 12. B&B Profumi
- **id:** `3a820e8b-dddf-4974-bfc3-c4825219aeb1`
- **source:** onboarding
- **slug:** `b-b-profumi-bruno`
- **città:** Bruno
- **indirizzo:** Via Nizza, 15, 14040 Noche AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-profumi-bruno
- **sito:** http://www.bedandbreakfastprofumi.com/
- **Google Maps:** https://maps.google.com/?cid=7571207873029653617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-profumi-bruno.it.html

### 13. Monferrato Guest House - Casa Gabry
- **id:** `0d6da5a1-6782-453c-92fd-9b22863c06ed`
- **source:** onboarding
- **slug:** `monferrato-guest-house-casa-gabry-bruno`
- **città:** Bruno
- **indirizzo:** Via Baldizzone, 22, 14046 Bruno AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monferrato-guest-house-casa-gabry-bruno
- **sito:** https://www.monferratoguesthouse.it/gabry-guest-house/
- **Google Maps:** https://maps.google.com/?cid=3293076239747162071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monferrato-guest-house-casa-gabry-bruno.it.html

### 14. Joia Hotel & Luxury Apartments RTA
- **id:** `2f1b8d5e-39a3-4ab7-8635-695ec645c986`
- **source:** onboarding
- **slug:** `joia-hotel-luxury-apartments-rta-brusaporto`
- **città:** Brusaporto
- **indirizzo:** Via Cascina la Cà, 24060 Brusaporto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/joia-hotel-luxury-apartments-rta-brusaporto
- **sito:** http://www.joiahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5370890595411720672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/joia-hotel-luxury-apartments-rta-brusaporto.it.html

### 15. La Dimora Brusaporto - Da Vittorio
- **id:** `a424318c-f854-4d68-b861-c4e276c4b854`
- **source:** onboarding
- **slug:** `la-dimora-brusaporto-da-vittorio-brusaporto`
- **città:** Brusaporto
- **indirizzo:** Via Cantalupa, 17, 24060 Brusaporto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-brusaporto-da-vittorio-brusaporto
- **sito:** https://www.davittorio.com/hotel/la-dimora.html
- **Google Maps:** https://maps.google.com/?cid=16512626466046186873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-brusaporto-da-vittorio-brusaporto.it.html

### 16. Orio Stay&Fly
- **id:** `830443b7-9772-4084-9513-eb25a3e6561d`
- **source:** onboarding
- **slug:** `orio-stay-fly-brusaporto`
- **città:** Brusaporto
- **indirizzo:** Via IV Novembre, 2/C, 24050 Orio al Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orio-stay-fly-brusaporto
- **sito:** https://www.bgyrooms.it/
- **Google Maps:** https://maps.google.com/?cid=7921121173767265007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orio-stay-fly-brusaporto.it.html

### 17. B&B Ca' dla Nona
- **id:** `a7c0da9d-d07b-46eb-a274-6b01731f6f71`
- **source:** onboarding
- **slug:** `b-b-ca-dla-nona-brusasco`
- **città:** Brusasco
- **indirizzo:** Via Giulio Romano Vercelli, 115, 10020 Marcorengo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-dla-nona-brusasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15605763124511812660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-dla-nona-brusasco.it.html

### 18. B&B Ca' Solare
- **id:** `5bc7918d-d793-4387-9fbf-9db334a65fd9`
- **source:** onboarding
- **slug:** `b-b-ca-solare-brusasco`
- **città:** Brusasco
- **indirizzo:** Via Giulio Romano Vercelli, 15, 10020 Marcorengo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-solare-brusasco
- **sito:** http://bbcasolare.com/
- **Google Maps:** https://maps.google.com/?cid=8297913297450536835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-solare-brusasco.it.html

### 19. Ca' Borgo Vecchio di Coppero Cristina
- **id:** `60eddc3a-de76-4437-9bd4-1af300afed11`
- **source:** onboarding
- **slug:** `ca-borgo-vecchio-di-coppero-cristina-albugnano`
- **città:** Brusasco
- **indirizzo:** Borgo Garibaldi, 11, 10020 Brusasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-borgo-vecchio-di-coppero-cristina-albugnano
- **sito:** http://www.caborgovecchio.com/
- **Google Maps:** https://maps.google.com/?cid=16096864301700653352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-borgo-vecchio-di-coppero-cristina-albugnano.it.html

### 20. B&B HOTEL Napoli San Mauro
- **id:** `1068d4df-1ed1-487d-87ee-5290bd1ce03c`
- **source:** onboarding
- **slug:** `b-b-hotel-napoli-san-mauro-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Casarea, 45, 80013 Casalnuovo di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-napoli-san-mauro-brusciano
- **sito:** https://www.hotel-bb.com/it/hotel/napoli-san-mauro?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=5230591731885746529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-napoli-san-mauro-brusciano.it.html

### 21. B&B L’Attico e La Ballata Brusciano Centro
- **id:** `45213583-c01c-42a8-b9ea-ae58ac8aa012`
- **source:** onboarding
- **slug:** `b-b-l-attico-e-la-ballata-brusciano-centro-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Alcide De Gasperi, 5, 80031 Brusciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-attico-e-la-ballata-brusciano-centro-brusciano
- **sito:** https://www.latticohotel.it/
- **Google Maps:** https://maps.google.com/?cid=9765672596183582603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-attico-e-la-ballata-brusciano-centro-brusciano.it.html

### 22. BeB I gigli
- **id:** `dee79c09-aa0c-47c9-8283-c1a9935e8ea0`
- **source:** onboarding
- **slug:** `beb-i-gigli-brusciano`
- **città:** Brusciano
- **indirizzo:** Via della Repubblica, 7, 80031 Brusciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-i-gigli-brusciano
- **sito:** https://francescastraveltips.com/bebigigli-italy
- **Google Maps:** https://maps.google.com/?cid=12356703687934111316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-i-gigli-brusciano.it.html

### 23. Hotel Caribe
- **id:** `a1b70975-92f8-40f7-ac1c-74c014df745b`
- **source:** onboarding
- **slug:** `hotel-caribe-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Antonio Vivaldi, 1, 80013 Casalnuovo di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caribe-brusciano
- **sito:** http://www.caribehotel.it/
- **Google Maps:** https://maps.google.com/?cid=17441901196776197085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caribe-brusciano.it.html

### 24. Hotel Quadrifoglio Napoli
- **id:** `28fad122-3922-4660-9392-20b7f4daa156`
- **source:** onboarding
- **slug:** `hotel-quadrifoglio-napoli-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Kennedy, 8, 80030 Castello di Cisterna NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-quadrifoglio-napoli-brusciano
- **sito:** https://hotelquadrifoglionapoli.it/
- **Google Maps:** https://maps.google.com/?cid=16265839743492495059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-quadrifoglio-napoli-brusciano.it.html

### 25. Residence Bouganville
- **id:** `748ea089-7ce5-4fbb-93e7-0c9da466222c`
- **source:** onboarding
- **slug:** `residence-bouganville-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Libertà, 4, 80031 Brusciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-bouganville-brusciano
- **sito:** https://residence-bouganville.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=727982943087430197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-bouganville-brusciano.it.html

### 26. Roseal B&B
- **id:** `50ae57ac-df79-4927-8564-a0d17f549eb1`
- **source:** onboarding
- **slug:** `roseal-b-b-brusciano`
- **città:** Brusciano
- **indirizzo:** Via Guido De Ruggiero, 80031 Brusciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roseal-b-b-brusciano
- **sito:** http://roseal.org.es/
- **Google Maps:** https://maps.google.com/?cid=3593253673908488315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roseal-b-b-brusciano.it.html

### 27. WiSaRelax B&B
- **id:** `6cf3ffc2-0ebe-4907-bd9b-cb5a33e9a71a`
- **source:** onboarding
- **slug:** `wisarelax-b-b-brusciano`
- **città:** Brusciano
- **indirizzo:** Via C. Cucca, 73, 80031 Brusciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wisarelax-b-b-brusciano
- **sito:** https://wisarelax-bb.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=5585993238130361815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wisarelax-b-b-brusciano.it.html

### 28. AL BOCCALINO Bed & Breakfast
- **id:** `3161b552-2024-4390-94d9-6c9a363bbaac`
- **source:** onboarding
- **slug:** `al-boccalino-bed-breakfast-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Francesco Borromini 27, 6815 Melide, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-boccalino-bed-breakfast-brusimpiano
- **sito:** http://www.alboccalino.ch/
- **Google Maps:** https://maps.google.com/?cid=7231866436027561733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-boccalino-bed-breakfast-brusimpiano.it.html

### 29. Apartment Lac
- **id:** `65fc5c74-2965-4e8b-8b22-805cd0ed6bc0`
- **source:** onboarding
- **slug:** `apartment-lac-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Giuseppe Garibaldi, 2, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apartment-lac-brusimpiano
- **sito:** http://www.apartment-lac.it/
- **Google Maps:** https://maps.google.com/?cid=1701930843060199861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apartment-lac-brusimpiano.it.html

### 30. Caroline Hotel
- **id:** `5a565bd1-73df-4029-a71b-3422cd3bc526`
- **source:** onboarding
- **slug:** `caroline-hotel-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Federico Motta, 4, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caroline-hotel-brusimpiano
- **sito:** https://www.carolinehotel.it/
- **Google Maps:** https://maps.google.com/?cid=16876718642767960668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caroline-hotel-brusimpiano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
