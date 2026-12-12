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

## Batch 419 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Monsereno
- **id:** `b00d64ab-b66c-47a3-88c4-a6a1f799abe2`
- **source:** onboarding
- **slug:** `agriturismo-monsereno-carvico`
- **città:** Imbersago
- **indirizzo:** Via Monsereno, 9, 23898 Imbersago LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monsereno-carvico
- **sito:** http://www.agriturismomonsereno.it/
- **Google Maps:** https://maps.google.com/?cid=10361264900485775821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monsereno-carvico.it.html

### 2. Hotel Miravalle
- **id:** `fb1bcf7a-1130-44b0-a629-6892854c50e0`
- **source:** onboarding
- **slug:** `hotel-miravalle-imer`
- **città:** Imer
- **indirizzo:** Via Nazionale, 213, 38050 Imer TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miravalle-imer
- **sito:** http://www.hotelmiravalle.com/
- **Google Maps:** https://maps.google.com/?cid=9951394609858736372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miravalle-imer.it.html

### 3. Affittacamere Fiore
- **id:** `d0641b8b-b185-4338-8d05-dea2547b01df`
- **source:** onboarding
- **slug:** `affittacamere-fiore-imola`
- **città:** Imola
- **indirizzo:** Via Appia, 76, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-fiore-imola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16133969564325521520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-fiore-imola.it.html

### 4. B&B da Molly
- **id:** `84b8ded5-143d-4dc8-aa24-13620bbcf76b`
- **source:** onboarding
- **slug:** `b-b-da-molly-imola`
- **città:** Imola
- **indirizzo:** Via N. Baldini, 5, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-molly-imola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5926510428668113168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-molly-imola.it.html

### 5. B&B del Viale
- **id:** `fad93ddb-d6ee-4da7-b717-139fbf700dcd`
- **source:** onboarding
- **slug:** `b-b-del-viale-bagnara-di-romagna`
- **città:** Imola
- **indirizzo:** Viale Andrea Costa, 21, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-viale-bagnara-di-romagna
- **sito:** https://beb.it/delvialeimola
- **Google Maps:** https://maps.google.com/?cid=8395570627497089438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-viale-bagnara-di-romagna.it.html

### 6. Euro Hotel
- **id:** `d853a743-5763-45e5-bb51-f5df7b6dab80`
- **source:** onboarding
- **slug:** `euro-hotel-imola`
- **città:** Imola
- **indirizzo:** Via Ugo la Malfa, 10, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/euro-hotel-imola
- **sito:** https://www.eurohotelimola.com/
- **Google Maps:** https://maps.google.com/?cid=13087995618239389802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/euro-hotel-imola.it.html

### 7. Hotel Molino Rosso
- **id:** `fa59ca43-3f7f-46d2-bd5c-df0f3ddd788d`
- **source:** onboarding
- **slug:** `hotel-molino-rosso-bagnara-di-romagna`
- **città:** Imola
- **indirizzo:** Via Provinciale Selice, 49, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-molino-rosso-bagnara-di-romagna
- **sito:** http://www.hotelmolinorosso.com/
- **Google Maps:** https://maps.google.com/?cid=3700209482029524282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-molino-rosso-bagnara-di-romagna.it.html

### 8. Il Giardino Segreto
- **id:** `5ac8e002-86c4-4a15-912b-e9377f99f8b9`
- **source:** onboarding
- **slug:** `il-giardino-segreto-imola`
- **città:** Imola
- **indirizzo:** Via Emilia, 94, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-segreto-imola
- **sito:** https://il-giardino-segreto.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=9335541543859978705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-segreto-imola.it.html

### 9. Imola Residence - Self Check-in
- **id:** `b978ce40-6879-4c58-9b4d-5341b0f6e9f7`
- **source:** onboarding
- **slug:** `imola-residence-self-check-in-bagnara-di-romagna`
- **città:** Imola
- **indirizzo:** Via Fratelli Bandiera, 22, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/imola-residence-self-check-in-bagnara-di-romagna
- **sito:** https://imolaresidence.it/
- **Google Maps:** https://maps.google.com/?cid=680718003867657597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/imola-residence-self-check-in-bagnara-di-romagna.it.html

### 10. La casa di Hermes b&b
- **id:** `9c9340a0-8499-4f78-bb78-2e47796cc90e`
- **source:** onboarding
- **slug:** `la-casa-di-hermes-b-b-bagnara-di-romagna`
- **città:** Imola
- **indirizzo:** Vicolo Brullo, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-hermes-b-b-bagnara-di-romagna
- **sito:** https://www.instagram.com/lacasadihermes?igsh=Zm91bGhpbDg0NjRq
- **Google Maps:** https://maps.google.com/?cid=17750908508970075582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-hermes-b-b-bagnara-di-romagna.it.html

