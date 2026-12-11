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

## Batch 134 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. MAB - Maison des Artistes Bard
- **id:** `d356df0e-4dbb-44bc-b9d1-81faa63fd5ef`
- **source:** onboarding
- **slug:** `mab-maison-des-artistes-bard-bard`
- **città:** Bard
- **indirizzo:** Piazza Cavour, 3, 11020 Bard AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mab-maison-des-artistes-bard-bard
- **sito:** https://maisondesartistesbard.it/
- **Google Maps:** https://maps.google.com/?cid=16706055685305557196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mab-maison-des-artistes-bard-bard.it.html

### 2. LA VIGNA - Agriturismo
- **id:** `d09e39b6-1a6d-433f-b796-0a7b7442cc8a`
- **source:** onboarding
- **slug:** `la-vigna-agriturismo-bardello-con-malgesso-e-bregano`
- **città:** Bardello con Malgesso e Bregano
- **indirizzo:** Via Campeggio, 257, 21009 Malgesso VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigna-agriturismo-bardello-con-malgesso-e-bregano
- **sito:** http://www.lavignalagomaggiore.it/
- **Google Maps:** https://maps.google.com/?cid=14753408655318991269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigna-agriturismo-bardello-con-malgesso-e-bregano.it.html

### 3. Marconi 11
- **id:** `9bf87bb6-0eac-4628-917b-a72b23e448a9`
- **source:** onboarding
- **slug:** `marconi-11-bardello-con-malgesso-e-bregano`
- **città:** Bardello con Malgesso e Bregano
- **indirizzo:** Via Marconi, 11, 21009 Bardello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marconi-11-bardello-con-malgesso-e-bregano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3765384687944753165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marconi-11-bardello-con-malgesso-e-bregano.it.html

### 4. Agriturismo e Ristorante Ca’ d’Alfieri
- **id:** `7be650f6-d5d4-4973-bef6-20f330f77a1b`
- **source:** onboarding
- **slug:** `agriturismo-e-ristorante-ca-d-alfieri-bardi`
- **città:** Bardi
- **indirizzo:** Località Predario, 29, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-ristorante-ca-d-alfieri-bardi
- **sito:** http://www.cadalfieri.it/
- **Google Maps:** https://maps.google.com/?cid=3970664548382263344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-ristorante-ca-d-alfieri-bardi.it.html

### 5. Agriturismo Podere Barzia
- **id:** `8bea1144-5bbf-42a4-9bc0-01ff634e82a4`
- **source:** onboarding
- **slug:** `agriturismo-podere-barzia-bardi`
- **città:** Bardi
- **indirizzo:** loc.Barzia, 226, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-barzia-bardi
- **sito:** https://www.poderebarzia.it/
- **Google Maps:** https://maps.google.com/?cid=4897969025233445525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-barzia-bardi.it.html

### 6. B & B Le Sei Dame
- **id:** `c6739fa8-e6f7-439d-84bc-eb36442b1848`
- **source:** onboarding
- **slug:** `b-b-le-sei-dame-bardi`
- **città:** Bardi
- **indirizzo:** Via Giordani, 18, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-sei-dame-bardi
- **sito:** http://www.leseidame.it/
- **Google Maps:** https://maps.google.com/?cid=14304898863234195903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-sei-dame-bardi.it.html

### 7. Ca' del Grano
- **id:** `d8c10da2-7e1d-47d8-9e2a-d2b16e06edc4`
- **source:** onboarding
- **slug:** `ca-del-grano-bardi`
- **città:** Bardi
- **indirizzo:** Via S. Francesco, 5, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-grano-bardi
- **sito:** https://www.cadelgrano.it/
- **Google Maps:** https://maps.google.com/?cid=16293754056247830053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-grano-bardi.it.html

### 8. Il pozzo e la macina romantic country-chic b&b
- **id:** `a200a131-afcd-49db-a50e-eff11240f4cc`
- **source:** onboarding
- **slug:** `il-pozzo-e-la-macina-romantic-country-chic-b-b-bardi`
- **città:** Bardi
- **indirizzo:** Località Fornace, 194, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pozzo-e-la-macina-romantic-country-chic-b-b-bardi
- **sito:** https://www.bbilpozzoelamacina.it/
- **Google Maps:** https://maps.google.com/?cid=6664828034348453970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pozzo-e-la-macina-romantic-country-chic-b-b-bardi.it.html

### 9. Prati dei Campassi
- **id:** `4ab278bf-b1a4-49ea-b56c-8504d7a86af5`
- **source:** onboarding
- **slug:** `prati-dei-campassi-bardi`
- **città:** Bardi
- **indirizzo:** Loc. Predario, 26, 43032 Bardi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prati-dei-campassi-bardi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14043393894501494195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prati-dei-campassi-bardi.it.html

