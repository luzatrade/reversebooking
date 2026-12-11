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

## Batch 416 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda Vecchio Novecento
- **id:** `7aa306d4-e560-4dff-913d-117bb7a35696`
- **source:** onboarding
- **slug:** `locanda-vecchio-novecento-grosso`
- **città:** Grosso
- **indirizzo:** Via Corio, 8A, 10070 Grosso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-vecchio-novecento-grosso
- **sito:** http://www.vecchionovecento.it/
- **Google Maps:** https://maps.google.com/?cid=183373725108016216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-vecchio-novecento-grosso.it.html

### 2. B&B Casa MarFe
- **id:** `7f7c2372-7451-4500-8a68-1cd8788bdaa5`
- **source:** onboarding
- **slug:** `b-b-casa-marfe-grottaglie`
- **città:** Grottaglie
- **indirizzo:** Via Pitagora, 1, 74023 Grottaglie TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-marfe-grottaglie
- **sito:** https://www.booking.com/Share-HwKEiRy
- **Google Maps:** https://maps.google.com/?cid=6140630346533004953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-marfe-grottaglie.it.html

### 3. B&B Corte Mopps - SPA Elysium
- **id:** `55f546b6-a3fd-464c-9f0d-30d5dae05497`
- **source:** onboarding
- **slug:** `b-b-corte-mopps-spa-elysium-grottaglie`
- **città:** Grottaglie
- **indirizzo:** Via la Sorte, 26, 74023 Grottaglie TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-mopps-spa-elysium-grottaglie
- **sito:** http://cortemopps.it/
- **Google Maps:** https://maps.google.com/?cid=2053019759368282882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-mopps-spa-elysium-grottaglie.it.html

### 4. B&B miccoli
- **id:** `1df92d23-ec40-4c94-80d3-dc4454422627`
- **source:** onboarding
- **slug:** `b-b-miccoli-grottaglie`
- **città:** Grottaglie
- **indirizzo:** Via Armando Diaz, 4, 74023 Grottaglie TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miccoli-grottaglie
- **sito:** https://bbmiccoli.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=3170877899157488418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miccoli-grottaglie.it.html

### 5. B&B Nuova Salento
- **id:** `cd313c2f-4774-4296-af42-49d4ea1b5f29`
- **source:** onboarding
- **slug:** `b-b-nuova-salento-grottaglie`
- **città:** Grottaglie
- **indirizzo:** Via Ennio, 158, 74023 Grottaglie TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nuova-salento-grottaglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7530652651193601550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nuova-salento-grottaglie.it.html

### 6. AFFITTACAMERE L'ANGELICA
- **id:** `925c5a6a-fb11-4150-b012-f9dbf7b4aa72`
- **source:** onboarding
- **slug:** `affittacamere-l-angelica-apice`
- **città:** Grottaminarda
- **indirizzo:** Contrada Schivito, 68, 83035 Grottaminarda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-angelica-apice
- **sito:** https://www.booking.com/hotel/it/l-39-angelica-affittacamere.it.html?label=gen173nr-1DCAEoggI46AdIM1gEaHGIAQGYARS4ARjIAQzYAQPoAQGIAgGoAgS4AvHJzPcFwAIB0gIkYzE2ZDg5YWYtYmY0MS00MmRiLTkxNjQtMWU2ZjljNTk0ZjAz2AIE4AIB;sid=be7dbf68b3916a3883aa4fcbe53e04f4;dest_id=-118948;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=2;hpos=2;no_rooms=1;room1=A,A;sb_price_type=total;sr_order=popularity;srepoch=1592993014;srpvid=ce5846ba759c01cc;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=4343705280605493800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-angelica-apice.it.html

### 7. Civico 107
- **id:** `d4e1abd3-f37b-49cb-bf1f-93207145a9b3`
- **source:** onboarding
- **slug:** `civico-107-grottaminarda`
- **città:** Grottaminarda
- **indirizzo:** C.so Vittorio Veneto, 107, 83035 Grottaminarda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-107-grottaminarda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14864163781815263705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-107-grottaminarda.it.html

