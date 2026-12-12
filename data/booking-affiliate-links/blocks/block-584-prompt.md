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

## Batch 584 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Antico Casale Pozzuolo
- **id:** `72faf1ed-deb1-4da9-86fd-0a4551d6ced3`
- **source:** onboarding
- **slug:** `agriturismo-antico-casale-pozzuolo-seggiano`
- **città:** Seggiano
- **indirizzo:** Pod. Pozzuolo, 1, 58038 Seggiano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antico-casale-pozzuolo-seggiano
- **sito:** http://www.anticocasalepozzuolo.it/
- **Google Maps:** https://maps.google.com/?cid=9880898650897946842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antico-casale-pozzuolo-seggiano.it.html

### 2. Agriturismo Le Casaline - Val d'Orcia
- **id:** `21f91b20-2317-45dd-aea6-5bf5e3bc97ae`
- **source:** onboarding
- **slug:** `agriturismo-le-casaline-val-d-orcia-seggiano`
- **città:** Seggiano
- **indirizzo:** Località Le Casaline, 58038 Seggiano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-casaline-val-d-orcia-seggiano
- **sito:** http://www.lecasaline.com/
- **Google Maps:** https://maps.google.com/?cid=13903528622499697501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-casaline-val-d-orcia-seggiano.it.html

### 3. Locanda La Scottiglia
- **id:** `97275b30-9a80-4e0b-8e1f-64a4c7fca431`
- **source:** onboarding
- **slug:** `locanda-la-scottiglia-seggiano`
- **città:** Seggiano
- **indirizzo:** Località Pescina, 29, 58038 Seggiano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-scottiglia-seggiano
- **sito:** http://www.lascottiglia.it/
- **Google Maps:** https://maps.google.com/?cid=10005535024393597494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-scottiglia-seggiano.it.html

