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

## Batch 495 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Camping Orta
- **id:** `97b62dbb-89b9-491f-9e04-0f2ae507684b`
- **source:** onboarding
- **slug:** `camping-orta-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Domodossola, 28, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-orta-orta-san-giulio
- **sito:** http://www.campingorta.it/
- **Google Maps:** https://maps.google.com/?cid=2338653427022042274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-orta-orta-san-giulio.it.html

### 2. Hotel Fontaine Bleue
- **id:** `bb5b7d0c-d424-44d6-8b3a-7df037160e76`
- **source:** onboarding
- **slug:** `hotel-fontaine-bleue-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Novara, 67, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontaine-bleue-orta-san-giulio
- **sito:** https://www.hotelfontainebleue.it/
- **Google Maps:** https://maps.google.com/?cid=13508958314777788244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontaine-bleue-orta-san-giulio.it.html

### 3. Hotel Ristorante la Bussola
- **id:** `f9681e8d-8aec-4171-a02e-94008ac32621`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-bussola-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Panoramica, 24, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-bussola-orta-san-giulio
- **sito:** http://www.hotelbussolaorta.it/
- **Google Maps:** https://maps.google.com/?cid=4926360327571062349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-bussola-orta-san-giulio.it.html

### 4. Hotel Ristorante Leon d'Oro
- **id:** `45e6b5f8-4650-4e02-9985-54840ee2b069`
- **source:** onboarding
- **slug:** `hotel-ristorante-leon-d-oro-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Piazza Mario Motta, 42, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-leon-d-oro-orta-san-giulio
- **sito:** http://www.albergoleondoro.it/
- **Google Maps:** https://maps.google.com/?cid=279475167507898015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-leon-d-oro-orta-san-giulio.it.html

### 5. Hotel San Rocco
- **id:** `eaf097f0-6a4b-4f2f-80db-6944af6fd5a4`
- **source:** onboarding
- **slug:** `hotel-san-rocco-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Gippini, 11, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-rocco-orta-san-giulio
- **sito:** https://www.hotelsanrocco.it/
- **Google Maps:** https://maps.google.com/?cid=11154884861388315333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-rocco-orta-san-giulio.it.html

### 6. Hotel Santa Caterina
- **id:** `6e3637cc-bb56-49de-9a5f-2b6d20ef94b8`
- **source:** onboarding
- **slug:** `hotel-santa-caterina-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Marconi, 10, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-caterina-orta-san-giulio
- **sito:** https://www.hotelsantacaterinaorta.it/
- **Google Maps:** https://maps.google.com/?cid=301752375038903616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-caterina-orta-san-giulio.it.html

### 7. La Darbia Resort
- **id:** `9d9c4c4a-a451-446f-a76b-b7ace8fa3eab`
- **source:** onboarding
- **slug:** `la-darbia-resort-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via per Miasino, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-darbia-resort-orta-san-giulio
- **sito:** https://www.ladarbia.com/
- **Google Maps:** https://maps.google.com/?cid=15880974799413056351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-darbia-resort-orta-san-giulio.it.html

### 8. Locanda di Orta - Bed & Breakfast di Charme
- **id:** `30208d74-5aae-4c46-ac15-470c76749a1b`
- **source:** onboarding
- **slug:** `locanda-di-orta-bed-breakfast-di-charme-arola`
- **città:** Orta San Giulio
- **indirizzo:** Via Olina, 18, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-orta-bed-breakfast-di-charme-arola
- **sito:** https://www.locandadiorta.com/
- **Google Maps:** https://maps.google.com/?cid=5919747768274038340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-orta-bed-breakfast-di-charme-arola.it.html

### 9. Villa Crespi
- **id:** `b35a3130-790f-4f0e-b74f-d7b18c581af6`
- **source:** onboarding
- **slug:** `villa-crespi-orta-san-giulio`
- **città:** Orta San Giulio
- **indirizzo:** Via Giuseppe Fava, 18, 28016 Orta San Giulio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-crespi-orta-san-giulio
- **sito:** http://www.villacrespi.it/
- **Google Maps:** https://maps.google.com/?cid=2479425707014325773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-crespi-orta-san-giulio.it.html

### 10. Albergo Hotel Millenium
- **id:** `1499fbcc-4498-4049-bfcd-28a4f4ab3847`
- **source:** onboarding
- **slug:** `albergo-hotel-millenium-attigliano`
- **città:** Orte
- **indirizzo:** Via Tuscania, 01028 Orte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-millenium-attigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4882685452003043440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-millenium-attigliano.it.html

