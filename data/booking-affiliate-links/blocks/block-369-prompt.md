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

## Batch 369 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Costa
- **id:** `318da1a4-2d23-42a0-b307-957e963dc0ac`
- **source:** onboarding
- **slug:** `albergo-ristorante-costa-airuno`
- **città:** Costa Valle Imagna
- **indirizzo:** Via Roma, 3/5, 24030 Costa Valle Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-costa-airuno
- **sito:** http://www.hotelcosta.com/
- **Google Maps:** https://maps.google.com/?cid=11459395272991026594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-costa-airuno.it.html

### 2. B&B Il Melograno
- **id:** `d0d18dd9-0db8-40a6-a68e-222e086f658a`
- **source:** onboarding
- **slug:** `b-b-il-melograno-costa-vescovato`
- **città:** Costa Vescovato
- **indirizzo:** Cascina Sposino 2, 15050 Costa Vescovato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-costa-vescovato
- **sito:** https://bb-il-melograno.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=11679540912187346341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-costa-vescovato.it.html

### 3. la Campeggia
- **id:** `54e00859-30a1-4a3d-ab68-7120073a1076`
- **source:** onboarding
- **slug:** `la-campeggia-costa-vescovato`
- **città:** Costa Vescovato
- **indirizzo:** Via Sarizzola, 15050 Costa Vescovato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-campeggia-costa-vescovato
- **sito:** https://linktr.ee/lacampeggia
- **Google Maps:** https://maps.google.com/?cid=10594051289846190671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-campeggia-costa-vescovato.it.html

### 4. Hotel Franini
- **id:** `13201882-e1fd-4501-828e-7042dbf65ca6`
- **source:** onboarding
- **slug:** `hotel-franini-angolo-terme`
- **città:** Costa Volpino
- **indirizzo:** Via Nazionale, 242, 24062 Costa Volpino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-franini-angolo-terme
- **sito:** http://www.hotelfranini.it/
- **Google Maps:** https://maps.google.com/?cid=11550861400069330034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-franini-angolo-terme.it.html

### 5. Agriturismo alla Corte
- **id:** `21b78f3a-9fe9-43fb-821a-55983e589771`
- **source:** onboarding
- **slug:** `agriturismo-alla-corte-costabissara`
- **città:** Costabissara
- **indirizzo:** Strada Statale Pasubio, 109, 36030 Costabissara VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alla-corte-costabissara
- **sito:** http://www.agriturismoallacorte.it/
- **Google Maps:** https://maps.google.com/?cid=11052402576250933445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alla-corte-costabissara.it.html

### 6. Agriturismo Il Grande Portico
- **id:** `dba63c35-07ce-4bbd-bd5a-953ce9fedcf8`
- **source:** onboarding
- **slug:** `agriturismo-il-grande-portico-costabissara`
- **città:** Costabissara
- **indirizzo:** Via S. Cristoforo, 44, 36030 Costabissara VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-grande-portico-costabissara
- **sito:** http://www.ilgrandeportico.it/
- **Google Maps:** https://maps.google.com/?cid=14327291477996013177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-grande-portico-costabissara.it.html

### 7. Trattoria Lovise
- **id:** `e7d6b3f3-55d6-49f6-a17d-3fd6c23aa93d`
- **source:** onboarding
- **slug:** `trattoria-lovise-costabissara`
- **città:** Costabissara
- **indirizzo:** Via G. Marconi, 17, 36030 Costabissara VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-lovise-costabissara
- **sito:** http://www.trattoriaalbergolovise.it/
- **Google Maps:** https://maps.google.com/?cid=4206975755959567754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-lovise-costabissara.it.html