### 8. I due piccioncini
- **id:** `a24d6be7-497b-49ee-ac42-985c9bbb908b`
- **source:** onboarding
- **slug:** `i-due-piccioncini-grottaminarda`
- **città:** Grottaminarda
- **indirizzo:** SS90, 83035 Grottaminarda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-due-piccioncini-grottaminarda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5391423242137393466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-due-piccioncini-grottaminarda.it.html

### 9. Skyline Rooms & Suites
- **id:** `b393b31a-faab-4635-b5d1-8cc0b089ed24`
- **source:** onboarding
- **slug:** `skyline-rooms-suites-grottaminarda`
- **città:** Grottaminarda
- **indirizzo:** Contrada Ruvitiello, 83035 Grottaminarda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/skyline-rooms-suites-grottaminarda
- **sito:** https://www.skylineroomsandsuites.it/
- **Google Maps:** https://maps.google.com/?cid=16921213154071685453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/skyline-rooms-suites-grottaminarda.it.html

### 10. Pensione Vagnozzi Nazario
- **id:** `ba12b1e5-7b5d-4c2a-9b02-bbdc7b180e70`
- **source:** onboarding
- **slug:** `pensione-vagnozzi-nazario-grottammare`
- **città:** Grottammare
- **indirizzo:** Via Cilea, 113, 63066 Grottammare AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-vagnozzi-nazario-grottammare
- **sito:** http://www.pensionevagnozzi.com/
- **Google Maps:** https://maps.google.com/?cid=5897332890351549177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-vagnozzi-nazario-grottammare.it.html

### 11. Relais Concorde
- **id:** `739f6bc4-3557-41f2-b375-745dc249f2f2`
- **source:** onboarding
- **slug:** `relais-concorde-grottammare`
- **città:** Grottammare
- **indirizzo:** Via Parini, n. 34, 63066 Grottammare AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-concorde-grottammare
- **sito:** https://www.relaisconcorde.it/
- **Google Maps:** https://maps.google.com/?cid=4311546425518082284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-concorde-grottammare.it.html

### 12. Residence Club Hotel Le Terrazze
- **id:** `720a70fc-ff3a-40f6-bd9a-306b06b9d38a`
- **source:** onboarding
- **slug:** `residence-club-hotel-le-terrazze-grottammare`
- **città:** Grottammare
- **indirizzo:** Lungomare Alcide de Gasperi, 70, 63066 Grottammare AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-club-hotel-le-terrazze-grottammare
- **sito:** http://www.residencehotelleterrazze.it
- **Google Maps:** https://maps.google.com/?cid=12933673139599072394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-club-hotel-le-terrazze-grottammare.it.html

### 13. Villa Francesca Luxury
- **id:** `5aacee4b-b6da-4ed3-841c-d6039b319620`
- **source:** onboarding
- **slug:** `villa-francesca-luxury-grottammare`
- **città:** Grottammare
- **indirizzo:** Via Ischia, 19, 63066 Grottammare AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-francesca-luxury-grottammare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9895761246380412176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-francesca-luxury-grottammare.it.html

### 14. 'A Nuciara Park Hotel & Wellness Center
- **id:** `67ce858f-835d-4148-9ca6-4f6f94c5d466`
- **source:** onboarding
- **slug:** `a-nuciara-park-hotel-wellness-center-antillo`
- **città:** Grotte
- **indirizzo:** Via Portella, 88, 98023 Grotte, Furci Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-nuciara-park-hotel-wellness-center-antillo
- **sito:** http://www.anuciara.com/
- **Google Maps:** https://maps.google.com/?cid=15841096850996318184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-nuciara-park-hotel-wellness-center-antillo.it.html

### 15. 108 b&b
- **id:** `83f48922-c618-4d74-aa6d-9173ed98ea4c`
- **source:** onboarding
- **slug:** `108-b-b-acquapendente`
- **città:** Grotte
- **indirizzo:** Via Vittorio Veneto, 108, 01025 Grotte di Castro VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/108-b-b-acquapendente
- **sito:** https://108-bb.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=4186054743707510684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/108-b-b-acquapendente.it.html

