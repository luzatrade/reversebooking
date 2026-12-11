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

## Batch 589 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Santa Sarbana
- **id:** `d02e280d-865c-4df1-8019-444ea4d057b1`
- **source:** onboarding
- **slug:** `agriturismo-santa-sarbana-silanus`
- **città:** Silanus
- **indirizzo:** Loc. Benaoes, 08017 Silanus NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santa-sarbana-silanus
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14208214776844469402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santa-sarbana-silanus.it.html

### 2. Bed and Breakfast - Mattarighe
- **id:** `25a5f3b4-992a-49f5-80d7-dea2d350814a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-mattarighe-silanus`
- **città:** Silanus
- **indirizzo:** Loc. Mattarighe, sn, 08017 Silanus NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-mattarighe-silanus
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6681972101590629888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-mattarighe-silanus.it.html

### 3. Alloggi Turistici Daniel
- **id:** `1e16716a-668a-469c-968b-e9724d3bd56b`
- **source:** onboarding
- **slug:** `alloggi-turistici-daniel-silea`
- **città:** Silea
- **indirizzo:** Strada Regionale Treviso-Mare 89, Via Treviso Mare, 4, 31057 Silea TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggi-turistici-daniel-silea
- **sito:** https://alloggi-turistici-daniel.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=8700904961594020409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggi-turistici-daniel-silea.it.html

### 4. Best Western Titian Inn Hotel Treviso
- **id:** `9943019f-5d0e-4ece-a744-df8966723f9c`
- **source:** onboarding
- **slug:** `best-western-titian-inn-hotel-treviso-silea`
- **città:** Silea
- **indirizzo:** Via Callalta, 87, 31057 Silea TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-titian-inn-hotel-treviso-silea
- **sito:** http://www.titianinntreviso.com/
- **Google Maps:** https://maps.google.com/?cid=3843206751857957210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-titian-inn-hotel-treviso-silea.it.html

### 5. Hotel Roy Treviso
- **id:** `f97bb4e5-d107-41f8-9a22-c16f4910d768`
- **source:** onboarding
- **slug:** `hotel-roy-treviso-silea`
- **città:** Silea
- **indirizzo:** Via Cendon, 16, 31057 Silea TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roy-treviso-silea
- **sito:** http://www.royhotel.it/
- **Google Maps:** https://maps.google.com/?cid=13582344248183365064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roy-treviso-silea.it.html

### 6. Resort Al Castello - Hibou Bistrot
- **id:** `4b55382f-ceb6-4db8-9e16-d973f2ab3611`
- **source:** onboarding
- **slug:** `resort-al-castello-hibou-bistrot-arborio`
- **città:** Sillavengo
- **indirizzo:** Via S. Giuseppe, 15, 28064 Sillavengo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-al-castello-hibou-bistrot-arborio
- **sito:** https://www.alcastello.it/?utm_source=gbp&utm_medium=organic%20%20%20%20%20%20%20%20%20%20https://hiboubistrot.plateform.app/welcome
- **Google Maps:** https://maps.google.com/?cid=16993013411279591115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-al-castello-hibou-bistrot-arborio.it.html

### 7. Tenuta Valtoppa
- **id:** `d6bb788c-2f6d-4c31-97e1-119b5b6e6ab7`
- **source:** onboarding
- **slug:** `tenuta-valtoppa-arborio`
- **città:** Sillavengo
- **indirizzo:** /B, Via Fiume Sesia, 1, 28064 Sillavengo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-valtoppa-arborio
- **sito:** http://www.tenutavaltoppa.it/
- **Google Maps:** https://maps.google.com/?cid=3625822542050516746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-valtoppa-arborio.it.html

### 8. Albergo Ristorante Italia
- **id:** `2c462e4c-71d7-4a69-9f80-6bbea468089c`
- **source:** onboarding
- **slug:** `albergo-ristorante-italia-silvano-d-orba`
- **città:** Silvano d'Orba
- **indirizzo:** Via XX Settembre, 28, 15060 Silvano d'Orba AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-italia-silvano-d-orba
- **sito:** http://albergoristoranteitalia.it/
- **Google Maps:** https://maps.google.com/?cid=2955695601504235461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-italia-silvano-d-orba.it.html

