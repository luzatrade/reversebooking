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

## Batch 442 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Nuovo Pecetto
- **id:** `a14c3cda-b38f-41ae-8330-c62a29df2078`
- **source:** onboarding
- **slug:** `hotel-nuovo-pecetto-alto-sermenza`
- **città:** Macugnaga
- **indirizzo:** Frazione Pecetto, 50, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-pecetto-alto-sermenza
- **sito:** http://www.hotelnuovopecetto.com/
- **Google Maps:** https://maps.google.com/?cid=13305199964744595101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-pecetto-alto-sermenza.it.html

### 2. Hotel Signal
- **id:** `97877342-4d06-4b83-bc91-0b831a037d2c`
- **source:** onboarding
- **slug:** `hotel-signal-alto-sermenza`
- **città:** Macugnaga
- **indirizzo:** Via Pecetto, 118, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-signal-alto-sermenza
- **sito:** http://www.hotelsignal.it/
- **Google Maps:** https://maps.google.com/?cid=14238055674649948638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-signal-alto-sermenza.it.html

### 3. B&B Il Girasole
- **id:** `6e876f73-9e79-4d8f-a1b6-3601265a276e`
- **source:** onboarding
- **slug:** `b-b-il-girasole-acerra`
- **città:** Maddaloni
- **indirizzo:** Via Padre Pio, 7, 81024 Maddaloni CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-acerra
- **sito:** https://www.facebook.com/profile.php?id=61552492110298
- **Google Maps:** https://maps.google.com/?cid=16035697471999670184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-acerra.it.html

### 4. Hotel Chalet Capriolo
- **id:** `59064a69-d7db-4c0b-8cb8-e0459921fed3`
- **source:** onboarding
- **slug:** `hotel-chalet-capriolo-madesimo`
- **città:** Madesimo
- **indirizzo:** Via G. Carducci, 33, 23024 Madesimo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-capriolo-madesimo
- **sito:** http://www.hotel-madesimo.com/
- **Google Maps:** https://maps.google.com/?cid=625466449819987161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-capriolo-madesimo.it.html

### 5. Hotel K2
- **id:** `3c32ebac-065d-4aa6-bc17-000b3ef487d6`
- **source:** onboarding
- **slug:** `hotel-k2-madesimo`
- **città:** Madesimo
- **indirizzo:** Via G. Carducci, 11, 23024 Madesimo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-k2-madesimo
- **sito:** http://www.k2madesimo.it/
- **Google Maps:** https://maps.google.com/?cid=16496586281622574327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-k2-madesimo.it.html

### 6. Agriturismo Il Barchetto
- **id:** `67680903-0e60-4b63-ad89-c926fb397ae8`
- **source:** onboarding
- **slug:** `agriturismo-il-barchetto-madonna-del-sasso`
- **città:** Madonna del Sasso
- **indirizzo:** Via per Boleto, 28894 Madonna del Sasso VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-barchetto-madonna-del-sasso
- **sito:** http://www.agriturismobarchetto.com/
- **Google Maps:** https://maps.google.com/?cid=8000656067160098521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-barchetto-madonna-del-sasso.it.html

### 7. Hotel Panoramico Ristorante SPA Lago d'Orta Adults Only
- **id:** `81f92c23-ee9e-4909-bb7c-0c8fa3226bbb`
- **source:** onboarding
- **slug:** `hotel-panoramico-ristorante-spa-lago-d-orta-adul-madonna-del-sasso`
- **città:** Madonna del Sasso
- **indirizzo:** Via Giuseppe Frua, 31, 28894 Madonna del Sasso VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panoramico-ristorante-spa-lago-d-orta-adul-madonna-del-sasso
- **sito:** https://hotelpanoramico.it/
- **Google Maps:** https://maps.google.com/?cid=13368715040763894470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panoramico-ristorante-spa-lago-d-orta-adul-madonna-del-sasso.it.html

