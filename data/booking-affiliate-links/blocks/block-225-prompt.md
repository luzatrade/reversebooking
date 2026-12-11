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

## Batch 225 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. casafile 4 ½ -Zimmer- Ferienhaus
- **id:** `2f0f8e3a-046e-47d7-bb10-0889e352053d`
- **source:** onboarding
- **slug:** `casafile-4-zimmer-ferienhaus-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via M. Bagattini, 6, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casafile-4-zimmer-ferienhaus-brusimpiano
- **sito:** https://ferienwohnungen-tessin.ch/2210
- **Google Maps:** https://maps.google.com/?cid=8478685672538002498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casafile-4-zimmer-ferienhaus-brusimpiano.it.html

### 2. Dolceresio Lugano Lake B&B
- **id:** `fac3f2b6-86fc-4fb8-9a42-fe7ad90ab716`
- **source:** onboarding
- **slug:** `dolceresio-lugano-lake-b-b-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Vila da Roncaiöö 1, 6827 Brusino Arsizio, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolceresio-lugano-lake-b-b-brusimpiano
- **sito:** https://www.dolceresio.ch/
- **Google Maps:** https://maps.google.com/?cid=15510451498654961798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolceresio-lugano-lake-b-b-brusimpiano.it.html

### 3. Grotto Flora B&B
- **id:** `ccc9cbb6-6911-4a7d-9cfd-a0b359a15e6f`
- **source:** onboarding
- **slug:** `grotto-flora-b-b-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Municipio 8, 6927 Agra, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grotto-flora-b-b-brusimpiano
- **sito:** http://www.grottoflora.com/
- **Google Maps:** https://maps.google.com/?cid=16788510147108552160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grotto-flora-b-b-brusimpiano.it.html

### 4. La Casetta
- **id:** `57afb19d-6f9c-4ca4-b133-5e28ee56d84a`
- **source:** onboarding
- **slug:** `la-casetta-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Piazza Monte Grappa, 6, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-brusimpiano
- **sito:** http://www.labella-lombardia.it/la-casetta-2/
- **Google Maps:** https://maps.google.com/?cid=7592493098597911412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-brusimpiano.it.html

### 5. La Corte di Franco
- **id:** `8afe212e-4bdc-4b6d-82a0-8b694beb8c92`
- **source:** onboarding
- **slug:** `la-corte-di-franco-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Caminatti, 2, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-franco-brusimpiano
- **sito:** https://www.cortedifranco.com/
- **Google Maps:** https://maps.google.com/?cid=7748053791717067414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-franco-brusimpiano.it.html

### 6. Osteria al Cantonaccio con alloggio
- **id:** `1a56b85c-b390-45e6-b846-afde26e76805`
- **source:** onboarding
- **slug:** `osteria-al-cantonaccio-con-alloggio-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Giuseppe Garibaldi, 17, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-al-cantonaccio-con-alloggio-brusimpiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13066334639615188521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-al-cantonaccio-con-alloggio-brusimpiano.it.html

