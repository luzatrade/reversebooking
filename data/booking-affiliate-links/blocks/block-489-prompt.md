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

## Batch 489 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. CXMilan | NoM Campus & Hotel
- **id:** `7ad57397-00cf-47df-955b-c9ca5392e50e`
- **source:** onboarding
- **slug:** `cxmilan-nom-campus-hotel-novate-milanese`
- **città:** Novate Milanese
- **indirizzo:** V. Alda Merini, 2, 20026 Novate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cxmilan-nom-campus-hotel-novate-milanese
- **sito:** https://www.cx-place.com/it/cx-north-of-milan.html
- **Google Maps:** https://maps.google.com/?cid=12667144440354794728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cxmilan-nom-campus-hotel-novate-milanese.it.html

### 2. Domina Milano Fiera
- **id:** `e19cb492-cb38-4d53-bf43-1a82bceb9903`
- **source:** onboarding
- **slug:** `domina-milano-fiera-novate-milanese`
- **città:** Novate Milanese
- **indirizzo:** Via Don Orione, 20026 Novate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domina-milano-fiera-novate-milanese
- **sito:** http://www.dominamilanofiera.com/
- **Google Maps:** https://maps.google.com/?cid=10927230928213171242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domina-milano-fiera-novate-milanese.it.html

### 3. Il giardino di Fiorina
- **id:** `9c1de60d-5906-427d-8e7d-8270fa6c8562`
- **source:** onboarding
- **slug:** `il-giardino-di-fiorina-caponago`
- **città:** Novate Milanese
- **indirizzo:** Via Bollate, 53, 20226 Novate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-fiorina-caponago
- **sito:** http://ilgiardinodifiorina.com.es/
- **Google Maps:** https://maps.google.com/?cid=14665504159106149914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-fiorina-caponago.it.html

### 4. Le Nove hotel
- **id:** `1b895036-c96f-46f4-aafe-f911035d5ef8`
- **source:** onboarding
- **slug:** `le-nove-hotel-nove`
- **città:** Nove
- **indirizzo:** Via Rizzi, 51, 36055 Nove VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-nove-hotel-nove
- **sito:** http://www.lenovehotel.it/
- **Google Maps:** https://maps.google.com/?cid=13360115652837025508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-nove-hotel-nove.it.html

### 5. Blu 9 Hotel
- **id:** `bbc67ebc-cb65-41fc-a7c8-be6a374679a7`
- **source:** onboarding
- **slug:** `blu-9-hotel-novedrate`
- **città:** Novedrate
- **indirizzo:** Via Meda, 2/B, 22060 Novedrate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-9-hotel-novedrate
- **sito:** http://www.blu9hotel.it/
- **Google Maps:** https://maps.google.com/?cid=10974970437009731428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-9-hotel-novedrate.it.html

### 6. AGRITUR LA FENICE
- **id:** `6fd92abf-1414-40ad-bcbf-985b8bc6e66b`
- **source:** onboarding
- **slug:** `agritur-la-fenice-novella`
- **città:** Novella
- **indirizzo:** Località Traversara, 58, 38028 Novella TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-la-fenice-novella
- **sito:** http://booking.com/
- **Google Maps:** https://maps.google.com/?cid=3222746709595886009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-la-fenice-novella.it.html

### 7. Albergo Alpino
- **id:** `c361d17c-14ad-4a52-b1cd-982acc4dee88`
- **source:** onboarding
- **slug:** `albergo-alpino-novella`
- **città:** Novella
- **indirizzo:** Piazza Municipio, 1, 38028 Novella TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alpino-novella
- **sito:** http://www.locandalpina.it/
- **Google Maps:** https://maps.google.com/?cid=17215061722163776913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alpino-novella.it.html

### 8. Alexander S.N.C. Di Cagossi Simone e C.
- **id:** `409cabd8-f050-4be5-9346-166b1d8e6f4c`
- **source:** onboarding
- **slug:** `alexander-s-n-c-di-cagossi-simone-e-c-novellara`
- **città:** Novellara
- **indirizzo:** Str. Cartoccio, 1, 42017 Novellara RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alexander-s-n-c-di-cagossi-simone-e-c-novellara
- **sito:** https://alexander-di-cagossi-simone-e-c.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=10867050272746841383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alexander-s-n-c-di-cagossi-simone-e-c-novellara.it.html

### 9. Hotel Villa Petra
- **id:** `a74a7e5a-81ad-4ced-a89c-b61b113b9f72`
- **source:** onboarding
- **slug:** `hotel-villa-petra-novellara`
- **città:** Novellara
- **indirizzo:** Via della Costituzione, 44, 42017 Novellara RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-petra-novellara
- **sito:** http://www.villapetranovellara.com/
- **Google Maps:** https://maps.google.com/?cid=9764277097776438003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-petra-novellara.it.html

