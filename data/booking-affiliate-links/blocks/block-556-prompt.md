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

## Batch 556 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Baiardo
- **id:** `cab61267-d2f5-4d46-90bb-7d734c22a380`
- **source:** onboarding
- **slug:** `hotel-baiardo-romagnano-sesia`
- **città:** Romagnano Sesia
- **indirizzo:** Via Novara, 337, 28078 Romagnano Sesia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baiardo-romagnano-sesia
- **sito:** http://www.hotelbaiardo.it/
- **Google Maps:** https://maps.google.com/?cid=7846665998977649836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baiardo-romagnano-sesia.it.html

### 2. Hotel Gardenia
- **id:** `5d1a262b-78ba-4db3-96bc-e69c4101a252`
- **source:** onboarding
- **slug:** `hotel-gardenia-romano-canavese`
- **città:** Romano Canavese
- **indirizzo:** Regione Poarello, 11, 10090 Romano Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardenia-romano-canavese
- **sito:** http://www.hgardenia.com/
- **Google Maps:** https://maps.google.com/?cid=5195669249280763682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardenia-romano-canavese.it.html

### 3. Sina Villa Matilde
- **id:** `cee411e5-962e-4835-82f6-bb277b1d3cc3`
- **source:** onboarding
- **slug:** `sina-villa-matilde-romano-canavese`
- **città:** Romano Canavese
- **indirizzo:** Viale Marconi, 29, 10090 Romano Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sina-villa-matilde-romano-canavese
- **sito:** https://www.sinahotels.com/en/h/sina-villa-matilde-turin/?utm_source=google&utm_medium=local&utm_campaign=glocal
- **Google Maps:** https://maps.google.com/?cid=1000589081500290013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sina-villa-matilde-romano-canavese.it.html

### 4. Hotel Cubamia
- **id:** `1b811c6f-f593-459a-b3ae-7ed18a4a5cc4`
- **source:** onboarding
- **slug:** `hotel-cubamia-romano-d-ezzelino`
- **città:** Romano d'Ezzelino
- **indirizzo:** Via Meneghetti, 5, 36060 Romano d'Ezzelino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cubamia-romano-d-ezzelino
- **sito:** https://resvit.cyou/cubamia-villa-5s4oim
- **Google Maps:** https://maps.google.com/?cid=12141545415867033958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cubamia-romano-d-ezzelino.it.html

### 5. Le Betulle B&B
- **id:** `f66cfb92-aa36-4287-8235-1610260302b2`
- **source:** onboarding
- **slug:** `le-betulle-b-b-romano-d-ezzelino`
- **città:** Romano d'Ezzelino
- **indirizzo:** Via Alberico da Romano, 27, 36060 Romano d'Ezzelino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-betulle-b-b-romano-d-ezzelino
- **sito:** https://beb.it/lebetulle
- **Google Maps:** https://maps.google.com/?cid=11451270132490356265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-betulle-b-b-romano-d-ezzelino.it.html

### 6. Le Fate Corbezzole
- **id:** `bc6b0d40-cf31-4be1-ac6c-3506fa11237c`
- **source:** onboarding
- **slug:** `le-fate-corbezzole-borso-del-grappa`
- **città:** Romano d'Ezzelino
- **indirizzo:** Via Marze, 18/A, 36060 Romano d'Ezzelino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fate-corbezzole-borso-del-grappa
- **sito:** http://www.corbezzole.it/
- **Google Maps:** https://maps.google.com/?cid=13481062869351110354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fate-corbezzole-borso-del-grappa.it.html

### 7. La Quiete Resort
- **id:** `2a9a76b3-0c2d-46e5-91a0-9848b446e85e`
- **source:** onboarding
- **slug:** `la-quiete-resort-romeno`
- **città:** Romeno
- **indirizzo:** Via Guglielmo Marconi, 12, 38010 Romeno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quiete-resort-romeno
- **sito:** https://www.laquieteresort.it/
- **Google Maps:** https://maps.google.com/?cid=1314801071334800012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quiete-resort-romeno.it.html

