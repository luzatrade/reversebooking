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

## Batch 437 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hyde London City
- **id:** `c54f6121-7f7f-43de-b3e8-e63a30f9c20e`
- **source:** onboarding
- **slug:** `hyde-london-city-london`
- **città:** London
- **indirizzo:** 15 Old Bailey, London EC4M 7EF
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hyde-london-city-london
- **sito:** https://hydehotels.com/london-city/?utm_source=google&utm_medium=organic&utm_campaign=gmb-website&utm_content=website_button
- **Google Maps:** https://maps.google.com/?cid=10893539877591259764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hyde-london-city-london.it.html

### 2. Leonardo Royal London St Paul's
- **id:** `0f922e54-d07e-4694-a159-faa9184c89cc`
- **source:** onboarding
- **slug:** `leonardo-royal-london-st-paul-s-london`
- **città:** London
- **indirizzo:** 10 Godliman St, London EC4V 5AJ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leonardo-royal-london-st-paul-s-london
- **sito:** https://www.leonardo-hotels.com/london/leonardo-royal-hotel-london-st-pauls
- **Google Maps:** https://maps.google.com/?cid=17748328251300693316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leonardo-royal-london-st-paul-s-london.it.html

### 3. London Hotel
- **id:** `0b495cfa-66f3-4f1d-ab4c-1c765e63e759`
- **source:** onboarding
- **slug:** `london-hotel-london`
- **città:** London
- **indirizzo:** London SW1V 2BB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/london-hotel-london
- **sito:** https://www.oyorooms.com/gb/hotels-in-london/
- **Google Maps:** https://maps.google.com/?cid=10169009265548814867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/london-hotel-london.it.html

### 4. Lost Property St Paul's London - Curio Collection by Hilton
- **id:** `7a41ac4f-1b77-4fa2-8d2a-6488a641e2f6`
- **source:** onboarding
- **slug:** `lost-property-st-paul-s-london-curio-collection-london`
- **città:** London
- **indirizzo:** 3-5 Ludgate Hill, London EC4M 7AA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lost-property-st-paul-s-london-curio-collection-london
- **sito:** https://www.hilton.com/en/hotels/lonccqq-lost-property-st-pauls-london/?SEO_id=GMB-EMEA-QQ-LONCCQQ
- **Google Maps:** https://maps.google.com/?cid=7929941199488570497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lost-property-st-paul-s-london-curio-collection-london.it.html

### 5. master St. Paul's Serviced Apartments
- **id:** `51fea45f-0ec1-4eac-adb3-6865dc1feb03`
- **source:** onboarding
- **slug:** `master-st-paul-s-serviced-apartments-london`
- **città:** London
- **indirizzo:** 9 Creed Ln, London EC4V 5BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/master-st-paul-s-serviced-apartments-london
- **sito:** https://www.stay-master.com/london/master-st-pauls?utm_source=GMB
- **Google Maps:** https://maps.google.com/?cid=4211395530583292961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/master-st-paul-s-serviced-apartments-london.it.html

### 6. ME London
- **id:** `7e0c0871-2f14-48a8-987f-6d6e61647e6d`
- **source:** onboarding
- **slug:** `me-london-london`
- **città:** London
- **indirizzo:** 336-337 Strand, London WC2R 1HA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/me-london-london
- **sito:** https://www.melia.com/en/hotels/united-kingdom/london/me-london?utm_campaign=google&utm_content=6328&utm_medium=organic&utm_source=directories
- **Google Maps:** https://maps.google.com/?cid=6484446690826427492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/me-london-london.it.html

### 7. Novotel London Blackfriars
- **id:** `88c6d604-6c02-4096-9a20-3a05afcb8700`
- **source:** onboarding
- **slug:** `novotel-london-blackfriars-london`
- **città:** London
- **indirizzo:** Novotel, 46 Blackfriars Rd, London SE1 8NZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-london-blackfriars-london
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=7942&merchantid=seo-maps-GB-7942&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=13118700066687627569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-london-blackfriars-london.it.html

