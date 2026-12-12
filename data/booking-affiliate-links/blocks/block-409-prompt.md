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

## Batch 409 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Guesthouse La Briosa Nicole
- **id:** `02d3a3f7-e9da-44e9-9dbf-52acfbc3cbed`
- **source:** onboarding
- **slug:** `guesthouse-la-briosa-nicole-genova`
- **città:** Genova
- **indirizzo:** Via XX Settembre, 36 nero/interno 7, 16121 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-la-briosa-nicole-genova
- **sito:** https://guesthouselabriosanicole.italia-it.info/it/
- **Google Maps:** https://maps.google.com/?cid=14039094906688828559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-la-briosa-nicole-genova.it.html

### 2. Home Grifondoro
- **id:** `a66a003c-0acc-452c-8775-1a86fefdd551`
- **source:** onboarding
- **slug:** `home-grifondoro-genova`
- **città:** Genova
- **indirizzo:** Corso Aurelio Saffi, 7/7, 16128 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-grifondoro-genova
- **sito:** https://book.octorate.com/octobook/site/reservation/index.xhtml?lang=it&codice=18126
- **Google Maps:** https://maps.google.com/?cid=6908257764219070050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-grifondoro-genova.it.html

### 3. Hotel Acquario
- **id:** `9e7a42ad-d0f8-4904-bfad-3af2e43cb2b2`
- **source:** onboarding
- **slug:** `hotel-acquario-genova`
- **città:** Genova
- **indirizzo:** Vico S. Pancrazio, 9, 16124 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acquario-genova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8861928269276216950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acquario-genova.it.html

### 4. Hotel Actor
- **id:** `a663fe1b-6c47-45b3-8346-d29ea41d8b63`
- **source:** onboarding
- **slug:** `hotel-actor-genova`
- **città:** Genova
- **indirizzo:** CODICE CITR 010025-ALB0042, CIN: IT010025A14KSBS84W, Via Goito, 20, 16122 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-actor-genova
- **sito:** http://www.hotelactor.it/
- **Google Maps:** https://maps.google.com/?cid=1465035331981190047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-actor-genova.it.html

### 5. Hotel Balbi
- **id:** `4f291044-77e4-4a0e-8482-6e92b0200ab4`
- **source:** onboarding
- **slug:** `hotel-balbi-genova`
- **città:** Genova
- **indirizzo:** Via Balbi, 21 nero, 16126 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-balbi-genova
- **sito:** http://www.hotelbalbi.it/
- **Google Maps:** https://maps.google.com/?cid=9997417026823864206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-balbi-genova.it.html

### 6. Hotel Bologna
- **id:** `050906b8-a78a-4917-93b9-40bae8f46d91`
- **source:** onboarding
- **slug:** `hotel-bologna-genova`
- **città:** Genova
- **indirizzo:** Piazza Superiore del Roso, 3, 16126 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bologna-genova
- **sito:** http://www.hotelbologna.genova.it/
- **Google Maps:** https://maps.google.com/?cid=7348903856356515031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bologna-genova.it.html

### 7. Hotel Cairoli
- **id:** `d724be54-e0b3-40f9-ad51-b50d2bf3153c`
- **source:** onboarding
- **slug:** `hotel-cairoli-genova`
- **città:** Genova
- **indirizzo:** Via Cairoli, 14/4, 16124 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cairoli-genova
- **sito:** http://www.hotelcairoligenova.com/
- **Google Maps:** https://maps.google.com/?cid=17829133987292492905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cairoli-genova.it.html

### 8. Hotel Castello Miramare
- **id:** `6ef11cdf-fbe6-41ec-bea5-bf3856675e84`
- **source:** onboarding
- **slug:** `hotel-castello-miramare-genova`
- **città:** Genova
- **indirizzo:** Via Pegli, 2, 16156 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castello-miramare-genova
- **sito:** https://castellomiramare.it/
- **Google Maps:** https://maps.google.com/?cid=5651865375986980348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castello-miramare-genova.it.html

### 9. Hotel De Ville
- **id:** `464569bf-351a-4a28-a3b7-ce3235d4d31d`
- **source:** onboarding
- **slug:** `hotel-de-ville-genova`
- **città:** Genova
- **indirizzo:** Via di Sottoripa, 5, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-ville-genova
- **sito:** http://www.hoteldeville.it/
- **Google Maps:** https://maps.google.com/?cid=7707929250443903993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-ville-genova.it.html

### 10. Hotel Doria
- **id:** `cfe1841b-19c9-4d6d-af31-0a4128da3e40`
- **source:** onboarding
- **slug:** `hotel-doria-genova`
- **città:** Genova
- **indirizzo:** Vico dei Garibaldi, 3, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-doria-genova
- **sito:** http://www.hoteldoriagenova.com/
- **Google Maps:** https://maps.google.com/?cid=16940193576082845823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-doria-genova.it.html

