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

## Batch 348 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antica Acropoli Locazione Turistica Centuripe
- **id:** `935172ba-905c-46aa-ae96-ef622c4b6a01`
- **source:** onboarding
- **slug:** `antica-acropoli-locazione-turistica-centuripe-centuripe`
- **città:** Centuripe
- **indirizzo:** Piazza Lanuvio, 23, 94010 Centuripe EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-acropoli-locazione-turistica-centuripe-centuripe
- **sito:** http://www.anticacropoli.com/
- **Google Maps:** https://maps.google.com/?cid=4507035084542294512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-acropoli-locazione-turistica-centuripe-centuripe.it.html

### 2. Borgo Ginuga
- **id:** `9719eb06-b550-4805-8217-4eeb8ea9bd1d`
- **source:** onboarding
- **slug:** `borgo-ginuga-centuripe`
- **città:** Centuripe
- **indirizzo:** c.da coco, 94010 Centuripe EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-ginuga-centuripe
- **sito:** http://borgo-ginuga.com.es/
- **Google Maps:** https://maps.google.com/?cid=5359212048371305230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-ginuga-centuripe.it.html

### 3. Kento Resort
- **id:** `224e019b-0bad-41d6-88de-30a86ae753ac`
- **source:** onboarding
- **slug:** `kento-resort-centuripe`
- **città:** Centuripe
- **indirizzo:** Contrada Tagliacasse, SN, 94010 Centuripe EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kento-resort-centuripe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18319490920641897083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kento-resort-centuripe.it.html

### 4. B&B Villa Angela Vallemare
- **id:** `fe5c0be5-a9a1-4bd5-bcee-16415a2587ea`
- **source:** onboarding
- **slug:** `b-b-villa-angela-vallemare-bucchianico`
- **città:** Cepagatti
- **indirizzo:** 65012 Cepagatti PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-angela-vallemare-bucchianico
- **sito:** http://villa-angela-vallemare.com.es/
- **Google Maps:** https://maps.google.com/?cid=18075557181519208406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-angela-vallemare-bucchianico.it.html

### 5. Mondo d'Oro
- **id:** `3fd40b90-96af-4624-a7d3-522fe7324b92`
- **source:** onboarding
- **slug:** `mondo-d-oro-alto-sermenza`
- **città:** Ceppo Morelli
- **indirizzo:** Via Martino Trabucati, 11, 28875 Ceppo Morelli VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mondo-d-oro-alto-sermenza
- **sito:** http://www.hotelmondodoro.com/
- **Google Maps:** https://maps.google.com/?cid=16862506495695507620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mondo-d-oro-alto-sermenza.it.html

### 6. "Agriturismo Ciociaro il Colle" Hotel Ristorante
- **id:** `a87f9606-41bc-4219-a8e4-3303991c5281`
- **source:** onboarding
- **slug:** `agriturismo-ciociaro-il-colle-hotel-ristorante-ceprano`
- **città:** Ceprano
- **indirizzo:** Via Cese, 13, 03024 Ceprano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ciociaro-il-colle-hotel-ristorante-ceprano
- **sito:** https://www.agriturismociociaroilcolle.it/
- **Google Maps:** https://maps.google.com/?cid=10948764407221226272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ciociaro-il-colle-hotel-ristorante-ceprano.it.html

### 7. EDELWINE
- **id:** `710940bb-ee1a-41a0-9047-5331a3160f08`
- **source:** onboarding
- **slug:** `edelwine-ceprano`
- **città:** Ceprano
- **indirizzo:** P.zza Martiri di Via Fani, 34A, 03024 Ceprano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edelwine-ceprano
- **sito:** https://www.booking.com/Share-pgBivlS
- **Google Maps:** https://maps.google.com/?cid=8240602500270229561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edelwine-ceprano.it.html