### 8. Premier Inn London Holborn hotel
- **id:** `f555bc2b-a7da-4e31-8c92-cb802836e1fd`
- **source:** onboarding
- **slug:** `premier-inn-london-holborn-hotel-london`
- **città:** London
- **indirizzo:** 27-29 Red Lion St, London WC1R 4PS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/premier-inn-london-holborn-hotel-london
- **sito:** https://www.premierinn.com/gb/en/hotels/england/greater-london/london/london-holborn.html?cid=GLBC_LONHOL
- **Google Maps:** https://maps.google.com/?cid=10520804741621387201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/premier-inn-london-holborn-hotel-london.it.html

### 9. Strand Palace
- **id:** `db11ef19-9a85-4865-b698-d39360637785`
- **source:** onboarding
- **slug:** `strand-palace-london`
- **città:** London
- **indirizzo:** 372 Strand, London WC2R 0JJ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/strand-palace-london
- **sito:** https://www.strandpalacehotel.co.uk/?utm_source=google&utm_medium=local&utm_campaign=hotel-strandpalace
- **Google Maps:** https://maps.google.com/?cid=7835563358269030747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/strand-palace-london.it.html

### 10. The Londoner Hotel
- **id:** `9699d519-d210-48ee-8321-aa818d8bef72`
- **source:** onboarding
- **slug:** `the-londoner-hotel-london`
- **città:** London
- **indirizzo:** 38 Leicester Square, London WC2H 7DX
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-londoner-hotel-london
- **sito:** https://www.thelondoner.com/?utm_source=Yext&utm_medium=Organic&utm_campaign=Londoner
- **Google Maps:** https://maps.google.com/?cid=15672334546178833267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-londoner-hotel-london.it.html

### 11. The Westin London City
- **id:** `0c707a34-0775-425a-9dab-5517b209ec64`
- **source:** onboarding
- **slug:** `the-westin-london-city-london`
- **città:** London
- **indirizzo:** 60 Upper Thames St., London EC4V 3AD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-westin-london-city-london
- **sito:** https://www.marriott.com/en-us/hotels/lonwi-the-westin-london-city/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=3901149660081760647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-westin-london-city-london.it.html

### 12. B&B Brojo Hill
- **id:** `35107eba-bd51-4af8-ad74-a61eaafe28c0`
- **source:** onboarding
- **slug:** `b-b-brojo-hill-longare`
- **città:** Longare
- **indirizzo:** Via Brojo, 18, 36023 Longare VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brojo-hill-longare
- **sito:** http://www.brojohill.com/
- **Google Maps:** https://maps.google.com/?cid=410378914575709750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brojo-hill-longare.it.html

### 13. B&B Serena
- **id:** `7b2454d4-8ef2-4591-8357-e4c9ed70e7c0`
- **source:** onboarding
- **slug:** `b-b-serena-longi`
- **città:** Longi
- **indirizzo:** Via Sardini, 2, 98071 Longi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-serena-longi
- **sito:** http://www.bbserena.eu/
- **Google Maps:** https://maps.google.com/?cid=17408430260435104161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-serena-longi.it.html

### 14. B&B Bellaria Rooms
- **id:** `376f999f-b5fd-41d3-8d7b-3ee6588b6553`
- **source:** onboarding
- **slug:** `b-b-bellaria-rooms-acquaro`
- **città:** Longobardi
- **indirizzo:** Via Roma, 2/4, 89900 Longobardi VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellaria-rooms-acquaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15267049421582775970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellaria-rooms-acquaro.it.html

### 15. Hotel Gaudio
- **id:** `f34838c7-25b8-4be1-9d5f-dd49fdb79b63`
- **source:** onboarding
- **slug:** `hotel-gaudio-longobardi`
- **città:** Longobardi
- **indirizzo:** Strada Statale 18 Tirrena Inferiore, 87030 Longobardi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gaudio-longobardi
- **sito:** http://www.hotelgaudio.it/
- **Google Maps:** https://maps.google.com/?cid=8416575562989015107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gaudio-longobardi.it.html