### 11. Hotel Esperia
- **id:** `c9bf9b4a-b09b-42c4-b2b3-18b115708604`
- **source:** onboarding
- **slug:** `hotel-esperia-genova`
- **città:** Genova
- **indirizzo:** Via Val Cismon, 1, 16167 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-esperia-genova
- **sito:** https://www.hotelesperia.it/
- **Google Maps:** https://maps.google.com/?cid=4672122467946347286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-esperia-genova.it.html

### 12. Hotel Genova Liberty
- **id:** `b8c29be4-8423-4142-a5f3-289fa56aa7e9`
- **source:** onboarding
- **slug:** `hotel-genova-liberty-genova`
- **città:** Genova
- **indirizzo:** Via XX Settembre, 23-6, 16121 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-genova-liberty-genova
- **sito:** https://www.hotelgenovaliberty.it/
- **Google Maps:** https://maps.google.com/?cid=8067910412035978372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-genova-liberty-genova.it.html

### 13. Hotel Genziana
- **id:** `4a9b6c6d-3dce-4975-8290-0359db0e4b41`
- **source:** onboarding
- **slug:** `hotel-genziana-genova`
- **città:** Genova
- **indirizzo:** Vico delle Mele, 7, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-genziana-genova
- **sito:** https://www.hotelgenzianagenova.it/it/index.html
- **Google Maps:** https://maps.google.com/?cid=12630822487782458848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-genziana-genova.it.html

### 14. Hotel Mediterranee
- **id:** `c8adccfa-1caf-4bb0-a0c6-804b88e49b11`
- **source:** onboarding
- **slug:** `hotel-mediterranee-genova`
- **città:** Genova
- **indirizzo:** Lungomare di Pegli, 69, 16156 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterranee-genova
- **sito:** http://www.hotel-mediterranee.it/
- **Google Maps:** https://maps.google.com/?cid=9888019080537971072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterranee-genova.it.html

### 15. Hotel NH Collection Genova Marina
- **id:** `4bd3b5fb-be7d-4d8f-9175-6b2fe0e10164`
- **source:** onboarding
- **slug:** `hotel-nh-collection-genova-marina-genova`
- **città:** Genova
- **indirizzo:** Molo Ponte Calvi, 5, 16124 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-collection-genova-marina-genova
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-genova-marina?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=7194531195313118010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-collection-genova-marina-genova.it.html

### 16. Hotel NH Genova Centro
- **id:** `c8b1a84b-3b76-4cf4-9043-cd4796356d5b`
- **source:** onboarding
- **slug:** `hotel-nh-genova-centro-genova`
- **città:** Genova
- **indirizzo:** Via Martin Piaggio, 11, 16122 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-genova-centro-genova
- **sito:** https://www.nh-hotels.com/en/hotel/nh-genova-centro?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=16912258391420644036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-genova-centro-genova.it.html

### 17. Hotel Nuovo Nord
- **id:** `5194449f-e0b7-4c91-b4d5-a82c207bf24f`
- **source:** onboarding
- **slug:** `hotel-nuovo-nord-genova`
- **città:** Genova
- **indirizzo:** Via Balbi, 153, 16126 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-nord-genova
- **sito:** http://www.hotelnuovonord.com/
- **Google Maps:** https://maps.google.com/?cid=9651572297825289896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-nord-genova.it.html

### 18. Hotel Serafino
- **id:** `14bb093c-90ff-4cbe-a480-87390e7e786c`
- **source:** onboarding
- **slug:** `hotel-serafino-genova`
- **città:** Genova
- **indirizzo:** Via Verona, 8, 16152 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serafino-genova
- **sito:** https://www.hotelserafino.it/
- **Google Maps:** https://maps.google.com/?cid=17188748146782710322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serafino-genova.it.html

### 19. Hotel Sirenella
- **id:** `c0c1a554-adf5-4da3-95ef-d99661d85580`
- **source:** onboarding
- **slug:** `hotel-sirenella-genova`
- **città:** Genova
- **indirizzo:** Via Don Giovanni Verità, 4/R, 16158 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sirenella-genova
- **sito:** http://www.sirenellahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6428390772328778503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sirenella-genova.it.html

### 20. Hotel Torre degli Orefici
- **id:** `18c3a5a1-486c-45ea-b808-60712d018ff4`
- **source:** onboarding
- **slug:** `hotel-torre-degli-orefici-genova`
- **città:** Genova
- **indirizzo:** Vico Carlone, 4, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-degli-orefici-genova
- **sito:** https://www.hoteltorredegliorefici.it/
- **Google Maps:** https://maps.google.com/?cid=11006340868580127459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-degli-orefici-genova.it.html

