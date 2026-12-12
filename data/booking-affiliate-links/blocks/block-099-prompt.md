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

## Batch 099 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Locanda Stella
- **id:** `fdeeab5c-ebc7-4ed9-b781-2fc1c990ea46`
- **source:** onboarding
- **slug:** `b-b-locanda-stella-asiago`
- **città:** Asiago
- **indirizzo:** Piazza S. Giovanni, 10, 36010 Camporovere VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-stella-asiago
- **sito:** https://www.locandaallastella.com/camere.html
- **Google Maps:** https://maps.google.com/?cid=15398263114143617437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-stella-asiago.it.html

### 2. Hotel Alpi
- **id:** `42278813-5eee-4102-9b51-a9535734f13c`
- **source:** onboarding
- **slug:** `hotel-alpi-asiago`
- **città:** Asiago
- **indirizzo:** Corso IV Novembre, 6/8, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpi-asiago
- **sito:** http://www.hotelalpiasiago.it/
- **Google Maps:** https://maps.google.com/?cid=3599392734680553391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpi-asiago.it.html

### 3. Hotel Croce Bianca
- **id:** `6744773b-d9d7-40a9-9f2d-e81386cdf0fc`
- **source:** onboarding
- **slug:** `hotel-croce-bianca-asiago`
- **città:** Asiago
- **indirizzo:** Corso IV Novembre, 30, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-croce-bianca-asiago
- **sito:** http://www.hotelcrocebianca.it/
- **Google Maps:** https://maps.google.com/?cid=7131373552198941075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-croce-bianca-asiago.it.html

### 4. Hotel Europa Residence
- **id:** `0af62b4a-60b5-4dd5-a70e-ad57e31ddb6a`
- **source:** onboarding
- **slug:** `hotel-europa-residence-asiago`
- **città:** Asiago
- **indirizzo:** Corso IV Novembre, 65, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-residence-asiago
- **sito:** https://www.hoteleuroparesidence.it/
- **Google Maps:** https://maps.google.com/?cid=14257448425948929813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-residence-asiago.it.html

### 5. Hotel Milano
- **id:** `931276d6-e046-4d31-a715-91d742b11e41`
- **source:** onboarding
- **slug:** `hotel-milano-asiago`
- **città:** Asiago
- **indirizzo:** Via Brigata Liguria, 15, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-asiago
- **sito:** http://www.albergomilano.com/
- **Google Maps:** https://maps.google.com/?cid=3389764763223809918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-asiago.it.html

### 6. Hotel Paradiso
- **id:** `812edb87-719d-47ed-9ad7-35bca988ec97`
- **source:** onboarding
- **slug:** `hotel-paradiso-asiago`
- **città:** Asiago
- **indirizzo:** Via Monte Val Bella, 33, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-asiago
- **sito:** https://www.hotelparadisoasiago.it/
- **Google Maps:** https://maps.google.com/?cid=5809392000231682270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-asiago.it.html

### 7. La Locanda
- **id:** `c7d53f42-df3b-4d2a-9c59-c81e3ab6f010`
- **source:** onboarding
- **slug:** `la-locanda-asiago`
- **città:** Asiago
- **indirizzo:** Via Monte Val Bella, 31, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-asiago
- **sito:** https://www.lalocandasiago.com/
- **Google Maps:** https://maps.google.com/?cid=4130409928035535977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-asiago.it.html

### 8. Villa Bonomo Charme Hotel
- **id:** `4f40cfa2-e549-4f0d-a596-c985a44873d8`
- **source:** onboarding
- **slug:** `villa-bonomo-charme-hotel-asiago`
- **città:** Asiago
- **indirizzo:** Via Pennar, 322, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bonomo-charme-hotel-asiago
- **sito:** http://www.hotelvillabonomo.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=9391790089294555489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bonomo-charme-hotel-asiago.it.html

### 9. Wellness & Relax Hotel Erica
- **id:** `a033b39d-29af-4261-b8e7-33cc9e734f54`
- **source:** onboarding
- **slug:** `wellness-relax-hotel-erica-asiago`
- **città:** Asiago
- **indirizzo:** Viale G. Garibaldi, 55, 36012 Asiago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wellness-relax-hotel-erica-asiago
- **sito:** http://www.relaxhotelasiago.it/
- **Google Maps:** https://maps.google.com/?cid=16559981819308501270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wellness-relax-hotel-erica-asiago.it.html

### 10. Quari Hotel Restaurant & Pizza
- **id:** `391e60c3-4877-47a4-815a-050556b1db7a`
- **source:** onboarding
- **slug:** `quari-hotel-restaurant-pizza-asigliano-veneto`
- **città:** Asigliano Veneto
- **indirizzo:** Via Quari Destra, 3, 37044 Quari Destra VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quari-hotel-restaurant-pizza-asigliano-veneto
- **sito:** http://www.albergoquari.it/
- **Google Maps:** https://maps.google.com/?cid=9244018789716213333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quari-hotel-restaurant-pizza-asigliano-veneto.it.html

