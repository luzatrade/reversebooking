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

## Batch 297 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ede
- **id:** `50f1f1c9-cffb-4af1-a2b6-dafc21d08d1a`
- **source:** onboarding
- **slug:** `hotel-ede-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via della Libertà, 59, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ede-caramanico-terme
- **sito:** https://www.hotelede.it/
- **Google Maps:** https://maps.google.com/?cid=7385001439543665281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ede-caramanico-terme.it.html

### 2. Hotel Mazzocca
- **id:** `426f799a-7667-4337-9f0b-0142d4304dd9`
- **source:** onboarding
- **slug:** `hotel-mazzocca-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via Torre Alta, 15, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mazzocca-caramanico-terme
- **sito:** http://www.hotelmazzocca.it/
- **Google Maps:** https://maps.google.com/?cid=3809564292385877716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mazzocca-caramanico-terme.it.html

### 3. Hotel Orsini
- **id:** `8fe87248-fccb-4185-b7c4-5b132fee09f0`
- **source:** onboarding
- **slug:** `hotel-orsini-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Viale Roma, 54, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orsini-caramanico-terme
- **sito:** http://www.hotelorsini.com/
- **Google Maps:** https://maps.google.com/?cid=12122454325395544593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orsini-caramanico-terme.it.html

### 4. Hotel Pescofalcone
- **id:** `2bdba711-a9a8-4024-ba9d-a3c495c742b9`
- **source:** onboarding
- **slug:** `hotel-pescofalcone-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Viale Roma, 50, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pescofalcone-caramanico-terme
- **sito:** http://www.hotelpescofalcone.it/
- **Google Maps:** https://maps.google.com/?cid=2718779063841901171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pescofalcone-caramanico-terme.it.html

### 5. HOTEL VIOLA & PIZZERIA "DAI VIOLA"
- **id:** `0cac1f8c-fcd7-4ac7-80e0-22387d0823b7`
- **source:** onboarding
- **slug:** `hotel-viola-pizzeria-dai-viola-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via della Libertà, 9, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-viola-pizzeria-dai-viola-caramanico-terme
- **sito:** http://www.violahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17499687697121618906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-viola-pizzeria-dai-viola-caramanico-terme.it.html

### 6. Hotel Viola Sas Di Viola Carlo E C.
- **id:** `95623518-95d8-48ef-92a4-6d8118d9447b`
- **source:** onboarding
- **slug:** `hotel-viola-sas-di-viola-carlo-e-c-caramanico-terme`
- **città:** Caramanico Terme
- **indirizzo:** Via Duca degli Abruzzi, 1, 65023 Caramanico Terme PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-viola-sas-di-viola-carlo-e-c-caramanico-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16517975934020429535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-viola-sas-di-viola-carlo-e-c-caramanico-terme.it.html

### 7. GranSasso Dream House
- **id:** `8ce1195f-2b2f-4a24-999a-019fecafe791`
- **source:** onboarding
- **slug:** `gransasso-dream-house-carapelle-calvisio`
- **città:** Carapelle Calvisio
- **indirizzo:** Via Vittorio Veneto, 11, 67020 Carapelle Calvisio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gransasso-dream-house-carapelle-calvisio
- **sito:** https://gransasso.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=8805127963581484847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gransasso-dream-house-carapelle-calvisio.it.html

### 8. Nonno Severino
- **id:** `f051b23a-a3dc-489f-9687-092b3603e732`
- **source:** onboarding
- **slug:** `nonno-severino-carapelle-calvisio`
- **città:** Carapelle Calvisio
- **indirizzo:** Via Gabriele d'Annunzio, 61, 67020 Santo Stefano di Sessanio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonno-severino-carapelle-calvisio
- **sito:** https://gardait.cyou/nonno-severino-u2k0jk
- **Google Maps:** https://maps.google.com/?cid=16071820642130885107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonno-severino-carapelle-calvisio.it.html

### 9. B&B Bella Vista
- **id:** `22a72a7a-c0c5-4e8c-8198-db7b0049774b`
- **source:** onboarding
- **slug:** `b-b-bella-vista-carasco`
- **città:** Carasco
- **indirizzo:** Via Fontana, 9, 16042 Carasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bella-vista-carasco
- **sito:** http://www.bbbellavista.it/
- **Google Maps:** https://maps.google.com/?cid=14485197451977624652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bella-vista-carasco.it.html

### 10. B&B Rivarola al Tempo dei Castelli
- **id:** `b216d269-68f1-45a0-a124-8f1a4cc818ef`
- **source:** onboarding
- **slug:** `b-b-rivarola-al-tempo-dei-castelli-carasco`
- **città:** Carasco
- **indirizzo:** Via Vittorio Veneto, 254, 16042 Rivarola GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rivarola-al-tempo-dei-castelli-carasco
- **sito:** http://www.bbrivarola.it/
- **Google Maps:** https://maps.google.com/?cid=14407653566601921537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rivarola-al-tempo-dei-castelli-carasco.it.html

### 11. Camping Paradiso
- **id:** `93035a0a-dae2-47ee-8601-ff5b1ae38390`
- **source:** onboarding
- **slug:** `camping-paradiso-carasco`
- **città:** Carasco
- **indirizzo:** Via Menin, 3, 16042 Carasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-paradiso-carasco
- **sito:** http://www.parcovacanzeparadiso.it/prezzi.php
- **Google Maps:** https://maps.google.com/?cid=4009529967283430646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-paradiso-carasco.it.html

### 12. Il Gelso
- **id:** `3536b781-a354-4e81-afe9-9fd1db0b9def`
- **source:** onboarding
- **slug:** `il-gelso-carasco`
- **città:** Carasco
- **indirizzo:** Via dei Caduti, 92, 16040 San Bartolomeo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gelso-carasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3406783317971188997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gelso-carasco.it.html

### 13. Loggia Piani Nuovi
- **id:** `b67d8553-6d21-4558-b71e-be437e9dacb3`
- **source:** onboarding
- **slug:** `loggia-piani-nuovi-carasco`
- **città:** Carasco
- **indirizzo:** Via Piani Nuovi, 8, 16042 Carasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loggia-piani-nuovi-carasco
- **sito:** https://loggia-piani-nuovi.italiatravel.top/
- **Google Maps:** https://maps.google.com/?cid=1827773083207691942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loggia-piani-nuovi-carasco.it.html

### 14. Villa Paggi country house
- **id:** `a6a8f5fe-8ed2-4dc5-9495-a06cc042ae0d`
- **source:** onboarding
- **slug:** `villa-paggi-country-house-carasco`
- **città:** Carasco
- **indirizzo:** Localita' Simoni, 1, 16042 Carasco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paggi-country-house-carasco
- **sito:** https://www.villapaggi.com/
- **Google Maps:** https://maps.google.com/?cid=10006571435855625716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paggi-country-house-carasco.it.html

### 15. Agriturismo Annarella
- **id:** `62e28ce6-732c-460b-a5b1-72a46e63edc3`
- **source:** onboarding
- **slug:** `agriturismo-annarella-carassai`
- **città:** Carassai
- **indirizzo:** via molino vecchio, 6, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-annarella-carassai
- **sito:** http://www.agriturismoannarella.it/
- **Google Maps:** https://maps.google.com/?cid=11361316082438946183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-annarella-carassai.it.html

### 16. Agriturismo La casa del vecchio mulino
- **id:** `d8542aca-737f-4928-8155-690c77749221`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-del-vecchio-mulino-carassai`
- **città:** Carassai
- **indirizzo:** Contrada Menocchia, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-del-vecchio-mulino-carassai
- **sito:** http://www.casavecchiomulino.it/
- **Google Maps:** https://maps.google.com/?cid=1089927040400720653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-del-vecchio-mulino-carassai.it.html

