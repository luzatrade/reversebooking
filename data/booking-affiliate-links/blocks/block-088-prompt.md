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

## Batch 088 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Forzello
- **id:** `ac8be00b-a2ae-4acc-99c6-424343c0709a`
- **source:** onboarding
- **slug:** `agriturismo-forzello-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Brenta Ariano, 25, 45012 Ariano RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-forzello-ariano-nel-polesine
- **sito:** https://www.agriturismoforzello.it/
- **Google Maps:** https://maps.google.com/?cid=7959071020927426941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-forzello-ariano-nel-polesine.it.html

### 2. B&B Da Toni
- **id:** `63ded8fa-664b-4fe7-94bd-5bd746f170ce`
- **source:** onboarding
- **slug:** `b-b-da-toni-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Dottor Maddalena, 68, 45019 Taglio di Po RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-toni-ariano-nel-polesine
- **sito:** http://bebdatoni.it/
- **Google Maps:** https://maps.google.com/?cid=3556212535730601878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-toni-ariano-nel-polesine.it.html

### 3. Ca'Mia Rooms
- **id:** `7766e846-7362-4cb9-8294-544f3179efa8`
- **source:** onboarding
- **slug:** `ca-mia-rooms-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Giacomo Matteotti, 222, 45018 Ca' Tiepolo RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-mia-rooms-ariano-nel-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6050070336292819384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-mia-rooms-ariano-nel-polesine.it.html

### 4. Locanda Yanis
- **id:** `79358438-739f-4762-a4c9-c57f73fff1c8`
- **source:** onboarding
- **slug:** `locanda-yanis-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Romea, 193, 44026 Zona Industriale Mesola FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-yanis-ariano-nel-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15507539111563845977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-yanis-ariano-nel-polesine.it.html

### 5. Agriturismo il Borgo
- **id:** `dd826cf2-e103-4ebc-9b71-4e4a5ce689b3`
- **source:** onboarding
- **slug:** `agriturismo-il-borgo-ariccia`
- **città:** Ariccia
- **indirizzo:** 00072, Via Colli S. Paolo, 13, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-borgo-ariccia
- **sito:** http://www.ilborgoariccia.it/
- **Google Maps:** https://maps.google.com/?cid=8790366895064455441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-borgo-ariccia.it.html

### 6. Albergo Ristorante Fontana di Papa
- **id:** `93be73af-fe0e-49df-8ae6-0eddc4e8a527`
- **source:** onboarding
- **slug:** `albergo-ristorante-fontana-di-papa-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Nettunense, km 12, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-fontana-di-papa-ariccia
- **sito:** http://www.aldodicesimo.com/
- **Google Maps:** https://maps.google.com/?cid=5889875117317545480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-fontana-di-papa-ariccia.it.html

### 7. B&B Il Melograno
- **id:** `9591df98-ffbc-44ba-b60c-1b4939db5e2f`
- **source:** onboarding
- **slug:** `b-b-il-melograno-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Appia Nuova, 7, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-ariccia
- **sito:** http://www.melogranobb.com/
- **Google Maps:** https://maps.google.com/?cid=553555390370679656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-ariccia.it.html

### 8. GiGi
- **id:** `e39f6fdb-d58b-462c-9002-92a9787ad3c8`
- **source:** onboarding
- **slug:** `gigi-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Rufelli, 75, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gigi-ariccia
- **sito:** https://www.bed-and-breakfast.it/it/lazio/gigi-ariccia/13728?registrato=1
- **Google Maps:** https://maps.google.com/?cid=16566161745311327035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gigi-ariccia.it.html

### 9. Hotel California
- **id:** `72d57973-fe69-4ab4-9893-e9524c1b725c`
- **source:** onboarding
- **slug:** `hotel-california-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Quarto Negroni, 46, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-california-ariccia
- **sito:** http://www.hcalifornia.com/
- **Google Maps:** https://maps.google.com/?cid=8521101921188747157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-california-ariccia.it.html

### 10. Hotel Ristorante Villa Aricia
- **id:** `b5843bc4-19c5-469d-a323-2c354dcba139`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-aricia-ariccia`
- **città:** Ariccia
- **indirizzo:** Via dei Villini, 4-6, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-aricia-ariccia
- **sito:** http://www.hotelvillaricia.com/
- **Google Maps:** https://maps.google.com/?cid=16323188244574123499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-aricia-ariccia.it.html

### 11. Hotel Ristorante Villa Robinia
- **id:** `b032af15-30da-46ae-8d99-ae373f5dea1b`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-robinia-ariccia`
- **città:** Ariccia
- **indirizzo:** Viale Fratelli Rosselli, 19, 00045 Genzano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-robinia-ariccia
- **sito:** http://www.hotelvillarobinia.it/
- **Google Maps:** https://maps.google.com/?cid=1069678487782595880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-robinia-ariccia.it.html

