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

## Batch 130 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Stone farmhouse Bed & Breakfast
- **id:** `bd65a56a-ce89-414a-93e7-1b4fb3b32da3`
- **source:** onboarding
- **slug:** `stone-farmhouse-bed-breakfast-barbara`
- **città:** Barbara
- **indirizzo:** Via Fiume, 6, 60030 Moie AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stone-farmhouse-bed-breakfast-barbara
- **sito:** https://www.booking.com/hotel/it/stone-farmhouse-in-moie.it.html
- **Google Maps:** https://maps.google.com/?cid=3066252524937966128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stone-farmhouse-bed-breakfast-barbara.it.html

### 2. Agriturismo Canova
- **id:** `e85b6a3f-030d-4686-b7a5-1ad276ceddfb`
- **source:** onboarding
- **slug:** `agriturismo-canova-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Canova, 6, 36048 Barbarano Mossano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-canova-barbarano-mossano
- **sito:** http://www.agricanova.it/
- **Google Maps:** https://maps.google.com/?cid=10777437071999341084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-canova-barbarano-mossano.it.html

### 3. Agriturismo da Sagraro
- **id:** `7cc8ff73-d837-4a8e-9c45-2feb62334ab8`
- **source:** onboarding
- **slug:** `agriturismo-da-sagraro-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Olivari, 1, 36048 Mossano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-sagraro-barbarano-mossano
- **sito:** https://www.agriturismodasagraro.com/
- **Google Maps:** https://maps.google.com/?cid=3640597543178042529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-sagraro-barbarano-mossano.it.html

### 4. Bed & Breakfast Danielle
- **id:** `40774b7b-c5df-46f3-91be-26c0318b17ce`
- **source:** onboarding
- **slug:** `bed-breakfast-danielle-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Farlenda, 32, 36048 Barbarano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-danielle-barbarano-mossano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9258257818350719351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-danielle-barbarano-mossano.it.html

### 5. Bed and Breakfast In Valle Vicenza
- **id:** `a70d0d13-1a07-4365-b791-a66a60cdf7ad`
- **source:** onboarding
- **slug:** `bed-and-breakfast-in-valle-vicenza-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via la Vallà, 12/1, 36023 Lumignano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-in-valle-vicenza-barbarano-mossano
- **sito:** http://www.bnbinvalle.com/
- **Google Maps:** https://maps.google.com/?cid=10891116116019401478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-in-valle-vicenza-barbarano-mossano.it.html

### 6. Castello di Barbarano
- **id:** `b550688d-0996-4a2c-b7c2-14c8ceeaba84`
- **source:** onboarding
- **slug:** `castello-di-barbarano-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Castello, 6, 36048 Barbarano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-barbarano-barbarano-mossano
- **sito:** http://www.castellomarinoni.com/
- **Google Maps:** https://maps.google.com/?cid=5112586653769487170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-barbarano-barbarano-mossano.it.html

### 7. HOTEL Turandot & Osteria "Nannì"
- **id:** `223a2912-9d20-4e26-b5dc-91181f161a36`
- **source:** onboarding
- **slug:** `hotel-turandot-osteria-nanni-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Giuseppe Mazzini, 1, 36040 Grisignano di Zocco VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-turandot-osteria-nanni-barbarano-mossano
- **sito:** http://www.turandotmagnolia.it/
- **Google Maps:** https://maps.google.com/?cid=1560248316122846555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-turandot-osteria-nanni-barbarano-mossano.it.html

### 8. Il Casale del Vino
- **id:** `74cc13c2-efa4-4ba6-baf2-27f3fe323754`
- **source:** onboarding
- **slug:** `il-casale-del-vino-barbarano-mossano`
- **città:** Barbarano Mossano
- **indirizzo:** Via Ramiro Fabiani, 22 A, 36048 Barbarano Mossano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-vino-barbarano-mossano
- **sito:** https://www.ilcasaledelvino.it/
- **Google Maps:** https://maps.google.com/?cid=5640893394398793645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-vino-barbarano-mossano.it.html

