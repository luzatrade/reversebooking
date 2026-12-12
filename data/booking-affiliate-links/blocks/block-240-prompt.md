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

## Batch 240 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Alle Antiche Mura
- **id:** `abfb4c1b-b4c1-491b-a82b-314076314882`
- **source:** onboarding
- **slug:** `alle-antiche-mura-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via San Francesco, 5, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-antiche-mura-caiazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10075440934060900884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-antiche-mura-caiazzo.it.html

### 2. B&b Belvedere di Caiazzo
- **id:** `6e8689c7-e5f1-44c8-a438-cd32d967539a`
- **source:** onboarding
- **slug:** `b-b-belvedere-di-caiazzo-caiazzo`
- **città:** Caiazzo
- **indirizzo:** SP 336 Sannitica, 22/a, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-belvedere-di-caiazzo-caiazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9523158728162936263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-belvedere-di-caiazzo-caiazzo.it.html

### 3. B&B Casa Aulivo
- **id:** `1e9fbd64-842f-4170-9707-f7de5c5abf9a`
- **source:** onboarding
- **slug:** `b-b-casa-aulivo-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via San Francesco, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-aulivo-caiazzo
- **sito:** http://www.casaaulivo.it/
- **Google Maps:** https://maps.google.com/?cid=15347019596456078554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-aulivo-caiazzo.it.html

### 4. De Matteo B&B
- **id:** `6106718f-9965-49c7-b1ec-27cb48c30f46`
- **source:** onboarding
- **slug:** `de-matteo-b-b-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Vicolo S. Giovanni Battista, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-matteo-b-b-caiazzo
- **sito:** https://booking.com/
- **Google Maps:** https://maps.google.com/?cid=13252942235336725413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-matteo-b-b-caiazzo.it.html

### 5. Il Rifugio Verde
- **id:** `b47246c7-91c3-491f-843b-e163299c2947`
- **source:** onboarding
- **slug:** `il-rifugio-verde-caiazzo`
- **città:** Caiazzo
- **indirizzo:** SP247, 11, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-verde-caiazzo
- **sito:** https://www.booking.com/Share-S1mvCxf
- **Google Maps:** https://maps.google.com/?cid=17983695057732414576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-verde-caiazzo.it.html

### 6. Il sette e l'otto
- **id:** `04999b8e-c885-48b8-9f95-0ef941d52a94`
- **source:** onboarding
- **slug:** `il-sette-e-l-otto-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Vico Fontanelle, 5, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sette-e-l-otto-caiazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1085060568037537068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sette-e-l-otto-caiazzo.it.html

### 7. Le Piracante Bed&Breakfast
- **id:** `60cc15bf-fd44-4e37-9d71-b6e29aa44c25`
- **source:** onboarding
- **slug:** `le-piracante-bed-breakfast-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Lavandaio, 27, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-piracante-bed-breakfast-caiazzo
- **sito:** http://www.lepiracante.com/
- **Google Maps:** https://maps.google.com/?cid=9108790859790327158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-piracante-bed-breakfast-caiazzo.it.html

### 8. LORY'S HOME via valardo n. 6bis Caiazzo (ce)
- **id:** `94a5e4f1-bb98-4ee7-a505-a3f4d54bcfdf`
- **source:** onboarding
- **slug:** `lory-s-home-via-valardo-n-6bis-caiazzo-ce-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Valardo, 6bis, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lory-s-home-via-valardo-n-6bis-caiazzo-ce-caiazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13431534362152974659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lory-s-home-via-valardo-n-6bis-caiazzo-ce-caiazzo.it.html

### 9. Mandevilla Home
- **id:** `114a7636-e0d3-458c-b54d-1554f35120ad`
- **source:** onboarding
- **slug:** `mandevilla-home-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Piazza Porta Vetere, 4, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mandevilla-home-caiazzo
- **sito:** https://www.mandevillahome.it/
- **Google Maps:** https://maps.google.com/?cid=6476289196595348489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mandevilla-home-caiazzo.it.html

### 10. Petrus Rooms
- **id:** `99ec2a98-92bf-4d53-ae2d-67ce67c4496c`
- **source:** onboarding
- **slug:** `petrus-rooms-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Ponte, 32, 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petrus-rooms-caiazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15903642215530167762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petrus-rooms-caiazzo.it.html

