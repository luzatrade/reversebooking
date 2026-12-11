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

## Batch 132 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Gamper Hof
- **id:** `e8a21cc5-989a-4c40-a5e5-4339c71e4dac`
- **source:** onboarding
- **slug:** `gamper-hof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Ganderbachstraße, 2, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gamper-hof-barbiano-barbian
- **sito:** http://www.gamperhof.eu/
- **Google Maps:** https://maps.google.com/?cid=1136582245560801485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gamper-hof-barbiano-barbian.it.html

### 2. Gasslitterhof
- **id:** `012f2711-7ffd-49d1-bf3a-0862188b59b4`
- **source:** onboarding
- **slug:** `gasslitterhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** 12, Barbiano, Via Barbiano, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasslitterhof-barbiano-barbian
- **sito:** https://www.gasslitterhof.it/
- **Google Maps:** https://maps.google.com/?cid=8798784966983431516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasslitterhof-barbiano-barbian.it.html

### 3. Gasthof Lamm
- **id:** `643e7f6b-b524-439e-9896-716e5370cbc1`
- **source:** onboarding
- **slug:** `gasthof-lamm-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Paese, 8, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-lamm-barbiano-barbian
- **sito:** http://www.gasthof-lamm-barbian.com/
- **Google Maps:** https://maps.google.com/?cid=257968686065735641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-lamm-barbiano-barbian.it.html

### 4. Gasthof Messnerhof
- **id:** `fbb55517-bde6-485c-8f36-1d111faf5071`
- **source:** onboarding
- **slug:** `gasthof-messnerhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Dreikirchen, 8, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-messnerhof-barbiano-barbian
- **sito:** http://www.messnerhof-dreikirchen.it/
- **Google Maps:** https://maps.google.com/?cid=6976771558716169049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-messnerhof-barbiano-barbian.it.html

### 5. Gasthof Traube
- **id:** `15d07a38-85ee-4f7a-9811-c7db5a80ba10`
- **source:** onboarding
- **slug:** `gasthof-traube-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Dorf Paese, 14, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-traube-barbiano-barbian
- **sito:** http://www.zurtraube.com/
- **Google Maps:** https://maps.google.com/?cid=7241199900053917132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-traube-barbiano-barbian.it.html

### 6. Gasthof zum Englwirt
- **id:** `908c2b2f-c06d-4fa5-a7ca-bd5ca97bdbd2`
- **source:** onboarding
- **slug:** `gasthof-zum-englwirt-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Str. Dorf, 2, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-zum-englwirt-barbiano-barbian
- **sito:** http://www.englwirt.com/
- **Google Maps:** https://maps.google.com/?cid=6908659060145772672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-zum-englwirt-barbiano-barbian.it.html

### 7. Gostnerhof
- **id:** `a68eb07a-c0f0-4e9b-9f92-93a197a33204`
- **source:** onboarding
- **slug:** `gostnerhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Barbiano, 9, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gostnerhof-barbiano-barbian
- **sito:** https://www.gostnerhof.com/
- **Google Maps:** https://maps.google.com/?cid=740057271381025645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gostnerhof-barbiano-barbian.it.html

### 8. haus urban Apartments
- **id:** `165745cd-8026-4635-80ab-102a1020bc19`
- **source:** onboarding
- **slug:** `haus-urban-apartments-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via delle Cascate, 1, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/haus-urban-apartments-barbiano-barbian
- **sito:** http://www.hausurban.it/
- **Google Maps:** https://maps.google.com/?cid=10328122089602213770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/haus-urban-apartments-barbiano-barbian.it.html

### 9. Hotel Barbianerhof
- **id:** `1288d68e-2838-4ccf-a11a-b39b9d6a2269`
- **source:** onboarding
- **slug:** `hotel-barbianerhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via dei Campi, 19, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barbianerhof-barbiano-barbian
- **sito:** https://barbianerhof.com/
- **Google Maps:** https://maps.google.com/?cid=12902534973586687523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barbianerhof-barbiano-barbian.it.html

### 10. Hotel Briol
- **id:** `1219c726-057f-4bd7-b960-a7ffd895aa3f`
- **source:** onboarding
- **slug:** `hotel-briol-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Briol, 1, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-briol-barbiano-barbian
- **sito:** http://www.briol.it/
- **Google Maps:** https://maps.google.com/?cid=7007246229542811573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-briol-barbiano-barbian.it.html