### 9. Abbraccio Home Barbarano
- **id:** `4a0669be-9149-4a30-93a4-53cf61ac9f38`
- **source:** onboarding
- **slug:** `abbraccio-home-barbarano-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Via Belvedere, 20, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbraccio-home-barbarano-barbarano-romano
- **sito:** https://staid-hotel.eu/abbracci-home-barbarano-italy
- **Google Maps:** https://maps.google.com/?cid=9952499129993328460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbraccio-home-barbarano-barbarano-romano.it.html

### 10. B&B Il Tramonto
- **id:** `698af43b-bb1c-4bd9-b56c-5dbad693a23a`
- **source:** onboarding
- **slug:** `b-b-il-tramonto-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Via braccianese Claudia, Località Monte Merlo, km 47,500, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tramonto-barbarano-romano
- **sito:** https://bnbiltramonto.it/
- **Google Maps:** https://maps.google.com/?cid=17359067806889886511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tramonto-barbarano-romano.it.html

### 11. Barbara & Breakfast CIN IT056004C1OEDSBXQI
- **id:** `e66d1f98-f38f-4dd0-b415-360331652621`
- **source:** onboarding
- **slug:** `barbara-breakfast-cin-it056004c1oedsbxqi-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Strada della Chiusa di Valleriani, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barbara-breakfast-cin-it056004c1oedsbxqi-barbarano-romano
- **sito:** https://barbaraandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=10702266384054653618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barbara-breakfast-cin-it056004c1oedsbxqi-barbarano-romano.it.html

### 12. BED AND BREAKFAST VILLA ROSALBA
- **id:** `735ae112-b53f-4fbe-adad-f4b0adb8b8cd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-rosalba-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Strada Vicinale di Sant'Antonio, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-rosalba-barbarano-romano
- **sito:** https://francescastraveltips.com/b-amp-b-villa-rosalba-italy
- **Google Maps:** https://maps.google.com/?cid=13068063425851895935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-rosalba-barbarano-romano.it.html

