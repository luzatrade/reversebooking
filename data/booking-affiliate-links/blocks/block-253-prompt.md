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

## Batch 253 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel San Michele
- **id:** `712686df-e3e6-4944-bac2-6f0fd9640a7c`
- **source:** onboarding
- **slug:** `hotel-san-michele-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Fasci Siciliani, 6, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-michele-caltanissetta
- **sito:** https://www.hotelsanmichelesicilia.it/
- **Google Maps:** https://maps.google.com/?cid=14394207748006049154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-michele-caltanissetta.it.html

### 2. Hotel Ventura
- **id:** `d3601a5f-2108-4998-9d45-c1602206ddcf`
- **source:** onboarding
- **slug:** `hotel-ventura-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** SS640, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ventura-caltanissetta
- **sito:** http://www.hotelventura.it/hotelventura/Welcome.html
- **Google Maps:** https://maps.google.com/?cid=15997532886097371428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ventura-caltanissetta.it.html

### 3. Hotel Villa Flora Relais
- **id:** `0f85a5ca-a984-4d45-8bf9-0c51419709ca`
- **source:** onboarding
- **slug:** `hotel-villa-flora-relais-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Contrada Bigini, sn, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-flora-relais-caltanissetta
- **sito:** http://www.villaflorarelais.it/
- **Google Maps:** https://maps.google.com/?cid=7465774887816019202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-flora-relais-caltanissetta.it.html

### 4. Palazzo Cosentino
- **id:** `1017b6f8-471e-4e10-becb-1127bb676172`
- **source:** onboarding
- **slug:** `palazzo-cosentino-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via Camillo Benso Conte di Cavour, 4, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-cosentino-caltanissetta
- **sito:** http://www.palazzocosentino.it/
- **Google Maps:** https://maps.google.com/?cid=14031207984307227534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-cosentino-caltanissetta.it.html

### 5. Qal’at Apart Hotel
- **id:** `1d6a2ca9-8ba6-4f2b-b2b8-fa324255b696`
- **source:** onboarding
- **slug:** `qal-at-apart-hotel-caltanissetta`
- **città:** Caltanissetta
- **indirizzo:** Via John F. Kennedy, 16, 93100 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qal-at-apart-hotel-caltanissetta
- **sito:** http://www.qalataparthotel.it/
- **Google Maps:** https://maps.google.com/?cid=8054368865709385358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qal-at-apart-hotel-caltanissetta.it.html

### 6. Un Posto Al Sole
- **id:** `8326bd70-30c4-4d95-b726-593abbf8c6e5`
- **source:** onboarding
- **slug:** `un-posto-al-sole-alimena`
- **città:** Caltanissetta
- **indirizzo:** contrada milicia, 93018 Caltanissetta CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-posto-al-sole-alimena
- **sito:** https://www.booking.com/Share-yGtRBpL
- **Google Maps:** https://maps.google.com/?cid=15169855317046923381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-posto-al-sole-alimena.it.html

### 7. B&B Caltart
- **id:** `90f0f49f-1b01-4889-a548-e7e96c16d1eb`
- **source:** onboarding
- **slug:** `b-b-caltart-caltavuturo`
- **città:** Caltavuturo
- **indirizzo:** Via N. Machiavelli, 12, 90022 Caltavuturo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caltart-caltavuturo
- **sito:** http://bb-caltart.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=14853354011759882239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caltart-caltavuturo.it.html

### 8. Casa della Nonna
- **id:** `8c678f30-2e87-44b0-b578-83fe2b9772b1`
- **source:** onboarding
- **slug:** `casa-della-nonna-caltavuturo`
- **città:** Caltavuturo
- **indirizzo:** Via Stesicoro, 11, 90022 Caltavuturo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-nonna-caltavuturo
- **sito:** http://casa-della-nonna-2.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=7755090787855184293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-nonna-caltavuturo.it.html

### 9. Crocco D'Oro Di Sireci Vincenza
- **id:** `4ed168b0-9546-4d7c-8e9e-0c48c78bb6f3`
- **source:** onboarding
- **slug:** `crocco-d-oro-di-sireci-vincenza-alia`
- **città:** Caltavuturo
- **indirizzo:** Via Giuseppe Garibaldi, 75, 90022 Caltavuturo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crocco-d-oro-di-sireci-vincenza-alia
- **sito:** http://www.croccodoro.it/
- **Google Maps:** https://maps.google.com/?cid=16672555934283026160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crocco-d-oro-di-sireci-vincenza-alia.it.html

### 10. VeraLuce Affittacamere
- **id:** `373d4fe0-fd63-4806-9e08-320ca13b494f`
- **source:** onboarding
- **slug:** `veraluce-affittacamere-caltavuturo`
- **città:** Caltavuturo
- **indirizzo:** Via Vittorio Emanuele, 25, 90022 Caltavuturo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veraluce-affittacamere-caltavuturo
- **sito:** https://www.veralucebb.it/
- **Google Maps:** https://maps.google.com/?cid=7275258495248874694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veraluce-affittacamere-caltavuturo.it.html

