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

## Batch 192 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Nel paese di Alice
- **id:** `f6f075bd-3d92-4ae5-a254-6717f79d54f8`
- **source:** onboarding
- **slug:** `affittacamere-nel-paese-di-alice-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** Piazza Umberto I°, n° 10, 19020 Borghetto di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-nel-paese-di-alice-borghetto-di-vara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18283889737356449901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-nel-paese-di-alice-borghetto-di-vara.it.html

### 2. Agriturismo Giumin
- **id:** `03841d7b-fa7b-4268-a268-50f9399792a6`
- **source:** onboarding
- **slug:** `agriturismo-giumin-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** Via Piazza, 19, 19020 Rocchetta di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giumin-borghetto-di-vara
- **sito:** https://agriturismo-giumin.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=16312851171619600208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giumin-borghetto-di-vara.it.html

### 3. Agriturismo Riomaggiore Mare Monti
- **id:** `0bde4901-f90b-4e0f-92bd-d0f307c07a0a`
- **source:** onboarding
- **slug:** `agriturismo-riomaggiore-mare-monti-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** LOCALITA' SALDINO -VEPPO- ROCCHETTA DI VARA, 19020 Rocchetta di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riomaggiore-mare-monti-borghetto-di-vara
- **sito:** https://rafaelstravelexperience.com/agriturismo-riomaggiore-mare-monti-italy
- **Google Maps:** https://maps.google.com/?cid=15529897143162871758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riomaggiore-mare-monti-borghetto-di-vara.it.html

### 4. Albergo Belvedere
- **id:** `733eba31-5c23-4b45-8cf3-decb5bf642d9`
- **source:** onboarding
- **slug:** `albergo-belvedere-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** SS 1, 17, 19020 Borghetto di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-borghetto-di-vara
- **sito:** https://www.albergobelvedere.info/it/index.html
- **Google Maps:** https://maps.google.com/?cid=16049113596814043586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-borghetto-di-vara.it.html

### 5. Antica Locanda Luigina
- **id:** `c6ea83b3-0135-4e9d-95fe-54c329efb356`
- **source:** onboarding
- **slug:** `antica-locanda-luigina-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** SS 1, 182, 19020 Mattarana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-luigina-borghetto-di-vara
- **sito:** http://www.anticalocandaluigina.com/
- **Google Maps:** https://maps.google.com/?cid=5436640601122035122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-luigina-borghetto-di-vara.it.html

### 6. Antiche Terre Hotel & Relax
- **id:** `8dddb0a9-6d2b-4e9d-a80c-3d5ab0c70003`
- **source:** onboarding
- **slug:** `antiche-terre-hotel-relax-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** Via delle Fonti, 197, 19020 Faggiona SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antiche-terre-hotel-relax-borghetto-di-vara
- **sito:** http://www.anticheterrehotel.com/
- **Google Maps:** https://maps.google.com/?cid=7309699279682837382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antiche-terre-hotel-relax-borghetto-di-vara.it.html

### 7. Casa Ivana
- **id:** `5d177427-25b5-455c-83f9-74b8289d6912`
- **source:** onboarding
- **slug:** `casa-ivana-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** V. Pian delle Capanne, 6, 19020 Borghetto di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ivana-borghetto-di-vara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16072405347735089274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ivana-borghetto-di-vara.it.html

### 8. Cuccaro Club
- **id:** `877f7026-671c-449b-acf8-3dc2edad046a`
- **source:** onboarding
- **slug:** `cuccaro-club-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** V. Campo Picchiara, 150, 19020 Rocchetta di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cuccaro-club-borghetto-di-vara
- **sito:** http://www.cuccaroclub.it/
- **Google Maps:** https://maps.google.com/?cid=5049755579309392074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cuccaro-club-borghetto-di-vara.it.html

