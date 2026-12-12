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

## Batch 191 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Riviera
- **id:** `1a29aeb7-a75d-43d1-8cc6-b65287db4fc9`
- **source:** onboarding
- **slug:** `hotel-riviera-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Bel Soggiorno, 2/4, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-bordighera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5731720683332503525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-bordighera.it.html

### 2. Hotel Villa Elisa & Spa
- **id:** `cf222205-b7e8-42af-ad94-5a0d6cd67d6f`
- **source:** onboarding
- **slug:** `hotel-villa-elisa-spa-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Romana, 70, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-elisa-spa-bordighera
- **sito:** http://www.villaelisa.com/
- **Google Maps:** https://maps.google.com/?cid=10866633967841567229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-elisa-spa-bordighera.it.html

### 3. Hotel Villa Miki Bordighera
- **id:** `0d0a277b-1d05-4434-9336-e0068e863e6b`
- **source:** onboarding
- **slug:** `hotel-villa-miki-bordighera-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Lagazzi, 14, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-miki-bordighera-bordighera
- **sito:** http://www.villamiki.it/?lang=it
- **Google Maps:** https://maps.google.com/?cid=6903310314125467630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-miki-bordighera-bordighera.it.html

### 4. L'approdo
- **id:** `c6c52b64-9abf-4f75-8fc9-6452695afb34`
- **source:** onboarding
- **slug:** `l-approdo-bordighera`
- **città:** Bordighera
- **indirizzo:** Via Vittorio Emanuele II, 179, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-approdo-bordighera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7132758480284412195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-approdo-bordighera.it.html

### 5. Villa Caterina
- **id:** `55e337bf-c458-4190-b283-ad75450df16c`
- **source:** onboarding
- **slug:** `villa-caterina-bordighera`
- **città:** Bordighera
- **indirizzo:** 114, Corso Italia, 112, 18012 Bordighera IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-caterina-bordighera
- **sito:** http://www.villacaterinacif.it/
- **Google Maps:** https://maps.google.com/?cid=3754406351258670089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-caterina-bordighera.it.html

### 6. Agriturismo Corte Dei Semplici
- **id:** `7a7103d7-0795-4f86-8b41-1add499f1e51`
- **source:** onboarding
- **slug:** `agriturismo-corte-dei-semplici-bordolano`
- **città:** Bordolano
- **indirizzo:** Località, Cascina Colombara, 4, 26020 Bordolano CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-dei-semplici-bordolano
- **sito:** http://www.cortedeisemplici.it/
- **Google Maps:** https://maps.google.com/?cid=5256800332305882858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-dei-semplici-bordolano.it.html

### 7. Agriturismo Alleluja: Country House and Glamping Resort
- **id:** `5918497f-2ee7-41d7-badf-7b6311efb58b`
- **source:** onboarding
- **slug:** `agriturismo-alleluja-country-house-and-glamping-bore`
- **città:** Bore
- **indirizzo:** Via Besozzola, 34, 43047 Berzieri PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alleluja-country-house-and-glamping-bore
- **sito:** http://www.allelujacamp.eu/
- **Google Maps:** https://maps.google.com/?cid=18108431096151586811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alleluja-country-house-and-glamping-bore.it.html

### 8. Hotel Residence Ricordo Du Parc
- **id:** `620fcf6a-365b-4566-b0c5-72de6018a9e2`
- **source:** onboarding
- **slug:** `hotel-residence-ricordo-du-parc-bore`
- **città:** Bore
- **indirizzo:** Via Tabiano, 39, 43039 Bagni di Tabiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-ricordo-du-parc-bore
- **sito:** http://www.tabianohotelresidence.it/
- **Google Maps:** https://maps.google.com/?cid=10116421916355428646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-ricordo-du-parc-bore.it.html

### 9. alzaia38
- **id:** `c57527e6-dd24-424e-ad9c-726716a3bea0`
- **source:** onboarding
- **slug:** `alzaia38-boretto`
- **città:** Boretto
- **indirizzo:** Via Trento, 8, 42022 Boretto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alzaia38-boretto
- **sito:** http://www.alzaia38.it/
- **Google Maps:** https://maps.google.com/?cid=15551164392012539567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alzaia38-boretto.it.html

### 10. B&B Antica cascina
- **id:** `de839e1a-cfb7-4875-bfcc-8aedc98dbb65`
- **source:** onboarding
- **slug:** `b-b-antica-cascina-boretto`
- **città:** Boretto
- **indirizzo:** Via Geminiolo, 26, 42022 Boretto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-cascina-boretto
- **sito:** http://antica-cascina-reggio-emilia.com.es/
- **Google Maps:** https://maps.google.com/?cid=16175941245259607562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-cascina-boretto.it.html

### 11. B&B da Luisa
- **id:** `49cf97ea-052f-44ae-bfb4-3c62d8b6adfd`
- **source:** onboarding
- **slug:** `b-b-da-luisa-boretto`
- **città:** Boretto
- **indirizzo:** Via Pietro Saccani, 58, 42022 Boretto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-luisa-boretto
- **sito:** https://www.bebdaluisaboretto.it/
- **Google Maps:** https://maps.google.com/?cid=12710136872584982702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-luisa-boretto.it.html

### 12. B&B Happiness in the Country
- **id:** `63cf2d02-9186-4fc1-8a3d-cabb29e85ff8`
- **source:** onboarding
- **slug:** `b-b-happiness-in-the-country-boretto`
- **città:** Boretto
- **indirizzo:** Via Ghiarole, 2, 42041 Ghiarole RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-happiness-in-the-country-boretto
- **sito:** http://happiness-in-the-country.com.es/
- **Google Maps:** https://maps.google.com/?cid=10164177855134829158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-happiness-in-the-country-boretto.it.html

### 13. B&B La casa dei prugni
- **id:** `c745e872-127a-4389-9a32-035cf877a0e5`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-prugni-boretto`
- **città:** Boretto
- **indirizzo:** Via Geminiolo, 43, 42022 Boretto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-prugni-boretto
- **sito:** http://lacasadeiprugni.it/
- **Google Maps:** https://maps.google.com/?cid=15033985857830165103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-prugni-boretto.it.html

