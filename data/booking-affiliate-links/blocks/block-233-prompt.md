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

## Batch 233 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Azienda agrituristica "la torretta "
- **id:** `67447ad3-5c97-40e5-9dc0-27dc251842c3`
- **source:** onboarding
- **slug:** `azienda-agrituristica-la-torretta-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via, 65028 Pretara PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-la-torretta-bussi-sul-tirino
- **sito:** https://azienda-agrituristica-la-torretta.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=18252059935072709506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-la-torretta-bussi-sul-tirino.it.html

### 2. B&B Luce
- **id:** `853f048f-d582-430e-9744-df59f7b76d4f`
- **source:** onboarding
- **slug:** `b-b-luce-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via della Repubblica, 111, 65022 Bussi sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luce-bussi-sul-tirino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2437315131322515575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luce-bussi-sul-tirino.it.html

### 3. B&B Popoli Terme
- **id:** `a8d09303-9519-4b15-871c-6529c8362263`
- **source:** onboarding
- **slug:** `b-b-popoli-terme-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via Capponi, 2, 65026 Popoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-popoli-terme-bussi-sul-tirino
- **sito:** https://www.aptsitalia.it/
- **Google Maps:** https://maps.google.com/?cid=381934624529473333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-popoli-terme-bussi-sul-tirino.it.html

### 4. B&B Radici
- **id:** `229572ae-0502-4995-a322-21438caaba98`
- **source:** onboarding
- **slug:** `b-b-radici-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via Progresso, 50, 65022 Bussi sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-radici-bussi-sul-tirino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17583313474612624177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-radici-bussi-sul-tirino.it.html

### 5. B&B Tirino
- **id:** `4e7c9f5b-e2eb-40b1-8e9f-579075a3784a`
- **source:** onboarding
- **slug:** `b-b-tirino-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via della Repubblica, 126, 65022 Bussi sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tirino-bussi-sul-tirino
- **sito:** https://www.bebtirino.it/
- **Google Maps:** https://maps.google.com/?cid=13189924524412616896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tirino-bussi-sul-tirino.it.html

### 6. Baron's Estate/Tenuta del Barone
- **id:** `69c76fde-fcf7-4fe6-bbe9-591782797952`
- **source:** onboarding
- **slug:** `baron-s-estate-tenuta-del-barone-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Viale della Repubblica, 80, 65029 Torre de' Passeri PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baron-s-estate-tenuta-del-barone-bussi-sul-tirino
- **sito:** https://www.amazingabruzzotours.com/
- **Google Maps:** https://maps.google.com/?cid=2645677353439852170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baron-s-estate-tenuta-del-barone-bussi-sul-tirino.it.html

### 7. I Racconti del Fiume
- **id:** `4fdd5c34-0831-4697-ab42-c482c9321747`
- **source:** onboarding
- **slug:** `i-racconti-del-fiume-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Via della Repubblica, 190, 65022 Bussi sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-racconti-del-fiume-bussi-sul-tirino
- **sito:** http://www.iraccontidelfiume.com/
- **Google Maps:** https://maps.google.com/?cid=9029842837310488829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-racconti-del-fiume-bussi-sul-tirino.it.html

### 8. La Trita Dimore di Charme
- **id:** `366358e6-6d3c-4050-b633-26a0c2e1509b`
- **source:** onboarding
- **slug:** `la-trita-dimore-di-charme-bussi-sul-tirino`
- **città:** Bussi sul Tirino
- **indirizzo:** Piazza Commercio, 16, 65022 Bussi sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-trita-dimore-di-charme-bussi-sul-tirino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3183232946214247326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-trita-dimore-di-charme-bussi-sul-tirino.it.html

### 9. Ostello Fiume Tirino
- **id:** `4bec2664-da6d-4bb1-a315-d599b189c756`
- **source:** onboarding
- **slug:** `ostello-fiume-tirino-acciano`
- **città:** Bussi Sul Tirino
- **indirizzo:** Via Antonio Gramsci, snc, 65022 Bussi Sul Tirino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-fiume-tirino-acciano
- **sito:** https://www.ilbosso.com/
- **Google Maps:** https://maps.google.com/?cid=12082754859379118400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-fiume-tirino-acciano.it.html

### 10. Agriturismo San Salvar
- **id:** `8fc1c05b-532a-4f98-b299-bf74c585529d`
- **source:** onboarding
- **slug:** `agriturismo-san-salvar-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via S. Salvar, 33, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-salvar-bussolengo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=377285068890677940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-salvar-bussolengo.it.html