### 16. Agriturismo La Quercia, Camere, Ristorante, Pranzo Tutti I Giorni, Day Use Hotel
- **id:** `00071f07-c609-4314-92a4-3d5dfb29c169`
- **source:** onboarding
- **slug:** `agriturismo-la-quercia-camere-ristorante-pranzo-brunello`
- **città:** Grottolella
- **indirizzo:** Via Angelo, 1, 83010 Grottolella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quercia-camere-ristorante-pranzo-brunello
- **sito:** https://www.agriturismo-la-quercia.com/
- **Google Maps:** https://maps.google.com/?cid=13907470250230252279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quercia-camere-ristorante-pranzo-brunello.it.html

### 17. Secret Garden B&B
- **id:** `eef52eff-7878-4535-bd77-946103a43477`
- **source:** onboarding
- **slug:** `secret-garden-b-b-grottolella`
- **città:** Grottolella
- **indirizzo:** Piazza San Vito, 83010 Grottolella AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/secret-garden-b-b-grottolella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11695471084249142346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/secret-garden-b-b-grottolella.it.html

### 18. Agriturismo Cascina Duc
- **id:** `233ed437-ba63-4629-9d33-7a43fc65ae89`
- **source:** onboarding
- **slug:** `agriturismo-cascina-duc-grugliasco`
- **città:** Grugliasco
- **indirizzo:** Str. del Portone, 197, 10095 Grugliasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-duc-grugliasco
- **sito:** http://www.cascinaduc.it/
- **Google Maps:** https://maps.google.com/?cid=4507988696874362305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-duc-grugliasco.it.html

### 19. Hotel Motel Prestige
- **id:** `aef3a414-ea60-40cd-8e7e-ef30c4a9e23b`
- **source:** onboarding
- **slug:** `hotel-motel-prestige-grugliasco`
- **città:** Grugliasco
- **indirizzo:** Str. del Portone, 102, 10095 Grugliasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-prestige-grugliasco
- **sito:** http://www.hotelmotelprestige.it/
- **Google Maps:** https://maps.google.com/?cid=944371990354260145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-prestige-grugliasco.it.html

### 20. Piccolo Hotel Allamano
- **id:** `a2218b73-df75-43b5-a002-c194f470b881`
- **source:** onboarding
- **slug:** `piccolo-hotel-allamano-grugliasco`
- **città:** Grugliasco
- **indirizzo:** Str. del Gerbido, 106, 10095 Grugliasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-allamano-grugliasco
- **sito:** http://www.hotelpiccoloallamano.it/
- **Google Maps:** https://maps.google.com/?cid=5481101062537434637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-allamano-grugliasco.it.html

### 21. Agriturismo Incanto Grumello del Monte
- **id:** `3792b854-14ed-4c1c-9291-7c1f82a5d964`
- **source:** onboarding
- **slug:** `agriturismo-incanto-grumello-del-monte-grumello-del-monte`
- **città:** Grumello del Monte
- **indirizzo:** Località Codera, 3, 24064 Grumello del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-incanto-grumello-del-monte-grumello-del-monte
- **sito:** http://www.agriturismoincanto.it/
- **Google Maps:** https://maps.google.com/?cid=10844951711393088303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-incanto-grumello-del-monte-grumello-del-monte.it.html

### 22. Hotel Fontana Santa
- **id:** `948e9d3e-6afe-4a3e-9e4a-65a95ddce4cd`
- **source:** onboarding
- **slug:** `hotel-fontana-santa-grumello-del-monte`
- **città:** Grumello del Monte
- **indirizzo:** Via Fontana Santa, 2, 24064 Grumello del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontana-santa-grumello-del-monte
- **sito:** http://www.fontanasanta.it/
- **Google Maps:** https://maps.google.com/?cid=18215887005513931142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontana-santa-grumello-del-monte.it.html

