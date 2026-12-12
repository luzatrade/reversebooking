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

## Batch 619 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. In Collina B&B
- **id:** `d5a7696e-664f-4c82-9aef-068125c0514a`
- **source:** onboarding
- **slug:** `in-collina-b-b-trento`
- **città:** Trento
- **indirizzo:** Via Aldo Gorfer, 8, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-collina-b-b-trento
- **sito:** https://www.incollinabb.it/
- **Google Maps:** https://maps.google.com/?cid=4007686385813260837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-collina-b-b-trento.it.html

### 2. La Corte di San Rocco
- **id:** `a60e46f9-c983-4a58-a0b4-d6559c0b30ff`
- **source:** onboarding
- **slug:** `la-corte-di-san-rocco-trento`
- **città:** Trento
- **indirizzo:** Via al Bosco della Città, 2, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-san-rocco-trento
- **sito:** https://www.lacortedisanrocco.com/
- **Google Maps:** https://maps.google.com/?cid=9710286135695792142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-san-rocco-trento.it.html

### 3. La Villa Luxury Guest House In Trento
- **id:** `baa0c52d-bf99-4518-875c-5622d73706bb`
- **source:** onboarding
- **slug:** `la-villa-luxury-guest-house-in-trento-trento`
- **città:** Trento
- **indirizzo:** Salita della Spalliera, 3, 38121 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-luxury-guest-house-in-trento-trento
- **sito:** http://www.lavillatrento.it/
- **Google Maps:** https://maps.google.com/?cid=14743271891565488249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-luxury-guest-house-in-trento-trento.it.html

### 4. Le Palme Rooms & Breakfast
- **id:** `2d0404fd-2bf7-4810-b77d-3c55d263324f`
- **source:** onboarding
- **slug:** `le-palme-rooms-breakfast-trento`
- **città:** Trento
- **indirizzo:** Via Torquato Taramelli, 5, 38121 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-palme-rooms-breakfast-trento
- **sito:** http://www.lepalmetrento.it/
- **Google Maps:** https://maps.google.com/?cid=11880593697463664679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-palme-rooms-breakfast-trento.it.html

### 5. Residence e Ristobar Prada
- **id:** `9747c791-8a94-423b-9224-9a1f37286c0d`
- **source:** onboarding
- **slug:** `residence-e-ristobar-prada-trento`
- **città:** Trento
- **indirizzo:** Strada di Vason, 87, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-e-ristobar-prada-trento
- **sito:** http://www.pradasport.tn.it/
- **Google Maps:** https://maps.google.com/?cid=10669840809136203511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-e-ristobar-prada-trento.it.html

### 6. Soul of Trento - Vicolo del Vo, 27
- **id:** `4c08e2eb-6019-4b0c-8612-d4211294de5c`
- **source:** onboarding
- **slug:** `soul-of-trento-vicolo-del-vo-27-trento`
- **città:** Trento
- **indirizzo:** Vicolo del Vó, 27, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soul-of-trento-vicolo-del-vo-27-trento
- **sito:** https://souloftrento.it/
- **Google Maps:** https://maps.google.com/?cid=11524230001985995348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soul-of-trento-vicolo-del-vo-27-trento.it.html

### 7. Motel Annalisa Trentola Ducenta
- **id:** `c16ec925-45d8-4d61-b689-9bb773a7f197`
- **source:** onboarding
- **slug:** `motel-annalisa-trentola-ducenta-trentola-ducenta`
- **città:** Trentola Ducenta
- **indirizzo:** Via IV Novembre, 240, 81038 Trentola Ducenta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-annalisa-trentola-ducenta-trentola-ducenta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11558941477142191062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-annalisa-trentola-ducenta-trentola-ducenta.it.html

### 8. Il Giardino
- **id:** `e59e0bb3-848b-4ff6-a172-ad405850a8b5`
- **source:** onboarding
- **slug:** `il-giardino-trenzano`
- **città:** Trenzano
- **indirizzo:** Via Giosuè Carducci, 3, 25030 Trenzano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-trenzano
- **sito:** https://www.booking.com/hotel/it/il-giardino-comezzano.it.html
- **Google Maps:** https://maps.google.com/?cid=3866520796485195134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-trenzano.it.html