### 8. B&B HOTEL Madrid Centro Puerta del Sol
- **id:** `067d36fe-8490-4b2c-b668-4a5ce21d2d78`
- **source:** onboarding
- **slug:** `b-b-hotel-madrid-centro-puerta-del-sol-madrid`
- **città:** Madrid
- **indirizzo:** C. de la Montera, 10, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-madrid-centro-puerta-del-sol-madrid
- **sito:** https://www.hotel-bb.com/es/hotel/madrid-puerta-del-sol?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=madrid_puertadelsol
- **Google Maps:** https://maps.google.com/?cid=3607827268152946591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-madrid-centro-puerta-del-sol-madrid.it.html

### 9. Hostal Cruz Sol
- **id:** `de799ed7-5ca4-4f4c-a0b7-22f41c3f895c`
- **source:** onboarding
- **slug:** `hostal-cruz-sol-madrid`
- **città:** Madrid
- **indirizzo:** Plaza de Santa Cruz, 6, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostal-cruz-sol-madrid
- **sito:** https://hostalcruzsol.com/
- **Google Maps:** https://maps.google.com/?cid=4088845239280933524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostal-cruz-sol-madrid.it.html

### 10. Hostal Madrid
- **id:** `956d9f5d-fb81-4eb5-b004-45fadc99cb19`
- **source:** onboarding
- **slug:** `hostal-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. de Esparteros, 6, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostal-madrid-madrid
- **sito:** http://www.hostal-madrid.info/
- **Google Maps:** https://maps.google.com/?cid=9286472921956350212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostal-madrid-madrid.it.html

### 11. Hotel Cortezo
- **id:** `49f602c6-c999-4270-9938-d2e23fee30b3`
- **source:** onboarding
- **slug:** `hotel-cortezo-madrid`
- **città:** Madrid
- **indirizzo:** Calle del Dr Cortezo, 3, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cortezo-madrid
- **sito:** https://www.hotelcortezo.com/?referer_code=GOOGLEBP
- **Google Maps:** https://maps.google.com/?cid=11528073052750983794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cortezo-madrid.it.html

### 12. hotel madrid
- **id:** `883bc85f-d919-4042-aaa3-67871c196b21`
- **source:** onboarding
- **slug:** `hotel-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. del Marqués Viudo de Pontejos, 13-11, Centro, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-madrid-madrid
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5774704109157416599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-madrid-madrid.it.html

### 13. Hotel Moderno
- **id:** `8ddb12af-4f6f-4ff8-8735-0315997bfc00`
- **source:** onboarding
- **slug:** `hotel-moderno-madrid`
- **città:** Madrid
- **indirizzo:** C. del Arenal, 2, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-madrid
- **sito:** http://www.hotel-moderno.com/?utm_source=google&utm_medium=organic&utm_campaign=my_business
- **Google Maps:** https://maps.google.com/?cid=15279227666341163054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-madrid.it.html

### 14. Hotel Preciados Madrid
- **id:** `ff4f7654-e35c-433f-bf03-289cd1130065`
- **source:** onboarding
- **slug:** `hotel-preciados-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. de Preciados, 37, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-preciados-madrid-madrid
- **sito:** https://preciadoshotel.com/
- **Google Maps:** https://maps.google.com/?cid=3990869713180550351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-preciados-madrid-madrid.it.html

### 15. Hyatt Centric Gran Via Madrid
- **id:** `17536c10-bd46-40d5-8dcf-98a8a087dca7`
- **source:** onboarding
- **slug:** `hyatt-centric-gran-via-madrid-madrid`
- **città:** Madrid
- **indirizzo:** Gran Vía, 31, Centro, 28013 Centro, Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hyatt-centric-gran-via-madrid-madrid
- **sito:** https://www.hyatt.com/hyatt-centric/en-US/madct-hyatt-centric-gran-via-madrid?src=corp_lclb_google_seo_madct&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=12976182631567759031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hyatt-centric-gran-via-madrid-madrid.it.html

### 16. Liabeny Hotel Madrid
- **id:** `f9e9ba35-7316-44b2-85e6-5c6c6741e16f`
- **source:** onboarding
- **slug:** `liabeny-hotel-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. de la Salud, 3, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liabeny-hotel-madrid-madrid
- **sito:** https://www.liabeny.es/
- **Google Maps:** https://maps.google.com/?cid=10835656523381971922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liabeny-hotel-madrid-madrid.it.html