### 11. Cravero Osteria Contemporanea - Rooms
- **id:** `236dedab-58fc-412a-b5d8-a57d7801ba58`
- **source:** onboarding
- **slug:** `cravero-osteria-contemporanea-rooms-arborio`
- **città:** Caltignaga
- **indirizzo:** Via Novara, 8, 28010 Caltignaga NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cravero-osteria-contemporanea-rooms-arborio
- **sito:** https://www.gianpierocravero.it/
- **Google Maps:** https://maps.google.com/?cid=5116108926299461686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cravero-osteria-contemporanea-rooms-arborio.it.html

### 12. Residenza Le Palme
- **id:** `b4533b71-f6dc-4713-b4bd-9423388a247a`
- **source:** onboarding
- **slug:** `residenza-le-palme-caltignaga`
- **città:** Caltignaga
- **indirizzo:** Via Milano, 19, 28010 Caltignaga NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-le-palme-caltignaga
- **sito:** https://www.booking.com/hotel/it/b-caltignaga-novara.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=3690026350593895274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-le-palme-caltignaga.it.html

### 13. Albergo - Ristorante - Ricevimenti Villa Schiavi Di Sinz Federico
- **id:** `8b5b240b-d3dd-4ac9-b7ee-c4379a90bd69`
- **source:** onboarding
- **slug:** `albergo-ristorante-ricevimenti-villa-schiavi-di-calto`
- **città:** Calto
- **indirizzo:** 46028 Sermide MN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ricevimenti-villa-schiavi-di-calto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10761656618178446811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ricevimenti-villa-schiavi-di-calto.it.html

### 14. B&B Flauto Magico
- **id:** `c87f1570-f17b-47c2-8084-79c53232c710`
- **source:** onboarding
- **slug:** `b-b-flauto-magico-caltrano`
- **città:** Caltrano
- **indirizzo:** Via Garibaldi, 21, 36030 Caltrano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-flauto-magico-caltrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11757813621875653827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-flauto-magico-caltrano.it.html

### 15. Hotel Kristal
- **id:** `b10cd3a3-af9c-45a3-9354-fb5316268813`
- **source:** onboarding
- **slug:** `hotel-kristal-caltrano`
- **città:** Caltrano
- **indirizzo:** Via Pra' Bordoni, 36, 36010 Zanè VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kristal-caltrano
- **sito:** https://hotelkristalzane.com/
- **Google Maps:** https://maps.google.com/?cid=14674261656681861008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kristal-caltrano.it.html

### 16. Hotel Ristorante La Rua
- **id:** `d18d73cd-a698-4026-acde-b9ac9febccac`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-rua-caltrano`
- **città:** Caltrano
- **indirizzo:** Via Ca' Vecchia, 1, 36010 Carrè VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-rua-caltrano
- **sito:** http://www.hotellarua.it/
- **Google Maps:** https://maps.google.com/?cid=58277987479320834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-rua-caltrano.it.html

### 17. Albergo Romani'
- **id:** `0c200b93-7404-44cb-aff2-c41d1aad42ab`
- **source:** onboarding
- **slug:** `albergo-romani-calusco-d-adda`
- **città:** Calusco d'Adda
- **indirizzo:** Via Santa Maria, 73, 24033 Calusco d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-romani-calusco-d-adda
- **sito:** http://www.albergoromani.it/
- **Google Maps:** https://maps.google.com/?cid=15266722832431969442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-romani-calusco-d-adda.it.html

### 18. Hotel Albergo Ristorante "Etrusco"
- **id:** `b2f0b813-477b-43ec-bbdf-0674906d7cd6`
- **source:** onboarding
- **slug:** `hotel-albergo-ristorante-etrusco-aicurzio`
- **città:** Calusco d'Adda
- **indirizzo:** Via Monastero dei Verghi, 166, 24033 Calusco d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-ristorante-etrusco-aicurzio
- **sito:** http://www.albergoetrusco.it/
- **Google Maps:** https://maps.google.com/?cid=11618082676144991699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-ristorante-etrusco-aicurzio.it.html

### 19. Sadira Agriturismo e Az. Agricola
- **id:** `09fe12c3-02e2-4a29-8bd9-e84c3dd76757`
- **source:** onboarding
- **slug:** `sadira-agriturismo-e-az-agricola-calusco-d-adda`
- **città:** Calusco d'Adda
- **indirizzo:** Via alle Cascine, 525, 24033 Calusco d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sadira-agriturismo-e-az-agricola-calusco-d-adda
- **sito:** https://www.agriturismosadira.it/
- **Google Maps:** https://maps.google.com/?cid=11466705363246704926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sadira-agriturismo-e-az-agricola-calusco-d-adda.it.html

### 20. Hotel Erbaluce
- **id:** `f4ab008c-0fa6-4cb0-bd67-4ad1835bc1c0`
- **source:** onboarding
- **slug:** `hotel-erbaluce-caluso`
- **città:** Caluso
- **indirizzo:** Via Circonvallazione Nuova, 1, 10014 Caluso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-erbaluce-caluso
- **sito:** http://www.hotelerbaluce.com/
- **Google Maps:** https://maps.google.com/?cid=9197913602719124608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-erbaluce-caluso.it.html

### 21. Residence La Corte
- **id:** `75991b9e-64fe-4407-9f79-5c68cb493253`
- **source:** onboarding
- **slug:** `residence-la-corte-caluso`
- **città:** Caluso
- **indirizzo:** Via Ludovico Bretti, 3, 10014 Caluso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-corte-caluso
- **sito:** https://residence-la-corte.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=9672766776460646946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-corte-caluso.it.html

### 22. Villa Albaluce
- **id:** `4ee7b4cb-81e7-44dc-805b-c84ec99bebf1`
- **source:** onboarding
- **slug:** `villa-albaluce-caluso`
- **città:** Caluso
- **indirizzo:** Via V. Alfieri, 9, 10014 Caluso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-albaluce-caluso
- **sito:** http://www.villa-albaluce.it/
- **Google Maps:** https://maps.google.com/?cid=13334631145162708334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-albaluce-caluso.it.html

### 23. Agriturismo Mulino Bianco
- **id:** `813e6ca5-d8e6-45cf-9aab-f66d3b67d461`
- **source:** onboarding
- **slug:** `agriturismo-mulino-bianco-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via XXIV Maggio, 2, 25017 Sedena BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mulino-bianco-calvagese-della-riviera
- **sito:** https://agriturismomulinobianco.it/
- **Google Maps:** https://maps.google.com/?cid=10611812324480245710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mulino-bianco-calvagese-della-riviera.it.html