### 9. Albergo Cristofoli
- **id:** `7f96e87e-61ec-4ddf-a9a8-e3559258c0ef`
- **source:** onboarding
- **slug:** `albergo-cristofoli-treppo-ligosullo`
- **città:** Treppo Ligosullo
- **indirizzo:** Via Giacomo Matteotti, 10, 33014 Treppo Ligosullo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cristofoli-treppo-ligosullo
- **sito:** https://www.albergocristofoli.it/it/home/
- **Google Maps:** https://maps.google.com/?cid=9488064855295851187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cristofoli-treppo-ligosullo.it.html

### 10. BECHTEL Martine B&B
- **id:** `26328cb5-5108-42da-931b-70b12ecdb534`
- **source:** onboarding
- **slug:** `bechtel-martine-b-b-trepuzzi`
- **città:** Trepuzzi
- **indirizzo:** Via case sparse 280, 73019 Trepuzzi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bechtel-martine-b-b-trepuzzi
- **sito:** http://www.bechtelmartine.it/
- **Google Maps:** https://maps.google.com/?cid=9404554421480000787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bechtel-martine-b-b-trepuzzi.it.html

### 11. Casino Vigneri B&B
- **id:** `973e5948-01d0-4e9e-8377-d48500ecde6e`
- **source:** onboarding
- **slug:** `casino-vigneri-b-b-trepuzzi`
- **città:** Trepuzzi
- **indirizzo:** Via Andrano, 1, 73019 Trepuzzi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casino-vigneri-b-b-trepuzzi
- **sito:** https://www.masseriavigneri.com/
- **Google Maps:** https://maps.google.com/?cid=16271424710511990481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casino-vigneri-b-b-trepuzzi.it.html

### 12. Villa delle Palme B&B
- **id:** `aeb38448-d86b-4855-81a7-06201503dbff`
- **source:** onboarding
- **slug:** `villa-delle-palme-b-b-trepuzzi`
- **città:** Trepuzzi
- **indirizzo:** Via John Fitzgerald Kennedy, 173, 73019 Trepuzzi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-palme-b-b-trepuzzi
- **sito:** http://www.bbvilladellepalme.it/
- **Google Maps:** https://maps.google.com/?cid=8588917069931208015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-palme-b-b-trepuzzi.it.html

### 13. B&B Il Tempo del Vento
- **id:** `1bd444f6-152d-451a-8708-e60146a8e09f`
- **source:** onboarding
- **slug:** `b-b-il-tempo-del-vento-tresana`
- **città:** Tresana
- **indirizzo:** Via Tresana, 5, 54012 Tresana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tempo-del-vento-tresana
- **sito:** http://www.iltempodelvento.com/
- **Google Maps:** https://maps.google.com/?cid=17833062734630072669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tempo-del-vento-tresana.it.html

### 14. Albergo Ristorante della Torre - Wine bar, Enoteca in Val Cavallina
- **id:** `4d047559-5bd2-4073-b118-bd9503b2e0cf`
- **source:** onboarding
- **slug:** `albergo-ristorante-della-torre-wine-bar-enoteca-trescore-balneario`
- **città:** Trescore Balneario
- **indirizzo:** Piazza Cavour, 26, 24069 Trescore Balneario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-della-torre-wine-bar-enoteca-trescore-balneario
- **sito:** http://www.albergotorre.it/
- **Google Maps:** https://maps.google.com/?cid=4813414167909951638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-della-torre-wine-bar-enoteca-trescore-balneario.it.html

### 15. Boutique Hotel Roma 30
- **id:** `cb5e2251-406d-4488-88f1-ff33e57d207d`
- **source:** onboarding
- **slug:** `boutique-hotel-roma-30-trescore-balneario`
- **città:** Trescore Balneario
- **indirizzo:** Via Roma, 30, 24069 Trescore Balneario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-roma-30-trescore-balneario
- **sito:** https://hotelroma30.it/
- **Google Maps:** https://maps.google.com/?cid=13682551303300438129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-roma-30-trescore-balneario.it.html