### 11. Santa Lucia B&B
- **id:** `76ca9d37-1088-4e0b-9c39-8510ebecd50a`
- **source:** onboarding
- **slug:** `santa-lucia-b-b-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Montegarofalo II, 5, 81013 Santa Lucia CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-lucia-b-b-caiazzo
- **sito:** https://www.santaluciabb.com/
- **Google Maps:** https://maps.google.com/?cid=9917970487261360627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-lucia-b-b-caiazzo.it.html

### 12. Tenuta Pezzapane
- **id:** `0423322e-a08e-4579-8e01-1f6cddd83b21`
- **source:** onboarding
- **slug:** `tenuta-pezzapane-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Volturno, 4 Via Volturno, 1ª traversa, 1, 81010 Alvignanello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-pezzapane-caiazzo
- **sito:** https://www.tenutapezzapane.it/
- **Google Maps:** https://maps.google.com/?cid=7840984619908037792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-pezzapane-caiazzo.it.html

### 13. Agriturismo Tischlerhof
- **id:** `3b5e32bf-cc52-4e5f-b0e5-4390d2eba867`
- **source:** onboarding
- **slug:** `agriturismo-tischlerhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 26, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tischlerhof-caines-kuens
- **sito:** http://www.tischlerhof.it/
- **Google Maps:** https://maps.google.com/?cid=9693031427908350152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tischlerhof-caines-kuens.it.html

### 14. Albergo Sonnbichl
- **id:** `717f6fba-170f-4b90-b548-1b7e0ac50474`
- **source:** onboarding
- **slug:** `albergo-sonnbichl-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** 39010 Rifiano BZ, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sonnbichl-caines-kuens
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15150794947855084650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sonnbichl-caines-kuens.it.html

### 15. Appartement-Hotel Anthea / Pension Pichler
- **id:** `6a307d4b-9a65-47f5-8a4c-910a0215a1e7`
- **source:** onboarding
- **slug:** `appartement-hotel-anthea-pension-pichler-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via del Seminario, 30, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartement-hotel-anthea-pension-pichler-caines-kuens
- **sito:** https://www.anthea.bz.it/
- **Google Maps:** https://maps.google.com/?cid=7048295235629556431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartement-hotel-anthea-pension-pichler-caines-kuens.it.html

### 16. Berggütl
- **id:** `39c58cb5-6e7b-49b0-852f-22eb4a460674`
- **source:** onboarding
- **slug:** `berggutl-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Haslachstrasse, 17, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/berggutl-caines-kuens
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14887936510626844938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/berggutl-caines-kuens.it.html

### 17. Feldhof Apartments - Chalet
- **id:** `d63cd7c5-0e1f-4b83-9a1d-5840cfcddf1a`
- **source:** onboarding
- **slug:** `feldhof-apartments-chalet-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 10, 39010 Caines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feldhof-apartments-chalet-caines-kuens
- **sito:** https://www.feld-hof.it/
- **Google Maps:** https://maps.google.com/?cid=16160408431322963807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feldhof-apartments-chalet-caines-kuens.it.html

### 18. Furggerhof
- **id:** `95e7a91a-bc1c-49f6-96c0-379c622d4169`
- **source:** onboarding
- **slug:** `furggerhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via del Castello, 5, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/furggerhof-caines-kuens
- **sito:** http://www.furggerhof.it/
- **Google Maps:** https://maps.google.com/?cid=15603069939684643067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/furggerhof-caines-kuens.it.html

### 19. Hotel Brunnhofer
- **id:** `eb95ff18-0fab-4247-a950-3b703658cdc0`
- **source:** onboarding
- **slug:** `hotel-brunnhofer-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Aica, 33, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brunnhofer-caines-kuens
- **sito:** https://www.brunnhofer.it/
- **Google Maps:** https://maps.google.com/?cid=2455129215630016320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brunnhofer-caines-kuens.it.html

### 20. Hotel Haselried
- **id:** `180d9d09-7a96-4c0b-a8ab-407a2cf206c6`
- **source:** onboarding
- **slug:** `hotel-haselried-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via del Seminario, 28, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-haselried-caines-kuens
- **sito:** https://haselried.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=14376067645706397798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-haselried-caines-kuens.it.html