### 23. Hotel Moderno
- **id:** `c1205647-222e-4a1c-a3e4-fc7cde039ed2`
- **source:** onboarding
- **slug:** `hotel-moderno-grumello-del-monte`
- **città:** Grumello del Monte
- **indirizzo:** Viale Vittorio Veneto, 53, 24064 Grumello del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-grumello-del-monte
- **sito:** https://www.hotelmodernobergamo.it/
- **Google Maps:** https://maps.google.com/?cid=9903187906162838298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-grumello-del-monte.it.html

### 24. Viola Mhotel
- **id:** `acea57cd-029f-42eb-94a2-ab3e30e649ad`
- **source:** onboarding
- **slug:** `viola-mhotel-grumello-del-monte`
- **città:** Grumello del Monte
- **indirizzo:** Via Brescia, 94, 24064 Grumello del Monte BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viola-mhotel-grumello-del-monte
- **sito:** http://www.violamhotel.it/
- **Google Maps:** https://maps.google.com/?cid=12861953931539112929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viola-mhotel-grumello-del-monte.it.html

### 25. B&B "nonna Rosa"
- **id:** `3499871e-521e-4fb1-a7e0-b85f4b740e3e`
- **source:** onboarding
- **slug:** `b-b-nonna-rosa-grumento-nova`
- **città:** Grumento Nova
- **indirizzo:** Via Vincenzo Caputi, 24, 85050 Grumento Nova PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-rosa-grumento-nova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6078470431019282383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-rosa-grumento-nova.it.html

### 26. B&B Zio Domenico
- **id:** `24e10acc-b638-42ba-a379-44ac92176367`
- **source:** onboarding
- **slug:** `b-b-zio-domenico-grumento-nova`
- **città:** Grumento Nova
- **indirizzo:** Contrada La Marmora, 7, 85050 Grumento Nova PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-zio-domenico-grumento-nova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16987159260760225683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-zio-domenico-grumento-nova.it.html

### 27. Hotel Park Grumentum
- **id:** `30f846e0-6078-4dc2-9dc3-491b72f7af39`
- **source:** onboarding
- **slug:** `hotel-park-grumentum-grumento-nova`
- **città:** Grumento Nova
- **indirizzo:** 85050 Grumento Nova PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-park-grumentum-grumento-nova
- **sito:** http://www.hotelparkgrumentum.com/
- **Google Maps:** https://maps.google.com/?cid=1754896028943777930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-park-grumentum-grumento-nova.it.html

### 28. Dimora D'Amato
- **id:** `f4cfe507-bf4f-48ef-abd3-783a392dddcb`
- **source:** onboarding
- **slug:** `dimora-d-amato-grumo-appula`
- **città:** Grumo Appula
- **indirizzo:** Via Roma, 3, 70025 Grumo Appula BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-d-amato-grumo-appula
- **sito:** http://dimora-damato.com.es/
- **Google Maps:** https://maps.google.com/?cid=1586882481177550720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-d-amato-grumo-appula.it.html

### 29. La Resilienza Relais
- **id:** `e4cfd88d-0797-4632-9908-463fa75f2b0d`
- **source:** onboarding
- **slug:** `la-resilienza-relais-aversa`
- **città:** Grumo Nevano
- **indirizzo:** Via d'Azeglio, 13, 80028 Grumo Nevano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-resilienza-relais-aversa
- **sito:** https://www.laresilienzarelais.it/
- **Google Maps:** https://maps.google.com/?cid=7758433047328476123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-resilienza-relais-aversa.it.html

### 30. B&B Il Ponticello
- **id:** `9432e300-5cb5-47df-b19a-10f4a0326724`
- **source:** onboarding
- **slug:** `b-b-il-ponticello-gualtieri`
- **città:** Gualtieri
- **indirizzo:** Via Pieve, 200, 42044 Gualtieri RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ponticello-gualtieri
- **sito:** http://www.ilponticello.info/
- **Google Maps:** https://maps.google.com/?cid=8869849479589126569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ponticello-gualtieri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
