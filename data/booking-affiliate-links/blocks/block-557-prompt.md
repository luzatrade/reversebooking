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

## Batch 557 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ristorante Al Botto
- **id:** `27f52b95-030f-435c-b19e-6dbb9ed5c27c`
- **source:** onboarding
- **slug:** `ristorante-al-botto-roncola`
- **città:** Roncola
- **indirizzo:** Via S. Bernardo, 10, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-al-botto-roncola
- **sito:** https://www.albotto.it/
- **Google Maps:** https://maps.google.com/?cid=6632124021788462004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-al-botto-roncola.it.html

### 2. Roncola 2021
- **id:** `5616971c-cc12-4856-a859-735d97d6e2a3`
- **source:** onboarding
- **slug:** `roncola-2021-roncola`
- **città:** Roncola
- **indirizzo:** Via Portola, 27, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roncola-2021-roncola
- **sito:** http://www.roncola2021.it/
- **Google Maps:** https://maps.google.com/?cid=778364150785624367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roncola-2021-roncola.it.html

### 3. HOTEL RISTORANTE PIZZERIA MARTINELLI
- **id:** `0480fef8-8e57-47ac-a72e-0c19b52a24ba`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-martinelli-ronzo-chienis`
- **città:** Ronzo-Chienis
- **indirizzo:** Via del Càr, 4, 38060 Ronzo-Chienis TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-martinelli-ronzo-chienis
- **sito:** http://www.hotelmartinelli.it/
- **Google Maps:** https://maps.google.com/?cid=17552534340846010421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-martinelli-ronzo-chienis.it.html

### 4. Hotel Regina del Bosco - Storica Residenza di Caccia dell'Imperatore Francesco Giuseppe e Sissi
- **id:** `80433b00-c535-466c-afba-f9f172f9e02c`
- **source:** onboarding
- **slug:** `hotel-regina-del-bosco-storica-residenza-di-cacc-ronzone`
- **città:** Ronzone
- **indirizzo:** Via Mendola, 48, 38010 Ronzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-del-bosco-storica-residenza-di-cacc-ronzone
- **sito:** https://www.reginadelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=15998497741484083815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-del-bosco-storica-residenza-di-cacc-ronzone.it.html

### 5. Hotel Villa Argentina Ronzone
- **id:** `3fa84cf5-5fa1-4061-88e8-de2cb5cd90d1`
- **source:** onboarding
- **slug:** `hotel-villa-argentina-ronzone-ronzone`
- **città:** Ronzone
- **indirizzo:** Via Mendola, 42, 38010 Ronzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-argentina-ronzone-ronzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8190777646502990063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-argentina-ronzone-ronzone.it.html

### 6. Stella delle Alpi Wellness & Resort
- **id:** `60e0c5ef-8c7e-4338-a6e8-cd8390258394`
- **source:** onboarding
- **slug:** `stella-delle-alpi-wellness-resort-ronzone`
- **città:** Ronzone
- **indirizzo:** Via Mendola, 41, 38010 Ronzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-delle-alpi-wellness-resort-ronzone
- **sito:** http://www.stelladellealpi.it/
- **Google Maps:** https://maps.google.com/?cid=15864559452288575296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-delle-alpi-wellness-resort-ronzone.it.html

### 7. Villa Orso Grigio
- **id:** `0ac0b4f1-f309-4578-b11c-f004a0fb3a64`
- **source:** onboarding
- **slug:** `villa-orso-grigio-ronzone`
- **città:** Ronzone
- **indirizzo:** Via Regole, 12, 38011 Ronzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-orso-grigio-ronzone
- **sito:** http://www.orsogrigio.it/
- **Google Maps:** https://maps.google.com/?cid=6026965705354214474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-orso-grigio-ronzone.it.html

### 8. Affittacamere posto tappa casa Zola
- **id:** `056b45e1-f0c8-4f59-912e-01ca15e80068`
- **source:** onboarding
- **slug:** `affittacamere-posto-tappa-casa-zola-carisio`
- **città:** Roppolo
- **indirizzo:** Via G. Massa, 15, 13883 Roppolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-posto-tappa-casa-zola-carisio
- **sito:** https://www.viefrancigene.org/it/resource/accomodation/vf08-10-roppolo-affittacamere-posto-tappa-casa-zola/
- **Google Maps:** https://maps.google.com/?cid=5948758435064278277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-posto-tappa-casa-zola-carisio.it.html

### 9. Agriturismo tra Serra e Lago
- **id:** `ff4acebd-bf0b-431e-9512-533a76436250`
- **source:** onboarding
- **slug:** `agriturismo-tra-serra-e-lago-albiano-d-ivrea`
- **città:** Roppolo
- **indirizzo:** Via Morzano, 31, 13883 Roppolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tra-serra-e-lago-albiano-d-ivrea
- **sito:** http://www.traserraelago.it/
- **Google Maps:** https://maps.google.com/?cid=15249937583569945183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tra-serra-e-lago-albiano-d-ivrea.it.html

### 10. b&b Le Lune
- **id:** `ffbd1563-7cca-4133-a3a3-e8112099ad16`
- **source:** onboarding
- **slug:** `b-b-le-lune-alice-castello`
- **città:** Roppolo
- **indirizzo:** Via Cavaglià, 2, 13883 Roppolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-lune-alice-castello
- **sito:** http://www.bblelune.eu/bb
- **Google Maps:** https://maps.google.com/?cid=13923896008403733680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-lune-alice-castello.it.html

### 11. Casa del Movimento Lento
- **id:** `9f731b7e-0838-481d-b4d2-f84cd9aa0ae3`
- **source:** onboarding
- **slug:** `casa-del-movimento-lento-bianz`
- **città:** Roppolo
- **indirizzo:** Via al Castello, 8, 13883 Roppolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-movimento-lento-bianz
- **sito:** http://www.casadelmovimentolento.it/
- **Google Maps:** https://maps.google.com/?cid=7760269266423329909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-movimento-lento-bianz.it.html

### 12. Tenuta Variselle Roppolo
- **id:** `732ece41-e94f-4683-b0e7-06e1cbd02f41`
- **source:** onboarding
- **slug:** `tenuta-variselle-roppolo-borgo-d-ale`
- **città:** Roppolo
- **indirizzo:** Via Roma, 19, 13883 Roppolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-variselle-roppolo-borgo-d-ale
- **sito:** http://www.tenutavariselle.it/
- **Google Maps:** https://maps.google.com/?cid=17107113645361555143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-variselle-roppolo-borgo-d-ale.it.html

### 13. BeB Cascina Mentirone
- **id:** `9d85ccd9-aacd-49ab-9ede-1fdd520a0d89`
- **source:** onboarding
- **slug:** `beb-cascina-mentirone-rosate`
- **città:** Rosate
- **indirizzo:** Cascina Mentirone, 20088 Rosate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-cascina-mentirone-rosate
- **sito:** https://bbranchmentirone.com/
- **Google Maps:** https://maps.google.com/?cid=9720350335904008046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-cascina-mentirone-rosate.it.html

### 14. CASALE DEL SOLE
- **id:** `6621868f-9f08-4ce0-96ca-2f6440ee7ad8`
- **source:** onboarding
- **slug:** `casale-del-sole-casalincontrada`
- **città:** Rosciano
- **indirizzo:** Contrada Piano di Coccia, 26, 65020 Rosciano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-del-sole-casalincontrada
- **sito:** https://casale.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=16822295337862610032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-del-sole-casalincontrada.it.html

### 15. Affittacamere Delle Rose
- **id:** `e173281f-ebca-4d2b-90fd-627fbaea3c4e`
- **source:** onboarding
- **slug:** `affittacamere-delle-rose-roseto-capo-spulico`
- **città:** Roseto Capo Spulico
- **indirizzo:** Via Crotone, 22, 87070 Roseto Capo Spulico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-delle-rose-roseto-capo-spulico
- **sito:** https://www.affittacamere-delle-rose.it/
- **Google Maps:** https://maps.google.com/?cid=274185999384858739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-delle-rose-roseto-capo-spulico.it.html

### 16. B&B La Piazzetta
- **id:** `bdae7c2f-c6b7-4954-b6f8-1fcdf23e0a55`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-roseto-capo-spulico`
- **città:** Roseto Capo Spulico
- **indirizzo:** Via delle Rose, 23, 87070 Roseto Capo Spulico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-roseto-capo-spulico
- **sito:** http://www.lapiazzettaroseto.it/
- **Google Maps:** https://maps.google.com/?cid=5501137320807783893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-roseto-capo-spulico.it.html