### 9. B&b la Casa dei Nonni
- **id:** `4d44e8e5-4565-4677-a6b4-61018f08d7cc`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-nonni-carpineto-della-nora`
- **città:** Silvi
- **indirizzo:** Contrada S. Silvestro, 97, 64028 Silvi TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-nonni-carpineto-della-nora
- **sito:** https://bblacasadeinonni.top/
- **Google Maps:** https://maps.google.com/?cid=5437752863926921261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-nonni-carpineto-della-nora.it.html

### 10. B.&.B SA BROBEI (iun.E6668)
- **id:** `b4d906c7-2696-4ca3-804d-5c8820a82e02`
- **source:** onboarding
- **slug:** `b-b-sa-brobei-iun-e6668-simaxis`
- **città:** Simaxis
- **indirizzo:** Via Gialeto, 48, 09088 Simaxis OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-brobei-iun-e6668-simaxis
- **sito:** http://sabrobei.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=12558565459707767460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-brobei-iun-e6668-simaxis.it.html

### 11. Hotel Valeria
- **id:** `c13c908e-2b28-460d-ba3a-7518eae6d2c1`
- **source:** onboarding
- **slug:** `hotel-valeria-simbario`
- **città:** Simbario
- **indirizzo:** Via Kennedy, 89822 Simbario VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valeria-simbario
- **sito:** https://hotel-valeria.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=17865755601726081890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valeria-simbario.it.html

### 12. VOI Floriana Resort
- **id:** `a7375e28-cd24-4cd7-91d4-314ca880e2ad`
- **source:** onboarding
- **slug:** `voi-floriana-resort-simeri-crichi`
- **città:** Simeri Crichi
- **indirizzo:** Via del Mare, 8, 88050 Simeri Crichi CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/voi-floriana-resort-simeri-crichi
- **sito:** https://www.voihotels.com/resort/voi-floriana?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile&utm_content=floriana_resort
- **Google Maps:** https://maps.google.com/?cid=2911270546492317873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/voi-floriana-resort-simeri-crichi.it.html

### 13. AGRITURISMO LA SORGENTE
- **id:** `bcc56e57-584c-409f-a2e5-2725f09a4d1d`
- **source:** onboarding
- **slug:** `agriturismo-la-sorgente-sinagra`
- **città:** Sinagra
- **indirizzo:** Contrada Santa Lucia, 4, 98069 Sinagra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-sorgente-sinagra
- **sito:** https://www.agriturismolasorgentesinagra.it/
- **Google Maps:** https://maps.google.com/?cid=5000304654954541049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-sorgente-sinagra.it.html

### 14. Agriturismo Pialza
- **id:** `7355814a-4a5c-4a5b-a7ea-8c00b0c29d67`
- **source:** onboarding
- **slug:** `agriturismo-pialza-aidomaggiore`
- **città:** Sindia
- **indirizzo:** Strada Pialza, 08018 Sindia NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pialza-aidomaggiore
- **sito:** http://www.pialza.it/
- **Google Maps:** https://maps.google.com/?cid=10582459408005577681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pialza-aidomaggiore.it.html

### 15. B&B Casa Susanna
- **id:** `3d37d73d-5485-4302-8288-a6b6430292fb`
- **source:** onboarding
- **slug:** `b-b-casa-susanna-sini`
- **città:** Sini
- **indirizzo:** Vicolo I Pozzo, 10, 09090 Sini OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-susanna-sini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9739259680008428212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-susanna-sini.it.html

### 16. Agriturismo Le Arcate
- **id:** `9e747bf3-c822-4479-be4f-7e931b4d3dea`
- **source:** onboarding
- **slug:** `agriturismo-le-arcate-sinio`
- **città:** Sinio
- **indirizzo:** Via Montelupo, 52, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-arcate-sinio
- **sito:** http://www.agriturismolearcate.it/
- **Google Maps:** https://maps.google.com/?cid=16782282785995006346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-arcate-sinio.it.html

### 17. Agriturismo Rihane
- **id:** `a31686af-586b-466e-ac07-79c494b1fda2`
- **source:** onboarding
- **slug:** `agriturismo-rihane-sinio`
- **città:** Sinio
- **indirizzo:** Località Assiè, 3, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rihane-sinio
- **sito:** https://www.agriturismorihane.com/
- **Google Maps:** https://maps.google.com/?cid=9094839843136573127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rihane-sinio.it.html

### 18. B&B Il Sole Delle Rive
- **id:** `d7e2aa39-e90c-4244-8c5f-81243b9b0448`
- **source:** onboarding
- **slug:** `b-b-il-sole-delle-rive-sinio`
- **città:** Sinio
- **indirizzo:** Via Borine, 29, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sole-delle-rive-sinio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5800741707679637757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sole-delle-rive-sinio.it.html

### 19. B&B La Buonora
- **id:** `0feb68db-fb94-4f42-b056-168cca34e85a`
- **source:** onboarding
- **slug:** `b-b-la-buonora-sinio`
- **città:** Sinio
- **indirizzo:** Via Montelupo, 59, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-buonora-sinio
- **sito:** https://www.allabuonora.com/
- **Google Maps:** https://maps.google.com/?cid=12162236484604550650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-buonora-sinio.it.html

### 20. Hotel Castello di Sinio
- **id:** `de151977-6464-48e2-8f32-dfdcce39457f`
- **source:** onboarding
- **slug:** `hotel-castello-di-sinio-sinio`
- **città:** Sinio
- **indirizzo:** vicolo del castello, 1, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castello-di-sinio-sinio
- **sito:** http://www.hotelcastellodisinio.com/
- **Google Maps:** https://maps.google.com/?cid=13209861446805321593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castello-di-sinio-sinio.it.html

### 21. Tenuta Bricchi
- **id:** `32d20ff0-e9fd-4a1c-945a-2b968d5b9c1b`
- **source:** onboarding
- **slug:** `tenuta-bricchi-sinio`
- **città:** Sinio
- **indirizzo:** Via Montelupo, 45, 12050 Sinio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-bricchi-sinio
- **sito:** http://www.tenutabricchi.it/
- **Google Maps:** https://maps.google.com/?cid=12065087564727044933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-bricchi-sinio.it.html

### 22. Affitacamere JIL
- **id:** `947b7c6c-246b-48e9-bb19-fede5508633b`
- **source:** onboarding
- **slug:** `affitacamere-jil-barrali`
- **città:** Sinnai
- **indirizzo:** Via Leonardo Da Vinci, 10/Primo piano, 09048 Sinnai CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitacamere-jil-barrali
- **sito:** https://www.apartmentsjil.com/
- **Google Maps:** https://maps.google.com/?cid=8228767594923355435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitacamere-jil-barrali.it.html

### 23. La Fattoria delle Tartarughe - Tortoises Farm Eco&Veg friendly Lodge
- **id:** `bc83afbb-f403-4f3e-bf77-1d5d85050203`
- **source:** onboarding
- **slug:** `la-fattoria-delle-tartarughe-tortoises-farm-eco-burcei`
- **città:** Sinnai
- **indirizzo:** SS 125 Orientale Sarda, km 24.350, 09048 Sinnai CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fattoria-delle-tartarughe-tortoises-farm-eco-burcei
- **sito:** https://www.lafattoriadelletartarughe.it/
- **Google Maps:** https://maps.google.com/?cid=7081045837656129572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fattoria-delle-tartarughe-tortoises-farm-eco-burcei.it.html

### 24. Addauro Resort
- **id:** `82bed41c-953c-40f2-b5bb-dfe3c51f3714`
- **source:** onboarding
- **slug:** `addauro-resort-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Case Troia, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/addauro-resort-siracusa
- **sito:** https://www.addauro.com/
- **Google Maps:** https://maps.google.com/?cid=14969799361476793153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/addauro-resort-siracusa.it.html

