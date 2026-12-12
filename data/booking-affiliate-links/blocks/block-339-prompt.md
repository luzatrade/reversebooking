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

## Batch 339 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Ca' Pavaglione - Fraz.San Bovo
- **id:** `57708f1a-1bb1-426c-a139-f2c8c2ab053c`
- **source:** onboarding
- **slug:** `b-b-ca-pavaglione-fraz-san-bovo-castino`
- **città:** Castino
- **indirizzo:** Via Trezzo Tinella, 19, 12050 Castino CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-pavaglione-fraz-san-bovo-castino
- **sito:** http://www.capavaglione.it/
- **Google Maps:** https://maps.google.com/?cid=14372995814367543202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-pavaglione-fraz-san-bovo-castino.it.html

### 2. B&B Il Germoglio
- **id:** `9c8c1d4e-42ec-4687-b6a1-e4c00dc75e06`
- **source:** onboarding
- **slug:** `b-b-il-germoglio-castione-andevenno`
- **città:** Castione Andevenno
- **indirizzo:** Via Balzarro, 21 C, 23012 Castione Andevenno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-germoglio-castione-andevenno
- **sito:** https://bb-il-germoglio.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10688805040445738385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-germoglio-castione-andevenno.it.html

### 3. Balibà Ride & Relax
- **id:** `34bd65de-95b8-461e-a7e4-0bd180016ec1`
- **source:** onboarding
- **slug:** `baliba-ride-relax-castione-andevenno`
- **città:** Castione Andevenno
- **indirizzo:** Via Ezio Vanoni, 493, 23012 Castione Andevenno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baliba-ride-relax-castione-andevenno
- **sito:** https://www.bbcastione.it/
- **Google Maps:** https://maps.google.com/?cid=305476642221978931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baliba-ride-relax-castione-andevenno.it.html

### 4. Menegola Gabriele - Agriturismo Cavria
- **id:** `e95e6747-60cd-4ef6-9077-8183d59a75ee`
- **source:** onboarding
- **slug:** `menegola-gabriele-agriturismo-cavria-castione-andevenno`
- **città:** Castione Andevenno
- **indirizzo:** Via Piatta, 1/d, 23012 Castione Andevenno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/menegola-gabriele-agriturismo-cavria-castione-andevenno
- **sito:** https://detailhotel.eu/agriturismo-cavria-italy
- **Google Maps:** https://maps.google.com/?cid=1245912017113396582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/menegola-gabriele-agriturismo-cavria-castione-andevenno.it.html

### 5. Hotel Cristallino
- **id:** `45979479-028d-424e-9ae6-29eb8e2cf415`
- **source:** onboarding
- **slug:** `hotel-cristallino-castione-della-presolana`
- **città:** Castione della Presolana
- **indirizzo:** Via Cantoniera, 73, 24020 Castione della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallino-castione-della-presolana
- **sito:** http://www.hotelcristallino.eu/
- **Google Maps:** https://maps.google.com/?cid=12741314683917709072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallino-castione-della-presolana.it.html

### 6. Hotel Des Alpes
- **id:** `5aaa8c37-a45e-4944-a291-a1b09f01922b`
- **source:** onboarding
- **slug:** `hotel-des-alpes-castione-della-presolana`
- **città:** Castione della Presolana
- **indirizzo:** Via Donico, 10, 24020 Castione della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-alpes-castione-della-presolana
- **sito:** http://www.hotel-desalpes.it/
- **Google Maps:** https://maps.google.com/?cid=9305692539272793327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-alpes-castione-della-presolana.it.html

### 7. Hotel Migliorati - Castione della Presolana
- **id:** `a23dfbb7-16ab-4a79-8e05-5ebd96a768f7`
- **source:** onboarding
- **slug:** `hotel-migliorati-castione-della-presolana-castione-della-presolana`
- **città:** Castione della Presolana
- **indirizzo:** Via Provinciale, 84, 24020 Castione della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-migliorati-castione-della-presolana-castione-della-presolana
- **sito:** http://www.hotelmigliorati.it/
- **Google Maps:** https://maps.google.com/?cid=3866169139715735785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-migliorati-castione-della-presolana-castione-della-presolana.it.html