### 12. La Vista Agriturismo Boutique
- **id:** `a9414a86-5974-4fd8-822f-30ee536e11d7`
- **source:** onboarding
- **slug:** `la-vista-agriturismo-boutique-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Prelatura, 12, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vista-agriturismo-boutique-ariccia
- **sito:** http://www.lavistagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=4011536080495022408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vista-agriturismo-boutique-ariccia.it.html

### 13. Maison Martina
- **id:** `63b67d89-6316-4f57-950e-1510767475b0`
- **source:** onboarding
- **slug:** `maison-martina-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Quinto Labieno Partico, 7, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-martina-ariccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4471960715307266151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-martina-ariccia.it.html

### 14. Maison3g
- **id:** `0b76106f-ca48-4c11-b523-9a7e6bd3aec4`
- **source:** onboarding
- **slug:** `maison3g-ariccia`
- **città:** Ariccia
- **indirizzo:** Via dell'Uccelliera, 102, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison3g-ariccia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6243269812113407864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison3g-ariccia.it.html

### 15. Mia Rooms Ariccia
- **id:** `036ca393-4622-4bfa-80d6-33a7b82dc62a`
- **source:** onboarding
- **slug:** `mia-rooms-ariccia-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Pagliarozza, 5-7, 00072 Ariccia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mia-rooms-ariccia-ariccia
- **sito:** https://miarooms.com/
- **Google Maps:** https://maps.google.com/?cid=9217264080299815997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mia-rooms-ariccia-ariccia.it.html

### 16. Monte Due Torri Agriturismo
- **id:** `dfb1b568-5d8e-4dea-a674-d266b0ace49a`
- **source:** onboarding
- **slug:** `monte-due-torri-agriturismo-ariccia`
- **città:** Ariccia
- **indirizzo:** Via Montegiove Nuovo, 77, 00045 Genzano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-due-torri-agriturismo-ariccia
- **sito:** http://www.monteduetorri.it/
- **Google Maps:** https://maps.google.com/?cid=10087088065777550186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-due-torri-agriturismo-ariccia.it.html

### 17. Il Castello Bed&Breakfast
- **id:** `b71f4cea-6850-472c-bf84-c14734a8788f`
- **source:** onboarding
- **slug:** `il-castello-bed-breakfast-airola`
- **città:** Arienzo
- **indirizzo:** Via S. Pasquale, 21, 81021 Arienzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-bed-breakfast-airola
- **sito:** https://rsrvbr.com/hotel/it/il-castello-bed-amp-breakfast
- **Google Maps:** https://maps.google.com/?cid=2639782829581378233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-bed-breakfast-airola.it.html

### 18. Palazzo Murat Luxury Rooms
- **id:** `e1d5a93f-acc4-44e7-b5c9-dfeda1e33846`
- **source:** onboarding
- **slug:** `palazzo-murat-luxury-rooms-airola`
- **città:** Arienzo
- **indirizzo:** Via Annunziata, 24, 81021 Arienzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-murat-luxury-rooms-airola
- **sito:** https://palazzomuratluxuryrooms.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=2116528599322459766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-murat-luxury-rooms-airola.it.html

### 19. B&B Il Piccolo Leone
- **id:** `e4fc2663-6bad-419d-a661-6d51ef2fcf7f`
- **source:** onboarding
- **slug:** `b-b-il-piccolo-leone-arignano`
- **città:** Arignano
- **indirizzo:** Via Tetti Chiaffredo, 14, 10020 Arignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piccolo-leone-arignano
- **sito:** http://www.piccololeone.it/
- **Google Maps:** https://maps.google.com/?cid=4150315049673803820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piccolo-leone-arignano.it.html

### 20. Rocca di Arignano
- **id:** `16330497-cf5d-46e1-8602-e56bfc8ea366`
- **source:** onboarding
- **slug:** `rocca-di-arignano-arignano`
- **città:** Arignano
- **indirizzo:** Via Gino Lisa, 16, 10020 Arignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rocca-di-arignano-arignano
- **sito:** http://www.roccadiarignano.it/
- **Google Maps:** https://maps.google.com/?cid=17293726508379869477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rocca-di-arignano-arignano.it.html

### 21. Agriturismo Aradoni' di Antonello Manca Mameli - Agriturismo Aritzo
- **id:** `9104512a-a0a7-4ed6-8e2f-99addd908727`
- **source:** onboarding
- **slug:** `agriturismo-aradoni-di-antonello-manca-mameli-ag-belv`
- **città:** Aritzo
- **indirizzo:** SS295, Snc, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aradoni-di-antonello-manca-mameli-ag-belv
- **sito:** https://www.facebook.com/aritzo/
- **Google Maps:** https://maps.google.com/?cid=2833162061610223430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aradoni-di-antonello-manca-mameli-ag-belv.it.html

### 22. Aurora Paba
- **id:** `94f1bfb1-4744-4ed0-ab06-18870fba3fcc`
- **source:** onboarding
- **slug:** `aurora-paba-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Margherita, 16, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aurora-paba-aritzo
- **sito:** https://www.facebook.com/lagrifoglio.aritzo
- **Google Maps:** https://maps.google.com/?cid=13807581544527516926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aurora-paba-aritzo.it.html

