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

## Batch 190 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Sas Abbilas
- **id:** `73667752-041b-4805-a368-84605263decc`
- **source:** onboarding
- **slug:** `agriturismo-sas-abbilas-bonorva`
- **città:** Bonorva
- **indirizzo:** località Mariani, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sas-abbilas-bonorva
- **sito:** https://www.sasabbilas.it/
- **Google Maps:** https://maps.google.com/?cid=13505208438716353435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sas-abbilas-bonorva.it.html

### 2. B&B Fiori di Fiori Andreina
- **id:** `ebbd69e3-bec8-46df-9be4-7fa28bb2b258`
- **source:** onboarding
- **slug:** `b-b-fiori-di-fiori-andreina-bonorva`
- **città:** Bonorva
- **indirizzo:** Via Giacomo Matteotti, 14, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fiori-di-fiori-andreina-bonorva
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2303412366809581166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fiori-di-fiori-andreina-bonorva.it.html

### 3. B&B SAS Coltes
- **id:** `9a6651f1-1450-4059-816b-4867588a0f8e`
- **source:** onboarding
- **slug:** `b-b-sas-coltes-bonorva`
- **città:** Bonorva
- **indirizzo:** Via Leopardi, 8, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sas-coltes-bonorva
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3120280169384274456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sas-coltes-bonorva.it.html

### 4. Civico 9 Affittacamere
- **id:** `6593bad9-1e71-4699-bb0c-db2c40b25723`
- **source:** onboarding
- **slug:** `civico-9-affittacamere-bonorva`
- **città:** Bonorva
- **indirizzo:** Corso Vittorio Emanuele II, 9, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-9-affittacamere-bonorva
- **sito:** https://www.civico9.com/
- **Google Maps:** https://maps.google.com/?cid=1659292666898225142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-9-affittacamere-bonorva.it.html

### 5. Da Pablo B&B
- **id:** `b08355aa-204a-422f-857c-598e296a5cb7`
- **source:** onboarding
- **slug:** `da-pablo-b-b-bonorva`
- **città:** Bonorva
- **indirizzo:** 10 Via Aldo Moro, Via Adelasia di Torres, 10, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-pablo-b-b-bonorva
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5031119986349003710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-pablo-b-b-bonorva.it.html

### 6. SA Domo Tua
- **id:** `06b428ac-23d0-43e2-8c29-ee9ae665bcfb`
- **source:** onboarding
- **slug:** `sa-domo-tua-bonorva`
- **città:** Bonorva
- **indirizzo:** Via Roma, 77, 07012 Bonorva SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-domo-tua-bonorva
- **sito:** http://sadomotua.com.es/
- **Google Maps:** https://maps.google.com/?cid=14491907217491131510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-domo-tua-bonorva.it.html

### 7. I Muri - Piemonte
- **id:** `cafd8818-f57a-460e-a73c-11ac07d8b119`
- **source:** onboarding
- **slug:** `i-muri-piemonte-bonvicino`
- **città:** Bonvicino
- **indirizzo:** Via Muri, 2, 12060 Bonvicino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-muri-piemonte-bonvicino
- **sito:** https://imuri-piemonte.com/
- **Google Maps:** https://maps.google.com/?cid=2500414624072947150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-muri-piemonte-bonvicino.it.html

### 8. Villa Malgrè Tout
- **id:** `455ab80e-fa3e-45a5-a839-1ae76ecf1a86`
- **source:** onboarding
- **slug:** `villa-malgre-tout-bonvicino`
- **città:** Bonvicino
- **indirizzo:** Frazione Rea, n. 14, 12060 Bonvicino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-malgre-tout-bonvicino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16214104057159861766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-malgre-tout-bonvicino.it.html

### 9. Il Boscaiolo è un accogliente B&B vicino L'Aquila, situato a Sassa Scalo a pochi minuti dal centro.
- **id:** `d7ffb91c-fcfe-47ab-b998-476165c41b15`
- **source:** onboarding
- **slug:** `il-boscaiolo-e-un-accogliente-b-b-vicino-l-aquil-borbona`
- **città:** Borbona
- **indirizzo:** Via della Scuola, 5, 67100 Sassa Scalo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-boscaiolo-e-un-accogliente-b-b-vicino-l-aquil-borbona
- **sito:** http://www.ilboscaiololaquila.it/
- **Google Maps:** https://maps.google.com/?cid=11955812296899537137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-boscaiolo-e-un-accogliente-b-b-vicino-l-aquil-borbona.it.html