### 8. Hotel Spampatti
- **id:** `59ff6b98-85ef-4721-a878-5b9638a5346c`
- **source:** onboarding
- **slug:** `hotel-spampatti-castione-della-presolana`
- **città:** Castione della Presolana
- **indirizzo:** Via Cantoniera, 89, 24020 Castione della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spampatti-castione-della-presolana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5481632609144774377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spampatti-castione-della-presolana.it.html

### 9. Il rifugio del Risol
- **id:** `35e0f9df-0c42-4d7b-bf5b-938e45c677b1`
- **source:** onboarding
- **slug:** `il-rifugio-del-risol-angolo-terme`
- **città:** Castione della Presolana
- **indirizzo:** Via Foppi, 24020 Castione della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-del-risol-angolo-terme
- **sito:** http://ilrifugiodelrisol.octosite.net/
- **Google Maps:** https://maps.google.com/?cid=4192130214217923868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-del-risol-angolo-terme.it.html

### 10. B&B L' Acero
- **id:** `ad55dd8f-64e0-4574-a865-8e1ee5634a89`
- **source:** onboarding
- **slug:** `b-b-l-acero-casto`
- **città:** Casto
- **indirizzo:** Via S. Giovanni, 9, 25070 Casto BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-acero-casto
- **sito:** http://www.bnb-acero.it/
- **Google Maps:** https://maps.google.com/?cid=5186949678794954862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-acero-casto.it.html

### 11. Hotel al Vecchio Palazzo
- **id:** `1e4063c0-9857-4cc0-bcf3-c6f0daca3e4f`
- **source:** onboarding
- **slug:** `hotel-al-vecchio-palazzo-casto`
- **città:** Casto
- **indirizzo:** Piazza A. Passerini, 5, 25070 Casto BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-vecchio-palazzo-casto
- **sito:** http://www.vecchiopalazzo.it/
- **Google Maps:** https://maps.google.com/?cid=2187051851252721497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-vecchio-palazzo-casto.it.html

### 12. Agriturismo Castrum - Agriturismo Marche
- **id:** `7780bf0f-30d5-461b-af20-fc57f6fc148f`
- **source:** onboarding
- **slug:** `agriturismo-castrum-agriturismo-marche-castorano`
- **città:** Castorano
- **indirizzo:** Contrada Gaico, 3, 63081 Castorano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castrum-agriturismo-marche-castorano
- **sito:** https://www.agriturismocastrum.it/
- **Google Maps:** https://maps.google.com/?cid=15034722399655928676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castrum-agriturismo-marche-castorano.it.html

### 13. Tenute Il Crinale Agriturismo e Ristorante
- **id:** `a66fd2f8-ad26-4ecc-95a6-f128c520bdff`
- **source:** onboarding
- **slug:** `tenute-il-crinale-agriturismo-e-ristorante-castorano`
- **città:** Castorano
- **indirizzo:** Via Ferretti, 31, 63081 Castorano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenute-il-crinale-agriturismo-e-ristorante-castorano
- **sito:** http://www.ilcrinale.it/
- **Google Maps:** https://maps.google.com/?cid=5707918938870853838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenute-il-crinale-agriturismo-e-ristorante-castorano.it.html

### 14. B&B Morgana
- **id:** `8fbf9c95-859b-4296-9f53-7e8b01069c16`
- **source:** onboarding
- **slug:** `b-b-morgana-castrezzato`
- **città:** Castrezzato
- **indirizzo:** 17/A, Via Campagna, 25030 Castrezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-morgana-castrezzato
- **sito:** http://morgana.org.es/
- **Google Maps:** https://maps.google.com/?cid=15155014566300599786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-morgana-castrezzato.it.html