### 8. VILLA NUOVA
- **id:** `b1e7b788-b2a1-49de-ab1c-15d2d155eac9`
- **source:** onboarding
- **slug:** `villa-nuova-romeno`
- **città:** Romeno
- **indirizzo:** Via Mario Zucali, 37, 38010 Romeno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nuova-romeno
- **sito:** https://www.villanuova.it/
- **Google Maps:** https://maps.google.com/?cid=13256659081211961033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nuova-romeno.it.html

### 9. VILLA NUOVA - Hotel - Ristorante & Pizzeria
- **id:** `ae8f881d-2770-4fe7-a68b-3d0fe546203a`
- **source:** onboarding
- **slug:** `villa-nuova-hotel-ristorante-pizzeria-romeno`
- **città:** Romeno
- **indirizzo:** Via Mario Zucali, 37, 38010 Romeno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nuova-hotel-ristorante-pizzeria-romeno
- **sito:** http://www.villanuova.it/
- **Google Maps:** https://maps.google.com/?cid=10035286555482452953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nuova-hotel-ristorante-pizzeria-romeno.it.html

### 10. Hotel Continental
- **id:** `2e6c273c-1f73-4191-ae85-93fc7b7a5a20`
- **source:** onboarding
- **slug:** `hotel-continental-roncadelle`
- **città:** Roncadelle
- **indirizzo:** Via Martiri della Libertà, 267, 25030 Roncadelle BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-roncadelle
- **sito:** http://www.continentalbrescia.com/
- **Google Maps:** https://maps.google.com/?cid=908378659520561554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-roncadelle.it.html

### 11. Coronata Haus B&B - Ristorante Pranzo
- **id:** `db54ccf7-6392-4ff6-98a3-4b584d960bb9`
- **source:** onboarding
- **slug:** `coronata-haus-b-b-ristorante-pranzo-roncegno-terme`
- **città:** Roncegno Terme
- **indirizzo:** Loc. Maso Vazzena, 38050 Roncegno Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/coronata-haus-b-b-ristorante-pranzo-roncegno-terme
- **sito:** http://www.coronatahaus.it/
- **Google Maps:** https://maps.google.com/?cid=8745510887040857505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/coronata-haus-b-b-ristorante-pranzo-roncegno-terme.it.html

### 12. Hotel Major
- **id:** `dd32bfcb-dfef-4ebc-b87a-ce376d30c226`
- **source:** onboarding
- **slug:** `hotel-major-aiello-del-friuli`
- **città:** Ronchi dei Legionari
- **indirizzo:** Via Pietro Micca, 19, 34077 Ronchi dei Legionari GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-major-aiello-del-friuli
- **sito:** http://www.hotel-major.com/
- **Google Maps:** https://maps.google.com/?cid=8840005375019055709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-major-aiello-del-friuli.it.html

### 13. B&B La Finestra sul Lago
- **id:** `9c7141a5-2e88-4834-b5e6-8a54bc517880`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sul-lago-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Strada Provinciale, Valle di Vico, n. 2, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sul-lago-ronciglione
- **sito:** https://b-b-la-finestra-sul-lago.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=9307983691201104774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sul-lago-ronciglione.it.html

### 14. B&b Villa tessa
- **id:** `036ff1b1-3e37-48bc-8eb2-06764521a2b5`
- **source:** onboarding
- **slug:** `b-b-villa-tessa-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Via IV Novembre, 20, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-tessa-ronciglione
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15435677903828150540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-tessa-ronciglione.it.html

### 15. Casale Fedele Bed and Breakfast
- **id:** `a59925e4-d994-4e67-a33f-94f055ccd2d5`
- **source:** onboarding
- **slug:** `casale-fedele-bed-and-breakfast-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Str. S. Giovanni, 6, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-fedele-bed-and-breakfast-ronciglione
- **sito:** http://www.casalefedele.it/
- **Google Maps:** https://maps.google.com/?cid=10232012378601989047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-fedele-bed-and-breakfast-ronciglione.it.html