### 11. Hotel Eismacherei Rösslwirt Barbian
- **id:** `41de9696-02d6-4d9f-8eb1-6fe57100d21b`
- **source:** onboarding
- **slug:** `hotel-eismacherei-rosslwirt-barbian-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Paese, Dorf, 6, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eismacherei-rosslwirt-barbian-barbiano-barbian
- **sito:** http://www.roesslwirt.com/
- **Google Maps:** https://maps.google.com/?cid=14975599508460190651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eismacherei-rosslwirt-barbian-barbiano-barbian.it.html

### 12. Hotel Haus an der Luck
- **id:** `ca49aa5f-6f22-47e8-a360-da8fd436e544`
- **source:** onboarding
- **slug:** `hotel-haus-an-der-luck-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Rosengarten, 11, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-haus-an-der-luck-barbiano-barbian
- **sito:** https://www.hausanderluck.it/
- **Google Maps:** https://maps.google.com/?cid=5550147840036017290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-haus-an-der-luck-barbiano-barbian.it.html

### 13. Hubertusstube
- **id:** `62da1fe9-2b30-4714-bcd8-ed0981da97cc`
- **source:** onboarding
- **slug:** `hubertusstube-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** S.Katherina/ Novale, 117 A, 39040 Laion BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hubertusstube-barbiano-barbian
- **sito:** http://www.hubertus-stube.com/
- **Google Maps:** https://maps.google.com/?cid=17248982774975595954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hubertusstube-barbiano-barbian.it.html

### 14. Mair Josef
- **id:** `5be15f05-13d9-4da5-a113-94b72931ee3b`
- **source:** onboarding
- **slug:** `mair-josef-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Ganderbachstraße, Via Rio Gondo, 12, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mair-josef-barbiano-barbian
- **sito:** https://www.matronerhof.it/
- **Google Maps:** https://maps.google.com/?cid=11936023752121044961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mair-josef-barbiano-barbian.it.html

### 15. Marxhof
- **id:** `ba271488-c131-4519-a9fe-1db2aec0aef7`
- **source:** onboarding
- **slug:** `marxhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Heiliggrab, Via Barbiano, 7, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marxhof-barbiano-barbian
- **sito:** http://www.marxhof.it/
- **Google Maps:** https://maps.google.com/?cid=12919519192378815707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marxhof-barbiano-barbian.it.html

### 16. Oberpalwitterhof
- **id:** `d85cd650-c062-4d22-a057-9d25445bcb64`
- **source:** onboarding
- **slug:** `oberpalwitterhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Rosengarten, 28, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oberpalwitterhof-barbiano-barbian
- **sito:** http://www.oberpalwitterhof.com/
- **Google Maps:** https://maps.google.com/?cid=10477265107062318420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oberpalwitterhof-barbiano-barbian.it.html

### 17. Pensione Troglerhof
- **id:** `e603200b-fb2f-4dc4-a354-a3ab1f54c5fe`
- **source:** onboarding
- **slug:** `pensione-troglerhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** 39040 Laion BZ, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-troglerhof-barbiano-barbian
- **sito:** http://www.troglerhof.it/IT/Index_it.htm
- **Google Maps:** https://maps.google.com/?cid=13617154394007226660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-troglerhof-barbiano-barbian.it.html

### 18. Planatscherhof
- **id:** `6632d7fe-192e-439f-8bc5-f2de9aafd5b4`
- **source:** onboarding
- **slug:** `planatscherhof-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** 39040 Barbiano BZ, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/planatscherhof-barbiano-barbian
- **sito:** https://www.planatscherhof.it/
- **Google Maps:** https://maps.google.com/?cid=9216783656450682328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/planatscherhof-barbiano-barbian.it.html

### 19. Agriturismo Il Passo
- **id:** `6df78baf-b8c1-4b6c-8e1b-6fc6fc83c61a`
- **source:** onboarding
- **slug:** `agriturismo-il-passo-padova`
- **città:** Barbona
- **indirizzo:** V. G. Marconi, 1, 35040 Barbona PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-passo-padova
- **sito:** https://www.agriturismoilpasso.it/
- **Google Maps:** https://maps.google.com/?cid=14642915524772115995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-passo-padova.it.html

### 20. Agrodolce
- **id:** `1272778c-f8db-43b8-9a25-487a811ee0f0`
- **source:** onboarding
- **slug:** `agrodolce-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Giuseppe Garibaldi, 367, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrodolce-barcellona-pozzo-di-gotto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1570889806153062226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrodolce-barcellona-pozzo-di-gotto.it.html

### 21. B&B Via Nazionale
- **id:** `c501e8e1-cd4c-4e6d-bdc3-ade826cd0efe`
- **source:** onboarding
- **slug:** `b-b-via-nazionale-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Archi Nazionale, 16, 98044 Olivarella-Corriolo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-nazionale-barcellona-pozzo-di-gotto
- **sito:** http://bbvianazionale.it/
- **Google Maps:** https://maps.google.com/?cid=9964946889833061787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-nazionale-barcellona-pozzo-di-gotto.it.html

