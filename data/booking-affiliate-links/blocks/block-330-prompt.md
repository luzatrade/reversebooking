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

## Batch 330 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Muraless Art Hotel Verona - World Hotels Crafted
- **id:** `289c605a-3311-49c8-bcc7-e4e3eeca96a4`
- **source:** onboarding
- **slug:** `muraless-art-hotel-verona-world-hotels-crafted-castel-d-azzano`
- **città:** Castel d'Azzano
- **indirizzo:** Via Scuderlando, 122, 37060 Castel d'Azzano VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/muraless-art-hotel-verona-world-hotels-crafted-castel-d-azzano
- **sito:** http://www.muralessarthotel.com/
- **Google Maps:** https://maps.google.com/?cid=6616152371745227234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/muraless-art-hotel-verona-world-hotels-crafted-castel-d-azzano.it.html

### 2. Borgotufi Albergo Diffuso
- **id:** `c5413514-9e81-4298-8b78-d7fa546269b4`
- **source:** onboarding
- **slug:** `borgotufi-albergo-diffuso-ateleta`
- **città:** Castel del Giudice
- **indirizzo:** Via Borgo Tufi, 80, 86080 Castel del Giudice IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgotufi-albergo-diffuso-ateleta
- **sito:** https://www.borgotufi.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14192261368742182792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgotufi-albergo-diffuso-ateleta.it.html

### 3. Destasù Bed & Wellness
- **id:** `c4e197ef-5e29-4536-8106-e153e90251cc`
- **source:** onboarding
- **slug:** `destasu-bed-wellness-castel-del-monte`
- **città:** Castel del Monte
- **indirizzo:** V.le dei Pini, 73, 67023 Castel del Monte AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/destasu-bed-wellness-castel-del-monte
- **sito:** https://www.destasu.it/
- **Google Maps:** https://maps.google.com/?cid=18376793504111935281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/destasu-bed-wellness-castel-del-monte.it.html

### 4. La Locanda delle Streghe - Relais Ristorante
- **id:** `aaa4dedb-324d-4a71-aa90-aac1e29c17d7`
- **source:** onboarding
- **slug:** `la-locanda-delle-streghe-relais-ristorante-brittoli`
- **città:** Castel del Monte
- **indirizzo:** Via della Pineta, 24, 67023 Castel del Monte AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-delle-streghe-relais-ristorante-brittoli
- **sito:** https://www.locandadellestreghe.it/
- **Google Maps:** https://maps.google.com/?cid=11282982137809803701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-delle-streghe-relais-ristorante-brittoli.it.html

### 5. Residenza Storica LE CIVETTE
- **id:** `99aee7e8-bd79-488d-b9bc-d6ecc88f0ae7`
- **source:** onboarding
- **slug:** `residenza-storica-le-civette-castel-del-monte`
- **città:** Castel del Monte
- **indirizzo:** Via S. Angelo, 7/9, 67023 Castel del Monte AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-storica-le-civette-castel-del-monte
- **sito:** https://www.residenzastoricalecivette.it/
- **Google Maps:** https://maps.google.com/?cid=8351978320123775772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-storica-le-civette-castel-del-monte.it.html

### 6. Albergo Le Macinaie
- **id:** `add55d67-7d5e-4f96-8364-c04295ab6591`
- **source:** onboarding
- **slug:** `albergo-le-macinaie-castel-del-piano`
- **città:** Castel del Piano
- **indirizzo:** Prato Delle Macinaie, 58033 Castel del Piano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-le-macinaie-castel-del-piano
- **sito:** https://www.lemacinaie.it/
- **Google Maps:** https://maps.google.com/?cid=3295976947118289301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-le-macinaie-castel-del-piano.it.html

### 7. Grand Hotel Impero - Wellness & Exclusive SPA
- **id:** `840b3521-5ae2-43f3-b9ea-f058e9938b75`
- **source:** onboarding
- **slug:** `grand-hotel-impero-wellness-exclusive-spa-castel-del-piano`
- **città:** Castel del Piano
- **indirizzo:** Via Roma, 7, 58033 Castel del Piano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-impero-wellness-exclusive-spa-castel-del-piano
- **sito:** https://www.imperoresort.com/
- **Google Maps:** https://maps.google.com/?cid=1485980183181809272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-impero-wellness-exclusive-spa-castel-del-piano.it.html