### 9. Hotel Sonno d'Autore
- **id:** `fd22439a-d5f4-4ad8-b169-c0c9507c4954`
- **source:** onboarding
- **slug:** `hotel-sonno-d-autore-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** Via Ronchetto, 13, 19020 Borghetto di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sonno-d-autore-borghetto-di-vara
- **sito:** http://www.sonnodautore.it/
- **Google Maps:** https://maps.google.com/?cid=7207579964751192921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sonno-d-autore-borghetto-di-vara.it.html

### 10. L'Antico Borgo
- **id:** `b8fad9c7-4fb4-47ad-84d5-c30dca6ea22c`
- **source:** onboarding
- **slug:** `l-antico-borgo-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** Località, 19015 Dosso SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-borgo-borghetto-di-vara
- **sito:** http://www.anticoborgo.net/
- **Google Maps:** https://maps.google.com/?cid=15586136827654865921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-borgo-borghetto-di-vara.it.html

### 11. Casa Jomi Borghetto Lodigiano
- **id:** `8fe02f83-1411-49c0-86c6-97feeb177c76`
- **source:** onboarding
- **slug:** `casa-jomi-borghetto-lodigiano-borghetto-lodigiano`
- **città:** Borghetto Lodigiano
- **indirizzo:** Via Troglio, 57, 26812 Borghetto Lodigiano LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-jomi-borghetto-lodigiano-borghetto-lodigiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6058653351665158969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-jomi-borghetto-lodigiano-borghetto-lodigiano.it.html

### 12. LOCANDA IL PORTONE TEMPORANEAMENTE CHIUSO
- **id:** `7d1d9c81-b46b-4183-9f7b-7a861de0742f`
- **source:** onboarding
- **slug:** `locanda-il-portone-temporaneamente-chiuso-borghetto-lodigiano`
- **città:** Borghetto Lodigiano
- **indirizzo:** Via della Vittoria, 18, 20078 San Colombano al Lambro MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-il-portone-temporaneamente-chiuso-borghetto-lodigiano
- **sito:** https://www.facebook.com/Locandailportone
- **Google Maps:** https://maps.google.com/?cid=1661841004400309664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-il-portone-temporaneamente-chiuso-borghetto-lodigiano.it.html

### 13. Albergo Glory
- **id:** `891ccad4-89aa-4adc-84db-988999aba1a8`
- **source:** onboarding
- **slug:** `albergo-glory-borghetto-santo-spirito`
- **città:** Borghetto Santo Spirito
- **indirizzo:** Corso Europa, 37, 17020 Borghetto Santo Spirito SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-glory-borghetto-santo-spirito
- **sito:** http://www.hotelglory.it/
- **Google Maps:** https://maps.google.com/?cid=2163800659983292002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-glory-borghetto-santo-spirito.it.html

### 14. B&B Il Tulipano
- **id:** `f5109f3c-2077-4aca-b99f-bdf5ad38bad3`
- **source:** onboarding
- **slug:** `b-b-il-tulipano-borghetto-santo-spirito`
- **città:** Borghetto Santo Spirito
- **indirizzo:** Via Giuseppe Garibaldi, 19, 17020 Borghetto Santo Spirito SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tulipano-borghetto-santo-spirito
- **sito:** https://www.bed-and-breakfast.it/it/liguria/il-tulipano-borghetto-santo-spirito/26902
- **Google Maps:** https://maps.google.com/?cid=13857068344159976183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tulipano-borghetto-santo-spirito.it.html

### 15. Hotel Villa Danci
- **id:** `84c97b8e-a8ca-4c25-adaf-7a3b1c831347`
- **source:** onboarding
- **slug:** `hotel-villa-danci-borghetto-santo-spirito`
- **città:** Borghetto Santo Spirito
- **indirizzo:** Via IV Novembre, 1r, 17020 Borghetto Santo Spirito SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-danci-borghetto-santo-spirito
- **sito:** https://www.hotelvilladanci.com/
- **Google Maps:** https://maps.google.com/?cid=17579836924833172079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-danci-borghetto-santo-spirito.it.html