### 11. Albergo Ristorante Hotel Tevere
- **id:** `52c41bc8-1a0e-48d1-9b59-113eab6aac5f`
- **source:** onboarding
- **slug:** `albergo-ristorante-hotel-tevere-attigliano`
- **città:** Orte
- **indirizzo:** Via Terni, 10, 01028 Orte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-hotel-tevere-attigliano
- **sito:** https://www.hotelristorantetevere.it/
- **Google Maps:** https://maps.google.com/?cid=8844094469941370534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-hotel-tevere-attigliano.it.html

### 12. B&B La Quercia
- **id:** `6c1c85ff-2d0b-444b-8396-5ee357db4555`
- **source:** onboarding
- **slug:** `b-b-la-quercia-orte`
- **città:** Orte
- **indirizzo:** Vocabolo Resano, 33, 01028 Orte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quercia-orte
- **sito:** http://www.laquercia-b-b.it/
- **Google Maps:** https://maps.google.com/?cid=17294262496364393307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quercia-orte.it.html

### 13. La Locanda della Chiocciola
- **id:** `5a0717c1-7ede-497c-a18b-945d0c5318ea`
- **source:** onboarding
- **slug:** `la-locanda-della-chiocciola-orte`
- **città:** Orte
- **indirizzo:** Località Seripola, snc, 01028 Orte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-della-chiocciola-orte
- **sito:** http://www.lachiocciola.net/
- **Google Maps:** https://maps.google.com/?cid=11136681038113150526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-della-chiocciola-orte.it.html

### 14. Tenuta la Torraccia
- **id:** `eab27f20-b6ca-4871-b191-81d5f898f4ff`
- **source:** onboarding
- **slug:** `tenuta-la-torraccia-orte`
- **città:** Orte
- **indirizzo:** SP30 km 9 loc. Torre, Via Zelli, 01028 Orte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-torraccia-orte
- **sito:** http://www.tenutalatorraccia.it/
- **Google Maps:** https://maps.google.com/?cid=10213057662853140920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-torraccia-orte.it.html

### 15. Bed&Breakfast Stella Dell'Adriatico
- **id:** `5a09e153-ddee-43be-adb7-982ef59f48f3`
- **source:** onboarding
- **slug:** `bed-breakfast-stella-dell-adriatico-ortona`
- **città:** Ortona
- **indirizzo:** Contrada Feudo, 36, 66026 Ortona CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-stella-dell-adriatico-ortona
- **sito:** https://beb.it/bbstelladelladriatico
- **Google Maps:** https://maps.google.com/?cid=16618347574706740324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-stella-dell-adriatico-ortona.it.html

### 16. Campeggio Torre Mucchia
- **id:** `3e1cf2e4-ca26-407d-bbf5-ec88ceb593d2`
- **source:** onboarding
- **slug:** `campeggio-torre-mucchia-ortona`
- **città:** Ortona
- **indirizzo:** 66026 Ortona CH, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-torre-mucchia-ortona
- **sito:** http://www.campingtorremucchia.it/
- **Google Maps:** https://maps.google.com/?cid=5202353369100092107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-torre-mucchia-ortona.it.html

### 17. Hotel La Bussola
- **id:** `a4f93273-474d-47d8-9aca-7beecc68db3a`
- **source:** onboarding
- **slug:** `hotel-la-bussola-ortona`
- **città:** Ortona
- **indirizzo:** Lido Riccio, 66026 Ortona CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bussola-ortona
- **sito:** http://www.labussolaortona.it/
- **Google Maps:** https://maps.google.com/?cid=14886278817819759938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bussola-ortona.it.html

### 18. Hotel Mara
- **id:** `0c462162-c532-412c-bad2-9a5cca797a07`
- **source:** onboarding
- **slug:** `hotel-mara-ortona`
- **città:** Ortona
- **indirizzo:** Lido Riccio, 66026 Ortona CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mara-ortona
- **sito:** http://www.hotelmara.it/
- **Google Maps:** https://maps.google.com/?cid=2311199375327906119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mara-ortona.it.html

### 19. Relais Borgofasceo Ristorante & Camere
- **id:** `5733eeeb-a7c1-44a4-b377-231699e6f9a5`
- **source:** onboarding
- **slug:** `relais-borgofasceo-ristorante-camere-ortovero`
- **città:** Ortovero
- **indirizzo:** Località Fasceo, 1, 17037 Ortovero SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-borgofasceo-ristorante-camere-ortovero
- **sito:** http://www.borgofasceo.it/
- **Google Maps:** https://maps.google.com/?cid=10899865596686624862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-borgofasceo-ristorante-camere-ortovero.it.html

### 20. HOTEL SA FUNTANA
- **id:** `497c0864-fd2b-4e53-8046-0ec3d4baaf88`
- **source:** onboarding
- **slug:** `hotel-sa-funtana-ardauli`
- **città:** Ortueri
- **indirizzo:** Via Brigata Sassari, 25, 08036 Ortueri NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sa-funtana-ardauli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12964645200919243277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sa-funtana-ardauli.it.html

