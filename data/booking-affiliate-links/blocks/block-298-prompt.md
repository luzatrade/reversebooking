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

## Batch 298 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Fornace - Caravaggio
- **id:** `65fbf4d3-d0b1-4907-bfbf-bf3da52f6536`
- **source:** onboarding
- **slug:** `agriturismo-la-fornace-caravaggio-caravaggio`
- **città:** Caravaggio
- **indirizzo:** Via Guglielmo Oberdan, snc, 24043 Caravaggio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fornace-caravaggio-caravaggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12679608456603968646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fornace-caravaggio-caravaggio.it.html

### 2. Albergo Dimora Storica Ristorante Tre Re
- **id:** `d6979492-faed-4a7c-a3a1-b53869823241`
- **source:** onboarding
- **slug:** `albergo-dimora-storica-ristorante-tre-re-caravaggio`
- **città:** Caravaggio
- **indirizzo:** Viale Giovanni XXIII, 23, 24043 Caravaggio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dimora-storica-ristorante-tre-re-caravaggio
- **sito:** http://www.albergotrere.it/
- **Google Maps:** https://maps.google.com/?cid=10988168247268319565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dimora-storica-ristorante-tre-re-caravaggio.it.html

### 3. Agriturismo casa Ferrari
- **id:** `fce03628-193a-4957-9e80-5a8eb0976a4e`
- **source:** onboarding
- **slug:** `agriturismo-casa-ferrari-caravonica`
- **città:** Caravonica
- **indirizzo:** Via regia S.n, 18021 Caravonica IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-ferrari-caravonica
- **sito:** https://www.agriturismocasaferrari.it/
- **Google Maps:** https://maps.google.com/?cid=7713157759447154922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-ferrari-caravonica.it.html

### 4. Hotel Mayola
- **id:** `31944a7a-0104-46ff-a3ab-5488371763fb`
- **source:** onboarding
- **slug:** `hotel-mayola-caravonica`
- **città:** Caravonica
- **indirizzo:** Via Corsica, 20, 18016 San Bartolomeo al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mayola-caravonica
- **sito:** https://www.hotelmayola.it/
- **Google Maps:** https://maps.google.com/?cid=17137278663017695218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mayola-caravonica.it.html