### 8. La Baita -M. Amiata - Appartamenti B&B
- **id:** `28cd4832-7f13-406e-b719-954ca7186946`
- **source:** onboarding
- **slug:** `la-baita-m-amiata-appartamenti-b-b-castel-del-piano`
- **città:** Castel del Piano
- **indirizzo:** Via Pozzo Stella, 52, 58033 Castel del Piano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-baita-m-amiata-appartamenti-b-b-castel-del-piano
- **sito:** https://www.labaitamonteamiata.com/
- **Google Maps:** https://maps.google.com/?cid=13557989557470492733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-baita-m-amiata-appartamenti-b-b-castel-del-piano.it.html

### 9. Belvedere
- **id:** `dc4e4b4e-2a06-4b08-ae40-548872dbb0ba`
- **source:** onboarding
- **slug:** `belvedere-castel-di-iudica`
- **città:** Castel di Iudica
- **indirizzo:** Via Giuseppe Garibaldi, 77, 95040 Castel di Judica CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-castel-di-iudica
- **sito:** https://samanthastravelexperience.com/belvedere-castel-di-iudica-italy
- **Google Maps:** https://maps.google.com/?cid=12495024562641501998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-castel-di-iudica.it.html

### 10. B&B Il Miglio In Più
- **id:** `9eb59e9a-02c5-441d-88ca-dc3d5104a1d8`
- **source:** onboarding
- **slug:** `b-b-il-miglio-in-piu-castel-di-lucio`
- **città:** Castel di Lucio
- **indirizzo:** Via Nazionale, 107, 98079 Castel di Tusa ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-miglio-in-piu-castel-di-lucio
- **sito:** https://www.ilmiglioinpiu.com/
- **Google Maps:** https://maps.google.com/?cid=9073461760172389943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-miglio-in-piu-castel-di-lucio.it.html

### 11. Le Nuvole
- **id:** `c9b5c3c3-747a-42fd-98bf-d1b1e6e5d07a`
- **source:** onboarding
- **slug:** `le-nuvole-castel-di-lucio`
- **città:** Castel di Lucio
- **indirizzo:** Via Croce Missione, 8, 98077 Santo Stefano di Camastra ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-nuvole-castel-di-lucio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16872907485448193479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-nuvole-castel-di-lucio.it.html

### 12. Agriturismo Borgo Ornina
- **id:** `236d5de3-142a-47cb-8bb5-c384fd1f0c24`
- **source:** onboarding
- **slug:** `agriturismo-borgo-ornina-castel-focognano`
- **città:** Castel Focognano
- **indirizzo:** Strada per Ornina, 121, 52016 Castel Focognano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-ornina-castel-focognano
- **sito:** http://www.ornina.it/
- **Google Maps:** https://maps.google.com/?cid=13623073569920940288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-ornina-castel-focognano.it.html

### 13. Fattoria de Toscani
- **id:** `eab81e86-1463-438e-8e47-57bd5fa55c8f`
- **source:** onboarding
- **slug:** `fattoria-de-toscani-castel-focognano`
- **città:** Castel Focognano
- **indirizzo:** Località Ornina Bassa 109-A, 52016 Castel Focognano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-de-toscani-castel-focognano
- **sito:** http://www.fattoriadetoscani.it/
- **Google Maps:** https://maps.google.com/?cid=3230097816733162188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-de-toscani-castel-focognano.it.html

### 14. Hotel Ristorante Leon D'Oro
- **id:** `decfb35f-3e55-451f-bccb-3102a60e64c1`
- **source:** onboarding
- **slug:** `hotel-ristorante-leon-d-oro-castel-frentano`
- **città:** Castel Frentano
- **indirizzo:** Via Giacomo Matteotti, 3, 66032 Castel Frentano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-leon-d-oro-castel-frentano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5414885993112215294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-leon-d-oro-castel-frentano.it.html

### 15. Ospitati - B&B Le Tre Chiavi
- **id:** `bbbac849-c242-4b1d-9d05-67406491f06a`
- **source:** onboarding
- **slug:** `ospitati-b-b-le-tre-chiavi-castel-frentano`
- **città:** Castel Frentano
- **indirizzo:** Corso Roma, 64, 66041 Castel Frentano CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitati-b-b-le-tre-chiavi-castel-frentano
- **sito:** https://www.ospitati.it/castelfrentano/
- **Google Maps:** https://maps.google.com/?cid=2905988534816551759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitati-b-b-le-tre-chiavi-castel-frentano.it.html