### 17. Casa Eviano
- **id:** `2a328167-5fa9-440e-91d5-4a7e5ccc9a59`
- **source:** onboarding
- **slug:** `casa-eviano-carassai`
- **città:** Carassai
- **indirizzo:** Contrada da Montecucco, 12, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-eviano-carassai
- **sito:** https://www.casa-eviano.nl/
- **Google Maps:** https://maps.google.com/?cid=6024626588142733943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-eviano-carassai.it.html

### 18. Casa Vacanze Zia Ivana
- **id:** `b645476f-5461-4620-b345-8c5caf91aec0`
- **source:** onboarding
- **slug:** `casa-vacanze-zia-ivana-carassai`
- **città:** Carassai
- **indirizzo:** Via Roma, 9, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-zia-ivana-carassai
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13953306810330950398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-zia-ivana-carassai.it.html

### 19. Dimora Storica Palazzo Polini Fioretti
- **id:** `063f51ce-2082-412a-b49c-d66cedd844d8`
- **source:** onboarding
- **slug:** `dimora-storica-palazzo-polini-fioretti-carassai`
- **città:** Carassai
- **indirizzo:** Via Roma, 6, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-palazzo-polini-fioretti-carassai
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5581287981672097488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-palazzo-polini-fioretti-carassai.it.html

### 20. La Cicala Agriturismo
- **id:** `d3afd56b-5b94-41be-86df-a7e1a0c789c7`
- **source:** onboarding
- **slug:** `la-cicala-agriturismo-carassai`
- **città:** Carassai
- **indirizzo:** via Casali, 22, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cicala-agriturismo-carassai
- **sito:** http://www.lacicalagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=13099746550347229318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cicala-agriturismo-carassai.it.html

### 21. La Rosa e La Viola
- **id:** `893157b4-890c-4419-9314-e993b6c44689`
- **source:** onboarding
- **slug:** `la-rosa-e-la-viola-carassai`
- **città:** Carassai
- **indirizzo:** Via Montevarmine, 28, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-e-la-viola-carassai
- **sito:** https://www.larosaelaviola.it/
- **Google Maps:** https://maps.google.com/?cid=1466346703046683675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-e-la-viola-carassai.it.html

