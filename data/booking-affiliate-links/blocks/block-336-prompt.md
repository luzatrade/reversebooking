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

## Batch 336 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Spazio Natura
- **id:** `a3b59c37-3c73-45ec-a7a2-be7d9f1917ed`
- **source:** onboarding
- **slug:** `spazio-natura-castelmezzano`
- **città:** Castelmezzano
- **indirizzo:** C/Da Arioso, 31, 85010 Castelmezzano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spazio-natura-castelmezzano
- **sito:** http://castelmezzano.com.es/
- **Google Maps:** https://maps.google.com/?cid=3043743853997178839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spazio-natura-castelmezzano.it.html

### 2. Al Borgo Medievale
- **id:** `ec9f8a63-89f0-464b-874d-bb4c3ab3f473`
- **source:** onboarding
- **slug:** `al-borgo-medievale-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Fortuna, 4, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-borgo-medievale-castelmola
- **sito:** https://alborgomedievale.com/
- **Google Maps:** https://maps.google.com/?cid=9302490641724334089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-borgo-medievale-castelmola.it.html

### 3. B&B Casa Bellavista
- **id:** `ed15bec6-75a8-4d37-b3c7-644272bfb7de`
- **source:** onboarding
- **slug:** `b-b-casa-bellavista-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Tutti I Santi, 43, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-bellavista-castelmola
- **sito:** https://bbcasabellavista.com/
- **Google Maps:** https://maps.google.com/?cid=7353007046071597043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-bellavista-castelmola.it.html

### 4. Casa Blandano B&B
- **id:** `a8b71930-e4c8-42e2-ba83-8038a0fa14f3`
- **source:** onboarding
- **slug:** `casa-blandano-b-b-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Papa Pio IX, 27, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-blandano-b-b-castelmola
- **sito:** http://www.casablandano.com/
- **Google Maps:** https://maps.google.com/?cid=7063033538760856477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-blandano-b-b-castelmola.it.html

### 5. Casa vacanze Giorgina
- **id:** `40f4113e-cf6c-4ebd-90eb-3b314a135be1`
- **source:** onboarding
- **slug:** `casa-vacanze-giorgina-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Medaglia d'Oro Calabrò Giovanni, 5, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-giorgina-castelmola
- **sito:** https://www.bella-sicilia.it/casa-giorgina/
- **Google Maps:** https://maps.google.com/?cid=1444707841259492284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-giorgina-castelmola.it.html