### 16. Hotel San Pancrazio
- **id:** `9b6edd43-491f-4540-bf5d-8eb45a21d481`
- **source:** onboarding
- **slug:** `hotel-san-pancrazio-trescore-balneario`
- **città:** Trescore Balneario
- **indirizzo:** Via Fratelli Calvi, 7, 24069 Trescore Balneario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-pancrazio-trescore-balneario
- **sito:** http://www.hotelsanpancrazio.com/
- **Google Maps:** https://maps.google.com/?cid=12774628200249697683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-pancrazio-trescore-balneario.it.html

### 17. Molino Dei Frati
- **id:** `ed1141bc-50e7-4a4d-b2ae-4b38570ec176`
- **source:** onboarding
- **slug:** `molino-dei-frati-trescore-balneario`
- **città:** Trescore Balneario
- **indirizzo:** Via A. Gramsci, 40, 24069 Trescore Balneario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/molino-dei-frati-trescore-balneario
- **sito:** http://www.molinodeifrati.it/
- **Google Maps:** https://maps.google.com/?cid=941470947102372056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/molino-dei-frati-trescore-balneario.it.html

### 18. Villa Redona Medolago Albani
- **id:** `32e2f266-20e2-4c12-af26-3817cffef0cd`
- **source:** onboarding
- **slug:** `villa-redona-medolago-albani-trescore-balneario`
- **città:** Trescore Balneario
- **indirizzo:** Via Redona, 12, 24069 Trescore Balneario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-redona-medolago-albani-trescore-balneario
- **sito:** http://vr-eventi.it/
- **Google Maps:** https://maps.google.com/?cid=3772690540237071525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-redona-medolago-albani-trescore-balneario.it.html

### 19. La Corte degli Ulivi | Albergo Rurale
- **id:** `e5a9d762-f9e8-4c3f-be18-5b08e08c8ab5`
- **source:** onboarding
- **slug:** `la-corte-degli-ulivi-albergo-rurale-tresnuraghes`
- **città:** Tresnuraghes
- **indirizzo:** Localita' Puntone, 09079 Tresnuraghes OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-degli-ulivi-albergo-rurale-tresnuraghes
- **sito:** https://www.lacortedegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=1361365611936853869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-degli-ulivi-albergo-rurale-tresnuraghes.it.html

### 20. Albergo Il Pescatore
- **id:** `8039e4fb-dbe3-4d90-b275-8fcc94baad14`
- **source:** onboarding
- **slug:** `albergo-il-pescatore-trevi`
- **città:** Trevi
- **indirizzo:** Via Chiesa Tonda, 50, 06039 Trevi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-pescatore-trevi
- **sito:** http://albergoilpescatore.blogspot.it/
- **Google Maps:** https://maps.google.com/?cid=12201870759141901486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-pescatore-trevi.it.html

