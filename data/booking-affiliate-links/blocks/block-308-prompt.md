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

## Batch 308 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'Andito
- **id:** `d63c274e-d83b-48fe-bc5c-722164ea4312`
- **source:** onboarding
- **slug:** `l-andito-carpi`
- **città:** Carpi
- **indirizzo:** Svoto Cattania, 9, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-andito-carpi
- **sito:** https://www.landito.it/
- **Google Maps:** https://maps.google.com/?cid=11933226719799492348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-andito-carpi.it.html

### 2. La Corte Gialla
- **id:** `c894b707-43af-47c7-b89a-e77fcebedfd7`
- **source:** onboarding
- **slug:** `la-corte-gialla-carpi`
- **città:** Carpi
- **indirizzo:** Via Zanini, 5, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-gialla-carpi
- **sito:** https://www.agriturismocortegialla.it/
- **Google Maps:** https://maps.google.com/?cid=2966041247255521495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-gialla-carpi.it.html

### 3. La Villa delle Rose - Affittacamere a Carpi
- **id:** `dc444af2-573e-4cc9-98e1-b6149a545a53`
- **source:** onboarding
- **slug:** `la-villa-delle-rose-affittacamere-a-carpi-carpi`
- **città:** Carpi
- **indirizzo:** Via Della Rosa Parte Est, 35, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-delle-rose-affittacamere-a-carpi-carpi
- **sito:** http://villa-delle-rose.amenitiz.io/
- **Google Maps:** https://maps.google.com/?cid=1933313224384243499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-delle-rose-affittacamere-a-carpi-carpi.it.html

### 4. Lanterna R&B
- **id:** `7052aaf9-4ec0-4e61-b620-696d3db490b3`
- **source:** onboarding
- **slug:** `lanterna-r-b-carpi`
- **città:** Carpi
- **indirizzo:** Via Giordano Bruno, 31, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lanterna-r-b-carpi
- **sito:** https://www.lanternacarpi.it/
- **Google Maps:** https://maps.google.com/?cid=14273261112047577583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lanterna-r-b-carpi.it.html

### 5. Luna Sul Tetto
- **id:** `66cabd5e-0dc1-49b3-b905-f5715d6c2d1d`
- **source:** onboarding
- **slug:** `luna-sul-tetto-carpi`
- **città:** Carpi
- **indirizzo:** Via Giordano Bruno, 7, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-sul-tetto-carpi
- **sito:** http://www.lunasultetto.it/
- **Google Maps:** https://maps.google.com/?cid=13689561434898901929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-sul-tetto-carpi.it.html

### 6. Maison Rebecca
- **id:** `12d1208b-9617-4bc2-a174-3a87963f4679`
- **source:** onboarding
- **slug:** `maison-rebecca-carpi`
- **città:** Carpi
- **indirizzo:** Via Curta Santa Chiara, 7, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-rebecca-carpi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11487742010865347008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-rebecca-carpi.it.html

### 7. Marchi Hotel
- **id:** `48815101-a11c-48f5-8217-80b5abf86f6f`
- **source:** onboarding
- **slug:** `marchi-hotel-carpi`
- **città:** Carpi
- **indirizzo:** Via Modena - Capri, 81, 41019 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marchi-hotel-carpi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9870436234916131452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marchi-hotel-carpi.it.html

### 8. Paraiso Madera Bed and Breakfast
- **id:** `ccb2bf13-3797-45a0-9087-1ab293d01f9c`
- **source:** onboarding
- **slug:** `paraiso-madera-bed-and-breakfast-castagnaro`
- **città:** Carpi
- **indirizzo:** Via Possessione, 37049 Carpi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paraiso-madera-bed-and-breakfast-castagnaro
- **sito:** http://www.paraisomadera.it/
- **Google Maps:** https://maps.google.com/?cid=8545350544680951815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paraiso-madera-bed-and-breakfast-castagnaro.it.html

### 9. Smart Hotel
- **id:** `d0760290-70b6-4d5a-8fee-40f2fb1707e4`
- **source:** onboarding
- **slug:** `smart-hotel-carpi`
- **città:** Carpi
- **indirizzo:** Via Cesare Battisti, 25, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-carpi
- **sito:** https://smarthotelemilia.it/
- **Google Maps:** https://maps.google.com/?cid=17257503733662729283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-carpi.it.html

### 10. Suite Cecilia
- **id:** `dac6002f-2f2d-4dd4-a2a2-063d57bfde1d`
- **source:** onboarding
- **slug:** `suite-cecilia-carpi`
- **città:** Carpi
- **indirizzo:** Corso Sandro Cabassi, 14 a, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-cecilia-carpi
- **sito:** http://suitececilia.it/
- **Google Maps:** https://maps.google.com/?cid=9859317189769351235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-cecilia-carpi.it.html