### 17. B&B Roseto Mare
- **id:** `498cc87d-af18-4419-93b3-6e9f21a0a509`
- **source:** onboarding
- **slug:** `b-b-roseto-mare-roseto-capo-spulico`
- **città:** Roseto Capo Spulico
- **indirizzo:** Via Ellade, 7a, 87070 Roseto Capo Spulico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-roseto-mare-roseto-capo-spulico
- **sito:** http://www.bebrosetomare.it/
- **Google Maps:** https://maps.google.com/?cid=11978331444561493873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-roseto-mare-roseto-capo-spulico.it.html

### 18. Cala dei Saraceni
- **id:** `dcb84e83-58c4-4e79-970c-f8d2461bb361`
- **source:** onboarding
- **slug:** `cala-dei-saraceni-roseto-capo-spulico`
- **città:** Roseto Capo Spulico
- **indirizzo:** CONTRADA, Via Piano Marina, 87070 Roseto Capo Spulico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cala-dei-saraceni-roseto-capo-spulico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9744265761248552678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cala-dei-saraceni-roseto-capo-spulico.it.html

### 19. Relais Capo Spulico - Beach & SPA
- **id:** `43bf6977-0f0e-4c92-ae0b-911efa764ce6`
- **source:** onboarding
- **slug:** `relais-capo-spulico-beach-spa-roseto-capo-spulico`
- **città:** Roseto Capo Spulico
- **indirizzo:** Via Piano Marina, 87070 Roseto Capo Spulico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-capo-spulico-beach-spa-roseto-capo-spulico
- **sito:** https://www.relaiscapospulico.it/
- **Google Maps:** https://maps.google.com/?cid=4138219674661821667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-capo-spulico-beach-spa-roseto-capo-spulico.it.html