### 21. B&B La Terrazza
- **id:** `6c1f1c77-f177-4da6-b1ab-7f2d525e0d78`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-trevi`
- **città:** Trevi
- **indirizzo:** Via Fossatello, 16, 06039 Trevi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-trevi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15263726817234366908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-trevi.it.html

### 22. B&B Palazzo Fontana
- **id:** `453fe74b-79f0-4b42-91e6-ddc71475a0b5`
- **source:** onboarding
- **slug:** `b-b-palazzo-fontana-trevi`
- **città:** Trevi
- **indirizzo:** Via delle Fonti, 2, 06039 Trevi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-fontana-trevi
- **sito:** https://www.vacanzetrevi.it/palazzo-fontana-trevi/
- **Google Maps:** https://maps.google.com/?cid=17771024607394317013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-fontana-trevi.it.html

### 23. HOTEL TREVI
- **id:** `eee200ea-73d3-4149-b52a-d87067d626d7`
- **source:** onboarding
- **slug:** `hotel-trevi-trevi`
- **città:** Trevi
- **indirizzo:** Via Antonino Fantosati, 2, 06039 Trevi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trevi-trevi
- **sito:** http://www.hoteltrevipalazzonatalini.it/
- **Google Maps:** https://maps.google.com/?cid=10275496943200747458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trevi-trevi.it.html

### 24. Pizzeria Ristorante la Cerquetta HOTEL
- **id:** `eb73af0a-de37-4b23-9fff-c0653ccada21`
- **source:** onboarding
- **slug:** `pizzeria-ristorante-la-cerquetta-hotel-trevi`
- **città:** Trevi
- **indirizzo:** Via Popoli, 06039 Trevi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pizzeria-ristorante-la-cerquetta-hotel-trevi
- **sito:** https://cerquetta.it/
- **Google Maps:** https://maps.google.com/?cid=18323978749915303208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pizzeria-ristorante-la-cerquetta-hotel-trevi.it.html

### 25. Residenza Sant'Emiliano
- **id:** `e40c0d09-31aa-4c2a-9feb-380b66ff0b0a`
- **source:** onboarding
- **slug:** `residenza-sant-emiliano-trevi`
- **città:** Trevi
- **indirizzo:** 06039 Trevi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-sant-emiliano-trevi
- **sito:** https://www.residencesantemilianotrevi.it/
- **Google Maps:** https://maps.google.com/?cid=8137929392807828128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-sant-emiliano-trevi.it.html

### 26. Hotel San Giorgio - Fraz.Altipiani di Arcinazzo
- **id:** `da3c0b55-6051-40a5-864c-93fe9c1f602b`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-fraz-altipiani-di-arcinazzo-arcinazzo-romano`
- **città:** Trevi nel Lazio
- **indirizzo:** Via Sublacense, 03010 Trevi nel Lazio FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-fraz-altipiani-di-arcinazzo-arcinazzo-romano
- **sito:** https://hotel-san-giorgio.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=10882182185789235177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-fraz-altipiani-di-arcinazzo-arcinazzo-romano.it.html

### 27. Hotel Ristorante Pizzeria Prestige
- **id:** `685ea1ea-9e91-4271-a4d5-7c698af1e6fb`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-prestige-anzano-di-puglia`
- **città:** Trevico
- **indirizzo:** Via Lungarella, 9, 83058 Trevico AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-prestige-anzano-di-puglia
- **sito:** https://www.facebook.com/Ristorante-Albergo-Pizzeria-Prestige-364832790274489/
- **Google Maps:** https://maps.google.com/?cid=11750938682067326647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-prestige-anzano-di-puglia.it.html

### 28. Palazzo Petrilli
- **id:** `d02e3217-f25d-4525-9bae-662bf4c2545e`
- **source:** onboarding
- **slug:** `palazzo-petrilli-accadia`
- **città:** Trevico
- **indirizzo:** Via Petrilli Nicola, 6, 83058 Trevico AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-petrilli-accadia
- **sito:** https://palazzopetrilli.it/
- **Google Maps:** https://maps.google.com/?cid=2985395126167603354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-petrilli-accadia.it.html

### 29. Agriturismo Castolda
- **id:** `1a05625f-23f5-403f-8475-56e1df00c35f`
- **source:** onboarding
- **slug:** `agriturismo-castolda-treviglio`
- **città:** Treviglio
- **indirizzo:** Via Castolda, 90, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castolda-treviglio
- **sito:** http://www.castolda.com/
- **Google Maps:** https://maps.google.com/?cid=791847824155002734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castolda-treviglio.it.html

### 30. B&B Treviglio
- **id:** `984cb2ae-1873-4650-89c3-33c51aafd78c`
- **source:** onboarding
- **slug:** `b-b-treviglio-treviglio`
- **città:** Treviglio
- **indirizzo:** Via dei Facchetti, 2, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-treviglio-treviglio
- **sito:** https://www.bbtreviglio.com/
- **Google Maps:** https://maps.google.com/?cid=9935362080223468738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-treviglio-treviglio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