### 10. Casa Baricalino Cantina
- **id:** `9e52d518-3c13-4b0d-9930-ab8110acfdc3`
- **source:** onboarding
- **slug:** `casa-baricalino-cantina-novello`
- **città:** Novello
- **indirizzo:** Località Baricalino, 7, 12060 Novello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-baricalino-cantina-novello
- **sito:** http://www.casabaricalino.com/
- **Google Maps:** https://maps.google.com/?cid=9292746793570608808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-baricalino-cantina-novello.it.html

### 11. La Locanda del Nocciolo
- **id:** `41de6014-5c9a-47f3-8ace-e7360d8696ad`
- **source:** onboarding
- **slug:** `la-locanda-del-nocciolo-candiolo`
- **città:** Novello
- **indirizzo:** Località Chiarene, 4, 12060 Novello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-nocciolo-candiolo
- **sito:** http://www.lalocandadelnocciolo.it/
- **Google Maps:** https://maps.google.com/?cid=14660519629332202362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-nocciolo-candiolo.it.html

### 12. Relais Chiarene
- **id:** `ee51ade4-2ea1-4a5a-9c54-44b11b80e2c0`
- **source:** onboarding
- **slug:** `relais-chiarene-belforte-monferrato`
- **città:** Novello
- **indirizzo:** Località Chiarene, n. 5, 12060 Novello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-chiarene-belforte-monferrato
- **sito:** http://www.relaischiarene.it/
- **Google Maps:** https://maps.google.com/?cid=8298735155586803112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-chiarene-belforte-monferrato.it.html

### 13. Hotel alla Busa
- **id:** `c1f6dcab-c727-4319-b158-caa5f64898a2`
- **source:** onboarding
- **slug:** `hotel-alla-busa-noventa-vicentina`
- **città:** Noventa Vicentina
- **indirizzo:** Via Giacomo Matteotti, 70, 36025 Noventa Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-busa-noventa-vicentina
- **sito:** https://www.allabusa.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=3042437184358424008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-busa-noventa-vicentina.it.html

### 14. Hotel Noventa
- **id:** `810e1acc-6eb5-4ea5-82cc-116c7bcf8b08`
- **source:** onboarding
- **slug:** `hotel-noventa-noventa-vicentina`
- **città:** Noventa Vicentina
- **indirizzo:** Via Migliadizzi, 12/B, 36025 Noventa Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-noventa-noventa-vicentina
- **sito:** http://www.hotelnoventa.com/
- **Google Maps:** https://maps.google.com/?cid=5124485678989016993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-noventa-noventa-vicentina.it.html

### 15. Hotel Ristorante da Romagnolo
- **id:** `fc241340-67af-418b-ace7-c34ad606a745`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-romagnolo-noventa-vicentina`
- **città:** Noventa Vicentina
- **indirizzo:** Via Pietro Milani, 62/c, 36025 Noventa Vicentina VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-romagnolo-noventa-vicentina
- **sito:** https://www.albergoromagnolo.it/
- **Google Maps:** https://maps.google.com/?cid=3499940849652841246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-romagnolo-noventa-vicentina.it.html

### 16. Bed&Breakfast Ferriera 8
- **id:** `87b816ed-b829-43c5-9a99-52352cfc13d0`
- **source:** onboarding
- **slug:** `bed-breakfast-ferriera-8-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via della Ferriera, 8, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-ferriera-8-novi-ligure
- **sito:** https://beb.it/ferriera8
- **Google Maps:** https://maps.google.com/?cid=9500797944911475483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-ferriera-8-novi-ligure.it.html

### 17. Cascina degli Ulivi
- **id:** `3bc5ded1-bcf1-47b0-9368-4e5c54eb7631`
- **source:** onboarding
- **slug:** `cascina-degli-ulivi-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Strada Mazzola, 14, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-degli-ulivi-novi-ligure
- **sito:** http://www.cascinadegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=518050296497929098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-degli-ulivi-novi-ligure.it.html

### 18. Ilgiardinodimarianna
- **id:** `72d0e7dc-6d3e-4b61-a47d-034735030c7a`
- **source:** onboarding
- **slug:** `ilgiardinodimarianna-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Strada Cassano, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ilgiardinodimarianna-novi-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5874031009884764100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ilgiardinodimarianna-novi-ligure.it.html

### 19. L' Aurora
- **id:** `82e9d59f-b876-49fa-b850-5fb676dd13cd`
- **source:** onboarding
- **slug:** `l-aurora-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via Francesco Crispi, 7, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aurora-novi-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7395275878944542988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aurora-novi-ligure.it.html

### 20. MANZONI37
- **id:** `e2e93a8a-4471-4bd6-9c6b-35dedd04b2c4`
- **source:** onboarding
- **slug:** `manzoni37-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via Alessandro Manzoni, 37, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manzoni37-novi-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7694276075025742796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manzoni37-novi-ligure.it.html

