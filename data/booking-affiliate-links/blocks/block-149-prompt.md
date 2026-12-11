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

## Batch 149 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Orchidea
- **id:** `a8e7fa47-22d6-47b7-a47d-a0c2619c79af`
- **source:** onboarding
- **slug:** `hotel-villa-orchidea-baveno`
- **città:** Baveno
- **indirizzo:** Via Mottarone, 7, 28838 Levo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-orchidea-baveno
- **sito:** https://www.hotelvillaorchidea.com/
- **Google Maps:** https://maps.google.com/?cid=17511836280598922291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-orchidea-baveno.it.html

### 2. Locanda Nelia
- **id:** `242cf9b0-fcaa-4904-90de-9d18b4c16ba7`
- **source:** onboarding
- **slug:** `locanda-nelia-baveno`
- **città:** Baveno
- **indirizzo:** Via XXV Aprile Angolo di, Piazza Dante Alighieri, 16, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-nelia-baveno
- **sito:** http://www.locandanelia.com/
- **Google Maps:** https://maps.google.com/?cid=10613545877738169410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-nelia-baveno.it.html

### 3. Residence Ortensia
- **id:** `a8d99672-2f19-4a00-b149-fc611a763ab8`
- **source:** onboarding
- **slug:** `residence-ortensia-baveno`
- **città:** Baveno
- **indirizzo:** Via Piave, 36, 28831 Baveno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-ortensia-baveno
- **sito:** http://www.residenceortensia.com/
- **Google Maps:** https://maps.google.com/?cid=5550551385451191020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-ortensia-baveno.it.html

### 4. Agriturismo Il Balcone sulla Valle
- **id:** `de8a7a5d-fbe9-45ea-9a6f-b2d72ca6116c`
- **source:** onboarding
- **slug:** `agriturismo-il-balcone-sulla-valle-bedero-valcuvia`
- **città:** Bedero Valcuvia
- **indirizzo:** Via Camparoncino, 7, 21039 Bedero Valcuvia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-balcone-sulla-valle-bedero-valcuvia
- **sito:** https://www.ilbalconesullavalle.it/
- **Google Maps:** https://maps.google.com/?cid=4803272188755493863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-balcone-sulla-valle-bedero-valcuvia.it.html

### 5. Ca' Pelitti
- **id:** `ffc5a9f7-221a-4168-a5d6-c6231f186ef9`
- **source:** onboarding
- **slug:** `ca-pelitti-bedero-valcuvia`
- **città:** Bedero Valcuvia
- **indirizzo:** Via F. Pelitti, 4, 21039 Ganna VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-pelitti-bedero-valcuvia
- **sito:** https://ca-pelitti.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9862129238033382922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-pelitti-bedero-valcuvia.it.html

### 6. La Finestra sul Lago
- **id:** `44351b54-773d-4a7d-b247-d2c0f104cd08`
- **source:** onboarding
- **slug:** `la-finestra-sul-lago-bedero-valcuvia`
- **città:** Bedero Valcuvia
- **indirizzo:** Via Ferrari, 29, 21050 Ardena VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sul-lago-bedero-valcuvia
- **sito:** http://airbnb.com/h/lafinestrasullago-ardena
- **Google Maps:** https://maps.google.com/?cid=2231635432468852684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sul-lago-bedero-valcuvia.it.html

### 7. Agriturismo L' Unicorno
- **id:** `200d5ca9-d117-411a-ba35-042f62d13159`
- **source:** onboarding
- **slug:** `agriturismo-l-unicorno-bedizzole`
- **città:** Bedizzole
- **indirizzo:** via Borghetto, 13, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-unicorno-bedizzole
- **sito:** http://www.unicorno.eu/
- **Google Maps:** https://maps.google.com/?cid=5960320208832151241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-unicorno-bedizzole.it.html

### 8. Agriturismo Sangallo
- **id:** `f16905b4-80ff-48d1-9f46-0e9c82246884`
- **source:** onboarding
- **slug:** `agriturismo-sangallo-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Cogozzo di Sotto, 12, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sangallo-bedizzole
- **sito:** http://www.sangalloagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=3423806090800525006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sangallo-bedizzole.it.html

### 9. AHG Golf Hotel Porta Del Sole
- **id:** `d6b08c90-aa21-4ab9-9155-1b516a6db433`
- **source:** onboarding
- **slug:** `ahg-golf-hotel-porta-del-sole-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Omodeo, 3, 25080 Soiano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ahg-golf-hotel-porta-del-sole-bedizzole
- **sito:** https://www.hotelportadelsole.it/
- **Google Maps:** https://maps.google.com/?cid=5221653488543557962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ahg-golf-hotel-porta-del-sole-bedizzole.it.html

