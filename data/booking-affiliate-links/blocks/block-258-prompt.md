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

## Batch 258 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Alla Scoperta delle Marche
- **id:** `68f4efd3-7963-4618-8de3-535d3ffb5b45`
- **source:** onboarding
- **slug:** `alla-scoperta-delle-marche-camerino`
- **città:** Camerino
- **indirizzo:** Via Andrea D’Accorso sn, Località Le Mosse, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-scoperta-delle-marche-camerino
- **sito:** https://www.allascopertadellemarche.it/
- **Google Maps:** https://maps.google.com/?cid=5038929401296404796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-scoperta-delle-marche-camerino.it.html

### 2. B&B Caselunghe
- **id:** `09b8544f-23d8-4992-b417-6d024c8001e9`
- **source:** onboarding
- **slug:** `b-b-caselunghe-camerino`
- **città:** Camerino
- **indirizzo:** Loc.Caselunghe, 2, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caselunghe-camerino
- **sito:** https://www.camerino-caselunghe.it/
- **Google Maps:** https://maps.google.com/?cid=7303292196076885755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caselunghe-camerino.it.html

### 3. Borgo Colle Ridente
- **id:** `95d7a8d6-5913-497c-a5ae-056d583fd329`
- **source:** onboarding
- **slug:** `borgo-colle-ridente-camerino`
- **città:** Camerino
- **indirizzo:** via Colle Ridente 2, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-colle-ridente-camerino
- **sito:** http://www.colleridente.it/
- **Google Maps:** https://maps.google.com/?cid=3788678652035957059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-colle-ridente-camerino.it.html

### 4. Borgo de' Varano by Hotel I Duchi
- **id:** `f9bef950-98c6-44c8-b27a-7168cd048b26`
- **source:** onboarding
- **slug:** `borgo-de-varano-by-hotel-i-duchi-camerino`
- **città:** Camerino
- **indirizzo:** Piazza Macallè, 3, 62032 Morro MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-de-varano-by-hotel-i-duchi-camerino
- **sito:** http://borgodevarano.it/
- **Google Maps:** https://maps.google.com/?cid=10996858325959667127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-de-varano-by-hotel-i-duchi-camerino.it.html

### 5. Country House Le Calvie
- **id:** `eda2cc2f-345b-47f2-b13f-c8b5c1268454`
- **source:** onboarding
- **slug:** `country-house-le-calvie-camerino`
- **città:** Camerino
- **indirizzo:** Loc. Calvie, 2, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-le-calvie-camerino
- **sito:** http://www.lecalvie.it/
- **Google Maps:** https://maps.google.com/?cid=18341431347317634074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-le-calvie-camerino.it.html

### 6. Country luxury lodge
- **id:** `ecf4a06b-50e3-4699-bb36-e949c9857f79`
- **source:** onboarding
- **slug:** `country-luxury-lodge-camerino`
- **città:** Camerino
- **indirizzo:** Frazione Sentino, 2, 62032 Sentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-luxury-lodge-camerino
- **sito:** https://globostay.com/country-luxury-lodge-macerata
- **Google Maps:** https://maps.google.com/?cid=14616956644788813297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-luxury-lodge-camerino.it.html

### 7. La Casa di Elena
- **id:** `b0abbc77-26a1-4ba3-ad57-e3cbc05c57e7`
- **source:** onboarding
- **slug:** `la-casa-di-elena-camerino`
- **città:** Camerino
- **indirizzo:** Località Palentuccio, 1, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-elena-camerino
- **sito:** http://www.lacasadielena.eu/
- **Google Maps:** https://maps.google.com/?cid=11713280279795184209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-elena-camerino.it.html

### 8. Relais Villa Fornari
- **id:** `08275bd1-2ac4-4219-b198-adc52c49fc7a`
- **source:** onboarding
- **slug:** `relais-villa-fornari-camerino`
- **città:** Camerino
- **indirizzo:** Località Calvie, 1/2, 62032 Camerino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-fornari-camerino
- **sito:** http://www.villafornari.it/
- **Google Maps:** https://maps.google.com/?cid=13509119113323289145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-fornari-camerino.it.html