### 25. Agriturismo Sant'Elia
- **id:** `38f61ba9-e666-4116-9135-aed15b53ed38`
- **source:** onboarding
- **slug:** `agriturismo-sant-elia-siracusa`
- **città:** Siracusa
- **indirizzo:** Strada La Midola, 7, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sant-elia-siracusa
- **sito:** https://www.agriturismosantelia.it/
- **Google Maps:** https://maps.google.com/?cid=15860551896881074153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sant-elia-siracusa.it.html

### 26. Albatros Hotel S.A.S.
- **id:** `cadce91c-6b91-4a28-8a69-599d0b730bef`
- **source:** onboarding
- **slug:** `albatros-hotel-s-a-s-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Elorina, 168, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albatros-hotel-s-a-s-siracusa
- **sito:** https://www.albatroshotel.siracusa.it/
- **Google Maps:** https://maps.google.com/?cid=11315652705052719756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albatros-hotel-s-a-s-siracusa.it.html

### 27. Antares Bed and Breakfast
- **id:** `1a2e03db-e8cb-4b28-8cd8-ebb10598091f`
- **source:** onboarding
- **slug:** `antares-bed-and-breakfast-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Eumelo, 80, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antares-bed-and-breakfast-siracusa
- **sito:** http://www.antaresbedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=1186908543541083518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antares-bed-and-breakfast-siracusa.it.html

### 28. B&B Corte Sicula
- **id:** `641ec0a1-1a5d-40ba-a2c6-fbcc8aa581bf`
- **source:** onboarding
- **slug:** `b-b-corte-sicula-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Luigi Cadorna, 122, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-sicula-siracusa
- **sito:** https://www.bebcortesicula.com/
- **Google Maps:** https://maps.google.com/?cid=16657207493052393695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-sicula-siracusa.it.html

### 29. B&B Domus Gaetani
- **id:** `966e4237-5938-4351-8469-a68d2908336d`
- **source:** onboarding
- **slug:** `b-b-domus-gaetani-siracusa`
- **città:** Siracusa
- **indirizzo:** palazzo Gaetani - Piano rialzato - ORTIGIA, Corte Cesare Gaetani, 7, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-gaetani-siracusa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16259661028649186937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-gaetani-siracusa.it.html

### 30. BeB La Terra di Archimede Siracusa
- **id:** `0689082b-f009-43b9-907d-91acdda83de8`
- **source:** onboarding
- **slug:** `beb-la-terra-di-archimede-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Pindaro, 11, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-la-terra-di-archimede-siracusa-siracusa
- **sito:** https://www.laterradiarchimede.it/
- **Google Maps:** https://maps.google.com/?cid=9477400400321996052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-la-terra-di-archimede-siracusa-siracusa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
