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

## Batch 338 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Alceste
- **id:** `091d4ceb-58bc-4f6d-ad3e-dbac45ff6207`
- **source:** onboarding
- **slug:** `hotel-alceste-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Alceste, 21, 91022 Marinella TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alceste-castelvetrano
- **sito:** http://www.hotelalceste.it/
- **Google Maps:** https://maps.google.com/?cid=17085187171103492439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alceste-castelvetrano.it.html

### 2. Palazzo al Carmine Dimora Storica
- **id:** `8c0e52a2-56f7-4a3e-b9ac-ced17622f2e0`
- **source:** onboarding
- **slug:** `palazzo-al-carmine-dimora-storica-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Giacomo Leopardi, 25, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-al-carmine-dimora-storica-castelvetrano
- **sito:** http://www.palazzoalcarmine.it/
- **Google Maps:** https://maps.google.com/?cid=10258982471352916211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-al-carmine-dimora-storica-castelvetrano.it.html

### 3. Triscinamare
- **id:** `52f5b451-ac64-4230-8a5e-1d4345559aaa`
- **source:** onboarding
- **slug:** `triscinamare-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via del Mediterraneo, 233, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/triscinamare-castelvetrano
- **sito:** http://www.triscinamare.it/
- **Google Maps:** https://maps.google.com/?cid=17853413766785618561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/triscinamare-castelvetrano.it.html

### 4. B&B la Viola
- **id:** `951597da-adfa-4069-b03a-5f16be39c74e`
- **source:** onboarding
- **slug:** `b-b-la-viola-acquanegra-cremonese`
- **città:** Castelvetro Piacentino
- **indirizzo:** Via Rapari Pallavicini, 36, 29010 Castelvetro Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-viola-acquanegra-cremonese
- **sito:** http://laviolabeb.com/
- **Google Maps:** https://maps.google.com/?cid=12530071361647620472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-viola-acquanegra-cremonese.it.html

### 5. Hotel Parco
- **id:** `e7e7b36e-20b6-43ad-91f9-008700622833`
- **source:** onboarding
- **slug:** `hotel-parco-acquanegra-cremonese`
- **città:** Castelvetro Piacentino
- **indirizzo:** Dei Due Ponti, 5, 29010 Castelvetro Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-acquanegra-cremonese
- **sito:** http://www.hotelparco.it/
- **Google Maps:** https://maps.google.com/?cid=5288375879281290602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-acquanegra-cremonese.it.html

### 6. Le Maginot
- **id:** `f68f2f01-bb4a-4623-8376-b9b9b801a233`
- **source:** onboarding
- **slug:** `le-maginot-acquanegra-cremonese`
- **città:** Castelvetro Piacentino
- **indirizzo:** Località Babina, 6, 29010 Castelvetro Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-maginot-acquanegra-cremonese
- **sito:** https://lemaginot.it/
- **Google Maps:** https://maps.google.com/?cid=8890562286954849347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-maginot-acquanegra-cremonese.it.html

### 7. Albergo Aurora
- **id:** `58226596-7c92-4fd2-93ef-08c6cc3b8bf3`
- **source:** onboarding
- **slug:** `albergo-aurora-castenaso`
- **città:** Castenaso
- **indirizzo:** Via P. C. S. Nasica, 110, 40055 Castenaso BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aurora-castenaso
- **sito:** http://www.albergoaurorasrl.it/
- **Google Maps:** https://maps.google.com/?cid=1488662265811911696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aurora-castenaso.it.html

### 8. B&B HOLE6
- **id:** `065c41de-fe14-4000-b543-2049420058f2`
- **source:** onboarding
- **slug:** `b-b-hole6-castenaso`
- **città:** Castenaso
- **indirizzo:** Via Chiusa Nuova, 8/4, 40055 Castenaso BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hole6-castenaso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13250073186596002499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hole6-castenaso.it.html

### 9. bblovebologna
- **id:** `633a7904-5357-4a9e-8574-990ca96a6c8f`
- **source:** onboarding
- **slug:** `bblovebologna-castenaso`
- **città:** Castenaso
- **indirizzo:** Via Dorando Petri, 2, 40055 Castenaso BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bblovebologna-castenaso
- **sito:** https://www.bblovebologna.com/
- **Google Maps:** https://maps.google.com/?cid=17211596164530288765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bblovebologna-castenaso.it.html

### 10. Hotel Ferretti Majestic House
- **id:** `1fe3aa9e-61ec-495f-90a8-ee90c1182273`
- **source:** onboarding
- **slug:** `hotel-ferretti-majestic-house-castenedolo`
- **città:** Castenedolo
- **indirizzo:** Via Brescia, 49, 25014 Castenedolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferretti-majestic-house-castenedolo
- **sito:** https://www.majestichouse.it/?utm_source=google&utm_medium=local&utm_campaign=google-business&utm_content=site-link
- **Google Maps:** https://maps.google.com/?cid=4106058051566267671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferretti-majestic-house-castenedolo.it.html

### 11. Hotel Santa Giulia
- **id:** `7430d88a-e410-4f09-8704-7722e3e24d8e`
- **source:** onboarding
- **slug:** `hotel-santa-giulia-castenedolo`
- **città:** Castenedolo
- **indirizzo:** Via Sandro Pertini, 16, 25014 Castenedolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-giulia-castenedolo
- **sito:** https://travellingmark.com/santa-giulia-italy
- **Google Maps:** https://maps.google.com/?cid=16124965848290381745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-giulia-castenedolo.it.html

### 12. Agriturismo Torsivì
- **id:** `2fa10032-ec35-41a1-a609-b007fa20e0c7`
- **source:** onboarding
- **slug:** `agriturismo-torsivi-carro`
- **città:** Castiglione Chiavarese
- **indirizzo:** Località Torsivi, 16030 Castiglione Chiavarese GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torsivi-carro
- **sito:** http://www.torsivi.it/
- **Google Maps:** https://maps.google.com/?cid=1447935740657704328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torsivi-carro.it.html

### 13. Bar Albergo Ristorante Il Ponte
- **id:** `2ddf945e-4731-4fdd-a9ea-39a5bc648bc5`
- **source:** onboarding
- **slug:** `bar-albergo-ristorante-il-ponte-cantagallo`
- **città:** Castiglione dei Pepoli
- **indirizzo:** Via G. Pepoli, 32, 40035 Castiglione dei Pepoli BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-albergo-ristorante-il-ponte-cantagallo
- **sito:** http://albergo-ilponte.it/
- **Google Maps:** https://maps.google.com/?cid=15526695395670917456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-albergo-ristorante-il-ponte-cantagallo.it.html

### 14. La rosa dei Pepoli
- **id:** `707cbf35-6d34-465e-bc75-99e958a22b38`
- **source:** onboarding
- **slug:** `la-rosa-dei-pepoli-castiglione-dei-pepoli`
- **città:** Castiglione dei Pepoli
- **indirizzo:** Piazza Libertà, 28, 40035 Castiglione dei Pepoli BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-dei-pepoli-castiglione-dei-pepoli
- **sito:** https://www.larosadeipepoli.it/
- **Google Maps:** https://maps.google.com/?cid=12874960647720015114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-dei-pepoli-castiglione-dei-pepoli.it.html

### 15. Hotel Ristorante La Grotta
- **id:** `6117dcf7-24fc-47f0-8cf6-2f07d4ab9018`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-grotta-calcinato`
- **città:** Castiglione delle Stiviere
- **indirizzo:** Via dei Mandorli, 22, 46043 Castiglione delle Stiviere MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-grotta-calcinato
- **sito:** https://www.lagrottahotel-castiglione.com/
- **Google Maps:** https://maps.google.com/?cid=8602025217540683722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-grotta-calcinato.it.html