### 8. Residence La Filanda
- **id:** `634ae6dd-5881-4a77-b149-8fd92bf5e6ed`
- **source:** onboarding
- **slug:** `residence-la-filanda-costermano-sul-garda`
- **città:** Costermano sul Garda
- **indirizzo:** Via Tavernole, 16, 37010 Costermano sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-filanda-costermano-sul-garda
- **sito:** http://www.lafilandacostermano.com/
- **Google Maps:** https://maps.google.com/?cid=5874170242456151231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-filanda-costermano-sul-garda.it.html

### 9. Resort Locanda San Verolo Boutique Hotel - Garda Countryside & Lake
- **id:** `213c8d55-b4d0-410b-bcab-5a2ef84a2059`
- **source:** onboarding
- **slug:** `resort-locanda-san-verolo-boutique-hotel-garda-c-costermano-sul-garda`
- **città:** Costermano sul Garda
- **indirizzo:** Località S. Verolo, 1, 37010 Costermano sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-locanda-san-verolo-boutique-hotel-garda-c-costermano-sul-garda
- **sito:** http://www.sanverolo.it/
- **Google Maps:** https://maps.google.com/?cid=6923102717820626139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-locanda-san-verolo-boutique-hotel-garda-c-costermano-sul-garda.it.html

### 10. Bricco Aivè
- **id:** `4217ac79-6588-406a-a554-d38c77a4a1f3`
- **source:** onboarding
- **slug:** `bricco-aive-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** SC Carlina, 10, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bricco-aive-costigliole-d-asti
- **sito:** https://www.briccoaive.com/
- **Google Maps:** https://maps.google.com/?cid=6590330648618091831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bricco-aive-costigliole-d-asti.it.html

### 11. Dimora Relax
- **id:** `4f4231d1-a433-4776-b6b1-c49cd44d84a6`
- **source:** onboarding
- **slug:** `dimora-relax-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Strada Ginestre, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-relax-costigliole-d-asti
- **sito:** http://www.dimorarelax.com/
- **Google Maps:** https://maps.google.com/?cid=10870916424283156900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-relax-costigliole-d-asti.it.html

### 12. Le Marne Relais
- **id:** `a6c823b9-0038-437b-baa9-535c48585a19`
- **source:** onboarding
- **slug:** `le-marne-relais-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Str. Pasquana, 5, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-marne-relais-costigliole-d-asti
- **sito:** https://www.lemarnerelais.it/
- **Google Maps:** https://maps.google.com/?cid=17473591063392520037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-marne-relais-costigliole-d-asti.it.html

### 13. Monvì Wine Relais
- **id:** `d344fd1f-856d-408d-aaf8-676fdec63d4b`
- **source:** onboarding
- **slug:** `monvi-wine-relais-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Str. S. Martino, 3, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monvi-wine-relais-costigliole-d-asti
- **sito:** https://www.monvirelais.com/
- **Google Maps:** https://maps.google.com/?cid=16499455479586400395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monvi-wine-relais-costigliole-d-asti.it.html

### 14. Vicolo Al Castello - Langhe e Monferrato Suites
- **id:** `941233c3-ecb9-4f96-9b9a-3cb48f0ccdc2`
- **source:** onboarding
- **slug:** `vicolo-al-castello-langhe-e-monferrato-suites-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Vicolo Risso, 5, Via Pola, 1, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicolo-al-castello-langhe-e-monferrato-suites-costigliole-d-asti
- **sito:** https://www.vicoloalcastello.it/
- **Google Maps:** https://maps.google.com/?cid=8674077442971034804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicolo-al-castello-langhe-e-monferrato-suites-costigliole-d-asti.it.html

### 15. Villa La Mura
- **id:** `30cc08a4-3f86-4c52-9fa8-02c63e96166c`
- **source:** onboarding
- **slug:** `villa-la-mura-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Strada Convento Tinella, 22, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-mura-costigliole-d-asti
- **sito:** http://www.villalamura.com/
- **Google Maps:** https://maps.google.com/?cid=14317269604062444705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-mura-costigliole-d-asti.it.html

