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

## Batch 030 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Flora Alba Adriatica
- **id:** `69f8408d-af1c-49ec-be81-67e4d746476e`
- **source:** onboarding
- **slug:** `hotel-flora-alba-adriatica-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 32, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-alba-adriatica-alba-adriatica
- **sito:** https://www.hotelfloraalbaadriatica.it/
- **Google Maps:** https://maps.google.com/?cid=18133223693591661301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-alba-adriatica-alba-adriatica.it.html

### 2. Hotel International
- **id:** `60adef78-42db-46d9-bcad-297866f59fc1`
- **source:** onboarding
- **slug:** `hotel-international-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via dei Mille, 1, 64018 Tortoreto Lido TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-international-alba-adriatica
- **sito:** https://www.h-international.it/
- **Google Maps:** https://maps.google.com/?cid=16221946041809355036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-international-alba-adriatica.it.html

### 3. Hotel Lido
- **id:** `72a25ace-0166-4797-878c-90df2724865c`
- **source:** onboarding
- **slug:** `hotel-lido-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 200, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-alba-adriatica
- **sito:** http://www.lidohotel.net/
- **Google Maps:** https://maps.google.com/?cid=5456593970044690375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-alba-adriatica.it.html

### 4. Hotel Maison Tassoni
- **id:** `f85851fa-6e64-4f54-8b60-1f073ee2c8c5`
- **source:** onboarding
- **slug:** `hotel-maison-tassoni-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 28, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maison-tassoni-alba-adriatica
- **sito:** http://www.hoteltassoni.it/
- **Google Maps:** https://maps.google.com/?cid=1657528244668858967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maison-tassoni-alba-adriatica.it.html

### 5. Hotel Meripol
- **id:** `24e6ddc0-1099-4baf-bb4c-35ef46dd9a01`
- **source:** onboarding
- **slug:** `hotel-meripol-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Lungomare, Viale Guglielmo Marconi, 290, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meripol-alba-adriatica
- **sito:** https://www.hotelmeripol.it/
- **Google Maps:** https://maps.google.com/?cid=11300374424527075424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meripol-alba-adriatica.it.html

### 6. Hotel Naxos
- **id:** `e7806f1b-9fa0-4bcf-9b4b-7381bfad6365`
- **source:** onboarding
- **slug:** `hotel-naxos-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Cesare Battisti, 156, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-naxos-alba-adriatica
- **sito:** http://www.albaadriaticahotelresidence.it/
- **Google Maps:** https://maps.google.com/?cid=7472786813045934935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-naxos-alba-adriatica.it.html

### 7. Hotel Petite Fleur - Alba Adriatica - Abruzzo
- **id:** `91514c88-ae60-4553-9ed9-46a8797ed176`
- **source:** onboarding
- **slug:** `hotel-petite-fleur-alba-adriatica-abruzzo-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 78, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petite-fleur-alba-adriatica-abruzzo-alba-adriatica
- **sito:** https://www.hotelpetitefleur.it/
- **Google Maps:** https://maps.google.com/?cid=4181672314826175816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petite-fleur-alba-adriatica-abruzzo-alba-adriatica.it.html

### 8. Medi Garden Resort
- **id:** `2e6faefa-1d06-438b-8498-91085eb22131`
- **source:** onboarding
- **slug:** `medi-garden-resort-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Firenze, 4, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/medi-garden-resort-alba-adriatica
- **sito:** https://www.medigarden.it/
- **Google Maps:** https://maps.google.com/?cid=15981211866519260018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/medi-garden-resort-alba-adriatica.it.html

### 9. Residence Anchise Mare
- **id:** `6adc636e-ab8f-44da-a6e3-0eca60180671`
- **source:** onboarding
- **slug:** `residence-anchise-mare-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Trieste, 35, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-anchise-mare-alba-adriatica
- **sito:** https://www.anchisemare.com/
- **Google Maps:** https://maps.google.com/?cid=11259668222229982655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-anchise-mare-alba-adriatica.it.html

### 10. Residence Hotel Alba Palace
- **id:** `066a0815-622c-4978-91ed-fd0ea17ea1f6`
- **source:** onboarding
- **slug:** `residence-hotel-alba-palace-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Molise, 3, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-alba-palace-alba-adriatica
- **sito:** https://www.albapalace.it/
- **Google Maps:** https://maps.google.com/?cid=4885501275111048898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-alba-palace-alba-adriatica.it.html