### 11. Albergo Ristorante Roma
- **id:** `1490122e-626b-4674-8ce1-d4cb0609a5b5`
- **source:** onboarding
- **slug:** `albergo-ristorante-roma-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Giacomo Matteotti, 8, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-roma-bussolengo
- **sito:** https://www.albergoromavr.it/
- **Google Maps:** https://maps.google.com/?cid=16508266256534583044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-roma-bussolengo.it.html

### 12. Albergo Trattoria Ai Perseghi
- **id:** `e8bce28e-02a2-475f-bb58-d2722c6644ae`
- **source:** onboarding
- **slug:** `albergo-trattoria-ai-perseghi-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Piazzale Vittorio Veneto, 11, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-ai-perseghi-bussolengo
- **sito:** http://www.albergoaiperseghi.it/
- **Google Maps:** https://maps.google.com/?cid=8220824776335628979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-ai-perseghi-bussolengo.it.html

### 13. B&B Girelli Sorelle - Bed and Breakfast Bussolengo
- **id:** `9f085e94-4e73-4adb-92a7-aa9cbe8ff283`
- **source:** onboarding
- **slug:** `b-b-girelli-sorelle-bed-and-breakfast-bussolengo-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Località Zamboni, 120, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-girelli-sorelle-bed-and-breakfast-bussolengo-bussolengo
- **sito:** https://www.girellisorelle.it/?utm_source=GoogleMyBusiness&utm_medium=organic&utm_campaign=sito_web
- **Google Maps:** https://maps.google.com/?cid=12335964125315590950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-girelli-sorelle-bed-and-breakfast-bussolengo-bussolengo.it.html

### 14. B&B Milù
- **id:** `5b774f6a-fd2b-4c33-8000-04eb27ae63ba`
- **source:** onboarding
- **slug:** `b-b-milu-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Rovereto, 12, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-milu-bussolengo
- **sito:** https://beb.it/milubussolengo
- **Google Maps:** https://maps.google.com/?cid=7728393597874420884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-milu-bussolengo.it.html

### 15. B&B Santa Lucia
- **id:** `93ff8fff-5478-47ad-9241-30424b609a2b`
- **source:** onboarding
- **slug:** `b-b-santa-lucia-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Chiesa Vecchia, 7A, 37026 Santa Lucia VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-lucia-bussolengo
- **sito:** http://www.alloggiosantalucia.it/
- **Google Maps:** https://maps.google.com/?cid=2923182945844311233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-lucia-bussolengo.it.html

### 16. Casa Citella "Alloggio Turistico" - 37012 Bussolengo Verona
- **id:** `b6359f53-7ce7-4502-88c2-d8bd52be9203`
- **source:** onboarding
- **slug:** `casa-citella-alloggio-turistico-37012-bussolengo-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Rivendicato, Via Citella, 19, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-citella-alloggio-turistico-37012-bussolengo-bussolengo
- **sito:** http://www.casacitella.it/
- **Google Maps:** https://maps.google.com/?cid=17702729114945649535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-citella-alloggio-turistico-37012-bussolengo-bussolengo.it.html

### 17. Del Falco Agricamp
- **id:** `bbef0c85-f9a1-4472-ba6d-2a53e74eebe1`
- **source:** onboarding
- **slug:** `del-falco-agricamp-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via delle Penezie, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/del-falco-agricamp-bussolengo
- **sito:** https://www.delfalcoagricamp.com/
- **Google Maps:** https://maps.google.com/?cid=3478004118152177577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/del-falco-agricamp-bussolengo.it.html

### 18. Hotel Centro Turistico Gardesano
- **id:** `be0f7857-6141-48bc-b9be-02c6e29a721b`
- **source:** onboarding
- **slug:** `hotel-centro-turistico-gardesano-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Pastrengo, 69, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centro-turistico-gardesano-bussolengo
- **sito:** http://www.hotelgardesano.it/
- **Google Maps:** https://maps.google.com/?cid=5122820831742853148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centro-turistico-gardesano-bussolengo.it.html

### 19. Hotel Krystal
- **id:** `223b6b9e-4685-4350-b219-d69001c5350a`
- **source:** onboarding
- **slug:** `hotel-krystal-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Dante Alighieri, 8, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-krystal-bussolengo
- **sito:** https://www.hotelkrystal.com/
- **Google Maps:** https://maps.google.com/?cid=9512333826477382630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-krystal-bussolengo.it.html

### 20. Hotel Saccardi & SPA - Adult Only
- **id:** `07a0d1a2-f712-4f94-b239-f931842e5a5c`
- **source:** onboarding
- **slug:** `hotel-saccardi-spa-adult-only-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Ciro Ferrari, 08, 37066 Caselle VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saccardi-spa-adult-only-bussolengo
- **sito:** http://www.hotelsaccardi.it/
- **Google Maps:** https://maps.google.com/?cid=8765572313666190980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saccardi-spa-adult-only-bussolengo.it.html