### 5. Hotel Ristorante La Marina
- **id:** `14140c52-08f3-4ae1-96a7-72b79e5de868`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-marina-caravonica`
- **città:** Caravonica
- **indirizzo:** Via Moreno, 2, 18016 San Bartolomeo al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-marina-caravonica
- **sito:** http://www.hotel-la-marina.it/
- **Google Maps:** https://maps.google.com/?cid=2894583617087803309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-marina-caravonica.it.html

### 6. Hotel San Matteo
- **id:** `6fa68c96-cd6c-438b-8aaa-089e7de756fe`
- **source:** onboarding
- **slug:** `hotel-san-matteo-caravonica`
- **città:** Caravonica
- **indirizzo:** Via Faraldi, 77, 18016 San Bartolomeo al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-matteo-caravonica
- **sito:** http://www.hotelsanmatteo.it/
- **Google Maps:** https://maps.google.com/?cid=10027200669029995795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-matteo-caravonica.it.html

### 7. L'ULIVO di SEMPRE
- **id:** `edc4866b-b3fc-4d67-9052-5e2f25f3225e`
- **source:** onboarding
- **slug:** `l-ulivo-di-sempre-caravonica`
- **città:** Caravonica
- **indirizzo:** Via Caduti al Passo del Ginestro, 4 fraz. Chiusanico ria IM,, 18023 Torria IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ulivo-di-sempre-caravonica
- **sito:** http://www.ulivodisempre.com/
- **Google Maps:** https://maps.google.com/?cid=17390591479773432007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ulivo-di-sempre-caravonica.it.html

### 8. B&B L'Infinito
- **id:** `1685bd8d-11db-4133-b670-7b733d7665e8`
- **source:** onboarding
- **slug:** `b-b-l-infinito-carbognano`
- **città:** Carbognano
- **indirizzo:** Via Aldo Moro, 13, 01030 Carbognano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-infinito-carbognano
- **sito:** https://www.bbinfinito.com/
- **Google Maps:** https://maps.google.com/?cid=16522836145653371434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-infinito-carbognano.it.html

### 9. Dimore Santa Maria
- **id:** `3c47b30d-228c-423c-a20c-550f7171145c`
- **source:** onboarding
- **slug:** `dimore-santa-maria-carbognano`
- **città:** Carbognano
- **indirizzo:** Via San Maria, 5, 01030 Carbognano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-santa-maria-carbognano
- **sito:** https://www.dimoresantamaria.it/
- **Google Maps:** https://maps.google.com/?cid=5990365070718084287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-santa-maria-carbognano.it.html

### 10. Country House
- **id:** `8843c4f1-2aff-46e9-80be-49da85cb860e`
- **source:** onboarding
- **slug:** `country-house-carbonara-al-ticino`
- **città:** Carbonara al Ticino
- **indirizzo:** Via Villanova, 5, 27020 Zerbolò PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-carbonara-al-ticino
- **sito:** https://www.countryhouserent.com/
- **Google Maps:** https://maps.google.com/?cid=13230641069465270175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-carbonara-al-ticino.it.html

### 11. La casa dei coloni
- **id:** `e4d231cd-34a5-4644-8186-4a447419e9f5`
- **source:** onboarding
- **slug:** `la-casa-dei-coloni-carbonara-di-nola`
- **città:** Carbonara di Nola
- **indirizzo:** SS367, 80035 Cappella degli Spiriti NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-coloni-carbonara-di-nola
- **sito:** http://la-casa-dei-coloni.com.es/
- **Google Maps:** https://maps.google.com/?cid=13349151121288527653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-coloni-carbonara-di-nola.it.html

### 12. Masseria Marini - HOTEL
- **id:** `35f07a13-80de-42e4-8a85-3e360b837ec0`
- **source:** onboarding
- **slug:** `masseria-marini-hotel-carbonara-di-nola`
- **città:** Carbonara di Nola
- **indirizzo:** Via del Destino, 14, 80047 San Giuseppe NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-marini-hotel-carbonara-di-nola
- **sito:** https://villa-masseria-marini.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=4589349908145194006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-marini-hotel-carbonara-di-nola.it.html

### 13. Raphaëlle Relais
- **id:** `f6bd871d-fb6f-4f90-b865-a2353846ce82`
- **source:** onboarding
- **slug:** `raphaelle-relais-carbonara-di-nola`
- **città:** Carbonara di Nola
- **indirizzo:** Via S. M. LA Scala, 41, 80047 San Giuseppe NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/raphaelle-relais-carbonara-di-nola
- **sito:** https://www.raphaellerelais.it/
- **Google Maps:** https://maps.google.com/?cid=16943929231696002757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/raphaelle-relais-carbonara-di-nola.it.html

### 14. Malpassuti Resort
- **id:** `6a19eefb-60de-4418-b13a-3e2bfea7a60e`
- **source:** onboarding
- **slug:** `malpassuti-resort-carbonara-scrivia`
- **città:** Carbonara Scrivia
- **indirizzo:** Vicolo A. Cantù, 11, 15050 Carbonara Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malpassuti-resort-carbonara-scrivia
- **sito:** http://www.malpassutiguest.it/
- **Google Maps:** https://maps.google.com/?cid=4684028935914741026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malpassuti-resort-carbonara-scrivia.it.html

### 15. A casa di Ita
- **id:** `b8f7ed4f-bf2f-4adb-bef9-ae29385443d2`
- **source:** onboarding
- **slug:** `a-casa-di-ita-carbonera`
- **città:** Carbonera
- **indirizzo:** Via Trieste, 48D, 31020 Fontane TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-ita-carbonera
- **sito:** http://www.acasadiita.it/
- **Google Maps:** https://maps.google.com/?cid=1800082534095053107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-ita-carbonera.it.html

### 16. Bed and breakfast Canziane - Treviso
- **id:** `13ba7d75-236c-412f-9bb5-a594e59a8eac`
- **source:** onboarding
- **slug:** `bed-and-breakfast-canziane-treviso-carbonera`
- **città:** Carbonera
- **indirizzo:** Via Grande di Carbonera, 54, 31030 Carbonera TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-canziane-treviso-carbonera
- **sito:** http://www.canziane.it/
- **Google Maps:** https://maps.google.com/?cid=3497389120692814950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-canziane-treviso-carbonera.it.html

### 17. "La Pintadera Sarda"
- **id:** `bea7141e-e7ca-4dcc-b136-b5d0eaf9f902`
- **source:** onboarding
- **slug:** `la-pintadera-sarda-carbonia`
- **città:** Carbonia
- **indirizzo:** Via G. M. Angioi, 4, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pintadera-sarda-carbonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12233993964523874817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pintadera-sarda-carbonia.it.html

### 18. B&B A casa di Angela
- **id:** `8fc4313b-87e9-4f04-8599-c529cb55e423`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-angela-carbonia`
- **città:** Carbonia
- **indirizzo:** Località, Rione Cannas di Sopra, snc, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-angela-carbonia
- **sito:** http://praia-a-mare.com.es/
- **Google Maps:** https://maps.google.com/?cid=8169404736204796300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-angela-carbonia.it.html

### 19. B&B Del Viale
- **id:** `3e43c991-cdf2-43e9-9f97-7d0e48e19977`
- **source:** onboarding
- **slug:** `b-b-del-viale-carbonia`
- **città:** Carbonia
- **indirizzo:** Viale Della Libertà, 1, 09013 Bacu Abis CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-viale-carbonia
- **sito:** http://www.delviale.com/
- **Google Maps:** https://maps.google.com/?cid=11011926438072553048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-viale-carbonia.it.html

