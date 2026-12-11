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

## Batch 178 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casale Marcalia - Bed & Breakfast
- **id:** `1f73f81f-74b7-441f-89a6-d80a9715c59e`
- **source:** onboarding
- **slug:** `casale-marcalia-bed-breakfast-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Contrada Marcalia, sn, 87064 Corigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-marcalia-bed-breakfast-bocchigliero
- **sito:** http://www.casalemarcalia.it/
- **Google Maps:** https://maps.google.com/?cid=16538638124621358244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-marcalia-bed-breakfast-bocchigliero.it.html

### 2. hotel e azienda agricola Renzini
- **id:** `f7843b52-653d-47ea-967a-87addf21092e`
- **source:** onboarding
- **slug:** `hotel-e-azienda-agricola-renzini-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Russi, 193, 87060 Bocchigliero CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-e-azienda-agricola-renzini-bocchigliero
- **sito:** https://hotel-e-azienda-agricola-renzini.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14961268513255235496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-e-azienda-agricola-renzini-bocchigliero.it.html

### 3. Il Falco e il Gabbiano B&B
- **id:** `d5f3bb6f-f95e-40e5-960d-6f7c3b62f0cd`
- **source:** onboarding
- **slug:** `il-falco-e-il-gabbiano-b-b-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Monaco, 87064 Schiavonea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-falco-e-il-gabbiano-b-b-bocchigliero
- **sito:** https://www.ilfalcoeilgabbiano.com/
- **Google Maps:** https://maps.google.com/?cid=1074469998986620330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-falco-e-il-gabbiano-b-b-bocchigliero.it.html

### 4. La Casina B&B
- **id:** `566f853a-a62e-4943-8cd2-717af9f5d0f5`
- **source:** onboarding
- **slug:** `la-casina-b-b-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via dei Navigatori, 87064 Schiavonea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casina-b-b-bocchigliero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9194403016963234084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casina-b-b-bocchigliero.it.html

### 5. Mini B&B - Enrico Fermi
- **id:** `b8f5d1be-2b9e-41e6-b3d3-792187b7e9cf`
- **source:** onboarding
- **slug:** `mini-b-b-enrico-fermi-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Enrico Fermi, 23, 87036 Quattromiglia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mini-b-b-enrico-fermi-bocchigliero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6779975816891172603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mini-b-b-enrico-fermi-bocchigliero.it.html

### 6. Agriturismo Il Merendeto
- **id:** `2bf7628f-adf3-48a8-a34b-3aebac7f93ff`
- **source:** onboarding
- **slug:** `agriturismo-il-merendeto-boccioleto`
- **città:** Boccioleto
- **indirizzo:** SP10, 13022 Boccioleto VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-merendeto-boccioleto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1733240562501456749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-merendeto-boccioleto.it.html

### 7. Albergo Ristorante La Torre
- **id:** `c4f90dcd-3afe-4e0b-819f-fb5a8fe87ffc`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-torre-boccioleto`
- **città:** Boccioleto
- **indirizzo:** Via Roma, 28, 13022 Boccioleto VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-torre-boccioleto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6407764236398736011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-torre-boccioleto.it.html

### 8. Hotel Torre delle Giavine dimora storica
- **id:** `c75fad99-7226-4b92-8be3-364e830d4816`
- **source:** onboarding
- **slug:** `hotel-torre-delle-giavine-dimora-storica-boccioleto`
- **città:** Boccioleto
- **indirizzo:** Via Roma, 28, 13022 Boccioleto VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-delle-giavine-dimora-storica-boccioleto
- **sito:** https://amandastraveltips.com/torre-delle-giavine-dimora-storica-italy
- **Google Maps:** https://maps.google.com/?cid=1241783755747040281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-delle-giavine-dimora-storica-boccioleto.it.html

