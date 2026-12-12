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

## Batch 649 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel & Residence Villa Bartolomea
- **id:** `c1f7f057-3b16-41a2-aec6-c1046c99c7e7`
- **source:** onboarding
- **slug:** `hotel-residence-villa-bartolomea-villa-bartolomea`
- **città:** Villa Bartolomea
- **indirizzo:** Via dell'Accoglienza, 4, 37049 Villa Bartolomea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-villa-bartolomea-villa-bartolomea
- **sito:** http://www.hotelvillabartolomea.it/
- **Google Maps:** https://maps.google.com/?cid=13615939617199928172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-villa-bartolomea-villa-bartolomea.it.html

### 2. Tenuta la Pila - Agriturismo Verona
- **id:** `398cec13-8955-42f6-bd7a-08c6dc0d2112`
- **source:** onboarding
- **slug:** `tenuta-la-pila-agriturismo-verona-villa-bartolomea`
- **città:** Villa Bartolomea
- **indirizzo:** Via Pila, 42, 37049 Villa Bartolomea VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-pila-agriturismo-verona-villa-bartolomea
- **sito:** http://www.tenutalapila.it/
- **Google Maps:** https://maps.google.com/?cid=14166588511019348345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-pila-agriturismo-verona-villa-bartolomea.it.html

### 3. Ristorante -Camere "La Locanda del Voltigno"
- **id:** `bdc26463-25e0-491d-a93a-31a91c221d75`
- **source:** onboarding
- **slug:** `ristorante-camere-la-locanda-del-voltigno-arsita`
- **città:** Villa Celiera
- **indirizzo:** Contrada Santa Maria, 10, 65010 Villa Celiera PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-camere-la-locanda-del-voltigno-arsita
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4950737330228662108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-camere-la-locanda-del-voltigno-arsita.it.html

### 4. Hotel Ristorante Panoramico
- **id:** `9bc57c64-5c8a-42a5-9191-94399ae10944`
- **source:** onboarding
- **slug:** `hotel-ristorante-panoramico-villa-collemandina`
- **città:** Villa Collemandina
- **indirizzo:** Via Fondo la Terra, 9, 55030 Villa Collemandina LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-panoramico-villa-collemandina
- **sito:** http://www.albergopanoramico.it/
- **Google Maps:** https://maps.google.com/?cid=3902400218255746818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-panoramico-villa-collemandina.it.html

### 5. Hotel Motel Mediterraneo
- **id:** `0f36e12e-ba91-4271-8da2-443c94950d18`
- **source:** onboarding
- **slug:** `hotel-motel-mediterraneo-villa-cortese`
- **città:** Villa Cortese
- **indirizzo:** Via Augusto Righi, 35, 20035 Villa Cortese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-mediterraneo-villa-cortese
- **sito:** http://www.hmmediterraneo.it/
- **Google Maps:** https://maps.google.com/?cid=9775413619174783522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-mediterraneo-villa-cortese.it.html

### 6. B&B Gavardo
- **id:** `066d25f0-1eee-45bd-8a48-f6acec692187`
- **source:** onboarding
- **slug:** `b-b-gavardo-villa-d-adda`
- **città:** Villa d'Adda
- **indirizzo:** Via Gavardo, 1, 24030 Villa d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gavardo-villa-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14560714719590782591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gavardo-villa-d-adda.it.html

### 7. Hotel-Ristorante-Pizzeria "al Leone"
- **id:** `5369b13c-3111-4ca2-833f-26faa9baaac6`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-al-leone-villa-del-conte`
- **città:** Villa del Conte
- **indirizzo:** Via Roma, 47, 35010 Villa del Conte PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-al-leone-villa-del-conte
- **sito:** http://www.hotelalleone.it/
- **Google Maps:** https://maps.google.com/?cid=4985763181683334356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-al-leone-villa-del-conte.it.html

### 8. Agriturismo Tenuta del Fatio
- **id:** `b988f079-0fee-458d-a2d9-95940b48d863`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-del-fatio-villa-guardia`
- **città:** Villa Guardia
- **indirizzo:** Via Trento, 7, 22079 Villa Guardia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-del-fatio-villa-guardia
- **sito:** http://tenutadelfatio.com/
- **Google Maps:** https://maps.google.com/?cid=2335683541856615838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-del-fatio-villa-guardia.it.html