### 9. Agriturismo Capocanto
- **id:** `194f9d4e-81c3-4761-a399-9cf416bfca5d`
- **source:** onboarding
- **slug:** `agriturismo-capocanto-camerota`
- **città:** Camerota
- **indirizzo:** Località Canto, 84059 Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-capocanto-camerota
- **sito:** http://www.capocanto.it/
- **Google Maps:** https://maps.google.com/?cid=13119701070385006264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-capocanto-camerota.it.html

### 10. Albergo Marla
- **id:** `6d144458-2f23-41f9-9730-ed783e1e1932`
- **source:** onboarding
- **slug:** `albergo-marla-camerota`
- **città:** Camerota
- **indirizzo:** Via Bolivar, 128, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-marla-camerota
- **sito:** http://www.albergomarla.it/
- **Google Maps:** https://maps.google.com/?cid=6109168442783378740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-marla-camerota.it.html

### 11. Albergo Riccio – Hotel a Marina di Camerota
- **id:** `fd911773-30f9-4498-a2a7-803491f0eb46`
- **source:** onboarding
- **slug:** `albergo-riccio-hotel-a-marina-di-camerota-camerota`
- **città:** Camerota
- **indirizzo:** Lungomare Trieste, 93, 84059 Marina SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-riccio-hotel-a-marina-di-camerota-camerota
- **sito:** https://www.albergoriccio.it/
- **Google Maps:** https://maps.google.com/?cid=17231787676865810718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-riccio-hotel-a-marina-di-camerota-camerota.it.html

### 12. Albergo Santa Caterina
- **id:** `62c902a8-3385-4e01-8d33-9be857eb3bec`
- **source:** onboarding
- **slug:** `albergo-santa-caterina-camerota`
- **città:** Camerota
- **indirizzo:** Via Indipendenza, 53, 84064 Palinuro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-santa-caterina-camerota
- **sito:** http://www.albergosantacaterina.com/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness&utm_content=albergo
- **Google Maps:** https://maps.google.com/?cid=8129124907633325606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-santa-caterina-camerota.it.html

### 13. B&b VerdeMare Camerota
- **id:** `e40d263d-a926-4342-9961-e2bba5bf1a60`
- **source:** onboarding
- **slug:** `b-b-verdemare-camerota-camerota`
- **città:** Camerota
- **indirizzo:** Via Giardino, 15, 84059 Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verdemare-camerota-camerota
- **sito:** http://www.bbverdemarecamerota.it/
- **Google Maps:** https://maps.google.com/?cid=11668580252837616922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verdemare-camerota-camerota.it.html

### 14. Cilento Dreams Village
- **id:** `d30af898-a5f3-4f98-8b79-b89efa4ccefd`
- **source:** onboarding
- **slug:** `cilento-dreams-village-camerota`
- **città:** Camerota
- **indirizzo:** Via Sirene III, SNC, 84059 Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cilento-dreams-village-camerota
- **sito:** https://www.cilentodreamsvillage.com/
- **Google Maps:** https://maps.google.com/?cid=6444155093140560969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cilento-dreams-village-camerota.it.html

### 15. CinqueStelle Albergo del centro storico
- **id:** `20de1c3b-2b28-4384-95a6-8469ca52959d`
- **source:** onboarding
- **slug:** `cinquestelle-albergo-del-centro-storico-camerota`
- **città:** Camerota
- **indirizzo:** Via S. Maria, 24, 84064 Palinuro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cinquestelle-albergo-del-centro-storico-camerota
- **sito:** http://www.villacinquestelle.it/
- **Google Maps:** https://maps.google.com/?cid=8312926744963800909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cinquestelle-albergo-del-centro-storico-camerota.it.html