### 16. Villa le Palme Longobardi
- **id:** `1e2ff467-ac5c-4f5c-a6b5-1e8871cc7e7d`
- **source:** onboarding
- **slug:** `villa-le-palme-longobardi-longobardi`
- **città:** Longobardi
- **indirizzo:** Via Marina, 35, 87030 Longobardi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-palme-longobardi-longobardi
- **sito:** https://www.villalepalmelongobardi.it/
- **Google Maps:** https://maps.google.com/?cid=5322067193239324626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-palme-longobardi-longobardi.it.html

### 17. La Sacristana BnB
- **id:** `62c1c0cf-b614-4649-af63-48feb942ae4e`
- **source:** onboarding
- **slug:** `la-sacristana-bnb-longobucco`
- **città:** Longobucco
- **indirizzo:** Via Francesco Godino - Già, Piazza Sfera, 87066 Longobucco CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sacristana-bnb-longobucco
- **sito:** https://lasacristanabnb.it/
- **Google Maps:** https://maps.google.com/?cid=13809566747889983653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sacristana-bnb-longobucco.it.html

### 18. Ntrizzi - workshop, b&b, wellbeing
- **id:** `4620cb6f-0564-476c-b34f-e07f149c11bb`
- **source:** onboarding
- **slug:** `ntrizzi-workshop-b-b-wellbeing-longobucco`
- **città:** Longobucco
- **indirizzo:** Via Motta, 90, 87066 Longobucco CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ntrizzi-workshop-b-b-wellbeing-longobucco
- **sito:** https://www.ntrizzi.com/
- **Google Maps:** https://maps.google.com/?cid=18408466500532820648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ntrizzi-workshop-b-b-wellbeing-longobucco.it.html

### 19. Agriturismo Castel Bricon
- **id:** `eaf89cb9-dc8c-4814-bcc5-aea58eb3e215`
- **source:** onboarding
- **slug:** `agriturismo-castel-bricon-lonigo`
- **città:** Lonigo
- **indirizzo:** Via Castelbriccon, 3, 36045 Lonigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castel-bricon-lonigo
- **sito:** https://www.castelbricon.it/
- **Google Maps:** https://maps.google.com/?cid=17724391694950527536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castel-bricon-lonigo.it.html

### 20. Corte Quadri
- **id:** `f1e796d2-52f9-4a5e-9bf1-f5baecb9205f`
- **source:** onboarding
- **slug:** `corte-quadri-lonigo`
- **città:** Lonigo
- **indirizzo:** Via Ponte spin, 17/L, 36045 Lonigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-quadri-lonigo
- **sito:** https://www.cortequadri.it/
- **Google Maps:** https://maps.google.com/?cid=2729436792414729764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-quadri-lonigo.it.html

### 21. Hotel Alle Acque
- **id:** `0cb440c5-d083-4211-bea1-a7d06fb7d965`
- **source:** onboarding
- **slug:** `hotel-alle-acque-agli`
- **città:** Lonigo
- **indirizzo:** Via Acque, 9, 36045 Lonigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alle-acque-agli
- **sito:** https://www.hotelalleacque.it/
- **Google Maps:** https://maps.google.com/?cid=4506426524175551959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alle-acque-agli.it.html

### 22. Residence 3 Nidi
- **id:** `f12e8dc8-e973-4480-bc1f-2862d27f3a78`
- **source:** onboarding
- **slug:** `residence-3-nidi-bonavigo`
- **città:** Lonigo
- **indirizzo:** Via Pavarano, 15, 36045 Lonigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-3-nidi-bonavigo
- **sito:** http://www.residence3nidi.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=2922394172208186589
- **Google Maps:** https://maps.google.com/?cid=1499360013511557393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-3-nidi-bonavigo.it.html

### 23. Villa San Fermo
- **id:** `91690087-252d-404b-9de1-ae1a84ba9939`
- **source:** onboarding
- **slug:** `villa-san-fermo-lonigo`
- **città:** Lonigo
- **indirizzo:** Via S. Fermo, 17, 36045 Lonigo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-fermo-lonigo
- **sito:** http://www.villasanfermo.it/
- **Google Maps:** https://maps.google.com/?cid=11871469135135072385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-fermo-lonigo.it.html