### 9. B&B Casa Ceruti
- **id:** `bfbc0e73-da97-47d2-b1b2-6a59ddd20154`
- **source:** onboarding
- **slug:** `b-b-casa-ceruti-villa-guardia`
- **città:** Villa Guardia
- **indirizzo:** Via Papa Giovanni XXIII, 4, 22079 Villa Guardia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-ceruti-villa-guardia
- **sito:** http://www.casaceruti.it/
- **Google Maps:** https://maps.google.com/?cid=15324133827102197004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-ceruti-villa-guardia.it.html

### 10. Bed & Breakfast Indi Thelar
- **id:** `3e102e67-dea9-4d42-be45-f9aff846a4fb`
- **source:** onboarding
- **slug:** `bed-breakfast-indi-thelar-villa-guardia`
- **città:** Villa Guardia
- **indirizzo:** Via San Francesco d'Assisi, 40, 22079 Villa Guardia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-indi-thelar-villa-guardia
- **sito:** https://www.booking.com/hotel/it/hindi-thelar.it.html?label=gen173nr-1DCAsocUIMaGluZGktdGhlbGFySBRYBGhxiAEBmAEUuAEYyAEM2AED6AEB-AEDiAIBqAIEuAKJm4bnBcACAQ;sid=d073b422dd9ec26fa81b4dd194ae679a;dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=2741494981043250180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-indi-thelar-villa-guardia.it.html

### 11. B&B Alessandro
- **id:** `90c8ca96-7f48-4f9c-9b38-706e69deeb41`
- **source:** onboarding
- **slug:** `b-b-alessandro-villa-lagarina`
- **città:** Villa Lagarina
- **indirizzo:** Piazza G. B. Riolfatti, 1, 38060 Villa Lagarina TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alessandro-villa-lagarina
- **sito:** https://www.bbalessandro.it/
- **Google Maps:** https://maps.google.com/?cid=9747661783028228916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alessandro-villa-lagarina.it.html

### 12. Casa Del Noce Di Poletti Deanna Sas & C.
- **id:** `0272efa6-8ba1-4f64-a533-9cba01db048a`
- **source:** onboarding
- **slug:** `casa-del-noce-di-poletti-deanna-sas-c-villa-lagarina`
- **città:** Villa Lagarina
- **indirizzo:** Via Riccardo Zandonai, 10, 38060 Villa Lagarina TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-noce-di-poletti-deanna-sas-c-villa-lagarina
- **sito:** http://www.casadelnoce.it/
- **Google Maps:** https://maps.google.com/?cid=7391293971878009858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-noce-di-poletti-deanna-sas-c-villa-lagarina.it.html

### 13. Storie di bosco B&B
- **id:** `0b908802-a9e9-4724-9843-7ecd97a6a548`
- **source:** onboarding
- **slug:** `storie-di-bosco-b-b-villa-lagarina`
- **città:** Villa Lagarina
- **indirizzo:** loc. Bellaria, 38060 Villa Lagarina TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/storie-di-bosco-b-b-villa-lagarina
- **sito:** http://www.storiedibosco.it/
- **Google Maps:** https://maps.google.com/?cid=15046784317230497262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/storie-di-bosco-b-b-villa-lagarina.it.html

### 14. La Meta Motel
- **id:** `bf76b79a-e10e-4f49-bd9c-0d3510e3e3dc`
- **source:** onboarding
- **slug:** `la-meta-motel-villa-literno`
- **città:** Villa Literno
- **indirizzo:** Via Santa Maria a Cubito, 81039 Villa Literno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meta-motel-villa-literno
- **sito:** http://www.lametamotel.com/
- **Google Maps:** https://maps.google.com/?cid=8050124022966075273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meta-motel-villa-literno.it.html

