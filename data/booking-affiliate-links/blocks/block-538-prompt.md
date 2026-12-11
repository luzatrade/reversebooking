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

## Batch 538 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Le Terrazze b&b
- **id:** `edc6e0e9-fc2a-498d-8736-00894e303374`
- **source:** onboarding
- **slug:** `le-terrazze-b-b-pulsano`
- **città:** Pulsano
- **indirizzo:** Via Roma, 16, 74026 Pulsano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-b-b-pulsano
- **sito:** https://joshuarecommends.eu/le-terrazze-pulsano-italy
- **Google Maps:** https://maps.google.com/?cid=15430433161723579714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-b-b-pulsano.it.html

### 2. RE ARTU'
- **id:** `eaff1579-38d0-4a50-8a5f-7c1d1ce093b2`
- **source:** onboarding
- **slug:** `re-artu-pulsano`
- **città:** Pulsano
- **indirizzo:** Via Roma, 40, 74026 Pulsano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/re-artu-pulsano
- **sito:** https://reartu.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=12350632904814889943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/re-artu-pulsano.it.html

### 3. B&B La Pusianella
- **id:** `59cc281b-1c27-48ee-929a-0ed7c9b03835`
- **source:** onboarding
- **slug:** `b-b-la-pusianella-pusiano`
- **città:** Pusiano
- **indirizzo:** Via Giuseppe Mazzini, 22, 22030 Pusiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pusianella-pusiano
- **sito:** https://www.lapusianella.it/
- **Google Maps:** https://maps.google.com/?cid=1930707020682009457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pusianella-pusiano.it.html

### 4. B&B Leon d'Oro
- **id:** `a9a81556-6822-45f5-a961-e9aa5cc002df`
- **source:** onboarding
- **slug:** `b-b-leon-d-oro-bosisio-parini`
- **città:** Pusiano
- **indirizzo:** Piazza Parini, 2, 22030 Pusiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-leon-d-oro-bosisio-parini
- **sito:** http://www.leondoro-pusiano.it/
- **Google Maps:** https://maps.google.com/?cid=15523312055521814382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-leon-d-oro-bosisio-parini.it.html

### 5. Accogliente Dimora
- **id:** `b6e3546d-cc9a-47e8-88fe-4f5fadb8d6bf`
- **source:** onboarding
- **slug:** `accogliente-dimora-basic`
- **città:** Putignano
- **indirizzo:** Via Santo Stefano, 44, 70017 Putignano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accogliente-dimora-basic
- **sito:** https://www.accoglientedimora.it/
- **Google Maps:** https://maps.google.com/?cid=11972877002452206536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accogliente-dimora-basic.it.html

### 6. Agriturismo Barsentello
- **id:** `a932c3b5-5c16-41bf-9783-0f23294e526b`
- **source:** onboarding
- **slug:** `agriturismo-barsentello-brunello`
- **città:** Putignano
- **indirizzo:** Strada Comunale Chiancarosa, 73, 70017 Putignano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-barsentello-brunello
- **sito:** http://agriturismobarsentello.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=15987137047662851116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-barsentello-brunello.it.html

### 7. b&b beby in viaggio
- **id:** `38d9d105-2c65-49b6-aa53-77fe4d76f406`
- **source:** onboarding
- **slug:** `b-b-beby-in-viaggio-basic`
- **città:** Putignano
- **indirizzo:** Via Porta Barsento, 41, 70017 Putignano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-beby-in-viaggio-basic
- **sito:** https://www.bebinviaggio.com/
- **Google Maps:** https://maps.google.com/?cid=1013438567651019715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-beby-in-viaggio-basic.it.html

### 8. B&B Una Perla Nel Verde
- **id:** `033892b9-3c4f-4719-8da8-fd5050a62602`
- **source:** onboarding
- **slug:** `b-b-una-perla-nel-verde-cant`
- **città:** Putignano
- **indirizzo:** Strada Comunale Lama di Forchia, 17, 70017 Putignano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-una-perla-nel-verde-cant
- **sito:** http://www.unaperlanelverde.it/
- **Google Maps:** https://maps.google.com/?cid=16569263039741224914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-una-perla-nel-verde-cant.it.html