### 21. Hotel Hofbrunn
- **id:** `7b5078a9-6784-408a-9034-f5cf86454124`
- **source:** onboarding
- **slug:** `hotel-hofbrunn-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 14, 39010 Rifiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hofbrunn-caines-kuens
- **sito:** http://www.hotel-hofbrunn.it/
- **Google Maps:** https://maps.google.com/?cid=6698510525681151530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hofbrunn-caines-kuens.it.html

### 22. Hotel Restaurant Tannerhof
- **id:** `729238a7-32ca-4cb1-9b5e-c3ae65459f37`
- **source:** onboarding
- **slug:** `hotel-restaurant-tannerhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Schennastraße 20, 39017 Scena BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-tannerhof-caines-kuens
- **sito:** http://www.tannerhof-schenna.com/
- **Google Maps:** https://maps.google.com/?cid=6901720477392609206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-tannerhof-caines-kuens.it.html

### 23. Hotel Sonnenhof
- **id:** `d44cbeb4-b062-49e2-8f37-96098cae21c2`
- **source:** onboarding
- **slug:** `hotel-sonnenhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Caines, 43, 39010 Caines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sonnenhof-caines-kuens
- **sito:** https://www.hotel-sonnenhof.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=18366928719131273644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sonnenhof-caines-kuens.it.html

### 24. Hotel Stefanie
- **id:** `3ac58039-d2a4-4765-8694-0d5772754b37`
- **source:** onboarding
- **slug:** `hotel-stefanie-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Ling, 30, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stefanie-caines-kuens
- **sito:** http://www.hotel-stefanie.com/
- **Google Maps:** https://maps.google.com/?cid=11837567017239418204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stefanie-caines-kuens.it.html

### 25. Hotel Weger
- **id:** `f405eedf-24fa-4dd8-8946-93c2961b6c2d`
- **source:** onboarding
- **slug:** `hotel-weger-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 16, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-weger-caines-kuens
- **sito:** http://www.hotelweger.com/
- **Google Maps:** https://maps.google.com/?cid=10317084982456971592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-weger-caines-kuens.it.html

### 26. Hotel Zirmerhof
- **id:** `561df410-1f42-4c5f-acc1-a65876512855`
- **source:** onboarding
- **slug:** `hotel-zirmerhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Hohlgasse, 40, 39010 Rifiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zirmerhof-caines-kuens
- **sito:** http://www.hotel-zirmerhof.com/
- **Google Maps:** https://maps.google.com/?cid=17779926339509283734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zirmerhof-caines-kuens.it.html

### 27. Laimerhof
- **id:** `ecef072c-bacf-4cb9-a391-e18bcf09ecab`
- **source:** onboarding
- **slug:** `laimerhof-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 82, 39010 Rifiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laimerhof-caines-kuens
- **sito:** http://laimerhof.it/
- **Google Maps:** https://maps.google.com/?cid=2863280651669288394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laimerhof-caines-kuens.it.html

### 28. Pension Ferienwohnungen St. Corbinian
- **id:** `4e2a93d7-c055-47e3-803f-8bcd3a3cc237`
- **source:** onboarding
- **slug:** `pension-ferienwohnungen-st-corbinian-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 5, 39010 Caines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-ferienwohnungen-st-corbinian-caines-kuens
- **sito:** http://www.corbinian.it/
- **Google Maps:** https://maps.google.com/?cid=8763260847745967665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-ferienwohnungen-st-corbinian-caines-kuens.it.html

### 29. Pension Schweigkofler
- **id:** `f691f529-3997-4d5f-9dca-0ffdc055f9a4`
- **source:** onboarding
- **slug:** `pension-schweigkofler-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 23, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-schweigkofler-caines-kuens
- **sito:** https://www.schweigkofler.com/
- **Google Maps:** https://maps.google.com/?cid=17235531899567576125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-schweigkofler-caines-kuens.it.html

### 30. Pensione Kleon
- **id:** `41febeb3-f897-451b-917f-4c2ff22f7e11`
- **source:** onboarding
- **slug:** `pensione-kleon-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Hohlgasse, 10, 39010 Rifiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-kleon-caines-kuens
- **sito:** http://www.pension-kleon.com/
- **Google Maps:** https://maps.google.com/?cid=9032687675037439393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-kleon-caines-kuens.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