### 16. Agriturismo Casale degli Archi
- **id:** `45c0c89d-c04b-4582-a276-c0c8d37596a3`
- **source:** onboarding
- **slug:** `agriturismo-casale-degli-archi-castel-gandolfo`
- **città:** Castel Gandolfo
- **indirizzo:** Via Appia Nuova, 3, 00073 Castel Gandolfo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-degli-archi-castel-gandolfo
- **sito:** http://www.casaledegliarchi.it/
- **Google Maps:** https://maps.google.com/?cid=3487700588419409344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-degli-archi-castel-gandolfo.it.html

### 17. Hotel Castel Vecchio
- **id:** `d013fee1-acdc-4037-ac88-8efb299906e3`
- **source:** onboarding
- **slug:** `hotel-castel-vecchio-castel-gandolfo`
- **città:** Castel Gandolfo
- **indirizzo:** Viale Pio XI, 23, 00073 Castel Gandolfo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castel-vecchio-castel-gandolfo
- **sito:** http://www.hotelcastelvecchio.com/hotelcastelvecchio/
- **Google Maps:** https://maps.google.com/?cid=16834587095518919321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castel-vecchio-castel-gandolfo.it.html

### 18. B&B CASA GALLI
- **id:** `605d7b6a-d383-47c3-b4da-89c31c6781eb`
- **source:** onboarding
- **slug:** `b-b-casa-galli-acquapendente`
- **città:** Castel Giorgio
- **indirizzo:** Via Casa Galli, 55, 05013 Castel Giorgio TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-galli-acquapendente
- **sito:** https://www.bbcasagalli.it/
- **Google Maps:** https://maps.google.com/?cid=12869514446793273179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-galli-acquapendente.it.html

### 19. Bed And Breakfast la Grotta
- **id:** `2b97d784-05d1-4b3a-aca4-017f86e5d56d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-grotta-acquapendente`
- **città:** Castel Giorgio
- **indirizzo:** Via Roma Nuova, 111, 05013 Castel Giorgio TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-grotta-acquapendente
- **sito:** https://www.bblagrotta.eu/
- **Google Maps:** https://maps.google.com/?cid=8756183554995523233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-grotta-acquapendente.it.html

### 20. Agriturismo Colombare
- **id:** `0ce99a48-7489-4ec1-a4f4-f04b27f81c19`
- **source:** onboarding
- **slug:** `agriturismo-colombare-acquafredda`
- **città:** Castel Goffredo
- **indirizzo:** Str. Casalmoro, 20, 46042 Castel Goffredo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colombare-acquafredda
- **sito:** https://www.aironeuno.it/colombare/index.php
- **Google Maps:** https://maps.google.com/?cid=4679651578528464698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colombare-acquafredda.it.html

### 21. AMIRA PALACE HOTEL
- **id:** `4a83cc8e-af4b-4d55-8ddf-f066e02f32db`
- **source:** onboarding
- **slug:** `amira-palace-hotel-acquafredda`
- **città:** Castel Goffredo
- **indirizzo:** Via Svizzera, 9B, 46042 Castel Goffredo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amira-palace-hotel-acquafredda
- **sito:** http://amirahotelpalace.it/
- **Google Maps:** https://maps.google.com/?cid=10232368968508863871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amira-palace-hotel-acquafredda.it.html

### 22. Bed&Breakfast Le Colombare
- **id:** `1ee0c0be-26da-41cc-947d-5d9c53a2c4f6`
- **source:** onboarding
- **slug:** `bed-breakfast-le-colombare-castel-goffredo`
- **città:** Castel Goffredo
- **indirizzo:** Str. Casalmoro, 23, 46042 Castel Goffredo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-colombare-castel-goffredo
- **sito:** http://aironeuno.it/
- **Google Maps:** https://maps.google.com/?cid=571068199544024765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-colombare-castel-goffredo.it.html

### 23. Le Stanze Di Duchessa
- **id:** `ae7b5102-fd7d-4721-9d0b-742de15da4da`
- **source:** onboarding
- **slug:** `le-stanze-di-duchessa-acquafredda`
- **città:** Castel Goffredo
- **indirizzo:** Via Andrea Botturi, 33, 46042 Castel Goffredo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-duchessa-acquafredda
- **sito:** https://staysit.cyou/stanze-di-duchessa-smhb2g
- **Google Maps:** https://maps.google.com/?cid=1494826211518660212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-duchessa-acquafredda.it.html