### 15. Bed & breakfast COVIDAFRANCIACORTA
- **id:** `d71f7a50-ba5d-4d1b-bdf4-124ac1735833`
- **source:** onboarding
- **slug:** `bed-breakfast-covidafranciacorta-castrezzato`
- **città:** Castrezzato
- **indirizzo:** Via Galileo Galilei, 8, 25030 Castrezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-covidafranciacorta-castrezzato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13575198771356937141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-covidafranciacorta-castrezzato.it.html

### 16. Foresteria La Corte
- **id:** `72efc8c8-6f6e-46dd-8258-810ab397d7b1`
- **source:** onboarding
- **slug:** `foresteria-la-corte-castrezzato`
- **città:** Castrezzato
- **indirizzo:** Via X Giornate, 22, 25030 Castrezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-la-corte-castrezzato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5270667423638892821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-la-corte-castrezzato.it.html

### 17. TERRAZZA Rooms
- **id:** `96a5444a-d200-4ff9-815d-93305e2b4688`
- **source:** onboarding
- **slug:** `terrazza-rooms-castrezzato`
- **città:** Castrezzato
- **indirizzo:** Via Giuseppe Ungaretti, 12, 25030 Castrezzato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-rooms-castrezzato
- **sito:** https://terrazza-rooms.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=6055331396577016043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-rooms-castrezzato.it.html

### 18. B&B Cèsar
- **id:** `623a13aa-a17e-481f-af4e-7830cc6c6a80`
- **source:** onboarding
- **slug:** `b-b-cesar-cesar`
- **città:** Castrignano del Capo
- **indirizzo:** P.za Mercato, 4, 73040 Castrignano del Capo LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cesar-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8829285004210259917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cesar-cesar.it.html

### 19. Bellavista B&B Castro (le)
- **id:** `e9fbaf52-1597-4a96-bb58-f1ea76f8619f`
- **source:** onboarding
- **slug:** `bellavista-b-b-castro-le-castro`
- **città:** Castro
- **indirizzo:** Via Sant'Antonio, 261, 73030 Castro LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-b-b-castro-le-castro
- **sito:** http://www.bbbellavista.com/
- **Google Maps:** https://maps.google.com/?cid=5698000011973992540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-b-b-castro-le-castro.it.html

### 20. Belvedere
- **id:** `d2853a4e-4432-4365-a530-dd056468ad6c`
- **source:** onboarding
- **slug:** `belvedere-castro`
- **città:** Castro
- **indirizzo:** Via Belvedere, 18, 73030 Castro di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-castro
- **sito:** https://samanthastravelexperience.com/belvedere-castro-di-lecce-italy
- **Google Maps:** https://maps.google.com/?cid=10817331812426992584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-castro.it.html

### 21. La Tartana
- **id:** `cd793171-5a02-4e0a-a0db-ffef2e16f864`
- **source:** onboarding
- **slug:** `la-tartana-castro`
- **città:** Castro
- **indirizzo:** Via IV Novembre, 151, 73030 Castro LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tartana-castro
- **sito:** https://bblatartana.it/
- **Google Maps:** https://maps.google.com/?cid=11789446474225480867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tartana-castro.it.html

### 22. Vulcano Village
- **id:** `3600735c-f5c1-4eca-83c4-6188d286e399`
- **source:** onboarding
- **slug:** `vulcano-village-bianzano`
- **città:** Castro
- **indirizzo:** Piazza del Porto, 18, 24063 Castro BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vulcano-village-bianzano
- **sito:** http://www.vulcanovillage.it/
- **Google Maps:** https://maps.google.com/?cid=7433288620407338827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vulcano-village-bianzano.it.html

### 23. Zahir B&B
- **id:** `fe22bd32-8cf0-43f0-b177-d9064865e7f5`
- **source:** onboarding
- **slug:** `zahir-b-b-castro`
- **città:** Castro
- **indirizzo:** Via di Mezzo, 55, 73030 Castro LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zahir-b-b-castro
- **sito:** http://www.bbzahir.com/
- **Google Maps:** https://maps.google.com/?cid=9767851148924475568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zahir-b-b-castro.it.html

