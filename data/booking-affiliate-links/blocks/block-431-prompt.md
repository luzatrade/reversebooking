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

## Batch 431 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Campo Stella
- **id:** `3801029e-9741-4aef-88a4-cbe2318e4b1c`
- **source:** onboarding
- **slug:** `hotel-campo-stella-leonessa`
- **città:** Leonessa
- **indirizzo:** SP10, 02016 Leonessa RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campo-stella-leonessa
- **sito:** http://www.hotelcampostella.it/
- **Google Maps:** https://maps.google.com/?cid=10119477551445381161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campo-stella-leonessa.it.html

### 2. Leoness Affittacamere
- **id:** `a1fefbd7-961d-4c2d-8360-65b48bfa7aba`
- **source:** onboarding
- **slug:** `leoness-affittacamere-leonessa`
- **città:** Leonessa
- **indirizzo:** Viale Francesco Crispi, 20, 02016 Leonessa RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leoness-affittacamere-leonessa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8730634493149074775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leoness-affittacamere-leonessa.it.html

### 3. Appartamento 24 Cannoli
- **id:** `3c0c8ac5-9538-458c-8ab2-18ae3c4fa9a1`
- **source:** onboarding
- **slug:** `appartamento-24-cannoli-leonforte`
- **città:** Leonforte
- **indirizzo:** Via Francesco Crispi, 30, 94013 Leonforte EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-24-cannoli-leonforte
- **sito:** https://getit.cyou/appartamento-cannoli-akq67j
- **Google Maps:** https://maps.google.com/?cid=9530037062842276887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-24-cannoli-leonforte.it.html

### 4. D'ALOTTO SUITE & ROOMS
- **id:** `edf94379-7a40-4f92-8b11-2416e471623d`
- **source:** onboarding
- **slug:** `d-alotto-suite-rooms-leonforte`
- **città:** Leonforte
- **indirizzo:** V. Torretta, 74, 94013 Leonforte EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/d-alotto-suite-rooms-leonforte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7686887857690868397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/d-alotto-suite-rooms-leonforte.it.html

### 5. B&B il menhir
- **id:** `adef8161-fa1a-4bd8-afdf-14e3ec43a51b`
- **source:** onboarding
- **slug:** `b-b-il-menhir-lequile`
- **città:** Lequile
- **indirizzo:** Via Don Antonio Cruciato, 7, 73010 Lequile LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-menhir-lequile
- **sito:** https://instagram.com/il_menhir_lequile?utm_source=qr&igshid=MThlNWY1MzQwNA==
- **Google Maps:** https://maps.google.com/?cid=14733414295235389081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-menhir-lequile.it.html

### 6. Ristorante Agriturismo La Contessa Azienda Agrituristica La Contessa Dei F.Lli Giannaccari Marco E Celeste
- **id:** `b7e481c5-26a4-43af-924f-286ac66cc375`
- **source:** onboarding
- **slug:** `ristorante-agriturismo-la-contessa-azienda-agrit-cesar`
- **città:** Lequile
- **indirizzo:** 34, STR. PROV. 16, Lequile, LE 73010, 73010 Lequile LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-agriturismo-la-contessa-azienda-agrit-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12484780881748253849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-agriturismo-la-contessa-azienda-agrit-cesar.it.html

### 7. Relais La Corte di Lequio
- **id:** `09d10b5d-d36a-42c8-99e1-6aa65e393060`
- **source:** onboarding
- **slug:** `relais-la-corte-di-lequio-lequio-berria`
- **città:** Lequio Berria
- **indirizzo:** Via Langa, 19, 12050 Lequio Berria CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-corte-di-lequio-lequio-berria
- **sito:** http://www.corte-di-lequio.com/
- **Google Maps:** https://maps.google.com/?cid=18303424545375098936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-corte-di-lequio-lequio-berria.it.html

### 8. Agriturismo La Tilia
- **id:** `6895c418-0134-4435-a18a-d87adcb0b436`
- **source:** onboarding
- **slug:** `agriturismo-la-tilia-lequio-tanaro`
- **città:** Lequio Tanaro
- **indirizzo:** Strada Cascina Bealessio, 3, 12060 Lequio Tanaro CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-tilia-lequio-tanaro
- **sito:** https://latilia.it/
- **Google Maps:** https://maps.google.com/?cid=14328852295164642224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-tilia-lequio-tanaro.it.html

### 9. Bed and Breakfast Simoamour
- **id:** `c78f0240-5b5c-4caf-82e2-71e52a8c66a1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-simoamour-lercara-friddi`
- **città:** Lercara Friddi
- **indirizzo:** Via Pietro Nenni, 73, 90025 Lercara Friddi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-simoamour-lercara-friddi
- **sito:** http://www.bbsimoamour.it/
- **Google Maps:** https://maps.google.com/?cid=4524834589475983939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-simoamour-lercara-friddi.it.html