### 16. La Canonica - Country House Anna Fendi
- **id:** `4120a824-6079-48fb-857b-7861b993fd37`
- **source:** onboarding
- **slug:** `la-canonica-country-house-anna-fendi-ronciglione`
- **città:** Ronciglione
- **indirizzo:** 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-canonica-country-house-anna-fendi-ronciglione
- **sito:** https://www.lacanonicadeifiori.eu/
- **Google Maps:** https://maps.google.com/?cid=5361266613734985220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-canonica-country-house-anna-fendi-ronciglione.it.html

### 17. Le casette del Borgo Antico
- **id:** `9d5e4fc3-281e-49cc-9f0e-787c3175ac2a`
- **source:** onboarding
- **slug:** `le-casette-del-borgo-antico-ronciglione`
- **città:** Ronciglione
- **indirizzo:** V. del Lavatoio, n° 15, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-casette-del-borgo-antico-ronciglione
- **sito:** http://www.lecasettedelborgoantico.it/
- **Google Maps:** https://maps.google.com/?cid=2169083865502857106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-casette-del-borgo-antico-ronciglione.it.html

### 18. Nostra Signora del lago
- **id:** `9b4fd46c-489d-40c0-ad5f-59fcbae33ce1`
- **source:** onboarding
- **slug:** `nostra-signora-del-lago-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Via dei Faggi, 22, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nostra-signora-del-lago-ronciglione
- **sito:** http://www.nostrasignoradellago.it/
- **Google Maps:** https://maps.google.com/?cid=7444056140548383517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nostra-signora-del-lago-ronciglione.it.html

### 19. Relais Sans Souci and Spa
- **id:** `837578c4-1848-428a-bc9c-0842569b8e8a`
- **source:** onboarding
- **slug:** `relais-sans-souci-and-spa-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Via dei Noccioleti, 18, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-sans-souci-and-spa-ronciglione
- **sito:** https://www.relaissanssoucis.it/
- **Google Maps:** https://maps.google.com/?cid=17109003687878435727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-sans-souci-and-spa-ronciglione.it.html

