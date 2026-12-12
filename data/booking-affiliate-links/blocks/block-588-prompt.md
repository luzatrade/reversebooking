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

## Batch 588 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Casetta di Giorgio
- **id:** `0f71cc94-41ec-4bca-81c0-c2590b6e37c5`
- **source:** onboarding
- **slug:** `la-casetta-di-giorgio-siculiana`
- **città:** Siculiana
- **indirizzo:** Via Fontanelle, 10, 92010 Siculiana AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-di-giorgio-siculiana
- **sito:** http://www.lacasettadigiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=3809194375819168433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-di-giorgio-siculiana.it.html

### 2. Bed in Italy Siderno
- **id:** `98790ccf-49e6-4c3f-a29d-e4a3d8fa7187`
- **source:** onboarding
- **slug:** `bed-in-italy-siderno-siderno`
- **città:** Siderno
- **indirizzo:** Via Cesare Battisti, 128, 89048 Siderno RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-in-italy-siderno-siderno
- **sito:** https://www.booking.com/hotel/it/bed-in-italy.it.html
- **Google Maps:** https://maps.google.com/?cid=4306075306549967538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-in-italy-siderno-siderno.it.html

### 3. Grand Hotel President
- **id:** `fae12005-eda4-445b-8b39-c291c95ea016`
- **source:** onboarding
- **slug:** `grand-hotel-president-siderno`
- **città:** Siderno
- **indirizzo:** S.da Statale 106 Jonica, 106, 89048 Siderno RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-president-siderno
- **sito:** http://www.grandhotelpresident.com/
- **Google Maps:** https://maps.google.com/?cid=4376879866674252615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-president-siderno.it.html

### 4. Zefiro Residence
- **id:** `cb944a0f-8077-424b-a1b7-64113d992259`
- **source:** onboarding
- **slug:** `zefiro-residence-siderno`
- **città:** Siderno
- **indirizzo:** Via Mediterraneo, 80, 89048 Siderno RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zefiro-residence-siderno
- **sito:** http://www.zefiroresidence.it/
- **Google Maps:** https://maps.google.com/?cid=16907998754477804849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zefiro-residence-siderno.it.html

### 5. Albergo Bernini
- **id:** `6250b778-f9c0-4943-9b6f-a847a8da4489`
- **source:** onboarding
- **slug:** `albergo-bernini-siena`
- **città:** Siena
- **indirizzo:** Via della Sapienza, 15, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bernini-siena
- **sito:** https://www.albergobernini.com/
- **Google Maps:** https://maps.google.com/?cid=4515224511420729640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bernini-siena.it.html

### 6. Antica Residenza Cicogna
- **id:** `0ea6aaf3-f202-4fb4-913f-c79b2f165111`
- **source:** onboarding
- **slug:** `antica-residenza-cicogna-siena`
- **città:** Siena
- **indirizzo:** Via delle Terme, 76, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-residenza-cicogna-siena
- **sito:** https://www.anticaresidenzacicogna.it/
- **Google Maps:** https://maps.google.com/?cid=8812590919309865520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-residenza-cicogna-siena.it.html

### 7. B&B Camollia
- **id:** `f2a17f48-eb81-4c75-9527-e2634b5b1c18`
- **source:** onboarding
- **slug:** `b-b-camollia-siena`
- **città:** Siena
- **indirizzo:** Via Biagio di Montluc, 29, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camollia-siena
- **sito:** https://www.bb-camollia.it/
- **Google Maps:** https://maps.google.com/?cid=12415253383434463446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camollia-siena.it.html

### 8. B&B Il Corso siena
- **id:** `1d007c21-c9e3-47dc-879d-7b3f4a82a5a0`
- **source:** onboarding
- **slug:** `b-b-il-corso-siena-siena`
- **città:** Siena
- **indirizzo:** Via Banchi di Sopra, 6, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-corso-siena-siena
- **sito:** https://ilcorsosiena.it/
- **Google Maps:** https://maps.google.com/?cid=10557077504419252617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-corso-siena-siena.it.html

### 9. B&B Il Senesino
- **id:** `6cc2da8e-124d-4115-88d2-7366385f1629`
- **source:** onboarding
- **slug:** `b-b-il-senesino-siena`
- **città:** Siena
- **indirizzo:** Via Giuseppe Garibaldi, 2, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-senesino-siena
- **sito:** http://www.senesino.it/
- **Google Maps:** https://maps.google.com/?cid=12083178944036370069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-senesino-siena.it.html

### 10. B&B Palazzo Bruchi
- **id:** `f62169ad-3e17-4efa-ba72-d34ab52ab9e8`
- **source:** onboarding
- **slug:** `b-b-palazzo-bruchi-siena`
- **città:** Siena
- **indirizzo:** Via Pantaneto, 105, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-bruchi-siena
- **sito:** http://www.palazzobruchi.it/
- **Google Maps:** https://maps.google.com/?cid=10475595721208990594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-bruchi-siena.it.html