### 21. Hotel Veronesi La Torre
- **id:** `7c59e87a-3a9c-48cb-a8ea-7ac77fb428fc`
- **source:** onboarding
- **slug:** `hotel-veronesi-la-torre-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Monte Baldo, 22, 37062 Dossobuono VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-veronesi-la-torre-bussolengo
- **sito:** https://www.hotelveronesilatorre.it/
- **Google Maps:** https://maps.google.com/?cid=15890229024969350664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-veronesi-la-torre-bussolengo.it.html

### 22. Le Colline del Garda
- **id:** `42b7c7cc-7037-4802-86fd-98d747c3e65a`
- **source:** onboarding
- **slug:** `le-colline-del-garda-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Pastrengo, 85, 37012 Torcolo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colline-del-garda-bussolengo
- **sito:** http://le-colline-del.com.es/
- **Google Maps:** https://maps.google.com/?cid=2234033802901504520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colline-del-garda-bussolengo.it.html

### 23. Montresor Hotel Tower
- **id:** `32404210-e10f-4b1b-89f7-695f99206358`
- **source:** onboarding
- **slug:** `montresor-hotel-tower-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via A. Mantegna, 30, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montresor-hotel-tower-bussolengo
- **sito:** http://www.montresor-tower.com/
- **Google Maps:** https://maps.google.com/?cid=12078403344034037502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montresor-hotel-tower-bussolengo.it.html

### 24. Residence Ca di Capri
- **id:** `785befbe-f3c1-45af-98ad-3b47fcad171e`
- **source:** onboarding
- **slug:** `residence-ca-di-capri-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Località Ca' di Capri, 100, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-ca-di-capri-bussolengo
- **sito:** http://www.residencecadicapri.it/
- **Google Maps:** https://maps.google.com/?cid=3872867917694714999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-ca-di-capri-bussolengo.it.html

### 25. Residenza Agnello D'Oro
- **id:** `6ac43b22-75c4-4248-9f74-3fce50686d6f`
- **source:** onboarding
- **slug:** `residenza-agnello-d-oro-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Piorta, 8, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-agnello-d-oro-bussolengo
- **sito:** https://residenzagnellodoro.it/
- **Google Maps:** https://maps.google.com/?cid=7581488179582308177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-agnello-d-oro-bussolengo.it.html

### 26. Ristorante Pizzeria Cozzeria Hotel Moro Freoni
- **id:** `42687ff9-29e9-49db-aeef-b68355315b6e`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-cozzeria-hotel-moro-freoni-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Via Nazionale del Brennero, 31, 37029 San Pietro in Cariano VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-cozzeria-hotel-moro-freoni-bussolengo
- **sito:** https://morofreoni.it/
- **Google Maps:** https://maps.google.com/?cid=3279937124760241443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-cozzeria-hotel-moro-freoni-bussolengo.it.html

### 27. VeronaLago B&B Accessibile
- **id:** `4a40cfda-4d65-48ae-bcbd-bed71614e01b`
- **source:** onboarding
- **slug:** `veronalago-b-b-accessibile-bussolengo`
- **città:** Bussolengo
- **indirizzo:** Vicolo Murici, 1C, 37012 Bussolengo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veronalago-b-b-accessibile-bussolengo
- **sito:** http://www.veronalagobnb.it/
- **Google Maps:** https://maps.google.com/?cid=5626148689648807432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veronalago-b-b-accessibile-bussolengo.it.html

### 28. B&B Giardino dei Merli
- **id:** `60420e73-3cc9-4458-8df6-cfea6fe05710`
- **source:** onboarding
- **slug:** `b-b-giardino-dei-merli-bussoleno`
- **città:** Bussoleno
- **indirizzo:** Via Guglielmo Marconi, 1, 10053 Bussoleno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giardino-dei-merli-bussoleno
- **sito:** https://alisastraveltips.com/il-giardino-dei-merli-italy
- **Google Maps:** https://maps.google.com/?cid=781485757494644130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giardino-dei-merli-bussoleno.it.html

### 29. B&B MariAldo
- **id:** `10b5958e-c597-4a3d-8d45-6a880766c32d`
- **source:** onboarding
- **slug:** `b-b-marialdo-bussoleno`
- **città:** Bussoleno
- **indirizzo:** Via Giuseppe Garibaldi, 3A, 10053 Bussoleno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marialdo-bussoleno
- **sito:** http://www.marialdo.it/
- **Google Maps:** https://maps.google.com/?cid=17564209247097305740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marialdo-bussoleno.it.html

### 30. Hotel Isolabella
- **id:** `0961f30d-f5c6-4cb1-93d8-96522b5c09b1`
- **source:** onboarding
- **slug:** `hotel-isolabella-bussoleno`
- **città:** Bussoleno
- **indirizzo:** S.da Susa, 13, 10053 Bussoleno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-isolabella-bussoleno
- **sito:** http://albergo-hotel-isolabella.org.es/
- **Google Maps:** https://maps.google.com/?cid=13475576586506476399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-isolabella-bussoleno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
