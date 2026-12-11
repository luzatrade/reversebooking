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

## Batch 637 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pesaro Palace
- **id:** `283f4666-6666-42e7-b567-12f022fb41c3`
- **source:** onboarding
- **slug:** `pesaro-palace-venezia`
- **città:** Venezia
- **indirizzo:** Calle Ca' d'Oro, 3935, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pesaro-palace-venezia
- **sito:** https://www.hotelpesaropalace.it/
- **Google Maps:** https://maps.google.com/?cid=12167511180284435595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pesaro-palace-venezia.it.html

### 2. Relais Venezia
- **id:** `45b0a2b7-cc81-4110-9a18-55a5289c2095`
- **source:** onboarding
- **slug:** `relais-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle de la Casseleria, 5285, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-venezia-venezia
- **sito:** http://www.relaisvenezia.com/
- **Google Maps:** https://maps.google.com/?cid=10413745162597069256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-venezia-venezia.it.html

### 3. Rimon Place
- **id:** `6a975a8f-2633-42e4-a5eb-62c6bc31eaf8`
- **source:** onboarding
- **slug:** `rimon-place-venezia`
- **città:** Venezia
- **indirizzo:** Cannaregio, 2874, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rimon-place-venezia
- **sito:** https://rimonplace.com/
- **Google Maps:** https://maps.google.com/?cid=18034131779472993684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rimon-place-venezia.it.html

### 4. Rooms LagunaBlu Mestre
- **id:** `79070328-82bb-48c6-bab6-eb02223836f4`
- **source:** onboarding
- **slug:** `rooms-lagunablu-mestre-venezia`
- **città:** Venezia
- **indirizzo:** Via Cappuccina, 122, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-lagunablu-mestre-venezia
- **sito:** https://lagunablumestre.com/
- **Google Maps:** https://maps.google.com/?cid=14072948987613273163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-lagunablu-mestre-venezia.it.html

### 5. Rosa Salva Hotel
- **id:** `01f156ad-43de-4bd3-ba95-bd17b19aeb73`
- **source:** onboarding
- **slug:** `rosa-salva-hotel-venezia`
- **città:** Venezia
- **indirizzo:** C. Fiubera, 951, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-salva-hotel-venezia
- **sito:** http://www.rosasalvahotel.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=15692651068522640330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-salva-hotel-venezia.it.html

### 6. Royal Suites Venice
- **id:** `72f3d6d4-00b7-45b2-996c-7760b0cc2e7f`
- **source:** onboarding
- **slug:** `royal-suites-venice-venezia`
- **città:** Venezia
- **indirizzo:** Viale Stazione, 20, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-suites-venice-venezia
- **sito:** https://royalsuitesvenice.com/
- **Google Maps:** https://maps.google.com/?cid=4115635457777858605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-suites-venice-venezia.it.html

### 7. San Marco Palace
- **id:** `5611ea39-655f-4546-8e5f-ab42ae1bed25`
- **source:** onboarding
- **slug:** `san-marco-palace-venezia`
- **città:** Venezia
- **indirizzo:** Per S. Marco, 875, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-marco-palace-venezia
- **sito:** https://www.sanmarcopalacevenice.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=7436550495810078862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-marco-palace-venezia.it.html

### 8. Santa Croce Boutique Hotel
- **id:** `457aca2c-6672-47fb-a964-37602d6fcd7b`
- **source:** onboarding
- **slug:** `santa-croce-boutique-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Campo Nazario Sauro, 980, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-croce-boutique-hotel-venezia
- **sito:** https://www.santacroceboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=5879693653039863391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-croce-boutique-hotel-venezia.it.html

### 9. Sina Centurion Palace
- **id:** `ce262651-4272-4588-8f14-3307700a6093`
- **source:** onboarding
- **slug:** `sina-centurion-palace-venezia`
- **città:** Venezia
- **indirizzo:** Dorsoduro, 173, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sina-centurion-palace-venezia
- **sito:** https://www.sinahotels.com/en/h/sina-centurion-palace-venice/?utm_source=google&utm_medium=local&utm_campaign=glocal
- **Google Maps:** https://maps.google.com/?cid=10750438149220507007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sina-centurion-palace-venezia.it.html

### 10. Staycity
- **id:** `a32fecdf-2cbf-4ff6-a22c-afcbf8c3a208`
- **source:** onboarding
- **slug:** `staycity-venezia`
- **città:** Venezia
- **indirizzo:** Via Ca' Marcello, 8L, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/staycity-venezia
- **sito:** https://www.staycity.com/venice/mestre/?utm_source=Directory&utm_medium=Organic&utm_campaign=SemrushLocal
- **Google Maps:** https://maps.google.com/?cid=11803464007339775476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/staycity-venezia.it.html

