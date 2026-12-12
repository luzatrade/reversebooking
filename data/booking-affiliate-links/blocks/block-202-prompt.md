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

## Batch 202 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Country Club da Cesco
- **id:** `52f05f64-b427-4465-896e-deb86559462a`
- **source:** onboarding
- **slug:** `country-club-da-cesco-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Chiesure, 17, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-club-da-cesco-borso-del-grappa
- **sito:** http://www.biodacesco.it/
- **Google Maps:** https://maps.google.com/?cid=6639679151286879199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-club-da-cesco-borso-del-grappa.it.html

### 2. Da Toni Guesthouse
- **id:** `2ce79b06-1824-4a23-bf5e-88443af13042`
- **source:** onboarding
- **slug:** `da-toni-guesthouse-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Corte, 57, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-toni-guesthouse-borso-del-grappa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13532823967180677814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-toni-guesthouse-borso-del-grappa.it.html

### 3. Garden Relais Hotel
- **id:** `a0d6faca-7013-470c-9b37-7750606777b2`
- **source:** onboarding
- **slug:** `garden-relais-hotel-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Caose, 22, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-relais-hotel-borso-del-grappa
- **sito:** https://gardenrelais.it/hotel
- **Google Maps:** https://maps.google.com/?cid=12225656877948345516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-relais-hotel-borso-del-grappa.it.html

### 4. Hotel Antica Abbazia
- **id:** `bf07854a-7d9b-4503-89eb-cb512f146d5c`
- **source:** onboarding
- **slug:** `hotel-antica-abbazia-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Cenghia, 82/B, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-abbazia-borso-del-grappa
- **sito:** https://hotel.anticaabbazia.com/
- **Google Maps:** https://maps.google.com/?cid=5990004642946636930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-abbazia-borso-del-grappa.it.html

### 5. INGRAPPA SPORT HOUSE
- **id:** `58dc5ba6-9c1b-4a24-9688-0ae30ca65628`
- **source:** onboarding
- **slug:** `ingrappa-sport-house-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Martiri, 1, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ingrappa-sport-house-borso-del-grappa
- **sito:** https://ingrappasporthouse.com/
- **Google Maps:** https://maps.google.com/?cid=15192960028563150994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ingrappa-sport-house-borso-del-grappa.it.html

### 6. Kiki
- **id:** `db7729b1-8aec-4224-80f1-1502aaa3b410`
- **source:** onboarding
- **slug:** `kiki-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via al Calderon, 21/23, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kiki-borso-del-grappa
- **sito:** http://kikimontegrappa.it/
- **Google Maps:** https://maps.google.com/?cid=10345914983280785916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kiki-borso-del-grappa.it.html

### 7. Maryhouse
- **id:** `1a5352ec-729f-4104-931b-d0090306c52b`
- **source:** onboarding
- **slug:** `maryhouse-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Piave, 27, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maryhouse-borso-del-grappa
- **sito:** https://alisastraveltips.com/maryhouse-italy
- **Google Maps:** https://maps.google.com/?cid=2653342666244361924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maryhouse-borso-del-grappa.it.html

### 8. Residence Gonda&Giuliano
- **id:** `956a0917-1570-4d41-bba0-0a70bda4c8e4`
- **source:** onboarding
- **slug:** `residence-gonda-giuliano-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Giovanni da Semonzo, 12, 31030 Borso del Grappa TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-gonda-giuliano-borso-del-grappa
- **sito:** http://www.residencegondaegiuliano.com/
- **Google Maps:** https://maps.google.com/?cid=761257137757121043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-gonda-giuliano-borso-del-grappa.it.html

### 9. TommyHouse
- **id:** `8b51a56f-2145-4d46-90a0-98b3715c3e5e`
- **source:** onboarding
- **slug:** `tommyhouse-borso-del-grappa`
- **città:** Borso del Grappa
- **indirizzo:** Via Callesello, 6, 31030 Semonzo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tommyhouse-borso-del-grappa
- **sito:** https://www.tommyhouse.it/
- **Google Maps:** https://maps.google.com/?cid=4559040976993183365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tommyhouse-borso-del-grappa.it.html

### 10. Agriturismo La Capanna
- **id:** `f4469e7b-9fbb-4979-9bc3-0018e2bb9486`
- **source:** onboarding
- **slug:** `agriturismo-la-capanna-bortigiadas`
- **città:** Bortigiadas
- **indirizzo:** Badas, 07038 Trinità d'Agultu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-capanna-bortigiadas
- **sito:** https://www.agriturismolacapanna.com/
- **Google Maps:** https://maps.google.com/?cid=4926997949554252199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-capanna-bortigiadas.it.html

### 11. Agriturismo Santu Petru Di Giuseppe Depratis
- **id:** `f198f2be-7d55-45d5-b557-0316e9dd6004`
- **source:** onboarding
- **slug:** `agriturismo-santu-petru-di-giuseppe-depratis-bortigiadas`
- **città:** Bortigiadas
- **indirizzo:** Localita' Capruleddu, 07038 Trinità d'Agultu e Vignola OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santu-petru-di-giuseppe-depratis-bortigiadas
- **sito:** http://www.agriturismosantupetru.com
- **Google Maps:** https://maps.google.com/?cid=4344758992124697617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santu-petru-di-giuseppe-depratis-bortigiadas.it.html

