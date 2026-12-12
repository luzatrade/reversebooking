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

## Batch 600 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Linda Bed and Breakfast
- **id:** `0747c7a6-da6e-4cb4-920e-7e186332b625`
- **source:** onboarding
- **slug:** `villa-linda-bed-and-breakfast-sulmona`
- **città:** Sulmona
- **indirizzo:** SR, 479, 1, 67039 Sulmona AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-linda-bed-and-breakfast-sulmona
- **sito:** http://www.villalinda-bb.it/
- **Google Maps:** https://maps.google.com/?cid=10025508368329777665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-linda-bed-and-breakfast-sulmona.it.html

### 2. Hotel Rivalago
- **id:** `6f8244d4-5833-4282-9ec3-402da7035965`
- **source:** onboarding
- **slug:** `hotel-rivalago-sulzano`
- **città:** Sulzano
- **indirizzo:** Via L. Cadorna, 7, 25058 Sulzano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rivalago-sulzano
- **sito:** http://www.rivalago.it/
- **Google Maps:** https://maps.google.com/?cid=2075562231867025571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rivalago-sulzano.it.html

### 3. Domus Felix a Summonte
- **id:** `a8bfa2c4-b4bf-410b-bec3-d6b3477471e6`
- **source:** onboarding
- **slug:** `domus-felix-a-summonte-summonte`
- **città:** Summonte
- **indirizzo:** SS374, 9, 83010 Summonte AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-felix-a-summonte-summonte
- **sito:** https://www.domusfelix.it/
- **Google Maps:** https://maps.google.com/?cid=17689446701029051754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-felix-a-summonte-summonte.it.html

### 4. Hotel Al Palazzetto
- **id:** `5de81961-1013-48e0-ba1f-98dd496b58a9`
- **source:** onboarding
- **slug:** `hotel-al-palazzetto-summonte`
- **città:** Summonte
- **indirizzo:** Via Piana, 12, 83010 Summonte AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-palazzetto-summonte
- **sito:** http://hotel-al-palazzetto.com.es/
- **Google Maps:** https://maps.google.com/?cid=7528846895881070175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-palazzetto-summonte.it.html

### 5. Badde Amena - Affittacamere (no colazione)
- **id:** `55f96413-1682-45e1-9623-d2c6bdbe8c82`
- **source:** onboarding
- **slug:** `badde-amena-affittacamere-no-colazione-bonorva`
- **città:** Suni
- **indirizzo:** Via S. Pancrazio, 24, 09090 Suni OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/badde-amena-affittacamere-no-colazione-bonorva
- **sito:** https://baddeamena.it/
- **Google Maps:** https://maps.google.com/?cid=16750744544163809024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/badde-amena-affittacamere-no-colazione-bonorva.it.html

### 6. Agriturismo&Scuderia Fano's Farm
- **id:** `90fd2d7b-aa22-4c8e-b988-c26dd2c85b1c`
- **source:** onboarding
- **slug:** `agriturismo-scuderia-fano-s-farm-bernate-ticino`
- **città:** Suno
- **indirizzo:** Via Piana, 90, 28019 Suno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-scuderia-fano-s-farm-bernate-ticino
- **sito:** http://www.agriturismofanosfarm.it/
- **Google Maps:** https://maps.google.com/?cid=8184757476786005562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-scuderia-fano-s-farm-bernate-ticino.it.html

### 7. B&B Sideris
- **id:** `0cb8b92c-c5c3-4b68-a5c1-44c4688a4808`
- **source:** onboarding
- **slug:** `b-b-sideris-surano`
- **città:** Surano
- **indirizzo:** SP237, 10, 73030 Surano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sideris-surano
- **sito:** https://www.bed-and-breakfast.it/it/puglia/bb-sideris-surano
- **Google Maps:** https://maps.google.com/?cid=15857872163803763937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sideris-surano.it.html

### 8. Convento Boutique Hotel
- **id:** `5190ab3e-f4d5-462c-a012-d2254387bd15`
- **source:** onboarding
- **slug:** `convento-boutique-hotel-susa`
- **città:** Susa
- **indirizzo:** Piazza S. Francesco, 5, 10059 Susa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convento-boutique-hotel-susa
- **sito:** http://www.conventoboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=2820615966672326140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convento-boutique-hotel-susa.it.html

### 9. Hotel Napoleon Susa
- **id:** `c4fc9fe5-5c8d-4b81-a078-8102aa39d27a`
- **source:** onboarding
- **slug:** `hotel-napoleon-susa-susa`
- **città:** Susa
- **indirizzo:** Via Mazzini, 44, 10059 Susa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-napoleon-susa-susa
- **sito:** http://www.hotelnapoleon.it/
- **Google Maps:** https://maps.google.com/?cid=14718700026035749084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-napoleon-susa-susa.it.html