### 11. B&B Siena in Centro - B&B Diffuso
- **id:** `7df7da6b-10df-4144-822e-b7d1dc158ea6`
- **source:** onboarding
- **slug:** `b-b-siena-in-centro-b-b-diffuso-siena`
- **città:** Siena
- **indirizzo:** Via Stalloreggi, 16, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-siena-in-centro-b-b-diffuso-siena
- **sito:** http://www.bbsienaincentro.com/
- **Google Maps:** https://maps.google.com/?cid=15225738418183585675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-siena-in-centro-b-b-diffuso-siena.it.html

### 12. Bed & Breakfast Villa Fiorita Siena
- **id:** `20410735-5a2b-48d6-8caf-32e9efbef008`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-fiorita-siena-siena`
- **città:** Siena
- **indirizzo:** Viale Camillo Benso di Cavour, 75, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-fiorita-siena-siena
- **sito:** http://www.villafiorita-siena.com/
- **Google Maps:** https://maps.google.com/?cid=6894947613150512176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-fiorita-siena-siena.it.html

### 13. Bed and breakfast Alle Due Porte
- **id:** `6cfd240d-33d2-4996-9dfe-2e5822641682`
- **source:** onboarding
- **slug:** `bed-and-breakfast-alle-due-porte-siena`
- **città:** Siena
- **indirizzo:** Via Stalloreggi, 51, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-alle-due-porte-siena
- **sito:** http://www.alledueporte.it/
- **Google Maps:** https://maps.google.com/?cid=406028017855846146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-alle-due-porte-siena.it.html

### 14. Borgo Grondaie - Gruppo M.A.C
- **id:** `ca154eaa-7327-4303-97e5-f187d9d09fb5`
- **source:** onboarding
- **slug:** `borgo-grondaie-gruppo-m-a-c-siena`
- **città:** Siena
- **indirizzo:** Strada delle Grondaie, 15, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-grondaie-gruppo-m-a-c-siena
- **sito:** http://www.hotelsienaborgogrondaie.com/
- **Google Maps:** https://maps.google.com/?cid=2690180507362594235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-grondaie-gruppo-m-a-c-siena.it.html

### 15. Ca' Bianca Tuscany Relais
- **id:** `8d993521-2c07-44a4-9805-3b3b20940893`
- **source:** onboarding
- **slug:** `ca-bianca-tuscany-relais-siena`
- **città:** Siena
- **indirizzo:** Str. di Pieve a Bozzone, 52, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-bianca-tuscany-relais-siena
- **sito:** http://cabiancasiena.com/
- **Google Maps:** https://maps.google.com/?cid=17186487968685134749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-bianca-tuscany-relais-siena.it.html

### 16. Casale Virgili
- **id:** `9da5d43d-46b2-47cf-9cfe-570af7892a96`
- **source:** onboarding
- **slug:** `casale-virgili-siena`
- **città:** Siena
- **indirizzo:** Via Cassia Nord, 55, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-virgili-siena
- **sito:** http://www.casalevirgili.it/
- **Google Maps:** https://maps.google.com/?cid=6084565214905683391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-virgili-siena.it.html

### 17. Grand Hotel Continental Siena
- **id:** `14f8285e-e707-4459-9893-79acb08d88b5`
- **source:** onboarding
- **slug:** `grand-hotel-continental-siena-siena`
- **città:** Siena
- **indirizzo:** Banchi di Sopra 85, 53100 Siena (SI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-continental-siena-siena
- **sito:** https://www.grandhotelcontinentalsiena.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grand%20Hotel%20Continental%20Siena%20Banchi%20di%20Sopra%2085%2C%2053100%20Siena%20(SI)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-continental-siena-siena.it.html

### 18. I Tetti di Siena
- **id:** `0c33dff6-5f4f-41b9-b025-32ea1f4c029c`
- **source:** onboarding
- **slug:** `i-tetti-di-siena-siena`
- **città:** Siena
- **indirizzo:** Via del Paradiso, 21, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tetti-di-siena-siena
- **sito:** http://www.tettidisiena.com/
- **Google Maps:** https://maps.google.com/?cid=905012578822654368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tetti-di-siena-siena.it.html

### 19. Il Battistero Siena - Residenza d'epoca
- **id:** `cc277d0d-196e-48f2-8fce-fa582b397da4`
- **source:** onboarding
- **slug:** `il-battistero-siena-residenza-d-epoca-siena`
- **città:** Siena
- **indirizzo:** Piazza S. Giovanni, 12, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-battistero-siena-residenza-d-epoca-siena
- **sito:** http://www.battisterosiena.com/
- **Google Maps:** https://maps.google.com/?cid=15074897647938887929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-battistero-siena-residenza-d-epoca-siena.it.html

### 20. La Villa Di STR
- **id:** `3872c8bd-05e7-4feb-9d35-da6a6174c249`
- **source:** onboarding
- **slug:** `la-villa-di-str-siena`
- **città:** Siena
- **indirizzo:** Viale Vittorio Veneto, 11, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-di-str-siena
- **sito:** http://www.lavilladistr.it/
- **Google Maps:** https://maps.google.com/?cid=18205782866359361912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-di-str-siena.it.html

### 21. Le Lupe B&B Siena
- **id:** `454cbe67-89ec-431a-a26f-dcaa3db40f66`
- **source:** onboarding
- **slug:** `le-lupe-b-b-siena-siena`
- **città:** Siena
- **indirizzo:** Via Giuseppe Garibaldi, 70, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-lupe-b-b-siena-siena
- **sito:** https://www.bblelupe.com/
- **Google Maps:** https://maps.google.com/?cid=7648446860261145158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-lupe-b-b-siena-siena.it.html

### 22. Palazzo Bulgarini
- **id:** `fad0c93f-63c4-4318-a3a5-f7eb279c14e1`
- **source:** onboarding
- **slug:** `palazzo-bulgarini-siena`
- **città:** Siena
- **indirizzo:** Via Pantaneto, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bulgarini-siena
- **sito:** https://www.bbpalazzobulgarini.com/
- **Google Maps:** https://maps.google.com/?cid=9018945191041178567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bulgarini-siena.it.html

### 23. Palazzo del Magnifico
- **id:** `8545b6e9-2143-4469-a0ab-48bdfd385857`
- **source:** onboarding
- **slug:** `palazzo-del-magnifico-siena`
- **città:** Siena
- **indirizzo:** Via di Monna Agnese, 22, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-magnifico-siena
- **sito:** https://www.palazzodelmagnifico.it/
- **Google Maps:** https://maps.google.com/?cid=12037786741799607283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-magnifico-siena.it.html

### 24. Relais La Corte Dei Cavalieri - B&B Residenza d'Epoca
- **id:** `8e8937f5-d5fe-48ac-91c0-08d11b25867a`
- **source:** onboarding
- **slug:** `relais-la-corte-dei-cavalieri-b-b-residenza-d-ep-siena`
- **città:** Siena
- **indirizzo:** Via Campansi, 30, Via Campansi, 34, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-corte-dei-cavalieri-b-b-residenza-d-ep-siena
- **sito:** http://www.relaiscortedeicavalieri.it/
- **Google Maps:** https://maps.google.com/?cid=3730147813109358867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-corte-dei-cavalieri-b-b-residenza-d-ep-siena.it.html

### 25. Villa del Sole Siena
- **id:** `dea7641d-303e-4548-9519-118acf46e64d`
- **source:** onboarding
- **slug:** `villa-del-sole-siena-siena`
- **città:** Siena
- **indirizzo:** Via del Sole, 6A, 53100 Siena SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-del-sole-siena-siena
- **sito:** http://www.villadelsolesiena.com/
- **Google Maps:** https://maps.google.com/?cid=305848259217344890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-del-sole-siena-siena.it.html

### 26. B&B Casa Fei
- **id:** `541c0a68-23ae-46da-bdb1-c639e59f3a4f`
- **source:** onboarding
- **slug:** `b-b-casa-fei-signa`
- **città:** Signa
- **indirizzo:** Via Manlio Romoli, 21, 50058 Signa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-fei-signa
- **sito:** https://bb-casa-fei.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=17840911636218771538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-fei-signa.it.html

### 27. B&B In Torre
- **id:** `2edb7f21-8436-4da5-a2f4-0da9b5edb219`
- **source:** onboarding
- **slug:** `b-b-in-torre-signa`
- **città:** Signa
- **indirizzo:** Via del Castello, 76/B, 50058 Signa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-torre-signa
- **sito:** http://in-torre.com.es/
- **Google Maps:** https://maps.google.com/?cid=3198270641405497038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-torre-signa.it.html

### 28. Hotel Europa
- **id:** `0ddac520-e873-439f-a6df-74592f718a1b`
- **source:** onboarding
- **slug:** `hotel-europa-signa`
- **città:** Signa
- **indirizzo:** Piazza della Stazione, 10, 50058 Signa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-signa
- **sito:** http://www.hoteleuropasigna.it/
- **Google Maps:** https://maps.google.com/?cid=4030029202151663221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-signa.it.html

### 29. Stil Hotel
- **id:** `46dd4443-1eec-41a1-ab70-f0a727982aa8`
- **source:** onboarding
- **slug:** `stil-hotel-signa`
- **città:** Signa
- **indirizzo:** Via dei Macelli, 22, 50058 Signa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stil-hotel-signa
- **sito:** http://www.stilhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10747137606695587864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stil-hotel-signa.it.html

### 30. Agriturismo Bonu Suile
- **id:** `8702f009-b23f-4dc5-963f-a9c17ef64c2b`
- **source:** onboarding
- **slug:** `agriturismo-bonu-suile-silanus`
- **città:** Silanus
- **indirizzo:** Località Caramarzos, 08017 Silanus NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bonu-suile-silanus
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3187493098616788528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bonu-suile-silanus.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