### 12. Hotel Ristorante Golden Gate
- **id:** `41e99fe8-c530-4cbd-9a9c-ee2ad6476ac7`
- **source:** onboarding
- **slug:** `hotel-ristorante-golden-gate-bortigiadas`
- **città:** Bortigiadas
- **indirizzo:** Strada Statale 127 Settentrionale Sarda, 07030 Bortigiadas OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-golden-gate-bortigiadas
- **sito:** https://www.hotelristorantegoldengate.com/
- **Google Maps:** https://maps.google.com/?cid=17833121999579906312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-golden-gate-bortigiadas.it.html

### 13. La Casa di Spinosella Agriturismo
- **id:** `c7d44606-67f2-42bf-bafd-aba6ddbacf93`
- **source:** onboarding
- **slug:** `la-casa-di-spinosella-agriturismo-bortigiadas`
- **città:** Bortigiadas
- **indirizzo:** Via Giuseppe Mazzini, 07039 La Muddizza SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-spinosella-agriturismo-bortigiadas
- **sito:** http://www.lacasadispinosella.it/
- **Google Maps:** https://maps.google.com/?cid=16511992053044515216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-spinosella-agriturismo-bortigiadas.it.html

### 14. Agriturismo & Agricampeggio Il Mulino
- **id:** `d06f58b6-a27d-4de9-ac5e-f1d5e2377bb1`
- **source:** onboarding
- **slug:** `agriturismo-agricampeggio-il-mulino-borzonasca`
- **città:** Borzonasca
- **indirizzo:** Località Casali, 16041 Borzonasca GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agricampeggio-il-mulino-borzonasca
- **sito:** http://agriturismo-il-mulino.com.es/
- **Google Maps:** https://maps.google.com/?cid=2924876656538309384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agricampeggio-il-mulino-borzonasca.it.html

### 15. B&B Shanti House
- **id:** `c0b45a0e-a856-467c-baab-1e27d7c7120d`
- **source:** onboarding
- **slug:** `b-b-shanti-house-borzonasca`
- **città:** Borzonasca
- **indirizzo:** Loc. Zanoni Alto, 2, 16041 Borzonasca GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-shanti-house-borzonasca
- **sito:** http://www.shantihouse.info/
- **Google Maps:** https://maps.google.com/?cid=9344070142582744046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-shanti-house-borzonasca.it.html

