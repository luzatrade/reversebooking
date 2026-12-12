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

## Batch 017 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Lo Stazzo
- **id:** `5fd5eb55-593b-49af-a41c-b8ca34b88b69`
- **source:** onboarding
- **slug:** `b-b-lo-stazzo-aggius`
- **città:** Aggius
- **indirizzo:** Località Bonaita, 11, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-stazzo-aggius
- **sito:** https://timothylovestotravel.com/lo-stazzo-italy
- **Google Maps:** https://maps.google.com/?cid=5047672183450371875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-stazzo-aggius.it.html

### 2. B&B Santu Chilgu
- **id:** `c6381e69-82ee-458e-a0ac-02c03463e1a4`
- **source:** onboarding
- **slug:** `b-b-santu-chilgu-aggius`
- **città:** Aggius
- **indirizzo:** Via Risorgimento, 12, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santu-chilgu-aggius
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11587056180467073348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santu-chilgu-aggius.it.html

### 3. Hotel Gabbiano
- **id:** `f1bd0cb4-2f50-464b-b9af-7911e9fb0c35`
- **source:** onboarding
- **slug:** `hotel-gabbiano-aggius`
- **città:** Aggius
- **indirizzo:** Via Vigna Veccia, 40, 07038 Isola Rossa OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gabbiano-aggius
- **sito:** https://www.booking.com/hotel/it/gabbiano-sas.it.html?aid=2434670
- **Google Maps:** https://maps.google.com/?cid=2611263523352656102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gabbiano-aggius.it.html

### 4. La Casa di Babbai
- **id:** `31b433f4-1d8d-453e-b4e4-1796f01dd5a6`
- **source:** onboarding
- **slug:** `la-casa-di-babbai-aggius`
- **città:** Aggius
- **indirizzo:** Via Canonico Pes, 12, 07029 Nuchis OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-babbai-aggius
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5473121997645476558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-babbai-aggius.it.html

### 5. La Vignaredda Residenza di Charme
- **id:** `8f2ca847-586e-424e-b588-5a0411cfbb77`
- **source:** onboarding
- **slug:** `la-vignaredda-residenza-di-charme-aggius`
- **città:** Aggius
- **indirizzo:** Via Gallura, 14, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vignaredda-residenza-di-charme-aggius
- **sito:** https://www.lavignaredda.it/
- **Google Maps:** https://maps.google.com/?cid=10312538863912060398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vignaredda-residenza-di-charme-aggius.it.html

### 6. Li Manni
- **id:** `80bf258e-868f-4572-9ceb-de62d9101dfc`
- **source:** onboarding
- **slug:** `li-manni-aggius`
- **città:** Aggius
- **indirizzo:** Via Pasquale Paoli, 10, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/li-manni-aggius
- **sito:** http://www.limanni.it/
- **Google Maps:** https://maps.google.com/?cid=13819835900351844584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/li-manni-aggius.it.html

### 7. Stazzu Coiga
- **id:** `16a3b3d8-b6cc-4e76-8531-4ff45b861c8e`
- **source:** onboarding
- **slug:** `stazzu-coiga-aggius`
- **città:** Aggius
- **indirizzo:** Località Coiga, 1, 07020 Aggius OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stazzu-coiga-aggius
- **sito:** http://www.stazzucoiga.it/
- **Google Maps:** https://maps.google.com/?cid=5528001083234876541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stazzu-coiga-aggius.it.html

### 8. B&B Casalbergo La Terza Stella
- **id:** `a5230eff-751f-49d3-aab3-3c33d191efdb`
- **source:** onboarding
- **slug:** `b-b-casalbergo-la-terza-stella-agira`
- **città:** Agira
- **indirizzo:** Via Palazzo, 16, 94011 Agira EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casalbergo-la-terza-stella-agira
- **sito:** http://bebagira.it/
- **Google Maps:** https://maps.google.com/?cid=13095973267101066894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casalbergo-la-terza-stella-agira.it.html

### 9. Case al Borgo - Albergo Diffuso
- **id:** `4275ff59-0ede-487e-adbf-624f4b087a8c`
- **source:** onboarding
- **slug:** `case-al-borgo-albergo-diffuso-agira`
- **città:** Agira
- **indirizzo:** Via Diodorea, 316, 94011 Agira EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-al-borgo-albergo-diffuso-agira
- **sito:** https://www.casealborgo.it/
- **Google Maps:** https://maps.google.com/?cid=10560723822841884289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-al-borgo-albergo-diffuso-agira.it.html

### 10. Case al Borgo Food & Beverage
- **id:** `5cd83def-1bb6-47fe-9278-962b4d835ed9`
- **source:** onboarding
- **slug:** `case-al-borgo-food-beverage-agira`
- **città:** Agira
- **indirizzo:** Via S. Nicola, 1, 94011 Agira EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-al-borgo-food-beverage-agira
- **sito:** http://www.casealborgo.it/
- **Google Maps:** https://maps.google.com/?cid=3192596851718826926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-al-borgo-food-beverage-agira.it.html