### 24. Alla Corte del Picchio Room & Breakfast
- **id:** `79adfffb-dc67-4afb-b288-7504e284b70c`
- **source:** hotel
- **slug:** `alla-corte-del-picchio-room-breakfast-castel-guelfo-di-bologna`
- **città:** Castel Guelfo Di Bologna
- **indirizzo:** CIR 037016-AF-00001 - CIN IT037016B4P62OGRTB, Via Picchio, 1, 40023 Castel Guelfo di Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-corte-del-picchio-room-breakfast-castel-guelfo-di-bologna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17394708620236928072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-corte-del-picchio-room-breakfast-castel-guelfo-di-bologna.it.html

### 25. Agriturismo Ranch dei Lupi - Osteria
- **id:** `803cfed0-7d17-4395-818f-23f9c4ac34fd`
- **source:** onboarding
- **slug:** `agriturismo-ranch-dei-lupi-osteria-castel-ivano`
- **città:** Castel Ivano
- **indirizzo:** Loc. Castrozze, 38059 Castel Ivano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ranch-dei-lupi-osteria-castel-ivano
- **sito:** https://ranchdeilupi.it/
- **Google Maps:** https://maps.google.com/?cid=18128033553034048955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ranch-dei-lupi-osteria-castel-ivano.it.html

### 26. B&B Elisè
- **id:** `39e7fdce-34e8-422b-b551-ed08e6e57e8b`
- **source:** onboarding
- **slug:** `b-b-elise-castel-ivano`
- **città:** Castel Ivano
- **indirizzo:** Via Cenone, 35/1, 38059 Castel Ivano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elise-castel-ivano
- **sito:** https://bebelise.my.canva.site/
- **Google Maps:** https://maps.google.com/?cid=12840439970472946936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elise-castel-ivano.it.html

### 27. Hotel Olimpic Bologna
- **id:** `a9192910-d340-4245-9578-440ee6b05d9d`
- **source:** onboarding
- **slug:** `hotel-olimpic-bologna-castel-maggiore`
- **città:** Castel Maggiore
- **indirizzo:** Via Galliera, 23, 40013 Castel Maggiore BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpic-bologna-castel-maggiore
- **sito:** http://www.hotelolimpicbologna.com/
- **Google Maps:** https://maps.google.com/?cid=16675993070781464175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpic-bologna-castel-maggiore.it.html

### 28. Bar Locanda Crocevia
- **id:** `e94cd29b-cc80-40dd-9125-9a8fe37b223f`
- **source:** onboarding
- **slug:** `bar-locanda-crocevia-castel-mella`
- **città:** Castel Mella
- **indirizzo:** Viale Caduti del Lavoro, 62, 25030 Castel Mella BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-locanda-crocevia-castel-mella
- **sito:** http://www.locandacrocevia.it/
- **Google Maps:** https://maps.google.com/?cid=5733989891571644025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-locanda-crocevia-castel-mella.it.html

### 29. B&B Le Rocce
- **id:** `d62a513c-ca37-4c7e-88dc-dc93aad9a081`
- **source:** onboarding
- **slug:** `b-b-le-rocce-castel-san-giorgio`
- **città:** Castel San Giorgio
- **indirizzo:** Via Secondo, Via Pendino Lombardi, 8, 84083 Castel San Giorgio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-rocce-castel-san-giorgio
- **sito:** https://securestay.eu/bnb-le-rocce-castel-san-giorgio
- **Google Maps:** https://maps.google.com/?cid=6842184382690802569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-rocce-castel-san-giorgio.it.html

### 30. Civico 31 luxury rooms
- **id:** `4d8eb880-2dd8-4e4f-b7d8-6ddde30958a5`
- **source:** onboarding
- **slug:** `civico-31-luxury-rooms-castel-san-giorgio`
- **città:** Castel San Giorgio
- **indirizzo:** Trav. Via Mannara, 31, 84083 Castel San Giorgio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-31-luxury-rooms-castel-san-giorgio
- **sito:** http://www.civico31luxuryrooms.it/
- **Google Maps:** https://maps.google.com/?cid=453045216201512398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-31-luxury-rooms-castel-san-giorgio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
