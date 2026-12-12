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

## Batch 520 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Glicine
- **id:** `40f87d18-e470-413a-89fe-88cb1f36b6e6`
- **source:** onboarding
- **slug:** `il-glicine-piedimonte-etneo`
- **città:** Piedimonte Etneo
- **indirizzo:** Via S. Giuseppe, 8, 95017 Piedimonte Etneo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glicine-piedimonte-etneo
- **sito:** http://www.etnaglicine.it/
- **Google Maps:** https://maps.google.com/?cid=10196320265299592156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glicine-piedimonte-etneo.it.html

### 2. Talé Restaurant&suite
- **id:** `98599de6-a095-44b3-b6ee-3e21203fa24e`
- **source:** onboarding
- **slug:** `tale-restaurant-suite-piedimonte-etneo`
- **città:** Piedimonte Etneo
- **indirizzo:** Via Bellini, 186, 95017 Piedimonte Etneo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tale-restaurant-suite-piedimonte-etneo
- **sito:** http://www.talehotel.it/
- **Google Maps:** https://maps.google.com/?cid=9128684577462288694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tale-restaurant-suite-piedimonte-etneo.it.html

### 3. Villa Agata
- **id:** `8de0b341-5469-4c4d-af58-0708366c201c`
- **source:** onboarding
- **slug:** `villa-agata-piedimonte-etneo`
- **città:** Piedimonte Etneo
- **indirizzo:** Via Bellini, 181, 95017 Piedimonte Etneo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-agata-piedimonte-etneo
- **sito:** http://www.bbvillagata.it/index.html
- **Google Maps:** https://maps.google.com/?cid=4000430390570480536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-agata-piedimonte-etneo.it.html

### 4. Albergo Al Sole
- **id:** `0d61340d-8492-4ec2-b59e-b1bd425dc1af`
- **source:** onboarding
- **slug:** `albergo-al-sole-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Strada Statale N. 158 Dir, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-sole-piedimonte-matese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11059516321854084361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-sole-piedimonte-matese.it.html

### 5. Albergo Penza
- **id:** `402cda4b-6dfd-4c57-bdbd-23d64d09be82`
- **source:** onboarding
- **slug:** `albergo-penza-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** P.za Roma, 83, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-penza-piedimonte-matese
- **sito:** https://www.solocaserta.it/hotel/73-Albergo-Penza-citta-Piedimonte-Matese
- **Google Maps:** https://maps.google.com/?cid=15162600897647876253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-penza-piedimonte-matese.it.html

### 6. B&B Le Scalelle
- **id:** `180b1f97-164f-403f-96da-9686da86835b`
- **source:** onboarding
- **slug:** `b-b-le-scalelle-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Piazza Ercole d’Agnese, 14, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-scalelle-piedimonte-matese
- **sito:** http://b-b-le-scalelle.com.es/
- **Google Maps:** https://maps.google.com/?cid=12214203411465689952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-scalelle-piedimonte-matese.it.html

### 7. Borgo Scorciarini B&B
- **id:** `09689a76-0775-44cf-ac2e-ef339df1da88`
- **source:** onboarding
- **slug:** `borgo-scorciarini-b-b-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Via Angelo Scorciarini Coppola, 9, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-scorciarini-b-b-piedimonte-matese
- **sito:** https://borgoscorciarini.it/
- **Google Maps:** https://maps.google.com/?cid=4062798074296349393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-scorciarini-b-b-piedimonte-matese.it.html

### 8. Casa di Gianni B&B
- **id:** `00600187-1c52-47df-9c27-0981311cb9ff`
- **source:** onboarding
- **slug:** `casa-di-gianni-b-b-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Via G. Giuseppe D'Amore, 13, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-gianni-b-b-piedimonte-matese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4641354009412878530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-gianni-b-b-piedimonte-matese.it.html

### 9. La Rossa Fantastica
- **id:** `c47ad4a8-5bc6-469f-99d2-477ab6c2b2a4`
- **source:** onboarding
- **slug:** `la-rossa-fantastica-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Via Madonna delle Grazie, 14, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rossa-fantastica-piedimonte-matese
- **sito:** https://www.larossafantastica.it/
- **Google Maps:** https://maps.google.com/?cid=5528403941897989225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rossa-fantastica-piedimonte-matese.it.html

