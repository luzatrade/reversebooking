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

## Batch 476 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. AS Hotel Monza
- **id:** `9fdfdc8e-44cd-4307-8991-2fcb17b8d77a`
- **source:** onboarding
- **slug:** `as-hotel-monza-monza`
- **città:** Monza
- **indirizzo:** Viale Lombardia, 76/78, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/as-hotel-monza-monza
- **sito:** http://www.ashotels.it/as-hotel-monza
- **Google Maps:** https://maps.google.com/?cid=13136154666842213098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/as-hotel-monza-monza.it.html

### 2. B&B HOTEL Milano Monza
- **id:** `03248e58-7484-4466-b8ef-405c252691c9`
- **source:** onboarding
- **slug:** `b-b-hotel-milano-monza-monza`
- **città:** Monza
- **indirizzo:** Via Lario, 19, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-milano-monza-monza
- **sito:** https://www.hotel-bb.com/it/hotel/milano-monza?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=16623451386632073335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-milano-monza-monza.it.html

### 3. Carro Rooms
- **id:** `0bdf6751-bd69-4ec1-9972-0c42c8855b63`
- **source:** onboarding
- **slug:** `carro-rooms-monza`
- **città:** Monza
- **indirizzo:** Piazza Carrobiolo, 6, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carro-rooms-monza
- **sito:** https://ilcarrobiolo.com/ospitalita/
- **Google Maps:** https://maps.google.com/?cid=13433500068455401498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carro-rooms-monza.it.html

### 4. Helios Hotel
- **id:** `fa92628b-03a8-4b24-8b94-07ca9308afda`
- **source:** onboarding
- **slug:** `helios-hotel-monza`
- **città:** Monza
- **indirizzo:** Viale Elvezia, 4, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/helios-hotel-monza
- **sito:** http://www.heliosmonza.com/
- **Google Maps:** https://maps.google.com/?cid=3174985642995504129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/helios-hotel-monza.it.html

### 5. Il giardino di Pietro
- **id:** `9e1227a8-de2a-4626-968b-2e5298506195`
- **source:** onboarding
- **slug:** `il-giardino-di-pietro-monza`
- **città:** Monza
- **indirizzo:** Via Sele, 18, 20900 Monza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-pietro-monza
- **sito:** https://www.hotelsitaloweb.com/il-giardino-di-pietro/
- **Google Maps:** https://maps.google.com/?cid=13032484632994955795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-pietro-monza.it.html

### 6. Agriturismo Corte Belvedere
- **id:** `7ef3d792-e4c7-4174-b12a-d862d411f1e3`
- **source:** onboarding
- **slug:** `agriturismo-corte-belvedere-belfiore`
- **città:** Monzambano
- **indirizzo:** Strada dei Colli, 98, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-belvedere-belfiore
- **sito:** https://www.cortebelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=661723232206279169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-belvedere-belfiore.it.html

### 7. Agriturismo Nuvolino - Monzambano
- **id:** `03351d4e-ce30-4307-8af6-2712ce751ca5`
- **source:** onboarding
- **slug:** `agriturismo-nuvolino-monzambano-monzambano`
- **città:** Monzambano
- **indirizzo:** Str. Nuvolino, 61, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nuvolino-monzambano-monzambano
- **sito:** https://www.agriturismonuvolino.it/
- **Google Maps:** https://maps.google.com/?cid=4203850590969897181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nuvolino-monzambano-monzambano.it.html

### 8. Agriturismo Radamez
- **id:** `a7f64f9e-f476-48d4-8170-7e7cdf256bff`
- **source:** onboarding
- **slug:** `agriturismo-radamez-monzambano`
- **città:** Monzambano
- **indirizzo:** Str. Davini, 4, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-radamez-monzambano
- **sito:** http://www.agriturismoradamez.it/
- **Google Maps:** https://maps.google.com/?cid=18334330007003793399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-radamez-monzambano.it.html

### 9. B&B Al Tramonto
- **id:** `7b9f5715-e6dc-4831-b758-48e4a2e303fb`
- **source:** onboarding
- **slug:** `b-b-al-tramonto-monzambano`
- **città:** Monzambano
- **indirizzo:** VIA NUOVA ITALIA, SP18, 22, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-tramonto-monzambano
- **sito:** http://www.bbaltramonto.it/
- **Google Maps:** https://maps.google.com/?cid=5562726974389790830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-tramonto-monzambano.it.html

### 10. B&B Casa Di Caterina
- **id:** `1128bbaf-510c-4ab8-ad0d-35787f0221bf`
- **source:** onboarding
- **slug:** `b-b-casa-di-caterina-monzambano`
- **città:** Monzambano
- **indirizzo:** Str. Davini, 5A, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-caterina-monzambano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16139788553127615902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-caterina-monzambano.it.html

### 11. Casa Autunno
- **id:** `50cc4c24-50a9-42af-8cb6-b771c4d80750`
- **source:** onboarding
- **slug:** `casa-autunno-monzambano`
- **città:** Monzambano
- **indirizzo:** Strada Sale, 39, 46040 Monzambano MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-autunno-monzambano
- **sito:** https://casaautunno.com/
- **Google Maps:** https://maps.google.com/?cid=12200752835009053793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-autunno-monzambano.it.html