### 4. Albergo Ristorante la Pace
- **id:** `f007c28c-bfea-43a8-8861-2538aaadb98f`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pace-bassiano`
- **città:** Segni
- **indirizzo:** Via dei Cappuccini, 9, 00037 Segni RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pace-bassiano
- **sito:** https://www.albergo-lapace.it/
- **Google Maps:** https://maps.google.com/?cid=15792562645158546991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pace-bassiano.it.html

### 5. Hotel alle Piramidi
- **id:** `e6a7ddec-a6c6-476e-9795-fcec5f857cc8`
- **source:** onboarding
- **slug:** `hotel-alle-piramidi-segonzano`
- **città:** Segonzano
- **indirizzo:** Frazione Scancio, 24, 38047 Segonzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alle-piramidi-segonzano
- **sito:** https://piramidihotel.it/?utm_source=mybusiness
- **Google Maps:** https://maps.google.com/?cid=4122299331948168997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alle-piramidi-segonzano.it.html

### 6. Hotel NH Milano 2
- **id:** `df631514-c257-46ed-9ca4-4cbe5f28c567`
- **source:** onboarding
- **slug:** `hotel-nh-milano-2-segrate`
- **città:** Segrate
- **indirizzo:** Strada di Olgia Nuova, 20090 Segrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-milano-2-segrate
- **sito:** https://www.nh-hotels.com/en/hotel/nh-milano-2?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=1484811505954802666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-milano-2-segrate.it.html

### 7. Hotel Riviera
- **id:** `0579e5a2-8e70-4aa6-975e-dd3a249f9802`
- **source:** onboarding
- **slug:** `hotel-riviera-segrate`
- **città:** Segrate
- **indirizzo:** Via Rivoltana, 2, 20054 Segrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-segrate
- **sito:** https://www.rivierasegrate.it/it/
- **Google Maps:** https://maps.google.com/?cid=13997972174418909781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-segrate.it.html

### 8. NH Milano 2 Residence
- **id:** `ba705949-40aa-4634-a56a-a7f7ac7350e5`
- **source:** onboarding
- **slug:** `nh-milano-2-residence-segrate`
- **città:** Segrate
- **indirizzo:** Strada di Olgia Vecchia, 20090 Segrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nh-milano-2-residence-segrate
- **sito:** https://www.nh-hotels.com/en/hotel/nh-milano-2-residence?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=2657392826275147489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nh-milano-2-residence-segrate.it.html

### 9. Agriturismo Valle d'Ambrosia
- **id:** `fca3c7ef-b20d-48c5-be71-f25cae353c64`
- **source:** onboarding
- **slug:** `agriturismo-valle-d-ambrosia-selci`
- **città:** Selci
- **indirizzo:** Via San Giovanni snc (Loc. Cantalupo in Sabina), 02040 Selci RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-d-ambrosia-selci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12397840353831356703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-d-ambrosia-selci.it.html

### 10. L'Angoletto in Selci Hotel
- **id:** `54306a79-51f7-4ff0-b870-843fcf36739a`
- **source:** onboarding
- **slug:** `l-angoletto-in-selci-hotel-selci`
- **città:** Selci
- **indirizzo:** Via Roma, 195 A, 02044 Selci RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angoletto-in-selci-hotel-selci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16373943231025656054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angoletto-in-selci-hotel-selci.it.html

### 11. Ristorante La Vecchia Quercia
- **id:** `31f3b1b9-b5a1-4703-8a3f-2a33bf641d37`
- **source:** onboarding
- **slug:** `ristorante-la-vecchia-quercia-selci`
- **città:** Selci
- **indirizzo:** Via Tenerello, 13, 02040 Selci RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-la-vecchia-quercia-selci
- **sito:** http://www.lavecchiaquercia.net/
- **Google Maps:** https://maps.google.com/?cid=6437210534517439685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-la-vecchia-quercia-selci.it.html

### 12. Agriturismo il Viandante
- **id:** `55085de3-a55e-44e2-b807-bfdee817c2f8`
- **source:** onboarding
- **slug:** `agriturismo-il-viandante-sellero`
- **città:** Sellero
- **indirizzo:** Via Medaglia D'Argento, 2, 25050 Sellero BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-viandante-sellero
- **sito:** https://www.facebook.com/AgriturismoIlViandante/
- **Google Maps:** https://maps.google.com/?cid=12030163576567932594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-viandante-sellero.it.html

### 13. Dreams Resort Sellia Marina
- **id:** `ff820d4a-641a-4627-a9b4-6f27edc4d3ce`
- **source:** onboarding
- **slug:** `dreams-resort-sellia-marina-sellia-marina`
- **città:** Sellia Marina
- **indirizzo:** Località Sena S. Vincenzo, 88050 Sellia Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dreams-resort-sellia-marina-sellia-marina
- **sito:** https://www.dreamsresortsellia.it/
- **Google Maps:** https://maps.google.com/?cid=3162319860679396730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dreams-resort-sellia-marina-sellia-marina.it.html

### 14. HOTEL 106
- **id:** `e5dd0af3-8ef1-456b-933c-e4d4ad087a5c`
- **source:** onboarding
- **slug:** `hotel-106-sellia-marina`
- **città:** Sellia Marina
- **indirizzo:** Via la Petrizia, 6, 88050 Sellia Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-106-sellia-marina
- **sito:** http://www.hotel106.com/
- **Google Maps:** https://maps.google.com/?cid=16930291149787815978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-106-sellia-marina.it.html

### 15. Hotel Costa Jonica
- **id:** `b58613b0-8fad-4c91-8ad8-c25cbcf9ac98`
- **source:** onboarding
- **slug:** `hotel-costa-jonica-sellia-marina`
- **città:** Sellia Marina
- **indirizzo:** Loc, Località Ruggero, 11, 88050 Sellia Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-jonica-sellia-marina
- **sito:** http://www.hotelcostajonica.com/
- **Google Maps:** https://maps.google.com/?cid=801467595725886833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-jonica-sellia-marina.it.html

### 16. Hotel Villaggio Sirio
- **id:** `7c5a5e94-9690-44e8-bf2e-b475978dc618`
- **source:** onboarding
- **slug:** `hotel-villaggio-sirio-sellia-marina`
- **città:** Sellia Marina
- **indirizzo:** Viale S. Vincenzo, snc, 88050 Sellia Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villaggio-sirio-sellia-marina
- **sito:** https://www.siriovillaggio.it/
- **Google Maps:** https://maps.google.com/?cid=5477807909896527379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villaggio-sirio-sellia-marina.it.html

### 17. Villaggio Triton - Aurum Hotels
- **id:** `4919e17d-ff60-4b6b-8806-8869312e32a3`
- **source:** onboarding
- **slug:** `villaggio-triton-aurum-hotels-sellia-marina`
- **città:** Sellia Marina
- **indirizzo:** Viale S. Vincenzo, 88050 Sellia Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-triton-aurum-hotels-sellia-marina
- **sito:** http://www.aurumhotels.it/
- **Google Maps:** https://maps.google.com/?cid=15006954721498020106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-triton-aurum-hotels-sellia-marina.it.html

### 18. Albergo Relax di Razzetti C. Sas
- **id:** `77a87fca-04b8-46fe-9e96-7d6c2624726a`
- **source:** onboarding
- **slug:** `albergo-relax-di-razzetti-c-sas-selvino`
- **città:** Selvino
- **indirizzo:** Viale Passeggio, 50, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-relax-di-razzetti-c-sas-selvino
- **sito:** http://www.albergorelax.it/
- **Google Maps:** https://maps.google.com/?cid=10856476796546423260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-relax-di-razzetti-c-sas-selvino.it.html

### 19. Bed and Breakfast Il Ghiro
- **id:** `e13f884f-7540-4dd0-8d5a-4a0e2cebc81a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-ghiro-selvino`
- **città:** Selvino
- **indirizzo:** Via Poggio Ama, 14, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-ghiro-selvino
- **sito:** http://www.bbilghiro.it/
- **Google Maps:** https://maps.google.com/?cid=16075049193761101281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-ghiro-selvino.it.html

### 20. CableWayRoom Experience
- **id:** `a6de2477-d8f5-4a99-9202-1985d894d7d2`
- **source:** onboarding
- **slug:** `cablewayroom-experience-selvino`
- **città:** Selvino
- **indirizzo:** Via Aviatico, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cablewayroom-experience-selvino
- **sito:** http://cablewayroom.it/
- **Google Maps:** https://maps.google.com/?cid=14448821431194745359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cablewayroom-experience-selvino.it.html

### 21. Harmony Suite Hotel
- **id:** `3fe05ac2-6d1e-455a-b4ca-41808a9cbe20`
- **source:** onboarding
- **slug:** `harmony-suite-hotel-selvino`
- **città:** Selvino
- **indirizzo:** Corso Milano, 23, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/harmony-suite-hotel-selvino
- **sito:** https://www.harmonysuitehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7796262906130397563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/harmony-suite-hotel-selvino.it.html

### 22. Hotel Ristorante Marcellino
- **id:** `0526256e-75d7-42d9-b416-c34a089b2f41`
- **source:** onboarding
- **slug:** `hotel-ristorante-marcellino-selvino`
- **città:** Selvino
- **indirizzo:** Corso Milano, 90, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marcellino-selvino
- **sito:** http://www.hotelmarcellino.it/
- **Google Maps:** https://maps.google.com/?cid=5526785213448571472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marcellino-selvino.it.html

### 23. T'Ami Hotel Resort Spa
- **id:** `5b2c781e-4631-4c92-95b1-d74173eff421`
- **source:** onboarding
- **slug:** `t-ami-hotel-resort-spa-selvino`
- **città:** Selvino
- **indirizzo:** Via Monte Purito, 3, 24020 Selvino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/t-ami-hotel-resort-spa-selvino
- **sito:** http://www.tamihotel.it/
- **Google Maps:** https://maps.google.com/?cid=9377037013060000310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/t-ami-hotel-resort-spa-selvino.it.html

### 24. HC HOTEL TOURING SENIGA
- **id:** `28600766-e72f-44ff-8f2d-a6e57f46b573`
- **source:** onboarding
- **slug:** `hc-hotel-touring-seniga-seniga`
- **città:** Seniga
- **indirizzo:** Via Umberto I', 52, 25020 Seniga BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hc-hotel-touring-seniga-seniga
- **sito:** http://www.hchotels.it/
- **Google Maps:** https://maps.google.com/?cid=3213499856397617311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hc-hotel-touring-seniga-seniga.it.html

### 25. Tenuta Tredici Ulivi
- **id:** `5ec6f66e-703a-4531-97d4-2269bef71c22`
- **source:** onboarding
- **slug:** `tenuta-tredici-ulivi-senigallia`
- **città:** Senigallia
- **indirizzo:** Via Fabbrici e Ville, 70, 60019 Senigallia AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-tredici-ulivi-senigallia
- **sito:** https://offers.trediciulivi.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=2432655850801384441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-tredici-ulivi-senigallia.it.html

### 26. Casa Vacanze ZIO PEPPE
- **id:** `20c6df89-6ecf-4615-95e7-d74cda24ab60`
- **source:** onboarding
- **slug:** `casa-vacanze-zio-peppe-aliano`
- **città:** Senise
- **indirizzo:** Corso Vittorio Emanuele, 25, 85038 Senise PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-zio-peppe-aliano
- **sito:** https://staytrip.eu/casa-vacanze-zio-peppe-senise/
- **Google Maps:** https://maps.google.com/?cid=14139446022873212740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-zio-peppe-aliano.it.html

### 27. Agriturismo La Fornace a Senna Comasco, di Formenti Ivan
- **id:** `aeaf6789-2686-4056-8df7-395d0b46fcd4`
- **source:** onboarding
- **slug:** `agriturismo-la-fornace-a-senna-comasco-di-formen-senna-comasco`
- **città:** Senna Comasco
- **indirizzo:** Via Fornace, 2, 22070 Senna Comasco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fornace-a-senna-comasco-di-formen-senna-comasco
- **sito:** http://www.lafornaceagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=14143495110053637084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fornace-a-senna-comasco-di-formen-senna-comasco.it.html

### 28. Alma bed & breakfast E7053
- **id:** `0690d4a2-d3ec-4495-a679-e46678140508`
- **source:** onboarding
- **slug:** `alma-bed-breakfast-e7053-sennariolo`
- **città:** Sennariolo
- **indirizzo:** Via Santa Vittoria, 09078 Sennariolo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-bed-breakfast-e7053-sennariolo
- **sito:** http://almabed.com.es/
- **Google Maps:** https://maps.google.com/?cid=593893314172546307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-bed-breakfast-e7053-sennariolo.it.html

### 29. La Terrazza sul Golfo Sennori
- **id:** `ede54314-1cf5-4eee-932b-e162db8d66a3`
- **source:** onboarding
- **slug:** `la-terrazza-sul-golfo-sennori-sennori`
- **città:** Sennori
- **indirizzo:** Via Piemonte, 6, 07036 Sennori SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-golfo-sennori-sennori
- **sito:** https://www.laterrazzasulgolfo.it/
- **Google Maps:** https://maps.google.com/?cid=18079421265450190343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-golfo-sennori-sennori.it.html

### 30. Albergo Ristorante Belvedere
- **id:** `d3358712-c0ef-4d51-8664-f032af9c2bbe`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-sequals`
- **città:** Sequals
- **indirizzo:** Via Odorico Odorico, 54, 33094 Sequals PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-sequals
- **sito:** http://www.albelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=12564881646830526072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-sequals.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