### 15. Ace Rooms Vsg
- **id:** `a8451290-30c0-4d53-a24f-cf2b9d1fbc4b`
- **source:** onboarding
- **slug:** `ace-rooms-vsg-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Guglielmo Marconi, 22, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ace-rooms-vsg-villa-san-giovanni
- **sito:** http://www.acerooms.it/
- **Google Maps:** https://maps.google.com/?cid=4874577193175393559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ace-rooms-vsg-villa-san-giovanni.it.html

### 16. Affittacamere Civico7 Reggio Calabria
- **id:** `8ab65c3e-84a6-4251-8bc4-5abdb9ed37bf`
- **source:** onboarding
- **slug:** `affittacamere-civico7-reggio-calabria-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Piazza Rosario, 7, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-civico7-reggio-calabria-villa-san-giovanni
- **sito:** http://www.civico7.org/
- **Google Maps:** https://maps.google.com/?cid=9307608972975355817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-civico7-reggio-calabria-villa-san-giovanni.it.html

### 17. Altafiumara Resort & Spa
- **id:** `c86d8fab-e6e6-4e81-a5b2-935b28e22642`
- **source:** onboarding
- **slug:** `altafiumara-resort-spa-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Cannitello, Via Petrello, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altafiumara-resort-spa-villa-san-giovanni
- **sito:** https://altafiumararesort.com/
- **Google Maps:** https://maps.google.com/?cid=5793502269640478553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altafiumara-resort-spa-villa-san-giovanni.it.html

### 18. Around the World
- **id:** `0692cd4b-c876-4c75-b76c-43920d075d34`
- **source:** onboarding
- **slug:** `around-the-world-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Nazionale, 763, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/around-the-world-villa-san-giovanni
- **sito:** https://bebaroundtheworld.it/
- **Google Maps:** https://maps.google.com/?cid=12374850587397842575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/around-the-world-villa-san-giovanni.it.html

### 19. B&B Acrobatic
- **id:** `7465ebd4-e004-474f-9022-0ba58a4aec89`
- **source:** onboarding
- **slug:** `b-b-acrobatic-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Roma, 12, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acrobatic-villa-san-giovanni
- **sito:** https://bed-acrobatic-bb.hotelsps.com/
- **Google Maps:** https://maps.google.com/?cid=13036669086700438285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acrobatic-villa-san-giovanni.it.html

### 20. B&B Elegance
- **id:** `25ec4b6e-79cc-49d4-ae83-9f5f5660e9da`
- **source:** onboarding
- **slug:** `b-b-elegance-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Nazionale, 724, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elegance-villa-san-giovanni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13043521475741290343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elegance-villa-san-giovanni.it.html

### 21. B&B Smeralda
- **id:** `5f47dd96-9277-4309-9158-6f92d9876c54`
- **source:** onboarding
- **slug:** `b-b-smeralda-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Stazione Vecchia, 26/Scala B, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-smeralda-villa-san-giovanni
- **sito:** http://smeralda.org.es/
- **Google Maps:** https://maps.google.com/?cid=6659760788057956918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-smeralda-villa-san-giovanni.it.html

### 22. B&B Vistamare
- **id:** `da2c8b88-6f82-4a09-8226-6a30b1467f71`
- **source:** onboarding
- **slug:** `b-b-vistamare-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Nazionale, 674, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vistamare-villa-san-giovanni
- **sito:** https://bbvistamare.it/
- **Google Maps:** https://maps.google.com/?cid=11093585909748103894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vistamare-villa-san-giovanni.it.html