### 10. Hotel Susa
- **id:** `8403aee4-98ef-4f07-a338-e98c0abbe9b0`
- **source:** onboarding
- **slug:** `hotel-susa-susa`
- **città:** Susa
- **indirizzo:** Corso Stati Uniti, 4, 10059 Susa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-susa-susa
- **sito:** http://www.hotelsusa.it/
- **Google Maps:** https://maps.google.com/?cid=9512933763390137811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-susa-susa.it.html

### 11. VILLA BELVEDERE
- **id:** `bfb3c05a-8a97-4c5b-b703-94950af15414`
- **source:** onboarding
- **slug:** `villa-belvedere-susa`
- **città:** Susa
- **indirizzo:** Via Oulx, 12, 10059 Susa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-belvedere-susa
- **sito:** https://abnb.me/dcXvYKhQB1
- **Google Maps:** https://maps.google.com/?cid=446966172206108405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-belvedere-susa.it.html

### 12. Gatto in Vigna
- **id:** `bdaf5a42-d72c-464f-8d5f-04953e059ca3`
- **source:** onboarding
- **slug:** `gatto-in-vigna-campione-d-italia`
- **città:** Susegana
- **indirizzo:** Via Cucco, 1, 31058 Susegana TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gatto-in-vigna-campione-d-italia
- **sito:** https://campionspumanti.it/
- **Google Maps:** https://maps.google.com/?cid=2839394965200234347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gatto-in-vigna-campione-d-italia.it.html

### 13. Bed & Breakfast Piazza
- **id:** `16cfa2e3-e01b-4936-964c-faa7d6b61c51`
- **source:** onboarding
- **slug:** `bed-breakfast-piazza-sutera`
- **città:** Sutera
- **indirizzo:** Contrada Fosse, 93010 Sutera CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-piazza-sutera
- **sito:** https://bedandbreakfastpiazza.it/
- **Google Maps:** https://maps.google.com/?cid=17915741718196526270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-piazza-sutera.it.html

### 14. Agriturismo Montefosco
- **id:** `9aac167a-0331-47f5-8c50-ffbe8759ad06`
- **source:** onboarding
- **slug:** `agriturismo-montefosco-sutri`
- **città:** Sutri
- **indirizzo:** Località Montefosco, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-montefosco-sutri
- **sito:** http://www.agriturismomontefosco.it/
- **Google Maps:** https://maps.google.com/?cid=11252289822187436691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-montefosco-sutri.it.html

### 15. Albergo Sutrium Annapaola Snc
- **id:** `a2c24ef1-931d-4f78-bc54-1865cc7349c3`
- **source:** onboarding
- **slug:** `albergo-sutrium-annapaola-snc-sutri`
- **città:** Sutri
- **indirizzo:** Piazza S. Francesco, 1, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sutrium-annapaola-snc-sutri
- **sito:** https://www.sutriumhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2410366815846823883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sutrium-annapaola-snc-sutri.it.html

### 16. Antico Borgo di Sutri
- **id:** `d185e8a0-94bb-4d42-9bb7-bc63758f8832`
- **source:** onboarding
- **slug:** `antico-borgo-di-sutri-sutri`
- **città:** Sutri
- **indirizzo:** S.S. Cassia, Km 46/700, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-di-sutri-sutri
- **sito:** https://www.anticoborgodisutri.it/
- **Google Maps:** https://maps.google.com/?cid=9177492802573991016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-di-sutri-sutri.it.html

### 17. B&B L'Orto Sul Poggio
- **id:** `db8a71f7-b665-433a-b4b5-5ec6feecadd3`
- **source:** onboarding
- **slug:** `b-b-l-orto-sul-poggio-sutri`
- **città:** Sutri
- **indirizzo:** Località Vallicella, snc, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-orto-sul-poggio-sutri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18387182135776920851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-orto-sul-poggio-sutri.it.html

### 18. B&B Notti d'Oriente
- **id:** `cfbe5964-9d12-4e92-af85-b148dfca744b`
- **source:** onboarding
- **slug:** `b-b-notti-d-oriente-sutri`
- **città:** Sutri
- **indirizzo:** Via Giuseppe Garibaldi, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-notti-d-oriente-sutri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16570385586147026914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-notti-d-oriente-sutri.it.html

### 19. Casetta di vicolo corto
- **id:** `7c2eeca3-8f31-4f1e-b94f-47c9e25b0a72`
- **source:** onboarding
- **slug:** `casetta-di-vicolo-corto-sutri`
- **città:** Sutri
- **indirizzo:** Vicolo dell'Oca, 12, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casetta-di-vicolo-corto-sutri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16176864961545150403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casetta-di-vicolo-corto-sutri.it.html

### 20. Donna Etrusca Sutri B&B
- **id:** `4546840d-8725-4b5f-9538-3cc8e72dd005`
- **source:** onboarding
- **slug:** `donna-etrusca-sutri-b-b-sutri`
- **città:** Sutri
- **indirizzo:** Via degli Aruspici, 16, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-etrusca-sutri-b-b-sutri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11611119985972853878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-etrusca-sutri-b-b-sutri.it.html