### 11. AN Hotel Dépendance Milano Melegnano
- **id:** `06876e41-08b2-477e-9a46-681bd1b266ec`
- **source:** onboarding
- **slug:** `an-hotel-dependance-milano-melegnano-carpiano`
- **città:** Carpiano
- **indirizzo:** Via Don Giuseppe Dossetti, 4 20074, 20074 Francolino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/an-hotel-dependance-milano-melegnano-carpiano
- **sito:** https://an-hotels.com/
- **Google Maps:** https://maps.google.com/?cid=7433965803665596338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/an-hotel-dependance-milano-melegnano-carpiano.it.html

### 12. AGRITURISMO TENUTA KYRIOS
- **id:** `42118161-7630-47cd-b90f-e2b237b172b9`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-kyrios-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** S.P. 147 Borgagne, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-kyrios-carpignano-salentino
- **sito:** http://www.tenutakyrios.it/
- **Google Maps:** https://maps.google.com/?cid=3388544534407107382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-kyrios-carpignano-salentino.it.html

### 13. Albergo Le Muse
- **id:** `f3ebc192-dd07-4d53-9b58-55d53a181256`
- **source:** onboarding
- **slug:** `albergo-le-muse-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Prov.le 212 carpignano sal.- cursi, km 0, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-le-muse-carpignano-salentino
- **sito:** http://www.hotellemuse.it/
- **Google Maps:** https://maps.google.com/?cid=13557209099694254911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-le-muse-carpignano-salentino.it.html

### 14. Calura Residence
- **id:** `200f0ae4-483d-4288-8b1d-9617e8defb35`
- **source:** onboarding
- **slug:** `calura-residence-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Via U. Foscolo, 92, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calura-residence-carpignano-salentino
- **sito:** http://www.caluraresidence.com/
- **Google Maps:** https://maps.google.com/?cid=9518640262903216032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calura-residence-carpignano-salentino.it.html

### 15. Corte dei Salentini B&B
- **id:** `53d58f5a-0d29-44d6-bfb0-87905b81bb5b`
- **source:** onboarding
- **slug:** `corte-dei-salentini-b-b-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Via Provinciale Martano - Otranto, 54, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-salentini-b-b-carpignano-salentino
- **sito:** http://www.cortedeisalentini.it/
- **Google Maps:** https://maps.google.com/?cid=10455257087017647054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-salentini-b-b-carpignano-salentino.it.html

### 16. Furnirussi Tenuta
- **id:** `e787277c-2892-4d2d-981b-d9201cc823db`
- **source:** onboarding
- **slug:** `furnirussi-tenuta-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Strada Comunale Scine 29, frazione di Carpignano Salentino LE IT, 73020 Serrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/furnirussi-tenuta-carpignano-salentino
- **sito:** http://www.furnirussi.com/
- **Google Maps:** https://maps.google.com/?cid=13626767078275891041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/furnirussi-tenuta-carpignano-salentino.it.html

### 17. Karpignàna Hotel
- **id:** `97564911-bfb0-42d4-bc78-b202f0113418`
- **source:** onboarding
- **slug:** `karpignana-hotel-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Corso Umberto, 6G, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/karpignana-hotel-carpignano-salentino
- **sito:** https://www.karpignanahotel.it/
- **Google Maps:** https://maps.google.com/?cid=18297531724533802738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/karpignana-hotel-carpignano-salentino.it.html

### 18. Mamma Assunta B&B
- **id:** `b3ed327c-5bc1-45cc-a393-66aa24cfd028`
- **source:** onboarding
- **slug:** `mamma-assunta-b-b-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Via Edmondo de Amicis, 46, 73026 Borgagne LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mamma-assunta-b-b-carpignano-salentino
- **sito:** https://beb.it/mammaassunta
- **Google Maps:** https://maps.google.com/?cid=5727605501963854969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mamma-assunta-b-b-carpignano-salentino.it.html

### 19. Masseria Giamarra
- **id:** `74a2b7fa-0e90-4beb-96f5-3051088f9156`
- **source:** onboarding
- **slug:** `masseria-giamarra-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Strada Provinciale 48 Martano-Otranto 130, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-giamarra-carpignano-salentino
- **sito:** http://www.masseriagiamarra.it/
- **Google Maps:** https://maps.google.com/?cid=5136414387516404253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-giamarra-carpignano-salentino.it.html

### 20. Masseria San Cosimo Agriresort
- **id:** `694953f5-86a0-4be4-98ce-8e745f9de598`
- **source:** onboarding
- **slug:** `masseria-san-cosimo-agriresort-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** contrada San Cosimo, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-san-cosimo-agriresort-carpignano-salentino
- **sito:** http://www.masseriasancosimo.it/
- **Google Maps:** https://maps.google.com/?cid=2921336735268850743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-san-cosimo-agriresort-carpignano-salentino.it.html