### 11. The Gritti Palace
- **id:** `b4f1fe65-8fcf-4a63-b80b-fcb714d76f86`
- **source:** onboarding
- **slug:** `the-gritti-palace-venezia`
- **città:** Venezia
- **indirizzo:** Campo Santa Maria del Giglio 2467, 30124 Venezia (VE), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-gritti-palace-venezia
- **sito:** https://www.marriott.com/en-us/hotels/vcegk-the-gritti-palace-a-luxury-collection-hotel-venice/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=The%20Gritti%20Palace%20Campo%20Santa%20Maria%20del%20Giglio%202467%2C%2030124%20Venezia%20(VE)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-gritti-palace-venezia.it.html

### 12. The Venice Venice Hotel
- **id:** `0cf4b484-3fff-47a6-947f-7fb424bec979`
- **source:** onboarding
- **slug:** `the-venice-venice-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Cannaregio, 5631, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-venice-venice-hotel-venezia
- **sito:** https://venicevenice.com/
- **Google Maps:** https://maps.google.com/?cid=15369919901381152604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-venice-venice-hotel-venezia.it.html

### 13. Una Hotels Ecohotel Villa Costanza Venezia
- **id:** `40033461-b743-4ea0-a172-e1aefe3d4768`
- **source:** onboarding
- **slug:** `una-hotels-ecohotel-villa-costanza-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Via Monte Nero, 25, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-hotels-ecohotel-villa-costanza-venezia-venezia
- **sito:** https://www.hotelvillacostanza.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=3843625994253497376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-hotels-ecohotel-villa-costanza-venezia-venezia.it.html

### 14. UNAHOTELS Ala Venezia
- **id:** `98a1dedf-e5c1-4d6f-b5e5-eb20d28525cc`
- **source:** onboarding
- **slug:** `unahotels-ala-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Campo Santa Maria del Giglio, 2494, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/unahotels-ala-venezia-venezia
- **sito:** https://www.hotelala.it/en/?utm_source=google&utm_medium=organic&utm_campaign=knowledge-graph
- **Google Maps:** https://maps.google.com/?cid=8935567030136241876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/unahotels-ala-venezia-venezia.it.html

### 15. Violino D'Oro - The Leading Hotels Of The World
- **id:** `0014a8a2-52ea-48ab-95d8-48562d3f3525`
- **source:** onboarding
- **slug:** `violino-d-oro-the-leading-hotels-of-the-world-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 2091, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/violino-d-oro-the-leading-hotels-of-the-world-venezia
- **sito:** https://www.violinodoro.com/
- **Google Maps:** https://maps.google.com/?cid=11340372985321378263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/violino-d-oro-the-leading-hotels-of-the-world-venezia.it.html

### 16. B&B Le Preziose Dimore
- **id:** `825c408e-ba99-416c-9ecd-8b34f4499d25`
- **source:** onboarding
- **slug:** `b-b-le-preziose-dimore-venosa`
- **città:** Venosa
- **indirizzo:** Via Emanuele Lauridia, 30, 85029 Venosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-preziose-dimore-venosa
- **sito:** https://www.facebook.com/lepreziosedimorebb/
- **Google Maps:** https://maps.google.com/?cid=3670355482458366458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-preziose-dimore-venosa.it.html

### 17. Bed & Breakfast La Cattedrale - Venosa
- **id:** `5b8754ad-ef50-4525-8443-39a7fe1d39c9`
- **source:** onboarding
- **slug:** `bed-breakfast-la-cattedrale-venosa-venosa`
- **città:** Venosa
- **indirizzo:** Via de Luca, 44, 85029 Venosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-cattedrale-venosa-venosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7124391012217455138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-cattedrale-venosa-venosa.it.html

### 18. Corso Vittorio Bed e Breakfast Venosa
- **id:** `7d3c0b24-ffc9-4e0a-bfbc-edb8452689ea`
- **source:** onboarding
- **slug:** `corso-vittorio-bed-e-breakfast-venosa-venosa`
- **città:** Venosa
- **indirizzo:** Via Vittorio Emanuele II, 134, 85029 Venosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corso-vittorio-bed-e-breakfast-venosa-venosa
- **sito:** http://www.corsovittorio-venosa.it/
- **Google Maps:** https://maps.google.com/?cid=3313181390236927596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corso-vittorio-bed-e-breakfast-venosa-venosa.it.html

### 19. Hotel Venusia
- **id:** `8f6e0831-5042-4e47-8e44-089b657c91ba`
- **source:** onboarding
- **slug:** `hotel-venusia-venosa`
- **città:** Venosa
- **indirizzo:** Via Accademia dei Rinascenti, 68, 85029 Venosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venusia-venosa
- **sito:** https://www.hotelristorantevenusia.com/
- **Google Maps:** https://maps.google.com/?cid=10036582574688617777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venusia-venosa.it.html

### 20. Hotel Villa del Sorriso
- **id:** `3bc580af-f30d-40bf-8263-8c6c1c48d011`
- **source:** onboarding
- **slug:** `hotel-villa-del-sorriso-venosa`
- **città:** Venosa
- **indirizzo:** Via Appia, 135, 85029 Venosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-del-sorriso-venosa
- **sito:** https://www.hoteldelsorriso.com/
- **Google Maps:** https://maps.google.com/?cid=8189030084931181920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-del-sorriso-venosa.it.html