### 10. Villaggio Turistico Il Falco
- **id:** `7676e2f9-c4dd-46c8-b9cb-a685b57c6364`
- **source:** onboarding
- **slug:** `villaggio-turistico-il-falco-bardi`
- **città:** Bardi
- **indirizzo:** Località Pessola, 110, 43049 Pessola PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-turistico-il-falco-bardi
- **sito:** http://www.villaggioturisticoilfalco.com/
- **Google Maps:** https://maps.google.com/?cid=2889980142587202288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-turistico-il-falco-bardi.it.html

### 11. Albergo Ristorante San Nicolo
- **id:** `0c390ba9-a347-45fb-83b7-93e9f56c54d2`
- **source:** onboarding
- **slug:** `albergo-ristorante-san-nicolo-bardineto`
- **città:** Bardineto
- **indirizzo:** Via A. Roascio, 15, 17020 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-san-nicolo-bardineto
- **sito:** https://sannicolobardineto.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=15963739289470431910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-san-nicolo-bardineto.it.html

### 12. Ca du 5°
- **id:** `182516da-b76a-4a43-bf52-91bc76f7f795`
- **source:** onboarding
- **slug:** `ca-du-5-bardineto`
- **città:** Bardineto
- **indirizzo:** Via Lavrio, 89, 17020 Bardino Nuovo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-du-5-bardineto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10329504616900517100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-du-5-bardineto.it.html

### 13. Fratelli Oddone
- **id:** `d1a2b6f0-02f6-47f0-83eb-062b5bfd7fa6`
- **source:** onboarding
- **slug:** `fratelli-oddone-bardineto`
- **città:** Bardineto
- **indirizzo:** Via Martino, 13, 17020 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fratelli-oddone-bardineto
- **sito:** http://agriturismooddone.com/
- **Google Maps:** https://maps.google.com/?cid=4945323134491616916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fratelli-oddone-bardineto.it.html

### 14. Hotel Maria nella Ristorante
- **id:** `9cb7fbca-8631-4be1-8f2d-7bb8688556eb`
- **source:** onboarding
- **slug:** `hotel-maria-nella-ristorante-alto`
- **città:** Bardineto
- **indirizzo:** Via Cave, 1, 17057 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-nella-ristorante-alto
- **sito:** https://www.hotelmarianella.com/
- **Google Maps:** https://maps.google.com/?cid=1393095001911790240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-nella-ristorante-alto.it.html

### 15. Hotel Momora
- **id:** `a4b6ff9c-21e4-48df-be5d-ff25fe234adb`
- **source:** onboarding
- **slug:** `hotel-momora-alto`
- **città:** Bardineto
- **indirizzo:** Piazza vittorio veneto, 17020 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-momora-alto
- **sito:** https://www.hotelmomora.com/
- **Google Maps:** https://maps.google.com/?cid=7489131365970481773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-momora-alto.it.html

### 16. Kalimera
- **id:** `dac1ed86-23f9-4d80-89f2-fb413b63e1c6`
- **source:** onboarding
- **slug:** `kalimera-alto`
- **città:** Bardineto
- **indirizzo:** Via Tembien, 1, 17020 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalimera-alto
- **sito:** http://www.kalimerabardineto.it/
- **Google Maps:** https://maps.google.com/?cid=3929872832110897106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalimera-alto.it.html

### 17. Locanda da Teresa
- **id:** `a037ec08-01ef-45f4-8ff9-6612634ec6c1`
- **source:** onboarding
- **slug:** `locanda-da-teresa-alto`
- **città:** Bardineto
- **indirizzo:** Piazza Milite Ignoto, 4, 17057 Bardineto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-teresa-alto
- **sito:** https://locanda-da-teresa.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=2000032819847269795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-teresa-alto.it.html

### 18. Art Hotel Ventaglio
- **id:** `c984cc59-1f89-40e3-9796-24634a433c8b`
- **source:** onboarding
- **slug:** `art-hotel-ventaglio-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Campagnola, 52, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-ventaglio-bardolino
- **sito:** https://hventaglio.it/
- **Google Maps:** https://maps.google.com/?cid=1654362151965131595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-ventaglio-bardolino.it.html

### 19. B&B Lucy Bardolino
- **id:** `5e12fada-e902-493a-8083-c305e9563c84`
- **source:** onboarding
- **slug:** `b-b-lucy-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Marconi, 28/1, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lucy-bardolino-bardolino
- **sito:** http://bblucybardolino.it/
- **Google Maps:** https://maps.google.com/?cid=3015834876135218665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lucy-bardolino-bardolino.it.html