### 7. P.a.r. srl
- **id:** `91d2442e-9e46-4176-bcf7-cee28908a50b`
- **source:** onboarding
- **slug:** `p-a-r-srl-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Federico Motta, 4, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/p-a-r-srl-brusimpiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10033751099693376275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/p-a-r-srl-brusimpiano.it.html

### 8. Villa Mia Lugano Lake
- **id:** `d35483b1-1bc1-49bf-961a-ce2492e7b1df`
- **source:** onboarding
- **slug:** `villa-mia-lugano-lake-brusimpiano`
- **città:** Brusimpiano
- **indirizzo:** Via Federico Motta, 8, 21050 Brusimpiano VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mia-lugano-lake-brusimpiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11834879017482858334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mia-lugano-lake-brusimpiano.it.html

### 9. Affittacamere Ciampian
- **id:** `457892b1-44a8-4e79-af81-e10633135e64`
- **source:** onboarding
- **slug:** `affittacamere-ciampian-brusson`
- **città:** Brusson
- **indirizzo:** Rue Col de Joux, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ciampian-brusson
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15707559559235590350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ciampian-brusson.it.html

### 10. Affittacamere La Luge D'Antan
- **id:** `ce9a45bc-782a-4e9a-af8e-f66f3a0a083d`
- **source:** onboarding
- **slug:** `affittacamere-la-luge-d-antan-brusson`
- **città:** Brusson
- **indirizzo:** Rue Col de Joux, 71, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-luge-d-antan-brusson
- **sito:** http://www.lalugedantan.com/
- **Google Maps:** https://maps.google.com/?cid=3463159236267505846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-luge-d-antan-brusson.it.html

### 11. Albergo Croce Bianca
- **id:** `bdb3161a-1f17-46ca-b07c-4255c1392584`
- **source:** onboarding
- **slug:** `albergo-croce-bianca-brusson`
- **città:** Brusson
- **indirizzo:** Rue Arcesaz 70, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-croce-bianca-brusson
- **sito:** http://www.lacrocebianca.it/
- **Google Maps:** https://maps.google.com/?cid=13973310083054479348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-croce-bianca-brusson.it.html

### 12. Albergo Nord
- **id:** `a192ec43-aeea-42c5-9673-9aa12ef31174`
- **source:** onboarding
- **slug:** `albergo-nord-brusson`
- **città:** Brusson
- **indirizzo:** Rue Trois Villages, 98, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nord-brusson
- **sito:** http://www.albergonord.it/
- **Google Maps:** https://maps.google.com/?cid=10732394215342222504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nord-brusson.it.html

### 13. AU RASCARD - CHALET D'HOTES
- **id:** `33367529-1808-4ffb-b6c9-2a9ac00f2ffe`
- **source:** onboarding
- **slug:** `au-rascard-chalet-d-hotes-brusson`
- **città:** Brusson
- **indirizzo:** Hameau Crêtes, 18, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/au-rascard-chalet-d-hotes-brusson
- **sito:** http://www.aurascard.it/
- **Google Maps:** https://maps.google.com/?cid=3260681318982994575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/au-rascard-chalet-d-hotes-brusson.it.html

### 14. B&B L'Abreny
- **id:** `5a9b5d60-aaad-4f5a-b0ed-996a1ef2cd96`
- **source:** onboarding
- **slug:** `b-b-l-abreny-brusson`
- **città:** Brusson
- **indirizzo:** Loc. Les Cretes, 5, Brusson, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-abreny-brusson
- **sito:** https://labreny.com/
- **Google Maps:** https://maps.google.com/?cid=12938561637893050514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-abreny-brusson.it.html

### 15. Brusson
- **id:** `6aa80fc4-00a2-4c4a-84c4-73cb6dea560e`
- **source:** onboarding
- **slug:** `brusson-brusson`
- **città:** Brusson
- **indirizzo:** Hameau Ponteil, 24, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brusson-brusson
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12967570115740877010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brusson-brusson.it.html

### 16. brusson alloggi vacanze
- **id:** `147bbaa8-9da9-4c6b-b5fa-183c7fde750d`
- **source:** onboarding
- **slug:** `brusson-alloggi-vacanze-brusson`
- **città:** Brusson
- **indirizzo:** Rue Trois Villages, 39, 11020 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brusson-alloggi-vacanze-brusson
- **sito:** https://www.brussonalloggivacanze.it/
- **Google Maps:** https://maps.google.com/?cid=15776926110193784802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brusson-alloggi-vacanze-brusson.it.html

### 17. Chambres d'hotes A Barma Drola
- **id:** `0f06c9d1-cae8-4497-81ba-9c603d6c9ca0`
- **source:** onboarding
- **slug:** `chambres-d-hotes-a-barma-drola-brusson`
- **città:** Brusson
- **indirizzo:** Frazione Estoul 18, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chambres-d-hotes-a-barma-drola-brusson
- **sito:** http://www.abarmadrola.it/
- **Google Maps:** https://maps.google.com/?cid=3790145056102609140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chambres-d-hotes-a-barma-drola-brusson.it.html

### 18. Chambres d'Hòtes" Le Coin Des Mélèzes"
- **id:** `a26bca2d-a412-4dda-a8a8-2a84e368cc68`
- **source:** onboarding
- **slug:** `chambres-d-hotes-le-coin-des-melezes-brusson`
- **città:** Brusson
- **indirizzo:** Località Fenilliettaz, 31, 11022 Estoul AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chambres-d-hotes-le-coin-des-melezes-brusson
- **sito:** http://www.lecoindesmelezes.it/
- **Google Maps:** https://maps.google.com/?cid=5915784391257176725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chambres-d-hotes-le-coin-des-melezes-brusson.it.html

### 19. HG Hotel Italia
- **id:** `a42e91e2-dc37-4637-8370-0a24d32fa132`
- **source:** onboarding
- **slug:** `hg-hotel-italia-brusson`
- **città:** Brusson
- **indirizzo:** Rue Valley, 2, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hg-hotel-italia-brusson
- **sito:** https://hotelitalia.italianhotelgroup.it/
- **Google Maps:** https://maps.google.com/?cid=9359979750155467001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hg-hotel-italia-brusson.it.html

### 20. Hotel Beau Site
- **id:** `132dcfc6-e36f-4a20-91e2-717efda02c18`
- **source:** onboarding
- **slug:** `hotel-beau-site-brusson`
- **città:** Brusson
- **indirizzo:** Rue Trois Villages, 4, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-beau-site-brusson
- **sito:** http://www.beausite.it/
- **Google Maps:** https://maps.google.com/?cid=16428154820020406512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-beau-site-brusson.it.html

### 21. La Maison de Dolphe - Chalet de Charme a Brusson
- **id:** `fa3c0928-e797-4c5a-b9f0-920c781a248a`
- **source:** onboarding
- **slug:** `la-maison-de-dolphe-chalet-de-charme-a-brusson-brusson`
- **città:** Brusson
- **indirizzo:** Loc, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-de-dolphe-chalet-de-charme-a-brusson-brusson
- **sito:** http://www.lamaisondedolphe.com/
- **Google Maps:** https://maps.google.com/?cid=10007822748059187089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-de-dolphe-chalet-de-charme-a-brusson-brusson.it.html

### 22. Laghetto
- **id:** `4d82a5dc-7173-43aa-80b9-ebbdbe7990b2`
- **source:** onboarding
- **slug:** `laghetto-brusson`
- **città:** Brusson
- **indirizzo:** Rue Trois Villages, 291, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laghetto-brusson
- **sito:** http://www.hotellaghetto.it/
- **Google Maps:** https://maps.google.com/?cid=17759210020124603869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laghetto-brusson.it.html

### 23. Les Hiboux
- **id:** `2999b6b6-fec9-479b-8473-2ae9447df8f1`
- **source:** onboarding
- **slug:** `les-hiboux-brusson`
- **città:** Brusson
- **indirizzo:** Hameau Ponteil, 24, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-hiboux-brusson
- **sito:** http://www.leshiboux.it/
- **Google Maps:** https://maps.google.com/?cid=14354653977731233186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-hiboux-brusson.it.html

### 24. Mi casa tu casa
- **id:** `4d6dfc5e-0c27-413a-aa15-42602a686fbe`
- **source:** onboarding
- **slug:** `mi-casa-tu-casa-brusson`
- **città:** Brusson
- **indirizzo:** Rue de l'Eglise, 79, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mi-casa-tu-casa-brusson
- **sito:** http://www.micasatucasa.info/
- **Google Maps:** https://maps.google.com/?cid=17594098878361147929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mi-casa-tu-casa-brusson.it.html

### 25. Residence Aquila
- **id:** `1c41da38-46bb-441b-b7af-0c030e4abb4c`
- **source:** onboarding
- **slug:** `residence-aquila-brusson`
- **città:** Brusson
- **indirizzo:** Rue Trois Villages, 63, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-aquila-brusson
- **sito:** https://www.residenceaquila.it/
- **Google Maps:** https://maps.google.com/?cid=10123972894324476061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-aquila-brusson.it.html

### 26. Valley Vacanze
- **id:** `a9d46b5a-9785-4eb2-b594-d28a80a5ba9f`
- **source:** onboarding
- **slug:** `valley-vacanze-brusson`
- **città:** Brusson
- **indirizzo:** Rue Valley, 38, 11022 Brusson AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valley-vacanze-brusson
- **sito:** https://www.abc-vacanze.com/appartamenti-valley-vacanze/
- **Google Maps:** https://maps.google.com/?cid=15456560398996504931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valley-vacanze-brusson.it.html

### 27. B&B Autin
- **id:** `9152b325-f52c-4ea7-8f3c-b6a505cc86f1`
- **source:** onboarding
- **slug:** `b-b-autin-bruzolo`
- **città:** Bruzolo
- **indirizzo:** Via Carlo Emanuele I, 63, 10050 Bruzolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-autin-bruzolo
- **sito:** http://www.bbautin.com/
- **Google Maps:** https://maps.google.com/?cid=16509400229585247076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-autin-bruzolo.it.html

### 28. Hotel PALAS
- **id:** `0a6ef42c-d1dc-45ba-93b7-4612112a8af9`
- **source:** onboarding
- **slug:** `hotel-palas-bruzolo`
- **città:** Bruzolo
- **indirizzo:** Via Camillo Benso Conte di Cavour, 18/B, 10050 Bruzolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palas-bruzolo
- **sito:** https://tripsit.cyou/palas-suites-w1f0e2
- **Google Maps:** https://maps.google.com/?cid=13434902539111078006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palas-bruzolo.it.html

### 29. Paradise Bruzolo
- **id:** `67c9428e-61d4-4233-b401-976842ffc1c9`
- **source:** onboarding
- **slug:** `paradise-bruzolo-bruzolo`
- **città:** Bruzolo
- **indirizzo:** Località Posta, 7, 10050 Bruzolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradise-bruzolo-bruzolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14056776527091458424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradise-bruzolo-bruzolo.it.html

### 30. Agriturismo La Dogliola
- **id:** `b220397d-304a-46b1-9a13-9f9a4d0c951a`
- **source:** onboarding
- **slug:** `agriturismo-la-dogliola-bubbio`
- **città:** Bubbio
- **indirizzo:** Reg. Infermiera, 226, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-dogliola-bubbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=463850514873860453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-dogliola-bubbio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