### 10. Le Cortiglie Affittacamere
- **id:** `7cc3ca51-4f72-4c9d-b2fc-9471163998bb`
- **source:** onboarding
- **slug:** `le-cortiglie-affittacamere-piedimonte-matese`
- **città:** Piedimonte Matese
- **indirizzo:** Via Gianfrancesco Trutta, 14, 81016 Piedimonte Matese CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cortiglie-affittacamere-piedimonte-matese
- **sito:** https://www.booking.com/hotel/it/le-cortiglie-affittacamere.it.html?aid=356980&label=gog235jc-10CAsocUIabGUtY29ydGlnbGllLWFmZml0dGFjYW1lcmVIFFgDaHGIAQGYATO4ARfIAQzYAQPoAQH4AQGIAgGoAgG4AransccGwAIB0gIkODMzNDkwMGUtNjc4Mi00N2M2LThhYTEtMGI3ZTU0NTllMTEw2AIB4AIB&sid=d7e409830764121a326cf86468b21d1e&age=0&all_sr_blocks=1507270201_422482552_2_1_0&checkin=2026-01-05&checkout=2026-01-12&dest_id=-124696&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1507270201_422482552_2_1_0&hpos=1&matching_block_id=1507270201_422482552_2_1_0&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1507270201_422482552_2_1_0__50400&srepoch=1760317955&srpvid=0ef2095b537302e5&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=18365906498050104068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cortiglie-affittacamere-piedimonte-matese.it.html

### 11. AZIENDA AGRITURISTICA "LA TENUTA DEL FALCO"
- **id:** `f4c250ec-29f4-4a48-b645-e014fe12ed2f`
- **source:** onboarding
- **slug:** `azienda-agrituristica-la-tenuta-del-falco-piedimonte-san-germano`
- **città:** Piedimonte San Germano
- **indirizzo:** Via Ferdinandi, 1, 03030 Piedimonte San Germano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-la-tenuta-del-falco-piedimonte-san-germano
- **sito:** http://www.latenutadelfalco.it/
- **Google Maps:** https://maps.google.com/?cid=5538228151479721432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-la-tenuta-del-falco-piedimonte-san-germano.it.html

### 12. Boteroom Relais
- **id:** `99d7a06d-ce8a-485c-b96d-f950217efc44`
- **source:** onboarding
- **slug:** `boteroom-relais-piedimonte-san-germano`
- **città:** Piedimonte San Germano
- **indirizzo:** Località Volla, 94/96, 03030 Piedimonte San Germano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boteroom-relais-piedimonte-san-germano
- **sito:** http://www.boteroom.com/
- **Google Maps:** https://maps.google.com/?cid=12798821207460092482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boteroom-relais-piedimonte-san-germano.it.html

### 13. Casale Shanti
- **id:** `a3048404-3edd-4ae5-80ed-76aa6e3e2c3a`
- **source:** onboarding
- **slug:** `casale-shanti-piedimonte-san-germano`
- **città:** Piedimonte San Germano
- **indirizzo:** Via Venezia, 65, 03030 Piedimonte San Germano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-shanti-piedimonte-san-germano
- **sito:** https://www.casaleshanti.it/
- **Google Maps:** https://maps.google.com/?cid=7436898652544581408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-shanti-piedimonte-san-germano.it.html

### 14. Hotel San Germano
- **id:** `4d0fa606-1e8d-4891-a920-9019a64111e9`
- **source:** onboarding
- **slug:** `hotel-san-germano-piedimonte-san-germano`
- **città:** Piedimonte San Germano
- **indirizzo:** Via Calatafimi, 5, 03030 Piedimonte San Germano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-germano-piedimonte-san-germano
- **sito:** https://www.sangermanohotel.com/
- **Google Maps:** https://maps.google.com/?cid=4912260818182905611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-germano-piedimonte-san-germano.it.html

