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

## Batch 447 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Garrupa by Nino Angotti
- **id:** `ae4c76a9-6643-4396-bff1-250785537440`
- **source:** onboarding
- **slug:** `bed-breakfast-garrupa-by-nino-angotti-marcellinara`
- **città:** Marcellinara
- **indirizzo:** Via S. Francesco di Paola, 107C, 88044 Marcellinara CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-garrupa-by-nino-angotti-marcellinara
- **sito:** https://garrupa.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=7832533813187049714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-garrupa-by-nino-angotti-marcellinara.it.html

### 2. Albergo Trattoria Dazze
- **id:** `7e8ba1c8-7073-46c5-851e-0ae177ccb55a`
- **source:** onboarding
- **slug:** `albergo-trattoria-dazze-marcheno`
- **città:** Marcheno
- **indirizzo:** Via Angelo Gitti, 25060 Marcheno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-dazze-marcheno
- **sito:** https://www.albergotrattoriadazze.com/
- **Google Maps:** https://maps.google.com/?cid=11538777792812000505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-dazze-marcheno.it.html

### 3. Hotel Trattoria Marcheno
- **id:** `2edb572c-c5f2-4dff-ad0d-d0afc5a15a11`
- **source:** onboarding
- **slug:** `hotel-trattoria-marcheno-marcheno`
- **città:** Marcheno
- **indirizzo:** Viale Martiri d'Indipendenza, 98, 25060 Marcheno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trattoria-marcheno-marcheno
- **sito:** https://www.hotelmarcheno.it/
- **Google Maps:** https://maps.google.com/?cid=12902530322461194964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trattoria-marcheno-marcheno.it.html

### 4. B&B Villa Claudia
- **id:** `4618b381-76c2-4458-9fea-f1c4fbde0958`
- **source:** onboarding
- **slug:** `b-b-villa-claudia-marchirolo`
- **città:** Marchirolo
- **indirizzo:** Via Asilo, 13a, 21030 Marchirolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-claudia-marchirolo
- **sito:** https://bb-villa-claudia.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=3100468370120763059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-claudia-marchirolo.it.html

### 5. B&B Loretta
- **id:** `01d9c446-66ab-44fa-9b06-bf330522e79d`
- **source:** onboarding
- **slug:** `b-b-loretta-marcianise`
- **città:** Marcianise
- **indirizzo:** V.le Europa, 84, 81025 Marcianise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-loretta-marcianise
- **sito:** https://www.hotelsandiamo.com/bb-loretta/
- **Google Maps:** https://maps.google.com/?cid=6368691665950712591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-loretta-marcianise.it.html

### 6. Il Tulipano
- **id:** `38f33a1b-bc17-4bbb-b2e0-9ca8cad15732`
- **source:** onboarding
- **slug:** `il-tulipano-marcianise`
- **città:** Marcianise
- **indirizzo:** Via Clanio, 60, 81025 Marcianise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tulipano-marcianise
- **sito:** https://hostland.vitadahost.it/s/il-tulipano
- **Google Maps:** https://maps.google.com/?cid=14803597016662306396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tulipano-marcianise.it.html