### 21. Affittacamere La Piazzetta
- **id:** `27b3fc4c-05d2-448d-9338-6514902348f2`
- **source:** onboarding
- **slug:** `affittacamere-la-piazzetta-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Angelo da Orvieto, 10, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-piazzetta-orvieto
- **sito:** http://lapiazzettaorvieto.it/
- **Google Maps:** https://maps.google.com/?cid=749351300465110146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-piazzetta-orvieto.it.html

### 22. Affittacamere La Rosa di Orvieto
- **id:** `30a461a1-8a85-4d05-b08e-fab65dfe5eef`
- **source:** onboarding
- **slug:** `affittacamere-la-rosa-di-orvieto-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Adda, 14, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-rosa-di-orvieto-orvieto
- **sito:** http://www.bedandbreakfastorvieto.com/
- **Google Maps:** https://maps.google.com/?cid=14747871988534849366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-rosa-di-orvieto-orvieto.it.html

### 23. Agriturismo Pomonte
- **id:** `d316ff9d-0bc1-4d6a-a39a-851b85a9ae67`
- **source:** onboarding
- **slug:** `agriturismo-pomonte-orvieto`
- **città:** Orvieto
- **indirizzo:** Loc. canino 1, 05019 Orvieto TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pomonte-orvieto
- **sito:** http://www.pomonte.it/
- **Google Maps:** https://maps.google.com/?cid=4352121399184390374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pomonte-orvieto.it.html

### 24. Albergo Picchio
- **id:** `e67be13a-0871-4eb7-931a-470683d8a8aa`
- **source:** onboarding
- **slug:** `albergo-picchio-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Giovanni Salvatori, 17, 05018 Orvieto Scalo TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-picchio-orvieto
- **sito:** http://www.hotelpicchio.it/
- **Google Maps:** https://maps.google.com/?cid=2564679407416945958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-picchio-orvieto.it.html

### 25. B&B CasaSelita
- **id:** `8f1a1c58-e2ab-410e-8d43-307ecf9ad821`
- **source:** onboarding
- **slug:** `b-b-casaselita-orvieto`
- **città:** Orvieto
- **indirizzo:** Str. di Porta Romana, 8, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casaselita-orvieto
- **sito:** http://www.casaselita.com/
- **Google Maps:** https://maps.google.com/?cid=14032619711512424058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casaselita-orvieto.it.html

### 26. B&B Il Terrazzo
- **id:** `91762340-0765-4e93-8090-45e59f8a7cc4`
- **source:** onboarding
- **slug:** `b-b-il-terrazzo-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Arno, 37/a, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-terrazzo-orvieto
- **sito:** https://www.bebilterrazzo.it/
- **Google Maps:** https://maps.google.com/?cid=76196229191084856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-terrazzo-orvieto.it.html

### 27. B&B La Casa di Tufo
- **id:** `e5cbef55-e7d1-45ac-8b10-204e63e90237`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-tufo-orvieto`
- **città:** Orvieto
- **indirizzo:** Via del Paradiso, 11, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-tufo-orvieto
- **sito:** http://www.lacasaditufo.it/
- **Google Maps:** https://maps.google.com/?cid=12114016002859767203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-tufo-orvieto.it.html

### 28. B&B Michelangeli
- **id:** `f41b67b1-fef7-4a5f-a07c-394f48c4d432`
- **source:** onboarding
- **slug:** `b-b-michelangeli-orvieto`
- **città:** Orvieto
- **indirizzo:** Via dei Saracinelli, 20, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-michelangeli-orvieto
- **sito:** http://www.bbmichelangeli.com/
- **Google Maps:** https://maps.google.com/?cid=17561367231624441232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-michelangeli-orvieto.it.html

### 29. B&B Poggio Stallone
- **id:** `bccff9b6-0237-4297-bd50-92b23ed000fd`
- **source:** onboarding
- **slug:** `b-b-poggio-stallone-orvieto`
- **città:** Orvieto
- **indirizzo:** Località Acquafredda, 15, 05018 Orvieto TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-poggio-stallone-orvieto
- **sito:** http://bed-and-breakfast-poggio-stallone.org.es/
- **Google Maps:** https://maps.google.com/?cid=3162362476820232360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-poggio-stallone-orvieto.it.html

### 30. B&B TORRE POLIDORI
- **id:** `7b26498e-2aad-41f6-a89c-8e13c8fd12d2`
- **source:** onboarding
- **slug:** `b-b-torre-polidori-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Loggia dei Mercanti, 8, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-polidori-orvieto
- **sito:** http://www.torrepolidoriorvieto.it/
- **Google Maps:** https://maps.google.com/?cid=6960245075395521596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-polidori-orvieto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