### 16. Villa Perla
- **id:** `2ca9a1db-40fe-4bc8-832d-d71c15f9abbd`
- **source:** onboarding
- **slug:** `villa-perla-costigliole-d-asti`
- **città:** Costigliole d'Asti
- **indirizzo:** Str. Bricco Quaglia, 14, 14055 Costigliole d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-perla-costigliole-d-asti
- **sito:** https://www.villa-perla.it/
- **Google Maps:** https://maps.google.com/?cid=17335236488123125363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-perla-costigliole-d-asti.it.html

### 17. B&B L'Albore
- **id:** `0fbfff01-bb66-44ff-b211-992b5f81483e`
- **source:** onboarding
- **slug:** `b-b-l-albore-costigliole-saluzzo`
- **città:** Costigliole Saluzzo
- **indirizzo:** Via Ceretto, 68, 12024 Costigliole Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albore-costigliole-saluzzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7700323863506080621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albore-costigliole-saluzzo.it.html

### 18. B&B Angi
- **id:** `e5bd4a2c-2f9e-40bc-a042-5cd1fb30ed9a`
- **source:** onboarding
- **slug:** `b-b-angi-cotignola`
- **città:** Cotignola
- **indirizzo:** Via Corriera, 3, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angi-cotignola
- **sito:** https://directstayer.eu/bnb-angi-cotignola
- **Google Maps:** https://maps.google.com/?cid=5692361199572881835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angi-cotignola.it.html

### 19. B&B Il Glicine Nascosto
- **id:** `f554f4c4-e04c-4eb0-92aa-867a4345f584`
- **source:** onboarding
- **slug:** `b-b-il-glicine-nascosto-cotignola`
- **città:** Cotignola
- **indirizzo:** Via Celletta, 18, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-nascosto-cotignola
- **sito:** https://www.facebook.com/IlGlicineNascosto/
- **Google Maps:** https://maps.google.com/?cid=7624837190727417248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-nascosto-cotignola.it.html

### 20. B&B La Torre
- **id:** `89e842d5-bd5e-4840-b0db-6c8c0677aa0f`
- **source:** onboarding
- **slug:** `b-b-la-torre-cotignola`
- **città:** Cotignola
- **indirizzo:** Corso Sforza, 8, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-cotignola
- **sito:** http://www.residencelatorre.net/
- **Google Maps:** https://maps.google.com/?cid=17698836668816000667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-cotignola.it.html

### 21. B&B Le due magnolie
- **id:** `9ff71049-9626-4e18-b97a-43a8fafa85fc`
- **source:** onboarding
- **slug:** `b-b-le-due-magnolie-cotignola`
- **città:** Cotignola
- **indirizzo:** Via V. Monti, 13, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-due-magnolie-cotignola
- **sito:** https://viewit.cyou/due-magnolie-0eguvx
- **Google Maps:** https://maps.google.com/?cid=15916239969611727199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-due-magnolie-cotignola.it.html

### 22. La Casetta Di Cotignola di Tiziano Balzarotti
- **id:** `68daa4f3-3423-4fdd-bfc7-d28a8080cc09`
- **source:** onboarding
- **slug:** `la-casetta-di-cotignola-di-tiziano-balzarotti-cotignola`
- **città:** Cotignola
- **indirizzo:** Via M. D'Azeglio, 28, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-di-cotignola-di-tiziano-balzarotti-cotignola
- **sito:** https://lacasettadicotignola.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=12894942269104480215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-di-cotignola-di-tiziano-balzarotti-cotignola.it.html

### 23. Night&Day Affittacamere di Laura Patuelli
- **id:** `1821a49e-88ea-407e-bf16-d3bdcc0d5331`
- **source:** onboarding
- **slug:** `night-day-affittacamere-di-laura-patuelli-cotignola`
- **città:** Cotignola
- **indirizzo:** Via Gaggio, 15, 48033 Cotignola RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/night-day-affittacamere-di-laura-patuelli-cotignola
- **sito:** http://www.cotignolaaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=1739965197119158516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/night-day-affittacamere-di-laura-patuelli-cotignola.it.html