### 16. La Stazione Hotel(LA VECCHIA TRAMVIA)
- **id:** `5cf78bca-c0b1-4964-a7fa-033e100f09f2`
- **source:** onboarding
- **slug:** `la-stazione-hotel-la-vecchia-tramvia-acquafredda`
- **città:** Castiglione delle Stiviere
- **indirizzo:** Viale Erasmo Boschetti, 51, 46043 Castiglione delle Stiviere MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-hotel-la-vecchia-tramvia-acquafredda
- **sito:** http://www.lavecchiatramviacamere.it/bar_caffe_stazione.html
- **Google Maps:** https://maps.google.com/?cid=16562154373008782640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-hotel-la-vecchia-tramvia-acquafredda.it.html

### 17. Affittacamere Bellavista
- **id:** `3b42a950-50a4-4a4f-a444-545d1cc7e4fe`
- **source:** onboarding
- **slug:** `affittacamere-bellavista-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via S. Francesco, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bellavista-castiglione-di-sicilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=713904444408782322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bellavista-castiglione-di-sicilia.it.html

### 18. Agriturismo, Bedandbreakfast, Ghiritina
- **id:** `774883e8-58a2-4d0c-8c17-52d49f727e66`
- **source:** onboarding
- **slug:** `agriturismo-bedandbreakfast-ghiritina-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Contrada Ghiritina, 98034 Francavilla di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bedandbreakfast-ghiritina-castiglione-di-sicilia
- **sito:** https://ghiritina.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=11307524248337999666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bedandbreakfast-ghiritina-castiglione-di-sicilia.it.html

### 19. Albergo Diffuso Borgo Santa Caterina "Quartiere Ebraico"
- **id:** `c7fdc0b5-6009-421d-89e8-c17d1bb8d7e5`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-santa-caterina-quartiere-e-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Sottotenente Mazza, 10, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-santa-caterina-quartiere-e-castiglione-di-sicilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2989983020406467855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-santa-caterina-quartiere-e-castiglione-di-sicilia.it.html

