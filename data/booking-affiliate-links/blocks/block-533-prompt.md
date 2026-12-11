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

## Batch 533 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Colle dell'ara B&B
- **id:** `692c4467-1ec6-451c-b7b1-ca08a61e0732`
- **source:** onboarding
- **slug:** `colle-dell-ara-b-b-positano`
- **città:** Positano
- **indirizzo:** via Monsignor Vito Talamo, (entry phone 200 meters ahed La Tagliata restaurant), 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-dell-ara-b-b-positano
- **sito:** http://www.colledellara.it/
- **Google Maps:** https://maps.google.com/?cid=13464183265640670873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-dell-ara-b-b-positano.it.html

### 2. Hotel Casa Guadagno B&B Amalfi coast
- **id:** `e45e2000-5735-49a7-83c7-d7559d7176c6`
- **source:** onboarding
- **slug:** `hotel-casa-guadagno-b-b-amalfi-coast-positano`
- **città:** Positano
- **indirizzo:** Via Fornillo, 36, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-guadagno-b-b-amalfi-coast-positano
- **sito:** https://www.casaguadagno.it/
- **Google Maps:** https://maps.google.com/?cid=15701256525994246952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-guadagno-b-b-amalfi-coast-positano.it.html

### 3. Hotel Casa Teresa
- **id:** `8420197e-7311-4c14-91da-7646d6e50ae4`
- **source:** onboarding
- **slug:** `hotel-casa-teresa-positano`
- **città:** Positano
- **indirizzo:** Via Lepanto, 39, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-teresa-positano
- **sito:** http://www.casateresapositano.com/
- **Google Maps:** https://maps.google.com/?cid=4686717059642164531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-teresa-positano.it.html