### 23. Bed and Breakfast - La Baita di Aritzo
- **id:** `bb00abf5-1acc-4c82-b4f6-29a04ea0db8a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-baita-di-aritzo-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Bigna e Mariccu, 4, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-baita-di-aritzo-aritzo
- **sito:** http://www.labaita.eu/
- **Google Maps:** https://maps.google.com/?cid=17678411076100924811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-baita-di-aritzo-aritzo.it.html

### 24. Bed and Breakfast "Al Rifugio"
- **id:** `b6ad48d8-e47b-43a9-8de6-eff570a3abf1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-al-rifugio-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Nuova, 2, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-al-rifugio-aritzo
- **sito:** http://web.tiscali.it/alrifugio
- **Google Maps:** https://maps.google.com/?cid=15849152437141563000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-al-rifugio-aritzo.it.html

### 25. bed breakfast sa jinta
- **id:** `04d62625-54a6-4f60-a40d-173d43d23496`
- **source:** onboarding
- **slug:** `bed-breakfast-sa-jinta-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Alfonso Lamarmora, n8, 08030 Belvì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sa-jinta-aritzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5185787881277583031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sa-jinta-aritzo.it.html

### 26. Chalet su Foxile
- **id:** `fb827858-d646-4586-ab33-8e8c5ac47fa4`
- **source:** onboarding
- **slug:** `chalet-su-foxile-aritzo`
- **città:** Aritzo
- **indirizzo:** Loc. Gidilau, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-su-foxile-aritzo
- **sito:** http://www.sufoxile.it/
- **Google Maps:** https://maps.google.com/?cid=510525338389566436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-su-foxile-aritzo.it.html

### 27. Cucina Tipica Hotel Ristorante Edera di Cadau Marianna
- **id:** `50b56e81-e958-4838-9429-dcaf1d15ce3a`
- **source:** onboarding
- **slug:** `cucina-tipica-hotel-ristorante-edera-di-cadau-ma-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Roma, 40, 08030 Belvì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cucina-tipica-hotel-ristorante-edera-di-cadau-ma-aritzo
- **sito:** http://www.hotelederabelvi.it/
- **Google Maps:** https://maps.google.com/?cid=8349181927731037649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cucina-tipica-hotel-ristorante-edera-di-cadau-ma-aritzo.it.html

### 28. hotel la capannina
- **id:** `c131704e-a50a-4453-b7c1-2a3a030e6e2f`
- **source:** onboarding
- **slug:** `hotel-la-capannina-aritzo`
- **città:** Aritzo
- **indirizzo:** Via Antonio Maxia, 78, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-capannina-aritzo
- **sito:** http://www.hotelcapanninaritzo.it/
- **Google Maps:** https://maps.google.com/?cid=16267679214645280552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-capannina-aritzo.it.html

### 29. Hotel Moderno
- **id:** `baac2a3a-fc91-445d-a216-2915c0728119`
- **source:** onboarding
- **slug:** `hotel-moderno-aritzo`
- **città:** Aritzo
- **indirizzo:** Viale Kennedy, 6, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-aritzo
- **sito:** https://hotel-moderno.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=3820166368472518091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-aritzo.it.html

### 30. Hotel Sa Muvara
- **id:** `ac98bc09-9a78-41af-b023-9256802f096c`
- **source:** onboarding
- **slug:** `hotel-sa-muvara-aritzo`
- **città:** Aritzo
- **indirizzo:** Viale Kennedy, 33, 08031 Aritzo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sa-muvara-aritzo
- **sito:** https://www.hotelsamuvara.it/
- **Google Maps:** https://maps.google.com/?cid=15447788560169933885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sa-muvara-aritzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