### 10. Affittacamere Rivamare San Terenzo
- **id:** `d19ad26c-c343-4755-a0f2-93b24ebe0ea7`
- **source:** onboarding
- **slug:** `affittacamere-rivamare-san-terenzo-lerici`
- **città:** Lerici
- **indirizzo:** Via XX Settembre, 41, 19032 Lerici SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-rivamare-san-terenzo-lerici
- **sito:** http://san-terenzo.com.es/
- **Google Maps:** https://maps.google.com/?cid=12620421539452992649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-rivamare-san-terenzo-lerici.it.html

### 11. Albergo Serena -
- **id:** `2eb58291-6101-4c0c-921d-9ab187c74ba0`
- **source:** onboarding
- **slug:** `albergo-serena-lerici`
- **città:** Lerici
- **indirizzo:** Cerri SP IT, Via della Libertà, 22, 19032 Lerici SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-serena-lerici
- **sito:** http://www.albergoserena.net/
- **Google Maps:** https://maps.google.com/?cid=17684103982999540751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-serena-lerici.it.html

### 12. Hotel Nettuno
- **id:** `7b9958fd-511b-42be-b384-5339187b3763`
- **source:** onboarding
- **slug:** `hotel-nettuno-lerici`
- **città:** Lerici
- **indirizzo:** Via Paolo Mantegazza, 1, 19036 Lerici SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nettuno-lerici
- **sito:** http://www.hotelnettunolerici.it/
- **Google Maps:** https://maps.google.com/?cid=16359257518286457836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nettuno-lerici.it.html

### 13. Hotel Stella Marina
- **id:** `65bdb22b-7bfa-4a6d-bf0f-6fc8128de1d6`
- **source:** onboarding
- **slug:** `hotel-stella-marina-lerici`
- **città:** Lerici
- **indirizzo:** Via Giuseppe Garibaldi, 48, 19032 Lerici SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-marina-lerici
- **sito:** http://www.hotelstellamarinalerici.it/
- **Google Maps:** https://maps.google.com/?cid=6810459258698976666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-marina-lerici.it.html

### 14. Le Sirene
- **id:** `a52df7d7-b14b-42ba-b533-566079d99277`
- **source:** onboarding
- **slug:** `le-sirene-lerici`
- **città:** Lerici
- **indirizzo:** Località Fiascherino, 47, 19032 Lerici SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sirene-lerici
- **sito:** http://www.lesirenetellaro.com/
- **Google Maps:** https://maps.google.com/?cid=12542091035550799955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sirene-lerici.it.html

### 15. Agriturismo Il Burlino
- **id:** `6617d01f-beaa-47aa-a990-55772c26d27b`
- **source:** onboarding
- **slug:** `agriturismo-il-burlino-lerma`
- **città:** Lerma
- **indirizzo:** Cascina Il Burlino, 14, 15070 Lerma AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-burlino-lerma
- **sito:** http://www.agriturismoilburlino.it/
- **Google Maps:** https://maps.google.com/?cid=1158243737132194349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-burlino-lerma.it.html

### 16. Cascina Burroni Azienda agricola di Alessia Parodi
- **id:** `9af3f60f-33d1-4c86-8500-2da39ea70858`
- **source:** onboarding
- **slug:** `cascina-burroni-azienda-agricola-di-alessia-paro-lerma`
- **città:** Lerma
- **indirizzo:** Cascina Burroni, 15, 15070 Lerma AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-burroni-azienda-agricola-di-alessia-paro-lerma
- **sito:** http://www.cascinaburroni.it/
- **Google Maps:** https://maps.google.com/?cid=6637999095977090209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-burroni-azienda-agricola-di-alessia-paro-lerma.it.html

### 17. Oasi Castello di Lerma
- **id:** `0f9f05f8-e760-4e63-8534-0fbf476081db`
- **source:** onboarding
- **slug:** `oasi-castello-di-lerma-lerma`
- **città:** Lerma
- **indirizzo:** Piazza Roma, 5, 15070 Lerma AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-castello-di-lerma-lerma
- **sito:** https://www.booking.com/hotel/it/oasi-castello-di-lerma.it.html
- **Google Maps:** https://maps.google.com/?cid=1830565244941240799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-castello-di-lerma-lerma.it.html

### 18. Hotel Aries
- **id:** `e1b722ee-aa36-4bd0-8fbf-0f4e3fffddd2`
- **source:** onboarding
- **slug:** `hotel-aries-angera`
- **città:** Lesa
- **indirizzo:** Via Sempione, 37, 28040 Lesa NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aries-angera
- **sito:** https://www.arieshotel.net/
- **Google Maps:** https://maps.google.com/?cid=8840057623655961268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aries-angera.it.html

### 19. Hotel Capri
- **id:** `b7f82cdc-6d27-4a25-9153-0bd31229aca3`
- **source:** onboarding
- **slug:** `hotel-capri-angera`
- **città:** Lesa
- **indirizzo:** Via Sempione, 131, 28040 Lesa NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capri-angera
- **sito:** http://www.hotelcaprisolcio.com/
- **Google Maps:** https://maps.google.com/?cid=9246030229991417295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capri-angera.it.html