### 11. Smart Hotel Autodromo
- **id:** `78b49f1d-6de7-4a12-8350-e75d22f7f180`
- **source:** onboarding
- **slug:** `smart-hotel-autodromo-bagnara-di-romagna`
- **città:** Imola
- **indirizzo:** Viale dei Colli, 39, 40026 Imola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-autodromo-bagnara-di-romagna
- **sito:** https://www.smarthotelautodromo.it/
- **Google Maps:** https://maps.google.com/?cid=7839109789327675564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-autodromo-bagnara-di-romagna.it.html

### 12. Albergo Stella
- **id:** `6e8d6167-71b1-48b1-a7cf-0d75ebcafefa`
- **source:** onboarding
- **slug:** `albergo-stella-imperia`
- **città:** Imperia
- **indirizzo:** Via Angiolo Silvio Novaro, 3, 18100 Imperia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-imperia
- **sito:** http://rivieraliguredoc.50megs.com/imperia/hotel/hotelstella/hotelstella.html
- **Google Maps:** https://maps.google.com/?cid=5431023670417316255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-imperia.it.html

### 13. Arcadia Marina
- **id:** `19b79f7a-336e-4a93-977b-55128eb623f6`
- **source:** onboarding
- **slug:** `arcadia-marina-imperia`
- **città:** Imperia
- **indirizzo:** Via Fiume, 1, 18100 Imperia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcadia-marina-imperia
- **sito:** http://www.arcadiamarina.it/
- **Google Maps:** https://maps.google.com/?cid=2268223450496573273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcadia-marina-imperia.it.html

### 14. B&B Il Mirto
- **id:** `a15092f5-8f5d-4c8d-83c5-111001ecde82`
- **source:** onboarding
- **slug:** `b-b-il-mirto-imperia`
- **città:** Imperia
- **indirizzo:** Via Cason della Guardia, 29, 18100 Imperia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-mirto-imperia
- **sito:** https://www.ilmirto.com/
- **Google Maps:** https://maps.google.com/?cid=17978134100310685836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-mirto-imperia.it.html

### 15. B&B Note di mare
- **id:** `25dc4b80-8f5c-4d23-b24e-548f9f7af760`
- **source:** onboarding
- **slug:** `b-b-note-di-mare-imperia`
- **città:** Imperia
- **indirizzo:** Via G. Menotti Serrati, 12/a, 18100 Imperia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-note-di-mare-imperia
- **sito:** https://bbnotedimare.top/
- **Google Maps:** https://maps.google.com/?cid=5052048928550407574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-note-di-mare-imperia.it.html

### 16. Hotel Kristina
- **id:** `fa4451df-40c3-45d5-baff-60af02a7ff72`
- **source:** onboarding
- **slug:** `hotel-kristina-imperia`
- **città:** Imperia
- **indirizzo:** Via Spianata Borgo Peri, 9, 18100 Imperia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kristina-imperia
- **sito:** https://www.hotelkristina.com/
- **Google Maps:** https://maps.google.com/?cid=1690039936248284524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kristina-imperia.it.html

### 17. Locanda Cossetti Ranch Winery
- **id:** `86f3c7ff-ed61-4551-a308-5a83362780d8`
- **source:** onboarding
- **slug:** `locanda-cossetti-ranch-winery-bergamasco`
- **città:** Incisa Scapaccino
- **indirizzo:** Regione Zucca, 1, 14045 Incisa Scapaccino AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-cossetti-ranch-winery-bergamasco
- **sito:** https://www.locandacossetti.com/it/index.html
- **Google Maps:** https://maps.google.com/?cid=10169043899562540496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-cossetti-ranch-winery-bergamasco.it.html

### 18. Casale al Foino
- **id:** `877b0f47-d041-4415-ae15-b8938aaafcb8`
- **source:** onboarding
- **slug:** `casale-al-foino-albiolo`
- **città:** Induno Olona
- **indirizzo:** Via Arturo Ferrarin, 34, 21056 Induno Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-al-foino-albiolo
- **sito:** https://agriturismocasalealfoino.it/
- **Google Maps:** https://maps.google.com/?cid=11226823015496935086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-al-foino-albiolo.it.html

### 19. Bed & Breakfast La Betulla
- **id:** `564b251c-0053-42ff-931e-09deb22922bc`
- **source:** onboarding
- **slug:** `bed-breakfast-la-betulla-introbio`
- **città:** Introbio
- **indirizzo:** Piazza Scotti, 3/A, 23815 Introbio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-betulla-introbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7400967465738838656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-betulla-introbio.it.html

### 20. B&B IL GIRASOLE
- **id:** `43d7a173-b5fa-40a5-a83e-89316bc12493`
- **source:** onboarding
- **slug:** `b-b-il-girasole-introdacqua`
- **città:** Introdacqua
- **indirizzo:** Viale Fiume, 60, 67030 Introdacqua AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-introdacqua
- **sito:** http://www.bebilgirasole.com/
- **Google Maps:** https://maps.google.com/?cid=16636429417610355705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-introdacqua.it.html

