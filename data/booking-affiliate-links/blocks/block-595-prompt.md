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

## Batch 595 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ferula loft Sortino Pantalica
- **id:** `f282115a-d800-4341-971f-ae72cacea166`
- **source:** onboarding
- **slug:** `ferula-loft-sortino-pantalica-sortino`
- **città:** Sortino
- **indirizzo:** Via Mida, 10, 96010 Sortino SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ferula-loft-sortino-pantalica-sortino
- **sito:** http://www.ferulaloftsortino.it/
- **Google Maps:** https://maps.google.com/?cid=3560939220246312918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ferula-loft-sortino-pantalica-sortino.it.html

### 2. Ficodindia rooms Sortino Pantalica
- **id:** `fbb9ba31-74de-4c6d-b6ab-5cc5868afcf8`
- **source:** onboarding
- **slug:** `ficodindia-rooms-sortino-pantalica-sortino`
- **città:** Sortino
- **indirizzo:** Ronco II di Via S. Francesco, 96010 Sortino SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ficodindia-rooms-sortino-pantalica-sortino
- **sito:** https://ficodindiarooms.it/
- **Google Maps:** https://maps.google.com/?cid=8512558564022432643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ficodindia-rooms-sortino-pantalica-sortino.it.html

### 3. Agriturismo Campanella
- **id:** `1524b41c-a574-4c5b-a174-9894a33060b2`
- **source:** onboarding
- **slug:** `agriturismo-campanella-sossano`
- **città:** Sossano
- **indirizzo:** Via Campanella, 15, 36040 Sossano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campanella-sossano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4803811797616930707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campanella-sossano.it.html

### 4. Hotel Elizabeth
- **id:** `efe3b962-f2e5-4e9b-a60e-b20e1f392027`
- **source:** onboarding
- **slug:** `hotel-elizabeth-soverato`
- **città:** Soverato
- **indirizzo:** Via S. Giovanni Bosco, 89, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elizabeth-soverato
- **sito:** http://www.hotelelizabethsoverato.it/
- **Google Maps:** https://maps.google.com/?cid=11924209998950112200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elizabeth-soverato.it.html

### 5. Hotel gli Ulivi
- **id:** `9970e297-eae4-4b50-b46c-75bc24fc8ca0`
- **source:** onboarding
- **slug:** `hotel-gli-ulivi-soverato`
- **città:** Soverato
- **indirizzo:** Via Aldo Moro, 1, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gli-ulivi-soverato
- **sito:** http://www.hotelgliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=15530036711629311237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gli-ulivi-soverato.it.html

### 6. Hotel Nettuno
- **id:** `3ef8da96-f156-49fc-9c4f-5905c379fb04`
- **source:** onboarding
- **slug:** `hotel-nettuno-soverato`
- **città:** Soverato
- **indirizzo:** Viale Grecia Magna, 42, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nettuno-soverato
- **sito:** http://www.hotelnettunosoverato.com/
- **Google Maps:** https://maps.google.com/?cid=1421660231034386147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nettuno-soverato.it.html

### 7. Hotel San Domenico Soverato (CZ)
- **id:** `5fa293fa-8d8c-4fd5-8afb-cff8ff9c3564`
- **source:** onboarding
- **slug:** `hotel-san-domenico-soverato-cz-soverato`
- **città:** Soverato
- **indirizzo:** Via della Galleria, 10, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-domenico-soverato-cz-soverato
- **sito:** https://www.sandomenicohotel.it/
- **Google Maps:** https://maps.google.com/?cid=3405861604691298554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-domenico-soverato-cz-soverato.it.html

### 8. San Vincenzo
- **id:** `4eeba77d-7cb6-47a0-9891-1677adc48684`
- **source:** onboarding
- **slug:** `san-vincenzo-soverato`
- **città:** Soverato
- **indirizzo:** Corso Umberto I, 296, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-vincenzo-soverato
- **sito:** https://hotelscheck-in.com/hotelsanvincenzo/it/
- **Google Maps:** https://maps.google.com/?cid=14765540596771115146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-vincenzo-soverato.it.html

### 9. Stella Marina B&B
- **id:** `374437f5-10f7-4fb7-8c3b-68866c642d4d`
- **source:** onboarding
- **slug:** `stella-marina-b-b-soverato`
- **città:** Soverato
- **indirizzo:** Via F. Antonio Riso, 19, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-marina-b-b-soverato
- **sito:** http://www.stellamarinasoverato.it/
- **Google Maps:** https://maps.google.com/?cid=4169075846254401772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-marina-b-b-soverato.it.html

### 10. Villa Ersilia
- **id:** `91ddef99-9cda-4284-8648-5ba2c89e1530`
- **source:** onboarding
- **slug:** `villa-ersilia-soverato`
- **città:** Soverato
- **indirizzo:** Via Trento e Trieste, 140, 88068 Soverato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ersilia-soverato
- **sito:** http://www.villaersilia.com/
- **Google Maps:** https://maps.google.com/?cid=8593678980490043078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ersilia-soverato.it.html