### 16. Hotel Baia delle Sirene
- **id:** `5e6303a5-6d5d-4a56-9794-4312442a513b`
- **source:** onboarding
- **slug:** `hotel-baia-delle-sirene-camerota`
- **città:** Camerota
- **indirizzo:** Località Sirene, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baia-delle-sirene-camerota
- **sito:** http://www.baiadellesirene.it/
- **Google Maps:** https://maps.google.com/?cid=15685037354077929062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baia-delle-sirene-camerota.it.html

### 17. Hotel Calanca
- **id:** `d9e69fa3-32a0-4568-81a5-37eee23f069b`
- **source:** onboarding
- **slug:** `hotel-calanca-camerota`
- **città:** Camerota
- **indirizzo:** Via L. Mazzeo, 18, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calanca-camerota
- **sito:** http://www.hotelcalanca.com/
- **Google Maps:** https://maps.google.com/?cid=7219292841646321178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calanca-camerota.it.html

### 18. Hotel Delfino – Hotel a Marina di Camerota
- **id:** `63852c8b-a6a0-4bd7-9051-8de70aa4a42d`
- **source:** onboarding
- **slug:** `hotel-delfino-hotel-a-marina-di-camerota-camerota`
- **città:** Camerota
- **indirizzo:** Via Bolivar, 55, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delfino-hotel-a-marina-di-camerota-camerota
- **sito:** https://www.albergodelfino.it/
- **Google Maps:** https://maps.google.com/?cid=421985407576513162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delfino-hotel-a-marina-di-camerota-camerota.it.html

### 19. Hotel La Torre
- **id:** `6db9fbf8-1088-49ae-9802-e84b102b4d21`
- **source:** onboarding
- **slug:** `hotel-la-torre-camerota`
- **città:** Camerota
- **indirizzo:** Via Porto, 5, 84051 Palinuro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-torre-camerota
- **sito:** http://www.latorrepalinuro.it/
- **Google Maps:** https://maps.google.com/?cid=3885299765785570160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-torre-camerota.it.html

### 20. Hotel Santa Rosalia
- **id:** `8327fb7d-7638-4941-87f0-b7898a85466a`
- **source:** onboarding
- **slug:** `hotel-santa-rosalia-camerota`
- **città:** Camerota
- **indirizzo:** Via Sirene, 7, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-rosalia-camerota
- **sito:** https://www.hotelsantarosalia.it/
- **Google Maps:** https://maps.google.com/?cid=10370813574265111521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-rosalia-camerota.it.html

### 21. Il Sogno di Teresa
- **id:** `9519634a-c517-4b1b-b5fb-e926cdeb8c50`
- **source:** onboarding
- **slug:** `il-sogno-di-teresa-camerota`
- **città:** Camerota
- **indirizzo:** Via S. Vito, SNC, 84059 Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sogno-di-teresa-camerota
- **sito:** http://il-sogno-di-teresa.org.es/
- **Google Maps:** https://maps.google.com/?cid=17894488599652194521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sogno-di-teresa-camerota.it.html

### 22. Park Hotel Cilento
- **id:** `6729f48c-28f5-4033-8922-0854add67f8a`
- **source:** onboarding
- **slug:** `park-hotel-cilento-camerota`
- **città:** Camerota
- **indirizzo:** Via Sirene, 32, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-cilento-camerota
- **sito:** http://www.parkhotelcilento.it/
- **Google Maps:** https://maps.google.com/?cid=14419949995534319651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-cilento-camerota.it.html

### 23. Relais Pian delle Starze
- **id:** `97274354-aab5-48ff-802e-2f396ac205bd`
- **source:** onboarding
- **slug:** `relais-pian-delle-starze-camerota`
- **città:** Camerota
- **indirizzo:** Contrada Monte di Luna, Località Starza, snc, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-pian-delle-starze-camerota
- **sito:** https://www.hotelrelaispiandellestarze.it/
- **Google Maps:** https://maps.google.com/?cid=4275184456087800221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-pian-delle-starze-camerota.it.html