### 15. Borgo degli Ulivi Resort
- **id:** `863d78fc-2e88-4954-96fe-43248814c80a`
- **source:** onboarding
- **slug:** `borgo-degli-ulivi-resort-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** Via Soccorso, 45, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-degli-ulivi-resort-pietra-ligure
- **sito:** https://www.borgodegliuliviresort.it/
- **Google Maps:** https://maps.google.com/?cid=17415886377858761950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-degli-ulivi-resort-pietra-ligure.it.html

### 16. Casa Valdese Pietra Ligure - IT009049A1DEJKUTXD
- **id:** `16fc757b-f613-4d44-bb6f-0ddec737251e`
- **source:** onboarding
- **slug:** `casa-valdese-pietra-ligure-it009049a1dejkutxd-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** Lungomare Falcone Borsellino, 24, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-valdese-pietra-ligure-it009049a1dejkutxd-pietra-ligure
- **sito:** http://www.casapietraligure.it/
- **Google Maps:** https://maps.google.com/?cid=18177353684075672613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-valdese-pietra-ligure-it009049a1dejkutxd-pietra-ligure.it.html

### 17. Hotel Bacco
- **id:** `12b3a3f6-f935-4c7f-afda-c9b8bdeef2af`
- **source:** onboarding
- **slug:** `hotel-bacco-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** Corso Italia, 153, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bacco-pietra-ligure
- **sito:** http://www.baccohotel.com/
- **Google Maps:** https://maps.google.com/?cid=14844678494634398833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bacco-pietra-ligure.it.html

### 18. Hotel Principe
- **id:** `e51b9e26-faec-4714-93c4-724c12121823`
- **source:** onboarding
- **slug:** `hotel-principe-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** 574V+5XP, Viale della Repubblica, 74/bis, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-pietra-ligure
- **sito:** http://www.albergoprincipe.it/
- **Google Maps:** https://maps.google.com/?cid=4281821237515890922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-pietra-ligure.it.html

### 19. Hotel Villa Marina
- **id:** `a6b5ef2d-85e5-4cd5-bdd0-d5aa2cdaf03b`
- **source:** onboarding
- **slug:** `hotel-villa-marina-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** Corso Italia, 221, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-marina-pietra-ligure
- **sito:** https://www.hcaldana.com/
- **Google Maps:** https://maps.google.com/?cid=9095087220627413383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-marina-pietra-ligure.it.html

### 20. Tra cielo e mare
- **id:** `68cbd5ff-31f8-4814-baa2-dae446a80b68`
- **source:** onboarding
- **slug:** `tra-cielo-e-mare-pietra-ligure`
- **città:** Pietra Ligure
- **indirizzo:** Via S. Sebastiano, 20, 17027 Pietra Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tra-cielo-e-mare-pietra-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=972517382803162376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tra-cielo-e-mare-pietra-ligure.it.html

### 21. B&B La Corte dei Samidagi
- **id:** `7362d635-3f35-4c82-9cbf-efb54fdffa54`
- **source:** onboarding
- **slug:** `b-b-la-corte-dei-samidagi-pietra-marazzi`
- **città:** Pietra Marazzi
- **indirizzo:** Str. per Montecastello, 3, 15040 Pietra Marazzi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-dei-samidagi-pietra-marazzi
- **sito:** https://alisastraveltips.com/abba-italy
- **Google Maps:** https://maps.google.com/?cid=8753042510870681886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-dei-samidagi-pietra-marazzi.it.html

### 22. B&B La Terrazza
- **id:** `5e0c0512-e386-4d07-91f8-6f4ab75b6d94`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-pietrabbondante`
- **città:** Pietrabbondante
- **indirizzo:** Traversa Via Umberto I, 1, 86085 Pietrabbondante IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-pietrabbondante
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10376716469465588121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-pietrabbondante.it.html

