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

## Batch 382 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Baia dei Mulini Resort & Spa
- **id:** `d4e1459a-c262-4f23-9ccd-7769a8332f45`
- **source:** onboarding
- **slug:** `baia-dei-mulini-resort-spa-erice`
- **città:** Erice
- **indirizzo:** Lungomare Dante Alighieri, 91016 Casa Santa TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baia-dei-mulini-resort-spa-erice
- **sito:** https://uvethotels.com/baiadeimulini/?utm_source=google&utm_medium=GMB&utm_campaign=link+profilo+
- **Google Maps:** https://maps.google.com/?cid=13385260092099591065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baia-dei-mulini-resort-spa-erice.it.html

### 2. Camere di Ulisse - Affitta Camere/Alloggi Erice
- **id:** `4e8b74a4-eb85-43cf-9156-4925b0d5b5a6`
- **source:** onboarding
- **slug:** `camere-di-ulisse-affitta-camere-alloggi-erice-erice`
- **città:** Erice
- **indirizzo:** Via Santa Lucia, 2, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-di-ulisse-affitta-camere-alloggi-erice-erice
- **sito:** https://www.camerediulisse.it/
- **Google Maps:** https://maps.google.com/?cid=18001784156396373947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-di-ulisse-affitta-camere-alloggi-erice-erice.it.html

### 3. Casa Cattauro
- **id:** `0214887f-8428-4cf7-9d3c-6386a343e95a`
- **source:** onboarding
- **slug:** `casa-cattauro-erice`
- **città:** Erice
- **indirizzo:** Via Sales, 33, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cattauro-erice
- **sito:** https://www.casacattauro.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=gbp
- **Google Maps:** https://maps.google.com/?cid=17523352018708265980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cattauro-erice.it.html

### 4. Erice Doc
- **id:** `226a431a-e448-4d0f-b11f-2d6961a1b086`
- **source:** onboarding
- **slug:** `erice-doc-erice`
- **città:** Erice
- **indirizzo:** Via G. Fontana, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/erice-doc-erice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17345711923236689118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/erice-doc-erice.it.html

### 5. Hotel Elimo Ristorante Panoramico
- **id:** `512305eb-cf38-47e5-a9a0-b0a0ce4a8323`
- **source:** onboarding
- **slug:** `hotel-elimo-ristorante-panoramico-erice`
- **città:** Erice
- **indirizzo:** Via Vittorio Emanuele, 75, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elimo-ristorante-panoramico-erice
- **sito:** http://www.hotelelimo.it/
- **Google Maps:** https://maps.google.com/?cid=12161811076240215017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elimo-ristorante-panoramico-erice.it.html

### 6. Hotel Moderno
- **id:** `465e92b4-85ea-4687-891e-9bedee555073`
- **source:** onboarding
- **slug:** `hotel-moderno-erice`
- **città:** Erice
- **indirizzo:** Via Vittorio Emanuele, n°63, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-erice
- **sito:** http://www.hotelmodernoerice.it/
- **Google Maps:** https://maps.google.com/?cid=12158522982726816768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-erice.it.html

### 7. Hotel San Domenico
- **id:** `b9ac9580-55f4-4cc7-b62f-57876a4e1254`
- **source:** onboarding
- **slug:** `hotel-san-domenico-erice`
- **città:** Erice
- **indirizzo:** Via Tomm Guarrasi, 26, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-domenico-erice
- **sito:** http://www.hotel-sandomenico.it/
- **Google Maps:** https://maps.google.com/?cid=1072862088524574750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-domenico-erice.it.html

### 8. Hotel Tirreno
- **id:** `27b527ea-52dc-48e1-8c72-3e7675776372`
- **source:** onboarding
- **slug:** `hotel-tirreno-erice`
- **città:** Erice
- **indirizzo:** Via Enea, 37, 91016 Pizzolungo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tirreno-erice
- **sito:** http://www.seaclubtirreno.it/
- **Google Maps:** https://maps.google.com/?cid=17343575702541156617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tirreno-erice.it.html

### 9. Il Carmine
- **id:** `12dd7e6c-59d0-4b67-874c-4787a8ceb152`
- **source:** onboarding
- **slug:** `il-carmine-erice`
- **città:** Erice
- **indirizzo:** Piazza Carmine, 23, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-carmine-erice
- **sito:** http://www.ilcarmine.com/
- **Google Maps:** https://maps.google.com/?cid=16954164887986209104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-carmine-erice.it.html

### 10. Pietre Antiche Appartamenti e Camere
- **id:** `72218918-4349-4631-a104-be870f521220`
- **source:** onboarding
- **slug:** `pietre-antiche-appartamenti-e-camere-erice`
- **città:** Erice
- **indirizzo:** Via G. Fontana, 12, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietre-antiche-appartamenti-e-camere-erice
- **sito:** http://www.ericepietreantiche.it/
- **Google Maps:** https://maps.google.com/?cid=2318587007181390917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietre-antiche-appartamenti-e-camere-erice.it.html