### 7. B&B La Casa di Miele
- **id:** `76e5775c-08a8-412c-b950-b471b862bc3b`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-miele-marcignago`
- **città:** Marcignago
- **indirizzo:** Vicolo Re, 13, 27020 Marcignago PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-miele-marcignago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=648993717159432371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-miele-marcignago.it.html

### 8. Bed and Breakfast La Cà di Sala
- **id:** `76ecf59a-42f0-4b55-bc2c-5381cc257b8a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-ca-di-sala-margno`
- **città:** Margno
- **indirizzo:** Viale Vittorio Veneto, 41, 23832 Margno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-ca-di-sala-margno
- **sito:** http://www.lacadisala.it/
- **Google Maps:** https://maps.google.com/?cid=10245565996451038697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-ca-di-sala-margno.it.html

### 9. Albergo Ristorante Sole
- **id:** `9d0a4440-f204-40f5-b24e-418a9d4a2b08`
- **source:** onboarding
- **slug:** `albergo-ristorante-sole-mariano-comense`
- **città:** Mariano Comense
- **indirizzo:** Piazza Roma, 41, 22066 Mariano Comense CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sole-mariano-comense
- **sito:** http://www.albergo-sole.it/
- **Google Maps:** https://maps.google.com/?cid=631920862661977321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sole-mariano-comense.it.html

### 10. B&B La Casa di Agnes
- **id:** `621738c4-fad7-42fb-9890-368365adf9a5`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-agnes-mariano-comense`
- **città:** Mariano Comense
- **indirizzo:** Via Ramarino, 9, 22066 Mariano Comense CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-agnes-mariano-comense
- **sito:** http://www.lacasadiagnes.com/
- **Google Maps:** https://maps.google.com/?cid=14289693473829979664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-agnes-mariano-comense.it.html

### 11. Hotel Residence La Fontana
- **id:** `c4659a01-f900-49c3-86a5-7d15c4d6dc39`
- **source:** onboarding
- **slug:** `hotel-residence-la-fontana-mariano-comense`
- **città:** Mariano Comense
- **indirizzo:** Via Padre Masciadri, 1, 22066 Mariano Comense CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-la-fontana-mariano-comense
- **sito:** http://www.hotelafontana.it/
- **Google Maps:** https://maps.google.com/?cid=3748999667044092658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-la-fontana-mariano-comense.it.html

### 12. Bed & Breakfast Angel's Paradise
- **id:** `3ac2fd6c-4d2a-4c8e-873e-8bf90aae2a4c`
- **source:** onboarding
- **slug:** `bed-breakfast-angel-s-paradise-mariglianella`
- **città:** Mariglianella
- **indirizzo:** SP464, 80030 Mariglianella NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-angel-s-paradise-mariglianella
- **sito:** https://www.facebook.com/Angels-Paradise-BB-1003556729759093/
- **Google Maps:** https://maps.google.com/?cid=17031436980342706215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-angel-s-paradise-mariglianella.it.html

### 13. Dimora delle Rose
- **id:** `aaeacba6-d42d-4a94-8f41-e5adde473fd9`
- **source:** onboarding
- **slug:** `dimora-delle-rose-mariglianella`
- **città:** Mariglianella
- **indirizzo:** Strada Provinciale Pomigliano - Miuli, 36b, 80030 Mariglianella NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-delle-rose-mariglianella
- **sito:** http://www.dimoradellerose.it/
- **Google Maps:** https://maps.google.com/?cid=2897043295476920555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-delle-rose-mariglianella.it.html

### 14. B&B La casa di Vale
- **id:** `9ccdc162-f952-4753-8a9f-9ea122478626`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-vale-marigliano`
- **città:** Marigliano
- **indirizzo:** Corso Umberto I, 90, 80034 Marigliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-vale-marigliano
- **sito:** https://www.booking.com/Share-tY9KlJ
- **Google Maps:** https://maps.google.com/?cid=16294740695435021163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-vale-marigliano.it.html

### 15. Hotel Casal Dell'Angelo
- **id:** `c730323b-9574-4c96-a243-c388e13729d3`
- **source:** onboarding
- **slug:** `hotel-casal-dell-angelo-marigliano`
- **città:** Marigliano
- **indirizzo:** V. XI Settembre, 40/400, 80034 Marigliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casal-dell-angelo-marigliano
- **sito:** https://www.marriott.com/it/search/findHotels.mi?searchType=NearAddress&destinationAddress.location=Four+Points+Flex+by+Sheraton+Naples+Marigliano&nst=paid&cid=PAI_GLB0004GJW_GLE000ADBF_GLF000KV54&ppc=ppc&pId=uktbppc&gclsrc=aw.ds&gad_source=1&gbraid=0AAAAADilnif7ED2c9wJz6DHFPMFcju6gX&gclid=Cj0KCQjwhr6_BhD4ARIsAH1YdjDBDgiHWc208xURv9Y0BCts-GJWevIQ8oexuwjfDMNJAeR8QgHM2FIaAvpGEALw_wcB&deviceType=mobile-web&view=list#/0/
- **Google Maps:** https://maps.google.com/?cid=9132656540539631221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casal-dell-angelo-marigliano.it.html

### 16. Hotel Ristorante Pizzeria Elio
- **id:** `f824ba35-19b2-45ed-b82c-e007cc30471f`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-elio-marigliano`
- **città:** Marigliano
- **indirizzo:** Corso Umberto I, 115, 80034 Marigliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-elio-marigliano
- **sito:** https://www.hotelelio.com/
- **Google Maps:** https://maps.google.com/?cid=17098339348804823478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-elio-marigliano.it.html