### 21. Relais Villa Pomela
- **id:** `5859a7c8-65e0-422f-9a16-0f90990e7f31`
- **source:** onboarding
- **slug:** `relais-villa-pomela-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Strada Serravalle, 69, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-pomela-novi-ligure
- **sito:** https://www.pomela.it/
- **Google Maps:** https://maps.google.com/?cid=8811369730904631368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-pomela-novi-ligure.it.html

### 22. Residenza Novi
- **id:** `2a0bf9fe-3504-45cd-b331-dc0b39af60e6`
- **source:** onboarding
- **slug:** `residenza-novi-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via Cavanna, 82, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-novi-novi-ligure
- **sito:** https://www.residenzanovi.com/
- **Google Maps:** https://maps.google.com/?cid=11285746065013027803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-novi-novi-ligure.it.html

### 23. ViaBasso11 Guest House
- **id:** `383bf84e-7302-43db-9768-2058116c47e3`
- **source:** onboarding
- **slug:** `viabasso11-guest-house-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via Giacomo Basso, 11, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viabasso11-guest-house-novi-ligure
- **sito:** http://bedandbreakfastviabasso11.it/
- **Google Maps:** https://maps.google.com/?cid=10410953015720855442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viabasso11-guest-house-novi-ligure.it.html

### 24. Villa Capannina
- **id:** `20f5c808-275c-4ca9-a498-57580f5a03f1`
- **source:** onboarding
- **slug:** `villa-capannina-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Str. Sotto Belvedere, 1, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-capannina-novi-ligure
- **sito:** https://www.booking.com/hotel/it/apartment-garden.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=10885201522366378187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-capannina-novi-ligure.it.html

### 25. Villa Girardengo
- **id:** `a67e71fc-7dae-4f2d-9666-d09465409b3b`
- **source:** onboarding
- **slug:** `villa-girardengo-novi-ligure`
- **città:** Novi Ligure
- **indirizzo:** Via Trieste, 2, 15067 Novi Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-girardengo-novi-ligure
- **sito:** https://broglia.it/
- **Google Maps:** https://maps.google.com/?cid=6866124149205386203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-girardengo-novi-ligure.it.html

### 26. Hotel Giardino San Michele
- **id:** `f57cc4cb-c5ee-4b2b-8f69-41af954f56ea`
- **source:** onboarding
- **slug:** `hotel-giardino-san-michele-novi-velia`
- **città:** Novi Velia
- **indirizzo:** Via Monte Gelbison, 84060 Novi Velia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-san-michele-novi-velia
- **sito:** https://www.hotelgiardinosanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=17693144026702300047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-san-michele-novi-velia.it.html

### 27. Stone House Gebel el Son
- **id:** `df8c0545-2218-417b-a7a5-bb7d7d1c4e9d`
- **source:** onboarding
- **slug:** `stone-house-gebel-el-son-novi-velia`
- **città:** Novi Velia
- **indirizzo:** Via Santo Ianni, 11, 84060 Novi Velia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stone-house-gebel-el-son-novi-velia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6510471286466335623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stone-house-gebel-el-son-novi-velia.it.html

### 28. Agriturismo Li Calizzi Arte & Natura
- **id:** `4ece335c-99ae-4aca-b093-8302d4f94a28`
- **source:** onboarding
- **slug:** `agriturismo-li-calizzi-arte-natura-novoli`
- **città:** Novoli
- **indirizzo:** Str. Vicinale Marini, 73051 Novoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-li-calizzi-arte-natura-novoli
- **sito:** http://www.agriturismolicalizzi.it/
- **Google Maps:** https://maps.google.com/?cid=14953072225094038928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-li-calizzi-arte-natura-novoli.it.html

### 29. B&B Il Vecchio Arco
- **id:** `efdfa247-7422-4a36-8622-88ea68e485a4`
- **source:** onboarding
- **slug:** `b-b-il-vecchio-arco-novoli`
- **città:** Novoli
- **indirizzo:** Via Pendino, 63, 73051 Novoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vecchio-arco-novoli
- **sito:** http://www.ilvecchioarco.it/
- **Google Maps:** https://maps.google.com/?cid=12712909379753523514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vecchio-arco-novoli.it.html

### 30. Casa Salento
- **id:** `f582bc90-9e26-4636-ac20-b3d86c2e8de8`
- **source:** onboarding
- **slug:** `casa-salento-novoli`
- **città:** Novoli
- **indirizzo:** Via Gaetano Salvemini, 16, 73051 Novoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-salento-novoli
- **sito:** https://www.hotelsitalic.com/casa-salento/
- **Google Maps:** https://maps.google.com/?cid=15889223086514010847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-salento-novoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