### 11. Villa Harriet
- **id:** `53a133ad-64d6-4361-90fa-a40130256742`
- **source:** onboarding
- **slug:** `villa-harriet-sovere`
- **città:** Sovere
- **indirizzo:** Via San Rocco, 14, 24060 Sovere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-harriet-sovere
- **sito:** https://villaharriet.top/
- **Google Maps:** https://maps.google.com/?cid=3075091159157272356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-harriet-sovere.it.html

### 12. B&B LA COLONNA
- **id:** `de23cd62-32e0-4107-b9ce-e700684143fa`
- **source:** onboarding
- **slug:** `b-b-la-colonna-bianchi`
- **città:** Soveria Mannelli
- **indirizzo:** Piazza dei Mille, 14/B, 88049 Soveria Mannelli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-colonna-bianchi
- **sito:** https://www.bblacolonna.com/it
- **Google Maps:** https://maps.google.com/?cid=4420012406489746889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-colonna-bianchi.it.html

### 13. La Rosa nel Bicchiere
- **id:** `35fc3de7-cb79-470d-bb6f-1f30a05f80d4`
- **source:** onboarding
- **slug:** `la-rosa-nel-bicchiere-bianchi`
- **città:** Soveria Mannelli
- **indirizzo:** Località Polso, 88049 Soveria Mannelli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-nel-bicchiere-bianchi
- **sito:** http://www.larosanelbicchiere.it/
- **Google Maps:** https://maps.google.com/?cid=14236133912391556017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-nel-bicchiere-bianchi.it.html

### 14. Tirituffo - B&B di campagna
- **id:** `6c88bf00-153d-44de-a9ed-dcbdba71f94c`
- **source:** onboarding
- **slug:** `tirituffo-b-b-di-campagna-bianchi`
- **città:** Soveria Mannelli
- **indirizzo:** Via Provinciale, 53, 88049 Soveria Mannelli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tirituffo-b-b-di-campagna-bianchi
- **sito:** https://www.tirituffo.it/
- **Google Maps:** https://maps.google.com/?cid=5344989185522877945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tirituffo-b-b-di-campagna-bianchi.it.html

### 15. B&B Il Cibreino
- **id:** `308884df-6daf-467d-b621-faaa2037cf09`
- **source:** onboarding
- **slug:** `b-b-il-cibreino-sovico`
- **città:** Sovico
- **indirizzo:** Via S. Francesco d'Assisi, 14/16, 20845 Sovico MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cibreino-sovico
- **sito:** http://www.ilcibreino.it/
- **Google Maps:** https://maps.google.com/?cid=9619607961606388806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cibreino-sovico.it.html

### 16. B&B LE DUNE
- **id:** `09543422-c857-4955-9d21-71e81f2d98d5`
- **source:** onboarding
- **slug:** `b-b-le-dune-sovico`
- **città:** Sovico
- **indirizzo:** Vicolo Alessandro Manzoni, 9/a, 20845 Sovico MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-dune-sovico
- **sito:** https://ledune.mb.it/
- **Google Maps:** https://maps.google.com/?cid=2649695906347385225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-dune-sovico.it.html

### 17. Hotel Duca di Calabria
- **id:** `1f9c03f2-55cb-4465-921a-408e0a4ae26b`
- **source:** onboarding
- **slug:** `hotel-duca-di-calabria-bivongi`
- **città:** Spadola
- **indirizzo:** Via Conte Ruggiero, n°87, 89822 Spadola VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duca-di-calabria-bivongi
- **sito:** https://hotel-duca-di-calabria.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=560917810110138218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duca-di-calabria-bivongi.it.html

### 18. Hotel Ristorante la Fontanella
- **id:** `94edc105-b8c9-4c48-bc91-01afae829dbc`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-fontanella-spadola`
- **città:** Spadola
- **indirizzo:** Località Cannella, 22, 89822 Spadola VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-fontanella-spadola
- **sito:** http://www.hotellafontanella.it/
- **Google Maps:** https://maps.google.com/?cid=2498244562094940163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-fontanella-spadola.it.html

### 19. Hotel Ristorante Villa Rosa
- **id:** `5c3720be-ab32-498c-9fac-fb39c40d4066`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-rosa-spadola`
- **città:** Spadola
- **indirizzo:** Via Stretto di Pietro, 89822 Spadola VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-rosa-spadola
- **sito:** https://hotel-ristorante-villa-rosa.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=16621975617616208324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-rosa-spadola.it.html

### 20. B&B La Ghita
- **id:** `a9acf5dc-9602-4785-8724-8b6d148836dd`
- **source:** onboarding
- **slug:** `b-b-la-ghita-sparone`
- **città:** Sparone
- **indirizzo:** Frazione Piani, 6/A, 10080 Sparone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ghita-sparone
- **sito:** https://beachit.cyou/ghita-resort-65x69j
- **Google Maps:** https://maps.google.com/?cid=7084862595294156653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ghita-sparone.it.html