### 17. Luxury Farm
- **id:** `1866bc50-0a0e-41ec-9b84-af405406a7f8`
- **source:** onboarding
- **slug:** `luxury-farm-marigliano`
- **città:** Marigliano
- **indirizzo:** Via Nuova del Bosco, 80034 Marigliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-farm-marigliano
- **sito:** https://luxuryfarm.it/
- **Google Maps:** https://maps.google.com/?cid=2102111368972908367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-farm-marigliano.it.html

### 18. UTOPIA The Art of Bed & Breakfast
- **id:** `b3555f92-1dbc-4b02-b024-6c16cdc788aa`
- **source:** onboarding
- **slug:** `utopia-the-art-of-bed-breakfast-marigliano`
- **città:** Marigliano
- **indirizzo:** V. Europa, 17, 80034 Marigliano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/utopia-the-art-of-bed-breakfast-marigliano
- **sito:** https://www.booking.com/Share-XdGqBjL
- **Google Maps:** https://maps.google.com/?cid=7148840283358133198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/utopia-the-art-of-bed-breakfast-marigliano.it.html

### 19. D’Aversa Rooms
- **id:** `8850f0ae-9aac-43dc-b8c2-47138c2b9fda`
- **source:** onboarding
- **slug:** `d-aversa-rooms-marineo`
- **città:** Marineo
- **indirizzo:** Via Arciprete Inglima, 90035 Marineo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/d-aversa-rooms-marineo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6443014011963349686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/d-aversa-rooms-marineo.it.html

### 20. Ai Vecchi Tempi
- **id:** `5c3365a5-f027-4caa-b299-26cd3c460c45`
- **source:** onboarding
- **slug:** `ai-vecchi-tempi-marino`
- **città:** Marino
- **indirizzo:** Via Nettunense, Km 3.200, 00047 Marino RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-vecchi-tempi-marino
- **sito:** https://ai-vecchi-tempi.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=3763451461272341509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-vecchi-tempi-marino.it.html

### 21. Albergo diffuso Ceaglio
- **id:** `1154dc61-a04d-43f4-bee1-12bf8fbaf3ea`
- **source:** onboarding
- **slug:** `albergo-diffuso-ceaglio-marmora`
- **città:** Marmora
- **indirizzo:** Frazione Vernetti, 5, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-ceaglio-marmora
- **sito:** http://www.ceaglio-vallemaira.it/
- **Google Maps:** https://maps.google.com/?cid=9019811199894148516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-ceaglio-marmora.it.html

### 22. Brieis Relais Alpino - Camere, Ristorante & Spa
- **id:** `7217cf41-016e-45c7-8bb7-367afdd4d3be`
- **source:** onboarding
- **slug:** `brieis-relais-alpino-camere-ristorante-spa-marmora`
- **città:** Marmora
- **indirizzo:** Borgata Brieis, 1, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brieis-relais-alpino-camere-ristorante-spa-marmora
- **sito:** http://www.brieis.it/
- **Google Maps:** https://maps.google.com/?cid=6556403261962081054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brieis-relais-alpino-camere-ristorante-spa-marmora.it.html