### 23. Bed e breakfast New Zarà Villa San Giovanni
- **id:** `d3d966ec-0bf2-44fb-8ab9-78d6eb675ada`
- **source:** onboarding
- **slug:** `bed-e-breakfast-new-zara-villa-san-giovanni-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Largo Salvatore Delfino, 4, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-new-zara-villa-san-giovanni-villa-san-giovanni
- **sito:** https://sites.google.com/view/bedebreakfastvillanewzara/home
- **Google Maps:** https://maps.google.com/?cid=8338802100352298905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-new-zara-villa-san-giovanni-villa-san-giovanni.it.html

### 24. Blu Infinito Bed & Breakfast
- **id:** `bd3c2638-9d3f-4eae-a5f0-a99195bf67a8`
- **source:** onboarding
- **slug:** `blu-infinito-bed-breakfast-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Petrello, 85, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-infinito-bed-breakfast-villa-san-giovanni
- **sito:** http://www.bluinfinito.org/
- **Google Maps:** https://maps.google.com/?cid=8432680881538260244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-infinito-bed-breakfast-villa-san-giovanni.it.html

### 25. HOTEL IL DOLLARO
- **id:** `77bf79f9-60bd-4b10-a5fc-e8ad76bfa4cf`
- **source:** onboarding
- **slug:** `hotel-il-dollaro-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Viale Umberto Zanotti Bianco, 37, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-dollaro-villa-san-giovanni
- **sito:** https://m.facebook.com/Hotelildollaroo/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=13431273319455207268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-dollaro-villa-san-giovanni.it.html

### 26. LA CONCA Hotel
- **id:** `30444c52-9b99-4f39-9c31-ad36a188aa9e`
- **source:** onboarding
- **slug:** `la-conca-hotel-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Via Solaro Inferiore, 1, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-conca-hotel-villa-san-giovanni
- **sito:** http://www.laconcahotel.com/
- **Google Maps:** https://maps.google.com/?cid=8367417543739286071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-conca-hotel-villa-san-giovanni.it.html

### 27. Xenion Guest House
- **id:** `f37353cd-7793-40f4-8410-040823c881ea`
- **source:** onboarding
- **slug:** `xenion-guest-house-villa-san-giovanni`
- **città:** Villa San Giovanni
- **indirizzo:** Piazzale Delle Erbe, 16 A, 89018 Villa San Giovanni RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/xenion-guest-house-villa-san-giovanni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14330171110150319112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/xenion-guest-house-villa-san-giovanni.it.html

### 28. La Casa di Alice
- **id:** `18901307-e2a0-46d8-8dc2-10787625e72c`
- **source:** onboarding
- **slug:** `la-casa-di-alice-villa-san-secondo`
- **città:** Villa San Secondo
- **indirizzo:** Via Cesare Battisti, 21, 14020 Villa San Secondo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-alice-villa-san-secondo
- **sito:** http://www.lacasadialice.net/
- **Google Maps:** https://maps.google.com/?cid=609067435555264387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-alice-villa-san-secondo.it.html

### 29. Giga Hotel
- **id:** `00962e1d-a1ee-43e9-9b09-c429a9d0c933`
- **source:** onboarding
- **slug:** `giga-hotel-villa-santa-lucia`
- **città:** Villa Santa Lucia
- **indirizzo:** Via Str. Servizio FIAT, 1/A, 03030 Villa Santa Lucia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giga-hotel-villa-santa-lucia
- **sito:** http://www.gigahotel.com/
- **Google Maps:** https://maps.google.com/?cid=8569327390056936140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giga-hotel-villa-santa-lucia.it.html

### 30. Agriturismo Olimpo
- **id:** `dd2321fe-172f-4c1b-b973-7743fc760cd7`
- **source:** onboarding
- **slug:** `agriturismo-olimpo-villa-santa-maria`
- **città:** Villa Santa Maria
- **indirizzo:** Contrada Montebello, 4, 66047 Villa Santa Maria CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-olimpo-villa-santa-maria
- **sito:** https://www.olimpoagriresort.it/
- **Google Maps:** https://maps.google.com/?cid=857460871874962228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-olimpo-villa-santa-maria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