### 11. AMY B&B Casetta di Charme
- **id:** `dfc571eb-2a67-4ea8-a239-47ca5283f27d`
- **source:** onboarding
- **slug:** `amy-b-b-casetta-di-charme-albano-vercellese`
- **città:** Asigliano Vercellese
- **indirizzo:** Via Guglielmo Marconi, 30, 13032 Asigliano Vercellese VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amy-b-b-casetta-di-charme-albano-vercellese
- **sito:** http://www.amycasettadicharme.com/
- **Google Maps:** https://maps.google.com/?cid=5296850801951927259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amy-b-b-casetta-di-charme-albano-vercellese.it.html

### 12. B&B Gaietta
- **id:** `ab6d134f-766b-416e-ae54-c0d9675914ab`
- **source:** onboarding
- **slug:** `b-b-gaietta-asigliano-vercellese`
- **città:** Asigliano Vercellese
- **indirizzo:** Via Boschetti, 3, 15040 Frassineto Po AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gaietta-asigliano-vercellese
- **sito:** https://francescarecommends.eu/gaietta-italy
- **Google Maps:** https://maps.google.com/?cid=9274567312174757195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gaietta-asigliano-vercellese.it.html

### 13. Tenuta del Vecchio Mulino
- **id:** `8dff94c6-eee9-43e5-9d26-01fba4c0654f`
- **source:** onboarding
- **slug:** `tenuta-del-vecchio-mulino-asigliano-vercellese`
- **città:** Asigliano Vercellese
- **indirizzo:** Via Roma, 119, 13010 Motta de' Conti VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-del-vecchio-mulino-asigliano-vercellese
- **sito:** https://www.tenutadelvecchiomulino.net/
- **Google Maps:** https://maps.google.com/?cid=3195770350091234304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-del-vecchio-mulino-asigliano-vercellese.it.html

### 14. Agriturismo Corte Fattori
- **id:** `52c7992f-98db-468d-8670-7a99487964b6`
- **source:** onboarding
- **slug:** `agriturismo-corte-fattori-asola`
- **città:** Asola
- **indirizzo:** Via Moscatello, 129, 46040 Castellaro Lagusello MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-fattori-asola
- **sito:** http://www.cortefattori.it/
- **Google Maps:** https://maps.google.com/?cid=2908211551664292591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-fattori-asola.it.html

### 15. Agriturismo Scannaporco
- **id:** `8fac018b-dc8c-4dbc-a9b6-993f220cc1a8`
- **source:** onboarding
- **slug:** `agriturismo-scannaporco-asola`
- **città:** Asola
- **indirizzo:** Via Cervo, 2c, 46040 Scannaporco MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-scannaporco-asola
- **sito:** http://agriturismoscannaporco.com/
- **Google Maps:** https://maps.google.com/?cid=4773398035298209427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-scannaporco-asola.it.html

### 16. B&B CASCINA SAGRESTIA - Premium Quality Bed and Breakfast
- **id:** `c76940d1-f38f-4096-89a3-1a4af98587ef`
- **source:** onboarding
- **slug:** `b-b-cascina-sagrestia-premium-quality-bed-and-br-casalmoro`
- **città:** Asola
- **indirizzo:** Via Brescia, 120, 46041 Asola MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-sagrestia-premium-quality-bed-and-br-casalmoro
- **sito:** http://cascina-sagrestia-premium-quality-bed-and-breakfast.org.es/
- **Google Maps:** https://maps.google.com/?cid=567996216217154725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-sagrestia-premium-quality-bed-and-br-casalmoro.it.html

### 17. Guest House Località Sorbara
- **id:** `192d2cb4-5b31-419d-9c84-84b1e1e79dfb`
- **source:** onboarding
- **slug:** `guest-house-localita-sorbara-casalromano`
- **città:** Asola
- **indirizzo:** Str. Canneto-Asola, 3, 46041 Asola MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-localita-sorbara-casalromano
- **sito:** https://www.localitasorbara.com/
- **Google Maps:** https://maps.google.com/?cid=14083874419725489472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-localita-sorbara-casalromano.it.html

### 18. Hospitale I Mori
- **id:** `b4231ee7-be98-448d-b1a9-4885bd7a23c5`
- **source:** onboarding
- **slug:** `hospitale-i-mori-casalromano`
- **città:** Asola
- **indirizzo:** Località, Str. per Sorbara, 33, 46041 Asola MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hospitale-i-mori-casalromano
- **sito:** http://www.hospitaleimori.it/pages/home.html
- **Google Maps:** https://maps.google.com/?cid=5884008498795530272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hospitale-i-mori-casalromano.it.html

### 19. Hotel Ristorante Nuvole
- **id:** `3ccae347-b1f9-4875-a4e1-f695c1d82ae4`
- **source:** onboarding
- **slug:** `hotel-ristorante-nuvole-asola`
- **città:** Asola
- **indirizzo:** SP87, 26042 Vidiceto CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-nuvole-asola
- **sito:** https://www.hotelnuvole.it/
- **Google Maps:** https://maps.google.com/?cid=14506237039970847369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-nuvole-asola.it.html