### 11. Residenza San Martino
- **id:** `855596f9-3f01-4e65-9aae-f363dee6c23a`
- **source:** onboarding
- **slug:** `residenza-san-martino-erice`
- **città:** Erice
- **indirizzo:** Via Pietro Salerno, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-san-martino-erice
- **sito:** http://www.sanmartinoresidence.it/
- **Google Maps:** https://maps.google.com/?cid=15149005257509238007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-san-martino-erice.it.html

### 12. La Libellula Rossa
- **id:** `eed7633a-8c7d-4f04-b78e-9ec68a7e262e`
- **source:** onboarding
- **slug:** `la-libellula-rossa-aquila-d-arroscia`
- **città:** Erli
- **indirizzo:** Via Bassi, 40, 17030 Erli SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-libellula-rossa-aquila-d-arroscia
- **sito:** https://la-libellula-rossa.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=11333370939215761100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-libellula-rossa-aquila-d-arroscia.it.html

### 13. Locanda Albergo Ristorante Da Lisetta
- **id:** `44a7b2f4-93d3-40db-9dd8-fa40344e74ae`
- **source:** onboarding
- **slug:** `locanda-albergo-ristorante-da-lisetta-alto`
- **città:** Erli
- **indirizzo:** Via Piemonte, 21, 17039 Erli SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-albergo-ristorante-da-lisetta-alto
- **sito:** http://www.dalisetta.it/
- **Google Maps:** https://maps.google.com/?cid=7384683528948184068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-albergo-ristorante-da-lisetta-alto.it.html

### 14. B&B il Gufo
- **id:** `56d533bf-ba7e-48b3-91ec-5b644c07e972`
- **source:** onboarding
- **slug:** `b-b-il-gufo-erto-e-casso`
- **città:** Erto e Casso
- **indirizzo:** Via Roma, 135, 33080 Erto e Casso PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gufo-erto-e-casso
- **sito:** https://beb.it/ilgufo/it/
- **Google Maps:** https://maps.google.com/?cid=14479538668808502934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gufo-erto-e-casso.it.html

### 15. La voce del tempo
- **id:** `ce4aa19a-6e3a-4345-b40b-327b55fc4cc1`
- **source:** onboarding
- **slug:** `la-voce-del-tempo-erto-e-casso`
- **città:** Erto e Casso
- **indirizzo:** Via Roma, 135, 33080 Erto e Casso PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-voce-del-tempo-erto-e-casso
- **sito:** https://yusufrecommends.com/la-voce-del-tempo-italy
- **Google Maps:** https://maps.google.com/?cid=2133708335980985069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-voce-del-tempo-erto-e-casso.it.html

### 16. Sa Mola Experience
- **id:** `8640bc8f-33b2-40ff-ab91-d8cff16a4584`
- **source:** onboarding
- **slug:** `sa-mola-experience-escolca`
- **città:** Escolca
- **indirizzo:** Località Santa Lucia, 09052 Escolca CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-mola-experience-escolca
- **sito:** https://www.oliosamola.com/
- **Google Maps:** https://maps.google.com/?cid=10106511325881193341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-mola-experience-escolca.it.html