### 9. San Lorenzo Suites
- **id:** `793f2b0f-fd1d-4cd0-bb06-967404eac056`
- **source:** onboarding
- **slug:** `san-lorenzo-suites-cant`
- **città:** Putignano
- **indirizzo:** Corso Umberto I, 8, 70017 Putignano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-lorenzo-suites-cant
- **sito:** http://www.sanlorenzosuites.it/
- **Google Maps:** https://maps.google.com/?cid=14428633038610879180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-lorenzo-suites-cant.it.html

### 10. Cascina Montiglio
- **id:** `018a65e3-164a-4d64-a2d6-3f9400baf708`
- **source:** onboarding
- **slug:** `cascina-montiglio-quagliuzzo`
- **città:** Quagliuzzo
- **indirizzo:** Regione Montiglio, 10010 Quagliuzzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-montiglio-quagliuzzo
- **sito:** http://www.cascinamontiglio.it/
- **Google Maps:** https://maps.google.com/?cid=12597224431878464394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-montiglio-quagliuzzo.it.html

### 11. Agriturismo Le Grotte
- **id:** `69dc8382-067c-4645-a0d7-da67155db441`
- **source:** onboarding
- **slug:** `agriturismo-le-grotte-qualiano`
- **città:** Qualiano
- **indirizzo:** Via Circumvallazione Esterna, 223, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-grotte-qualiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10284210247723542410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-grotte-qualiano.it.html

### 12. Hotel Briganti
- **id:** `7326c9f1-0298-4f18-a071-57ef3ff0ab05`
- **source:** onboarding
- **slug:** `hotel-briganti-carinaro`
- **città:** Qualiano
- **indirizzo:** SP1, 40, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-briganti-carinaro
- **sito:** https://www.brigantihotel.it/
- **Google Maps:** https://maps.google.com/?cid=7230306330004923012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-briganti-carinaro.it.html

### 13. Hotel Ginepro 4 Stelle
- **id:** `b9550631-8e57-4895-b14a-8f9fbc776799`
- **source:** onboarding
- **slug:** `hotel-ginepro-4-stelle-cancello-ed-arnone`
- **città:** Qualiano
- **indirizzo:** SP1, 102, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ginepro-4-stelle-cancello-ed-arnone
- **sito:** https://www.hotelgineproqualiano.it/
- **Google Maps:** https://maps.google.com/?cid=4571532861607417919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ginepro-4-stelle-cancello-ed-arnone.it.html

### 14. Hotel Giulia Ocean Club
- **id:** `b3d71408-2ca0-43f1-bdda-29d585c2a00a`
- **source:** onboarding
- **slug:** `hotel-giulia-ocean-club-casal-di-principe`
- **città:** Qualiano
- **indirizzo:** Via Circumvallazione Esterna, 120 località Ponte Riccio, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giulia-ocean-club-casal-di-principe
- **sito:** http://www.hotel-giulia.it/
- **Google Maps:** https://maps.google.com/?cid=2198820859678811703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giulia-ocean-club-casal-di-principe.it.html

### 15. Hotel Glamour
- **id:** `4623b3df-b923-45b5-ac5f-8aac9f33ea35`
- **source:** onboarding
- **slug:** `hotel-glamour-aversa`
- **città:** Qualiano
- **indirizzo:** Vai avv.Aniello Palumbo numero 90, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-glamour-aversa
- **sito:** http://hotel-glamour.org.es/
- **Google Maps:** https://maps.google.com/?cid=6196663649094202840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-glamour-aversa.it.html

### 16. Hotel Smeraldo
- **id:** `b68178fe-238e-441b-8dfd-2bf5390ebf2b`
- **source:** onboarding
- **slug:** `hotel-smeraldo-aversa`
- **città:** Qualiano
- **indirizzo:** Via Circumvallazione Esterna località Ponte Riccio, 78, 80019 Qualiano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-smeraldo-aversa
- **sito:** http://www.smeraldohotel.it/
- **Google Maps:** https://maps.google.com/?cid=9741703927138244420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-smeraldo-aversa.it.html