### 9. Ospitalità rurale familiare Land Wasser
- **id:** `a9229ca5-dd48-4cb5-8d9c-15662425f3c2`
- **source:** onboarding
- **slug:** `ospitalita-rurale-familiare-land-wasser-boccioleto`
- **città:** Boccioleto
- **indirizzo:** 13020 Bocciolaro VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitalita-rurale-familiare-land-wasser-boccioleto
- **sito:** http://www.landwasser.it/
- **Google Maps:** https://maps.google.com/?cid=1879848896647447166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitalita-rurale-familiare-land-wasser-boccioleto.it.html

### 10. Rifugio “La Baita Alpe Seccio”
- **id:** `c121c8c7-ae7b-475b-b258-acc4b2e723c2`
- **source:** onboarding
- **slug:** `rifugio-la-baita-alpe-seccio-boccioleto`
- **città:** Boccioleto
- **indirizzo:** Alpe Seccio, 13022 Boccioleto VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-la-baita-alpe-seccio-boccioleto
- **sito:** https://www.mountbnb.com/it/650/la-baita-alpe-seccio/sito-rifugio
- **Google Maps:** https://maps.google.com/?cid=5214373609866724781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-la-baita-alpe-seccio-boccioleto.it.html

### 11. B&B Ai Larici
- **id:** `047054e2-c38a-4b56-87bd-1adb485ff9d0`
- **source:** onboarding
- **slug:** `b-b-ai-larici-bocenago`
- **città:** Bocenago
- **indirizzo:** Via Zeledria, 45, 38080 Bocenago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-larici-bocenago
- **sito:** https://vacationrentalinspectors.com/b-amp-b-ai-larici-italy
- **Google Maps:** https://maps.google.com/?cid=1822849159540277596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-larici-bocenago.it.html

### 12. Garnì Costa Verde S.r.l
- **id:** `6f0a30a9-151c-4a00-87dc-b2fdd914ec2c`
- **source:** onboarding
- **slug:** `garni-costa-verde-s-r-l-bocenago`
- **città:** Bocenago
- **indirizzo:** Loc. Costa, 38080 Bocenago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-costa-verde-s-r-l-bocenago
- **sito:** https://www.bbcostaverde.com/
- **Google Maps:** https://maps.google.com/?cid=531614252243676446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-costa-verde-s-r-l-bocenago.it.html

### 13. Villa Golf
- **id:** `f0127508-109f-4a72-ba92-80b1c744c393`
- **source:** onboarding
- **slug:** `villa-golf-bocenago`
- **città:** Bocenago
- **indirizzo:** Via Mantova, 25, 38080 Caderzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-golf-bocenago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2248283191617054949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-golf-bocenago.it.html

### 14. Villa Ilaria
- **id:** `abb0d04f-bc0d-4773-90d6-6902bcd2840f`
- **source:** onboarding
- **slug:** `villa-ilaria-bocenago`
- **città:** Bocenago
- **indirizzo:** Via S. Giuliano, 24, 38080 Caderzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ilaria-bocenago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15688759161458596399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ilaria-bocenago.it.html

### 15. Equirelais Dimora di Campagna - Suite e bistro'
- **id:** `36c7ec70-dde5-4d60-a16f-da054bfc8442`
- **source:** onboarding
- **slug:** `equirelais-dimora-di-campagna-suite-e-bistro-bodio-lomnago`
- **città:** Bodio Lomnago
- **indirizzo:** Via Scerèe, 66, 21020 Bodio Lomnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/equirelais-dimora-di-campagna-suite-e-bistro-bodio-lomnago
- **sito:** https://www.equirelais.it/
- **Google Maps:** https://maps.google.com/?cid=12824348970667774397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/equirelais-dimora-di-campagna-suite-e-bistro-bodio-lomnago.it.html