### 23. Hotel Europa Gran Sasso
- **id:** `1afa32d7-9d47-4260-8797-4ea940c23268`
- **source:** onboarding
- **slug:** `hotel-europa-gran-sasso-amatrice`
- **città:** Pietracamela
- **indirizzo:** Prati bassi, 64047 Pietracamela TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-gran-sasso-amatrice
- **sito:** http://www.hoteleuropagransasso.it/
- **Google Maps:** https://maps.google.com/?cid=12940343479386350603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-gran-sasso-amatrice.it.html

### 24. Affittacamere Venere
- **id:** `40bf4605-1ea6-4029-b347-320d512ef670`
- **source:** onboarding
- **slug:** `affittacamere-venere-pietracatella`
- **città:** Pietracatella
- **indirizzo:** Via Mastromichele, 86040 Pietracatella CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-venere-pietracatella
- **sito:** https://stayoly.eu/affittacamere-venere-pietracatella/
- **Google Maps:** https://maps.google.com/?cid=17102992291173418715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-venere-pietracatella.it.html

### 25. Casale il Sogno
- **id:** `30a6b5c3-dea0-4666-a3c9-fb074c214fed`
- **source:** onboarding
- **slug:** `casale-il-sogno-apecchio`
- **città:** Pietralunga
- **indirizzo:** Località Casalecchi, 25, 06026 Pietralunga PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-il-sogno-apecchio
- **sito:** https://www.casaleilsogno.nl/
- **Google Maps:** https://maps.google.com/?cid=4091011782040687704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-il-sogno-apecchio.it.html

### 26. Hotel Ristorante Candeleto
- **id:** `0c9c243f-1215-4c70-895d-4665835895cb`
- **source:** onboarding
- **slug:** `hotel-ristorante-candeleto-apecchio`
- **città:** Pietralunga
- **indirizzo:** Via delle Querce, 3, 06026 Pietralunga PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-candeleto-apecchio
- **sito:** http://www.hotelcandeleto.com/
- **Google Maps:** https://maps.google.com/?cid=15234052757252696263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-candeleto-apecchio.it.html

### 27. La Locanda del Borgo
- **id:** `880137ac-f53c-4e20-ba3c-19a7b0b969ea`
- **source:** onboarding
- **slug:** `la-locanda-del-borgo-apecchio`
- **città:** Pietralunga
- **indirizzo:** Via Roma, 139, 06026 Pietralunga PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-borgo-apecchio
- **sito:** http://www.locandadelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=9653938183994449667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-borgo-apecchio.it.html

### 28. A Casa Nostra
- **id:** `29eab7ca-fcfe-4eec-9f98-100573fe4063`
- **source:** onboarding
- **slug:** `a-casa-nostra-pietramelara`
- **città:** Pietramelara
- **indirizzo:** 1 Contrada, Via Mancini, 81051 Pietramelara CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-nostra-pietramelara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8175156788483856990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-nostra-pietramelara.it.html

### 29. B&B il giardino di Eolo
- **id:** `f8a506f4-7d5b-4bbd-88e7-2e601a53e464`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-eolo-pietramelara`
- **città:** Pietramelara
- **indirizzo:** Via Montemaggiore, 81051 Pietramelara CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-eolo-pietramelara
- **sito:** https://ronlovestotravel.com/il-giardino-di-eolo-pietramelara-italy
- **Google Maps:** https://maps.google.com/?cid=475754309867574968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-eolo-pietramelara.it.html

### 30. Hotel Rosso di Sera
- **id:** `5d1c5eed-8219-48b7-ae34-a79d9c3f2d04`
- **source:** onboarding
- **slug:** `hotel-rosso-di-sera-pietramelara`
- **città:** Pietramelara
- **indirizzo:** SP183, 25, 81051 Pietramelara CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosso-di-sera-pietramelara
- **sito:** https://www.hotelrossodisera.it/
- **Google Maps:** https://maps.google.com/?cid=1029988599230028494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosso-di-sera-pietramelara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