### 12. Agriturismo Prunara Farmstead - F.lli Santoli
- **id:** `d8b19851-e7a0-40ff-a639-48c7e2dce683`
- **source:** onboarding
- **slug:** `agriturismo-prunara-farmstead-f-lli-santoli-monzuno`
- **città:** Monzuno
- **indirizzo:** Località Prunara, 73, 40036 Monzuno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-prunara-farmstead-f-lli-santoli-monzuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18157935180286849944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-prunara-farmstead-f-lli-santoli-monzuno.it.html

### 13. Albergo Meruo
- **id:** `a7223a2a-1198-43e1-9ac7-787dd3671b10`
- **source:** onboarding
- **slug:** `albergo-meruo-morano-calabro`
- **città:** Morano Calabro
- **indirizzo:** Piazza Croce, 3, 87016 Morano Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-meruo-morano-calabro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7911534919998475499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-meruo-morano-calabro.it.html

### 14. B&B La Brezza del Pollino
- **id:** `b80dd109-c35d-4404-b170-9dfcc7a4fc50`
- **source:** onboarding
- **slug:** `b-b-la-brezza-del-pollino-morano-calabro`
- **città:** Morano Calabro
- **indirizzo:** C.da Mangioppo, 38, 87016 Morano Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-brezza-del-pollino-morano-calabro
- **sito:** http://b-b-la-brezza-del-pollino.org.es/
- **Google Maps:** https://maps.google.com/?cid=18411951201501146313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-brezza-del-pollino-morano-calabro.it.html

### 15. Dimora Storica nel Cuore del Pollino
- **id:** `d54dc0ce-10c2-486e-984b-cd041f0671d1`
- **source:** onboarding
- **slug:** `dimora-storica-nel-cuore-del-pollino-morano-calabro`
- **città:** Morano Calabro
- **indirizzo:** Vicolo IV Vigna della Signora, 17, 87016 Morano Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-nel-cuore-del-pollino-morano-calabro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3901634118987450259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-nel-cuore-del-pollino-morano-calabro.it.html

### 16. Dolcedorme del Pollino
- **id:** `f188f69b-df71-48bd-80a7-14d19c9c8b4f`
- **source:** onboarding
- **slug:** `dolcedorme-del-pollino-morano-calabro`
- **città:** Morano Calabro
- **indirizzo:** Contrada Campotenese, 87016 Morano Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolcedorme-del-pollino-morano-calabro
- **sito:** http://morano-calabro.com.es/
- **Google Maps:** https://maps.google.com/?cid=268720461850961206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolcedorme-del-pollino-morano-calabro.it.html

### 17. B&B Ghe Sem Morazzone Storia e Tradizione
- **id:** `43b85e33-dc3c-435d-bb04-9edbabd4a20e`
- **source:** onboarding
- **slug:** `b-b-ghe-sem-morazzone-storia-e-tradizione-morazzone`
- **città:** Morazzone
- **indirizzo:** Via G. Mameli, 47, 21040 Morazzone VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ghe-sem-morazzone-storia-e-tradizione-morazzone
- **sito:** https://www.ghesem.it/
- **Google Maps:** https://maps.google.com/?cid=11691435713962240651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ghe-sem-morazzone-storia-e-tradizione-morazzone.it.html

### 18. Bed And Breakfast In Cima Ai Cà
- **id:** `c27e4b66-09e0-4976-9117-2a5a0e68cbc0`
- **source:** onboarding
- **slug:** `bed-and-breakfast-in-cima-ai-ca-morbegno`
- **città:** Morbegno
- **indirizzo:** Via S. Marco, 27, 23017 Morbegno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-in-cima-ai-ca-morbegno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12404433857220843087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-in-cima-ai-ca-morbegno.it.html

### 19. Hotel Ristorante Trieste
- **id:** `bf9c5a95-425a-4564-83fc-8219236823d7`
- **source:** onboarding
- **slug:** `hotel-ristorante-trieste-morbegno`
- **città:** Morbegno
- **indirizzo:** Via S. Rocco, 3, 23017 Morbegno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-trieste-morbegno
- **sito:** http://www.hotel-trieste.com/
- **Google Maps:** https://maps.google.com/?cid=5130560726542680742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-trieste-morbegno.it.html

### 20. La Ruota Hotel
- **id:** `1884ffa4-20d7-40b6-b956-29e6ab7c0d69`
- **source:** onboarding
- **slug:** `la-ruota-hotel-morbegno`
- **città:** Morbegno
- **indirizzo:** Viale Stelvio, 180, 23017 Morbegno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ruota-hotel-morbegno
- **sito:** http://www.hotellaruota.com/
- **Google Maps:** https://maps.google.com/?cid=6557035081758890573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ruota-hotel-morbegno.it.html