### 24. Agriturismo Piccolo Albero
- **id:** `588237a2-62de-4525-bcc0-d4aeaa98d6d5`
- **source:** onboarding
- **slug:** `agriturismo-piccolo-albero-loreto-aprutino`
- **città:** Loreto Aprutino
- **indirizzo:** Contrada Castelluccio, 6d, 65014 Loreto Aprutino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-piccolo-albero-loreto-aprutino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11660092862978211508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-piccolo-albero-loreto-aprutino.it.html

### 25. Hotel Ristorante La Bilancia
- **id:** `b536268e-f563-4a98-ac68-f3b364184e7f`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-bilancia-loreto-aprutino`
- **città:** Loreto Aprutino
- **indirizzo:** contrada palazzo, 11, 65014 Loreto Aprutino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-bilancia-loreto-aprutino
- **sito:** http://www.hotellabilancia.it/
- **Google Maps:** https://maps.google.com/?cid=15674114772236605532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-bilancia-loreto-aprutino.it.html

### 26. Podere VignaLago
- **id:** `3d3b621a-2d41-4445-bad5-de3173e80994`
- **source:** onboarding
- **slug:** `podere-vignalago-arsita`
- **città:** Loreto Aprutino
- **indirizzo:** Contrada Poggioragone, 10, 65014 Loreto Aprutino PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-vignalago-arsita
- **sito:** https://www.booking.com/hotel/it/podere-vignalago.it.html?aid=356980&label=gog235jc-1DCAsocUIQcG9kZXJlLXZpZ25hbGFnb0gzWANocYgBAZgBFLgBB8gBDNgBA-gBAYgCAagCA7gCraydsgbAAgHSAiQyYWY5ZWIxNy1hOWIyLTQ5NWItOWFiNy02YmNjZTI2OTQxMjbYAgTgAgE&sid=2125380dc25fbc74ac1a90ea550354e1&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=200076825979937740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-vignalago-arsita.it.html

### 27. Agriturismo il sogno
- **id:** `be553bff-d367-4b5a-bb0d-c411dc3f287e`
- **source:** onboarding
- **slug:** `agriturismo-il-sogno-lorsica`
- **città:** Lorsica
- **indirizzo:** Via Cona, 94, 16045 Lorsica GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-sogno-lorsica
- **sito:** http://www.agriturismoilsogno.it/
- **Google Maps:** https://maps.google.com/?cid=12559488598899549480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-sogno-lorsica.it.html

### 28. Hotel Figueroa - The Unbound Collection by Hyatt
- **id:** `a1c391db-62c1-4f80-8919-af89572c56c3`
- **source:** onboarding
- **slug:** `hotel-figueroa-the-unbound-collection-by-hyatt-los-angeles-2`
- **città:** Los Angeles
- **indirizzo:** 939 S Figueroa St, Los Angeles, CA 90015
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-figueroa-the-unbound-collection-by-hyatt-los-angeles-2
- **sito:** https://www.hyatt.com/unbound-collection/en-US/laxuf-hotel-figueroa?src=corp_lclb_google_seo_laxuf&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=14234176326053565970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-figueroa-the-unbound-collection-by-hyatt-los-angeles-2.it.html

### 29. The Beverly Hills Hotel
- **id:** `822e5a18-4dc3-46a2-993a-834ea9f83368`
- **source:** onboarding
- **slug:** `the-beverly-hills-hotel-los-angeles-2`
- **città:** Los Angeles
- **indirizzo:** 9641 Sunset Blvd, Beverly Hills, CA 90210
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-beverly-hills-hotel-los-angeles-2
- **sito:** https://www.dorchestercollection.com/los-angeles/the-beverly-hills-hotel
- **Google Maps:** https://maps.google.com/?cid=15731237882528883785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-beverly-hills-hotel-los-angeles-2.it.html

### 30. Cantos & Sonos
- **id:** `7219f393-b65e-4af8-99e4-b3c7f7891b17`
- **source:** onboarding
- **slug:** `cantos-sonos-lotzorai`
- **città:** Lotzorai
- **indirizzo:** SP56, 08040 Lotzorai OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cantos-sonos-lotzorai
- **sito:** http://cantosesonos.com/
- **Google Maps:** https://maps.google.com/?cid=3120893854747214800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cantos-sonos-lotzorai.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