### 17. CASCINA BELVEDERE
- **id:** `4cda1f10-2edb-46b0-ae9f-8e81360e37fa`
- **source:** onboarding
- **slug:** `cascina-belvedere-quargnento`
- **città:** Quargnento
- **indirizzo:** Cascina Belvedere, 18, 15044 Quargnento AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-belvedere-quargnento
- **sito:** http://www.cascinabelvedere.eu/
- **Google Maps:** https://maps.google.com/?cid=9116592527573635465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-belvedere-quargnento.it.html

### 18. Villa Aurora
- **id:** `3ee029e1-e37c-45db-845e-2d655cf690d1`
- **source:** onboarding
- **slug:** `villa-aurora-quargnento`
- **città:** Quargnento
- **indirizzo:** SP75, 8, C, 15044 Quargnento AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aurora-quargnento
- **sito:** https://jirirecommended.eu/villa-di-maria-quargnento-italy
- **Google Maps:** https://maps.google.com/?cid=18266055144532612766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aurora-quargnento.it.html

### 19. Hotel Monte Mazzoccone
- **id:** `57e57a83-65f6-4553-b69a-2a04191edc59`
- **source:** onboarding
- **slug:** `hotel-monte-mazzoccone-quarna-sopra`
- **città:** Quarna Sopra
- **indirizzo:** Via Quarelli, 28898 Quarna Sopra VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-mazzoccone-quarna-sopra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=213033705982606999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-mazzoccone-quarna-sopra.it.html

### 20. Albergo & Ristorante Grand Italia a Quarona
- **id:** `28675379-df5b-4ed1-a5db-c8c9c3a21801`
- **source:** onboarding
- **slug:** `albergo-ristorante-grand-italia-a-quarona-arola`
- **città:** Quarona
- **indirizzo:** Piazza Libertà, 27, 13017 Quarona VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-grand-italia-a-quarona-arola
- **sito:** http://www.albergogranditalia.it/
- **Google Maps:** https://maps.google.com/?cid=18193864424195150412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-grand-italia-a-quarona-arola.it.html