### 20. Hotel Al Sole Bardolino
- **id:** `8cf98802-1f0f-4014-814a-d6a73ae3c5ba`
- **source:** onboarding
- **slug:** `hotel-al-sole-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via S. Colombano, 5, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-sole-bardolino-bardolino
- **sito:** http://www.alsole.it/
- **Google Maps:** https://maps.google.com/?cid=4926245070410177443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-sole-bardolino-bardolino.it.html

### 21. Hotel Bardolino
- **id:** `820c912e-b4fe-4a99-a6e7-217f2f74f0aa`
- **source:** onboarding
- **slug:** `hotel-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Santa Cristina, 19, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bardolino-bardolino
- **sito:** http://www.hbardolino.it/
- **Google Maps:** https://maps.google.com/?cid=8726278299342458290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bardolino-bardolino.it.html

### 22. Hotel Campagnola
- **id:** `57544439-4349-4bf5-887f-15474e23d73b`
- **source:** onboarding
- **slug:** `hotel-campagnola-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Santa Cristina, 30, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campagnola-bardolino
- **sito:** http://www.hcampagnola.com/
- **Google Maps:** https://maps.google.com/?cid=5607693509891298163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campagnola-bardolino.it.html

### 23. Hotel Capri Bardolino
- **id:** `0ede402f-7cf6-4aca-80bd-548818a14737`
- **source:** onboarding
- **slug:** `hotel-capri-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Mirabello, 21, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capri-bardolino-bardolino
- **sito:** http://www.hotel-capri.com/
- **Google Maps:** https://maps.google.com/?cid=14460896545814731725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capri-bardolino-bardolino.it.html

### 24. Hotel Marina
- **id:** `d5e1ee83-7155-4f65-b109-bd2550bdc491`
- **source:** onboarding
- **slug:** `hotel-marina-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Marconi, 15, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marina-bardolino
- **sito:** http://www.hotel-marina.it/
- **Google Maps:** https://maps.google.com/?cid=2401789880471405793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marina-bardolino.it.html

### 25. Hotel Maximilian Bardolino
- **id:** `779805ff-5e5a-4b00-8926-7eaa10200224`
- **source:** onboarding
- **slug:** `hotel-maximilian-bardolino-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Nicolò Copernico, 2, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maximilian-bardolino-bardolino
- **sito:** http://hmaximilian.it/
- **Google Maps:** https://maps.google.com/?cid=4986076137048297352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maximilian-bardolino-bardolino.it.html

### 26. Hotel Namia by Dori
- **id:** `1d7e3adc-a36f-4091-88c1-996d7b154114`
- **source:** onboarding
- **slug:** `hotel-namia-by-dori-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Fosse, 20, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-namia-by-dori-bardolino
- **sito:** https://www.hotelnamia.com/
- **Google Maps:** https://maps.google.com/?cid=15471793704300578782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-namia-by-dori-bardolino.it.html

### 27. Hotel Nettuno
- **id:** `f8de01ed-8d49-4bce-a44d-bee00b23d222`
- **source:** onboarding
- **slug:** `hotel-nettuno-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Dante Alighieri, 41, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nettuno-bardolino
- **sito:** http://www.hotelnettunobardolino.com/
- **Google Maps:** https://maps.google.com/?cid=15727551929710693845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nettuno-bardolino.it.html

### 28. Hotel Sportsman
- **id:** `5d61d6b1-d308-418e-97eb-cbb11a0781ae`
- **source:** onboarding
- **slug:** `hotel-sportsman-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Gardesana dell'Acqua, 17, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sportsman-bardolino
- **sito:** http://www.hotelsportsman.com/
- **Google Maps:** https://maps.google.com/?cid=14893220064880191383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sportsman-bardolino.it.html

### 29. Hotel Valbella
- **id:** `839b6af2-3d51-437b-a628-bdf968686feb`
- **source:** onboarding
- **slug:** `hotel-valbella-affi`
- **città:** Bardolino
- **indirizzo:** Via S. Colombano, 38, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valbella-affi
- **sito:** http://www.valbellabardolino.com/
- **Google Maps:** https://maps.google.com/?cid=11711620534517098197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valbella-affi.it.html

### 30. Solho Hotel 4 stelle S
- **id:** `0d5425ec-67c2-46e8-b4dd-7339fd71c2e1`
- **source:** onboarding
- **slug:** `solho-hotel-4-stelle-s-bardolino`
- **città:** Bardolino
- **indirizzo:** Via Borgo Cavour, 38, 37011 Bardolino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solho-hotel-4-stelle-s-bardolino
- **sito:** https://www.solhohotelbardolino.com/?utm_source=google&utm_medium=organic&utm_campaign=gmb
- **Google Maps:** https://maps.google.com/?cid=2623193050310880101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solho-hotel-4-stelle-s-bardolino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
