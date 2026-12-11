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

## Batch 026 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Camping Polsa **
- **id:** `a18f2410-ae32-47b8-b714-4bf3a5658d7d`
- **source:** onboarding
- **slug:** `camping-polsa-ala`
- **città:** Ala
- **indirizzo:** Via Monte Vignola, 11, 38060 Polsa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-polsa-ala
- **sito:** https://polsavacanze.it/campeggio-polsa/
- **Google Maps:** https://maps.google.com/?cid=13054062156192013357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-polsa-ala.it.html

### 2. Casa alla Fontana
- **id:** `d8a94454-2b46-4e6a-aac9-aac66b969b98`
- **source:** onboarding
- **slug:** `casa-alla-fontana-ala`
- **città:** Ala
- **indirizzo:** Via Gubert, 7, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alla-fontana-ala
- **sito:** https://lacadalora.com/accoglienza
- **Google Maps:** https://maps.google.com/?cid=13364157628820724161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alla-fontana-ala.it.html

### 3. Giulio Mountain B&B
- **id:** `22fb9f87-bade-44ef-a0f5-cd0f15be6e30`
- **source:** onboarding
- **slug:** `giulio-mountain-b-b-ala`
- **città:** Ala
- **indirizzo:** Le Ville, 51, 38061 Sega di Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giulio-mountain-b-b-ala
- **sito:** https://giuliobb.it/
- **Google Maps:** https://maps.google.com/?cid=16379271254659197957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giulio-mountain-b-b-ala.it.html

### 4. Hotel Dolomiti - Azzurro Club Vacanze
- **id:** `31448a54-2453-479a-89a4-21807f978098`
- **source:** onboarding
- **slug:** `hotel-dolomiti-azzurro-club-vacanze-ala`
- **città:** Ala
- **indirizzo:** Via Lucciole, 2, 38060 Polsa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-azzurro-club-vacanze-ala
- **sito:** https://www.hoteldolomitiski.it/
- **Google Maps:** https://maps.google.com/?cid=12807042463264422147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-azzurro-club-vacanze-ala.it.html

### 5. Hotel Shangri-La
- **id:** `a615383d-2ba6-4122-b0f9-1a1e961ae088`
- **source:** onboarding
- **slug:** `hotel-shangri-la-ala`
- **città:** Ala
- **indirizzo:** C.so Passo Buole, 13, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-shangri-la-ala
- **sito:** https://www.hotelshangri-la.it/
- **Google Maps:** https://maps.google.com/?cid=9820209186400123696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-shangri-la-ala.it.html

### 6. hotel sole del baldo
- **id:** `64c0ebf0-39c9-4d7c-952e-59194cd7dc53`
- **source:** onboarding
- **slug:** `hotel-sole-del-baldo-ala`
- **città:** Ala
- **indirizzo:** Via de la Pizzagrola, 38060 San Valentino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sole-del-baldo-ala
- **sito:** http://www.hotelsoledelbaldo.com/
- **Google Maps:** https://maps.google.com/?cid=15271510586438231274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sole-del-baldo-ala.it.html

### 7. Il Sogno
- **id:** `e5f0842e-f109-4849-b9c7-bc353db0ca0d`
- **source:** onboarding
- **slug:** `il-sogno-ala`
- **città:** Ala
- **indirizzo:** Via Castelbarco, 10, 38063 Sabbionara TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sogno-ala
- **sito:** http://www.ilsogno-avio.it/
- **Google Maps:** https://maps.google.com/?cid=7440733380390928399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sogno-ala.it.html

### 8. La Pineta
- **id:** `801d41f0-17c9-42e1-a0db-71122993dbae`
- **source:** onboarding
- **slug:** `la-pineta-ala`
- **città:** Ala
- **indirizzo:** C.so Passo Buole, 38, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pineta-ala
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7277710878284622803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pineta-ala.it.html

### 9. Locanda Alpina - Albergo
- **id:** `d82dbf81-9d45-4556-9d5a-f38eb9326976`
- **source:** onboarding
- **slug:** `locanda-alpina-albergo-ala`
- **città:** Ala
- **indirizzo:** Sega di Ala, 37020 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-alpina-albergo-ala
- **sito:** http://www.locandaalpina.it/
- **Google Maps:** https://maps.google.com/?cid=18249604044108390067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-alpina-albergo-ala.it.html

### 10. Rifugio Fos-ce
- **id:** `9a0069e6-b2b2-4579-8cd8-ac2f43105ec2`
- **source:** onboarding
- **slug:** `rifugio-fos-ce-ala`
- **città:** Ala
- **indirizzo:** 38060 San Valentino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-fos-ce-ala
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17881549389909494256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-fos-ce-ala.it.html