### 16. Ristorante - Hotel Villa Baroni
- **id:** `327fd3bb-02eb-4a75-9374-2fbfdf1e9bf2`
- **source:** onboarding
- **slug:** `ristorante-hotel-villa-baroni-bodio-lomnago`
- **città:** Bodio Lomnago
- **indirizzo:** Via Acquadro, 14, 21020 Bodio Lomnago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-villa-baroni-bodio-lomnago
- **sito:** https://www.villabaroni.it/
- **Google Maps:** https://maps.google.com/?cid=14006219429876735213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-villa-baroni-bodio-lomnago.it.html

### 17. A Casa di Luca
- **id:** `be658dee-da16-49bc-afa4-9429dad9c499`
- **source:** onboarding
- **slug:** `a-casa-di-luca-boffalora-d-adda`
- **città:** Boffalora d'Adda
- **indirizzo:** Via Guglielmo Marconi, 23, 20060 San Martino Olearo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-luca-boffalora-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6057093046473123447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-luca-boffalora-d-adda.it.html

### 18. B&B L’almanacco
- **id:** `e3c6ed9b-80e0-4826-a2cc-162c2561c2ac`
- **source:** onboarding
- **slug:** `b-b-l-almanacco-boffalora-d-adda`
- **città:** Boffalora d'Adda
- **indirizzo:** Via Salvador Allende, 5/B, 26815 Motta Vigana LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-almanacco-boffalora-d-adda
- **sito:** http://www.lalmanacco.it/
- **Google Maps:** https://maps.google.com/?cid=17423699676715317005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-almanacco-boffalora-d-adda.it.html

### 19. Il cortiletto
- **id:** `c51894b6-2200-4422-8fa8-79c7d98b499b`
- **source:** onboarding
- **slug:** `il-cortiletto-boffalora-d-adda`
- **città:** Boffalora d'Adda
- **indirizzo:** Via 4 Novembre, 81/83, 26837 Quartiano LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortiletto-boffalora-d-adda
- **sito:** https://www.booking.com/hotel/it/il-cortiletto-mulazzano-frazione-quartiano.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=14810554702448417350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortiletto-boffalora-d-adda.it.html

### 20. B&B La Corte Sul Naviglio
- **id:** `d040e4f4-d2de-48af-aec2-b5a3cb05bf1d`
- **source:** onboarding
- **slug:** `b-b-la-corte-sul-naviglio-boffalora-sopra-ticino`
- **città:** Boffalora sopra Ticino
- **indirizzo:** Via Calderari, 4, 20010 Boffalora sopra Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-sul-naviglio-boffalora-sopra-ticino
- **sito:** https://www.lacortesulnaviglio.com/
- **Google Maps:** https://maps.google.com/?cid=11471296497269156460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-sul-naviglio-boffalora-sopra-ticino.it.html

### 21. B&B NIK900
- **id:** `cdaa9f4b-4365-4896-a5b7-9a9896ebde83`
- **source:** onboarding
- **slug:** `b-b-nik900-boffalora-sopra-ticino`
- **città:** Boffalora sopra Ticino
- **indirizzo:** Via G. Garibaldi, 77, 20010 Boffalora Sopra Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nik900-boffalora-sopra-ticino
- **sito:** http://www.bb-nik900.it/
- **Google Maps:** https://maps.google.com/?cid=15524784023335711983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nik900-boffalora-sopra-ticino.it.html

### 22. B&B Suite Manzoni
- **id:** `7e18832e-a87e-46a8-b546-0421c16efb12`
- **source:** onboarding
- **slug:** `b-b-suite-manzoni-boffalora-sopra-ticino`
- **città:** Boffalora Sopra Ticino
- **indirizzo:** Via A. Manzoni, 2, 20010 Boffalora Sopra Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-suite-manzoni-boffalora-sopra-ticino
- **sito:** http://www.suitemanzoni.it/
- **Google Maps:** https://maps.google.com/?cid=13450712346052765239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-suite-manzoni-boffalora-sopra-ticino.it.html