### 16. Bed and Breakfast "LA QUIETE"
- **id:** `00bb7568-6fb6-4aa6-ac88-359ddeab0210`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-quiete-borzonasca`
- **città:** Borzonasca
- **indirizzo:** Via Giovanni Battista Prandina, 4, 16041 Borzonasca GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-quiete-borzonasca
- **sito:** http://www.affittacamerelaquiete.com/
- **Google Maps:** https://maps.google.com/?cid=11943767776091163881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-quiete-borzonasca.it.html

### 17. Farmhouse Castagnola 64
- **id:** `97272477-4aed-4022-b842-bffbff1afb6d`
- **source:** onboarding
- **slug:** `farmhouse-castagnola-64-borzonasca`
- **città:** Borzonasca
- **indirizzo:** Via Castagnola, 64, 16040 Campo di Ne GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/farmhouse-castagnola-64-borzonasca
- **sito:** http://www.castagnola64.com/
- **Google Maps:** https://maps.google.com/?cid=2387885785493822358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/farmhouse-castagnola-64-borzonasca.it.html

### 18. Affittacamere Su Recreu ‘e Mare
- **id:** `6264dc92-0320-426c-8718-f2b2bd69093a`
- **source:** onboarding
- **slug:** `affittacamere-su-recreu-e-mare-bosa`
- **città:** Bosa
- **indirizzo:** Via C. Colombo, 106, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-su-recreu-e-mare-bosa
- **sito:** https://sweethomesardinia.kross.travel/su-recreu-e-mare-camera-matrimoniale
- **Google Maps:** https://maps.google.com/?cid=15509306343168662446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-su-recreu-e-mare-bosa.it.html

### 19. Aghinas albergo diffuso
- **id:** `b13efd79-2cae-4857-abe0-c8fa1032ee18`
- **source:** onboarding
- **slug:** `aghinas-albergo-diffuso-bosa`
- **città:** Bosa
- **indirizzo:** Piazza del Carmine, 17, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aghinas-albergo-diffuso-bosa
- **sito:** http://www.malvasiacolumbu.com/
- **Google Maps:** https://maps.google.com/?cid=5620463638350320720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aghinas-albergo-diffuso-bosa.it.html

### 20. Albergo Ristorante Miramare Di Lotti Santina
- **id:** `662f1b17-b1b9-4a73-b926-d0316eb1dd23`
- **source:** onboarding
- **slug:** `albergo-ristorante-miramare-di-lotti-santina-bosa`
- **città:** Bosa
- **indirizzo:** Via C. Colombo, 2, 09089 Bosa Marina OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-miramare-di-lotti-santina-bosa
- **sito:** http://www.albergomiramarebosa.it/
- **Google Maps:** https://maps.google.com/?cid=7700053819626750387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-miramare-di-lotti-santina-bosa.it.html

### 21. B&B "Villa Elisa"
- **id:** `bff506f1-cd10-425e-8397-fbae9211c810`
- **source:** onboarding
- **slug:** `b-b-villa-elisa-bosa`
- **città:** Bosa
- **indirizzo:** Viale Gen. Ibba, 17, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-elisa-bosa
- **sito:** https://villaelisabosa.wixsite.com/villaelisa
- **Google Maps:** https://maps.google.com/?cid=501407779409701243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-elisa-bosa.it.html

### 22. B&B Bomarosa
- **id:** `16166d14-fb0f-4210-8787-ba0d917e78a7`
- **source:** onboarding
- **slug:** `b-b-bomarosa-bosa`
- **città:** Bosa
- **indirizzo:** Via Efisio Cugia, 25, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bomarosa-bosa
- **sito:** http://www.bomarosa.it/
- **Google Maps:** https://maps.google.com/?cid=17999101600073597334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bomarosa-bosa.it.html

### 23. B&B Vista Fiume
- **id:** `e9458bc7-3a6e-4258-9df7-8fe7f13e69b0`
- **source:** onboarding
- **slug:** `b-b-vista-fiume-bosa`
- **città:** Bosa
- **indirizzo:** Lungo Temo Alcide De Gasperi, 85, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vista-fiume-bosa
- **sito:** http://vistafiume.com/
- **Google Maps:** https://maps.google.com/?cid=1521793673762584091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vista-fiume-bosa.it.html

### 24. Blu B&B Bosa
- **id:** `5e3a468a-f52b-488d-9f98-aeba967102d6`
- **source:** onboarding
- **slug:** `blu-b-b-bosa-bosa`
- **città:** Bosa
- **indirizzo:** Via Montenegro, 20, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-b-b-bosa-bosa
- **sito:** http://www.blubosa.it/
- **Google Maps:** https://maps.google.com/?cid=5927806876112564699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-b-b-bosa-bosa.it.html

### 25. Bosa Queen House
- **id:** `6e9643da-1244-4fe5-9560-b5b110347ae3`
- **source:** onboarding
- **slug:** `bosa-queen-house-bosa`
- **città:** Bosa
- **indirizzo:** Via del Carmine, 125, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosa-queen-house-bosa
- **sito:** http://www.bosaqueenhouse.it/
- **Google Maps:** https://maps.google.com/?cid=5084650486628009697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosa-queen-house-bosa.it.html

### 26. Carlo's House
- **id:** `88c8e4a8-e14e-41c0-af0a-98eae4a9ca42`
- **source:** onboarding
- **slug:** `carlo-s-house-bosa`
- **città:** Bosa
- **indirizzo:** Via A. Lamarmora, 42, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carlo-s-house-bosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10499409776380781966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carlo-s-house-bosa.it.html

### 27. Corte Fiorita Albergo Diffuso
- **id:** `55258d99-5cce-4c47-8d33-0cb2c90041e6`
- **source:** onboarding
- **slug:** `corte-fiorita-albergo-diffuso-bosa`
- **città:** Bosa
- **indirizzo:** Lungo Temo Alcide De Gasperi, 45, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-fiorita-albergo-diffuso-bosa
- **sito:** http://www.albergo-diffuso.it/
- **Google Maps:** https://maps.google.com/?cid=15454432242029849528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-fiorita-albergo-diffuso-bosa.it.html

### 28. Guesthouse di Giuseppe
- **id:** `9b5144d4-71a5-4881-97f3-18b132dc988d`
- **source:** onboarding
- **slug:** `guesthouse-di-giuseppe-bosa`
- **città:** Bosa
- **indirizzo:** Via Montenegro, 81A, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-di-giuseppe-bosa
- **sito:** http://www.bnbbosa.com/
- **Google Maps:** https://maps.google.com/?cid=9440442195507911732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-di-giuseppe-bosa.it.html

### 29. Hotel Isola Rossa Residenziale
- **id:** `38a00569-6c79-4ae8-b542-11474b03dac9`
- **source:** onboarding
- **slug:** `hotel-isola-rossa-residenziale-bosa`
- **città:** Bosa
- **indirizzo:** Località Campu'e Mare, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-isola-rossa-residenziale-bosa
- **sito:** http://www.isolarossabosa.it/
- **Google Maps:** https://maps.google.com/?cid=14556943042551550846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-isola-rossa-residenziale-bosa.it.html

### 30. HOTEL PALAZZO PISCHEDDA BOSA
- **id:** `5e1e8a79-ac35-47ef-b1c5-a3be39041a45`
- **source:** onboarding
- **slug:** `hotel-palazzo-pischedda-bosa-bosa`
- **città:** Bosa
- **indirizzo:** Via Roma, 20, 09089 Bosa OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-pischedda-bosa-bosa
- **sito:** http://www.palazzosapischedda.it/
- **Google Maps:** https://maps.google.com/?cid=6608378181740558927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-pischedda-bosa-bosa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