### 11. Fratelli Mazzurco
- **id:** `207c3c82-f74a-49c2-af54-6148cb34ca65`
- **source:** onboarding
- **slug:** `fratelli-mazzurco-agira`
- **città:** Agira
- **indirizzo:** S.S. 120, Via Conceria, 98033 Cesarò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fratelli-mazzurco-agira
- **sito:** https://www.ristorantefratellimazzurco.it/
- **Google Maps:** https://maps.google.com/?cid=10160753158640313535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fratelli-mazzurco-agira.it.html

### 12. Mamà B&B
- **id:** `d53f5cbc-37ed-46e7-a86d-9a57f9fe5d28`
- **source:** onboarding
- **slug:** `mama-b-b-agira`
- **città:** Agira
- **indirizzo:** Via Luigi Sturzo, 1, 94011 Agira EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mama-b-b-agira
- **sito:** https://mamabnb.it/
- **Google Maps:** https://maps.google.com/?cid=12093421576004907687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mama-b-b-agira.it.html

### 13. Talìa
- **id:** `2e45e4bc-ad50-49c4-8bdd-8cdc9557e891`
- **source:** onboarding
- **slug:** `talia-agira`
- **città:** Agira
- **indirizzo:** Via Giacomo Matteotti, 3, 94011 Agira EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/talia-agira
- **sito:** http://talia-b-b.com.es/
- **Google Maps:** https://maps.google.com/?cid=11181290123019421633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/talia-agira.it.html

### 14. Agriturismo Saliceto
- **id:** `aedcd622-639a-4243-b2b5-f4ff61b08253`
- **source:** onboarding
- **slug:** `agriturismo-saliceto-agliana`
- **città:** Agliana
- **indirizzo:** Via F.lli Bandiera, 24, 51031 Agliana PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-saliceto-agliana
- **sito:** https://agriturismosaliceto.it/
- **Google Maps:** https://maps.google.com/?cid=8889210157106418320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-saliceto-agliana.it.html

### 15. Albergo La Bussola
- **id:** `09e799bc-e593-4edf-a451-b1c07cce5e60`
- **source:** onboarding
- **slug:** `albergo-la-bussola-agliana`
- **città:** Agliana
- **indirizzo:** Via Statale, 910, 51039 Catena PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-bussola-agliana
- **sito:** http://www.labussoladagino.it/
- **Google Maps:** https://maps.google.com/?cid=11541203971476530955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-bussola-agliana.it.html

### 16. B&B Buscemi
- **id:** `0a5391aa-0881-4825-ae20-a92fc2ccb851`
- **source:** onboarding
- **slug:** `b-b-buscemi-agliana`
- **città:** Agliana
- **indirizzo:** Via Andrea Doria, 1, 51100 Bottegone PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-buscemi-agliana
- **sito:** https://www.booking.com/hotel/it/b-amp-b-buscemi.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=4138323242542375732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-buscemi-agliana.it.html

### 17. Bed & Breakfast Profumo D'Estate
- **id:** `2f8323e2-30c8-411c-9fb3-85c8117ed2c5`
- **source:** onboarding
- **slug:** `bed-breakfast-profumo-d-estate-agliana`
- **città:** Agliana
- **indirizzo:** Via Panaro, 43, 51031 Agliana PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-profumo-d-estate-agliana
- **sito:** http://www.profumodestate.it/
- **Google Maps:** https://maps.google.com/?cid=17646365503829817788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-profumo-d-estate-agliana.it.html

### 18. Hotel Richard Agliana (PT) - Beautiful bedrooms
- **id:** `7c78710a-1220-4028-9043-f26a3905ed69`
- **source:** onboarding
- **slug:** `hotel-richard-agliana-pt-beautiful-bedrooms-agliana`
- **città:** Agliana
- **indirizzo:** Via Papa Giovanni XXIII, 11, 51031 Agliana PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-richard-agliana-pt-beautiful-bedrooms-agliana
- **sito:** https://www.hotelrichard.it/
- **Google Maps:** https://maps.google.com/?cid=17225051409744323540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-richard-agliana-pt-beautiful-bedrooms-agliana.it.html

### 19. Locanda Fuoriporta
- **id:** `fc4c8a42-9fe1-42f9-a545-d15723ce9eac`
- **source:** onboarding
- **slug:** `locanda-fuoriporta-agliana`
- **città:** Agliana
- **indirizzo:** Via G. Matteotti, 78, 51034 Casalguidi PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-fuoriporta-agliana
- **sito:** http://locanda-fuoriporta.com.es/
- **Google Maps:** https://maps.google.com/?cid=12226173897871967210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-fuoriporta-agliana.it.html