### 17. Petit Palace Preciados
- **id:** `eb4be22e-d031-475e-9d62-5de5a5fa5830`
- **source:** onboarding
- **slug:** `petit-palace-preciados-madrid`
- **città:** Madrid
- **indirizzo:** C. de Galdo, 2, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petit-palace-preciados-madrid
- **sito:** https://www.petitpalace.com/en/petit-palace-preciados/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness&utm_content=LON&origin_source=google&origin_medium=organic&origin_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=17600750106409143050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petit-palace-preciados-madrid.it.html

### 18. Petit Palace Puerta del Sol
- **id:** `97d47db3-94fb-413d-ae9e-d247d0fa6961`
- **source:** onboarding
- **slug:** `petit-palace-puerta-del-sol-madrid`
- **città:** Madrid
- **indirizzo:** C. del Arenal, 4, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petit-palace-puerta-del-sol-madrid
- **sito:** https://www.petitpalace.com/en/petit-palace-puerta-del-sol/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness&utm_content=PDS&origin_source=google&origin_medium=organic&origin_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=9243076511276322082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petit-palace-puerta-del-sol-madrid.it.html

### 19. The Madrid EDITION
- **id:** `f05c5b7c-4479-4756-babb-965a0c90abe6`
- **source:** onboarding
- **slug:** `the-madrid-edition-madrid`
- **città:** Madrid
- **indirizzo:** Pl. de Celenque, 2, Centro, 28013 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-madrid-edition-madrid
- **sito:** https://www.marriott.com/en-us/hotels/madeb-the-madrid-edition/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=7830953127621607854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-madrid-edition-madrid.it.html