### 21. Hotel Villa Bonera - Genova Nervi
- **id:** `0ad698f7-5e81-4f35-9019-c68c6958caec`
- **source:** onboarding
- **slug:** `hotel-villa-bonera-genova-nervi-genova`
- **città:** Genova
- **indirizzo:** Via Roberto Sarfatti, 8, 16167 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-bonera-genova-nervi-genova
- **sito:** http://www.villabonera.com/
- **Google Maps:** https://maps.google.com/?cid=4260141289126676595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-bonera-genova-nervi-genova.it.html

### 22. Italy Inn
- **id:** `ca27570b-8aa5-45cd-bc83-7271515f4bfd`
- **source:** onboarding
- **slug:** `italy-inn-genova`
- **città:** Genova
- **indirizzo:** Piazza Dante, 9, 16121 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italy-inn-genova
- **sito:** https://www.hotelsitalian.com/italy-inn/
- **Google Maps:** https://maps.google.com/?cid=13369001792038870803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italy-inn-genova.it.html

### 23. Massena
- **id:** `63007dd5-d9a7-47c8-a53e-7b835190b836`
- **source:** onboarding
- **slug:** `massena-genova`
- **città:** Genova
- **indirizzo:** Piazza Andrea Massena, 5/3, 16152 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/massena-genova
- **sito:** http://hotelmassena.jimdo.com/
- **Google Maps:** https://maps.google.com/?cid=17080396746762590104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/massena-genova.it.html

### 24. Mercure Genova San Biagio
- **id:** `0878cbdb-8236-4835-bf28-bee54af46716`
- **source:** onboarding
- **slug:** `mercure-genova-san-biagio-genova`
- **città:** Genova
- **indirizzo:** Citr 010025 Alb 0003, Via Romairone, 14, 16163 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mercure-genova-san-biagio-genova
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=9617&merchantid=seo-maps-IT-9617&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=16743310712772261466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mercure-genova-san-biagio-genova.it.html

### 25. Morali Palace
- **id:** `da68bbac-29a2-4b45-978b-12b61f051d5e`
- **source:** onboarding
- **slug:** `morali-palace-genova`
- **città:** Genova
- **indirizzo:** Piazza della Raibetta, 2, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morali-palace-genova
- **sito:** http://www.palazzomorali.com/
- **Google Maps:** https://maps.google.com/?cid=10703034046257431686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morali-palace-genova.it.html

### 26. Palazzo Cicala
- **id:** `19b22897-d33d-4600-aebb-36dba098c882`
- **source:** onboarding
- **slug:** `palazzo-cicala-genova`
- **città:** Genova
- **indirizzo:** Piazza delle Scuole Pie, 10, 16123 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-cicala-genova
- **sito:** https://www.palazzocicala.com/
- **Google Maps:** https://maps.google.com/?cid=11312259434913059820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-cicala-genova.it.html

### 27. Palazzo Durazzo Suites
- **id:** `d0864d90-6b92-45cf-b335-db4a18219c38`
- **source:** onboarding
- **slug:** `palazzo-durazzo-suites-genova`
- **città:** Genova
- **indirizzo:** Via Antonio Gramsci, 1C, 16124 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-durazzo-suites-genova
- **sito:** https://www.palazzodurazzo.com/it/home?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness
- **Google Maps:** https://maps.google.com/?cid=6888808789146578044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-durazzo-suites-genova.it.html

### 28. RED AND BLUES MUSIC HOTEL GENOVA
- **id:** `76611af3-a268-4ad6-a2c4-79253dce3471`
- **source:** onboarding
- **slug:** `red-and-blues-music-hotel-genova-genova`
- **città:** Genova
- **indirizzo:** via A. Gramsci, 13, Via di Prè, 46r, 16126 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/red-and-blues-music-hotel-genova-genova
- **sito:** https://www.redandblues.it/
- **Google Maps:** https://maps.google.com/?cid=4405659527316482452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/red-and-blues-music-hotel-genova-genova.it.html

### 29. Ristorante La Locanda di San Biagio
- **id:** `f4968227-7180-43f0-8e03-ebc4de0a2250`
- **source:** onboarding
- **slug:** `ristorante-la-locanda-di-san-biagio-genova`
- **città:** Genova
- **indirizzo:** V. San Biagio di Valpolcevera, 29, 16163 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-la-locanda-di-san-biagio-genova
- **sito:** http://www.lalocandadisanbiagio.com/
- **Google Maps:** https://maps.google.com/?cid=5785996934700084801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-la-locanda-di-san-biagio-genova.it.html

### 30. Rooms Palazzo Gropallo
- **id:** `4bba1c3b-ae1c-4dd6-b587-2645b8467b75`
- **source:** onboarding
- **slug:** `rooms-palazzo-gropallo-genova`
- **città:** Genova
- **indirizzo:** Via Gropallo, 4, 16122 Genova GE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-palazzo-gropallo-genova
- **sito:** http://www.rooms-palazzogropallo.com/
- **Google Maps:** https://maps.google.com/?cid=18299163356677072380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-palazzo-gropallo-genova.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