### 8. Hotel & Spa Villa Ida Ristorante
- **id:** `7b05a801-9fdf-4dd0-9d44-e0305595d88d`
- **source:** onboarding
- **slug:** `hotel-spa-villa-ida-ristorante-ceprano`
- **città:** Ceprano
- **indirizzo:** Via Caragno, 27, 03024 Ceprano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spa-villa-ida-ristorante-ceprano
- **sito:** http://www.hotelvillaida.it/
- **Google Maps:** https://maps.google.com/?cid=5172501527640747981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spa-villa-ida-ristorante-ceprano.it.html

### 9. Hotel Ristorante Borgo Antico
- **id:** `91744aa8-c79b-4035-bc2f-7b8f56cd9b7a`
- **source:** onboarding
- **slug:** `hotel-ristorante-borgo-antico-ceprano`
- **città:** Ceprano
- **indirizzo:** Via Campidoglio, 266, 03024 Ceprano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-borgo-antico-ceprano
- **sito:** http://www.hotelborgoantico.it/
- **Google Maps:** https://maps.google.com/?cid=17897529059632485621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-borgo-antico-ceprano.it.html

### 10. La Terrazza Ceprano
- **id:** `baaa0d29-77ef-492a-b809-4125843767bc`
- **source:** onboarding
- **slug:** `la-terrazza-ceprano-ceprano`
- **città:** Ceprano
- **indirizzo:** Via Ristretto, snc, 03024 Ceprano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-ceprano-ceprano
- **sito:** https://caffetteria-la-terrazza-hotel.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=1874202376938914474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-ceprano-ceprano.it.html

### 11. Agriturismo Monte Soprano
- **id:** `762337e2-4055-4ad2-9739-5a0fae64b5e3`
- **source:** onboarding
- **slug:** `agriturismo-monte-soprano-capizzi`
- **città:** Cerami
- **indirizzo:** Contrada Cipolluzzi, snc, 94010 Cerami EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monte-soprano-capizzi
- **sito:** https://agriturismo-monte-soprano.miglioriviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=9507755898063633700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monte-soprano-capizzi.it.html

### 12. B&b Le Tre Stelle
- **id:** `a28a028c-43dd-435b-b312-d81fc6bc69f1`
- **source:** onboarding
- **slug:** `b-b-le-tre-stelle-capizzi`
- **città:** Cerami
- **indirizzo:** Via Giuseppe Garibaldi, 2, 94010 Cerami EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tre-stelle-capizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=829486586871049167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tre-stelle-capizzi.it.html

### 13. Hotel dei Nebrodi
- **id:** `ec90cfce-0d9a-4035-b6bd-00b1c7e92dd8`
- **source:** onboarding
- **slug:** `hotel-dei-nebrodi-cerami`
- **città:** Cerami
- **indirizzo:** Corso Margherita, 30, 98033 Cesarò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-nebrodi-cerami
- **sito:** https://hoteldeinebrodi.com/
- **Google Maps:** https://maps.google.com/?cid=3783486039130036651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-nebrodi-cerami.it.html

### 14. LA CASA DEL TEMPO
- **id:** `f6c9cea9-6f6c-46e5-ba1a-20309869aafc`
- **source:** onboarding
- **slug:** `la-casa-del-tempo-capizzi`
- **città:** Cerami
- **indirizzo:** Via Vittorio Emanuele, n.19, 94010 Cerami EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-tempo-capizzi
- **sito:** http://www.lacasadeltempocerami.it/
- **Google Maps:** https://maps.google.com/?cid=4380466939539601631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-tempo-capizzi.it.html

### 15. CASA DEL PELLEGRINO
- **id:** `226c6777-4404-43bd-94e5-8de362859c0a`
- **source:** onboarding
- **slug:** `casa-del-pellegrino-ceranesi`
- **città:** Ceranesi
- **indirizzo:** Piazza Santuario della Guardia, 30, 16014 Ceranesi GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-pellegrino-ceranesi
- **sito:** https://www.ristoranteallaguardia.it/
- **Google Maps:** https://maps.google.com/?cid=16998271930338087696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-pellegrino-ceranesi.it.html

