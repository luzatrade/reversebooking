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

## Batch 525 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Alveare sul Lago
- **id:** `56b20a1b-d2fd-4776-a413-24349cc84096`
- **source:** onboarding
- **slug:** `agriturismo-alveare-sul-lago-bossico`
- **città:** Pisogne
- **indirizzo:** Località Sonvico Superiore, 25055 Pisogne BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alveare-sul-lago-bossico
- **sito:** http://www.alvearesullago.it/
- **Google Maps:** https://maps.google.com/?cid=2198401903919499911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alveare-sul-lago-bossico.it.html

### 2. Affittacamere Villa Mary
- **id:** `d7cd3836-a18e-4b23-bf38-d5ba67d3b834`
- **source:** onboarding
- **slug:** `affittacamere-villa-mary-pistoia`
- **città:** Pistoia
- **indirizzo:** Via del Nespolo, 15/D, 51100 Pistoia PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-villa-mary-pistoia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6698988792328274970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-villa-mary-pistoia.it.html

### 3. Bed&Breakfast Pianeta Benessere
- **id:** `4768cadf-2fd4-4501-82af-ae65de005179`
- **source:** onboarding
- **slug:** `bed-breakfast-pianeta-benessere-pistoia`
- **città:** Pistoia
- **indirizzo:** Via di Forramoro, 34, 51100 Pistoia PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-pianeta-benessere-pistoia
- **sito:** https://www.hotelsitalic.com/bedbreakfast-pianeta-benessere/
- **Google Maps:** https://maps.google.com/?cid=1064521772614843669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-pianeta-benessere-pistoia.it.html

### 4. Il Grifone
- **id:** `73a94ad5-64b7-4714-93d3-77901f941c3c`
- **source:** onboarding
- **slug:** `il-grifone-pistoia`
- **città:** Pistoia
- **indirizzo:** Via Curtatone e Montanara, 24, 51100 Pistoia PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-grifone-pistoia
- **sito:** https://www.bbilgrifone.it/
- **Google Maps:** https://maps.google.com/?cid=6516447734916628630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-grifone-pistoia.it.html

### 5. Nido del Merlo
- **id:** `9bdb9fba-4c1d-466c-9e97-95269669f77d`
- **source:** onboarding
- **slug:** `nido-del-merlo-cantagallo`
- **città:** Pistoia
- **indirizzo:** Via Montalese, 67/b, 51100 Pistoia PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nido-del-merlo-cantagallo
- **sito:** https://www.nidodelmerlo.com/
- **Google Maps:** https://maps.google.com/?cid=12349335277633914011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nido-del-merlo-cantagallo.it.html

### 6. Palazzo 42 - boutique hotel & suites - Hotel 4 Stelle Pistoia
- **id:** `3d1c96ea-4522-46df-9859-7584b3ee4874`
- **source:** onboarding
- **slug:** `palazzo-42-boutique-hotel-suites-hotel-4-stelle-pistoia`
- **città:** Pistoia
- **indirizzo:** Via Curtatone e Montanara, 42, 51100 Pistoia PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-42-boutique-hotel-suites-hotel-4-stelle-pistoia
- **sito:** https://www.palazzo42.it/
- **Google Maps:** https://maps.google.com/?cid=820198773872015345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-42-boutique-hotel-suites-hotel-4-stelle-pistoia.it.html

### 7. B & B Albergo Il Torchio Di Alchieri Moreno & C. Sas
- **id:** `1ce11bc9-470a-492a-8a1e-d64aa872749b`
- **source:** onboarding
- **slug:** `b-b-albergo-il-torchio-di-alchieri-moreno-c-sas-pizzighettone`
- **città:** Pizzighettone
- **indirizzo:** Via Mazza Luigi, 8, 26026 Pizzighettone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-albergo-il-torchio-di-alchieri-moreno-c-sas-pizzighettone
- **sito:** http://www.albergoiltorchio.com/
- **Google Maps:** https://maps.google.com/?cid=17709454745209946498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-albergo-il-torchio-di-alchieri-moreno-c-sas-pizzighettone.it.html

