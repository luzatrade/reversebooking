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

## Batch 154 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Saba
- **id:** `1da07e6b-19ce-4a17-9926-d376fba000ce`
- **source:** onboarding
- **slug:** `hotel-villa-saba-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Asiago, 15, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-saba-bellaria-igea-marina
- **sito:** https://www.villasaba.it/
- **Google Maps:** https://maps.google.com/?cid=8843261077722034689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-saba-bellaria-igea-marina.it.html

### 2. Hotel Villa Sole
- **id:** `2c288acd-0edb-4637-8da9-5c6a19ccb61b`
- **source:** onboarding
- **slug:** `hotel-villa-sole-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Plava, 13, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-sole-bellaria-igea-marina
- **sito:** https://www.hotelvillasole.com/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=10954641894051006071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-sole-bellaria-igea-marina.it.html

### 3. Bed and Breakfast Casa Rosella - Country House
- **id:** `27ca39aa-d98d-42df-abb0-77d968e362ff`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-rosella-country-house-bellegra`
- **città:** Bellegra
- **indirizzo:** Via Fontana Fresca, n° 25, 00030 Bellegra RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-rosella-country-house-bellegra
- **sito:** http://www.casarosella.it/
- **Google Maps:** https://maps.google.com/?cid=12594309918406175285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-rosella-country-house-bellegra.it.html

### 4. Bed and Breakfast VITELLIA
- **id:** `d6bec336-3ff8-4f56-85f2-ad0846bee57a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-vitellia-bellegra`
- **città:** Bellegra
- **indirizzo:** Borgo San Nicola, 44, 00030 Bellegra RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-vitellia-bellegra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3189946225919384492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-vitellia-bellegra.it.html

### 5. Le Rocce Degli Equi
- **id:** `618a1aa5-62c1-41bc-9042-3c9e11095b60`
- **source:** onboarding
- **slug:** `le-rocce-degli-equi-bellegra`
- **città:** Bellegra
- **indirizzo:** Viale Ungheria, 6, 00030 Bellegra RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-rocce-degli-equi-bellegra
- **sito:** https://timothyrecommends.com/leroccedegliequi-italy
- **Google Maps:** https://maps.google.com/?cid=17998542213792769168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-rocce-degli-equi-bellegra.it.html

### 6. Agriturismo Lou Saret
- **id:** `8ebd7a8e-9b82-43b9-a56f-6cbcf39240ff`
- **source:** onboarding
- **slug:** `agriturismo-lou-saret-bellino`
- **città:** Bellino
- **indirizzo:** Borgata Chiazale, 27, 12020 Chiazale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lou-saret-bellino
- **sito:** http://www.agriturismolousaret.it/
- **Google Maps:** https://maps.google.com/?cid=11834200692235007160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lou-saret-bellino.it.html

### 7. B&B La Guiette
- **id:** `b4ee67e6-2b24-46b2-8a5d-461e4adff43e`
- **source:** onboarding
- **slug:** `b-b-la-guiette-bellino`
- **città:** Bellino
- **indirizzo:** 12020 Puy CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-guiette-bellino
- **sito:** http://www.laguiette.it/
- **Google Maps:** https://maps.google.com/?cid=10824507427474592414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-guiette-bellino.it.html

### 8. Locanda Alboin La Misun de Ciafrè
- **id:** `dd38a8fb-3277-4d56-b540-5277ebd85cc9`
- **source:** onboarding
- **slug:** `locanda-alboin-la-misun-de-ciafre-bellino`
- **città:** Bellino
- **indirizzo:** 12020 Alboin CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-alboin-la-misun-de-ciafre-bellino
- **sito:** http://www.lalocandadialboin.com/
- **Google Maps:** https://maps.google.com/?cid=5293419835049619994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-alboin-la-misun-de-ciafre-bellino.it.html

### 9. Locanda Alpina L'iero d'Eimà
- **id:** `791beaf2-570a-44e7-94b2-97bc4333967d`
- **source:** onboarding
- **slug:** `locanda-alpina-l-iero-d-eima-bellino`
- **città:** Bellino
- **indirizzo:** Borgata Celle, 19/A, 12020 Bellino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-alpina-l-iero-d-eima-bellino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2712220945650105887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-alpina-l-iero-d-eima-bellino.it.html

### 10. Locanda La Peiro Groso
- **id:** `2370a2ff-dead-4e3d-b4ef-d8365333c544`
- **source:** onboarding
- **slug:** `locanda-la-peiro-groso-bellino`
- **città:** Bellino
- **indirizzo:** Frazione Chianale, 3, 12020 Chianale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-peiro-groso-bellino
- **sito:** http://www.lapeirogroso.com/
- **Google Maps:** https://maps.google.com/?cid=3766016110587332428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-peiro-groso-bellino.it.html

### 11. CAMISI QH
- **id:** `2fabfd67-7d43-48de-8f0c-5a5847f5a5b0`
- **source:** onboarding
- **slug:** `camisi-qh-bellinzago-lombardo`
- **città:** Bellinzago Lombardo
- **indirizzo:** Via della Orombella, 33, 20040 Cascina Orombella MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camisi-qh-bellinzago-lombardo
- **sito:** http://www.camisiqh.it/
- **Google Maps:** https://maps.google.com/?cid=4959362821849091295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camisi-qh-bellinzago-lombardo.it.html

### 12. Agriturismo Helianthus
- **id:** `eb961b91-32a4-41a6-8446-60bcd601f214`
- **source:** onboarding
- **slug:** `agriturismo-helianthus-bellinzago-novarese`
- **città:** Bellinzago Novarese
- **indirizzo:** Via Vallata Ticino, 7, Via Sant'Eusebio, FRAZ, 28047 LOC NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-helianthus-bellinzago-novarese
- **sito:** http://www.helianthus-agriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=7276839595276789609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-helianthus-bellinzago-novarese.it.html

### 13. B&B London 2010
- **id:** `1a842f8e-1263-43c2-9d5c-3430f2fc8e12`
- **source:** onboarding
- **slug:** `b-b-london-2010-bellinzago-novarese`
- **città:** Bellinzago Novarese
- **indirizzo:** Via Don G. Zosi, 1, 21010 Castelnovate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-london-2010-bellinzago-novarese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11514328481720747403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-london-2010-bellinzago-novarese.it.html

### 14. B&B Via Mazzini Mxp
- **id:** `a670d4e8-f5b0-4fc0-a934-c03f1636b16c`
- **source:** onboarding
- **slug:** `b-b-via-mazzini-mxp-bellinzago-novarese`
- **città:** Bellinzago Novarese
- **indirizzo:** Via Giuseppe Mazzini, 8, 21010 Castelnovate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-mazzini-mxp-bellinzago-novarese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2049243912842166939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-mazzini-mxp-bellinzago-novarese.it.html

### 15. B&B Esterina
- **id:** `86b3b65b-059f-4728-902f-9bf77b029663`
- **source:** onboarding
- **slug:** `b-b-esterina-bellizzi`
- **città:** Bellizzi
- **indirizzo:** 84098 Sant'Antonio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-esterina-bellizzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12553799671159504313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-esterina-bellizzi.it.html

### 16. B&B La Villetta Salerno Airport
- **id:** `a991a041-db8a-4405-9090-f0d12ee30a99`
- **source:** onboarding
- **slug:** `b-b-la-villetta-salerno-airport-bellizzi`
- **città:** Bellizzi
- **indirizzo:** Via Monte Terminillo, 4, 84090 Pratole SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villetta-salerno-airport-bellizzi
- **sito:** http://www.lavillettasalerno.com/
- **Google Maps:** https://maps.google.com/?cid=12490521126053684688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villetta-salerno-airport-bellizzi.it.html

### 17. B&B The Princess | Vicino Aeroporto Salerno-Costa D'Amalfi
- **id:** `46a12a07-aa14-4d29-8643-e2b5d0badbe7`
- **source:** onboarding
- **slug:** `b-b-the-princess-vicino-aeroporto-salerno-costa-bellizzi`
- **città:** Bellizzi
- **indirizzo:** Via Papa Pio XI, 21, 84090 Bivio-pratole SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-princess-vicino-aeroporto-salerno-costa-bellizzi
- **sito:** https://www.bbtheprincess.it/
- **Google Maps:** https://maps.google.com/?cid=3911909768250200723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-princess-vicino-aeroporto-salerno-costa-bellizzi.it.html

### 18. B&B CIVICO 152
- **id:** `c4a05898-4eca-4d81-94da-4f3eb6e094aa`
- **source:** onboarding
- **slug:** `b-b-civico-152-bellona`
- **città:** Bellona
- **indirizzo:** Via Nazario Sauro, 152, 81041 Bellona CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico-152-bellona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11006015644066070340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico-152-bellona.it.html

### 19. Habitat Luxury Suites
- **id:** `9536423e-e5cb-4c2f-8708-27a6e66ac435`
- **source:** onboarding
- **slug:** `habitat-luxury-suites-bellona`
- **città:** Bellona
- **indirizzo:** Via Aldo Moro, 4, 81041 Bellona CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/habitat-luxury-suites-bellona
- **sito:** https://habitatluxurysuites.it/?fbclid=PAAaYx2gQ2xpF9xOhs-56SIm9CzVA2C7mw17yGQNeTD8doMenB_uD-Neky3dU
- **Google Maps:** https://maps.google.com/?cid=7431109482260597044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/habitat-luxury-suites-bellona.it.html

### 20. Hotel Al Cavallino Bianco-Triflisco
- **id:** `a14e9e57-083f-41ff-ba7a-8fdbce3e3c9c`
- **source:** onboarding
- **slug:** `hotel-al-cavallino-bianco-triflisco-bellona`
- **città:** Bellona
- **indirizzo:** SP333-III, 31, 81041 Triflisco CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-cavallino-bianco-triflisco-bellona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13089663176841975835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-cavallino-bianco-triflisco-bellona.it.html

### 21. Hotel Miami ️️️
- **id:** `c6631ed3-228e-43e6-9c7f-b5924f5e08bf`
- **source:** onboarding
- **slug:** `hotel-miami-bellona`
- **città:** Bellona
- **indirizzo:** SP 333, 20, 81041 Triflisco CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miami-bellona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17976221646430488871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miami-bellona.it.html

### 22. Medea Resort Hotel & Ricevimenti
- **id:** `dc0779e4-feeb-4ce9-9ad5-b9a517d4308a`
- **source:** onboarding
- **slug:** `medea-resort-hotel-ricevimenti-bellona`
- **città:** Bellona
- **indirizzo:** SP 333, 11, 81041 Triflisco CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/medea-resort-hotel-ricevimenti-bellona
- **sito:** http://www.medearesort.it/
- **Google Maps:** https://maps.google.com/?cid=13164449705764905371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/medea-resort-hotel-ricevimenti-bellona.it.html

### 23. Tenuta San Domenico
- **id:** `3c4e9024-7b07-40e0-81ec-d045a5459ca0`
- **source:** onboarding
- **slug:** `tenuta-san-domenico-bellona`
- **città:** Bellona
- **indirizzo:** Traversa di Via Provinciale, Via Galatina, 81043 Sant'Angelo In Formis CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-domenico-bellona
- **sito:** http://www.tenutasandomenico.it/
- **Google Maps:** https://maps.google.com/?cid=6900706527695527479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-domenico-bellona.it.html

### 24. Villa Vilù
- **id:** `509b50fd-66ef-46d4-b5cd-c2287b6cc22f`
- **source:** onboarding
- **slug:** `villa-vilu-bellosguardo`
- **città:** Bellosguardo
- **indirizzo:** c/da Tufolo, Bellosguardo, Italy, 84020, 84020 Bellosguardo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vilu-bellosguardo
- **sito:** https://www.agriturismovillavilu.it/
- **Google Maps:** https://maps.google.com/?cid=17280670498712238624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vilu-bellosguardo.it.html

### 25. Al torrione
- **id:** `eda69c1d-5480-405e-b32d-f2f0f8899a51`
- **source:** onboarding
- **slug:** `al-torrione-belluno`
- **città:** Belluno
- **indirizzo:** Via Roma, 15, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-torrione-belluno
- **sito:** https://bebaltorrionebelluno.com/
- **Google Maps:** https://maps.google.com/?cid=1816290125075975011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-torrione-belluno.it.html

### 26. Albergo Al Ponte Della Vittoria - Ristorante dai Tedeschi
- **id:** `80935423-620b-435f-8a86-688a0b2f2d71`
- **source:** onboarding
- **slug:** `albergo-al-ponte-della-vittoria-ristorante-dai-t-belluno`
- **città:** Belluno
- **indirizzo:** Via Monte Grappa, 1, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-ponte-della-vittoria-ristorante-dai-t-belluno
- **sito:** https://www.alpontedellavittoria.it/
- **Google Maps:** https://maps.google.com/?cid=8054136475992680147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-ponte-della-vittoria-ristorante-dai-t-belluno.it.html

### 27. Albergo Cappello
- **id:** `7100321b-c2d2-43e3-bed1-3f5df0612028`
- **source:** onboarding
- **slug:** `albergo-cappello-belluno`
- **città:** Belluno
- **indirizzo:** Via Sebastiano Ricci, 8, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cappello-belluno
- **sito:** http://www.albergocappello.com/it/
- **Google Maps:** https://maps.google.com/?cid=3356315460598837438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cappello-belluno.it.html

### 28. Albergo Delle Alpi
- **id:** `077b9476-23f2-4906-b4ea-d68e6501914a`
- **source:** onboarding
- **slug:** `albergo-delle-alpi-belluno`
- **città:** Belluno
- **indirizzo:** Via Jacopo Tasso, 13, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-delle-alpi-belluno
- **sito:** http://www.dellealpi.it/
- **Google Maps:** https://maps.google.com/?cid=8274229635505756344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-delle-alpi-belluno.it.html

### 29. Albergo Mirella
- **id:** `a592fbe8-f90c-491d-a441-4fcd042a0ed2`
- **source:** onboarding
- **slug:** `albergo-mirella-belluno`
- **città:** Belluno
- **indirizzo:** Via Don Giovanni Minzoni, 6, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mirella-belluno
- **sito:** https://albergomirella.top/
- **Google Maps:** https://maps.google.com/?cid=13078545656444216532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mirella-belluno.it.html

### 30. B & B "Al sole di Cavessago"
- **id:** `0a28f815-f97a-4a56-9632-ff205aa5bdb6`
- **source:** onboarding
- **slug:** `b-b-al-sole-di-cavessago-belluno`
- **città:** Belluno
- **indirizzo:** Via della Vigna, 44, 32100 Belluno BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-sole-di-cavessago-belluno
- **sito:** https://www.cavessago.eu/
- **Google Maps:** https://maps.google.com/?cid=14093050225461827925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-sole-di-cavessago-belluno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