### 13. Il Casale del Popolo
- **id:** `68ddafa0-2e41-497b-bc41-b9b7ecaf961d`
- **source:** onboarding
- **slug:** `il-casale-del-popolo-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Strada della Chiusa di Valleriani, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-popolo-barbarano-romano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4465703757929533657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-popolo-barbarano-romano.it.html

### 14. LOCANDA EPICA (Albergo Diffuso)
- **id:** `445053ef-58a3-4e87-bbda-634c65f0f30e`
- **source:** onboarding
- **slug:** `locanda-epica-albergo-diffuso-barbarano-romano`
- **città:** Barbarano Romano
- **indirizzo:** Via Vittorio Emanuele II', 31, 01010 Barbarano Romano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-epica-albergo-diffuso-barbarano-romano
- **sito:** http://www.epicaworld.it/
- **Google Maps:** https://maps.google.com/?cid=13020898371700497058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-epica-albergo-diffuso-barbarano-romano.it.html

### 15. Azienda Agricola Rivella Silvia
- **id:** `566ddf70-4eeb-442c-90bc-d43fc1ddc048`
- **source:** onboarding
- **slug:** `azienda-agricola-rivella-silvia-barbaresco`
- **città:** Barbaresco
- **indirizzo:** 17 Localita' Montestefano, Barbaresco, CN 12050, 12050 Barbaresco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-rivella-silvia-barbaresco
- **sito:** http://www.agriturismorivella.it/
- **Google Maps:** https://maps.google.com/?cid=11079430992407523622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-rivella-silvia-barbaresco.it.html

### 16. Bric d'Alû
- **id:** `d81fb373-5b3e-4f04-9dfd-aa2194eaa9f7`
- **source:** onboarding
- **slug:** `bric-d-alu-barbaresco`
- **città:** Barbaresco
- **indirizzo:** Str. Rabaja, 21, 12050 Barbaresco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bric-d-alu-barbaresco
- **sito:** https://www.bricdalu.it/
- **Google Maps:** https://maps.google.com/?cid=623858234304462387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bric-d-alu-barbaresco.it.html

### 17. Cantina Ca Trifolera Azienda Vitivinicola Degustazioni Negozio Cellar wine shop
- **id:** `4412e35e-be6f-4a5f-ae1c-c974e89968c8`
- **source:** onboarding
- **slug:** `cantina-ca-trifolera-azienda-vitivinicola-degust-barbaresco`
- **città:** Barbaresco
- **indirizzo:** Località Trifolera, 15, 12050 Barbaresco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cantina-ca-trifolera-azienda-vitivinicola-degust-barbaresco
- **sito:** http://www.catrifolera.it/
- **Google Maps:** https://maps.google.com/?cid=10487172294578239104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cantina-ca-trifolera-azienda-vitivinicola-degust-barbaresco.it.html

### 18. Casa Boffa
- **id:** `e3ba8401-c734-43ec-b17b-04aa8b222236`
- **source:** onboarding
- **slug:** `casa-boffa-barbaresco`
- **città:** Barbaresco
- **indirizzo:** Via Torino, 9/A, 12050 Barbaresco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-boffa-barbaresco
- **sito:** https://casa-boffa.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=6992818272376686463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-boffa-barbaresco.it.html

### 19. Casa vacanze per gruppi e famiglie -Villa Edy -Barbaresco CIN: IT004011C25AA776GZ
- **id:** `6bcffb40-ea7b-44a1-81fc-7795f3a8e6ba`
- **source:** onboarding
- **slug:** `casa-vacanze-per-gruppi-e-famiglie-villa-edy-bar-barbaresco`
- **città:** Barbaresco
- **indirizzo:** Strada Bernino, 6, 12050 Barbaresco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-per-gruppi-e-famiglie-villa-edy-bar-barbaresco
- **sito:** http://www.saveriovini.it/
- **Google Maps:** https://maps.google.com/?cid=12461177537155497759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-per-gruppi-e-famiglie-villa-edy-bar-barbaresco.it.html

### 20. Vin dell'Olmo
- **id:** `a05f9a98-1038-4160-ae4b-00396dd72729`
- **source:** onboarding
- **slug:** `vin-dell-olmo-barbaresco`
- **città:** Barbaresco
- **indirizzo:** Via Olmo, 30, 14054 Olmo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vin-dell-olmo-barbaresco
- **sito:** https://www.vindellolmo.it/
- **Google Maps:** https://maps.google.com/?cid=16029815605079354824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vin-dell-olmo-barbaresco.it.html

### 21. B&B Dolce Risveglio
- **id:** `9f782c75-98ef-42b6-91a2-b35b79fd72ac`
- **source:** onboarding
- **slug:** `b-b-dolce-risveglio-barbariga`
- **città:** Barbariga
- **indirizzo:** Via G. la Pira, 11, 25080 Raffa BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolce-risveglio-barbariga
- **sito:** http://www.bebdolcerisveglio.com/
- **Google Maps:** https://maps.google.com/?cid=5734644877450060750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolce-risveglio-barbariga.it.html

### 22. B&B La Casarella
- **id:** `577c81dc-2aa3-4add-bb77-4bb00063b10a`
- **source:** onboarding
- **slug:** `b-b-la-casarella-barbariga`
- **città:** Barbariga
- **indirizzo:** Via Brescia, 32, 25080 Soiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casarella-barbariga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12598384458072537534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casarella-barbariga.it.html

### 23. Hotel La Rocca Di Pisoni & C. (S.N.C.)
- **id:** `f7a7cbab-b75f-418c-a484-33c533f35d95`
- **source:** onboarding
- **slug:** `hotel-la-rocca-di-pisoni-c-s-n-c-barbata`
- **città:** Barbata
- **indirizzo:** Via del Commercio, 24, 24058 Romano di Lombardia BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-rocca-di-pisoni-c-s-n-c-barbata
- **sito:** http://www.hotellaroccaromano.it/
- **Google Maps:** https://maps.google.com/?cid=18205359883015082935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-rocca-di-pisoni-c-s-n-c-barbata.it.html

### 24. Hotel Ristorante Arpini
- **id:** `77657676-5b99-4ec1-ac99-048b9cc8ecd3`
- **source:** onboarding
- **slug:** `hotel-ristorante-arpini-barbata`
- **città:** Barbata
- **indirizzo:** Via Roma, 48, 26010 Casale Cremasco CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-arpini-barbata
- **sito:** https://hotelarpini.it/
- **Google Maps:** https://maps.google.com/?cid=13752059753069582873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-arpini-barbata.it.html

### 25. Agriturismo Corzano in Toscana
- **id:** `99ee32fd-8774-40f4-8066-edfaaee40bb8`
- **source:** onboarding
- **slug:** `agriturismo-corzano-in-toscana-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Bolognese, 26C, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corzano-in-toscana-barberino-di-mugello
- **sito:** http://www.agriturismocorzano.com/farmhouse-corzano/
- **Google Maps:** https://maps.google.com/?cid=14780756185097646644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corzano-in-toscana-barberino-di-mugello.it.html