### 17. B & B "La Casa di Clara"
- **id:** `56bb50d2-95c1-4b7c-9308-90b002c0fcaf`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-clara-esine`
- **città:** Esine
- **indirizzo:** Via Alessandro Manzoni, 38, 25040 Esine BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-clara-esine
- **sito:** http://www.lacasadiclara.net/
- **Google Maps:** https://maps.google.com/?cid=832062201298200968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-clara-esine.it.html

### 18. La Torre a Colori B&B
- **id:** `e84004a8-a50d-45df-ad7b-c425f4cbc11b`
- **source:** onboarding
- **slug:** `la-torre-a-colori-b-b-esine`
- **città:** Esine
- **indirizzo:** Via Torre, 21, 25040 Esine BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-a-colori-b-b-esine
- **sito:** https://latorreacolori.it/
- **Google Maps:** https://maps.google.com/?cid=5998273735580659544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-a-colori-b-b-esine.it.html

### 19. Manzoni 124
- **id:** `9dcc51ec-7b88-47f6-befc-6696f940d625`
- **source:** onboarding
- **slug:** `manzoni-124-esine`
- **città:** Esine
- **indirizzo:** Via Alessandro Manzoni, 124, 25040 Esine BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manzoni-124-esine
- **sito:** http://www.manzoni124.it/
- **Google Maps:** https://maps.google.com/?cid=12824016618763570751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manzoni-124-esine.it.html

### 20. Hotel Centrale
- **id:** `d04dc773-a2fa-4df7-a220-28187b93a991`
- **source:** onboarding
- **slug:** `hotel-centrale-esino-lario`
- **città:** Esino Lario
- **indirizzo:** Via Solferino, 11, 23825 Esino Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-esino-lario
- **sito:** http://www.hotelcentraleesinolario.it/
- **Google Maps:** https://maps.google.com/?cid=17165613369352000514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-esino-lario.it.html

### 21. Hotel Maria Cristina 2 stelle
- **id:** `68e0f6d2-801d-44a6-bc9f-6a975096f305`
- **source:** onboarding
- **slug:** `hotel-maria-cristina-2-stelle-esperia`
- **città:** Esperia
- **indirizzo:** Via Provinciale, 5, 03045 Esperia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-cristina-2-stelle-esperia
- **sito:** http://mariacristinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=12937688659072256397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-cristina-2-stelle-esperia.it.html

### 22. Agriturismo Azienda Agricola Marin
- **id:** `3e4f2914-588e-4abd-9404-0a4737ee1285`
- **source:** onboarding
- **slug:** `agriturismo-azienda-agricola-marin-este`
- **città:** Este
- **indirizzo:** Via Chiesa Prà, 64, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-azienda-agricola-marin-este
- **sito:** http://www.aziendaagricolamarin.it/
- **Google Maps:** https://maps.google.com/?cid=6614181634978448123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-azienda-agricola-marin-este.it.html

### 23. Bed & Breakfast Al Ponticello
- **id:** `91c1f945-db8d-4388-a4d0-eea14b3a372d`
- **source:** onboarding
- **slug:** `bed-breakfast-al-ponticello-este`
- **città:** Este
- **indirizzo:** Via Meggiaro, 19, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-ponticello-este
- **sito:** http://www.bbalponticello.it/
- **Google Maps:** https://maps.google.com/?cid=14263439014741820599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-ponticello-este.it.html

### 24. Hotel Beatrice
- **id:** `7dc32e83-c829-455e-bf27-c1076e1e9a39`
- **source:** onboarding
- **slug:** `hotel-beatrice-este`
- **città:** Este
- **indirizzo:** Viale Rimembranze, 1, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-beatrice-este
- **sito:** http://hotel-beatrice.com/
- **Google Maps:** https://maps.google.com/?cid=846736606121473348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-beatrice-este.it.html

### 25. Hotel Centrale d'Este
- **id:** `69c2411e-a447-44bf-a79c-99623da49edb`
- **source:** onboarding
- **slug:** `hotel-centrale-d-este-agugliaro`
- **città:** Este
- **indirizzo:** Piazza Beata Beatrice, 15, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-d-este-agugliaro
- **sito:** http://www.hotelcentraledeste.com/
- **Google Maps:** https://maps.google.com/?cid=1788267653788832484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-d-este-agugliaro.it.html

### 26. Hotel Il Castello Schizzerotto
- **id:** `592edabe-2479-43ff-8ac5-2ade7c3c223e`
- **source:** onboarding
- **slug:** `hotel-il-castello-schizzerotto-este`
- **città:** Este
- **indirizzo:** Via S. Girolamo, 7a, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-castello-schizzerotto-este
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17115653543504650301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-castello-schizzerotto-este.it.html

### 27. Leon d'Oro
- **id:** `0d3f2e3b-8095-460d-a5fd-81fa5fba7dcc`
- **source:** onboarding
- **slug:** `leon-d-oro-este`
- **città:** Este
- **indirizzo:** Viale Fiume, 20, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leon-d-oro-este
- **sito:** https://www.leondoroeste.it/
- **Google Maps:** https://maps.google.com/?cid=7745320715342359316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leon-d-oro-este.it.html

### 28. Tenuta Borgato Morelli
- **id:** `68134fc5-7710-4110-bc89-11f6a21a7bf0`
- **source:** onboarding
- **slug:** `tenuta-borgato-morelli-este`
- **città:** Este
- **indirizzo:** Via Bovolare, 8, 35042 Este PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-borgato-morelli-este
- **sito:** https://www.tenutaborgatomorelli.it/
- **Google Maps:** https://maps.google.com/?cid=15053631449634564762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-borgato-morelli-este.it.html

### 29. Camping Tunnel International
- **id:** `b7ac1a78-715c-4152-a19d-0fe296842179`
- **source:** onboarding
- **slug:** `camping-tunnel-international-etroubles`
- **città:** Etroubles
- **indirizzo:** Rue Chevrières, 4, 11014 Etroubles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-tunnel-international-etroubles
- **sito:** http://www.campingtunnel.it/
- **Google Maps:** https://maps.google.com/?cid=14312439366868095500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-tunnel-international-etroubles.it.html

### 30. Hôtel Beau Sejour
- **id:** `4245fd10-4f93-4632-a862-86497718a464`
- **source:** onboarding
- **slug:** `hotel-beau-sejour-etroubles`
- **città:** Etroubles
- **indirizzo:** Route Nationale du Grand Saint Bernard, 3, 11014 Etroubles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-beau-sejour-etroubles
- **sito:** http://www.beausejour.it/
- **Google Maps:** https://maps.google.com/?cid=14900444301344182882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-beau-sejour-etroubles.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