### 14. B&B La Casetta
- **id:** `da3aebbc-9187-4d7d-bbb7-d1b0d525fc0e`
- **source:** onboarding
- **slug:** `b-b-la-casetta-boretto`
- **città:** Boretto
- **indirizzo:** via Quadra Pazzaglia Nord n°1, 42041 Ghiarole di Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-boretto
- **sito:** https://www.facebook.com/BeB.LaCasettaBrescello/
- **Google Maps:** https://maps.google.com/?cid=12079077923989094388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-boretto.it.html

### 15. Soc. Agr. La Pervinca s.s.
- **id:** `8db786ac-720a-4b91-80c9-81cac17e38ad`
- **source:** onboarding
- **slug:** `soc-agr-la-pervinca-s-s-boretto`
- **città:** Boretto
- **indirizzo:** Via delle Ville, n° 54, 42016 San Girolamo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soc-agr-la-pervinca-s-s-boretto
- **sito:** http://www.lapervinca.it/
- **Google Maps:** https://maps.google.com/?cid=13738937138249279510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soc-agr-la-pervinca-s-s-boretto.it.html

### 16. Trattoria Del Pesce Albergo del Po Osteria al Ponte museo dei pontieri
- **id:** `ed7d5513-b4e3-446e-9b77-685b3c0dfc44`
- **source:** onboarding
- **slug:** `trattoria-del-pesce-albergo-del-po-osteria-al-po-boretto`
- **città:** Boretto
- **indirizzo:** Via Argine, 5, 42022 Boretto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-del-pesce-albergo-del-po-osteria-al-po-boretto
- **sito:** http://www.albergodelpo.it/
- **Google Maps:** https://maps.google.com/?cid=3207224440769778090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-del-pesce-albergo-del-po-osteria-al-po-boretto.it.html

