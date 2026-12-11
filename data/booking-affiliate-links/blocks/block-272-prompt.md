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

## Batch 272 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Domus Letizia
- **id:** `c0bd8326-440f-434c-8301-24205e1e8a11`
- **source:** onboarding
- **slug:** `domus-letizia-campora`
- **città:** Campora
- **indirizzo:** Largo Regina Margherita, 84040 Campora SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-letizia-campora
- **sito:** https://www.domusletizia.com/
- **Google Maps:** https://maps.google.com/?cid=5234335324259181253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-letizia-campora.it.html

### 2. Tenuta Barbato Azienda Agricola Aria del Campo
- **id:** `5997798d-c4a9-45d0-95d9-d80648337e6b`
- **source:** onboarding
- **slug:** `tenuta-barbato-azienda-agricola-aria-del-campo-campora`
- **città:** Campora
- **indirizzo:** Via Valle, 84056 Gioi (SA)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-barbato-azienda-agricola-aria-del-campo-campora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12694997690454955015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-barbato-azienda-agricola-aria-del-campo-campora.it.html

### 3. B&B Terre di Gratia
- **id:** `aa3c464c-5a8e-4cc4-a406-9f3e42999bee`
- **source:** onboarding
- **slug:** `b-b-terre-di-gratia-camporeale`
- **città:** Camporeale
- **indirizzo:** Via Sciortino, 10, 90043 Camporeale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terre-di-gratia-camporeale
- **sito:** https://www.terredigratia.com/bb/
- **Google Maps:** https://maps.google.com/?cid=6253904107359195259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terre-di-gratia-camporeale.it.html

### 4. Casa delle Pigne - Valdibella
- **id:** `022fb41e-3476-404e-9be0-e3c4e1f142f7`
- **source:** onboarding
- **slug:** `casa-delle-pigne-valdibella-camporeale`
- **città:** Camporeale
- **indirizzo:** Via Belvedere, 91, 90043 Camporeale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-pigne-valdibella-camporeale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16166910739777748372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-pigne-valdibella-camporeale.it.html

### 5. AGRITURISMO BORGO BIAIA
- **id:** `66c2f249-0e90-4176-b695-f61c81d52e7a`
- **source:** onboarding
- **slug:** `agriturismo-borgo-biaia-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Biaia, 1/a, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-biaia-camporgiano
- **sito:** https://www.borgobiaia.it/
- **Google Maps:** https://maps.google.com/?cid=9697743363495249264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-biaia-camporgiano.it.html

### 6. Agriturismo Calabricchia
- **id:** `0141d0aa-d61a-4e20-8983-6c371f6964d0`
- **source:** onboarding
- **slug:** `agriturismo-calabricchia-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Colle Aprico, 1, 55031 Colle Aprico LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-calabricchia-camporgiano
- **sito:** http://calabricchia.it/
- **Google Maps:** https://maps.google.com/?cid=1983553968114229790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-calabricchia-camporgiano.it.html

### 7. Agriturismo Cilla
- **id:** `8f3aba78-8e6c-45d5-a8b6-4a64e0d60533`
- **source:** onboarding
- **slug:** `agriturismo-cilla-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Via Sant'Antonio, 23, 55039 Giuncugnano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cilla-camporgiano
- **sito:** http://www.agriturismocilla.com/
- **Google Maps:** https://maps.google.com/?cid=3906612457092556713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cilla-camporgiano.it.html

### 8. Agriturismo Il Corniolo
- **id:** `06174031-5e13-485c-8f95-7fa333559831`
- **source:** onboarding
- **slug:** `agriturismo-il-corniolo-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Le Prade, 25, 55033 Castiglione di Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-corniolo-camporgiano
- **sito:** http://www.agriturismoilcorniolo.it/
- **Google Maps:** https://maps.google.com/?cid=13380360690343623154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-corniolo-camporgiano.it.html

### 9. Agriturismo Polla Piscina Ristorante Azienda Vinicola
- **id:** `e81f1c9e-7172-4ef3-800a-0f70bc8c2239`
- **source:** onboarding
- **slug:** `agriturismo-polla-piscina-ristorante-azienda-vin-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Polla, 17, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-polla-piscina-ristorante-azienda-vin-camporgiano
- **sito:** https://www.agriturismopollagarfagnana.com/
- **Google Maps:** https://maps.google.com/?cid=2952440015116764591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-polla-piscina-ristorante-azienda-vin-camporgiano.it.html

### 10. Ai Canipai
- **id:** `7f6adfdc-f7ef-4fb9-a9f4-24a7ef7edac9`
- **source:** onboarding
- **slug:** `ai-canipai-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Via Roma, 22, 55038 San Romano In Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-canipai-camporgiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4038008837058311512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-canipai-camporgiano.it.html