### 11. Agriturismo Cascina Rosio
- **id:** `6fad9572-6009-4e4f-8ee6-b0642f0121a2`
- **source:** onboarding
- **slug:** `agriturismo-cascina-rosio-albairate`
- **città:** Albairate
- **indirizzo:** Agriturismo Cascina Rosio, 20080 Albairate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-rosio-albairate
- **sito:** http://www.cascinarosio.it/
- **Google Maps:** https://maps.google.com/?cid=7552169738355378547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-rosio-albairate.it.html

### 12. B&B Agriturismo Cascina la Palazzina
- **id:** `77095b5a-02ef-4f30-98c6-1ca8de5ee92f`
- **source:** onboarding
- **slug:** `b-b-agriturismo-cascina-la-palazzina-albairate`
- **città:** Albairate
- **indirizzo:** Via la Palazzina, 3, 20080 Albairate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agriturismo-cascina-la-palazzina-albairate
- **sito:** https://www.agriturismocascinalapalazzina.it/
- **Google Maps:** https://maps.google.com/?cid=12249298120504754583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agriturismo-cascina-la-palazzina-albairate.it.html

### 13. B&B Ca' Nobil
- **id:** `f4983a47-113c-4486-82f8-cfdbeef14d14`
- **source:** onboarding
- **slug:** `b-b-ca-nobil-albairate`
- **città:** Albairate
- **indirizzo:** Via Gioacchino Rossini, 1, 20010 Bernate Ticino (loc. Casate) MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-nobil-albairate
- **sito:** https://canobil.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=755609494169001907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-nobil-albairate.it.html

### 14. B&B La Tarantola
- **id:** `119bd327-be60-4ed9-b128-0efee03ffd20`
- **source:** onboarding
- **slug:** `b-b-la-tarantola-albairate`
- **città:** Albairate
- **indirizzo:** Nuova Vigevanese, località Bruciata, S.S. 494 Km 13,8, 20080 Albairate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-tarantola-albairate
- **sito:** http://www.beblatarantola.it/
- **Google Maps:** https://maps.google.com/?cid=285054969506199053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-tarantola-albairate.it.html

### 15. foresteria re artù
- **id:** `4eab3530-d1f0-4251-b6ac-2cd81efa55f0`
- **source:** onboarding
- **slug:** `foresteria-re-artu-albairate`
- **città:** Albairate
- **indirizzo:** Via Dante Alighieri, 20, 20080 Albairate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-re-artu-albairate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8502783657937568575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-re-artu-albairate.it.html

### 16. B&B Nonna Angela
- **id:** `989cb384-04af-4b98-b0d4-a0e146d7f7c8`
- **source:** onboarding
- **slug:** `b-b-nonna-angela-albanella`
- **città:** Albanella
- **indirizzo:** Via Difesa Ciglio, 24, 84044 Albanella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-angela-albanella
- **sito:** https://www.facebook.com/BbNonnaAngela/
- **Google Maps:** https://maps.google.com/?cid=17835615732990870372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-angela-albanella.it.html

### 17. B&b Palazzo Albini
- **id:** `4288e38b-5d10-43db-bae1-581150be0a78`
- **source:** onboarding
- **slug:** `b-b-palazzo-albini-albanella`
- **città:** Albanella
- **indirizzo:** Via Marconi, 4, 84044 Albanella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-albini-albanella
- **sito:** http://www.palazzoalbini.it/
- **Google Maps:** https://maps.google.com/?cid=5947928659734209469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-albini-albanella.it.html

### 18. Hotel Paradiso
- **id:** `e70a5aaa-6ec8-4e7f-932f-fc7889581c42`
- **source:** onboarding
- **slug:** `hotel-paradiso-albanella`
- **città:** Albanella
- **indirizzo:** Via Monteverde, 31, 84044 Albanella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-albanella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18330644315711118744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-albanella.it.html

### 19. San Nicola il sole Counrty House
- **id:** `f5c4c2dd-a7c0-4711-8268-f4f84dcda9a9`
- **source:** onboarding
- **slug:** `san-nicola-il-sole-counrty-house-albanella`
- **città:** Albanella
- **indirizzo:** Via San Nicola, 17, 84044 Albanella SA SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-nicola-il-sole-counrty-house-albanella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15308945730096389050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-nicola-il-sole-counrty-house-albanella.it.html