### 17. Agriturismo Maiocchi
- **id:** `5328215e-6a06-4ebe-b63d-026b66087d6d`
- **source:** onboarding
- **slug:** `agriturismo-maiocchi-borgarello`
- **città:** Borgarello
- **indirizzo:** strada provinciale per San Genesio, 2, 27010 Borgarello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maiocchi-borgarello
- **sito:** http://www.laramaiocchi.it/
- **Google Maps:** https://maps.google.com/?cid=5972923266638465981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maiocchi-borgarello.it.html

### 18. B&B Borgo Tre Case (sulla Via Francigena a 2 passi da Pavia)
- **id:** `fa4b531a-298e-42df-b316-f3bd83788b50`
- **source:** onboarding
- **slug:** `b-b-borgo-tre-case-sulla-via-francigena-a-2-pass-borgarello`
- **città:** Borgarello
- **indirizzo:** Strada Canarazzo - cascina Casoni 6, 27020 Carbonara al Ticino PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-tre-case-sulla-via-francigena-a-2-pass-borgarello
- **sito:** https://bbborgotrecase.it/
- **Google Maps:** https://maps.google.com/?cid=1003957997627229538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-tre-case-sulla-via-francigena-a-2-pass-borgarello.it.html

### 19. B&B One Million
- **id:** `7dbc18ff-a95b-47bd-9a26-dd7cc7ee4acd`
- **source:** onboarding
- **slug:** `b-b-one-million-borgarello`
- **città:** Borgarello
- **indirizzo:** Via Giovanni Verga, 33, 27010 Borgarello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-one-million-borgarello
- **sito:** http://one-million.org.es/
- **Google Maps:** https://maps.google.com/?cid=6147810015291739779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-one-million-borgarello.it.html

### 20. Abba Camere B&B
- **id:** `e51a5487-c60b-4481-9354-e0feda3b1856`
- **source:** onboarding
- **slug:** `abba-camere-b-b-borgaro-torinese`
- **città:** Borgaro Torinese
- **indirizzo:** Via Lanzo, 125, 10071 Borgaro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abba-camere-b-b-borgaro-torinese
- **sito:** http://www.abbacamere.com/
- **Google Maps:** https://maps.google.com/?cid=10330347995459195007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abba-camere-b-b-borgaro-torinese.it.html

### 21. Agriturismo Perla
- **id:** `9cc70727-1045-4406-9c18-6392827ab44f`
- **source:** onboarding
- **slug:** `agriturismo-perla-borgaro-torinese`
- **città:** Borgaro Torinese
- **indirizzo:** 10 Localita, Moncucco torinese, 14024 Pogliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-perla-borgaro-torinese
- **sito:** http://www.agriturismoperla.com/
- **Google Maps:** https://maps.google.com/?cid=2658003657788961255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-perla-borgaro-torinese.it.html

### 22. B&B HOTEL Borgaro Torinese
- **id:** `e81ad96a-26f7-4d0e-b5e3-8ab6f811adb3`
- **source:** onboarding
- **slug:** `b-b-hotel-borgaro-torinese-borgaro-torinese`
- **città:** Borgaro Torinese
- **indirizzo:** Via Lanzo, 163, 10071 Borgaro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-borgaro-torinese-borgaro-torinese
- **sito:** https://www.hotel-bb.com/it/hotel/borgaro-torinese?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=15334711942558648774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-borgaro-torinese-borgaro-torinese.it.html