### 20. UMusic Hotel Madrid
- **id:** `3679f05c-f4bb-479a-a5bb-1afd2330a980`
- **source:** onboarding
- **slug:** `umusic-hotel-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. de la Paz, 11, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/umusic-hotel-madrid-madrid
- **sito:** https://www.umusic-hotels.com/es/umusic-hotel-madrid?utm_source=google&utm_medium=organic&utm_campaign=madrid-google-my-business
- **Google Maps:** https://maps.google.com/?cid=9581132535163912939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/umusic-hotel-madrid-madrid.it.html

### 21. Woohoo Rooms Boutique Sol
- **id:** `4bfcbac4-b771-4e3d-81ca-9fcb61818396`
- **source:** onboarding
- **slug:** `woohoo-rooms-boutique-sol-madrid`
- **città:** Madrid
- **indirizzo:** C. de Carretas, 7, 3ª y 4ª planta, Centro, 28012 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/woohoo-rooms-boutique-sol-madrid
- **sito:** https://woohoo-group.com/woohoo-boutique-sol/?partner=9322utm_source=google&utm_medium=organic&utm_campaign=MyBusiness&utm
- **Google Maps:** https://maps.google.com/?cid=9821558781049062292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/woohoo-rooms-boutique-sol-madrid.it.html

### 22. Woohoo Suites Madrid
- **id:** `dcca9889-db5f-4fd5-ae1f-614282e3b12f`
- **source:** onboarding
- **slug:** `woohoo-suites-madrid-madrid`
- **città:** Madrid
- **indirizzo:** C. de Concepcion Arenal, 6, 1º, Centro, 28004 Madrid
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/woohoo-suites-madrid-madrid
- **sito:** https://woohoo-group.com/woohoo-suites-madrid/?partner=9322utm_source=google&utm_medium=organic&utm_campaign=MyBusiness&utm
- **Google Maps:** https://maps.google.com/?cid=6458826845142504469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/woohoo-suites-madrid-madrid.it.html

### 23. Agriturismo Colle Bianco
- **id:** `0b9d91e2-5571-4ada-8e6d-8628a5525103`
- **source:** onboarding
- **slug:** `agriturismo-colle-bianco-mafalda`
- **città:** Mafalda
- **indirizzo:** Contrada Colle Bianco, 2/A, 86030 Mafalda CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-bianco-mafalda
- **sito:** http://www.agriturismocollebianco.it/
- **Google Maps:** https://maps.google.com/?cid=13281773917041897161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-bianco-mafalda.it.html

### 24. Country House Mafalda
- **id:** `690bc7b8-c1b7-4745-8f3a-314f741d63c5`
- **source:** onboarding
- **slug:** `country-house-mafalda-mafalda`
- **città:** Mafalda
- **indirizzo:** Contrada Granciara, 86030 Mafalda CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-mafalda-mafalda
- **sito:** https://completedstay.com/country-house-mafalda/
- **Google Maps:** https://maps.google.com/?cid=5935009996103771124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-mafalda-mafalda.it.html

### 25. Paraiso
- **id:** `97f1e3e0-e223-4809-a843-95d1115d5995`
- **source:** onboarding
- **slug:** `paraiso-mafalda`
- **città:** Mafalda
- **indirizzo:** c.da granciara, 14, 86030 Mafalda CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paraiso-mafalda
- **sito:** https://timothylovestotravel.com/paraiso-mafalda-italy
- **Google Maps:** https://maps.google.com/?cid=8400984256207412998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paraiso-mafalda.it.html

### 26. Agriturismo Cascina Conta
- **id:** `378e72c1-170a-4265-bded-8256f50d0cda`
- **source:** onboarding
- **slug:** `agriturismo-cascina-conta-magenta`
- **città:** Magenta
- **indirizzo:** Str. Preloreto, 20013 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-conta-magenta
- **sito:** http://www.cascinaconta.it/
- **Google Maps:** https://maps.google.com/?cid=4292489129557723442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-conta-magenta.it.html

### 27. Agriturismo Rosaspina
- **id:** `ddf99511-697c-4c39-a9b7-1b83f7c0b998`
- **source:** onboarding
- **slug:** `agriturismo-rosaspina-magenta`
- **città:** Magenta
- **indirizzo:** Via Località Airoldi, 1, 20013 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rosaspina-magenta
- **sito:** https://www.agrirosaspina.org/
- **Google Maps:** https://maps.google.com/?cid=14405328071135091590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rosaspina-magenta.it.html

### 28. B&B da Mary
- **id:** `dd9eb4ac-93fd-4cd9-8ce8-a643f1bbc479`
- **source:** onboarding
- **slug:** `b-b-da-mary-magenta`
- **città:** Magenta
- **indirizzo:** Via Camillo Benso Cavour, 17, 20013 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-mary-magenta
- **sito:** http://www.bedandbreakfastdamary.it/
- **Google Maps:** https://maps.google.com/?cid=9014267747472070114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-mary-magenta.it.html

### 29. Cascina Regina
- **id:** `aedd03b9-deb4-44ba-9a02-9a9193d15fc1`
- **source:** onboarding
- **slug:** `cascina-regina-magenta`
- **città:** Magenta
- **indirizzo:** Str. Valle, 36, 20013 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-regina-magenta
- **sito:** https://www.cascinaregina.it/
- **Google Maps:** https://maps.google.com/?cid=9550836009431049131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-regina-magenta.it.html

### 30. Hotel Diamante Corbetta
- **id:** `b731451d-8e23-4427-8125-c6fd5f2410f2`
- **source:** onboarding
- **slug:** `hotel-diamante-corbetta-magenta`
- **città:** Magenta
- **indirizzo:** Via Simone da Corbetta, 162, 20011 Magenta MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diamante-corbetta-magenta
- **sito:** https://www.hoteldiamantecorbetta.it/
- **Google Maps:** https://maps.google.com/?cid=7044688157756489381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diamante-corbetta-magenta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