### 16. L'11 affittacamere
- **id:** `c0dd221b-7fdf-4ae8-8b46-73acb93cc5d4`
- **source:** onboarding
- **slug:** `l-11-affittacamere-borghetto-santo-spirito`
- **città:** Borghetto Santo Spirito
- **indirizzo:** Via Madonna degli Angeli, 17, 17020 Borghetto Santo Spirito SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-11-affittacamere-borghetto-santo-spirito
- **sito:** https://www.booking.com/hotel/it/11-affittacamere.it.html?label=gen173bo-10CAsocUIQMTEtYWZmaXR0YWNhbWVyZUgzWANocYgBAZgBM7gBB8gBDNgBA-gBAfgBAYgCAZgCBqgCAbgCnZaixQbAAgHSAiQzMDI1ZjhkNC0yZjM0LTQyMWItOWQxNS1jYWNkZDMxM2MxMTXYAgHgAgE&sid=20c742f7d808e0db37aa1575d79d531e&dist=0&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=9112070170560425747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-11-affittacamere-borghetto-santo-spirito.it.html

### 17. MILAeNAN B&B
- **id:** `e2eb9788-543d-430f-9610-8298b5e469ee`
- **source:** onboarding
- **slug:** `milaenan-b-b-borghetto-santo-spirito`
- **città:** Borghetto Santo Spirito
- **indirizzo:** Via . Petrarca, 2A, 17020 Borghetto Santo Spirito SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/milaenan-b-b-borghetto-santo-spirito
- **sito:** http://milaenan.it/
- **Google Maps:** https://maps.google.com/?cid=17764223671893663892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/milaenan-b-b-borghetto-santo-spirito.it.html

### 18. B&B Concaverde
- **id:** `2d171e61-fee3-4a90-81ef-12e40ca5383f`
- **source:** onboarding
- **slug:** `b-b-concaverde-borghi`
- **città:** Borghi
- **indirizzo:** Via Canfurlo, 6, 47030 Borghi FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-concaverde-borghi
- **sito:** http://bbconcaverde.com/
- **Google Maps:** https://maps.google.com/?cid=6355493172474579822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-concaverde-borghi.it.html

### 19. Palazzo Gessi - Room & Breakfast
- **id:** `9d1fd6a3-4237-4d4c-b906-db8851a280e1`
- **source:** onboarding
- **slug:** `palazzo-gessi-room-breakfast-borghi`
- **città:** Borghi
- **indirizzo:** Via G. Brodolini, 33, 47030 Tribola FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gessi-room-breakfast-borghi
- **sito:** https://www.palazzogessi.it/
- **Google Maps:** https://maps.google.com/?cid=4437060408165106701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gessi-room-breakfast-borghi.it.html

### 20. Ristorante Agriturismo Il Gallo Nero
- **id:** `a25fa8b6-2c95-411e-a3a4-a96709f64091`
- **source:** onboarding
- **slug:** `ristorante-agriturismo-il-gallo-nero-borghi`
- **città:** Borghi
- **indirizzo:** Via Buondi, 47030 Borghi FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-agriturismo-il-gallo-nero-borghi
- **sito:** https://www.agriturismo-ilgallonero.it/
- **Google Maps:** https://maps.google.com/?cid=12934956005820864238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-agriturismo-il-gallo-nero-borghi.it.html

### 21. Agriturismo Borgo Piazza | Ristorante - Fattoria Didattica
- **id:** `c9c85e0c-7b7d-4cb2-bdcd-804f46620bdf`
- **source:** onboarding
- **slug:** `agriturismo-borgo-piazza-ristorante-fattoria-did-borgia`
- **città:** Borgia
- **indirizzo:** Via Fausto Gullo snc Traversa 1 loc, Borgo Piazza, Vallo, di, 88021 Borgia CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-piazza-ristorante-fattoria-did-borgia
- **sito:** http://www.borgopiazza.it/
- **Google Maps:** https://maps.google.com/?cid=8746381321477554304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-piazza-ristorante-fattoria-did-borgia.it.html

### 22. Aura Club - Porto Rhoca
- **id:** `b08266a7-19ce-426b-82ff-debefcf39bd1`
- **source:** onboarding
- **slug:** `aura-club-porto-rhoca-borgia`
- **città:** Borgia
- **indirizzo:** 88069 Villaggio Gebiola Porto Rhoca CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aura-club-porto-rhoca-borgia
- **sito:** https://www.portorhoca.io/
- **Google Maps:** https://maps.google.com/?cid=11434650500238180857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aura-club-porto-rhoca-borgia.it.html