### 22. Bed and Breakfast Ro.Ma.
- **id:** `9f5ed831-7f8e-4f5f-9f77-0887ba708cb2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ro-ma-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Caldà, 52, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ro-ma-barcellona-pozzo-di-gotto
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?id=6086&idregione=15
- **Google Maps:** https://maps.google.com/?cid=1122007552294790488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ro-ma-barcellona-pozzo-di-gotto.it.html

### 23. Borgo San Giovanni
- **id:** `10ece55b-0e97-482c-836f-88da39fe1533`
- **source:** onboarding
- **slug:** `borgo-san-giovanni-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Strada Statale S. Antonino, 7, 98057 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-giovanni-barcellona-pozzo-di-gotto
- **sito:** https://timothyrecommends.eu/borgo-san-giovanni-italy
- **Google Maps:** https://maps.google.com/?cid=9704283932146080045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-giovanni-barcellona-pozzo-di-gotto.it.html

### 24. Cinquecento B&B
- **id:** `b9f8b680-f20b-438d-a42e-742899dc87b1`
- **source:** onboarding
- **slug:** `cinquecento-b-b-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Giosuè Carducci, 30, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cinquecento-b-b-barcellona-pozzo-di-gotto
- **sito:** http://www.tappedi5centobb.it/
- **Google Maps:** https://maps.google.com/?cid=4126130649055815706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cinquecento-b-b-barcellona-pozzo-di-gotto.it.html

### 25. Hotel Ristorante all'Antico Pozzo
- **id:** `985db57d-555c-471d-b38b-4acb7e25dd65`
- **source:** onboarding
- **slug:** `hotel-ristorante-all-antico-pozzo-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Milite Ignoto, 67, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-all-antico-pozzo-barcellona-pozzo-di-gotto
- **sito:** http://www.anticopozzocompany.it/
- **Google Maps:** https://maps.google.com/?cid=16445107894195243598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-all-antico-pozzo-barcellona-pozzo-di-gotto.it.html

### 26. I3Mori
- **id:** `03b5144f-fb5d-4a1d-bcbb-7ea684d6ca3d`
- **source:** onboarding
- **slug:** `i3mori-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Spiaggia Cantoni, N° 64, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i3mori-barcellona-pozzo-di-gotto
- **sito:** https://i3mori.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=18225864306755387475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i3mori-barcellona-pozzo-di-gotto.it.html

### 27. Idria B&B
- **id:** `fd364002-68c5-4e52-8cbf-ef900098ea54`
- **source:** onboarding
- **slug:** `idria-b-b-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Catili, 130, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idria-b-b-barcellona-pozzo-di-gotto
- **sito:** http://idriabnb.it/
- **Google Maps:** https://maps.google.com/?cid=9038328678861808756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idria-b-b-barcellona-pozzo-di-gotto.it.html

### 28. Il Casale Dei Conti B & B
- **id:** `cb83159b-1e5c-46b3-b0ba-74f021268d13`
- **source:** onboarding
- **slug:** `il-casale-dei-conti-b-b-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Giacomo Medici, 440, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-dei-conti-b-b-barcellona-pozzo-di-gotto
- **sito:** http://www.ilcasaledeiconti.com/
- **Google Maps:** https://maps.google.com/?cid=10717115498445831454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-dei-conti-b-b-barcellona-pozzo-di-gotto.it.html

### 29. La casa di Matilde Rooms di Roberta Cannarozzo
- **id:** `3c6d7e88-fb21-432a-950d-84abcaa96469`
- **source:** onboarding
- **slug:** `la-casa-di-matilde-rooms-di-roberta-cannarozzo-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via degli Studi, 46, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-matilde-rooms-di-roberta-cannarozzo-barcellona-pozzo-di-gotto
- **sito:** http://barcellona-pozzo-di-gotto.com.es/
- **Google Maps:** https://maps.google.com/?cid=9486091127611656238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-matilde-rooms-di-roberta-cannarozzo-barcellona-pozzo-di-gotto.it.html

### 30. LA FORESTERIA DI MAESTINA
- **id:** `288dca3f-4942-49aa-b8bc-85b7976bacc4`
- **source:** onboarding
- **slug:** `la-foresteria-di-maestina-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Spine Sante, 188, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-foresteria-di-maestina-barcellona-pozzo-di-gotto
- **sito:** https://www.laforesteriadimaestina.com/
- **Google Maps:** https://maps.google.com/?cid=5580570548355525232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-foresteria-di-maestina-barcellona-pozzo-di-gotto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