### 10. Al Borgo Antico - Ristorante & Bed and Breakfast
- **id:** `646e1cdd-0228-4d51-b599-ea1c870c4b84`
- **source:** onboarding
- **slug:** `al-borgo-antico-ristorante-bed-and-breakfast-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Francesco Gioia, 18, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-borgo-antico-ristorante-bed-and-breakfast-bedizzole
- **sito:** http://www.alborgoantico.info/
- **Google Maps:** https://maps.google.com/?cid=7579884511424266573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-borgo-antico-ristorante-bed-and-breakfast-bedizzole.it.html

### 11. Al Borgo Antico di Mai Roberta & C. Sas
- **id:** `d41723f8-b2d5-466a-9515-e94fd2ec5cb4`
- **source:** onboarding
- **slug:** `al-borgo-antico-di-mai-roberta-c-sas-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Francesco Gioia, 18/20, 25081 Masciaga di Sopra BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-borgo-antico-di-mai-roberta-c-sas-bedizzole
- **sito:** http://www.borgoantico.it/
- **Google Maps:** https://maps.google.com/?cid=2260855288389627073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-borgo-antico-di-mai-roberta-c-sas-bedizzole.it.html

### 12. B&B I Melograni
- **id:** `d9f96188-3498-4430-b92f-474c80a6e3ab`
- **source:** onboarding
- **slug:** `b-b-i-melograni-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Sonvigo, 28, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-melograni-bedizzole
- **sito:** https://beb.it/i-melograni
- **Google Maps:** https://maps.google.com/?cid=15618548447977159851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-melograni-bedizzole.it.html

### 13. B&B Il Glicine
- **id:** `d5b6b360-c3c6-4eb6-be06-530b1b78e9aa`
- **source:** onboarding
- **slug:** `b-b-il-glicine-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Ersone, 3, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-bedizzole
- **sito:** https://www.ilglicine.it/
- **Google Maps:** https://maps.google.com/?cid=1956281142353861565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-bedizzole.it.html

### 14. Bed and Breakfast Al Fiume
- **id:** `ff3f7eef-9329-410a-a7ce-42dcc436b44e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-al-fiume-bedizzole`
- **città:** Bedizzole
- **indirizzo:** V. Gavardina, 27, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-al-fiume-bedizzole
- **sito:** http://www.bbalfiume.it/
- **Google Maps:** https://maps.google.com/?cid=2646732329080653600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-al-fiume-bedizzole.it.html

### 15. BED BREAKFAST LA CASA DI AGNESE
- **id:** `d2df9a37-f23e-48d1-8343-e7efcdd6135e`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-di-agnese-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Don Gorini, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-di-agnese-bedizzole
- **sito:** https://la-casa-di-agnese.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=10869963078801829310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-di-agnese-bedizzole.it.html

### 16. Cornelia
- **id:** `a2027882-d2e0-4c1e-a980-b6b4b9ee0a3e`
- **source:** onboarding
- **slug:** `cornelia-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Antonio Callegari, 6, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cornelia-bedizzole
- **sito:** http://www.cornelia700.it/
- **Google Maps:** https://maps.google.com/?cid=16541287023319747326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cornelia-bedizzole.it.html

### 17. Foresteria del Borgo Etrusco
- **id:** `bb5ca919-4b21-4554-b91e-a05c13cc8c76`
- **source:** onboarding
- **slug:** `foresteria-del-borgo-etrusco-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Via Industria, 14, 25017 Lonato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-del-borgo-etrusco-bedizzole
- **sito:** https://www.booking.com/Share-18jVNp
- **Google Maps:** https://maps.google.com/?cid=13549335653880113497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-del-borgo-etrusco-bedizzole.it.html

### 18. Hotel Il Rustichello
- **id:** `09f470ec-fd70-4d19-83ee-089aa754ab72`
- **source:** onboarding
- **slug:** `hotel-il-rustichello-bedizzole`
- **città:** Bedizzole
- **indirizzo:** Viale Roma, 90, 25017 Lonato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-rustichello-bedizzole
- **sito:** https://www.ristorantehotelrustichello.it/
- **Google Maps:** https://maps.google.com/?cid=18206986088894087465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-rustichello-bedizzole.it.html

### 19. Macesina Country House
- **id:** `26c31523-f0b4-4a1c-8c65-8d695f6b631e`
- **source:** onboarding
- **slug:** `macesina-country-house-bedizzole`
- **città:** Bedizzole
- **indirizzo:** via Borghetto, 22, 25081 Bedizzole BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/macesina-country-house-bedizzole
- **sito:** https://www.macesina.it/?utm_source=googlemybusiness&utm_medium=mybusiness
- **Google Maps:** https://maps.google.com/?cid=8261482958889287617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/macesina-country-house-bedizzole.it.html

### 20. Ristorante Hotel Rustichello Lonato del Garda
- **id:** `f8e88ac5-6965-4340-8143-a2d33eb5cc9f`
- **source:** onboarding
- **slug:** `ristorante-hotel-rustichello-lonato-del-garda-bedizzole`
- **città:** Bedizzole
- **indirizzo:** 92, Viale Roma, 90, 25017 Lonato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-rustichello-lonato-del-garda-bedizzole
- **sito:** http://www.ristorantehotelrustichello.it/
- **Google Maps:** https://maps.google.com/?cid=13757129336857782979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-rustichello-lonato-del-garda-bedizzole.it.html