### 23. Agriturismo Le Pale
- **id:** `e54ddfbd-4e7b-4542-825a-934253f39b45`
- **source:** onboarding
- **slug:** `agriturismo-le-pale-bogliasco`
- **città:** Bogliasco
- **indirizzo:** Via Pale, 12, 16031 Bogliasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-pale-bogliasco
- **sito:** https://www.agriturismolepale.it/
- **Google Maps:** https://maps.google.com/?cid=8914195689313900099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-pale-bogliasco.it.html

### 24. Camping Genova Est
- **id:** `b39884e4-2263-47e4-b4ca-cff994ff2d53`
- **source:** onboarding
- **slug:** `camping-genova-est-bogliasco`
- **città:** Bogliasco
- **indirizzo:** Via Guglielmo Marconi, 16031 Località Cassa, Bogliasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-genova-est-bogliasco
- **sito:** https://www.camping-genova-est.it/
- **Google Maps:** https://maps.google.com/?cid=2539593829142766518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-genova-est-bogliasco.it.html

### 25. Hotel Villa Flora
- **id:** `2575cfbf-5a9c-40cb-81f6-5dd13af13785`
- **source:** onboarding
- **slug:** `hotel-villa-flora-bogliasco`
- **città:** Bogliasco
- **indirizzo:** SS 1, 5, 16031 Bogliasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-flora-bogliasco
- **sito:** http://www.hotelvillaflora.it/
- **Google Maps:** https://maps.google.com/?cid=8021136631849841207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-flora-bogliasco.it.html

### 26. Albergo Edelweiss
- **id:** `f0f64a1e-9c1c-479f-a313-0053348b15c1`
- **source:** onboarding
- **slug:** `albergo-edelweiss-bognanco`
- **città:** Bognanco
- **indirizzo:** Via Guglielmo Marconi, 43, 28842 Bognanco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-edelweiss-bognanco
- **sito:** https://www.hoteledelweiss.net/
- **Google Maps:** https://maps.google.com/?cid=12443492706980639336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-edelweiss-bognanco.it.html

### 27. Albergo Ristorante Da Cecilia
- **id:** `94c9db9d-727e-4bb6-930a-f2c03f0fe36d`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-cecilia-bognanco`
- **città:** Bognanco
- **indirizzo:** Frazione Graniga, 37, 28842 Bognanco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-cecilia-bognanco
- **sito:** http://www.albergodacecilia.com/
- **Google Maps:** https://maps.google.com/?cid=8581820623120942574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-cecilia-bognanco.it.html

### 28. Bognanco Birra & Distillery
- **id:** `9b2e3b91-82d6-40db-831e-28d84935af96`
- **source:** onboarding
- **slug:** `bognanco-birra-distillery-bognanco`
- **città:** Bognanco
- **indirizzo:** Via Guglielmo Marconi, 1, 28842 Bognanco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bognanco-birra-distillery-bognanco
- **sito:** http://www.bognanco.shop/
- **Google Maps:** https://maps.google.com/?cid=17874958380560729241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bognanco-birra-distillery-bognanco.it.html

### 29. Hotel Pace
- **id:** `7244d078-16af-403d-9102-aa92fac3997f`
- **source:** onboarding
- **slug:** `hotel-pace-bognanco`
- **città:** Bognanco
- **indirizzo:** Via Cavallini, 38, 28842 Bognanco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pace-bognanco
- **sito:** http://pacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=11209880283316502332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pace-bognanco.it.html

### 30. La Cà Rustica
- **id:** `4796a42d-6ae1-4742-8a4f-2eddd240928f`
- **source:** onboarding
- **slug:** `la-ca-rustica-bognanco`
- **città:** Bognanco
- **indirizzo:** Via Guglielmo Marconi, 25, 28842 Fonti VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-rustica-bognanco
- **sito:** https://www.facebook.com/lacarusticabognancofonti/
- **Google Maps:** https://maps.google.com/?cid=14678756246238779931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-rustica-bognanco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