### 6. Hotel Panorama di Sicilia
- **id:** `5ec9cc9a-48e8-4474-8531-d4edf39a727b`
- **source:** onboarding
- **slug:** `hotel-panorama-di-sicilia-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Alcide de Gasperi, 44, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-di-sicilia-castelmola
- **sito:** https://www.hotelpanoramadisicilia.com/
- **Google Maps:** https://maps.google.com/?cid=12682346580184244080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-di-sicilia-castelmola.it.html

### 7. Hotel Villa Sonia
- **id:** `490ddc64-7870-4364-b3f3-82c8295eea09`
- **source:** onboarding
- **slug:** `hotel-villa-sonia-castelmola`
- **città:** Castelmola
- **indirizzo:** Via Porta Mola, 9, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-sonia-castelmola
- **sito:** http://www.hotelvillasonia.com/
- **Google Maps:** https://maps.google.com/?cid=3652066555419832723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-sonia-castelmola.it.html

### 8. Villa Regina Castelmola
- **id:** `f002fa2c-2bec-40d1-9639-9a5d7c914b0c`
- **source:** onboarding
- **slug:** `villa-regina-castelmola-castelmola`
- **città:** Castelmola
- **indirizzo:** Via San Giorgio, 98030 Castelmola ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-regina-castelmola-castelmola
- **sito:** https://www.camerevillareginataormina.com/
- **Google Maps:** https://maps.google.com/?cid=6193734613289436795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-regina-castelmola-castelmola.it.html

### 9. La Luce della Luna
- **id:** `8fb5797c-a6a2-47ac-8bd6-e80f0c6371b1`
- **source:** onboarding
- **slug:** `la-luce-della-luna-castelnovo-bariano`
- **città:** Castelnovo Bariano
- **indirizzo:** Via Spinea, 996, 45030 Castelnovo Bariano RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luce-della-luna-castelnovo-bariano
- **sito:** http://la-luce-della-luna.com.es//
- **Google Maps:** https://maps.google.com/?cid=15114758060673533059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luce-della-luna-castelnovo-bariano.it.html

### 10. Agriturismo La Terrazza su Farfa
- **id:** `a15a85b2-51a6-4bdc-b4eb-48e8449b0b29`
- **source:** onboarding
- **slug:** `agriturismo-la-terrazza-su-farfa-ascrea`
- **città:** Castelnuovo
- **indirizzo:** Via San Filippo, 27, 02031 Castelnuovo di Farfa RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-terrazza-su-farfa-ascrea
- **sito:** https://laterrazzasufarfa.com/
- **Google Maps:** https://maps.google.com/?cid=12524484126549068134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-terrazza-su-farfa-ascrea.it.html

### 11. Agriturismo Valle Siriaca
- **id:** `1ef23ea9-0735-474a-9fdb-ac558500a160`
- **source:** onboarding
- **slug:** `agriturismo-valle-siriaca-capena`
- **città:** Castelnuovo
- **indirizzo:** Via di Vallelunga, 49, 00060 Castelnuovo di Porto RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-siriaca-capena
- **sito:** https://www.vallesiriaca.it/
- **Google Maps:** https://maps.google.com/?cid=13718157717627827417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-siriaca-capena.it.html

### 12. Azienda Agrituristica Ai Gradoni
- **id:** `3e9717a4-4aad-470e-a39e-67a643ee93d5`
- **source:** onboarding
- **slug:** `azienda-agrituristica-ai-gradoni-agugliaro`
- **città:** Castelnuovo
- **indirizzo:** Via Castelnuovo, 19, 35037 Castelnuovo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-ai-gradoni-agugliaro
- **sito:** https://ai-gradoni.com.es/
- **Google Maps:** https://maps.google.com/?cid=206249545107078405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-ai-gradoni-agugliaro.it.html

### 13. Francalancia Country Resort
- **id:** `0e475f5b-d192-4dba-8d59-0b3dbe63202b`
- **source:** onboarding
- **slug:** `francalancia-country-resort-calcata`
- **città:** Castelnuovo
- **indirizzo:** Via Pian Braccone, 8, 00060 Castelnuovo di Porto RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/francalancia-country-resort-calcata
- **sito:** https://www.francalanciaresort.com/
- **Google Maps:** https://maps.google.com/?cid=13857041074540593129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/francalancia-country-resort-calcata.it.html

### 14. Hotel Ristorante La Lanterna
- **id:** `fce287e0-c501-44d4-b567-9a086b3cab2f`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-lanterna-barga`
- **città:** Castelnuovo
- **indirizzo:** Località alle Monache, 300, 55032 Castelnuovo di Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-lanterna-barga
- **sito:** http://www.lalanterna.eu/
- **Google Maps:** https://maps.google.com/?cid=18056194895313690484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-lanterna-barga.it.html

### 15. Hotel The Marquee
- **id:** `4d26752d-8258-41d5-b37c-e4a719a5c7ce`
- **source:** onboarding
- **slug:** `hotel-the-marquee-barga`
- **città:** Castelnuovo
- **indirizzo:** Via Provinciale, 14, 55032 Castelnuovo di Garfagnana LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-the-marquee-barga
- **sito:** http://www.themarquee.it/
- **Google Maps:** https://maps.google.com/?cid=7775745164652683359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-the-marquee-barga.it.html