### 23. Locanda La Marmu e Osteria della Croce bianca Marmora
- **id:** `d6cd5aae-c28f-461c-a6c3-8d85503a4076`
- **source:** onboarding
- **slug:** `locanda-la-marmu-e-osteria-della-croce-bianca-ma-marmora`
- **città:** Marmora
- **indirizzo:** Borgata Vernetti, 18, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-marmu-e-osteria-della-croce-bianca-ma-marmora
- **sito:** https://la-marmu.it/
- **Google Maps:** https://maps.google.com/?cid=15959477767081991085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-marmu-e-osteria-della-croce-bianca-ma-marmora.it.html

### 24. Locanda Occitana Lou Pitavin
- **id:** `4749cccb-911e-4e3e-add0-cfa45e0cf139`
- **source:** onboarding
- **slug:** `locanda-occitana-lou-pitavin-marmora`
- **città:** Marmora
- **indirizzo:** Borgata Finello, 2, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-occitana-lou-pitavin-marmora
- **sito:** https://www.loupitavin.net/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7449709780531869774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-occitana-lou-pitavin-marmora.it.html

### 25. Pension La Marmu
- **id:** `abbf3e36-5900-427a-b47d-93b2a97d652b`
- **source:** onboarding
- **slug:** `pension-la-marmu-marmora`
- **città:** Marmora
- **indirizzo:** Via Roma, 18, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-la-marmu-marmora
- **sito:** http://www.la-marmu.de/
- **Google Maps:** https://maps.google.com/?cid=8023504680836838764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-la-marmu-marmora.it.html

### 26. Sagna Rotonda
- **id:** `7e2fd5de-69ae-43bd-885d-61ee473f2d7b`
- **source:** onboarding
- **slug:** `sagna-rotonda-marmora`
- **città:** Marmora
- **indirizzo:** Borgata Sagna Rotonda, 12020 Marmora CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sagna-rotonda-marmora
- **sito:** http://www.sagnarotonda.com/
- **Google Maps:** https://maps.google.com/?cid=9083723670907280455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sagna-rotonda-marmora.it.html

### 27. Albergo Due Mori
- **id:** `5098019c-efc8-4159-94d3-93a8b80c4845`
- **source:** onboarding
- **slug:** `albergo-due-mori-marostica`
- **città:** Marostica
- **indirizzo:** Corso Mazzini, 73/75, 36063 Marostica VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-due-mori-marostica
- **sito:** http://www.duemori.it/
- **Google Maps:** https://maps.google.com/?cid=6827191929752878619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-due-mori-marostica.it.html

### 28. B&B agli Ulivi
- **id:** `fb61d455-4205-4d93-adac-d997f6b62943`
- **source:** onboarding
- **slug:** `b-b-agli-ulivi-marostica`
- **città:** Marostica
- **indirizzo:** Via T. A, Via Thomas Alva Edison, 8, 36063 Marostica VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agli-ulivi-marostica
- **sito:** https://theinspecthotel.com/b-amp-b-agli-ulivi-marostica-italy
- **Google Maps:** https://maps.google.com/?cid=5323640993735327594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agli-ulivi-marostica.it.html

### 29. B&B Diana
- **id:** `44e9a514-fd47-488b-b7bf-f2adce651893`
- **source:** onboarding
- **slug:** `b-b-diana-marostica`
- **città:** Marostica
- **indirizzo:** Via 4 Martiri, 21, 36063 Marostica VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-diana-marostica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14393340238414228988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-diana-marostica.it.html

### 30. Hotel Europa
- **id:** `c271a1f7-d21c-46ac-b531-11d98b239dd5`
- **source:** onboarding
- **slug:** `hotel-europa-marostica`
- **città:** Marostica
- **indirizzo:** Viale Stazione, 5, 36063 Marostica VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-marostica
- **sito:** https://www.hoteleuropa.biz/
- **Google Maps:** https://maps.google.com/?cid=2806498118813942761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-marostica.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