### 20. Les Suites
- **id:** `47a91faa-244b-4c4e-be25-7f99b991583b`
- **source:** onboarding
- **slug:** `les-suites-acquafredda`
- **città:** Asola
- **indirizzo:** Via Adami, 37, 46041 Asola MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-suites-acquafredda
- **sito:** http://www.lessuitesasola.it/
- **Google Maps:** https://maps.google.com/?cid=12438822204739666520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-suites-acquafredda.it.html

### 21. Al Reparo
- **id:** `59bce3ad-8cbd-4763-8009-f2bd6da3c223`
- **source:** onboarding
- **slug:** `al-reparo-asolo`
- **città:** Asolo
- **indirizzo:** Via Rive, 31, 31040 Onigo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-reparo-asolo
- **sito:** http://www.alreparo.it/
- **Google Maps:** https://maps.google.com/?cid=11447543147371204884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-reparo-asolo.it.html

### 22. B&B ANTICO MAGLIO
- **id:** `7f8f7f0c-ebaf-4bd0-8269-4ea65b3f2e22`
- **source:** onboarding
- **slug:** `b-b-antico-maglio-asolo`
- **città:** Asolo
- **indirizzo:** Via Foresto di Pagnano, 40/A, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-maglio-asolo
- **sito:** http://www.anticomaglio.it/
- **Google Maps:** https://maps.google.com/?cid=17024135100905076350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-maglio-asolo.it.html

### 23. B&B Asolo Casa Pagnano
- **id:** `89e915aa-ace5-48e8-ad87-19eeaa5b7679`
- **source:** onboarding
- **slug:** `b-b-asolo-casa-pagnano-asolo`
- **città:** Asolo
- **indirizzo:** Via Vallorgana, 22, 31011 Pagnano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-asolo-casa-pagnano-asolo
- **sito:** https://www.casapagnano.com/
- **Google Maps:** https://maps.google.com/?cid=3759928844699663486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-asolo-casa-pagnano-asolo.it.html

### 24. B&B Casasolana
- **id:** `09513bf9-8189-4a31-bf6f-55f4ef923062`
- **source:** onboarding
- **slug:** `b-b-casasolana-asolo`
- **città:** Asolo
- **indirizzo:** Via Sottocastello, 18, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casasolana-asolo
- **sito:** http://www.casasolana.it/
- **Google Maps:** https://maps.google.com/?cid=1695020810946823411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casasolana-asolo.it.html

### 25. B&B Cinzia
- **id:** `452d93f1-e3bc-4957-b5a3-8574a0386d60`
- **source:** onboarding
- **slug:** `b-b-cinzia-asolo`
- **città:** Asolo
- **indirizzo:** Via dei Tartari, 17, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cinzia-asolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9721987316485374481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cinzia-asolo.it.html

### 26. B&B Do None
- **id:** `12ac876c-a12d-4c84-9cee-0ae1372ec2b2`
- **source:** onboarding
- **slug:** `b-b-do-none-asolo`
- **città:** Asolo
- **indirizzo:** Via Calò, 26, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-do-none-asolo
- **sito:** http://donone.it/
- **Google Maps:** https://maps.google.com/?cid=12032824205210523248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-do-none-asolo.it.html

### 27. B&B SWEET DREAMS
- **id:** `c23f14cd-0fe8-4ef7-8183-26c0a2c079ce`
- **source:** onboarding
- **slug:** `b-b-sweet-dreams-asolo`
- **città:** Asolo
- **indirizzo:** Via Rù, 6, 31010 Fonte Alto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sweet-dreams-asolo
- **sito:** https://www.bbsweetdreams.it/
- **Google Maps:** https://maps.google.com/?cid=7558663009415688791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sweet-dreams-asolo.it.html

### 28. Barone d'Asolo Country House Bed Breakfast Ristorazione
- **id:** `69bd841f-5c44-4a94-9581-4cf1ee9dc5fa`
- **source:** onboarding
- **slug:** `barone-d-asolo-country-house-bed-breakfast-risto-asolo`
- **città:** Asolo
- **indirizzo:** Via Gasparona, 11, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barone-d-asolo-country-house-bed-breakfast-risto-asolo
- **sito:** http://www.baroneasolo.it/
- **Google Maps:** https://maps.google.com/?cid=11118031076841796383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barone-d-asolo-country-house-bed-breakfast-risto-asolo.it.html

### 29. Cà Cinel Asolo B&B
- **id:** `23bf0344-3e41-491c-a569-728ba8ac0167`
- **source:** onboarding
- **slug:** `ca-cinel-asolo-b-b-asolo`
- **città:** Asolo
- **indirizzo:** Via Mestre, 9, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-cinel-asolo-b-b-asolo
- **sito:** http://cacinel.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=6213609495192713607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-cinel-asolo-b-b-asolo.it.html

### 30. Hotel Asolo
- **id:** `9d9c5572-e6b6-4bb6-a8d0-594c5f39897a`
- **source:** onboarding
- **slug:** `hotel-asolo-asolo`
- **città:** Asolo
- **indirizzo:** Via Castellana, 9, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-asolo-asolo
- **sito:** http://www.hotel-asolo.com/
- **Google Maps:** https://maps.google.com/?cid=7233550460496347343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-asolo-asolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
