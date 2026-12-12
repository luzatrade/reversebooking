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

## Batch 577 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. The Templars Guesthouse
- **id:** `cdd1ead5-c985-48db-a699-cc65b5a9069d`
- **source:** onboarding
- **slug:** `the-templars-guesthouse-santu-lussurgiu`
- **città:** Santu Lussurgiu
- **indirizzo:** Via Agostino Obinu, 36, 09075 Santu Lussurgiu OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-templars-guesthouse-santu-lussurgiu
- **sito:** https://thetemplarsguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=2183994611154090935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-templars-guesthouse-santu-lussurgiu.it.html

### 2. Agriturismo il giardino dei ciliegi
- **id:** `cc85abb2-cfbc-47a7-82d0-e833993c306b`
- **source:** onboarding
- **slug:** `agriturismo-il-giardino-dei-ciliegi-sanza`
- **città:** Sanza
- **indirizzo:** Località Vesolo, 84030 Sanza SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-giardino-dei-ciliegi-sanza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2647845777747563829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-giardino-dei-ciliegi-sanza.it.html

### 3. Hotel Ristorante Pizzeria Il Gabbiano
- **id:** `335da3a6-f95b-4373-8481-591ea49a8767`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-il-gabbiano-sanza`
- **città:** Sanza
- **indirizzo:** Via Fontana Vecchia, 28, 84030 Sanza SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-il-gabbiano-sanza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7502123508616596260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-il-gabbiano-sanza.it.html

### 4. Agriturismo ai Giardini
- **id:** `ca3143c7-c9ed-4c1e-959a-73352fca7c4c`
- **source:** onboarding
- **slug:** `agriturismo-ai-giardini-saonara`
- **città:** Saonara
- **indirizzo:** Via XXVIII Aprile, 18/C, 35020 Saonara PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-giardini-saonara
- **sito:** http://www.agriturismoaigiardini.it/
- **Google Maps:** https://maps.google.com/?cid=12741375261043570090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-giardini-saonara.it.html

### 5. Agriturismo Marchetto
- **id:** `62007e56-f321-44a0-aed7-c28cd47cfed1`
- **source:** onboarding
- **slug:** `agriturismo-marchetto-saonara`
- **città:** Saonara
- **indirizzo:** Via Valmarana, 10, 35020 Saonara PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-marchetto-saonara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9311847233986987768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-marchetto-saonara.it.html

### 6. B&B BURRO e MARMELLATA
- **id:** `bcd74837-b7cf-448e-bf96-3f03190fa42d`
- **source:** onboarding
- **slug:** `b-b-burro-e-marmellata-campolongo-maggiore`
- **città:** Saonara
- **indirizzo:** Via Brentasecca, 31, 35020 Saonara PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-burro-e-marmellata-campolongo-maggiore
- **sito:** http://www.burromarmellata.it/
- **Google Maps:** https://maps.google.com/?cid=5635490934660252025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-burro-e-marmellata-campolongo-maggiore.it.html

### 7. Hotel Pisacane
- **id:** `ff513796-7fae-46a8-b747-f0199eb1b88a`
- **source:** onboarding
- **slug:** `hotel-pisacane-sapri`
- **città:** Sapri
- **indirizzo:** Via Carlo Alberto, 35, 84073 Sapri SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pisacane-sapri
- **sito:** http://www.hotelpisacane.it/
- **Google Maps:** https://maps.google.com/?cid=9697684100748018945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pisacane-sapri.it.html

### 8. Casa di Campagna Castello
- **id:** `8634290b-6b3b-4ce9-8c0f-78664135a2d2`
- **source:** onboarding
- **slug:** `casa-di-campagna-castello-sarcedo`
- **città:** Sarcedo
- **indirizzo:** Via Belmonte, 13, 36030 Sarcedo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-campagna-castello-sarcedo
- **sito:** http://www.casadicampagnacastello.it/
- **Google Maps:** https://maps.google.com/?cid=13595538404768506986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-campagna-castello-sarcedo.it.html

### 9. Fattoria Sociale La Costa
- **id:** `33e8ac96-3d89-4025-9f60-645180ca3883`
- **source:** onboarding
- **slug:** `fattoria-sociale-la-costa-sarcedo`
- **città:** Sarcedo
- **indirizzo:** Via S. Giuseppe, 25, 36030 Sarcedo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-sociale-la-costa-sarcedo
- **sito:** http://lacosta.wine/
- **Google Maps:** https://maps.google.com/?cid=9370653253285372618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-sociale-la-costa-sarcedo.it.html

### 10. Antiche Terme di Sardara
- **id:** `eb904e98-73e3-4a0b-ac7e-62370638b586`
- **source:** onboarding
- **slug:** `antiche-terme-di-sardara-sardara`
- **città:** Sardara
- **indirizzo:** Loc. Santa Maria Aquas, SP4, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antiche-terme-di-sardara-sardara
- **sito:** http://www.termedisardara.it/
- **Google Maps:** https://maps.google.com/?cid=1984197021995012955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antiche-terme-di-sardara-sardara.it.html

### 11. B&B Aquas
- **id:** `0553bb0d-81fe-4bca-ae2c-2d777dca5234`
- **source:** onboarding
- **slug:** `b-b-aquas-albagiara`
- **città:** Sardara
- **indirizzo:** Via Giosuè Carducci, 25, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aquas-albagiara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1529661039898623456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aquas-albagiara.it.html

### 12. B&B Casa Olla
- **id:** `c199f902-f7c8-4abb-8be3-928005d8e8ee`
- **source:** onboarding
- **slug:** `b-b-casa-olla-albagiara`
- **città:** Sardara
- **indirizzo:** Via Liguria, 9, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-olla-albagiara
- **sito:** https://bb-casa-olla.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=2460439523647754938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-olla-albagiara.it.html

### 13. B&B Villa Martina
- **id:** `878fd11e-6b54-42cb-97f2-8c1cb78aede5`
- **source:** onboarding
- **slug:** `b-b-villa-martina-albagiara`
- **città:** Sardara
- **indirizzo:** Via Regina Margherita, 44, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-martina-albagiara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10970336842873896572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-martina-albagiara.it.html

### 14. Corona Bed & Breakfast
- **id:** `38a058d3-7ef5-47d1-9c29-e087d2e522fe`
- **source:** onboarding
- **slug:** `corona-bed-breakfast-albagiara`
- **città:** Sardara
- **indirizzo:** Via Puglia, 12, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corona-bed-breakfast-albagiara
- **sito:** https://coronabnb.it/
- **Google Maps:** https://maps.google.com/?cid=2982676369637841351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corona-bed-breakfast-albagiara.it.html

### 15. Il Nido dell'aquila
- **id:** `8833726e-be8d-40aa-851f-8943d2ecb4bc`
- **source:** onboarding
- **slug:** `il-nido-dell-aquila-albagiara`
- **città:** Sardara
- **indirizzo:** Via Regina Margherita, 32, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-dell-aquila-albagiara
- **sito:** https://il-nido-dellaquila.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=7762304894908758162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-dell-aquila-albagiara.it.html

### 16. Sardara Hotel di Ibba Silvano Sasc
- **id:** `22aba10a-284b-49ce-9a1a-3604aba45deb`
- **source:** onboarding
- **slug:** `sardara-hotel-di-ibba-silvano-sasc-sardara`
- **città:** Sardara
- **indirizzo:** Via Cedrino, 5, 09030 Sardara VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sardara-hotel-di-ibba-silvano-sasc-sardara
- **sito:** https://www.facebook.com/hotristpizz.silvano/about
- **Google Maps:** https://maps.google.com/?cid=17451029842041647375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sardara-hotel-di-ibba-silvano-sasc-sardara.it.html

### 17. Cà Dea Gondola
- **id:** `3d4b4a2c-cf4b-4df2-95df-419159fbaaf3`
- **source:** onboarding
- **slug:** `ca-dea-gondola-sarmede`
- **città:** Sarmede
- **indirizzo:** Borgo Canalet, 29, 31026 Sarmede TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dea-gondola-sarmede
- **sito:** http://www.cadeagondola.it/
- **Google Maps:** https://maps.google.com/?cid=5175160692649412026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dea-gondola-sarmede.it.html

### 18. Baita Solaria
- **id:** `5a86c562-ceea-4731-bed0-35129a27f206`
- **source:** onboarding
- **slug:** `baita-solaria-sarnano`
- **città:** Sarnano
- **indirizzo:** Loc. Santa Maria Maddalena, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-solaria-sarnano
- **sito:** https://www.sarnanoneve.it/
- **Google Maps:** https://maps.google.com/?cid=9128726416195021022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-solaria-sarnano.it.html

### 19. Fonte La Castellana
- **id:** `89031252-2f30-4816-a474-1eaced916fea`
- **source:** onboarding
- **slug:** `fonte-la-castellana-sarnano`
- **città:** Sarnano
- **indirizzo:** Contrada Grassetti, 121, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fonte-la-castellana-sarnano
- **sito:** http://fonte-la-castellana.org.es/
- **Google Maps:** https://maps.google.com/?cid=2298344686406689260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fonte-la-castellana-sarnano.it.html

### 20. Hermitage Sibillini
- **id:** `09384e58-2935-41e2-aeb8-b084bd77df7f`
- **source:** onboarding
- **slug:** `hermitage-sibillini-sarnano`
- **città:** Sarnano
- **indirizzo:** Sassotetto, 4, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hermitage-sibillini-sarnano
- **sito:** https://www.scimarche.it/albergo-ristorante-hermitage-sassotetto-sarnano/
- **Google Maps:** https://maps.google.com/?cid=15108447596095824276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hermitage-sibillini-sarnano.it.html

### 21. Hotel Eden
- **id:** `bd8a0542-77ac-4af3-b60a-8380fec28ead`
- **source:** onboarding
- **slug:** `hotel-eden-sarnano`
- **città:** Sarnano
- **indirizzo:** Via Alcide de Gasperi, 26, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-sarnano
- **sito:** https://amarche.it/prov/macerata/cosa-vedere-sarnano/
- **Google Maps:** https://maps.google.com/?cid=6090262775827956565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-sarnano.it.html

### 22. Il Borgo delle Sibille
- **id:** `da099548-55d6-41bf-a8c3-8b8847065539`
- **source:** onboarding
- **slug:** `il-borgo-delle-sibille-sarnano`
- **città:** Sarnano
- **indirizzo:** Via della Costa, 310, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-delle-sibille-sarnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=972106381599965615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-delle-sibille-sarnano.it.html

### 23. La Locanda del Serafino
- **id:** `7873ccef-d7ef-479e-8f70-1c345051e4f8`
- **source:** onboarding
- **slug:** `la-locanda-del-serafino-sarnano`
- **città:** Sarnano
- **indirizzo:** via cairoli, 31a, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-serafino-sarnano
- **sito:** https://lalocandadelserafino.it/
- **Google Maps:** https://maps.google.com/?cid=15622720428446157927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-serafino-sarnano.it.html

### 24. Palazzo Rossi | Historic Boutique Home in Marche
- **id:** `f105f469-b1dd-440e-8d88-b002d6b64d57`
- **source:** onboarding
- **slug:** `palazzo-rossi-historic-boutique-home-in-marche-sarnano`
- **città:** Sarnano
- **indirizzo:** Piazza della Libertà, 77, 62028 Sarnano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-rossi-historic-boutique-home-in-marche-sarnano
- **sito:** http://www.palazzo-rossi.it/
- **Google Maps:** https://maps.google.com/?cid=2627843918654195751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-rossi-historic-boutique-home-in-marche-sarnano.it.html

### 25. B&B I Lazzarini
- **id:** `4df57027-1bea-48a2-9f24-4302f5f86106`
- **source:** onboarding
- **slug:** `b-b-i-lazzarini-sarnico`
- **città:** Sarnico
- **indirizzo:** Via Besenzoni Don G., 32, 24067 Sarnico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-lazzarini-sarnico
- **sito:** http://www.bblazzarini.it/
- **Google Maps:** https://maps.google.com/?cid=6547260831283458577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-lazzarini-sarnico.it.html

### 26. B&B La Contrada
- **id:** `e1705b66-3697-4c08-8fa6-7583c9477503`
- **source:** onboarding
- **slug:** `b-b-la-contrada-sarnico`
- **città:** Sarnico
- **indirizzo:** Via Lantieri, 22, 24067 Sarnico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-contrada-sarnico
- **sito:** https://www.bblacontrada.com/
- **Google Maps:** https://maps.google.com/?cid=4987543883405970882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-contrada-sarnico.it.html

### 27. Giuseppe B&B
- **id:** `e171def3-af8c-4e1f-a7d9-19928ae9f935`
- **source:** onboarding
- **slug:** `giuseppe-b-b-sarnico`
- **città:** Sarnico
- **indirizzo:** Via Lombardia, 31, 24067 Sarnico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giuseppe-b-b-sarnico
- **sito:** https://www.booking.com/Share-F5q0bk2
- **Google Maps:** https://maps.google.com/?cid=1196119674636861392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giuseppe-b-b-sarnico.it.html

### 28. Complesso Villa Lina
- **id:** `a3dc6cbe-0c80-4621-9794-cb3551865321`
- **source:** onboarding
- **slug:** `complesso-villa-lina-carbonara-di-nola`
- **città:** Sarno
- **indirizzo:** Via Muro D'Arce, Via Foce, 84087 Sarno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/complesso-villa-lina-carbonara-di-nola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6169282870510968657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/complesso-villa-lina-carbonara-di-nola.it.html

### 29. Casa della Lavanda
- **id:** `cde367f6-a801-4d17-98a2-2ad3df421858`
- **source:** onboarding
- **slug:** `casa-della-lavanda-sarnonico`
- **città:** Sarnonico
- **indirizzo:** Via A. Manzoni, 8, 38011 Sarnonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-lavanda-sarnonico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8538573818711586003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-lavanda-sarnonico.it.html

### 30. Hotel Paradiso
- **id:** `c6fcb432-5ee0-4536-8c6c-e238b8a40ba7`
- **source:** onboarding
- **slug:** `hotel-paradiso-sarnonico`
- **città:** Sarnonico
- **indirizzo:** Localita' Fornace, 1 Fraz, 38010 Sarnonico TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-sarnonico
- **sito:** https://www.paradisohoteltrentino.com/
- **Google Maps:** https://maps.google.com/?cid=17727455578751559710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-sarnonico.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