### 21. Albergo Ristorante La Coldra - Quarona
- **id:** `9fb2dffd-58f1-4e02-bdb8-872ed24d8939`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-coldra-quarona-quarona`
- **città:** Quarona
- **indirizzo:** Via S. Giovanni, 28, 13017 Quarona VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-coldra-quarona-quarona
- **sito:** https://www.albergolacoldra.com/
- **Google Maps:** https://maps.google.com/?cid=6317141185354943349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-coldra-quarona-quarona.it.html

### 22. Albergo Ristorante San Pietro
- **id:** `a19a3cca-bf2e-4092-b00b-68703a8fad1f`
- **source:** onboarding
- **slug:** `albergo-ristorante-san-pietro-quarrata`
- **città:** Quarrata
- **indirizzo:** Via Montalbano, 451, 51039 Quarrata PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-san-pietro-quarrata
- **sito:** https://m.facebook.com/pages/Albergo-Ristorante-S-Pietro/112613318798952
- **Google Maps:** https://maps.google.com/?cid=6572589154349118096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-san-pietro-quarrata.it.html

### 23. Hotel Village
- **id:** `f23813e1-aff4-424d-ae7c-1aa4f20c194c`
- **source:** onboarding
- **slug:** `hotel-village-quart`
- **città:** Quart
- **indirizzo:** Torrent de Maillod, 1, 11020 Quart AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-village-quart
- **sito:** http://www.hotelvillageaosta.it/
- **Google Maps:** https://maps.google.com/?cid=18077214764453989324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-village-quart.it.html

### 24. Albergo Antica Dogana
- **id:** `3834aa3f-3be8-48e4-9088-183af96df7b4`
- **source:** onboarding
- **slug:** `albergo-antica-dogana-asti`
- **città:** Quarto
- **indirizzo:** Via Antica Dogana, 5, 14100 Quarto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-antica-dogana-asti
- **sito:** http://www.albergoanticadogana-asti.it/
- **Google Maps:** https://maps.google.com/?cid=17980784775988060213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-antica-dogana-asti.it.html

### 25. Il Quarto Miglio
- **id:** `2d727e1e-8006-4a36-a02b-1a3015b535af`
- **source:** onboarding
- **slug:** `il-quarto-miglio-quarto`
- **città:** Quarto
- **indirizzo:** Via Cesare Pavese, 17A, 80010 Quarto NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-quarto-miglio-quarto
- **sito:** http://www.ilquartomiglio.it/
- **Google Maps:** https://maps.google.com/?cid=9947712132835947942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-quarto-miglio-quarto.it.html

### 26. B&B HOTEL Quarto D'Altino
- **id:** `7a070477-c2a9-4685-9543-b38b42552921`
- **source:** onboarding
- **slug:** `b-b-hotel-quarto-d-altino-casale-sul-sile`
- **città:** Quarto d'Altino
- **indirizzo:** Via Giovanni Pascoli, 1, 30020 Quarto d'Altino VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-quarto-d-altino-casale-sul-sile
- **sito:** https://www.hotel-bb.com/it/hotel/quarto-d-altino?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=5943266721386567973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-quarto-d-altino-casale-sul-sile.it.html

### 27. Crowne Plaza Venice East - Quarto d'Altino
- **id:** `03a8ecac-37c9-43ce-a1b7-4c4a3def4b8d`
- **source:** onboarding
- **slug:** `crowne-plaza-venice-east-quarto-d-altino-casale-sul-sile`
- **città:** Quarto d'Altino
- **indirizzo:** Viale della Resistenza, 18/20, 30020 Quarto d'Altino VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crowne-plaza-venice-east-quarto-d-altino-casale-sul-sile
- **sito:** https://www.ihg.com/crowneplaza/hotels/gb/en/quarto-daltino/vceqa/hoteldetail?cm_mmc=GoogleMaps-_-CP-_-IT-_-VCEQA
- **Google Maps:** https://maps.google.com/?cid=18274475577937723041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crowne-plaza-venice-east-quarto-d-altino-casale-sul-sile.it.html

### 28. Hotel Ambra
- **id:** `1ad62bff-7cba-4b9c-8eaf-dc71938012ef`
- **source:** onboarding
- **slug:** `hotel-ambra-casale-sul-sile`
- **città:** Quarto d'Altino
- **indirizzo:** Via Adige, 3, 30020 Quarto d'Altino VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambra-casale-sul-sile
- **sito:** http://www.hotelambra.com/
- **Google Maps:** https://maps.google.com/?cid=12574212149202472612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambra-casale-sul-sile.it.html

### 29. B&B La Casa sulla Spiaggia
- **id:** `35534e0e-d50b-4cdb-aae6-b63471f1686a`
- **source:** onboarding
- **slug:** `b-b-la-casa-sulla-spiaggia-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Mar Egeo, 51, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-sulla-spiaggia-burcei
- **sito:** http://www.lacasasullaspiaggia.com/
- **Google Maps:** https://maps.google.com/?cid=5572218924349766326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-sulla-spiaggia-burcei.it.html

### 30. Best Western Hotel Residence Italia
- **id:** `e679462d-b718-4235-826b-a7d2781c230c`
- **source:** onboarding
- **slug:** `best-western-hotel-residence-italia-burcei`
- **città:** Quartu Sant'Elena
- **indirizzo:** Via Panzini, 67, 09045 Quartu Sant'Elena CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-residence-italia-burcei
- **sito:** https://www.residenceitaliahotel.it/?utm_source=google&utm_medium=Google_My_Business&utm_campaign=Pulsante_SitoWeb
- **Google Maps:** https://maps.google.com/?cid=13296262071077586667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-residence-italia-burcei.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
