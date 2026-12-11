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

## Batch 653 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B da nonna Vincenza
- **id:** `67bd8705-bd97-468a-a3c5-06df7d998d9b`
- **source:** onboarding
- **slug:** `b-b-da-nonna-vincenza-vinchiaturo`
- **città:** Vinchiaturo
- **indirizzo:** Contrada Cannete 07, 86019 Vinchiaturo CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-vincenza-vinchiaturo
- **sito:** https://radekstravelexperience.eu/b-amp-b-da-nonna-vincenza-italy
- **Google Maps:** https://maps.google.com/?cid=12364978906410057205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-vincenza-vinchiaturo.it.html

### 2. B&S
- **id:** `6bd0a3b7-fbe0-420f-938a-cc175a15a637`
- **source:** onboarding
- **slug:** `b-s-vinchiaturo`
- **città:** Vinchiaturo
- **indirizzo:** Contrada Monteverde, 3, 86019 Vinchiaturo CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-s-vinchiaturo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8650104993065589212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-s-vinchiaturo.it.html

### 3. Agriturismo San Michele
- **id:** `60110263-4a91-430b-aec0-bdddeb1a9aa8`
- **source:** onboarding
- **slug:** `agriturismo-san-michele-vinchio`
- **città:** Vinchio
- **indirizzo:** Via San Michele, 14, 14040 Vinchio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-michele-vinchio
- **sito:** http://www.agriturismosanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=8989770814912240107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-michele-vinchio.it.html

### 4. Bed & Breakfast
- **id:** `81ab0b01-4e2a-4f96-90a4-69fce8cbd8da`
- **source:** onboarding
- **slug:** `bed-breakfast-vinchio`
- **città:** Vinchio
- **indirizzo:** Via Caduti per la Liberazione, 1, 14040 Vinchio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-vinchio
- **sito:** http://www.cadrot.it/
- **Google Maps:** https://maps.google.com/?cid=10506324654623310867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-vinchio.it.html

### 5. Ratti Mario
- **id:** `d6005111-bc49-4c58-9a3e-3049e345f8ea`
- **source:** onboarding
- **slug:** `ratti-mario-vinchio`
- **città:** Vinchio
- **indirizzo:** Via Caduti Guerra Liberazione, 1, 14040 Vinchio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ratti-mario-vinchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5993871556127930530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ratti-mario-vinchio.it.html

### 6. Agriturismo Medialuna
- **id:** `8ea694da-eb4a-485b-82a2-bea6ac8097f7`
- **source:** onboarding
- **slug:** `agriturismo-medialuna-vinovo`
- **città:** Vinovo
- **indirizzo:** Str. dei Ronchi, 38, 10048 Vinovo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-medialuna-vinovo
- **sito:** https://medialunavinovo.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=11875629461252697302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-medialuna-vinovo.it.html

### 7. Agriturismo Sandrone
- **id:** `c8106ad6-e271-4c92-b4f5-9e8df9680e68`
- **source:** onboarding
- **slug:** `agriturismo-sandrone-vinovo`
- **città:** Vinovo
- **indirizzo:** Via Sestriere, 154, 10048 Vinovo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sandrone-vinovo
- **sito:** http://www.agriturismosandrone.it/
- **Google Maps:** https://maps.google.com/?cid=2140728711891833915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sandrone-vinovo.it.html

### 8. Hotel Garní Alta Valle
- **id:** `feb96fea-18e4-49c2-a996-c9284cc346f1`
- **source:** onboarding
- **slug:** `hotel-garni-alta-valle-altavalle`
- **città:** Vione
- **indirizzo:** Via Nazionale, 1, 25050 Vione BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-alta-valle-altavalle
- **sito:** http://www.hotelaltavalle.it/
- **Google Maps:** https://maps.google.com/?cid=7800597912059939089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-alta-valle-altavalle.it.html

### 9. B&B Spighe Paglia e Girasole
- **id:** `e4e9a872-cd18-47e9-b9a6-1267a23b1d97`
- **source:** onboarding
- **slug:** `b-b-spighe-paglia-e-girasole-alice-castello`
- **città:** Vische
- **indirizzo:** Via Cascina Pratoferro, 15, 10030 Vische TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spighe-paglia-e-girasole-alice-castello
- **sito:** http://www.spighepagliaegirasole.it/
- **Google Maps:** https://maps.google.com/?cid=14654453365413986395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spighe-paglia-e-girasole-alice-castello.it.html

### 10. Lunafragola
- **id:** `c48c3160-e780-423b-bc2f-3d0f8623b6ff`
- **source:** onboarding
- **slug:** `lunafragola-alice-castello`
- **città:** Vische
- **indirizzo:** Via Enrico Brugo, 11, 10030 Vische TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lunafragola-alice-castello
- **sito:** http://www.lunafragola.it/
- **Google Maps:** https://maps.google.com/?cid=5465608457050965960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lunafragola-alice-castello.it.html