### 10. Al Capriolo - Locanda Ristorante Chalet
- **id:** `83a62f3f-5af8-48ad-a032-cef29da7ae76`
- **source:** onboarding
- **slug:** `al-capriolo-locanda-ristorante-chalet-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Nazionale, 108, 32040 Vodo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-capriolo-locanda-ristorante-chalet-borca-di-cadore
- **sito:** http://www.alcapriolo.it/
- **Google Maps:** https://maps.google.com/?cid=7045290564734160420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-capriolo-locanda-ristorante-chalet-borca-di-cadore.it.html

### 11. Albergo Edelweiss
- **id:** `1fd63fe8-1b0b-4582-8b15-41ed72541535`
- **source:** onboarding
- **slug:** `albergo-edelweiss-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Mareson, 32012 Mareson-Pecol BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-edelweiss-borca-di-cadore
- **sito:** https://www.zoldoedelweiss.com/
- **Google Maps:** https://maps.google.com/?cid=3762310619400744205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-edelweiss-borca-di-cadore.it.html

### 12. Albergo San Leo
- **id:** `e00a8df8-7a7a-4b25-bdd3-9d5fb68b7e14`
- **source:** onboarding
- **slug:** `albergo-san-leo-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via la Vares, 39, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-leo-borca-di-cadore
- **sito:** https://hotel-san-leo.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=6865140349371533953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-leo-borca-di-cadore.it.html

### 13. Appartamenti Nica e Diego - Nica Sas
- **id:** `8a5bd940-a7e8-46a1-9d9e-c68854a958ad`
- **source:** onboarding
- **slug:** `appartamenti-nica-e-diego-nica-sas-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Olivo Sala, 106B, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-nica-e-diego-nica-sas-borca-di-cadore
- **sito:** http://www.apartmentsindolomites.com/
- **Google Maps:** https://maps.google.com/?cid=16852959210027280546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-nica-e-diego-nica-sas-borca-di-cadore.it.html

### 14. Appartamento Sole
- **id:** `7f8ed51c-facf-4278-b595-8a97b3926ec6`
- **source:** onboarding
- **slug:** `appartamento-sole-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via della Chiesa, 10, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-sole-borca-di-cadore
- **sito:** https://hoteldetails.eu/appartamento-quot-sole-quot-italy
- **Google Maps:** https://maps.google.com/?cid=12346169147898405376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-sole-borca-di-cadore.it.html

### 15. Baita Deona
- **id:** `78590ff1-899f-46c3-95d3-a0b6dae344a3`
- **source:** onboarding
- **slug:** `baita-deona-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Passo Cibiana, Via Pianezze, 61, 32040 Cibiana di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-deona-borca-di-cadore
- **sito:** http://www.baitadeona.it/
- **Google Maps:** https://maps.google.com/?cid=14913559534082024281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-deona-borca-di-cadore.it.html

### 16. Borca di Cadore
- **id:** `2eb53fcc-9811-4168-9aad-4d064832e18b`
- **source:** onboarding
- **slug:** `borca-di-cadore-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Viale della Stazione, 14, 32040 Cancia BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borca-di-cadore-borca-di-cadore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17322542034349669189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borca-di-cadore-borca-di-cadore.it.html

### 17. Dolomiti Lodge ristorante Villa Gaia
- **id:** `06217828-410c-4984-8927-7da9b77e13f2`
- **source:** onboarding
- **slug:** `dolomiti-lodge-ristorante-villa-gaia-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via della Stazione, 13, 32040 Venas di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomiti-lodge-ristorante-villa-gaia-borca-di-cadore
- **sito:** http://www.villagaia.info/
- **Google Maps:** https://maps.google.com/?cid=11748700875744958527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomiti-lodge-ristorante-villa-gaia-borca-di-cadore.it.html

### 18. Hotel Boite
- **id:** `2ecc9be4-9554-4152-84e8-f3174e1259f0`
- **source:** onboarding
- **slug:** `hotel-boite-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Metanopoli, 32040 Corte BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boite-borca-di-cadore
- **sito:** http://www.hotelboite.it/
- **Google Maps:** https://maps.google.com/?cid=14583889896705797596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boite-borca-di-cadore.it.html

### 19. Hotel Villa Ines
- **id:** `9352073f-f428-4f85-97bc-a062283bb507`
- **source:** onboarding
- **slug:** `hotel-villa-ines-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Taulen Marceana, 1, 32040 Villanova BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ines-borca-di-cadore
- **sito:** https://travellingmark.com/villa-ines-italy
- **Google Maps:** https://maps.google.com/?cid=12329758215103234281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ines-borca-di-cadore.it.html

### 20. Residence Corte
- **id:** `d1f8bd16-1338-41c3-bc63-2883dac1b07a`
- **source:** onboarding
- **slug:** `residence-corte-borca-di-cadore`
- **città:** Borca di Cadore
- **indirizzo:** Via Metanopoli, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-corte-borca-di-cadore
- **sito:** http://www.corteresidence.it/
- **Google Maps:** https://maps.google.com/?cid=9336888253816994937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-corte-borca-di-cadore.it.html