### 20. B&B Il Patriarca
- **id:** `90b24190-4de7-4724-920f-135d0e538101`
- **source:** onboarding
- **slug:** `b-b-il-patriarca-albano-di-lucania`
- **città:** Albano di Lucania
- **indirizzo:** Via Gioberti, 4, 85010 Albano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-patriarca-albano-di-lucania
- **sito:** http://www.ilpatriarca.com/
- **Google Maps:** https://maps.google.com/?cid=15574107456361738718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-patriarca-albano-di-lucania.it.html

### 21. B&B La Bella Vista
- **id:** `772798a0-5668-467c-bc00-175e89dfa355`
- **source:** onboarding
- **slug:** `b-b-la-bella-vista-albano-di-lucania`
- **città:** Albano di Lucania
- **indirizzo:** Via Bellini, 3, 85010 Albano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-bella-vista-albano-di-lucania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17656335300842637840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-bella-vista-albano-di-lucania.it.html

### 22. Il Nibbio Reale
- **id:** `9077d259-17b5-4e3c-902b-39e146183a73`
- **source:** onboarding
- **slug:** `il-nibbio-reale-albano-di-lucania`
- **città:** Albano di Lucania
- **indirizzo:** Via Padre Pio, 2a, 85010 Albano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nibbio-reale-albano-di-lucania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6115455126640270074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nibbio-reale-albano-di-lucania.it.html

### 23. Albano Station Rooms Bed & Breakfast Castelli Romani Castelgandolfo Marino Ciampino Ariccia Genzano
- **id:** `801f96de-2381-4e2d-9f9d-cc48b8a7c9e7`
- **source:** onboarding
- **slug:** `albano-station-rooms-bed-breakfast-castelli-roma-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via del Mare 34 00041 Pavona, di Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albano-station-rooms-bed-breakfast-castelli-roma-albano-laziale
- **sito:** https://albano-station-rooms-bed.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=2394515709936392487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albano-station-rooms-bed-breakfast-castelli-roma-albano-laziale.it.html

### 24. B&B La Casa di Milady
- **id:** `757dc2fd-52e0-4206-b423-03be4a2e84e0`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-milady-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via Ettore Ronconi, 33, 00045 Genzano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-milady-albano-laziale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6471699889488337602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-milady-albano-laziale.it.html

### 25. Beccodoca Suite Albano
- **id:** `e4059838-d14d-453a-ab5a-15482eee97e2`
- **source:** onboarding
- **slug:** `beccodoca-suite-albano-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via Alcide de Gasperi, 43, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beccodoca-suite-albano-albano-laziale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18146340395119393390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beccodoca-suite-albano-albano-laziale.it.html

### 26. Bed and Breakfast 4 Rent Albano Laziale
- **id:** `865f79b5-e24c-42cf-952d-ae6ecdfc9329`
- **source:** onboarding
- **slug:** `bed-and-breakfast-4-rent-albano-laziale-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via Parma, 3A/3B, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-4-rent-albano-laziale-albano-laziale
- **sito:** https://4-rent.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=10521895497860372073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-4-rent-albano-laziale-albano-laziale.it.html

### 27. Cape House
- **id:** `9d225e0b-eac1-450e-a0fc-ba90fe71a51b`
- **source:** onboarding
- **slug:** `cape-house-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via Tenutella, 70 bis, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cape-house-albano-laziale
- **sito:** http://www.capehouse.it/
- **Google Maps:** https://maps.google.com/?cid=918259191177475845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cape-house-albano-laziale.it.html

### 28. Casita Jolanda
- **id:** `c6313428-fa65-49e6-ad94-4072babbd304`
- **source:** onboarding
- **slug:** `casita-jolanda-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** VIA CAVOUR, 17, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casita-jolanda-albano-laziale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14761913877223100450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casita-jolanda-albano-laziale.it.html

### 29. Hotel Miralago
- **id:** `091b1164-7447-44b4-8c49-2ada2974253d`
- **source:** onboarding
- **slug:** `hotel-miralago-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via dei Cappuccini, 12, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miralago-albano-laziale
- **sito:** http://www.hotelmiralagoalbano.com/
- **Google Maps:** https://maps.google.com/?cid=3485183118919331537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miralago-albano-laziale.it.html

### 30. Hotel Villa Altieri
- **id:** `88a953ed-37f4-4ea9-acb6-3ef2f814a332`
- **source:** onboarding
- **slug:** `hotel-villa-altieri-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via Appia Nuova, 1, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-altieri-albano-laziale
- **sito:** http://www.villaaltieri.it/
- **Google Maps:** https://maps.google.com/?cid=11160357824511774727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-altieri-albano-laziale.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