### 23. Agriturismo "Casale del Principe"
- **id:** `e92847da-0bf4-4b0e-b751-df93b20556ff`
- **source:** onboarding
- **slug:** `agriturismo-casale-del-principe-borgetto`
- **città:** Borgetto
- **indirizzo:** 90046 Dammusi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-del-principe-borgetto
- **sito:** https://www.casaledelprincipe.it/
- **Google Maps:** https://maps.google.com/?cid=16666451737227941202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-del-principe-borgetto.it.html

### 24. New River Hotel
- **id:** `235e24b5-1602-4886-aa0b-bc2c9a34b65a`
- **source:** onboarding
- **slug:** `new-river-hotel-borgetto`
- **città:** Borgetto
- **indirizzo:** SS 186, Km 24, 90042 Borgetto PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-river-hotel-borgetto
- **sito:** https://www.newriverhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5587076106110908244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-river-hotel-borgetto.it.html

### 25. Agriturismo La Chouette
- **id:** `2569fd69-6f9a-4cdf-b604-6c74464d5fb6`
- **source:** onboarding
- **slug:** `agriturismo-la-chouette-borghetto-d-arroscia`
- **città:** Borghetto d'Arroscia
- **indirizzo:** Via San Sebastiano 4, Nirasca, 18026 Pieve di Teco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-chouette-borghetto-d-arroscia
- **sito:** http://www.agriturismolachouette.it/
- **Google Maps:** https://maps.google.com/?cid=17895505378765997278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-chouette-borghetto-d-arroscia.it.html

### 26. AGRITURISMO LA FATTORIA
- **id:** `02a2f38a-7cf5-4d15-b805-638c746200d6`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-borghetto-d-arroscia`
- **città:** Borghetto d'Arroscia
- **indirizzo:** 18028 Costa Bacelega IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-borghetto-d-arroscia
- **sito:** http://www.agriturismolafattoria.com/
- **Google Maps:** https://maps.google.com/?cid=11763561148631378045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-borghetto-d-arroscia.it.html

### 27. Albergo Negro
- **id:** `b52a03e0-f901-4099-ac83-2e0acc555822`
- **source:** onboarding
- **slug:** `albergo-negro-borghetto-d-arroscia`
- **città:** Borghetto d'Arroscia
- **indirizzo:** Via Canadà, 10, 18020 Cenova IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-negro-borghetto-d-arroscia
- **sito:** https://hotel-negro.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=7485341381351831045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-negro-borghetto-d-arroscia.it.html

### 28. Bala Perdua
- **id:** `370aeb96-d13e-4a22-bd97-de72a508d599`
- **source:** onboarding
- **slug:** `bala-perdua-borghetto-d-arroscia`
- **città:** Borghetto d'Arroscia
- **indirizzo:** Via Sant'Antonio, 25, Fraz. Lovegno, 18026 Pieve di Teco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bala-perdua-borghetto-d-arroscia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=227785274933278504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bala-perdua-borghetto-d-arroscia.it.html

### 29. Il Poggiolo in Val borbera
- **id:** `7a5fd76d-160e-48e3-8224-892fe7cccbd4`
- **source:** onboarding
- **slug:** `il-poggiolo-in-val-borbera-borghetto-di-borbera`
- **città:** Borghetto di Borbera
- **indirizzo:** Strada Provinciale Cantalupo Dernice, 7, 15056 Vigoponzo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggiolo-in-val-borbera-borghetto-di-borbera
- **sito:** https://il-poggiolo-in-val-borbera.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=14105348421738385131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggiolo-in-val-borbera-borghetto-di-borbera.it.html

### 30. Affittacamere Bel Sole
- **id:** `9627c80b-aa9e-4e33-a74b-f97719fe7663`
- **source:** onboarding
- **slug:** `affittacamere-bel-sole-borghetto-di-vara`
- **città:** Borghetto di Vara
- **indirizzo:** SS 1, 1, 19020 Borghetto di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bel-sole-borghetto-di-vara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16541976256536994307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bel-sole-borghetto-di-vara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
