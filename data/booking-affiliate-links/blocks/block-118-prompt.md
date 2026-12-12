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

## Batch 118 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pension Atlantic
- **id:** `57aeac8c-b3df-4e82-837c-9286a647dabd`
- **source:** onboarding
- **slug:** `pension-atlantic-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pedraces, 5, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-atlantic-badia-abtei
- **sito:** https://www.pensionatlantic.com/
- **Google Maps:** https://maps.google.com/?cid=16713569157164553834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-atlantic-badia-abtei.it.html

### 2. Pension Ciasa Winkler
- **id:** `bbe73173-2907-4fe9-8284-8adff6b6de79`
- **source:** onboarding
- **slug:** `pension-ciasa-winkler-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. S. Linert, 32, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-ciasa-winkler-badia-abtei
- **sito:** http://www.ciasawinkler.it/
- **Google Maps:** https://maps.google.com/?cid=10911374233151576097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-ciasa-winkler-badia-abtei.it.html

### 3. Pensione Rungg
- **id:** `d20e7549-5ebf-408d-ace0-ebb8f2d2fcc3`
- **source:** onboarding
- **slug:** `pensione-rungg-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pedraces, 76, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-rungg-badia-abtei
- **sito:** http://www.pensionrungg.it/
- **Google Maps:** https://maps.google.com/?cid=2670288638696549204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-rungg-badia-abtei.it.html

### 4. Pic Hotel Runcac
- **id:** `cc251eca-ab32-4110-8e85-f5ed0a0c08e1`
- **source:** onboarding
- **slug:** `pic-hotel-runcac-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Runcac, 4, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pic-hotel-runcac-badia-abtei
- **sito:** https://www.runcac.com/
- **Google Maps:** https://maps.google.com/?cid=7692874934348391633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pic-hotel-runcac-badia-abtei.it.html

### 5. Sporthotel Teresa
- **id:** `ac699b0a-a6d5-42e1-bf09-6f3bc19f9464`
- **source:** onboarding
- **slug:** `sporthotel-teresa-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Strada Damez, 64 - Località, Str. Damez, 64, 39036 Pedraces BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporthotel-teresa-badia-abtei
- **sito:** http://www.sporthotelteresa.net/
- **Google Maps:** https://maps.google.com/?cid=16115586707136669609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporthotel-teresa-badia-abtei.it.html

### 6. Ustaria Posta
- **id:** `7449b281-f63e-443c-8e26-0e523fef5dd0`
- **source:** onboarding
- **slug:** `ustaria-posta-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pedraces, 43, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ustaria-posta-badia-abtei
- **sito:** https://www.ustariaposta.it/
- **Google Maps:** https://maps.google.com/?cid=15034506242864146840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ustaria-posta-badia-abtei.it.html

### 7. agriturismo zangarsa
- **id:** `94d51527-3407-47d2-a84e-187c9a31867e`
- **source:** onboarding
- **slug:** `agriturismo-zangarsa-badolato`
- **città:** Badolato
- **indirizzo:** Contrada Zangares, 88060 Badolato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zangarsa-badolato
- **sito:** http://www.agriturismozangarsa.it/
- **Google Maps:** https://maps.google.com/?cid=18334105186921805156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zangarsa-badolato.it.html

### 8. B & B Stillachiara
- **id:** `ffe113c6-70bf-4e24-bbf9-2bcbb0986ab0`
- **source:** onboarding
- **slug:** `b-b-stillachiara-badolato`
- **città:** Badolato
- **indirizzo:** Vico 1° San Domenico, 6, 88060 Badolato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stillachiara-badolato
- **sito:** http://www.stillachiara.it/
- **Google Maps:** https://maps.google.com/?cid=1179277951388961000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stillachiara-badolato.it.html

### 9. Casa Vacanza Borgo Antico
- **id:** `ace7e16c-2aad-4748-a941-f6ee0821a4f0`
- **source:** onboarding
- **slug:** `casa-vacanza-borgo-antico-badolato`
- **città:** Badolato
- **indirizzo:** Via Corsica, 8, 88060 Badolato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-borgo-antico-badolato
- **sito:** https://hotels.cloudbeds.com/it/reservation/IZb0DQ?currency=eur
- **Google Maps:** https://maps.google.com/?cid=15337692756504440923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-borgo-antico-badolato.it.html

### 10. Chiara’s Home
- **id:** `d10ea1c2-5c05-4e6b-b927-b9c71a30b516`
- **source:** onboarding
- **slug:** `chiara-s-home-badolato`
- **città:** Badolato
- **indirizzo:** Via Cristoforo Colombo, 10, 88060 Marina di Davoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiara-s-home-badolato
- **sito:** https://www.facebook.com/chiarashome
- **Google Maps:** https://maps.google.com/?cid=5748470019842094024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiara-s-home-badolato.it.html