### 20. B&B TIO PEPE 1
- **id:** `b57f5367-07f4-45c5-bcb9-10339a70d55a`
- **source:** onboarding
- **slug:** `b-b-tio-pepe-1-roseto-degli-abruzzi`
- **città:** Roseto degli Abruzzi
- **indirizzo:** Via Grecia, 4, 64026 Roseto degli Abruzzi TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tio-pepe-1-roseto-degli-abruzzi
- **sito:** http://tiopeperoseto.it/
- **Google Maps:** https://maps.google.com/?cid=12637401452168381601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tio-pepe-1-roseto-degli-abruzzi.it.html

### 21. Affittacamere Da Nonna Elisa
- **id:** `4baa1ccd-c882-412b-b0ec-e4c51235ea61`
- **source:** onboarding
- **slug:** `affittacamere-da-nonna-elisa-roseto-valfortore`
- **città:** Roseto Valfortore
- **indirizzo:** Via Piazza Vecchia, 65, 71039 Roseto Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-da-nonna-elisa-roseto-valfortore
- **sito:** http://danonnaelisa.it/
- **Google Maps:** https://maps.google.com/?cid=3833049383148677027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-da-nonna-elisa-roseto-valfortore.it.html

### 22. Albergo Miravalle
- **id:** `bc930788-5b82-476e-ba07-edbaf71279a3`
- **source:** onboarding
- **slug:** `albergo-miravalle-roseto-valfortore`
- **città:** Roseto Valfortore
- **indirizzo:** Contrada Ciampoli, 1, 71039 Roseto Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miravalle-roseto-valfortore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5078597257851397833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miravalle-roseto-valfortore.it.html