### 21. Genzana B&B
- **id:** `c9653bda-f5c1-48ca-9e51-ffaea63eaaae`
- **source:** onboarding
- **slug:** `genzana-b-b-introdacqua`
- **città:** Introdacqua
- **indirizzo:** 67030 Introdacqua AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/genzana-b-b-introdacqua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3482060922618186464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/genzana-b-b-introdacqua.it.html

### 22. Inverigo Hotel
- **id:** `054fb284-a97e-4e4a-a926-c7129e84e0b8`
- **source:** onboarding
- **slug:** `inverigo-hotel-inverigo`
- **città:** Inverigo
- **indirizzo:** Via Don C. Gnocchi, 81, 22044 Inverigo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inverigo-hotel-inverigo
- **sito:** http://gruppoplinio.it/inverigohotel/
- **Google Maps:** https://maps.google.com/?cid=15498103580346753109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inverigo-hotel-inverigo.it.html

### 23. Villa gianna
- **id:** `c1dcd2cd-4a2b-4f40-aa85-931c3ceb7d54`
- **source:** onboarding
- **slug:** `villa-gianna-inverigo`
- **città:** Inverigo
- **indirizzo:** Via Privata Garzonio, 1, 22044 Inverigo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gianna-inverigo
- **sito:** http://www.villagianna-inverigo.com/
- **Google Maps:** https://maps.google.com/?cid=17177578880574490513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gianna-inverigo.it.html

### 24. Albergo Ristorante Brera
- **id:** `14b3f385-fcc3-403b-b8ac-e3f8c366b79a`
- **source:** onboarding
- **slug:** `albergo-ristorante-brera-inveruno`
- **città:** Inveruno
- **indirizzo:** Via Brera, 11, 20010 Inveruno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-brera-inveruno
- **sito:** https://albergoristorantebrera.metro.bar/
- **Google Maps:** https://maps.google.com/?cid=3971190277634686528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-brera-inveruno.it.html

### 25. B&B VillAlbero
- **id:** `4023ff94-af04-485a-ba5f-9d59e6a85b87`
- **source:** onboarding
- **slug:** `b-b-villalbero-inveruno`
- **città:** Inveruno
- **indirizzo:** Via Francesco Petrarca, 6, 20001 Inveruno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villalbero-inveruno
- **sito:** http://www.villalbero.it/
- **Google Maps:** https://maps.google.com/?cid=4609245760447323458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villalbero-inveruno.it.html

### 26. Tenuta Bramasole
- **id:** `38615d42-8301-47b2-b970-1b3f5f68acdc`
- **source:** onboarding
- **slug:** `tenuta-bramasole-inveruno`
- **città:** Inveruno
- **indirizzo:** Viale Lombardia, 71, 20001 Inveruno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-bramasole-inveruno
- **sito:** https://www.tenutabramasole.com/
- **Google Maps:** https://maps.google.com/?cid=10069563837368603112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-bramasole-inveruno.it.html

### 27. Villa Verganti Veronesi
- **id:** `c125d85e-9dc8-40fb-96a5-28012bf1075c`
- **source:** onboarding
- **slug:** `villa-verganti-veronesi-inveruno`
- **città:** Inveruno
- **indirizzo:** Viale Lombardia, 33, 20001 Inveruno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-verganti-veronesi-inveruno
- **sito:** http://www.villavergantiveronesi.com/
- **Google Maps:** https://maps.google.com/?cid=5055775734582785146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-verganti-veronesi-inveruno.it.html

### 28. Tenuta Montezeglio
- **id:** `d6023dda-44fb-4248-9dca-90ab5314ed04`
- **source:** onboarding
- **slug:** `tenuta-montezeglio-invorio`
- **città:** Invorio
- **indirizzo:** SP111, 28045 Invorio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-montezeglio-invorio
- **sito:** http://tenutamontezeglio.it/
- **Google Maps:** https://maps.google.com/?cid=3304830540284059321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-montezeglio-invorio.it.html

### 29. B&B Villa Maracujà
- **id:** `107e6ce0-9c57-4559-9ce3-e4f95488f4df`
- **source:** onboarding
- **slug:** `b-b-villa-maracuja-ionadi`
- **città:** Ionadi
- **indirizzo:** Via nazionale ss18 Strada, Comunale Contura Campana, 89851 Ionadi VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-maracuja-ionadi
- **sito:** http://www.villamaracuja.it/
- **Google Maps:** https://maps.google.com/?cid=10425289819487032768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-maracuja-ionadi.it.html

### 30. Locanda Reloup
- **id:** `0deefafe-ca89-4c34-919b-6617d29c6ae3`
- **source:** onboarding
- **slug:** `locanda-reloup-isasca`
- **città:** Isasca
- **indirizzo:** Piazza S. Massimo, 13, 12020 Isasca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-reloup-isasca
- **sito:** https://mymenuweb.com/it/restaurants/947069/?utm_source=google_profile&utm_medium=google_profile&utm_campaign=admin
- **Google Maps:** https://maps.google.com/?cid=7058247784579457267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-reloup-isasca.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