### 21. SALENTO GUESTHOUSE
- **id:** `61f708ba-7a26-452c-a50c-c4b6c888cfc1`
- **source:** onboarding
- **slug:** `salento-guesthouse-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Via Roma, 26, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salento-guesthouse-carpignano-salentino
- **sito:** http://www.salentoguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=13171234197321553097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salento-guesthouse-carpignano-salentino.it.html

### 22. Tenuta Mirabolano
- **id:** `dc4593f3-fc4d-4c70-bf35-22b59beeaaa8`
- **source:** onboarding
- **slug:** `tenuta-mirabolano-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Contrada Cornole, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-mirabolano-carpignano-salentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8112405318044697680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-mirabolano-carpignano-salentino.it.html

### 23. Vico Sant'Antonio
- **id:** `7113c231-907a-45a6-a4f9-022e24a50e64`
- **source:** onboarding
- **slug:** `vico-sant-antonio-carpignano-salentino`
- **città:** Carpignano Salentino
- **indirizzo:** Vico S. Antonio, 73020 Carpignano Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vico-sant-antonio-carpignano-salentino
- **sito:** http://www.vicosantantonio.it/
- **Google Maps:** https://maps.google.com/?cid=9070793469186155412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vico-sant-antonio-carpignano-salentino.it.html

### 24. Agriturismo La Biandrina
- **id:** `93f4cdc6-2487-42fd-81cc-ce5aa70c6131`
- **source:** onboarding
- **slug:** `agriturismo-la-biandrina-arborio`
- **città:** Carpignano Sesia
- **indirizzo:** Via Cascina Massara, 1, 28064 Carpignano Sesia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-biandrina-arborio
- **sito:** https://www.labiandrina.it/
- **Google Maps:** https://maps.google.com/?cid=13587716205862269279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-biandrina-arborio.it.html

### 25. La Sesia Beauty Vice
- **id:** `39f47166-8d1b-4eea-a6f0-5b5354c984c0`
- **source:** onboarding
- **slug:** `la-sesia-beauty-vice-carpignano-sesia`
- **città:** Carpignano Sesia
- **indirizzo:** Via Torino, 37, 28064 Carpignano Sesia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sesia-beauty-vice-carpignano-sesia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16259727982449117385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sesia-beauty-vice-carpignano-sesia.it.html

### 26. La Sesia Hotel Srl
- **id:** `4a8066de-b5a0-4ad9-8aad-748f03e2ca71`
- **source:** onboarding
- **slug:** `la-sesia-hotel-srl-carpignano-sesia`
- **città:** Carpignano Sesia
- **indirizzo:** Via Torino, 37, 28064 Carpignano Sesia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sesia-hotel-srl-carpignano-sesia
- **sito:** http://www.lasesiahotel.it/
- **Google Maps:** https://maps.google.com/?cid=1539285050938540812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sesia-hotel-srl-carpignano-sesia.it.html

### 27. Albergo Ristorante Marola
- **id:** `2cc07e15-34c0-4c8f-862d-66bd269293df`
- **source:** onboarding
- **slug:** `albergo-ristorante-marola-carpineti`
- **città:** Carpineti
- **indirizzo:** di, Viale Bismantova, 2, 42033 Marola RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-marola-carpineti
- **sito:** https://albergo-ristorante-marola.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=8163735092829414965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-marola-carpineti.it.html

### 28. B&B Villa Rossana
- **id:** `220b8d72-0c2e-4ae4-8331-b12cb6f2788f`
- **source:** onboarding
- **slug:** `b-b-villa-rossana-carpineti`
- **città:** Carpineti
- **indirizzo:** Via Monchio di Mulazzano, 6, 43037 Lesignano de' Bagni PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-rossana-carpineti
- **sito:** http://b-b-villa-rossana.com.es/
- **Google Maps:** https://maps.google.com/?cid=18271621317396591339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-rossana-carpineti.it.html

### 29. Camere del Castello Carpineti
- **id:** `024add42-ed72-4060-b744-7803c885004e`
- **source:** onboarding
- **slug:** `camere-del-castello-carpineti-carpineti`
- **città:** Carpineti
- **indirizzo:** Via Castello delle Carpinete, 26, 42033 Carpineti RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-del-castello-carpineti-carpineti
- **sito:** http://www.castellodellecarpinete.it/
- **Google Maps:** https://maps.google.com/?cid=18204377229392206026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-del-castello-carpineti-carpineti.it.html

### 30. Hotel Matilde
- **id:** `0033c9bf-10c2-4848-ac28-c814d4ddfe30`
- **source:** onboarding
- **slug:** `hotel-matilde-carpineti`
- **città:** Carpineti
- **indirizzo:** Piazza del Tricolore, 3, 42033 Carpineti RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-matilde-carpineti
- **sito:** http://www.residencehotelmatilde.it/
- **Google Maps:** https://maps.google.com/?cid=4726127035518222404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-matilde-carpineti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