### 4. Il San Pietro di Positano
- **id:** `7ccee504-95a2-4caf-b24c-8a5b3aea5b14`
- **source:** onboarding
- **slug:** `il-san-pietro-di-positano`
- **città:** Positano
- **indirizzo:** Via Laurito, 2, 84017 Positano (SA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-san-pietro-di-positano
- **sito:** https://www.ilsanpietro.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Il%20San%20Pietro%20di%20Positano%2040.622222%2014.498889
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-san-pietro-di-positano.it.html

### 5. La Bizantina Luxury Villa Positano
- **id:** `7728ecc6-2e92-476f-9491-8db5f33038c7`
- **source:** onboarding
- **slug:** `la-bizantina-luxury-villa-positano-positano`
- **città:** Positano
- **indirizzo:** Viale Pasitea, 181, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bizantina-luxury-villa-positano-positano
- **sito:** https://www.labizantinapositano.com/
- **Google Maps:** https://maps.google.com/?cid=16529023952943942347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bizantina-luxury-villa-positano-positano.it.html

### 6. La Casa di Peppe Guest House & Villa
- **id:** `41eb5dfa-c7a9-4681-b495-275df3cd138b`
- **source:** onboarding
- **slug:** `la-casa-di-peppe-guest-house-villa-positano`
- **città:** Positano
- **indirizzo:** Via Fornillo, 24, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-peppe-guest-house-villa-positano
- **sito:** http://www.lacasadipeppe.com/
- **Google Maps:** https://maps.google.com/?cid=12757471800097428704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-peppe-guest-house-villa-positano.it.html

### 7. La Fenice B&B and Villas
- **id:** `dcc61d9e-7fe6-43b2-9d3c-85e5bd53f753`
- **source:** onboarding
- **slug:** `la-fenice-b-b-and-villas-positano`
- **città:** Positano
- **indirizzo:** V. G. Marconi, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fenice-b-b-and-villas-positano
- **sito:** http://www.lafenicepositano.com/
- **Google Maps:** https://maps.google.com/?cid=7908776521279981555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fenice-b-b-and-villas-positano.it.html

### 8. Le Sirenuse
- **id:** `efd71d27-a837-43be-bb71-4e5a1b8548f6`
- **source:** onboarding
- **slug:** `le-sirenuse-positano`
- **città:** Positano
- **indirizzo:** Via Cristoforo Colombo 30, 84017 Positano (SA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sirenuse-positano
- **sito:** https://www.sirenuse.it
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJ4w2Y9O-nORMRZ-L_vWqFpYg
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sirenuse-positano.it.html

### 9. VENUS Inn, B&B Positano
- **id:** `be48d074-c08b-48b0-a458-421fe1add2a9`
- **source:** onboarding
- **slug:** `venus-inn-b-b-positano-positano`
- **città:** Positano
- **indirizzo:** Via Fornillo, 9, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/venus-inn-b-b-positano-positano
- **sito:** https://www.sleepingpositano.com/
- **Google Maps:** https://maps.google.com/?cid=14555130035883287155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/venus-inn-b-b-positano-positano.it.html

### 10. Villa La Tartana Positano
- **id:** `ac0a9004-5b78-45f8-81c6-d5729fccf29b`
- **source:** onboarding
- **slug:** `villa-la-tartana-positano-positano`
- **città:** Positano
- **indirizzo:** Vicolo Vito Savino, 4/6/8, 84017 Positano SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-tartana-positano-positano
- **sito:** https://hotelscheck-in.com/villalatartana/en/
- **Google Maps:** https://maps.google.com/?cid=17506774729980113544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-tartana-positano-positano.it.html

### 11. B&B Relief Possagno
- **id:** `45b4e0e0-9fd3-42ee-9a77-578b6a788b68`
- **source:** onboarding
- **slug:** `b-b-relief-possagno-possagno`
- **città:** Possagno
- **indirizzo:** Via Campestrino, 31054 Possagno TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relief-possagno-possagno
- **sito:** http://www.bbreliefpossagno.it/
- **Google Maps:** https://maps.google.com/?cid=12966195239732444674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relief-possagno-possagno.it.html

### 12. Agriturismo Il Casale Pica
- **id:** `94978574-b8e1-4107-a2d1-e39c18eca4a3`
- **source:** onboarding
- **slug:** `agriturismo-il-casale-pica-posta`
- **città:** Posta
- **indirizzo:** Via Villa Camponeschi, 1, 02019 Posta RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casale-pica-posta
- **sito:** https://www.ilcasalepica.it/
- **Google Maps:** https://maps.google.com/?cid=6126796864004915700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casale-pica-posta.it.html

### 13. B&B - La Finestra sul Lago - Bed and Breakfast
- **id:** `1535db56-d8d7-47f5-9158-bee1c7abf251`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sul-lago-bed-and-breakfast-posta-fibreno`
- **città:** Posta Fibreno
- **indirizzo:** Via Carpello, 20, 03030 Posta Fibreno FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sul-lago-bed-and-breakfast-posta-fibreno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7853253785827334322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sul-lago-bed-and-breakfast-posta-fibreno.it.html

### 14. B&B Sopralapanca
- **id:** `c09e6fc0-5900-4ef7-90ef-8974d7d12987`
- **source:** onboarding
- **slug:** `b-b-sopralapanca-postalesio`
- **città:** Postalesio
- **indirizzo:** Via Roma, 4, 23010 Postalesio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sopralapanca-postalesio
- **sito:** http://www.formaggiocaprino.com/
- **Google Maps:** https://maps.google.com/?cid=5903815464136225350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sopralapanca-postalesio.it.html

### 15. Valle degli Alburni
- **id:** `f0f9ada4-2211-4d23-b026-74cee6abd850`
- **source:** onboarding
- **slug:** `valle-degli-alburni-postiglione`
- **città:** Postiglione
- **indirizzo:** Vi Salice, 661, 84026 Postiglione SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valle-degli-alburni-postiglione
- **sito:** http://valledeglialburni.beb.it/
- **Google Maps:** https://maps.google.com/?cid=15536785454919471078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valle-degli-alburni-postiglione.it.html

### 16. Albergo Miramonti
- **id:** `15d9fd36-8d45-4c27-9342-d38b973ac93f`
- **source:** onboarding
- **slug:** `albergo-miramonti-potenza`
- **città:** Potenza
- **indirizzo:** V. Caserma Lucania, 30, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miramonti-potenza
- **sito:** https://www.miramontipotenza.it/
- **Google Maps:** https://maps.google.com/?cid=8959914797663565941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miramonti-potenza.it.html

### 17. Albergo Ristorante La Primula
- **id:** `4f9f4c4f-5da4-420b-99be-4fadcb91cbe6`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-primula-potenza`
- **città:** Potenza
- **indirizzo:** Via delle Primule, 84, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-primula-potenza
- **sito:** http://www.albergolaprimula.it/
- **Google Maps:** https://maps.google.com/?cid=1717101738479847911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-primula-potenza.it.html

### 18. Aparthotel ParKHo
- **id:** `74a1c2ad-d9a8-4cf8-8ec3-54cd35433391`
- **source:** onboarding
- **slug:** `aparthotel-parkho-potenza`
- **città:** Potenza
- **indirizzo:** 4° piano Parcheggio Multipiano Ospedale San Carlo, Via dell'Ateneo Lucano, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-parkho-potenza
- **sito:** http://www.hotelparkho.it/
- **Google Maps:** https://maps.google.com/?cid=5152010133635987338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-parkho-potenza.it.html

### 19. B&B 85centro
- **id:** `b9f83bff-b831-47dd-aeb9-5cd346107df9`
- **source:** onboarding
- **slug:** `b-b-85centro-potenza`
- **città:** Potenza
- **indirizzo:** Via Giuseppe Mazzini, 85, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-85centro-potenza
- **sito:** http://www.85centro.it/
- **Google Maps:** https://maps.google.com/?cid=5124211094824725021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-85centro-potenza.it.html

### 20. B&B Al Ponte
- **id:** `c6224d2f-9f88-4619-b9c6-ae59a17f037b`
- **source:** onboarding
- **slug:** `b-b-al-ponte-potenza`
- **città:** Potenza
- **indirizzo:** Via Giuseppe Mazzini, 17, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-ponte-potenza
- **sito:** http://al-ponte.it/
- **Google Maps:** https://maps.google.com/?cid=998200445521920386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-ponte-potenza.it.html

### 21. B&B Blunotte
- **id:** `cbd852e5-4b5c-4f53-be18-9824599eab08`
- **source:** onboarding
- **slug:** `b-b-blunotte-potenza`
- **città:** Potenza
- **indirizzo:** Via Nicola Vaccaro, 35, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-blunotte-potenza
- **sito:** http://blunottehouse.com/
- **Google Maps:** https://maps.google.com/?cid=7764117684594637785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-blunotte-potenza.it.html

### 22. B&b Geordie's
- **id:** `b62503dd-2458-4193-bc68-28b969ba4e66`
- **source:** onboarding
- **slug:** `b-b-geordie-s-potenza`
- **città:** Potenza
- **indirizzo:** V.le Guglielmo Marconi, 116, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-geordie-s-potenza
- **sito:** http://www.geordieshouse.it/
- **Google Maps:** https://maps.google.com/?cid=1547716948128761113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-geordie-s-potenza.it.html

### 23. B&B Le Stagioni
- **id:** `f3c987f7-42c8-4b1b-8e9c-32bbd9616256`
- **source:** onboarding
- **slug:** `b-b-le-stagioni-potenza`
- **città:** Potenza
- **indirizzo:** Via Ettore Ciccotti, 5, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stagioni-potenza
- **sito:** http://www.beblestagioni.it/
- **Google Maps:** https://maps.google.com/?cid=1049209300679214903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stagioni-potenza.it.html

### 24. B&B Potenza.it
- **id:** `0443a4fb-954e-454b-9123-0fccfb81254f`
- **source:** onboarding
- **slug:** `b-b-potenza-it-potenza`
- **città:** Potenza
- **indirizzo:** V.le Guglielmo Marconi, 122, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-potenza-it-potenza
- **sito:** https://bbpotenza.it/
- **Google Maps:** https://maps.google.com/?cid=10866797679739240929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-potenza-it-potenza.it.html

### 25. Caporella Dimora della via Appia
- **id:** `881a3aeb-1b45-498f-b935-cf0a098a9582`
- **source:** onboarding
- **slug:** `caporella-dimora-della-via-appia-potenza`
- **città:** Potenza
- **indirizzo:** Via Caporella, 28, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caporella-dimora-della-via-appia-potenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6519590191463352530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caporella-dimora-della-via-appia-potenza.it.html

### 26. Dimora della via Appia PRETORIA
- **id:** `6bcdc570-f25e-46f2-92c8-e97483ea808d`
- **source:** onboarding
- **slug:** `dimora-della-via-appia-pretoria-potenza`
- **città:** Potenza
- **indirizzo:** V. Caserma Lucania, 12, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-della-via-appia-pretoria-potenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13551727225010463817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-della-via-appia-pretoria-potenza.it.html

### 27. Family
- **id:** `1a0c6703-1169-4c86-a0ce-6f2ac3950b0e`
- **source:** onboarding
- **slug:** `family-potenza`
- **città:** Potenza
- **indirizzo:** Via Alessandro Manzoni, 20/primo piano, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/family-potenza
- **sito:** https://familypotenza.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=13293137032119591320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/family-potenza.it.html

### 28. IL DIRETTO HOTEL
- **id:** `2c98c54c-71b2-496b-a84c-9f27cbb35c96`
- **source:** onboarding
- **slug:** `il-diretto-hotel-potenza`
- **città:** Potenza
- **indirizzo:** V.le Guglielmo Marconi, 377, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-diretto-hotel-potenza
- **sito:** http://www.hotelildiretto.com/
- **Google Maps:** https://maps.google.com/?cid=11610788568850005556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-diretto-hotel-potenza.it.html

### 29. Open
- **id:** `7003fa27-6c04-4ba4-bc59-14002c177176`
- **source:** onboarding
- **slug:** `open-potenza`
- **città:** Potenza
- **indirizzo:** Viale Seminario Maggiore, 4, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/open-potenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3415499862538098032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/open-potenza.it.html

### 30. Palazzo Brienza
- **id:** `b8b951e0-5890-4e27-ac3d-bf0476baf1c2`
- **source:** onboarding
- **slug:** `palazzo-brienza-potenza`
- **città:** Potenza
- **indirizzo:** Piazza Mario Pagano, 18, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-brienza-potenza
- **sito:** https://www.palazzobrienza.com/
- **Google Maps:** https://maps.google.com/?cid=9329781265103139378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-brienza-potenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