### 16. Locanda Belvedere da Stefano
- **id:** `3ef5194e-0906-443e-bf85-f28e1b8e1cbe`
- **source:** onboarding
- **slug:** `locanda-belvedere-da-stefano-acquafondata`
- **città:** Castelnuovo
- **indirizzo:** Località Pratola snc in frazione, 86070 Castelnuovo Al Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-belvedere-da-stefano-acquafondata
- **sito:** http://www.locandabelvedere.eu/
- **Google Maps:** https://maps.google.com/?cid=8905919729175676000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-belvedere-da-stefano-acquafondata.it.html

### 17. B&B Casa Allineri
- **id:** `d6b48025-c7c0-4098-9973-65ac3f539994`
- **source:** onboarding
- **slug:** `b-b-casa-allineri-castelnuovo-belbo`
- **città:** Castelnuovo Belbo
- **indirizzo:** Via Giovanni Maraldi, 37, 14043 Castelnuovo Belbo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-allineri-castelnuovo-belbo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7136233315450657365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-allineri-castelnuovo-belbo.it.html

### 18. Cascina REGGIO
- **id:** `2ee066bb-0d60-4dea-9dfc-c4e7301d0f86`
- **source:** onboarding
- **slug:** `cascina-reggio-castelnuovo-calcea`
- **città:** Castelnuovo Calcea
- **indirizzo:** Via Momparone, 2/B, 14040 Castelnuovo Calcea AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-reggio-castelnuovo-calcea
- **sito:** https://www.cascinareggio.it/
- **Google Maps:** https://maps.google.com/?cid=384991688615580137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-reggio-castelnuovo-calcea.it.html

### 19. Kairos Garda Hotel
- **id:** `f44599d8-a0b9-4c6b-b560-c819f10bbb80`
- **source:** onboarding
- **slug:** `kairos-garda-hotel-castelnuovo-del-garda`
- **città:** Castelnuovo del Garda
- **indirizzo:** Via XXV Aprile, 36, 37014 Castelnuovo del Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kairos-garda-hotel-castelnuovo-del-garda
- **sito:** https://www.kairosgardahotel.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=4050648166022384816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kairos-garda-hotel-castelnuovo-del-garda.it.html

### 20. AGORA' CASTELNUOVO DELLA DAUNIA
- **id:** `4501963f-4bf4-4ee8-9437-3ea3007bf5f4`
- **source:** onboarding
- **slug:** `agora-castelnuovo-della-daunia-castelnuovo-della-daunia`
- **città:** Castelnuovo della Daunia
- **indirizzo:** Piazza Plebiscito, 37, 71034 Castelnuovo della Daunia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agora-castelnuovo-della-daunia-castelnuovo-della-daunia
- **sito:** http://agora-castelnuovo-della-daunia.com.es/
- **Google Maps:** https://maps.google.com/?cid=136449113901407181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agora-castelnuovo-della-daunia-castelnuovo-della-daunia.it.html

### 21. Albergo Ristorante Ciocca
- **id:** `3d7ac3ec-f621-4c0d-b8ad-dcce6b76e53f`
- **source:** onboarding
- **slug:** `albergo-ristorante-ciocca-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Piazza Dante, 10, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ciocca-castelnuovo-don-bosco
- **sito:** http://www.albergociocca.it/
- **Google Maps:** https://maps.google.com/?cid=11048564546812471318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ciocca-castelnuovo-don-bosco.it.html

### 22. B&B Fairy Castle
- **id:** `32a22474-f76d-477e-bb6f-3c1d4f417e7c`
- **source:** onboarding
- **slug:** `b-b-fairy-castle-arignano`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Via Pescarmona, 16, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fairy-castle-arignano
- **sito:** https://www.fairycastle.it/
- **Google Maps:** https://maps.google.com/?cid=6556939485808749167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fairy-castle-arignano.it.html

### 23. B&B Il Vecchio Pero
- **id:** `0c6dff26-ab90-4f09-be61-285e9971c701`
- **source:** onboarding
- **slug:** `b-b-il-vecchio-pero-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Frazione Morialdo, 21, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vecchio-pero-castelnuovo-don-bosco
- **sito:** https://www.ilvecchiopero.it/
- **Google Maps:** https://maps.google.com/?cid=7836643786216197063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vecchio-pero-castelnuovo-don-bosco.it.html