### 20. Residenza Principe di Piemonte
- **id:** `f30decbf-aed6-4912-afb5-4fc66d5e27ef`
- **source:** onboarding
- **slug:** `residenza-principe-di-piemonte-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Piazza Principe di Piemonte, 3A, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-principe-di-piemonte-ronciglione
- **sito:** https://www.residenzaprincipedipiemonte.it/
- **Google Maps:** https://maps.google.com/?cid=15324316099139099980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-principe-di-piemonte-ronciglione.it.html

### 21. RIO VICANO Residence Hotel
- **id:** `33f5defc-c695-404d-b2b9-e9ad9b1e8553`
- **source:** onboarding
- **slug:** `rio-vicano-residence-hotel-ronciglione`
- **città:** Ronciglione
- **indirizzo:** Via Cassia Cimina, km 19, 100 - civico, 1084, 01037 Ronciglione VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rio-vicano-residence-hotel-ronciglione
- **sito:** http://www.riovicano.com/
- **Google Maps:** https://maps.google.com/?cid=8466103062400834172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rio-vicano-residence-hotel-ronciglione.it.html

### 22. B&B da Natallia
- **id:** `1caa414c-f824-4141-8053-078a19ab1420`
- **source:** onboarding
- **slug:** `b-b-da-natallia-ronco-all-adige`
- **città:** Ronco all'Adige
- **indirizzo:** Via I. Forante, 39, 37055 Ronco all'Adige VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-natallia-ronco-all-adige
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3287753271795665242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-natallia-ronco-all-adige.it.html

### 23. Hotel Tolin
- **id:** `09037d02-dd27-4c55-92e9-89cc22055abb`
- **source:** onboarding
- **slug:** `hotel-tolin-ronco-all-adige`
- **città:** Ronco All'Adige
- **indirizzo:** Via XX Settembre, 37055 Ronco All'Adige VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tolin-ronco-all-adige
- **sito:** http://www.albergotolin.it/
- **Google Maps:** https://maps.google.com/?cid=5788915379090859491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tolin-ronco-all-adige.it.html

### 24. Le Tre Stelle
- **id:** `ad0a910d-fc72-46fe-b39e-70c8871ac581`
- **source:** onboarding
- **slug:** `le-tre-stelle-ronco-all-adige`
- **città:** Ronco All'Adige
- **indirizzo:** Via Saletto, 50, 37055 Ronco All'Adige VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-stelle-ronco-all-adige
- **sito:** https://recommendedbydavid.com/le-tre-stelle-ronco-all-39-adige-italy
- **Google Maps:** https://maps.google.com/?cid=7859882338270245859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-stelle-ronco-all-adige.it.html

### 25. Locanda della Luna
- **id:** `a17bf2ae-e463-4b7b-a506-e853e75ffcbf`
- **source:** onboarding
- **slug:** `locanda-della-luna-ronco-canavese`
- **città:** Ronco Canavese
- **indirizzo:** Via Alpetta, 10080 Ronco Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-luna-ronco-canavese
- **sito:** https://locandaluna.com/
- **Google Maps:** https://maps.google.com/?cid=16343642179019274347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-luna-ronco-canavese.it.html

### 26. Orobie Alps Resort
- **id:** `7c6c1b1a-0797-4c16-830b-900eb5febcd1`
- **source:** onboarding
- **slug:** `orobie-alps-resort-roncobello`
- **città:** Roncobello
- **indirizzo:** Via Monica, 70, 24010 Roncobello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orobie-alps-resort-roncobello
- **sito:** http://www.orobiealpsresort.com/
- **Google Maps:** https://maps.google.com/?cid=5561211841812053545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orobie-alps-resort-roncobello.it.html

### 27. B&B Oltre Il Bosco
- **id:** `f5b3c3ac-05cf-4fd0-b4ed-121ed68da5f2`
- **source:** onboarding
- **slug:** `b-b-oltre-il-bosco-roncola`
- **città:** Roncola
- **indirizzo:** Via Ca' Moschè, 20, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oltre-il-bosco-roncola
- **sito:** http://www.oltreilbosco.com/
- **Google Maps:** https://maps.google.com/?cid=5047286142795589715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oltre-il-bosco-roncola.it.html

### 28. Cà Baetti L’antica Corte Foresteria
- **id:** `3ab77cb1-49ec-4108-aa83-9ce14e54e965`
- **source:** onboarding
- **slug:** `ca-baetti-l-antica-corte-foresteria-roncola`
- **città:** Roncola
- **indirizzo:** Via Ca' Baetti, 8, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-baetti-l-antica-corte-foresteria-roncola
- **sito:** http://www.roncolabeb.it/
- **Google Maps:** https://maps.google.com/?cid=9051728789359445763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-baetti-l-antica-corte-foresteria-roncola.it.html

### 29. Hotel Aurora
- **id:** `82ddf947-b9ea-4dcb-aa20-178f16a4152c`
- **source:** onboarding
- **slug:** `hotel-aurora-roncola`
- **città:** Roncola
- **indirizzo:** Piazza Guglielmo Marconi, 7, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-roncola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6229459841748646886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-roncola.it.html

### 30. Hotel Mazzoleni
- **id:** `7595be1f-1987-4d9c-b6a8-9bb5619158c7`
- **source:** onboarding
- **slug:** `hotel-mazzoleni-roncola`
- **città:** Roncola
- **indirizzo:** Piazza Guglielmo Marconi, 5, 24030 Roncola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mazzoleni-roncola
- **sito:** http://www.hotelmazzoleni.it/
- **Google Maps:** https://maps.google.com/?cid=10252612426939055512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mazzoleni-roncola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