### 8. Residence Michela
- **id:** `bc74c351-3146-47be-ae34-9004a5e53738`
- **source:** onboarding
- **slug:** `residence-michela-pizzighettone`
- **città:** Pizzighettone
- **indirizzo:** Via Giuseppe Garibaldi, 27, 26026 Pizzighettone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-michela-pizzighettone
- **sito:** https://www.residencemichela.it/
- **Google Maps:** https://maps.google.com/?cid=17844373234514003957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-michela-pizzighettone.it.html

### 9. Residenza La Torre camere e appartamenti
- **id:** `cbbc3263-893e-449d-8a90-c12b903946fb`
- **source:** onboarding
- **slug:** `residenza-la-torre-camere-e-appartamenti-pizzighettone`
- **città:** Pizzighettone
- **indirizzo:** Via Sortita, 5, 26026 Pizzighettone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-la-torre-camere-e-appartamenti-pizzighettone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14976887596358225161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-la-torre-camere-e-appartamenti-pizzighettone.it.html

### 10. Agriturismo Il Borgo sul Lago Pizzo
- **id:** `7d30394f-8f7d-41ac-9f7a-e0597af541bf`
- **source:** onboarding
- **slug:** `agriturismo-il-borgo-sul-lago-pizzo-pizzo`
- **città:** Pizzo
- **indirizzo:** SS110, Snc, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-borgo-sul-lago-pizzo-pizzo
- **sito:** http://www.ilborgosullago.it/
- **Google Maps:** https://maps.google.com/?cid=7970277111644716995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-borgo-sul-lago-pizzo-pizzo.it.html

### 11. B&B Casa Armonia
- **id:** `7a622427-f4cc-44ce-9e64-3a83a6c816e9`
- **source:** onboarding
- **slug:** `b-b-casa-armonia-pizzo`
- **città:** Pizzo
- **indirizzo:** Vico II° Armonia, 9, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-armonia-pizzo
- **sito:** https://www.booking.com/Share-39Jks5R
- **Google Maps:** https://maps.google.com/?cid=10225891980382052290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-armonia-pizzo.it.html

### 12. Casa Dei Mille Bed And Breakfast
- **id:** `b3cd7f53-4e5f-43f7-9f3d-2d7c19eefa0e`
- **source:** onboarding
- **slug:** `casa-dei-mille-bed-and-breakfast-pizzo`
- **città:** Pizzo
- **indirizzo:** Via S. Francesco, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-mille-bed-and-breakfast-pizzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10345456189658148808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-mille-bed-and-breakfast-pizzo.it.html

### 13. Domus Piedigrotta
- **id:** `3255f5ae-d220-4d5b-a77f-58a29b7d7e81`
- **source:** onboarding
- **slug:** `domus-piedigrotta-pizzo`
- **città:** Pizzo
- **indirizzo:** Via Riviera Prangi, 110, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-piedigrotta-pizzo
- **sito:** http://www.domuspiedigrotta.it/
- **Google Maps:** https://maps.google.com/?cid=4817413575668043170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-piedigrotta-pizzo.it.html

### 14. Hotel della Piazza
- **id:** `36cd6598-ea53-4568-861a-85ed2fef6eae`
- **source:** onboarding
- **slug:** `hotel-della-piazza-pizzo`
- **città:** Pizzo
- **indirizzo:** Piazza della Repubblica, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-piazza-pizzo
- **sito:** https://www.hoteldellapiazza.eu/
- **Google Maps:** https://maps.google.com/?cid=4600055775628183734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-piazza-pizzo.it.html

### 15. Hotel Ristorante Marinella
- **id:** `b91d4aea-0a69-47b7-b708-db33509e2d05`
- **source:** onboarding
- **slug:** `hotel-ristorante-marinella-pizzo`
- **città:** Pizzo
- **indirizzo:** Via Riviera Prangi, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marinella-pizzo
- **sito:** http://www.hotelmarinella.info/
- **Google Maps:** https://maps.google.com/?cid=7425437072003036147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marinella-pizzo.it.html