### 16. Il Cascinale
- **id:** `72f4c474-0619-477d-9eda-533b3428d5ea`
- **source:** onboarding
- **slug:** `il-cascinale-cassolnovo`
- **città:** Cerano
- **indirizzo:** Hotel Ristorante Il Cascinale, Via Vigevano, 31, 28065 Cerano NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cascinale-cassolnovo
- **sito:** http://www.hotelristoranteilcascinale.com/
- **Google Maps:** https://maps.google.com/?cid=9294697216085371712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cascinale-cassolnovo.it.html

### 17. EDERAROOMS DI PEDUZZI AMALIO
- **id:** `2bda4962-10f6-4eca-856b-c7894382e7f7`
- **source:** onboarding
- **slug:** `ederarooms-di-peduzzi-amalio-cerano-d-intelvi`
- **città:** Cerano D'intelvi
- **indirizzo:** Via Roma, 41, 22020 Cerano D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ederarooms-di-peduzzi-amalio-cerano-d-intelvi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7248201943655585304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ederarooms-di-peduzzi-amalio-cerano-d-intelvi.it.html

### 18. Agriturismo Il Piano della Corte
- **id:** `617ee549-b149-4135-93cc-ff7a207ea4a4`
- **source:** onboarding
- **slug:** `agriturismo-il-piano-della-corte-ceraso`
- **città:** Ceraso
- **indirizzo:** SP269b, 84052 Ceraso SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-piano-della-corte-ceraso
- **sito:** https://www.pianodellacorte.it/
- **Google Maps:** https://maps.google.com/?cid=7778126375477601233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-piano-della-corte-ceraso.it.html

### 19. B&B L'Aurora
- **id:** `80b0c230-f000-4eb7-baeb-6ba896409c98`
- **source:** onboarding
- **slug:** `b-b-l-aurora-ceraso`
- **città:** Ceraso
- **indirizzo:** Via per Vallo, 1, 84052 Ceraso SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-aurora-ceraso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13902802003899853871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-aurora-ceraso.it.html

### 20. Le Soleil B&B
- **id:** `edcac1e3-7210-405a-863b-afed6e044579`
- **source:** onboarding
- **slug:** `le-soleil-b-b-cercenasco`
- **città:** Cercenasco
- **indirizzo:** Via Borgata S. Rocco, 26, 10060 Cercenasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-soleil-b-b-cercenasco
- **sito:** http://www.le-soleil.org/
- **Google Maps:** https://maps.google.com/?cid=15407470161977687252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-soleil-b-b-cercenasco.it.html

### 21. Affittacamere Indios
- **id:** `30c5507d-9f41-40d0-9478-a91853dc4a49`
- **source:** onboarding
- **slug:** `affittacamere-indios-cerda`
- **città:** Cerda
- **indirizzo:** Via Vivirito, 35, 90052 Cerda PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-indios-cerda
- **sito:** https://affittacamere-indios.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15802721918803431612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-indios-cerda.it.html

### 22. Agriturismo "La Targa"
- **id:** `b7421946-52e7-4f34-8ebb-ff227c306675`
- **source:** onboarding
- **slug:** `agriturismo-la-targa-cerda`
- **città:** Cerda
- **indirizzo:** SS120, Km 5, 90052 Cerda PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-targa-cerda
- **sito:** http://www.agriturismolatarga.it/
- **Google Maps:** https://maps.google.com/?cid=18034582009485712462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-targa-cerda.it.html