### 20. Osteria & Hotel Bellavista San Baronto
- **id:** `699f0c32-13f0-4e5a-bf4e-074f82a3f0cb`
- **source:** onboarding
- **slug:** `osteria-hotel-bellavista-san-baronto-agliana`
- **città:** Agliana
- **indirizzo:** Via Montalbano, 61, 51035 San Baronto PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-hotel-bellavista-san-baronto-agliana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9488001046085667139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-hotel-bellavista-san-baronto-agliana.it.html

### 21. VILLARTE
- **id:** `f7bb0852-44b6-4f26-907b-3c3a1e629ecc`
- **source:** onboarding
- **slug:** `villarte-agliana`
- **città:** Agliana
- **indirizzo:** Via Provinciale Pratese, 374, 51031 Agliana PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villarte-agliana
- **sito:** http://www.villartept.it/
- **Google Maps:** https://maps.google.com/?cid=13030859381123824771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villarte-agliana.it.html

### 22. Agriturismo “Le Giustizie”
- **id:** `7971bac0-765a-4af2-885c-30008706be47`
- **source:** onboarding
- **slug:** `agriturismo-le-giustizie-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Salere, 73, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-giustizie-agliano-terme
- **sito:** http://www.legiustizie.com/
- **Google Maps:** https://maps.google.com/?cid=3526379693314662122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-giustizie-agliano-terme.it.html

### 23. Agriturismo C'Era Una Volta Agliano Terme
- **id:** `3d1f6c52-ca72-42aa-81f2-39ac48b3104b`
- **source:** onboarding
- **slug:** `agriturismo-c-era-una-volta-agliano-terme-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Dogliano, 11, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-c-era-una-volta-agliano-terme-agliano-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1095217043102168468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-c-era-una-volta-agliano-terme-agliano-terme.it.html

### 24. Agriturismo Dacapo
- **id:** `e2ee6b1f-e7a0-4732-a54a-afe013f20479`
- **source:** onboarding
- **slug:** `agriturismo-dacapo-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** V. Nizza, 4, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dacapo-agliano-terme
- **sito:** http://www.dacapovini.com/
- **Google Maps:** https://maps.google.com/?cid=9719876559946199429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dacapo-agliano-terme.it.html

### 25. Agriturismo Vecchio Torchio
- **id:** `e17efd7a-d345-405d-aef8-21ceb79f35ab`
- **source:** onboarding
- **slug:** `agriturismo-vecchio-torchio-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via Battibò, 151, 14053 Sant'Antonio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-vecchio-torchio-agliano-terme
- **sito:** https://www.vecchiotorchio.eu/
- **Google Maps:** https://maps.google.com/?cid=17358773232296159415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-vecchio-torchio-agliano-terme.it.html

### 26. Casa Maria Rosa
- **id:** `8824fa5c-fe6e-4873-916d-d00267644312`
- **source:** onboarding
- **slug:** `casa-maria-rosa-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via Vittorio Alfieri, 9, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-maria-rosa-agliano-terme
- **sito:** https://www.casamariarosa.com/
- **Google Maps:** https://maps.google.com/?cid=15294466782931708547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-maria-rosa-agliano-terme.it.html

### 27. Cascina Dani - Albergo e ristorante
- **id:** `d60cff27-aff1-4573-97ba-5b556db7985b`
- **source:** onboarding
- **slug:** `cascina-dani-albergo-e-ristorante-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Dani, 23, 14041 Agliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-dani-albergo-e-ristorante-agliano-terme
- **sito:** https://www.cascinadani.it/
- **Google Maps:** https://maps.google.com/?cid=2143530323191651647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-dani-albergo-e-ristorante-agliano-terme.it.html

### 28. Cascina Tre Botti
- **id:** `fb8fb1f1-e2ef-44c2-be40-bac92630e416`
- **source:** onboarding
- **slug:** `cascina-tre-botti-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Spessa, 62, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-tre-botti-agliano-terme
- **sito:** https://cascinatrebotti.com/
- **Google Maps:** https://maps.google.com/?cid=11424246514470578896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-tre-botti-agliano-terme.it.html

### 29. International Camping Le Fonti
- **id:** `df40ff7a-011b-41b4-914a-4c031fad300e`
- **source:** onboarding
- **slug:** `international-camping-le-fonti-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via alle Fontane, 54, 14041 Agliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/international-camping-le-fonti-agliano-terme
- **sito:** https://www.campinglefonti.it/
- **Google Maps:** https://maps.google.com/?cid=2786704988352826285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/international-camping-le-fonti-agliano-terme.it.html

### 30. Locanda della luna rossa
- **id:** `25ee0356-2033-49a7-9b56-b9da28df3845`
- **source:** onboarding
- **slug:** `locanda-della-luna-rossa-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via Battibò, 11, 14052 Piana del Salto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-luna-rossa-agliano-terme
- **sito:** https://donlovestotravel.com/locanda-della-luna-rossa-italy
- **Google Maps:** https://maps.google.com/?cid=12501173638167386647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-luna-rossa-agliano-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