### 21. Active Hotel Pineta & Camping
- **id:** `1daa8875-3a9d-4012-aef3-0063f8d356e9`
- **source:** onboarding
- **slug:** `active-hotel-pineta-camping-bedollo`
- **città:** Bedollo
- **indirizzo:** Loc. Lago Piazze, 21, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/active-hotel-pineta-camping-bedollo
- **sito:** https://www.infopineta.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=6300077061996744163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/active-hotel-pineta-camping-bedollo.it.html

### 22. Agritur E-Cinque
- **id:** `2c1ba6c3-a5ad-4256-9337-c5a1ad8a9aa7`
- **source:** onboarding
- **slug:** `agritur-e-cinque-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Molini, 6/primo piano, 39040 Salorno sulla Strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-e-cinque-bedollo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17825756401767467567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-e-cinque-bedollo.it.html

### 23. Agriturismo Malga Stramaiolo Bedollo
- **id:** `1825d788-053b-42ce-a798-66c88f5d3494`
- **source:** onboarding
- **slug:** `agriturismo-malga-stramaiolo-bedollo-bedollo`
- **città:** Bedollo
- **indirizzo:** Loc. Stramaiolo, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-malga-stramaiolo-bedollo-bedollo
- **sito:** http://www.malgastramaiolo.it/
- **Google Maps:** https://maps.google.com/?cid=15918130533862109725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-malga-stramaiolo-bedollo-bedollo.it.html

### 24. Albergo Miramonti
- **id:** `771e8200-69ff-4ce5-8bd3-81650fefe107`
- **source:** onboarding
- **slug:** `albergo-miramonti-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Cavour, 20, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miramonti-bedollo
- **sito:** http://www.miramontipine.it/
- **Google Maps:** https://maps.google.com/?cid=13893937913119850002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miramonti-bedollo.it.html

### 25. Albergo Monte Croce
- **id:** `d11f6eb4-c95c-4912-8b90-81ee800a78a7`
- **source:** onboarding
- **slug:** `albergo-monte-croce-bedollo`
- **città:** Bedollo
- **indirizzo:** Piazza Antonio Rosmini, 6, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-monte-croce-bedollo
- **sito:** http://www.hotelmontecroce.it/
- **Google Maps:** https://maps.google.com/?cid=14171054038705088743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-monte-croce-bedollo.it.html

### 26. B&B La Balbina- bed and breakfast Piné
- **id:** `4a71facf-29cb-4575-9da9-bfa43ab8b47b`
- **source:** onboarding
- **slug:** `b-b-la-balbina-bed-and-breakfast-pine-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Santissima Trinità, 19, 38043 Varda TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-balbina-bed-and-breakfast-pine-bedollo
- **sito:** https://www.labalbina.net/
- **Google Maps:** https://maps.google.com/?cid=10119567029454695620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-balbina-bed-and-breakfast-pine-bedollo.it.html

### 27. B&B La Locanda di Geppetto
- **id:** `7a893d6b-7beb-461a-8828-1afbb7f38e69`
- **source:** onboarding
- **slug:** `b-b-la-locanda-di-geppetto-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Ceramont, 11, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-di-geppetto-bedollo
- **sito:** https://lalocandadigeppetto.it/
- **Google Maps:** https://maps.google.com/?cid=6519689748127878616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-di-geppetto-bedollo.it.html

### 28. B&B Le Molinare Home Relax
- **id:** `0d42a869-9176-4d4e-8693-5189674dfce7`
- **source:** onboarding
- **slug:** `b-b-le-molinare-home-relax-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Santa Maria, 28, 38043 Bedollo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-molinare-home-relax-bedollo
- **sito:** https://www.lemolinarehomerelax.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=8020019813523836517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-molinare-home-relax-bedollo.it.html

### 29. BIO HOTEL BRUSAGO VITAL & WELLNESS
- **id:** `ef8e1348-e732-4761-ae09-e7d922306afd`
- **source:** onboarding
- **slug:** `bio-hotel-brusago-vital-wellness-bedollo`
- **città:** Bedollo
- **indirizzo:** Piazza Rosmini, 2, 38043 Brusago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-hotel-brusago-vital-wellness-bedollo
- **sito:** https://www.hotelbrusago.it/
- **Google Maps:** https://maps.google.com/?cid=8524255014513458459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-hotel-brusago-vital-wellness-bedollo.it.html

### 30. Gasthof Salurn
- **id:** `7ba5a893-804b-4003-8eb6-f835528b26ea`
- **source:** onboarding
- **slug:** `gasthof-salurn-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Dr. Josef Noldin, 2, 39040 Salorno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-salurn-bedollo
- **sito:** http://www.gasthofsalurn.it/
- **Google Maps:** https://maps.google.com/?cid=15936403499532342526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-salurn-bedollo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