### 24. Art Gallery Rooms
- **id:** `78da1f8e-75c7-4901-985f-f51151a974cb`
- **source:** onboarding
- **slug:** `art-gallery-rooms-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Santa Giulia, 2c, 25017 Lonato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-gallery-rooms-calvagese-della-riviera
- **sito:** http://www.artgalleryb-and-b.com/
- **Google Maps:** https://maps.google.com/?cid=9220359748809630913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-gallery-rooms-calvagese-della-riviera.it.html

### 25. Casale Riviera
- **id:** `372d17de-6aa8-40f2-9ba4-16e9b43fd62c`
- **source:** onboarding
- **slug:** `casale-riviera-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Castello, 12, 25080 Calvagese della Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-riviera-calvagese-della-riviera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15858725655016488896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-riviera-calvagese-della-riviera.it.html

### 26. El Rincon del Artista
- **id:** `6188cdaf-ab73-4012-8ead-e9a1567f8ac2`
- **source:** onboarding
- **slug:** `el-rincon-del-artista-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Aldo Moro, 22, 25080 Soiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/el-rincon-del-artista-calvagese-della-riviera
- **sito:** http://www.bedandbreakfast-elrincondelartista.it/
- **Google Maps:** https://maps.google.com/?cid=3034357204617299619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/el-rincon-del-artista-calvagese-della-riviera.it.html

### 27. IL Curlo B&B
- **id:** `4448647d-c348-4251-a195-a8c1c65aca23`
- **source:** onboarding
- **slug:** `il-curlo-b-b-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Curlo, 10, 25080 Calvagese della Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-curlo-b-b-calvagese-della-riviera
- **sito:** https://gohotelinspect.com/il-curlo-italy
- **Google Maps:** https://maps.google.com/?cid=2000404142899757413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-curlo-b-b-calvagese-della-riviera.it.html

### 28. Monastero Resort & SPA by Double Hospitality
- **id:** `da851088-f12d-414a-b151-5927b4283a83`
- **source:** onboarding
- **slug:** `monastero-resort-spa-by-double-hospitality-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Aldo Moro, 1, 25080 Soiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-resort-spa-by-double-hospitality-calvagese-della-riviera
- **sito:** https://www.monasteroresort.com/
- **Google Maps:** https://maps.google.com/?cid=3728720334519772114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-resort-spa-by-double-hospitality-calvagese-della-riviera.it.html

### 29. Palazzo Arzaga Hotel Spa & Golf Resort (ora QC Termegarda)
- **id:** `d73697d3-f020-4f65-a010-8862d1318365`
- **source:** onboarding
- **slug:** `palazzo-arzaga-hotel-spa-golf-resort-ora-qc-term-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Arzaga, 1, 25080 Calvagese della Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-arzaga-hotel-spa-golf-resort-ora-qc-term-calvagese-della-riviera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9566346050256944162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-arzaga-hotel-spa-golf-resort-ora-qc-term-calvagese-della-riviera.it.html

### 30. QC Termegarda Spa & Golf Resort
- **id:** `15d63740-fd47-43f0-913e-5cdbcf96bc7a`
- **source:** onboarding
- **slug:** `qc-termegarda-spa-golf-resort-calvagese-della-riviera`
- **città:** Calvagese della Riviera
- **indirizzo:** Via Arzaga, 1, 25080 Calvagese della Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qc-termegarda-spa-golf-resort-calvagese-della-riviera
- **sito:** https://www.qcterme.com/it/garda
- **Google Maps:** https://maps.google.com/?cid=5383912290487832645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qc-termegarda-spa-golf-resort-calvagese-della-riviera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