### 11. Agriturismo Il Marrugio
- **id:** `4cdb10ad-27b8-4bb5-b23e-69d6f65e62c5`
- **source:** onboarding
- **slug:** `agriturismo-il-marrugio-viterbo`
- **città:** Viterbo
- **indirizzo:** Str. Borgherolo, 4, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-marrugio-viterbo
- **sito:** http://www.ilmarrugio.com/
- **Google Maps:** https://maps.google.com/?cid=7135825842984285837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-marrugio-viterbo.it.html

### 12. Agriturismo Le Quattro Stagioni
- **id:** `8d9891e1-d0c7-418a-aa15-c39d8125fa13`
- **source:** onboarding
- **slug:** `agriturismo-le-quattro-stagioni-viterbo`
- **città:** Viterbo
- **indirizzo:** Via Due Casali, 1g, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-quattro-stagioni-viterbo
- **sito:** https://beb.it/quattrostagioni
- **Google Maps:** https://maps.google.com/?cid=13091126634211195493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-quattro-stagioni-viterbo.it.html

### 13. Albatros Accommodations
- **id:** `d13dc690-8ca7-4928-9c45-e760410cd568`
- **source:** onboarding
- **slug:** `albatros-accommodations-viterbo`
- **città:** Viterbo
- **indirizzo:** Str. S. Vivenzio, 51, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albatros-accommodations-viterbo
- **sito:** https://www.albatrosaccommodations.com/
- **Google Maps:** https://maps.google.com/?cid=3049188017953133383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albatros-accommodations-viterbo.it.html

### 14. B&B dei Papi Boutique Hotel
- **id:** `578c70e9-a0bc-455b-ae1b-09c7e9ece119`
- **source:** onboarding
- **slug:** `b-b-dei-papi-boutique-hotel-viterbo`
- **città:** Viterbo
- **indirizzo:** Via del Ginnasio, 8, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-papi-boutique-hotel-viterbo
- **sito:** http://www.bbdeipapi.it/
- **Google Maps:** https://maps.google.com/?cid=6249039161818983505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-papi-boutique-hotel-viterbo.it.html

### 15. B&B La Casetta di Ben
- **id:** `78317260-daef-43e5-93ee-5ecffe412807`
- **source:** onboarding
- **slug:** `b-b-la-casetta-di-ben-viterbo`
- **città:** Viterbo
- **indirizzo:** Str. Tarallo, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-di-ben-viterbo
- **sito:** https://bbcasettadiben.it/
- **Google Maps:** https://maps.google.com/?cid=4736063674631999216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-di-ben-viterbo.it.html

### 16. Hotel Bagnaia
- **id:** `fd0f5a1a-9550-4337-9ee2-f2e64babc18e`
- **source:** onboarding
- **slug:** `hotel-bagnaia-viterbo`
- **città:** Viterbo
- **indirizzo:** Via Generale Antonio Gandin, 11/A, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bagnaia-viterbo
- **sito:** http://hotelbagnaia.it/
- **Google Maps:** https://maps.google.com/?cid=8981081916314877493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bagnaia-viterbo.it.html

### 17. Hotel Mini Palace
- **id:** `b1bdefe6-30bd-4b50-b0e8-e3b3b20101e7`
- **source:** onboarding
- **slug:** `hotel-mini-palace-viterbo`
- **città:** Viterbo
- **indirizzo:** Via Santa Maria della Grotticella, 2b, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mini-palace-viterbo
- **sito:** https://sites.google.com/view/hotel-mini-palace/
- **Google Maps:** https://maps.google.com/?cid=12741679368637076227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mini-palace-viterbo.it.html

### 18. Il Giardino dei Desideri
- **id:** `3f332eb9-8a13-44d5-aece-ee763b9b843b`
- **source:** onboarding
- **slug:** `il-giardino-dei-desideri-viterbo`
- **città:** Viterbo
- **indirizzo:** Strada Cassia Sud, 57/C, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-desideri-viterbo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9336978961941834944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-desideri-viterbo.it.html

### 19. Il Palazzetto B&B
- **id:** `9d0cf2a2-db85-4c8f-b657-23170992bafb`
- **source:** onboarding
- **slug:** `il-palazzetto-b-b-viterbo`
- **città:** Viterbo
- **indirizzo:** Via Giambologna, 7, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzetto-b-b-viterbo
- **sito:** http://palazzetto.com.es/
- **Google Maps:** https://maps.google.com/?cid=17720909482107605444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzetto-b-b-viterbo.it.html

### 20. la staccionata bianca
- **id:** `8fb47f89-2bf6-44e5-99d1-9218ea168287`
- **source:** onboarding
- **slug:** `la-staccionata-bianca-viterbo`
- **città:** Viterbo
- **indirizzo:** Str. Valle Legaccia, 13, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-staccionata-bianca-viterbo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5976824356017687085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-staccionata-bianca-viterbo.it.html

### 21. Le Pozze Terme
- **id:** `10e52be4-f6bc-4225-90a1-5cfc01bfaa57`
- **source:** onboarding
- **slug:** `le-pozze-terme-viterbo`
- **città:** Viterbo
- **indirizzo:** Strada Gavazzano, 18, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pozze-terme-viterbo
- **sito:** http://www.lepozze.it/
- **Google Maps:** https://maps.google.com/?cid=16558672482777693281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pozze-terme-viterbo.it.html