### 21. Locanda Via Priula - Wine Bar Bistrot & Rooms
- **id:** `920c6691-6006-428f-bf83-8519e51cbd50`
- **source:** onboarding
- **slug:** `locanda-via-priula-wine-bar-bistrot-rooms-morbegno`
- **città:** Morbegno
- **indirizzo:** Via Ospital Vecchio, 17, 23017 Morbegno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-via-priula-wine-bar-bistrot-rooms-morbegno
- **sito:** https://locandaviapriula.it/
- **Google Maps:** https://maps.google.com/?cid=5734132790513018247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-via-priula-wine-bar-bistrot-rooms-morbegno.it.html

### 22. CHORA B&B Affittacamere
- **id:** `574bae8a-fb5b-4587-9798-2f3d9bb3412e`
- **source:** onboarding
- **slug:** `chora-b-b-affittacamere-morcone`
- **città:** Morcone
- **indirizzo:** C.da Piana, 54, 82026 Morcone BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chora-b-b-affittacamere-morcone
- **sito:** https://www.facebook.com/profile.php?id=61578933454442
- **Google Maps:** https://maps.google.com/?cid=9037789277769539637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chora-b-b-affittacamere-morcone.it.html

### 23. Il Gheppio Bed & Breakfast
- **id:** `a14b2e0f-3667-41be-bd5c-1a7cfdd31b69`
- **source:** onboarding
- **slug:** `il-gheppio-bed-breakfast-morcone`
- **città:** Morcone
- **indirizzo:** 82026 Morcone BN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gheppio-bed-breakfast-morcone
- **sito:** https://amandastraveltips.com/b-amp-b-il-gheppio-italy
- **Google Maps:** https://maps.google.com/?cid=10344629928718668404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gheppio-bed-breakfast-morcone.it.html

### 24. Scardalano Resort
- **id:** `bc641ae2-4cd4-4fb9-ab24-0d64219a4ae7`
- **source:** onboarding
- **slug:** `scardalano-resort-morcone`
- **città:** Morcone
- **indirizzo:** Via degli Italici, Snc, 82026 Morcone BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scardalano-resort-morcone
- **sito:** https://www.scardalanoresort.it/it/
- **Google Maps:** https://maps.google.com/?cid=5753817460984729068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scardalano-resort-morcone.it.html

### 25. VittoNico
- **id:** `1ec85f0f-c9a9-44fb-8bf3-9475a24ed350`
- **source:** onboarding
- **slug:** `vittonico-campochiaro`
- **città:** Morcone
- **indirizzo:** Via dei Mugnai, 2, 82026 Morcone BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vittonico-campochiaro
- **sito:** https://www.vittonico.it/
- **Google Maps:** https://maps.google.com/?cid=2685830130604900856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vittonico-campochiaro.it.html

### 26. Agriturismo Sa E'Padedda
- **id:** `8d8242d6-3f76-4155-a403-56fc7c1fed15`
- **source:** onboarding
- **slug:** `agriturismo-sa-e-padedda-mores`
- **città:** Mores
- **indirizzo:** SP6, 07013 Mores SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-e-padedda-mores
- **sito:** http://www.agriturismosaepadedda.it/
- **Google Maps:** https://maps.google.com/?cid=6877853788242419901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-e-padedda-mores.it.html

### 27. Bed And Breakfast Il Giardino degli Aranci di Gianna Marras
- **id:** `1425c3d2-8555-46f8-b0c3-4f35d0d990d1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-giardino-degli-aranci-di-gi-mores`
- **città:** Mores
- **indirizzo:** Via S. Giovanni, 37, 07013 Mores SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-giardino-degli-aranci-di-gi-mores
- **sito:** http://www.ilgiardinodegliaranci.eu/
- **Google Maps:** https://maps.google.com/?cid=4910083485367830170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-giardino-degli-aranci-di-gi-mores.it.html

### 28. Janas Country Resort
- **id:** `98611314-2f9c-4134-aaaf-95071dcadc62`
- **source:** onboarding
- **slug:** `janas-country-resort-mores`
- **città:** Mores
- **indirizzo:** Regione Baddingusti, sn, 07013 Mores SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/janas-country-resort-mores
- **sito:** https://booking.slope.it/22f735e8-0821-4d81-99f1-751f002e70dc
- **Google Maps:** https://maps.google.com/?cid=8971289049668451931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/janas-country-resort-mores.it.html

### 29. Green Park Monastero
- **id:** `ca64c8b8-59f4-4cd5-9038-68fa7fc7303a`
- **source:** onboarding
- **slug:** `green-park-monastero-bore`
- **città:** Morfasso
- **indirizzo:** Località Casale Monastero, 13, 29020 Morfasso PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-park-monastero-bore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12166714640220605458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-park-monastero-bore.it.html

### 30. Albergo Ristorante Da Neni
- **id:** `177d3b7e-4833-456d-81a0-5a2821a1f7a3`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-neni-mori`
- **città:** Mori
- **indirizzo:** Via F. Filzi, 46, 38065 Mori TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-neni-mori
- **sito:** http://www.daneni.it/
- **Google Maps:** https://maps.google.com/?cid=17267463470086000734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-neni-mori.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