### 23. Agriturismo Villa Splendore - Ristorante tipico con piscina e camere, sicilian restaurant
- **id:** `b2ab9b58-0a1a-4797-9bfa-ea457f6fa9d5`
- **source:** onboarding
- **slug:** `agriturismo-villa-splendore-ristorante-tipico-co-cerda`
- **città:** Cerda
- **indirizzo:** Contrada Baiata- Spinasanta S.S.120, Km 9, 500, 90052 Cerda PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-splendore-ristorante-tipico-co-cerda
- **sito:** https://www.villasplendore.com/it/
- **Google Maps:** https://maps.google.com/?cid=10340403438622116200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-splendore-ristorante-tipico-co-cerda.it.html

### 24. Fontanarossa
- **id:** `39fbff07-cb75-4e88-b7bc-de1cb848273f`
- **source:** onboarding
- **slug:** `fontanarossa-cerda`
- **città:** Cerda
- **indirizzo:** 90052 Cerda PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fontanarossa-cerda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13825833969760470689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fontanarossa-cerda.it.html

### 25. Terre di Himera Sicily charming agriturismo near Cefalù with private jacuzzi
- **id:** `81c2ef34-43b9-4930-b5bc-d0944a8247cc`
- **source:** onboarding
- **slug:** `terre-di-himera-sicily-charming-agriturismo-near-cerda`
- **città:** Cerda
- **indirizzo:** 90018 Villaurea PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terre-di-himera-sicily-charming-agriturismo-near-cerda
- **sito:** https://terredihimera.it/en/en-home/
- **Google Maps:** https://maps.google.com/?cid=4705051756850577390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terre-di-himera-sicily-charming-agriturismo-near-cerda.it.html

### 26. Albergo Romagnolo
- **id:** `4e1c7f8a-9044-432c-a5bc-3c8260e80cba`
- **source:** onboarding
- **slug:** `albergo-romagnolo-cerea`
- **città:** Cerea
- **indirizzo:** Via Vittorio Veneto, 105, 37053 Cerea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-romagnolo-cerea
- **sito:** http://www.hotelromagnolo.it/
- **Google Maps:** https://maps.google.com/?cid=1959845596980692598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-romagnolo-cerea.it.html

### 27. Casa Antica Rossato
- **id:** `b8f85a4d-a99f-475e-82fe-f228cc13f370`
- **source:** onboarding
- **slug:** `casa-antica-rossato-cerea`
- **città:** Cerea
- **indirizzo:** Via Mantova, 99, 37053 Cerea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-antica-rossato-cerea
- **sito:** http://www.casanticarossato.it/
- **Google Maps:** https://maps.google.com/?cid=11962329951826601900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-antica-rossato-cerea.it.html

### 28. Corte Ramedello
- **id:** `2150098c-ead5-42c3-bae8-d198027308cf`
- **source:** onboarding
- **slug:** `corte-ramedello-cerea`
- **città:** Cerea
- **indirizzo:** Via Ramedello, 2, 37053 Cerea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-ramedello-cerea
- **sito:** http://www.corteramedello.it/
- **Google Maps:** https://maps.google.com/?cid=13956522878899010614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-ramedello-cerea.it.html

### 29. Hotel Stazione | Ex Hotel Lini
- **id:** `05f80bac-2cd9-4f12-922a-e33c256098e4`
- **source:** onboarding
- **slug:** `hotel-stazione-ex-hotel-lini-cerea`
- **città:** Cerea
- **indirizzo:** Via della Libertà, 110, 37053 Cerea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stazione-ex-hotel-lini-cerea
- **sito:** https://hotelstazionecerea.it/
- **Google Maps:** https://maps.google.com/?cid=12272140280734397626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stazione-ex-hotel-lini-cerea.it.html

### 30. Locanda Divinis
- **id:** `8c9dd9c6-cbd7-49aa-a1e2-414c3a251bf7`
- **source:** onboarding
- **slug:** `locanda-divinis-borgocarbonara`
- **città:** Cerea
- **indirizzo:** Via S. Vito, 87, 37053 Cerea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-divinis-borgocarbonara
- **sito:** https://locandadivinis.com/
- **Google Maps:** https://maps.google.com/?cid=18311041860719708434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-divinis-borgocarbonara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