### 11. Albergo Ristorante Belvedere
- **id:** `13b6660c-4db7-43af-b6d8-f5979b4c2158`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-camporgiano`
- **città:** Camporgiano
- **indirizzo:** SR 445, 57, 55034 Casone Carpinelli LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-camporgiano
- **sito:** http://www.albergo-belvedere.it/
- **Google Maps:** https://maps.google.com/?cid=15447103354446810554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-camporgiano.it.html

### 12. Antico Borgo di Isola Santa
- **id:** `b3114dd1-f933-4cfe-b82f-d1ab71b09967`
- **source:** onboarding
- **slug:** `antico-borgo-di-isola-santa-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Via della Torre, 1, 55030 Isola Santa LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-di-isola-santa-camporgiano
- **sito:** http://www.isolasanta.it/
- **Google Maps:** https://maps.google.com/?cid=970682353530913186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-di-isola-santa-camporgiano.it.html

### 13. B&B Il Casale delle Pianacce
- **id:** `529acb74-9375-45dd-b49a-2732f5a8728e`
- **source:** onboarding
- **slug:** `b-b-il-casale-delle-pianacce-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Loc. Pianacce, SP 72 del Passo delle Radici, 29, 55033 Castiglione di Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casale-delle-pianacce-camporgiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3199828968539646725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casale-delle-pianacce-camporgiano.it.html

### 14. BeB da Franca
- **id:** `a2394450-031c-442d-93c7-6dacd09dd97c`
- **source:** onboarding
- **slug:** `beb-da-franca-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Via Giuseppe Garibaldi, 65A, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-da-franca-camporgiano
- **sito:** https://my-stay-experience.com/b-amp-b-da-franca-italy
- **Google Maps:** https://maps.google.com/?cid=17634526878868764411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-da-franca-camporgiano.it.html

### 15. La Fenice
- **id:** `28ed7a5f-2c93-4cb1-ae3d-5a9d71156df6`
- **source:** onboarding
- **slug:** `la-fenice-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Colle Aprico, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fenice-camporgiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3156342963141630751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fenice-camporgiano.it.html

### 16. La Luna Sul Bosco Bubble Rooms
- **id:** `2309b506-ccac-4228-97ba-001a83145343`
- **source:** onboarding
- **slug:** `la-luna-sul-bosco-bubble-rooms-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Località Biaia, 1a, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luna-sul-bosco-bubble-rooms-camporgiano
- **sito:** https://lalunasulbosco.it/
- **Google Maps:** https://maps.google.com/?cid=17586152973811515921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luna-sul-bosco-bubble-rooms-camporgiano.it.html

### 17. La Rocca di Camporgiano - Maison Du Charme
- **id:** `6c969ef5-0baf-4975-a99a-6f1b0362ee9c`
- **source:** onboarding
- **slug:** `la-rocca-di-camporgiano-maison-du-charme-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Via della Rocca, 2, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-di-camporgiano-maison-du-charme-camporgiano
- **sito:** https://laroccadicamporgiano.it/
- **Google Maps:** https://maps.google.com/?cid=13115464846432045983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-di-camporgiano-maison-du-charme-camporgiano.it.html

### 18. Rancone Lodges
- **id:** `efb270f5-de35-45b6-b447-508ec736237e`
- **source:** onboarding
- **slug:** `rancone-lodges-camporgiano`
- **città:** Camporgiano
- **indirizzo:** Localita Rancone, 1, 55031 Camporgiano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rancone-lodges-camporgiano
- **sito:** https://www.ranconelodges.com/
- **Google Maps:** https://maps.google.com/?cid=8109581486377617370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rancone-lodges-camporgiano.it.html

### 19. Agriturismo C'Era Una Volta...
- **id:** `887b2f4f-850c-4d3c-95fe-bab65bca598b`
- **source:** onboarding
- **slug:** `agriturismo-c-era-una-volta-camporosso`
- **città:** Camporosso
- **indirizzo:** Str. Ciaixe, 18033 Camporosso IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-c-era-una-volta-camporosso
- **sito:** http://www.ceraunavoltaagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=14566742315627570086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-c-era-una-volta-camporosso.it.html

### 20. B&B La Palma
- **id:** `0c72665a-770d-445f-bdbe-d16858ccf8e0`
- **source:** onboarding
- **slug:** `b-b-la-palma-camporosso`
- **città:** Camporosso
- **indirizzo:** Str. degli Olandesi, 239, 18033 Camporosso IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-palma-camporosso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17492017800249493991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-palma-camporosso.it.html

### 21. Bed and Breakfast Casa Mia
- **id:** `3fae04b5-9df1-400f-8866-e3f1ced0c799`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-mia-camporosso`
- **città:** Camporosso
- **indirizzo:** Str. degli Olandesi, 221, 18033 Camporosso IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-mia-camporosso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4120554854785678445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-mia-camporosso.it.html