### 11. AGRITURISMO EDELWEISS PRALI
- **id:** `1f091bee-c1fd-48d1-9d27-2712320a9f93`
- **source:** onboarding
- **slug:** `agriturismo-edelweiss-prali-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** 10060 Pomieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-edelweiss-prali-ala-di-stura
- **sito:** http://agriturismo-edelweiss-prali.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=16081267618966789998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-edelweiss-prali-ala-di-stura.it.html

### 12. ALBERGO RISTORANTE ALA DA SILLA DI CASTAGNERI
- **id:** `3765f26c-3954-4455-9422-e2839999487f`
- **source:** onboarding
- **slug:** `albergo-ristorante-ala-da-silla-di-castagneri-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Villar, 10, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ala-da-silla-di-castagneri-ala-di-stura
- **sito:** http://www.albergoristoranteala.it/
- **Google Maps:** https://maps.google.com/?cid=811595897177603077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ala-da-silla-di-castagneri-ala-di-stura.it.html

### 13. B&B Ca' D'ambra
- **id:** `f08a77b4-6488-46ae-b602-7fdfe8b60590`
- **source:** onboarding
- **slug:** `b-b-ca-d-ambra-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Monti, 1, 10070 Bonzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-d-ambra-ala-di-stura
- **sito:** http://www.cadambra.com/
- **Google Maps:** https://maps.google.com/?cid=11275531061859569523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-d-ambra-ala-di-stura.it.html

### 14. B&B La Crestolina - CIN IT001003C1VBAR23UF
- **id:** `a290988e-a081-46ee-b042-846971b88274`
- **source:** onboarding
- **slug:** `b-b-la-crestolina-cin-it001003c1vbar23uf-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Frazione Cresto, 49, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-crestolina-cin-it001003c1vbar23uf-ala-di-stura
- **sito:** http://www.lacrestolina.it/
- **Google Maps:** https://maps.google.com/?cid=8505878960735239011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-crestolina-cin-it001003c1vbar23uf-ala-di-stura.it.html

### 15. baite del baus
- **id:** `13c4e859-1f21-437c-947d-4c3131c1e77c`
- **source:** onboarding
- **slug:** `baite-del-baus-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Frazione Martassina, 33, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baite-del-baus-ala-di-stura
- **sito:** http://www.baitapanoramica.it/
- **Google Maps:** https://maps.google.com/?cid=14952648793164014251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baite-del-baus-ala-di-stura.it.html

### 16. bnbuja
- **id:** `95a66755-0bbc-418a-ad09-811c10b5eb70`
- **source:** onboarding
- **slug:** `bnbuja-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Frazione Mondrone, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnbuja-ala-di-stura
- **sito:** http://www.bnbuja.com/
- **Google Maps:** https://maps.google.com/?cid=9089533938513952693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnbuja-ala-di-stura.it.html

### 17. Grand Hotel Ala di Stura
- **id:** `1d813451-414e-424a-abbc-af2b70445587`
- **source:** onboarding
- **slug:** `grand-hotel-ala-di-stura-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Pian del Tetto, 2, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-ala-di-stura-ala-di-stura
- **sito:** http://www.grandhotelaladistura.it/
- **Google Maps:** https://maps.google.com/?cid=11224098870150672277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-ala-di-stura-ala-di-stura.it.html

### 18. Hotel Raggio di Sole
- **id:** `c4f85651-805a-46c1-a324-5875cf4b919a`
- **source:** onboarding
- **slug:** `hotel-raggio-di-sole-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Ceres, 7, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-raggio-di-sole-ala-di-stura
- **sito:** http://www.hotelraggiodisole.it/
- **Google Maps:** https://maps.google.com/?cid=5898623262301808056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-raggio-di-sole-ala-di-stura.it.html

### 19. il nido d'Ala
- **id:** `7f6e294b-e896-4e71-9af8-9f237d845251`
- **source:** onboarding
- **slug:** `il-nido-d-ala-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Ceres, 15, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-d-ala-ala-di-stura
- **sito:** https://www.booking.com/hotel/it/il-nido-d-ala.it.html?aid=356980&label=gog235jc-1FCAsocUINaWwtbmlkby1kLWFsYUgUWANocYgBAZgBFLgBGMgBDdgBAegBAfgBAogCAagCBLgCjIuGvwbAAgHSAiQyOTc4OTNhZS03YzM3LTQ5NjgtYWY1MS1kODQ1ZjhmYjI5YmLYAgXgAgE&sid=67adad4e688317022e7155805d0b4d54&dest_id=-110066&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1742833061&srpvid=a6f17286ed600605&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=11301683052679615070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-d-ala-ala-di-stura.it.html

### 20. Rifugio Lungimala
- **id:** `e5be9820-5ff3-422b-8564-b2bdb56e3783`
- **source:** onboarding
- **slug:** `rifugio-lungimala-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-lungimala-ala-di-stura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7866588890462705463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-lungimala-ala-di-stura.it.html