### 23. Borgo piazza Catanzaro
- **id:** `a60481c7-ff6b-4bbf-bfeb-b3d853a79f68`
- **source:** onboarding
- **slug:** `borgo-piazza-catanzaro-caraffa-di-catanzaro`
- **città:** Borgia
- **indirizzo:** QHXJ+X5, 88021 Borgia CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-piazza-catanzaro-caraffa-di-catanzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16152225223884775701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-piazza-catanzaro-caraffa-di-catanzaro.it.html

### 24. BORGO SANTA ROSA
- **id:** `5cf5c160-8236-40d3-ba91-89ef3b59ba9f`
- **source:** onboarding
- **slug:** `borgo-santa-rosa-borgia`
- **città:** Borgia
- **indirizzo:** STRADA PROVINCIALE 46 CDA PROFETA, 88050 Caraffa di Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-santa-rosa-borgia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4662220621563316576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-santa-rosa-borgia.it.html

### 25. Hotel La Giara
- **id:** `d8aa8e7f-52f7-44cb-93ce-d00e0a468202`
- **source:** onboarding
- **slug:** `hotel-la-giara-borgia`
- **città:** Borgia
- **indirizzo:** Via Marina di Pietragrande, 1, 88060 Loc. Pietragrande, CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-giara-borgia
- **sito:** https://www.hotelscheck-in.com/lagiarahotel/it/
- **Google Maps:** https://maps.google.com/?cid=1300653749448103843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-giara-borgia.it.html

### 26. Antica Dimora del Portico B&B
- **id:** `ed719dbe-70ec-4f00-a896-67121fd51476`
- **source:** onboarding
- **slug:** `antica-dimora-del-portico-b-b-borgiallo`
- **città:** Borgiallo
- **indirizzo:** Via A. e G. Trucano, 7, 10080 Borgiallo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-del-portico-b-b-borgiallo
- **sito:** http://antica-dimora-del-portico-b-b.org.es/
- **Google Maps:** https://maps.google.com/?cid=17521946961721064740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-del-portico-b-b-borgiallo.it.html

### 27. Hotel Astoria
- **id:** `db3d702d-160e-479b-85c8-98748ef6d0cb`
- **source:** onboarding
- **slug:** `hotel-astoria-borgiallo`
- **città:** Borgiallo
- **indirizzo:** Don, Via Don Giovanni Minzoni, 5, 10082 Cuorgnè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-borgiallo
- **sito:** https://damauro.it/
- **Google Maps:** https://maps.google.com/?cid=5930353818342187664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-borgiallo.it.html

### 28. Le Moie
- **id:** `ef36ff5e-a204-4023-a42d-edf64f556cb2`
- **source:** onboarding
- **slug:** `le-moie-borgiallo`
- **città:** Borgiallo
- **indirizzo:** Via Belvedere, 18, 10080 Borgiallo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-moie-borgiallo
- **sito:** https://lemoie.it/
- **Google Maps:** https://maps.google.com/?cid=15501830336458581748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-moie-borgiallo.it.html

### 29. A Carubba du bungiurnu
- **id:** `f090fbb4-34c8-4df9-b120-76c628da1d5b`
- **source:** onboarding
- **slug:** `a-carubba-du-bungiurnu-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** Via Acquedotto, 3, 17022 Borgio Verezzi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-carubba-du-bungiurnu-borgio-verezzi
- **sito:** http://www.bungiurnu.it/
- **Google Maps:** https://maps.google.com/?cid=5137468602474282092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-carubba-du-bungiurnu-borgio-verezzi.it.html

### 30. Albergo Rivamare
- **id:** `021e2580-dcb3-4a9f-94fd-450f852fec47`
- **source:** onboarding
- **slug:** `albergo-rivamare-borgio-verezzi`
- **città:** Borgio Verezzi
- **indirizzo:** SS 1, 27, 17022 Borgio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rivamare-borgio-verezzi
- **sito:** http://www.rivamareborgio.com/
- **Google Maps:** https://maps.google.com/?cid=18406668625098863830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rivamare-borgio-verezzi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