### 24. Villaggio Blue Marine - Mini Parco Acquatico
- **id:** `eed14613-0521-4ff1-a335-36f4a90bf7a3`
- **source:** onboarding
- **slug:** `villaggio-blue-marine-mini-parco-acquatico-camerota`
- **città:** Camerota
- **indirizzo:** Via Sirene, 44, 84059 Marina di Camerota SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-blue-marine-mini-parco-acquatico-camerota
- **sito:** https://www.bluemarine.it/
- **Google Maps:** https://maps.google.com/?cid=15266459719551446916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-blue-marine-mini-parco-acquatico-camerota.it.html

### 25. B&B Il Rifugio - bed-and-breakfast
- **id:** `26c21d50-4d79-42c2-a09c-0c8fd2cca0eb`
- **source:** onboarding
- **slug:** `b-b-il-rifugio-bed-and-breakfast-camigliano`
- **città:** Camigliano
- **indirizzo:** 81050 Camigliano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rifugio-bed-and-breakfast-camigliano
- **sito:** https://beb.it/ilrifugiocamigliano
- **Google Maps:** https://maps.google.com/?cid=1576414053689072805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rifugio-bed-and-breakfast-camigliano.it.html

### 26. Il Partenone Resort Hotel Bronzi Holidays Srl
- **id:** `7cbf9e20-f9d3-4b17-a27e-7def085966b6`
- **source:** onboarding
- **slug:** `il-partenone-resort-hotel-bronzi-holidays-srl-camini`
- **città:** Camini
- **indirizzo:** Contrada Guardia, 1, 89040 Riace Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-partenone-resort-hotel-bronzi-holidays-srl-camini
- **sito:** http://www.ilpartenonehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7265427570484364581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-partenone-resort-hotel-bronzi-holidays-srl-camini.it.html

### 27. Ospitalità Diffusa Jungi Mundu
- **id:** `47e1a107-e090-400c-9428-c0237e6bc214`
- **source:** onboarding
- **slug:** `ospitalita-diffusa-jungi-mundu-camini`
- **città:** Camini
- **indirizzo:** Via Fontana, 89040 Camini RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitalita-diffusa-jungi-mundu-camini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9011482351004304151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitalita-diffusa-jungi-mundu-camini.it.html

### 28. Residence Regina
- **id:** `8003087f-5db5-4890-838b-bb5dd05d6b6c`
- **source:** onboarding
- **slug:** `residence-regina-camini`
- **città:** Camini
- **indirizzo:** Via Cristoforo Colombo, snc, 89046 Marina di Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-regina-camini
- **sito:** https://residence-regina.miglioriviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=17671116436847881536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-regina-camini.it.html

### 29. Sabbia D'oro Hotel
- **id:** `59f43868-a980-4509-ba54-cad3359b47e5`
- **source:** onboarding
- **slug:** `sabbia-d-oro-hotel-camini`
- **città:** Camini
- **indirizzo:** Via Europa, Lungomare Cristoforo Colombo, 20, 89046 Marina di Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sabbia-d-oro-hotel-camini
- **sito:** http://www.hotelsabbiadoro.it/
- **Google Maps:** https://maps.google.com/?cid=2048997449772116594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sabbia-d-oro-hotel-camini.it.html

### 30. affittacamere All'Antico Borgo
- **id:** `986e394d-c9d9-404b-b1a9-fe8fcdba8415`
- **source:** onboarding
- **slug:** `affittacamere-all-antico-borgo-bertiolo`
- **città:** Camino
- **indirizzo:** Via Tagliamento, 16, 33030 Camino Al Tagliamento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-all-antico-borgo-bertiolo
- **sito:** http://www.bed-and-breakfast.it/
- **Google Maps:** https://maps.google.com/?cid=17037195169204589771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-all-antico-borgo-bertiolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