### 24. C'era una volta
- **id:** `7a8c1f15-4d8a-465b-a9cd-6143d9b3cc94`
- **source:** onboarding
- **slug:** `c-era-una-volta-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Frazione Nevissano, 8, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-era-una-volta-castelnuovo-don-bosco
- **sito:** https://ceraunavolta-casa.it/
- **Google Maps:** https://maps.google.com/?cid=2584436127030593916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-era-una-volta-castelnuovo-don-bosco.it.html

### 25. Cascina Barosca
- **id:** `03bb0fbe-45cc-4056-ad82-f0147d41db6b`
- **source:** onboarding
- **slug:** `cascina-barosca-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Frazione Morialdo, 45, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-barosca-castelnuovo-don-bosco
- **sito:** https://www.cascinabarosca.com/
- **Google Maps:** https://maps.google.com/?cid=5259921045346589123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-barosca-castelnuovo-don-bosco.it.html

### 26. La Volpe tra le Vigne
- **id:** `06de7ed8-380d-4d25-873f-1b02c7d972ec`
- **source:** onboarding
- **slug:** `la-volpe-tra-le-vigne-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Cascine Vironi, 29, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-volpe-tra-le-vigne-castelnuovo-don-bosco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1836612576684564565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-volpe-tra-le-vigne-castelnuovo-don-bosco.it.html

### 27. Relais Conac 1888 - Luxury B&B - Adults Only
- **id:** `c9e1f330-a237-4456-813f-88be4a80addd`
- **source:** onboarding
- **slug:** `relais-conac-1888-luxury-b-b-adults-only-castelnuovo-don-bosco`
- **città:** Castelnuovo Don Bosco
- **indirizzo:** Piazzale Piemonte, 6b, 14022 Castelnuovo Don Bosco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-conac-1888-luxury-b-b-adults-only-castelnuovo-don-bosco
- **sito:** http://www.conac.it/
- **Google Maps:** https://maps.google.com/?cid=1496946162440976603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-conac-1888-luxury-b-b-adults-only-castelnuovo-don-bosco.it.html

### 28. Hotel - Ristorante "Al Piccolo Borgo"
- **id:** `35cd2d1f-c492-49af-9466-519de981b8b2`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-piccolo-borgo-castelnuovo-parano`
- **città:** Castelnuovo Parano
- **indirizzo:** Via Minerva, 11, 03040 Castelnuovo Parano FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-piccolo-borgo-castelnuovo-parano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4986555575719013245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-piccolo-borgo-castelnuovo-parano.it.html

### 29. Campo della Corte
- **id:** `8381d623-d834-4433-9337-cdd67b801f67`
- **source:** onboarding
- **slug:** `campo-della-corte-carlantino`
- **città:** Castelpagano
- **indirizzo:** Nucleo di Stefano, 1, 82024 Castelpagano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campo-della-corte-carlantino
- **sito:** http://www.campodellacorte.it/
- **Google Maps:** https://maps.google.com/?cid=5100586106848975573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campo-della-corte-carlantino.it.html

### 30. Fonte del Benessere Resort Castelpetroso
- **id:** `901ec65d-28f5-4fcf-8c1d-a6ed5c62326f`
- **source:** onboarding
- **slug:** `fonte-del-benessere-resort-castelpetroso-castelpetroso`
- **città:** Castelpetroso
- **indirizzo:** Via Santuario, 21, 86090 Castelpetroso IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fonte-del-benessere-resort-castelpetroso-castelpetroso
- **sito:** https://castelpetroso.fontedelbenessereresort.it/it/
- **Google Maps:** https://maps.google.com/?cid=3195537227838074783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fonte-del-benessere-resort-castelpetroso-castelpetroso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