### 16. Il Casalino
- **id:** `629ba2a1-81a4-4aaf-9553-e8351b0ab0a5`
- **source:** onboarding
- **slug:** `il-casalino-pizzo`
- **città:** Pizzo
- **indirizzo:** Vico I Uccelli, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casalino-pizzo
- **sito:** https://ilcasalino.net/
- **Google Maps:** https://maps.google.com/?cid=5430744104718601820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casalino-pizzo.it.html

### 17. Residenza Vinci
- **id:** `4e7bf792-5a2d-43f0-8277-c4b4585384ef`
- **source:** onboarding
- **slug:** `residenza-vinci-pizzo`
- **città:** Pizzo
- **indirizzo:** Via Giuseppe Marcello, Via M. Salomone, 225, 89812 Pizzo VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-vinci-pizzo
- **sito:** https://guestarea.eu/residenza-vinci-pizzo
- **Google Maps:** https://maps.google.com/?cid=10434663451503484503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-vinci-pizzo.it.html

### 18. B&B Clarentia
- **id:** `0bd768b6-b65e-459b-ab79-ed3e381df9df`
- **source:** onboarding
- **slug:** `b-b-clarentia-capracotta`
- **città:** Pizzoferrato
- **indirizzo:** Via Roma, 66040 Pizzoferrato CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-clarentia-capracotta
- **sito:** https://www.facebook.com/profile.php?id=61564403195080
- **Google Maps:** https://maps.google.com/?cid=13057337517550762687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-clarentia-capracotta.it.html

### 19. Affittacamere Uvaspina
- **id:** `27d8d325-873a-4f76-8c87-f3aaedc4978e`
- **source:** onboarding
- **slug:** `affittacamere-uvaspina-pizzoli`
- **città:** Pizzoli
- **indirizzo:** Frazione Bivio di Pizzoli, 67017 Pizzoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-uvaspina-pizzoli
- **sito:** https://viewit.cyou/affittacamere-uvaspina-szcq8m
- **Google Maps:** https://maps.google.com/?cid=8561093230033137548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-uvaspina-pizzoli.it.html

### 20. B&B L'Aquila del Parco
- **id:** `9d1f0a74-59aa-478f-9cf6-a3ca9f382c21`
- **source:** onboarding
- **slug:** `b-b-l-aquila-del-parco-pizzoli`
- **città:** Pizzoli
- **indirizzo:** Via Colle Rosso, 26, 67017 Pizzoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-aquila-del-parco-pizzoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5713419873804424775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-aquila-del-parco-pizzoli.it.html

### 21. Agriturismo nel cuore del Pollino con Vista Panoramica
- **id:** `40aa7967-7acc-4d5c-8af3-0e81bd2c60d1`
- **source:** onboarding
- **slug:** `agriturismo-nel-cuore-del-pollino-con-vista-pano-plataci`
- **città:** Plataci
- **indirizzo:** Piano del Giudice, snc, 87087 Plataci CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nel-cuore-del-pollino-con-vista-pano-plataci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1840575506065613613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nel-cuore-del-pollino-con-vista-pano-plataci.it.html

### 22. Rifugio Radura del Grano
- **id:** `639ea370-b811-4aa6-97be-145420d6c0c7`
- **source:** onboarding
- **slug:** `rifugio-radura-del-grano-plataci`
- **città:** Plataci
- **indirizzo:** Viale Sparviero, 87070 Plataci CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-radura-del-grano-plataci
- **sito:** http://raduradelgrano.com/
- **Google Maps:** https://maps.google.com/?cid=10812519271947465196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-radura-del-grano-plataci.it.html