### 22. Casa Marisa
- **id:** `fb89458a-f4ee-4b49-a571-7eb10328f007`
- **source:** onboarding
- **slug:** `casa-marisa-camporosso`
- **città:** Camporosso
- **indirizzo:** Via Sant'Anna, 18, 18033 Camporosso IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marisa-camporosso
- **sito:** https://beb.it/casamarisa/
- **Google Maps:** https://maps.google.com/?cid=5071476628016415722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marisa-camporosso.it.html

### 23. Hotel del Ponte
- **id:** `d82cc7ef-42b3-4f6b-b977-8c48fc828e7a`
- **source:** onboarding
- **slug:** `hotel-del-ponte-camporosso`
- **città:** Camporosso
- **indirizzo:** Corso della Repubblica, 102, 18033 Camporosso IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-ponte-camporosso
- **sito:** http://www.hoteldelponte.net
- **Google Maps:** https://maps.google.com/?cid=12469731184727463975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-ponte-camporosso.it.html

### 24. Message in a Bottle Bed and Breakfast
- **id:** `92ab3343-cd92-4240-bd85-a407eb53956d`
- **source:** onboarding
- **slug:** `message-in-a-bottle-bed-and-breakfast-camporosso`
- **città:** Camporosso
- **indirizzo:** 18033 San Giacomo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/message-in-a-bottle-bed-and-breakfast-camporosso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12345362408451945713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/message-in-a-bottle-bed-and-breakfast-camporosso.it.html

### 25. Al Respiro nel Bosco, Agriturismo e Azienda Agricola biologica
- **id:** `87e6894e-2fbc-44b8-9139-20acf260c735`
- **source:** onboarding
- **slug:** `al-respiro-nel-bosco-agriturismo-e-azienda-agric-camporotondo-di-fiastrone`
- **città:** Camporotondo di Fiastrone
- **indirizzo:** Contrada Colvenale 10, 62020 Camporotondo di Fiastrone MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-respiro-nel-bosco-agriturismo-e-azienda-agric-camporotondo-di-fiastrone
- **sito:** http://alrespironelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=9523568353371767768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-respiro-nel-bosco-agriturismo-e-azienda-agric-camporotondo-di-fiastrone.it.html

### 26. Valle del Lupo - Gdl - Guarida del Lobo Sas
- **id:** `bd6f77f7-5897-42f0-b977-7e4088ce4236`
- **source:** onboarding
- **slug:** `valle-del-lupo-gdl-guarida-del-lobo-sas-camporotondo-di-fiastrone`
- **città:** Camporotondo di Fiastrone
- **indirizzo:** C. da 62026 Via Santa Maria, 11, 62026 San Ginesio MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valle-del-lupo-gdl-guarida-del-lobo-sas-camporotondo-di-fiastrone
- **sito:** http://www.lobo.it/
- **Google Maps:** https://maps.google.com/?cid=4042118567412673747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valle-del-lupo-gdl-guarida-del-lobo-sas-camporotondo-di-fiastrone.it.html

### 27. B&B Valle Allegra
- **id:** `d0e140c9-7913-4f21-9d3f-f1e64551123c`
- **source:** onboarding
- **slug:** `b-b-valle-allegra-camporotondo-etneo`
- **città:** Camporotondo Etneo
- **indirizzo:** Via Valle Allegra, 1, 95030 Gravina di Catania CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valle-allegra-camporotondo-etneo
- **sito:** http://www.valleallegra.it/
- **Google Maps:** https://maps.google.com/?cid=10334923629238333786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valle-allegra-camporotondo-etneo.it.html

### 28. Giargeri Home
- **id:** `f4ef05fe-cc8d-4835-a914-ad687480f964`
- **source:** onboarding
- **slug:** `giargeri-home-camporotondo-etneo`
- **città:** Camporotondo Etneo
- **indirizzo:** Via Nazionale, 16, 95058 Piano Tavola CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giargeri-home-camporotondo-etneo
- **sito:** http://www.giargerihome.it/
- **Google Maps:** https://maps.google.com/?cid=15106389541455558649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giargeri-home-camporotondo-etneo.it.html

### 29. Al Tezzon Hotel
- **id:** `bb9e551b-8be9-45fc-a340-d2c1b32f2506`
- **source:** onboarding
- **slug:** `al-tezzon-hotel-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Borgo Trento Trieste, 33/10, 35012 Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-tezzon-hotel-camposampiero
- **sito:** http://www.altezzonhotel.com/
- **Google Maps:** https://maps.google.com/?cid=2373753833524655535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-tezzon-hotel-camposampiero.it.html

### 30. Albergo Residence Roma
- **id:** `0116f8d2-3e96-4c8b-b49f-6185a1ea01d3`
- **source:** onboarding
- **slug:** `albergo-residence-roma-camposampiero`
- **città:** Camposampiero
- **indirizzo:** Borgo Trento Trieste, 57, 35012 Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-roma-camposampiero
- **sito:** http://www.albergoresidenceroma.it/
- **Google Maps:** https://maps.google.com/?cid=4966090297816144982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-roma-camposampiero.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