### 20. Hotel Ristorante Lago Maggiore
- **id:** `bd15aac3-520f-409b-8f6d-aa2a5ce2f0fb`
- **source:** onboarding
- **slug:** `hotel-ristorante-lago-maggiore-belgirate`
- **città:** Lesa
- **indirizzo:** Viale Vittorio Veneto, 27, 28040 Lesa NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-lago-maggiore-belgirate
- **sito:** http://www.lagomaggiorehotel.com/
- **Google Maps:** https://maps.google.com/?cid=14688438846725581980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-lago-maggiore-belgirate.it.html

### 21. B&B Locanda Montecarlo
- **id:** `c5835d7c-1996-494b-bf35-e93c973b98af`
- **source:** onboarding
- **slug:** `b-b-locanda-montecarlo-lesegno`
- **città:** Lesegno
- **indirizzo:** Via Nazionale, 5, 12076 Lesegno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-montecarlo-lesegno
- **sito:** http://www.locandamontecarlo.it/
- **Google Maps:** https://maps.google.com/?cid=15448537977657514297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-montecarlo-lesegno.it.html

### 22. B&B Per Sognare "Per Sugné"
- **id:** `db311f13-19a3-4528-aaf9-92cf35112511`
- **source:** onboarding
- **slug:** `b-b-per-sognare-per-sugne-lesegno`
- **città:** Lesegno
- **indirizzo:** Via Filippo pettiti, 74, 12076 Lesegno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-per-sognare-per-sugne-lesegno
- **sito:** https://instagram.com/bbpersognare?igshid=YmMyMTA2M2Y=
- **Google Maps:** https://maps.google.com/?cid=17119862237889338710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-per-sognare-per-sugne-lesegno.it.html

### 23. Agriturismo Masseria Cannella
- **id:** `75bba05c-4fd5-4d88-98fa-52e209e59ef1`
- **source:** onboarding
- **slug:** `agriturismo-masseria-cannella-lesina`
- **città:** Lesina
- **indirizzo:** SP35, 71010 Lesina FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-cannella-lesina
- **sito:** https://www.masseriacannella.it/
- **Google Maps:** https://maps.google.com/?cid=6560367717049747802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-cannella-lesina.it.html

### 24. B & B da Rocco
- **id:** `e6ac1a95-14f9-4991-856b-c571d2a9b21f`
- **source:** onboarding
- **slug:** `b-b-da-rocco-lesina`
- **città:** Lesina
- **indirizzo:** Cin:IT071027B400104351, Via U. Foscolo, 20/A, 71010 Lesina FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-rocco-lesina
- **sito:** http://www.affittacameredarocco.com/
- **Google Maps:** https://maps.google.com/?cid=1644123049510348733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-rocco-lesina.it.html

### 25. B&B Colors
- **id:** `5dddf9a6-197c-44da-b7f0-0df64f27b730`
- **source:** onboarding
- **slug:** `b-b-colors-lesina`
- **città:** Lesina
- **indirizzo:** Corso Vittorio Emanuele, 35A, 71010 Lesina FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colors-lesina
- **sito:** https://bbcolorslesina.it/
- **Google Maps:** https://maps.google.com/?cid=16886996007106059095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colors-lesina.it.html

### 26. B&B Raggio di Sole
- **id:** `45b8fac2-ce04-49c8-b0f4-55da81b45c93`
- **source:** onboarding
- **slug:** `b-b-raggio-di-sole-lesmo`
- **città:** Lesmo
- **indirizzo:** Via Marina, 9, 20855 Lesmo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-raggio-di-sole-lesmo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=480236052960921181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-raggio-di-sole-lesmo.it.html

### 27. HAPPY GARDEN B&B
- **id:** `e469c969-6bee-46f0-bdb7-f788e157c1fe`
- **source:** onboarding
- **slug:** `happy-garden-b-b-lesmo`
- **città:** Lesmo
- **indirizzo:** Via Vincenzo Monti, 44, 20855 Lesmo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/happy-garden-b-b-lesmo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7184290916928232547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/happy-garden-b-b-lesmo.it.html

### 28. B&B Piccolo Relais
- **id:** `4f6ba66c-b96d-4519-b473-cafbdaccdb78`
- **source:** onboarding
- **slug:** `b-b-piccolo-relais-lessolo`
- **città:** Lessolo
- **indirizzo:** Via Conte Michele Cagnis, 6, 10010 Lessolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piccolo-relais-lessolo
- **sito:** https://www.piccolo-relais.com/
- **Google Maps:** https://maps.google.com/?cid=2122884620740413025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piccolo-relais-lessolo.it.html

### 29. B&B La Colombera
- **id:** `1f6a9128-27ad-4bfb-a52a-b9c4c173a267`
- **source:** onboarding
- **slug:** `b-b-la-colombera-lessona`
- **città:** Lessona
- **indirizzo:** Via IV Novembre, 49, 13853 Lessona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-colombera-lessona
- **sito:** http://marina-colombera8.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=16694435792301051776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-colombera-lessona.it.html

### 30. CasAda
- **id:** `909be2a5-7bc8-42ee-8c1c-9dacfc52c7a6`
- **source:** onboarding
- **slug:** `casada-lessona`
- **città:** Lessona
- **indirizzo:** Via A. Cerruti, 19, 13853 Lessona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casada-lessona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13026924374953446561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casada-lessona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