### 26. Agriturismo Il Castelluccio Country Resort - Restaurant & SPA
- **id:** `718361d2-8588-4c58-b001-26d45ba54ade`
- **source:** onboarding
- **slug:** `agriturismo-il-castelluccio-country-resort-resta-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Ariano, 19, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-castelluccio-country-resort-resta-barberino-di-mugello
- **sito:** http://www.ilcastelluccio.it/
- **Google Maps:** https://maps.google.com/?cid=3996894809855540599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-castelluccio-country-resort-resta-barberino-di-mugello.it.html

### 27. Agriturismo La Chiusuraccia
- **id:** `e5ec922d-3e39-4d2e-9a8b-1282ccf03ed0`
- **source:** onboarding
- **slug:** `agriturismo-la-chiusuraccia-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Croci, 3, 50031 Galliano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-chiusuraccia-barberino-di-mugello
- **sito:** http://www.lachiusuraccia.it/
- **Google Maps:** https://maps.google.com/?cid=14219672591836232232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-chiusuraccia-barberino-di-mugello.it.html

### 28. Agriturismo Poggio agli Ulivi
- **id:** `3bb62629-ddcd-4faf-924c-ab5239180e07`
- **source:** onboarding
- **slug:** `agriturismo-poggio-agli-ulivi-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Camoggiano, 2, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-poggio-agli-ulivi-barberino-di-mugello
- **sito:** http://www.poggioagliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=1879659847712588712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-poggio-agli-ulivi-barberino-di-mugello.it.html

### 29. Albergo Mugello - Hotel Barberino
- **id:** `9c164270-84bc-4870-a7ef-769e4b37e7eb`
- **source:** onboarding
- **slug:** `albergo-mugello-hotel-barberino-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via del Lago, 17, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mugello-hotel-barberino-barberino-di-mugello
- **sito:** https://www.hotelmugello.it/
- **Google Maps:** https://maps.google.com/?cid=1765199692516688297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mugello-hotel-barberino-barberino-di-mugello.it.html

### 30. B&B Colle Vignoni
- **id:** `807338cc-d5f2-4b56-9c18-d31e4b1634dd`
- **source:** onboarding
- **slug:** `b-b-colle-vignoni-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via dei Vignoni, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colle-vignoni-barberino-di-mugello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1832418754167870820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colle-vignoni-barberino-di-mugello.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