### 22. Villa Meraviglia
- **id:** `94943faf-d0be-4f68-b721-fd4fdf6f1968`
- **source:** onboarding
- **slug:** `villa-meraviglia-carassai`
- **città:** Carassai
- **indirizzo:** Contrada Casali, 15, 63063 Carassai AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-meraviglia-carassai
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14331713948185071900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-meraviglia-carassai.it.html

### 23. Agriturismo San Genesio
- **id:** `f04fb01d-ff76-452f-9381-615d36829c7b`
- **source:** onboarding
- **slug:** `agriturismo-san-genesio-carate-brianza`
- **città:** Carate Brianza
- **indirizzo:** Via Raffaello Sanzio, 31, 23886 Cagliano, Colle Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-genesio-carate-brianza
- **sito:** http://www.agriturismosangenesio.it/
- **Google Maps:** https://maps.google.com/?cid=7604926584488794684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-genesio-carate-brianza.it.html

### 24. Birabiro b&b - CIN IT108015C13TGU7TEW
- **id:** `196032af-cd37-4551-9c9e-ef50f045c2aa`
- **source:** onboarding
- **slug:** `birabiro-b-b-cin-it108015c13tgu7tew-carate-brianza`
- **città:** Carate Brianza
- **indirizzo:** Via Goito, 29, 20841 Carate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/birabiro-b-b-cin-it108015c13tgu7tew-carate-brianza
- **sito:** http://www.bbmonza.it/
- **Google Maps:** https://maps.google.com/?cid=15335703615148469940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/birabiro-b-b-cin-it108015c13tgu7tew-carate-brianza.it.html

### 25. Hotel Cora
- **id:** `7c6642f1-092d-416c-afb0-e74d0737f971`
- **source:** onboarding
- **slug:** `hotel-cora-carate-brianza`
- **città:** Carate Brianza
- **indirizzo:** Via della Valle, 75, 20841 Carate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cora-carate-brianza
- **sito:** http://www.hotelcora.it/
- **Google Maps:** https://maps.google.com/?cid=3869666983585015561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cora-carate-brianza.it.html

### 26. Locanda La Piana
- **id:** `66ac2b44-3af7-4f19-9da2-afcf97f74a85`
- **source:** onboarding
- **slug:** `locanda-la-piana-carate-brianza`
- **città:** Carate Brianza
- **indirizzo:** Via Pietro Zappelli, 15, 20841 Carate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-piana-carate-brianza
- **sito:** https://www.locandalapiana.it/
- **Google Maps:** https://maps.google.com/?cid=8650646490466954315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-piana-carate-brianza.it.html

### 27. Residence Tre Pini
- **id:** `be39f143-98ac-43a6-b5c8-1ee1a0c0c252`
- **source:** onboarding
- **slug:** `residence-tre-pini-carate-brianza`
- **città:** Carate Brianza
- **indirizzo:** Via Adige ang, Via Tagliamento, 1/3, 20841 Carate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-tre-pini-carate-brianza
- **sito:** http://www.residencetrepini.it/
- **Google Maps:** https://maps.google.com/?cid=11944356112027575507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-tre-pini-carate-brianza.it.html

### 28. B&B A Casa di Camilla
- **id:** `0d83cd40-3726-4e27-b827-4793c252a410`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-camilla-carate-urio`
- **città:** Carate Urio
- **indirizzo:** Via Santa Marta, 14, 22010 Carate Urio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-camilla-carate-urio
- **sito:** http://www.acasadicamilla.it/
- **Google Maps:** https://maps.google.com/?cid=15085680355869034636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-camilla-carate-urio.it.html

### 29. Hotel Orso Bruno
- **id:** `5d05ca33-740b-4d70-ac2c-87f288f64952`
- **source:** onboarding
- **slug:** `hotel-orso-bruno-carate-urio`
- **città:** Carate Urio
- **indirizzo:** Via Regina, 45, 22010 Carate Urio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orso-bruno-carate-urio
- **sito:** http://www.hotelorsobruno.com/
- **Google Maps:** https://maps.google.com/?cid=12516115730452418030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orso-bruno-carate-urio.it.html

### 30. Una Terrazza da Sogno
- **id:** `24ae2dec-7fb9-49da-a0cd-0da7ac3585fb`
- **source:** onboarding
- **slug:** `una-terrazza-da-sogno-carate-urio`
- **città:** Carate Urio
- **indirizzo:** Via Alemanni, 2, 22010 Carate Urio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-terrazza-da-sogno-carate-urio
- **sito:** http://www.rentallcomo.com/
- **Google Maps:** https://maps.google.com/?cid=5514301416560339819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-terrazza-da-sogno-carate-urio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