### 11. Club Esse Aquilia Beach Village
- **id:** `3a84c6d2-219f-4b79-8ab2-ea68331ccde7`
- **source:** onboarding
- **slug:** `club-esse-aquilia-beach-village-badolato`
- **città:** Badolato
- **indirizzo:** Via Aquilia, snc, 88060 Badolato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-esse-aquilia-beach-village-badolato
- **sito:** https://www.clubesse.it/strutture/aquilia/?partner=9682&utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=13210449233321804313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-esse-aquilia-beach-village-badolato.it.html

### 12. Il Borgo & Feudo b&b
- **id:** `a030c6d4-5717-4725-aeb9-84d1b7f0cd9c`
- **source:** onboarding
- **slug:** `il-borgo-feudo-b-b-badolato`
- **città:** Badolato
- **indirizzo:** Via S. Leonardo, 9, 88060 Badolato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-feudo-b-b-badolato
- **sito:** https://ilborgobb.com/
- **Google Maps:** https://maps.google.com/?cid=5377928527031039778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-feudo-b-b-badolato.it.html

### 13. Pansini Hotel Residence
- **id:** `810b1bcd-a825-4222-bbfe-98f744a49e71`
- **source:** onboarding
- **slug:** `pansini-hotel-residence-badolato`
- **città:** Badolato
- **indirizzo:** Via Nazionale, 137, 88060 Badolato Marina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pansini-hotel-residence-badolato
- **sito:** http://www.pansinihotel.it/
- **Google Maps:** https://maps.google.com/?cid=9781064389855776626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pansini-hotel-residence-badolato.it.html

### 14. Athena Luxury Room
- **id:** `7c2cc8e9-2550-4400-8fd5-cff921e5b887`
- **source:** onboarding
- **slug:** `athena-luxury-room-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Tommaso Campanella, 46, 89127 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/athena-luxury-room-bagaladi
- **sito:** https://athenaluxuryrooms.it/
- **Google Maps:** https://maps.google.com/?cid=6975564344715444380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/athena-luxury-room-bagaladi.it.html

### 15. B&B "Il Giardino delle Meraviglie"
- **id:** `7c8b11c0-3f4e-402d-acef-be6545335c87`
- **source:** onboarding
- **slug:** `b-b-il-giardino-delle-meraviglie-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Antonio Familiari, 44, 89063 Melito di Porto Salvo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-delle-meraviglie-bagaladi
- **sito:** http://ilgiardino-dellemeraviglie.com.es/
- **Google Maps:** https://maps.google.com/?cid=16981533969249939702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-delle-meraviglie-bagaladi.it.html

### 16. B&B Green
- **id:** `ea743d86-da4e-409a-b540-7b027a9a8950`
- **source:** onboarding
- **slug:** `b-b-green-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Viale Galileo Galilei, 9, 89129 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-green-bagaladi
- **sito:** https://bebgreen.com/
- **Google Maps:** https://maps.google.com/?cid=1736533029513303135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-green-bagaladi.it.html

### 17. Il Corallo Azzurro – B&b
- **id:** `07030221-b78c-4aa9-bbce-a7778012f95e`
- **source:** onboarding
- **slug:** `il-corallo-azzurro-b-b-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Nazionale Bocale 2, 270, 89134 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corallo-azzurro-b-b-bagaladi
- **sito:** http://bedandbreakfastilcoralloazzurro.it/
- **Google Maps:** https://maps.google.com/?cid=10520842393587320283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corallo-azzurro-b-b-bagaladi.it.html

### 18. Il Falco Luxury B&B al Centro Città
- **id:** `44af618f-f34b-4b18-af54-6734144a6e44`
- **source:** onboarding
- **slug:** `il-falco-luxury-b-b-al-centro-citta-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via del Torrione, 72, 89125 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-falco-luxury-b-b-al-centro-citta-bagaladi
- **sito:** http://www.ilfalcobeb.it/
- **Google Maps:** https://maps.google.com/?cid=13680347476520633660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-falco-luxury-b-b-al-centro-citta-bagaladi.it.html

### 19. Magnagrecia B&B
- **id:** `b8a60ee2-d8a0-4088-869c-fb7f8ccf6942`
- **source:** onboarding
- **slug:** `magnagrecia-b-b-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Magna Grecia, 13, 89128 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magnagrecia-b-b-bagaladi
- **sito:** https://www.booking.com/hotel/it/magna-grecia-b-amp-b.it.html?aid=334359;
- **Google Maps:** https://maps.google.com/?cid=14602145861355608067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magnagrecia-b-b-bagaladi.it.html

### 20. nonna rosa Reggio calabria
- **id:** `491bf5ef-8057-4775-95c1-32db7062f22b`
- **source:** onboarding
- **slug:** `nonna-rosa-reggio-calabria-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Traversa 1ª Privata Scagliola, 8, 89131 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-rosa-reggio-calabria-bagaladi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10665942752296322908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-rosa-reggio-calabria-bagaladi.it.html

### 21. Nta zia
- **id:** `2dbcda71-7424-4deb-9817-aa1b9293debb`
- **source:** onboarding
- **slug:** `nta-zia-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via S. Teodoro, 4, 89060 Bagaladi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nta-zia-bagaladi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15961725080658179201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nta-zia-bagaladi.it.html