### 24. B&B La Terrazza
- **id:** `984acc19-f512-408d-8d24-af5cdb028b1c`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-cotronei`
- **città:** Cotronei
- **indirizzo:** Via maestri del lavoro, 7, 88836 Cotronei KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-cotronei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12955685512920470243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-cotronei.it.html

### 25. Da Gigi Crandola Ristorante Albergo
- **id:** `ec90f3ce-daa9-4d0d-b0d8-70dbeb60dbbf`
- **source:** onboarding
- **slug:** `da-gigi-crandola-ristorante-albergo-crandola-valsassina`
- **città:** Crandola Valsassina
- **indirizzo:** P.za IV Novembre, 4, 23832 Crandola Valsassina LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-gigi-crandola-ristorante-albergo-crandola-valsassina
- **sito:** http://www.dagigicrandola.it/
- **Google Maps:** https://maps.google.com/?cid=5994716448205883270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-gigi-crandola-ristorante-albergo-crandola-valsassina.it.html

### 26. Hotel Ristorante Sassi Rossi
- **id:** `fc19f429-afbe-46ca-a556-8f6c61460ef2`
- **source:** onboarding
- **slug:** `hotel-ristorante-sassi-rossi-crandola-valsassina`
- **città:** Crandola Valsassina
- **indirizzo:** SP67, 1, 23832 Crandola Valsassina LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sassi-rossi-crandola-valsassina
- **sito:** http://www.sassirossi.it/
- **Google Maps:** https://maps.google.com/?cid=4305756029441244523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sassi-rossi-crandola-valsassina.it.html

### 27. Agriturismo Cascina Prato
- **id:** `bd5aebbd-06a7-46e5-8d10-8c246ef00cd6`
- **source:** onboarding
- **slug:** `agriturismo-cascina-prato-cravanzana`
- **città:** Cravanzana
- **indirizzo:** Cascina Prato, 1, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-prato-cravanzana
- **sito:** http://www.cascinaprato.it/
- **Google Maps:** https://maps.google.com/?cid=9256590514253542429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-prato-cravanzana.it.html

### 28. Agriturismo La Collina degli Scoiattoli
- **id:** `6a439911-e71c-4246-aa50-e9d2993959fe`
- **source:** onboarding
- **slug:** `agriturismo-la-collina-degli-scoiattoli-cravanzana`
- **città:** Cravanzana
- **indirizzo:** Via Dietro Langhe, 19, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-collina-degli-scoiattoli-cravanzana
- **sito:** http://www.lacollinadegliscoiattoli.com/
- **Google Maps:** https://maps.google.com/?cid=2225055523522687737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-collina-degli-scoiattoli-cravanzana.it.html

### 29. Ca' Ginet
- **id:** `1fbf839f-1a5f-4136-ad2f-7fd1469d4269`
- **source:** onboarding
- **slug:** `ca-ginet-cravanzana`
- **città:** Cravanzana
- **indirizzo:** Via Costavita, 10, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-ginet-cravanzana
- **sito:** https://caginet.it/
- **Google Maps:** https://maps.google.com/?cid=11678241279290116654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-ginet-cravanzana.it.html

### 30. Locanda degli sfizi
- **id:** `7cd205cb-6659-4c3e-8f97-397283e11c71`
- **source:** onboarding
- **slug:** `locanda-degli-sfizi-cravanzana`
- **città:** Cravanzana
- **indirizzo:** Via Provinciale, 105, 12050 Cravanzana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-degli-sfizi-cravanzana
- **sito:** https://www.locandadeglisfizi.it/
- **Google Maps:** https://maps.google.com/?cid=6647753453070029981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-degli-sfizi-cravanzana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