### 20. B&B Il Sogno di Mario
- **id:** `e6fa08a0-bdd2-4006-abbf-8aa1da899353`
- **source:** onboarding
- **slug:** `b-b-il-sogno-di-mario-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Lubiana, 186, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-di-mario-carbonia
- **sito:** https://bb-il-sogno-di-mario.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14251267644310830214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-di-mario-carbonia.it.html

### 21. B&B Le Terrazze
- **id:** `dfa7ab7d-3e96-414f-b000-5fb02b4cce41`
- **source:** onboarding
- **slug:** `b-b-le-terrazze-carbonia`
- **città:** Carbonia
- **indirizzo:** Piazza Rinascita, 24, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-terrazze-carbonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2557771909028838390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-terrazze-carbonia.it.html

### 22. B&B Luna Blu
- **id:** `a9123013-f6e4-4d4c-860c-4876570e4c12`
- **source:** onboarding
- **slug:** `b-b-luna-blu-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Sebastiano Satta, 47, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-blu-carbonia
- **sito:** http://www.bblunablu.it/
- **Google Maps:** https://maps.google.com/?cid=16825549338439914312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-blu-carbonia.it.html

### 23. B&B Oasi
- **id:** `73ee6cc2-c52a-4995-852d-80bb4a5dcc64`
- **source:** onboarding
- **slug:** `b-b-oasi-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Alessandria, 09013 Bacu Abis CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-carbonia
- **sito:** http://www.bboasi.com/
- **Google Maps:** https://maps.google.com/?cid=15320434664872757564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-carbonia.it.html

### 24. B&b Paolo e Daniela
- **id:** `53151c08-199b-4bd8-bc44-ef536ce5015a`
- **source:** onboarding
- **slug:** `b-b-paolo-e-daniela-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Sebastiano Satta, 1021, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-paolo-e-daniela-carbonia
- **sito:** https://www.hotelscheck-in.com/b-amp-b-paolo-e-daniela-carbonia-italy/it/
- **Google Maps:** https://maps.google.com/?cid=6745404457719907401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-paolo-e-daniela-carbonia.it.html

### 25. Beppo's B&B
- **id:** `832febb9-959d-4d97-a5df-d1c81cb3cac0`
- **source:** onboarding
- **slug:** `beppo-s-b-b-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Sabin, 13, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beppo-s-b-b-carbonia
- **sito:** https://www.bepposcompany.com/home-page
- **Google Maps:** https://maps.google.com/?cid=8106818429705512034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beppo-s-b-b-carbonia.it.html

### 26. Hotel Monte Sirai
- **id:** `21fb3ca3-7fb1-49cc-b215-b52cff97b918`
- **source:** onboarding
- **slug:** `hotel-monte-sirai-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Nazionale, 84, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-sirai-carbonia
- **sito:** https://hotel-monte-sirai.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=3557702938147048158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-sirai-carbonia.it.html

### 27. Hotel Ristorante Aquarius
- **id:** `8411b0a9-c113-4334-bad6-84781c46ddc8`
- **source:** onboarding
- **slug:** `hotel-ristorante-aquarius-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Sardegna, 3, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-aquarius-carbonia
- **sito:** https://hotel-ristorante-aquarius.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1345623159219318044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-aquarius-carbonia.it.html

### 28. Hotel Villaggio Ristorante Pizzeria Museo TANIT
- **id:** `6b3fed34-1f34-4dab-964a-81be5a6c3578`
- **source:** onboarding
- **slug:** `hotel-villaggio-ristorante-pizzeria-museo-tanit-carbonia`
- **città:** Carbonia
- **indirizzo:** Sp2, Via Pedemontana, Snc, 09013 Sirai CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villaggio-ristorante-pizzeria-museo-tanit-carbonia
- **sito:** http://www.hoteltanitcarbonia.it/
- **Google Maps:** https://maps.google.com/?cid=4569914660390784464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villaggio-ristorante-pizzeria-museo-tanit-carbonia.it.html

### 29. L'Aurora Viola
- **id:** `2ad368e0-32ca-489f-8c64-40dacf1bd448`
- **source:** onboarding
- **slug:** `l-aurora-viola-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Antonio Gramsci, 84, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aurora-viola-carbonia
- **sito:** http://carbonia.com.es/
- **Google Maps:** https://maps.google.com/?cid=13244462909489124476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aurora-viola-carbonia.it.html

### 30. Lu' Hotel - Carbonia
- **id:** `4de3dbc0-6ab4-4134-adae-c0aa8156c302`
- **source:** onboarding
- **slug:** `lu-hotel-carbonia-carbonia`
- **città:** Carbonia
- **indirizzo:** Via Costituente, snc, 09013 Carbonia CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lu-hotel-carbonia-carbonia
- **sito:** https://www.luhotel-carbonia.it/
- **Google Maps:** https://maps.google.com/?cid=13485622440884915332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lu-hotel-carbonia-carbonia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