### 22. Palazzo Alessandrini guest house
- **id:** `c7051d29-ded9-4ec9-b5df-716782332eeb`
- **source:** onboarding
- **slug:** `palazzo-alessandrini-guest-house-viterbo`
- **città:** Viterbo
- **indirizzo:** Via Borgolungo, 50, 01100 Viterbo VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-alessandrini-guest-house-viterbo
- **sito:** https://www.palazzoalessandrini.com/
- **Google Maps:** https://maps.google.com/?cid=422636925286188629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-alessandrini-guest-house-viterbo.it.html

### 23. B & B Il Moai
- **id:** `498fad46-7f6a-4184-a84c-04300be540be`
- **source:** onboarding
- **slug:** `b-b-il-moai-vitorchiano`
- **città:** Vitorchiano
- **indirizzo:** Via Sandro Pertini, 10, 01030 Vitorchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-moai-vitorchiano
- **sito:** http://www.bbilmoai.it/index.html
- **Google Maps:** https://maps.google.com/?cid=3074340101516711407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-moai-vitorchiano.it.html

### 24. La Casa di Brancaleone Vitorchiano
- **id:** `12d14bdb-a44e-4d36-89e4-359f3310741d`
- **source:** onboarding
- **slug:** `la-casa-di-brancaleone-vitorchiano-vitorchiano`
- **città:** Vitorchiano
- **indirizzo:** Vicolo Tortuoso, 12, 01030 Vitorchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-brancaleone-vitorchiano-vitorchiano
- **sito:** https://www.lacasadibrancaleone.it/
- **Google Maps:** https://maps.google.com/?cid=8176454661389694363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-brancaleone-vitorchiano-vitorchiano.it.html

### 25. Villa Farfalla Bianca
- **id:** `2a84dcf6-e636-41ce-bb65-b2c37a31cb4b`
- **source:** onboarding
- **slug:** `villa-farfalla-bianca-vitorchiano`
- **città:** Vitorchiano
- **indirizzo:** Str. Mazzatosta, 14 C, 01030 Vitorchiano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-farfalla-bianca-vitorchiano
- **sito:** https://dineit.cyou/farfalla-bianca-c152d4
- **Google Maps:** https://maps.google.com/?cid=3756866097167397473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-farfalla-bianca-vitorchiano.it.html

### 26. Albergo Ristorante Bar Sicilia
- **id:** `d0ccc5ee-4cc3-4bf1-9958-013097b78f11`
- **source:** onboarding
- **slug:** `albergo-ristorante-bar-sicilia-vittoria`
- **città:** Vittoria
- **indirizzo:** Via Cernaia, 62, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bar-sicilia-vittoria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3176923617762167896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bar-sicilia-vittoria.it.html

### 27. Grand Hotel Vittoria
- **id:** `63c96fc6-e090-4cbf-83c2-b1ebdd20321c`
- **source:** onboarding
- **slug:** `grand-hotel-vittoria-vittoria`
- **città:** Vittoria
- **indirizzo:** Vico III Carlo Pisacane, 53/B, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-vittoria-vittoria
- **sito:** https://amalfit.cyou/grand-vittoria-lmor6x
- **Google Maps:** https://maps.google.com/?cid=3044558910980899475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-vittoria-vittoria.it.html

### 28. Hotel Europa
- **id:** `002b16eb-854c-4ccf-98ae-652f343f4686`
- **source:** onboarding
- **slug:** `hotel-europa-vittoria`
- **città:** Vittoria
- **indirizzo:** Via Generale Armando Diaz, 4/a, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-vittoria
- **sito:** http://www.hotel.rg.it/
- **Google Maps:** https://maps.google.com/?cid=14985789098416880031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-vittoria.it.html

### 29. Hotel Villa San Bartolo Resort
- **id:** `0dbf50e8-b34a-4024-951c-dd5cfda7a047`
- **source:** onboarding
- **slug:** `hotel-villa-san-bartolo-resort-vittoria`
- **città:** Vittoria
- **indirizzo:** Contrada San Bartolo (presso Hotel Villa San Bartolo), 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-san-bartolo-resort-vittoria
- **sito:** https://villasanbartolo.it/
- **Google Maps:** https://maps.google.com/?cid=12049860196234311863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-san-bartolo-resort-vittoria.it.html

### 30. Stella dei venti
- **id:** `adb02e08-0a07-4682-b6e7-2f656494da78`
- **source:** onboarding
- **slug:** `stella-dei-venti-vittoria`
- **città:** Vittoria
- **indirizzo:** Contrada Gaspanella, km 6, 8, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-dei-venti-vittoria
- **sito:** https://alanlovestotravel.eu/stella-dei-venti-vittoria-italy
- **Google Maps:** https://maps.google.com/?cid=3395485280432202822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-dei-venti-vittoria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