### 23. Albergo Breglia
- **id:** `aba39a04-04be-46c0-83d3-99ea086dc8e3`
- **source:** onboarding
- **slug:** `albergo-breglia-plesio`
- **città:** Plesio
- **indirizzo:** Via S. Gregorio, 2, 22010 Plesio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-breglia-plesio
- **sito:** http://www.breglia.it/
- **Google Maps:** https://maps.google.com/?cid=17801518919305514105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-breglia-plesio.it.html

### 24. AliseA Eco Residence
- **id:** `f85f1e67-b932-4738-aab0-31dbb90e2145`
- **source:** onboarding
- **slug:** `alisea-eco-residence-pocapaglia`
- **città:** Pocapaglia
- **indirizzo:** Strada della Colla, 2, 12060 Pocapaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alisea-eco-residence-pocapaglia
- **sito:** http://www.alisea.cn.it/
- **Google Maps:** https://maps.google.com/?cid=16852997566454941736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alisea-eco-residence-pocapaglia.it.html

### 25. Hotel Residence Alba Bra
- **id:** `9b862a2a-c1e4-4b87-998a-d97322f0c289`
- **source:** onboarding
- **slug:** `hotel-residence-alba-bra-pocapaglia`
- **città:** Pocapaglia
- **indirizzo:** Str. Borgo S. Martino, 7/a, 12060 Pocapaglia CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-alba-bra-pocapaglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16698301197058631966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-alba-bra-pocapaglia.it.html

### 26. La collina dei Passeri
- **id:** `fb208a87-2147-41d9-bc34-b8b55c71c71f`
- **source:** onboarding
- **slug:** `la-collina-dei-passeri-pocapaglia`
- **città:** Pocapaglia
- **indirizzo:** Str. Meccia, 5, 12060 Pocapaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-dei-passeri-pocapaglia
- **sito:** http://www.lacollinadeipasseribnb.it/
- **Google Maps:** https://maps.google.com/?cid=4807543035269794697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-dei-passeri-pocapaglia.it.html

### 27. Bar Oasi Trattoria Affittacamere
- **id:** `73372b1c-ce53-43af-8973-334ef26697ed`
- **source:** onboarding
- **slug:** `bar-oasi-trattoria-affittacamere-pocenia`
- **città:** Pocenia
- **indirizzo:** Via Roma, 107, 33050 Pocenia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-oasi-trattoria-affittacamere-pocenia
- **sito:** https://bar-oasi-trattoria-affittacamere.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1268055310058623788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-oasi-trattoria-affittacamere-pocenia.it.html

### 28. Da Gambin
- **id:** `c225fc51-40c3-4c2e-af19-8bb876aded36`
- **source:** onboarding
- **slug:** `da-gambin-podenzana`
- **città:** Podenzana
- **indirizzo:** 190 ⛉ Via Provinciale Podenzana, 54010 Podenzana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-gambin-podenzana
- **sito:** http://www.ristorantedagambin.com/
- **Google Maps:** https://maps.google.com/?cid=16038597658142600260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-gambin-podenzana.it.html

### 29. Hotel Mirador
- **id:** `773f6594-7dca-4a85-9f7d-33dfdc813de2`
- **source:** onboarding
- **slug:** `hotel-mirador-bolano`
- **città:** Podenzana
- **indirizzo:** Via del Gaggio, 22, 54010 Podenzana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirador-bolano
- **sito:** https://www.albergoristorantemirador.com/
- **Google Maps:** https://maps.google.com/?cid=7185145248046370870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirador-bolano.it.html

### 30. Mirador 2.0
- **id:** `ea514380-d304-4024-9e78-09d1a9340fee`
- **source:** onboarding
- **slug:** `mirador-2-0-calice-al-cornoviglio`
- **città:** Podenzana
- **indirizzo:** Via del Gaggio, 22, 54010 Podenzana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirador-2-0-calice-al-cornoviglio
- **sito:** http://www.albergoristorantemirador.com/
- **Google Maps:** https://maps.google.com/?cid=6812003290147738023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirador-2-0-calice-al-cornoviglio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