### 22. Paradiso Hotel & Banqueting
- **id:** `95e74f6e-62a0-4239-aa60-1d549c569ac8`
- **source:** onboarding
- **slug:** `paradiso-hotel-banqueting-bagaladi`
- **città:** Bagaladi
- **indirizzo:** RIONE BRANCA LAZZARO LAZZARO RC IT, Rione Capo D'Armi Dir Faro, 89065 Rione Branca RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradiso-hotel-banqueting-bagaladi
- **sito:** http://www.paradisohb.it/
- **Google Maps:** https://maps.google.com/?cid=1385239315825467468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradiso-hotel-banqueting-bagaladi.it.html

### 23. Rhegion B&B
- **id:** `c84cfeab-846b-4960-9732-a3dd7c679ac4`
- **source:** onboarding
- **slug:** `rhegion-b-b-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Antonio Cimino, 59, 89127 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rhegion-b-b-bagaladi
- **sito:** http://www.bbrhegion.it/
- **Google Maps:** https://maps.google.com/?cid=52076192618645999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rhegion-b-b-bagaladi.it.html

### 24. Villa sul Mare Bed & Breakfast
- **id:** `bc20c510-88d8-428e-a3d2-6985bca3b846`
- **source:** onboarding
- **slug:** `villa-sul-mare-bed-breakfast-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Lungomare dei Mille, 34, 89063 Melito di Porto Salvo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sul-mare-bed-breakfast-bagaladi
- **sito:** http://www.villasulmarebb.it/
- **Google Maps:** https://maps.google.com/?cid=17981467624361289364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sul-mare-bed-breakfast-bagaladi.it.html

### 25. Vista Mare B&B Reggio Calabria /Vista mare affittacamere reggio calabria
- **id:** `14a8e7c4-22df-409d-a90c-d40c61983082`
- **source:** onboarding
- **slug:** `vista-mare-b-b-reggio-calabria-vista-mare-affitt-bagaladi`
- **città:** Bagaladi
- **indirizzo:** Via Reggio Campi, A 9, 89126 Reggio di Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-mare-b-b-reggio-calabria-vista-mare-affitt-bagaladi
- **sito:** https://vistamarereggiodicalabria.top/
- **Google Maps:** https://maps.google.com/?cid=2613153264493899085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-mare-b-b-reggio-calabria-vista-mare-affitt-bagaladi.it.html

### 26. Agriturismo Rajata
- **id:** `cd190e49-0cea-4433-a15d-5e5523fd2f9b`
- **source:** onboarding
- **slug:** `agriturismo-rajata-bagheria`
- **città:** Bagheria
- **indirizzo:** SP127, 88, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rajata-bagheria
- **sito:** http://www.agriturismorajata.it/
- **Google Maps:** https://maps.google.com/?cid=17941731372874854413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rajata-bagheria.it.html

### 27. B&B Bagheria
- **id:** `88c116a7-3073-4c35-bddd-8e629a745f8a`
- **source:** onboarding
- **slug:** `b-b-bagheria-bagheria`
- **città:** Bagheria
- **indirizzo:** Via Bernardo Mattarella, 20, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bagheria-bagheria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13092645888168516210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bagheria-bagheria.it.html

### 28. B&B D'Amico87
- **id:** `f53c7943-35f9-4655-ad23-8a6cf8f3d06e`
- **source:** onboarding
- **slug:** `b-b-d-amico87-bagheria`
- **città:** Bagheria
- **indirizzo:** Via D. d'Amico, 87/Secondo piano, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-d-amico87-bagheria
- **sito:** https://www.facebook.com/bedandbreakfastdamico87/
- **Google Maps:** https://maps.google.com/?cid=60565011606992223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-d-amico87-bagheria.it.html

### 29. B&B Palazzo Corselli
- **id:** `77fc45ad-ad55-4641-a3ac-0f015f935ef6`
- **source:** onboarding
- **slug:** `b-b-palazzo-corselli-ficarazzi`
- **città:** Bagheria
- **indirizzo:** Corso Butera, 100, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-corselli-ficarazzi
- **sito:** https://palazzocorselli.it/
- **Google Maps:** https://maps.google.com/?cid=3796802305967897810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-corselli-ficarazzi.it.html

### 30. B&B Pirriera Aspra Palermo
- **id:** `8fb07be2-3af3-4c1f-a475-4c36361dec9f`
- **source:** onboarding
- **slug:** `b-b-pirriera-aspra-palermo-ficarazzi`
- **città:** Bagheria
- **indirizzo:** Corso Baldassare Scaduto, 95, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pirriera-aspra-palermo-ficarazzi
- **sito:** https://bb-pirriera.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=861699512742829084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pirriera-aspra-palermo-ficarazzi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
