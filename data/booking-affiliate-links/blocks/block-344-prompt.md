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

## Batch 344 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. HOTEL La Dolce Vita
- **id:** `8b26da29-6298-4e10-85ec-8c4d4716f3b9`
- **source:** onboarding
- **slug:** `hotel-la-dolce-vita-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Via Ca' Nove, 9, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-dolce-vita-cavaion-veronese
- **sito:** http://hotelladolcevita.it/
- **Google Maps:** https://maps.google.com/?cid=14174508338771626604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-dolce-vita-cavaion-veronese.it.html

### 2. Hotel Romantic
- **id:** `303afe2f-1fc1-45e7-acee-fcb591b7eae5`
- **source:** onboarding
- **slug:** `hotel-romantic-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Via Berengario, 22, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-romantic-cavaion-veronese
- **sito:** http://hotel-romantic.com/
- **Google Maps:** https://maps.google.com/?cid=1489474658945300042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-romantic-cavaion-veronese.it.html

### 3. Residence Fontanelle
- **id:** `0c5f76c0-00f8-4344-b1fe-3fb5fea41e89`
- **source:** onboarding
- **slug:** `residence-fontanelle-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Località Fontanelle, 2A, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-fontanelle-cavaion-veronese
- **sito:** https://www.residencefontanelle.it/it/
- **Google Maps:** https://maps.google.com/?cid=17734194635219924415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-fontanelle-cavaion-veronese.it.html

### 4. Affittacamere Garden Cavalese
- **id:** `a4e9d73f-c9c6-47d2-9ab5-56ff0410f3d5`
- **source:** onboarding
- **slug:** `affittacamere-garden-cavalese-anterivo-altrei`
- **città:** Cavalese
- **indirizzo:** Via Trento, 33, 38033 Cavalese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-garden-cavalese-anterivo-altrei
- **sito:** https://www.hotelgardenlazzeri.it/
- **Google Maps:** https://maps.google.com/?cid=16516988596672372800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-garden-cavalese-anterivo-altrei.it.html

### 5. Agriturismo Maso Schneider
- **id:** `ff4c4de7-de6c-4798-b237-e3f63624ad1f`
- **source:** onboarding
- **slug:** `agriturismo-maso-schneider-anterivo-altrei`
- **città:** Cavalese
- **indirizzo:** Località, Via Tassa, 38033 Cavalese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maso-schneider-anterivo-altrei
- **sito:** https://www.masoschneider.it/
- **Google Maps:** https://maps.google.com/?cid=318922792641172039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maso-schneider-anterivo-altrei.it.html

### 6. Agriturismo Pianrestel
- **id:** `e723b192-4d5f-4763-8db8-7b17a127a4ab`
- **source:** onboarding
- **slug:** `agriturismo-pianrestel-cavalese`
- **città:** Cavalese
- **indirizzo:** Via Gastaldo, 26, 38033 Cavalese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pianrestel-cavalese
- **sito:** http://www.agriturpianrestel.com/
- **Google Maps:** https://maps.google.com/?cid=5977843926430300372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pianrestel-cavalese.it.html

### 7. Albergo Dolomiti - Cavalese
- **id:** `9fe77271-0ccf-4c49-801b-44fb0a86b087`
- **source:** onboarding
- **slug:** `albergo-dolomiti-cavalese-anterivo-altrei`
- **città:** Cavalese
- **indirizzo:** Via Montebello, 20, 38033 Cavalese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dolomiti-cavalese-anterivo-altrei
- **sito:** http://www.albergodolomiticavalese.it/
- **Google Maps:** https://maps.google.com/?cid=5271824649873330304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dolomiti-cavalese-anterivo-altrei.it.html

### 8. Albergo Stella ** Cavalese
- **id:** `927cba62-1c7c-457a-8950-9ff2b4d9fad1`
- **source:** onboarding
- **slug:** `albergo-stella-cavalese-anterivo-altrei`
- **città:** Cavalese
- **indirizzo:** Piazza 12 Partigiani, 6, 38033 Cavalese TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-cavalese-anterivo-altrei
- **sito:** https://lerais.it/it/albergo-stella
- **Google Maps:** https://maps.google.com/?cid=14754032462374169196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-cavalese-anterivo-altrei.it.html

### 9. B&B Bertaina Mauro
- **id:** `5b3c007c-f2a4-46ba-af9a-2c55e73478ae`
- **source:** onboarding
- **slug:** `b-b-bertaina-mauro-cavallermaggiore`
- **città:** Cavallermaggiore
- **indirizzo:** Località Trebbie, 47A, 12030 Cavallermaggiore CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bertaina-mauro-cavallermaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1660415914511911871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bertaina-mauro-cavallermaggiore.it.html

### 10. B&B Arzeria
- **id:** `473efaca-1062-4eba-9681-764519529daf`
- **source:** onboarding
- **slug:** `b-b-arzeria-cesar`
- **città:** Cavallino
- **indirizzo:** Via S. Cesario, 173, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arzeria-cesar
- **sito:** http://bnb-arzeria.com.es/
- **Google Maps:** https://maps.google.com/?cid=16533259931308785131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arzeria-cesar.it.html

### 11. B&B QuattroStelle
- **id:** `1465a18f-e554-4382-855a-02f71fb685f6`
- **source:** onboarding
- **slug:** `b-b-quattrostelle-cavallino`
- **città:** Cavallino
- **indirizzo:** c.da Spezzaferro, snc, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattrostelle-cavallino
- **sito:** http://www.bbquattrostelle.it/
- **Google Maps:** https://maps.google.com/?cid=4429237271157036368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattrostelle-cavallino.it.html

### 12. BB Arzeria - Deluxe Room
- **id:** `31a8cc1e-4dc0-4633-9121-5dc51f6b1c68`
- **source:** onboarding
- **slug:** `bb-arzeria-deluxe-room-cesar`
- **città:** Cavallino
- **indirizzo:** 73020 Cavallino LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-arzeria-deluxe-room-cesar
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6269006538770080330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-arzeria-deluxe-room-cesar.it.html

### 13. La Casetta B&B
- **id:** `6d0bb2cf-d065-41fc-a93e-eecf3c055171`
- **source:** onboarding
- **slug:** `la-casetta-b-b-cavallino`
- **città:** Cavallino
- **indirizzo:** Via de Dominicis, 26, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-b-b-cavallino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7292452456165097730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-b-b-cavallino.it.html

### 14. Monterussi B&B
- **id:** `69d58a0b-d4ce-432b-9770-067ff3d7a7d9`
- **source:** onboarding
- **slug:** `monterussi-b-b-cavallino`
- **città:** Cavallino
- **indirizzo:** Via Caprarica, 113, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monterussi-b-b-cavallino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15598038192920606579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monterussi-b-b-cavallino.it.html

### 15. MyBed B&B
- **id:** `693aec7d-490f-4e13-b974-7441de0ccad7`
- **source:** onboarding
- **slug:** `mybed-b-b-cavallino`
- **città:** Cavallino
- **indirizzo:** Via Francesco Petrarca, 7, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mybed-b-b-cavallino
- **sito:** https://mybed.it/
- **Google Maps:** https://maps.google.com/?cid=17059169239183774345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mybed-b-b-cavallino.it.html

### 16. Rescio's Rooms B&B
- **id:** `2fc9ca83-e751-4965-ace1-d5a8881d8b00`
- **source:** onboarding
- **slug:** `rescio-s-rooms-b-b-cavallino`
- **città:** Cavallino
- **indirizzo:** Via Lizzanello, 97, 73020 Cavallino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rescio-s-rooms-b-b-cavallino
- **sito:** http://www.resciosrooms.it/
- **Google Maps:** https://maps.google.com/?cid=12303281822270039611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rescio-s-rooms-b-b-cavallino.it.html

### 17. The Green Park Hotel
- **id:** `a21522d9-83a2-4e33-82be-6370b3a8cd6a`
- **source:** onboarding
- **slug:** `the-green-park-hotel-agli`
- **città:** Cavallino-Treporti
- **indirizzo:** Via delle Batterie, 166, 30013 Cavallino-Treporti VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-green-park-hotel-agli
- **sito:** https://www.baiaholiday.com/the-green-park-hotel/?utm_source=google&utm_medium=organic&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=11067827848232618890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-green-park-hotel-agli.it.html

### 18. Otium B&B
- **id:** `52ffd012-81ee-44df-89c8-56a3542de53d`
- **source:** onboarding
- **slug:** `otium-b-b-cavallirio`
- **città:** Cavallirio
- **indirizzo:** Cascina Stoccada, 5, 28010 Cavallirio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/otium-b-b-cavallirio
- **sito:** https://otium-bb.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=13961996998357964277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/otium-b-b-cavallirio.it.html

### 19. Hotel Parco Pineta - Pizzeria & Ristorante & Ristorante Indiano - Cavareno
- **id:** `eac6f7ad-b2a3-45a5-bc11-8d26d2d4be48`
- **source:** onboarding
- **slug:** `hotel-parco-pineta-pizzeria-ristorante-ristorant-cavareno`
- **città:** Cavareno
- **indirizzo:** Via al Parco, 13, 38011 Cavareno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-pineta-pizzeria-ristorante-ristorant-cavareno
- **sito:** https://www.hotelparcopineta.com/
- **Google Maps:** https://maps.google.com/?cid=15442189682820132976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-pineta-pizzeria-ristorante-ristorant-cavareno.it.html

### 20. Hotel Rosa Resort
- **id:** `3ed7df1c-c5c4-4e3b-bda5-61c737a32b03`
- **source:** onboarding
- **slug:** `hotel-rosa-resort-cavareno`
- **città:** Cavareno
- **indirizzo:** Via de Zinis, 31, 38011 Cavareno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosa-resort-cavareno
- **sito:** https://hrosa.it/it
- **Google Maps:** https://maps.google.com/?cid=13712796678028012916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosa-resort-cavareno.it.html

### 21. Piccolo Orso Bruno
- **id:** `f8d95eb7-d96e-4d22-9433-c478570aca95`
- **source:** onboarding
- **slug:** `piccolo-orso-bruno-cavareno`
- **città:** Cavareno
- **indirizzo:** Via de Zinis, 29, 38011 Cavareno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-orso-bruno-cavareno
- **sito:** https://www.piccoloorsobruno.com/
- **Google Maps:** https://maps.google.com/?cid=11804898424129310694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-orso-bruno-cavareno.it.html

### 22. Momi's Hotel
- **id:** `96a3bf5e-1860-4c48-958b-ec6e599f707f`
- **source:** onboarding
- **slug:** `momi-s-hotel-adria`
- **città:** Cavarzere
- **indirizzo:** Via Piave, 10, 30014 Cavarzere VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/momi-s-hotel-adria
- **sito:** http://www.hotelmomis.it/
- **Google Maps:** https://maps.google.com/?cid=365266635348025657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/momi-s-hotel-adria.it.html

### 23. albergo al palazat
- **id:** `e291985c-040d-4592-b9f5-9bb1346e16e8`
- **source:** onboarding
- **slug:** `albergo-al-palazat-cavasso-nuovo`
- **città:** Cavasso Nuovo
- **indirizzo:** Piazza Plebiscito, 6, 33092 Cavasso Nuovo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-palazat-cavasso-nuovo
- **sito:** https://vacait.cyou/albergo-al-palazat-lpbm6h
- **Google Maps:** https://maps.google.com/?cid=10505226616450460932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-palazat-cavasso-nuovo.it.html

### 24. Residence Stefania
- **id:** `ca4b7c97-019b-4f43-abc7-b0d84e000474`
- **source:** onboarding
- **slug:** `residence-stefania-cavasso-nuovo`
- **città:** Cavasso Nuovo
- **indirizzo:** Via Roma, 17, 33092 Cavasso Nuovo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-stefania-cavasso-nuovo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16337554734219357390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-stefania-cavasso-nuovo.it.html

### 25. Relais Borgo Del Gallo
- **id:** `058b6e8a-037a-4b8c-9027-208b3e954a71`
- **source:** onboarding
- **slug:** `relais-borgo-del-gallo-cavatore`
- **città:** Cavatore
- **indirizzo:** Località Valle Prati 1, Valle Prati, 1, 15010 Cavatore AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-borgo-del-gallo-cavatore
- **sito:** http://www.relaisborgodelgallo.com/en
- **Google Maps:** https://maps.google.com/?cid=438461265606989688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-borgo-del-gallo-cavatore.it.html

### 26. A li' dal Cuac
- **id:** `cfd5aa8c-aa41-415b-b7a1-325f53b6fe46`
- **source:** onboarding
- **slug:** `a-li-dal-cuac-cavazzo-carnico`
- **città:** Cavazzo Carnico
- **indirizzo:** Via San Rocco, 30, 33020 Cavazzo Carnico UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-li-dal-cuac-cavazzo-carnico
- **sito:** https://staidhotel.eu/a-li-39-dal-cuac-italy
- **Google Maps:** https://maps.google.com/?cid=183048640530492414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-li-dal-cuac-cavazzo-carnico.it.html

### 27. La Fonte
- **id:** `b44f2a3f-ecd4-4026-8ba3-f2cdf5c18a52`
- **source:** onboarding
- **slug:** `la-fonte-cave`
- **città:** Cave
- **indirizzo:** Piazza Giulio Venzi, 6/3, 00033 Cave RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fonte-cave
- **sito:** http://hotellafonte.net/
- **Google Maps:** https://maps.google.com/?cid=7422363671769618596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fonte-cave.it.html

### 28. Lo scoiattolo b&b
- **id:** `d81e0b19-f680-4fbc-a7ec-84e4da7afe42`
- **source:** onboarding
- **slug:** `lo-scoiattolo-b-b-cave`
- **città:** Cave
- **indirizzo:** Via Cima, 1/A, 00033 Cave RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scoiattolo-b-b-cave
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8311546600782409139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scoiattolo-b-b-cave.it.html

### 29. Villa Clementi Boutique Hotel
- **id:** `9b1c02e6-2f12-457f-b4b1-01bbad774237`
- **source:** onboarding
- **slug:** `villa-clementi-boutique-hotel-cave`
- **città:** Cave
- **indirizzo:** Viale Giulio Venzi, 2, 00033 Cave RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-clementi-boutique-hotel-cave
- **sito:** https://villaclementiboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=7843055514827435724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-clementi-boutique-hotel-cave.it.html

### 30. La Finestra sul Giardino - B&B
- **id:** `7f3bc91d-8f58-4a58-842c-4dc16385221e`
- **source:** onboarding
- **slug:** `la-finestra-sul-giardino-b-b-cavedine`
- **città:** Cavedine
- **indirizzo:** Via Sant' Uldarico, 13/B, 38073 Cavedine TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sul-giardino-b-b-cavedine
- **sito:** http://www.lafinestrasulgiardino.com/
- **Google Maps:** https://maps.google.com/?cid=14911215117260698151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sul-giardino-b-b-cavedine.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