### 23. B&B Il Giardino Nascosto
- **id:** `f40974c8-b0b5-4f98-a97f-9fa305ace1e5`
- **source:** onboarding
- **slug:** `b-b-il-giardino-nascosto-baselice`
- **città:** Roseto Valfortore
- **indirizzo:** Via Colonnello Lorenzo D'Avanzo, 13, 71039 Roseto Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-nascosto-baselice
- **sito:** https://www.ilgiardinonascostoroseto.com/
- **Google Maps:** https://maps.google.com/?cid=3960679157860834114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-nascosto-baselice.it.html

### 24. Il Viandante Bed & Breakfast
- **id:** `7f6f6992-608f-436f-9185-a7a2cc64f1d6`
- **source:** onboarding
- **slug:** `il-viandante-bed-breakfast-roseto-valfortore`
- **città:** Roseto Valfortore
- **indirizzo:** Via Colonnello Lorenzo D'Avanzo, 122, 71039 Roseto Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-viandante-bed-breakfast-roseto-valfortore
- **sito:** https://piscinaimulinirosetovalfortore.wordpress.com/il-viandante-bed-and-breakfast/
- **Google Maps:** https://maps.google.com/?cid=9514599870004492098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-viandante-bed-breakfast-roseto-valfortore.it.html

### 25. Hotel Elba
- **id:** `61e9569a-7d68-440f-b259-99916b58f424`
- **source:** onboarding
- **slug:** `hotel-elba-rosignano-marittimo`
- **città:** Rosignano Marittimo
- **indirizzo:** Via Vecchia Aurelia, 301, 57016 Rosignano Marittimo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elba-rosignano-marittimo
- **sito:** http://www.elbahotel.net/
- **Google Maps:** https://maps.google.com/?cid=9413237537265554287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elba-rosignano-marittimo.it.html

### 26. Bed & Breakfast L'Infernot
- **id:** `a2a76a13-5d3d-4824-8414-c00e0ddd44de`
- **source:** onboarding
- **slug:** `bed-breakfast-l-infernot-breme`
- **città:** Rosignano Monferrato
- **indirizzo:** Strada Madonna delle Grazie, 4, 15030 Rosignano Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-l-infernot-breme
- **sito:** http://www.linfernot.it/
- **Google Maps:** https://maps.google.com/?cid=13114507350682979383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-l-infernot-breme.it.html

### 27. Cascina Manu
- **id:** `b9c5ff00-c420-4943-9d3d-445bfd942a77`
- **source:** onboarding
- **slug:** `cascina-manu-rosignano-monferrato`
- **città:** Rosignano Monferrato
- **indirizzo:** Varenghino e Buscarolo, 84, 15030 Rosignano Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-manu-rosignano-monferrato
- **sito:** https://cascina-manu.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=725288900318344307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-manu-rosignano-monferrato.it.html

### 28. Albergaria
- **id:** `3a9db016-1381-40d0-b354-7e0ce66e1dc0`
- **source:** onboarding
- **slug:** `albergaria-carmignano-di-brenta`
- **città:** Rossano Veneto
- **indirizzo:** Via Salute, 72/D, 36028 Rossano Veneto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergaria-carmignano-di-brenta
- **sito:** https://www.albergaria.it/
- **Google Maps:** https://maps.google.com/?cid=1460106262056871512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergaria-carmignano-di-brenta.it.html

### 29. B&B La Curandera
- **id:** `1e4b3ce2-cc47-4255-a430-72573d8f208a`
- **source:** onboarding
- **slug:** `b-b-la-curandera-rosta`
- **città:** Rosta
- **indirizzo:** Piazza S. Michele, 1, 10090 Rosta TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-curandera-rosta
- **sito:** http://www.lacurandera-bb.it/
- **Google Maps:** https://maps.google.com/?cid=7799661716361908388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-curandera-rosta.it.html

### 30. Hotel Des Alpes
- **id:** `33b78bc5-fa70-45e0-b3f2-4c7c1c30075c`
- **source:** onboarding
- **slug:** `hotel-des-alpes-rosta`
- **città:** Rosta
- **indirizzo:** Corso Moncenisio, 55, 10090 Rosta TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-alpes-rosta
- **sito:** http://www.hoteldesalpes.com/
- **Google Maps:** https://maps.google.com/?cid=15107720825361279629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-alpes-rosta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