### 24. Villa Anna
- **id:** `e4fbeb3f-6328-409d-b3ed-f03d4eaecb1b`
- **source:** onboarding
- **slug:** `villa-anna-castrocielo`
- **città:** Castrocielo
- **indirizzo:** Via S. Liberatore, 7, 03030 Castrocielo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-anna-castrocielo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16077878536546599709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-anna-castrocielo.it.html

### 25. Villa Capodacqua B&B
- **id:** `27b6de2d-15ad-4abb-a3b0-68a2988ddd6d`
- **source:** onboarding
- **slug:** `villa-capodacqua-b-b-castrocielo`
- **città:** Castrocielo
- **indirizzo:** Via Guadicciolo, 29, 03030 Castrocielo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-capodacqua-b-b-castrocielo
- **sito:** https://www.villacapodacqua.it/
- **Google Maps:** https://maps.google.com/?cid=12527459756465076058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-capodacqua-b-b-castrocielo.it.html

### 26. B&B Babilonia
- **id:** `1d3f6daa-aa48-480d-85aa-1971d9db7777`
- **source:** onboarding
- **slug:** `b-b-babilonia-castrofilippo`
- **città:** Castrofilippo
- **indirizzo:** V G Leopardi, 7, 92020 Castrofilippo AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-babilonia-castrofilippo
- **sito:** https://babilonia.ag.it/
- **Google Maps:** https://maps.google.com/?cid=16419539943489394286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-babilonia-castrofilippo.it.html

### 27. B&B VILLA JOLANDA & CARMELO
- **id:** `0d4c0040-671f-4806-a1b5-307377a04c16`
- **source:** onboarding
- **slug:** `b-b-villa-jolanda-carmelo-castrofilippo`
- **città:** Castrofilippo
- **indirizzo:** Contrada Mosella, 41, 92100 Villaggio Mosè AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-jolanda-carmelo-castrofilippo
- **sito:** http://www.bebvillajolanda.com/
- **Google Maps:** https://maps.google.com/?cid=4929428265867337093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-jolanda-carmelo-castrofilippo.it.html

### 28. Casa di Mamma 'Ntò B&B
- **id:** `5e7ed053-23c3-48a6-b1c7-cd512d5fa8b0`
- **source:** onboarding
- **slug:** `casa-di-mamma-nto-b-b-castrofilippo`
- **città:** Castrofilippo
- **indirizzo:** Via Guido Rossa, 92020 Castrofilippo AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-mamma-nto-b-b-castrofilippo
- **sito:** http://www.casadelnonno.net/default.asp?modulo=mamma_nto
- **Google Maps:** https://maps.google.com/?cid=17284413601172871630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-mamma-nto-b-b-castrofilippo.it.html

### 29. Casa Vacanze Nonno Pietro
- **id:** `afc7649c-b1d1-489a-aef7-3c2d64e7404c`
- **source:** onboarding
- **slug:** `casa-vacanze-nonno-pietro-castrofilippo`
- **città:** Castrofilippo
- **indirizzo:** Via Ciccarelli, 9, 92020 Castrofilippo AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-nonno-pietro-castrofilippo
- **sito:** http://www.casadelnonno.net/
- **Google Maps:** https://maps.google.com/?cid=1150598822657300496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-nonno-pietro-castrofilippo.it.html

### 30. Hotel Tre Torri - Agrigento
- **id:** `7e6bcbed-9b69-41f9-8d61-ba4f425ca4b4`
- **source:** onboarding
- **slug:** `hotel-tre-torri-agrigento-castrofilippo`
- **città:** Castrofilippo
- **indirizzo:** Viale Cannatello, 7, 92100 Villaggio Mosè AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tre-torri-agrigento-castrofilippo
- **sito:** https://www.hoteltretorri.eu/
- **Google Maps:** https://maps.google.com/?cid=7221253010330473319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tre-torri-agrigento-castrofilippo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