### 21. Life B&B
- **id:** `3d688522-b64f-49a4-bda9-c6d5f4cc6e51`
- **source:** onboarding
- **slug:** `life-b-b-sutri`
- **città:** Sutri
- **indirizzo:** Via Cassia, km 44,900, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/life-b-b-sutri
- **sito:** https://life-bb.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=2479231258553150455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/life-b-b-sutri.it.html

### 22. Rifugio del Pellegrino
- **id:** `cb7a8fb0-bc04-4668-96e0-06b482c4855a`
- **source:** onboarding
- **slug:** `rifugio-del-pellegrino-sutri`
- **città:** Sutri
- **indirizzo:** Via dei Lucumoni, 33, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-del-pellegrino-sutri
- **sito:** https://rifugiodelpellegrino.com/
- **Google Maps:** https://maps.google.com/?cid=6126341371463134251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-del-pellegrino-sutri.it.html

### 23. Scuderie Della Contea
- **id:** `780d4764-fce1-46f3-b7d4-1e0e5ef45794`
- **source:** onboarding
- **slug:** `scuderie-della-contea-sutri`
- **città:** Sutri
- **indirizzo:** Via di Monte Topino, 14, 01015 Sutri VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scuderie-della-contea-sutri
- **sito:** http://www.scuderiedellacontea.it/
- **Google Maps:** https://maps.google.com/?cid=5954561387228643966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scuderie-della-contea-sutri.it.html

### 24. Hotel Ristorante Del Negro
- **id:** `5a2529cf-33f8-4057-aec4-a1bcf69cf027`
- **source:** onboarding
- **slug:** `hotel-ristorante-del-negro-sutrio`
- **città:** Sutrio
- **indirizzo:** Via Roma, 55, 33020 Sutrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-del-negro-sutrio
- **sito:** http://www.hoteldelnegro.com/
- **Google Maps:** https://maps.google.com/?cid=14953301577356340309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-del-negro-sutrio.it.html

### 25. Hotel Saustri
- **id:** `f7c869b4-9cad-4f47-835e-6ce4b2386cb1`
- **source:** onboarding
- **slug:** `hotel-saustri-sutrio`
- **città:** Sutrio
- **indirizzo:** Via Risorgimento, 21, 33020 Sutrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saustri-sutrio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14376921609631328680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saustri-sutrio.it.html

### 26. Ranuncolo
- **id:** `9cab1b27-b8d7-4ccd-adf6-08e38bc20b55`
- **source:** onboarding
- **slug:** `ranuncolo-sutrio`
- **città:** Sutrio
- **indirizzo:** Via Romano Linussio, 1, 33020 Sutrio UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ranuncolo-sutrio
- **sito:** https://www.albergodiffuso.org/alloggi/ranuncolo-1/
- **Google Maps:** https://maps.google.com/?cid=302101677374604289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ranuncolo-sutrio.it.html

### 27. Agriturismo La Fontanella & Glamping
- **id:** `19c0f206-af87-4b7b-b68a-eb9eb6de04de`
- **source:** onboarding
- **slug:** `agriturismo-la-fontanella-glamping-suvereto`
- **città:** Suvereto
- **indirizzo:** Località Fontanella, 57028 Suvereto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fontanella-glamping-suvereto
- **sito:** http://www.fontanellaonline.it/
- **Google Maps:** https://maps.google.com/?cid=17788204488947007858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fontanella-glamping-suvereto.it.html

### 28. Bed & Breakfast SUVERETO
- **id:** `43b94185-4ed7-4979-a043-8fc624ca8921`
- **source:** onboarding
- **slug:** `bed-breakfast-suvereto-suvereto`
- **città:** Suvereto
- **indirizzo:** Via Dante Alighieri, 4, 57028 Suvereto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-suvereto-suvereto
- **sito:** http://www.bbsuvereto.it/index.php
- **Google Maps:** https://maps.google.com/?cid=4012123412095523633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-suvereto-suvereto.it.html

### 29. Belvedere Bed & Breakfast
- **id:** `ebfb3028-3031-496d-aea1-64b9bae62572`
- **source:** onboarding
- **slug:** `belvedere-bed-breakfast-suvereto`
- **città:** Suvereto
- **indirizzo:** Località Belvedere, 33, 57028 Suvereto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-bed-breakfast-suvereto
- **sito:** http://www.belvederedisuvereto.it/
- **Google Maps:** https://maps.google.com/?cid=16693564222733389107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-bed-breakfast-suvereto.it.html

### 30. Il Chiostro Appartamenti e Suites
- **id:** `11f37731-719e-4bab-8ccb-684edf0ceeed`
- **source:** onboarding
- **slug:** `il-chiostro-appartamenti-e-suites-suvereto`
- **città:** Suvereto
- **indirizzo:** Via del Crocifisso, 14, 57028 Suvereto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-chiostro-appartamenti-e-suites-suvereto
- **sito:** https://www.chiostrosuvereto.it/
- **Google Maps:** https://maps.google.com/?cid=13849716988218869981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-chiostro-appartamenti-e-suites-suvereto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