### 20. Animosa Suites
- **id:** `7fdddf3c-d422-4909-823a-37ccf77c854b`
- **source:** onboarding
- **slug:** `animosa-suites-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Guglielmo Marconi, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/animosa-suites-castiglione-di-sicilia
- **sito:** http://animosasuites.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=15224099494531840452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/animosa-suites-castiglione-di-sicilia.it.html

### 21. B&B - Country house- Il Tanaceto
- **id:** `d8840418-861a-421a-8e0d-1c573ce7426f`
- **source:** onboarding
- **slug:** `b-b-country-house-il-tanaceto-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Contrada Nemmi, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-country-house-il-tanaceto-castiglione-di-sicilia
- **sito:** http://www.iltanaceto.it/
- **Google Maps:** https://maps.google.com/?cid=15890177413947054722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-country-house-il-tanaceto-castiglione-di-sicilia.it.html

### 22. B&B Le Vie del Borgo
- **id:** `9ab1c6f2-2b60-401b-8907-a1988bcb74c3`
- **source:** onboarding
- **slug:** `b-b-le-vie-del-borgo-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** via maggiore baracca, 5, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-vie-del-borgo-castiglione-di-sicilia
- **sito:** https://www.bella-sicilia.it/bb-le-vie-del-borgo/
- **Google Maps:** https://maps.google.com/?cid=13510277099497142684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-vie-del-borgo-castiglione-di-sicilia.it.html

### 23. Casa Fiore del Borgo
- **id:** `5f9372fa-3d1c-4a61-8ef9-2d62152bc796`
- **source:** onboarding
- **slug:** `casa-fiore-del-borgo-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Dante Alighieri, 8, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fiore-del-borgo-castiglione-di-sicilia
- **sito:** https://www.casafioredelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=15516119468369654472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fiore-del-borgo-castiglione-di-sicilia.it.html

### 24. Casa Fiore nella Roccia
- **id:** `db2c5102-45b2-485d-9afc-f364317377a2`
- **source:** onboarding
- **slug:** `casa-fiore-nella-roccia-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Madonna della Catena, 82, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fiore-nella-roccia-castiglione-di-sicilia
- **sito:** https://www.sognidiroccia.it/
- **Google Maps:** https://maps.google.com/?cid=11101019211408170443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fiore-nella-roccia-castiglione-di-sicilia.it.html

### 25. Cento Tarì Guest House
- **id:** `46ef620d-7cf8-408b-888f-358e8983d470`
- **source:** onboarding
- **slug:** `cento-tari-guest-house-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Regina Margherita, 28, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cento-tari-guest-house-castiglione-di-sicilia
- **sito:** http://www.centotari.com/
- **Google Maps:** https://maps.google.com/?cid=3011586714936871581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cento-tari-guest-house-castiglione-di-sicilia.it.html

### 26. Hotel Federico II
- **id:** `5496f1e5-7dfa-464c-9acf-c8e305fa436d`
- **source:** onboarding
- **slug:** `hotel-federico-ii-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Maggiore Baracca, 2, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-federico-ii-castiglione-di-sicilia
- **sito:** http://www.hotelfedericosecondo.com/
- **Google Maps:** https://maps.google.com/?cid=15241666597645662329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-federico-ii-castiglione-di-sicilia.it.html

### 27. Hotel Florio
- **id:** `8c35601c-2955-413f-8c92-64d89d1eda2b`
- **source:** onboarding
- **slug:** `hotel-florio-castiglione-di-sicilia`
- **città:** Castiglione di Sicilia
- **indirizzo:** Via Biblioteca Villadicanense, 10, 95012 Castiglione di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-florio-castiglione-di-sicilia
- **sito:** https://hotel-florio.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=9236525807219423954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-florio-castiglione-di-sicilia.it.html

### 28. Sydney B&B
- **id:** `42a666d8-0d7a-488e-8d98-9a53f13e6cf5`
- **source:** onboarding
- **slug:** `sydney-b-b-belmonte-del-sannio`
- **città:** Castiglione Messer Marino
- **indirizzo:** Via Fonte Lava, 21, 66033 Castiglione Messer Marino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sydney-b-b-belmonte-del-sannio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5928260850730470517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sydney-b-b-belmonte-del-sannio.it.html

### 29. Agriturismo Fiorenire
- **id:** `1783c7f2-0a11-4894-aa82-08ecc3d0d4e2`
- **source:** onboarding
- **slug:** `agriturismo-fiorenire-castignano`
- **città:** Castignano
- **indirizzo:** C. da Filette, 9, 63072 Castignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fiorenire-castignano
- **sito:** http://www.agriturismofiorenire.com/
- **Google Maps:** https://maps.google.com/?cid=3686714221399106227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fiorenire-castignano.it.html

### 30. Ristorante Hotel Teta
- **id:** `988d6dce-294c-4239-b6ab-cd4054bc5359`
- **source:** onboarding
- **slug:** `ristorante-hotel-teta-castignano`
- **città:** Castignano
- **indirizzo:** Via Borgo Garibaldi, 120, 63072 Castignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-teta-castignano
- **sito:** http://www.hotelristoranteteta.it/
- **Google Maps:** https://maps.google.com/?cid=7459854355905191835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-teta-castignano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