### 21. Agriturismo Tenuta della Madama
- **id:** `b6b3110f-8954-4153-8777-e6cd153ae2c2`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-della-madama-apice`
- **città:** Venticano
- **indirizzo:** Contrada Festola, 83030 Venticano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-della-madama-apice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=128362026964358192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-della-madama-apice.it.html

### 22. Hotel Ristorante Europa
- **id:** `e8458c92-8b2d-441a-8852-920a84aa6524`
- **source:** onboarding
- **slug:** `hotel-ristorante-europa-apice`
- **città:** Venticano
- **indirizzo:** Via Campoceraso, 83030 Venticano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-europa-apice
- **sito:** http://www.hotelristoranteeuropa.com/
- **Google Maps:** https://maps.google.com/?cid=9355973791788658432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-europa-apice.it.html

### 23. Soggiorno - Il Sentiero degli Ulivi
- **id:** `2a6e1519-ee0d-4eec-8421-fbf5f560917e`
- **source:** onboarding
- **slug:** `soggiorno-il-sentiero-degli-ulivi-apice`
- **città:** Venticano
- **indirizzo:** Via Campoceraso, 44, 83030 Venticano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soggiorno-il-sentiero-degli-ulivi-apice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5383508376796321501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soggiorno-il-sentiero-degli-ulivi-apice.it.html

### 24. Agriresort Crapa Licca
- **id:** `19bddfaf-3f83-4fa7-bd7f-bf82680f86d1`
- **source:** onboarding
- **slug:** `agriresort-crapa-licca-baucina`
- **città:** Ventimiglia
- **indirizzo:** SP16, km 15/600, 90020 Ventimiglia di Sicilia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriresort-crapa-licca-baucina
- **sito:** http://www.crapalicca.it/
- **Google Maps:** https://maps.google.com/?cid=10184030970527459507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriresort-crapa-licca-baucina.it.html

### 25. Agriturismo Case Varisco Di Bartolomeo Varisco
- **id:** `dfe771ec-7340-4805-8a7e-bdd3607a70d5`
- **source:** onboarding
- **slug:** `agriturismo-case-varisco-di-bartolomeo-varisco-baucina`
- **città:** Ventimiglia
- **indirizzo:** Contrada Travesta 90020, 90020 Ventimiglia di Sicilia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-case-varisco-di-bartolomeo-varisco-baucina
- **sito:** http://www.casevarisco.com/
- **Google Maps:** https://maps.google.com/?cid=9973115915576007088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-case-varisco-di-bartolomeo-varisco-baucina.it.html

### 26. Albergo Bruno
- **id:** `8c8a16aa-43f5-4992-bd62-192c625055b7`
- **source:** onboarding
- **slug:** `albergo-bruno-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Corso Limone Piemonte, 85, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bruno-ventimiglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13758310654557298100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bruno-ventimiglia.it.html

### 27. Ecovillaggio Torri Superiore
- **id:** `8981ac2f-ec0e-47f6-9676-eee5c56ec76e`
- **source:** onboarding
- **slug:** `ecovillaggio-torri-superiore-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Via Torri Superiore, 5, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ecovillaggio-torri-superiore-ventimiglia
- **sito:** http://www.torri-superiore.org/
- **Google Maps:** https://maps.google.com/?cid=6702139807080128220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ecovillaggio-torri-superiore-ventimiglia.it.html

### 28. Hotel Giuseppe
- **id:** `97ad0622-7091-4eed-975c-f96b571b0670`
- **source:** onboarding
- **slug:** `hotel-giuseppe-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Piazza Cesare Battisti, A Ferroviaria, Via della Stazione, 31, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giuseppe-ventimiglia
- **sito:** https://www.hotelscheck-in.com/hotel-giuseppe-imperia/it/
- **Google Maps:** https://maps.google.com/?cid=12996400873870051232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giuseppe-ventimiglia.it.html

### 29. Hotel Kaly
- **id:** `a74d62a0-7d53-4e32-8e63-6606bc9d93e4`
- **source:** onboarding
- **slug:** `hotel-kaly-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Lungomare Trento Trieste, 67, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kaly-ventimiglia
- **sito:** https://www.hotelkaly.it/it/
- **Google Maps:** https://maps.google.com/?cid=15617782202111565305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kaly-ventimiglia.it.html

### 30. Hotel Provenza Srl
- **id:** `44727aa5-5bc6-48d3-b4ad-5329bed33b79`
- **source:** onboarding
- **slug:** `hotel-provenza-srl-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Via Cornelio Tacito, 4, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-provenza-srl-ventimiglia
- **sito:** http://www.hotelprovenza.it/
- **Google Maps:** https://maps.google.com/?cid=10332044338210481019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-provenza-srl-ventimiglia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