### 21. B&B Valle Orco
- **id:** `5d35ed19-1756-46da-974b-63a9be1bf147`
- **source:** onboarding
- **slug:** `b-b-valle-orco-sparone`
- **città:** Sparone
- **indirizzo:** Località Apparè 48, 10080 Sparone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valle-orco-sparone
- **sito:** https://bnbvalleorco.altervista.org/?_sm_au_=iVV8ZjHfnsk0SDq8MvB01KsGJ8JJ3
- **Google Maps:** https://maps.google.com/?cid=4810532930601104705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valle-orco-sparone.it.html

### 22. Stella d'Italia camere e bar caffetteria
- **id:** `341a36c2-9feb-4ea3-913a-325381252ae7`
- **source:** onboarding
- **slug:** `stella-d-italia-camere-e-bar-caffetteria-sparone`
- **città:** Sparone
- **indirizzo:** Via Locana, 35, 10080 Sparone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-d-italia-camere-e-bar-caffetteria-sparone
- **sito:** https://stelladitalia.eu/
- **Google Maps:** https://maps.google.com/?cid=3971654435957391143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-d-italia-camere-e-bar-caffetteria-sparone.it.html

### 23. Borgo Specchia Natural Resort
- **id:** `f30dbc7c-4374-4f8b-b403-ac2637abc393`
- **source:** onboarding
- **slug:** `borgo-specchia-natural-resort-specchia`
- **città:** Specchia
- **indirizzo:** Contrada Caiaffa, 73040 Specchia LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-specchia-natural-resort-specchia
- **sito:** https://borgospecchia.it/
- **Google Maps:** https://maps.google.com/?cid=14999464362863905426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-specchia-natural-resort-specchia.it.html

### 24. Hotel Salento
- **id:** `bcc1050a-aa86-4e7c-b1dd-b01df0c2ba05`
- **source:** onboarding
- **slug:** `hotel-salento-specchia`
- **città:** Specchia
- **indirizzo:** Stra Povinciale, Via Miggiano Specchia, 53, 73040 Specchia LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salento-specchia
- **sito:** http://www.salentohotels.it/
- **Google Maps:** https://maps.google.com/?cid=5867385102885856217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salento-specchia.it.html

### 25. Casa Berti
- **id:** `c7058826-e400-4371-a13f-e981f5bdd946`
- **source:** onboarding
- **slug:** `casa-berti-spello`
- **città:** Spello
- **indirizzo:** Via G. Bonci, 18, 06038 Spello PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-berti-spello
- **sito:** http://www.casaberti.net/
- **Google Maps:** https://maps.google.com/?cid=11226734919333550757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-berti-spello.it.html

### 26. La Bastiglia Boutique Hotel Spa Ristorante
- **id:** `269fc2a5-d27b-46e4-9a66-5becd5364a62`
- **source:** onboarding
- **slug:** `la-bastiglia-boutique-hotel-spa-ristorante-bastiglia`
- **città:** Spello
- **indirizzo:** Via Salnitraria, 06038 Spello PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bastiglia-boutique-hotel-spa-ristorante-bastiglia
- **sito:** https://labastiglia.com/
- **Google Maps:** https://maps.google.com/?cid=11693545286358237159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bastiglia-boutique-hotel-spa-ristorante-bastiglia.it.html

### 27. La Casa di Lina
- **id:** `b54e56dc-bc6d-4285-8d20-db99cc7c5325`
- **source:** onboarding
- **slug:** `la-casa-di-lina-sperone`
- **città:** Sperone
- **indirizzo:** Via G. di Vittorio, 30, 83020 Sperone AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-lina-sperone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10799175229001300786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-lina-sperone.it.html

### 28. ArteMista | Ostello e Centro Culturale
- **id:** `2d0e4002-5cac-42fd-831c-e3f3227d652e`
- **source:** onboarding
- **slug:** `artemista-ostello-e-centro-culturale-spessa`
- **città:** Spessa
- **indirizzo:** Via Castello, 4, 27010 Spessa PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artemista-ostello-e-centro-culturale-spessa
- **sito:** https://www.associazioneartemista.it/
- **Google Maps:** https://maps.google.com/?cid=8505152873879601548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artemista-ostello-e-centro-culturale-spessa.it.html

### 29. Le Mimose B&B
- **id:** `d0fd41bf-24ba-4bca-a198-37911d725d06`
- **source:** onboarding
- **slug:** `le-mimose-b-b-spezzano-albanese`
- **città:** Spezzano Albanese
- **indirizzo:** Via Giovanni Verga, 9, 87019 Spezzano Albanese CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-mimose-b-b-spezzano-albanese
- **sito:** http://lemimose-beb.com/
- **Google Maps:** https://maps.google.com/?cid=10490591324473340572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-mimose-b-b-spezzano-albanese.it.html

### 30. Hotel Ruscello
- **id:** `02b32d87-d699-4887-b51b-f23cddf80b02`
- **source:** onboarding
- **slug:** `hotel-ruscello-spezzano-della-sila`
- **città:** Spezzano della Sila
- **indirizzo:** Galleria Cavaliere, 87053 Spezzano della Sila CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ruscello-spezzano-della-sila
- **sito:** https://alicestraveltips.com/ruscello-lorica-italy
- **Google Maps:** https://maps.google.com/?cid=8378793339904614218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ruscello-spezzano-della-sila.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