### 21. B&B Agli ulivi
- **id:** `45c987d9-4d24-4b38-b051-aaf91f7491e1`
- **source:** onboarding
- **slug:** `b-b-agli-ulivi-bordano`
- **città:** Bordano
- **indirizzo:** Via Val di Fiemme, 15, 33013 Gemona UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agli-ulivi-bordano
- **sito:** https://thehotelsinspect.com/b-amp-b-agli-ulivi-gemona-italy
- **Google Maps:** https://maps.google.com/?cid=11794615864570516834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agli-ulivi-bordano.it.html

### 22. B&B Acqua Di Mare
- **id:** `8c4a3c95-b2df-4e5f-bf77-e56e3ca35b65`
- **source:** onboarding
- **slug:** `b-b-acqua-di-mare-bordighera`
- **città:** Bordighera
- **indirizzo:** Via dei Pescatori, 6, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acqua-di-mare-bordighera
- **sito:** http://www.acquadimare.com/
- **Google Maps:** https://maps.google.com/?cid=1242270558884938291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acqua-di-mare-bordighera.it.html

### 23. CASA ODELLO suite and the sea
- **id:** `fdcf0fba-bf8a-4f65-9a14-c3e05a5209b3`
- **source:** onboarding
- **slug:** `casa-odello-suite-and-the-sea-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Vittorio Veneto, 9, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-odello-suite-and-the-sea-bordighera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17137947797133217701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-odello-suite-and-the-sea-bordighera.it.html

### 24. Gold Hotel
- **id:** `0295630e-d01f-4252-9411-3d1a395793f1`
- **source:** onboarding
- **slug:** `gold-hotel-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Cesare Balbo, 7, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gold-hotel-bordighera
- **sito:** https://www.bordigheragoldhotel.com/?utm_source=google&utm_medium=mybusiness
- **Google Maps:** https://maps.google.com/?cid=764362694984281285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gold-hotel-bordighera.it.html

### 25. Grand Hotel del Mare Resort & Spa
- **id:** `02693c2d-27ed-4d19-9902-4d2ec8d9aa6a`
- **source:** onboarding
- **slug:** `grand-hotel-del-mare-resort-spa-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Portico della Punta, 34, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-del-mare-resort-spa-bordighera
- **sito:** https://ghmresort.com/
- **Google Maps:** https://maps.google.com/?cid=2328208780487924775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-del-mare-resort-spa-bordighera.it.html

### 26. Hotel Elandra
- **id:** `4ed39898-512f-4da0-af9d-c9390384a56a`
- **source:** onboarding
- **slug:** `hotel-elandra-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Vittorio Emanuele II, 61, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elandra-bordighera
- **sito:** http://www.hotelelandra.com/
- **Google Maps:** https://maps.google.com/?cid=2216825960207665016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elandra-bordighera.it.html

### 27. HOTEL LORA
- **id:** `0897dbc9-0eb0-496c-b2ae-ff1ef2ff159c`
- **source:** onboarding
- **slug:** `hotel-lora-bordighera`
- **città:** Bordighera
- **indirizzo:** Via dei Bagni, 1, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lora-bordighera
- **sito:** http://www.lorahotel.it/
- **Google Maps:** https://maps.google.com/?cid=10009614079477794993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lora-bordighera.it.html

### 28. Hotel Marligure
- **id:** `49f4a93b-bcf2-4ccb-ae1a-f357c1a7f304`
- **source:** onboarding
- **slug:** `hotel-marligure-bordighera`
- **città:** Bordighera
- **indirizzo:** SS 1, 22, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marligure-bordighera
- **sito:** http://www.hotelmarligure.it/
- **Google Maps:** https://maps.google.com/?cid=16364136555556364226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marligure-bordighera.it.html

### 29. Hotel Parigi
- **id:** `569aa9b9-4603-4106-ad42-eb153b8db3a3`
- **source:** onboarding
- **slug:** `hotel-parigi-bordighera`
- **città:** Bordighera
- **indirizzo:** Lungomare Argentina, 16-18, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parigi-bordighera
- **sito:** http://www.hotelparigi.com/
- **Google Maps:** https://maps.google.com/?cid=13136758658200080530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parigi-bordighera.it.html

### 30. Hotel Piccolo Lido
- **id:** `37ff2b76-c504-4796-a7da-e34b2cb58268`
- **source:** onboarding
- **slug:** `hotel-piccolo-lido-bordighera`
- **città:** Bordighera
- **indirizzo:** Lungomare Argentina, 2, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-lido-bordighera
- **sito:** http://www.hotelpiccololido.it/
- **Google Maps:** https://maps.google.com/?cid=17528839205677802957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-lido-bordighera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