### 21. Villa Biino 200s
- **id:** `e9e3bfa7-95c4-4ef7-b0de-fa0e192d5dc3`
- **source:** onboarding
- **slug:** `villa-biino-200s-ala-di-stura`
- **città:** Ala di Stura
- **indirizzo:** Via Balme, 19, 10070 Ala di Stura TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-biino-200s-ala-di-stura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13810317849237482430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-biino-200s-ala-di-stura.it.html

### 22. Agriturismo Alagna
- **id:** `39c38f76-bf10-4462-ab3d-1594cd29755a`
- **source:** onboarding
- **slug:** `agriturismo-alagna-alagna`
- **città:** Alagna
- **indirizzo:** Frazione Rusa, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alagna-alagna
- **sito:** http://www.agriturismoalagna.com/
- **Google Maps:** https://maps.google.com/?cid=628825880983234576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alagna-alagna.it.html

### 23. Albergo Montagna di Luce
- **id:** `4ac2e9df-a3e9-4ee5-a88d-6b28c95f456d`
- **source:** onboarding
- **slug:** `albergo-montagna-di-luce-alagna`
- **città:** Alagna
- **indirizzo:** Frazione Pedemonte, 19, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-montagna-di-luce-alagna
- **sito:** https://www.montagnadiluce.it/
- **Google Maps:** https://maps.google.com/?cid=1781698856565545757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-montagna-di-luce-alagna.it.html

### 24. Albergo Monte Rosa
- **id:** `9c65f1fe-819a-4c77-a75a-4522cbad43b7`
- **source:** onboarding
- **slug:** `albergo-monte-rosa-alagna`
- **città:** Alagna
- **indirizzo:** Piazza degli alberghi, 12, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-monte-rosa-alagna
- **sito:** http://www.hotelmonterosa-alagna.it/
- **Google Maps:** https://maps.google.com/?cid=4339885451252283823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-monte-rosa-alagna.it.html

### 25. B&B Alpe Sattal
- **id:** `309b3b64-5797-4d70-ae64-a2e21d5017ff`
- **source:** onboarding
- **slug:** `b-b-alpe-sattal-alagna`
- **città:** Alagna
- **indirizzo:** Loc. Alpe Sattal, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alpe-sattal-alagna
- **sito:** http://www.alpesattal.com/
- **Google Maps:** https://maps.google.com/?cid=7697611019022978590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alpe-sattal-alagna.it.html

### 26. Casa dei Fiori
- **id:** `521fad9e-ec0b-4f9c-84a0-c0c76838024d`
- **source:** onboarding
- **slug:** `casa-dei-fiori-alagna`
- **città:** Alagna
- **indirizzo:** Frazione Bonda, 28, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-fiori-alagna
- **sito:** https://www.facebook.com/residencecasadeifiori/
- **Google Maps:** https://maps.google.com/?cid=11363618333411031788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-fiori-alagna.it.html

### 27. Hotel Cristallo Alagna Valsesia
- **id:** `6feed949-a956-4f65-bec8-4874c8ec8125`
- **source:** onboarding
- **slug:** `hotel-cristallo-alagna-valsesia-alagna`
- **città:** Alagna
- **indirizzo:** Piazza Degli Alberghi, 7, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-alagna-valsesia-alagna
- **sito:** https://www.cristalloalagna.it/
- **Google Maps:** https://maps.google.com/?cid=4828122586608079458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-alagna-valsesia-alagna.it.html

### 28. Hotel NH Collection Alagna Mirtillo Rosso
- **id:** `371ef3f0-d3cf-4d63-b20a-ecbaa608db7b`
- **source:** onboarding
- **slug:** `hotel-nh-collection-alagna-mirtillo-rosso-alagna`
- **città:** Alagna
- **indirizzo:** Strada della Barriera, 8, 13021 Riva Valdobbia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-alagna-mirtillo-rosso-alagna
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-alagna-mirtillo-rosso?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=16967201671420069469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-alagna-mirtillo-rosso-alagna.it.html

### 29. L'aria di Casa
- **id:** `57760c82-3045-4e12-a07c-74665a6e0df6`
- **source:** onboarding
- **slug:** `l-aria-di-casa-alagna`
- **città:** Alagna
- **indirizzo:** Via Martiri della Libertà incrocio, Via dei Walser, 39, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aria-di-casa-alagna
- **sito:** http://www.alagnabb.it/
- **Google Maps:** https://maps.google.com/?cid=4278174595839666519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aria-di-casa-alagna.it.html

### 30. Mh Olen Hotel
- **id:** `e9fe7d05-1bc9-480a-94ce-0f199081a541`
- **source:** onboarding
- **slug:** `mh-olen-hotel-alagna`
- **città:** Alagna
- **indirizzo:** Frazione Bonda, 17, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mh-olen-hotel-alagna
- **sito:** https://olen.mhhotels.it/
- **Google Maps:** https://maps.google.com/?cid=14286941876134553878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mh-olen-hotel-alagna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
