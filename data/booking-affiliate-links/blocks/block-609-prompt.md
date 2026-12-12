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

## Batch 609 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Pane e Olio
- **id:** `87a4b7c5-a3e3-45f0-a909-db99385b7749`
- **source:** onboarding
- **slug:** `agriturismo-pane-e-olio-avigliano-umbro`
- **città:** Todi
- **indirizzo:** Fraz. Vasciano 22/L, 06059 Todi PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pane-e-olio-avigliano-umbro
- **sito:** https://agriturismopaneeolio.it/
- **Google Maps:** https://maps.google.com/?cid=16024321270765213375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pane-e-olio-avigliano-umbro.it.html

### 2. B&B Ghe pensu mi
- **id:** `ba69a4a2-00d7-4430-ab41-d9be2b4c8339`
- **source:** onboarding
- **slug:** `b-b-ghe-pensu-mi-toirano`
- **città:** Toirano
- **indirizzo:** P.za Mario Cennamo, 8, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ghe-pensu-mi-toirano
- **sito:** http://www.ghepensumi.it/
- **Google Maps:** https://maps.google.com/?cid=18197472724437047180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ghe-pensu-mi-toirano.it.html

### 3. Casa Nina
- **id:** `f0fd648c-ae03-4aba-afeb-65410729ac36`
- **source:** onboarding
- **slug:** `casa-nina-toirano`
- **città:** Toirano
- **indirizzo:** Via Pietro Mainero, 54, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nina-toirano
- **sito:** https://casaninatoirano.it/
- **Google Maps:** https://maps.google.com/?cid=17430817412810226016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nina-toirano.it.html

### 4. Come nelle Favole
- **id:** `07adc06e-45cc-4d3a-8a46-5fd3cdd587d4`
- **source:** onboarding
- **slug:** `come-nelle-favole-toirano`
- **città:** Toirano
- **indirizzo:** Via Braida, 52, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/come-nelle-favole-toirano
- **sito:** https://www.comenellefavolebeb.com/
- **Google Maps:** https://maps.google.com/?cid=15077249510440057988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/come-nelle-favole-toirano.it.html

### 5. Domo de Aste
- **id:** `56d3a883-f0ec-4bf3-a384-33c0a531c24c`
- **source:** onboarding
- **slug:** `domo-de-aste-toirano`
- **città:** Toirano
- **indirizzo:** Via Giovanni Battista Parodi, 8, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-de-aste-toirano
- **sito:** http://www.domodeaste.it/
- **Google Maps:** https://maps.google.com/?cid=15213419137865866583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-de-aste-toirano.it.html

### 6. Il Giardino degli Aranci
- **id:** `94b830c8-2666-4b56-af12-747099096367`
- **source:** onboarding
- **slug:** `il-giardino-degli-aranci-toirano`
- **città:** Toirano
- **indirizzo:** Via Balestrino, 4, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-degli-aranci-toirano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=150639281621205469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-degli-aranci-toirano.it.html

### 7. Scià Dina
- **id:** `75aafd22-b969-479a-b848-8d4f1f41dd0f`
- **source:** onboarding
- **slug:** `scia-dina-toirano`
- **città:** Toirano
- **indirizzo:** Via Giovanni Battista Parodi, 36, 17020 Toirano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scia-dina-toirano
- **sito:** http://www.bebsciadina.it/
- **Google Maps:** https://maps.google.com/?cid=15484833112172088073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scia-dina-toirano.it.html

### 8. APA Hotel Nishi Shinjuku Gochome Eki Tower
- **id:** `055c2071-7a39-42d5-866b-8195dafa2520`
- **source:** onboarding
- **slug:** `apa-hotel-nishi-shinjuku-gochome-eki-tower-tokyo`
- **città:** Tokyo
- **indirizzo:** 3-chōme-14-1 Honmachi, Shibuya, Tokyo 151-0071
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apa-hotel-nishi-shinjuku-gochome-eki-tower-tokyo
- **sito:** https://www.apahotel.com/resort/nishishinjuku-tower/?utm_source=google&utm_medium=maps
- **Google Maps:** https://maps.google.com/?cid=4409912475838993852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apa-hotel-nishi-shinjuku-gochome-eki-tower-tokyo.it.html

### 9. Cerulean Tower Tokyu Hotel
- **id:** `8aaa1b21-e844-4785-8d6f-770395c629dd`
- **source:** onboarding
- **slug:** `cerulean-tower-tokyu-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 26-1 Sakuragaokachō, Shibuya, Tokyo 150-8512
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cerulean-tower-tokyu-hotel-tokyo
- **sito:** https://www.tokyuhotels.co.jp/cerulean-h/
- **Google Maps:** https://maps.google.com/?cid=9913510466022137652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cerulean-tower-tokyu-hotel-tokyo.it.html

### 10. Daiwa Roynet Hotel Nishi-Shinjuku Premier
- **id:** `3f850acc-46cd-4557-a153-708aa7b38997`
- **source:** onboarding
- **slug:** `daiwa-roynet-hotel-nishi-shinjuku-premier-tokyo`
- **città:** Tokyo
- **indirizzo:** 6-chōme-12-39 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/daiwa-roynet-hotel-nishi-shinjuku-premier-tokyo
- **sito:** https://www.daiwaroynet.jp/nishi-shinjuku/
- **Google Maps:** https://maps.google.com/?cid=17220133125875812100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/daiwa-roynet-hotel-nishi-shinjuku-premier-tokyo.it.html

### 11. Himalaya Cloud Hotel
- **id:** `f0e133bf-4198-415b-b351-b9262d54ef77`
- **source:** onboarding
- **slug:** `himalaya-cloud-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-30-2 Hatagaya, Shibuya, Tokyo 151-0072
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/himalaya-cloud-hotel-tokyo
- **sito:** https://himalaya-cloud-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=8102216917465001896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/himalaya-cloud-hotel-tokyo.it.html

### 12. Hotel Bougainvillea Shinjuku
- **id:** `cbc167ab-3df1-477d-a0a5-76d08605817b`
- **source:** onboarding
- **slug:** `hotel-bougainvillea-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 1-chōme-61-8 Sasazuka, Shibuya, Tokyo 151-0073
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bougainvillea-shinjuku-tokyo
- **sito:** https://hpdsp.jp/bougain-shinjuku/
- **Google Maps:** https://maps.google.com/?cid=8787395098004859034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bougainvillea-shinjuku-tokyo.it.html

### 13. Hotel Indigo Tokyo Shibuya by IHG
- **id:** `ee5b2fb4-eb52-4edf-9797-1fe1f171fbae`
- **source:** onboarding
- **slug:** `hotel-indigo-tokyo-shibuya-by-ihg-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-25-12 Dōgenzaka, Shibuya, Tokyo 150-0043
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indigo-tokyo-shibuya-by-ihg-tokyo
- **sito:** https://www.ihg.com/hotelindigo/hotels/us/en/shibuyaku/hndsh/hoteldetail?cm_mmc=GoogleMaps-_-IN-_-JP-_-HNDSH
- **Google Maps:** https://maps.google.com/?cid=6318883926831326775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indigo-tokyo-shibuya-by-ihg-tokyo.it.html

### 14. HOTEL MYSTAYS Nishi Shinjuku
- **id:** `f5b8123c-098a-4802-9a92-b3ad7cda84c8`
- **source:** onboarding
- **slug:** `hotel-mystays-nishi-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 7-chōme-14-14 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mystays-nishi-shinjuku-tokyo
- **sito:** https://iconia.co.jp/hotel-mystays-nishi-shinjuku-tokyo/?utm_source=google&utm_medium=GBP&utm_campaign=MSNishiShinjuku
- **Google Maps:** https://maps.google.com/?cid=17636876581940511069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mystays-nishi-shinjuku-tokyo.it.html

### 15. Hotel Rose Garden Shinjuku
- **id:** `0496c549-e835-4891-bd8d-20f455c9b3f0`
- **source:** onboarding
- **slug:** `hotel-rose-garden-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 8-chōme-1-3 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rose-garden-shinjuku-tokyo
- **sito:** http://www.hotel-rosegarden.jp/
- **Google Maps:** https://maps.google.com/?cid=2481482730927510866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rose-garden-shinjuku-tokyo.it.html

### 16. Hotel Route Inn Tokyo Asagaya
- **id:** `760e87a1-5547-4a8c-999f-6618ddce8df6`
- **source:** onboarding
- **slug:** `hotel-route-inn-tokyo-asagaya-tokyo`
- **città:** Tokyo
- **indirizzo:** 5-chōme-35-14 Naritahigashi, Suginami City, Tokyo 166-0015
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-route-inn-tokyo-asagaya-tokyo
- **sito:** https://www.route-inn.co.jp/hotel_list/tokyo/index_hotel_id_599/?utm_source=google&utm_medium=gbp&utm_campaign=web
- **Google Maps:** https://maps.google.com/?cid=17944264841206043026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-route-inn-tokyo-asagaya-tokyo.it.html

### 17. Hotel Sunroute Plaza Shinjuku
- **id:** `28e35b56-3821-486f-bd73-b70449a11684`
- **source:** onboarding
- **slug:** `hotel-sunroute-plaza-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-3-1 Yoyogi, Shibuya, Tokyo 151-0053
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sunroute-plaza-shinjuku-tokyo
- **sito:** https://sotetsu-hotels.com/sunroute/plazashinjuku/
- **Google Maps:** https://maps.google.com/?cid=17336541066380155223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sunroute-plaza-shinjuku-tokyo.it.html

### 18. Hyatt Regency Tokyo
- **id:** `08f89f89-a330-43a9-9d31-f949c215fa6d`
- **source:** onboarding
- **slug:** `hyatt-regency-tokyo-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-7-2 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hyatt-regency-tokyo-tokyo
- **sito:** https://www.hyatt.com/hyatt-regency/en-US/tyoty-hyatt-regency-tokyo?src=corp_lclb_google_seo_tyoty&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=11818304109433474674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hyatt-regency-tokyo-tokyo.it.html

### 19. JR KYUSHU HOTEL Blossom Shinjuku
- **id:** `4e62aebc-1c4f-4034-8171-07c8ec176d11`
- **source:** onboarding
- **slug:** `jr-kyushu-hotel-blossom-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 〒151-0053 Tokyo, Shibuya, Yoyogi, 2-chōme−6−２ ＪＲ九州ホテルブラッサム新宿 １階
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-kyushu-hotel-blossom-shinjuku-tokyo
- **sito:** https://www.jrk-hotels.co.jp/Shinjuku/
- **Google Maps:** https://maps.google.com/?cid=8478747531044151851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-kyushu-hotel-blossom-shinjuku-tokyo.it.html

### 20. Kadoya Hotel
- **id:** `8d46f6a7-a0c5-4f86-b5b9-273628d64a38`
- **source:** onboarding
- **slug:** `kadoya-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 1-chōme-23-1 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kadoya-hotel-tokyo
- **sito:** https://www.kadoya-hotel.co.jp/?utm_source=GBP&utm_medium=google&utm_campaign=cpc&utm_id=GBP
- **Google Maps:** https://maps.google.com/?cid=6685607851943967305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kadoya-hotel-tokyo.it.html

### 21. Kario Sasazuka Terrace
- **id:** `824245b4-2c4e-49fd-b724-72f0c24a91b8`
- **source:** onboarding
- **slug:** `kario-sasazuka-terrace-tokyo`
- **città:** Tokyo
- **indirizzo:** 1-chōme-56-7 Sasazuka, Shibuya, Tokyo 151-0073
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kario-sasazuka-terrace-tokyo
- **sito:** https://staytuned.asia/brands/kario/
- **Google Maps:** https://maps.google.com/?cid=18225509443504058419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kario-sasazuka-terrace-tokyo.it.html

### 22. Keio Plaza Hotel Tokyo
- **id:** `3247866b-79ff-4dcb-8e4a-2be99878bd84`
- **source:** onboarding
- **slug:** `keio-plaza-hotel-tokyo-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-2-1 Nishishinjuku, Shinjuku City, Tokyo 160-8330
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/keio-plaza-hotel-tokyo-tokyo
- **sito:** https://www.keioplaza.co.jp/
- **Google Maps:** https://maps.google.com/?cid=5897349166813862797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/keio-plaza-hotel-tokyo-tokyo.it.html

### 23. Mustard Hotel Shimokitazawa
- **id:** `9363dc3c-0dc0-4027-8475-fb0ae7d4c469`
- **source:** onboarding
- **slug:** `mustard-hotel-shimokitazawa-tokyo`
- **città:** Tokyo
- **indirizzo:** 3-chōme-9-19 Kitazawa, Setagaya City, Tokyo 155-0031
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mustard-hotel-shimokitazawa-tokyo
- **sito:** https://mustardhotel.com/shimokitazawa/
- **Google Maps:** https://maps.google.com/?cid=76287633233482608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mustard-hotel-shimokitazawa-tokyo.it.html

### 24. Nishi-Shinjuku Green Hotel
- **id:** `c951d0ec-9131-4a40-b8a0-12eb3f57a14d`
- **source:** onboarding
- **slug:** `nishi-shinjuku-green-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-18-1 Hatagaya, Shibuya, Tokyo 151-0072
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nishi-shinjuku-green-hotel-tokyo
- **sito:** https://green-hotels.co.jp/
- **Google Maps:** https://maps.google.com/?cid=7297548671599337352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nishi-shinjuku-green-hotel-tokyo.it.html

### 25. Park Hyatt Tokyo
- **id:** `fec46335-eb25-4304-a245-da232cd4320d`
- **source:** onboarding
- **slug:** `park-hyatt-tokyo-tokyo`
- **città:** Tokyo
- **indirizzo:** 2, 3-chōme-7-1 Nishishinjuku, Shinjuku City, Tokyo 163-1055
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hyatt-tokyo-tokyo
- **sito:** https://www.hyatt.com/park-hyatt/en-US/tyoph-park-hyatt-tokyo?src=corp_lclb_google_seo_tyoph&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=3231512592087154070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hyatt-tokyo-tokyo.it.html

### 26. Sakura Hotel Hatagaya
- **id:** `7d9ceef6-464c-452a-aad9-a8fe5ee99d10`
- **source:** onboarding
- **slug:** `sakura-hotel-hatagaya-tokyo`
- **città:** Tokyo
- **indirizzo:** 1-chōme-32-3 Hatagaya, Shibuya, Tokyo 151-0072
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sakura-hotel-hatagaya-tokyo
- **sito:** https://www.sakura-hotel.co.jp/hatagaya
- **Google Maps:** https://maps.google.com/?cid=14016402320298851015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sakura-hotel-hatagaya-tokyo.it.html

### 27. Satellite Hotel Yoyogi Sangubashi
- **id:** `ab9d6ee1-25fe-47f7-8772-e992392b5439`
- **source:** onboarding
- **slug:** `satellite-hotel-yoyogi-sangubashi-tokyo`
- **città:** Tokyo
- **indirizzo:** 5-chōme-56-3 Yoyogi, Shibuya, Tokyo 151-0053
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/satellite-hotel-yoyogi-sangubashi-tokyo
- **sito:** https://satellitehotel.airhost.co/ja/houses/795245
- **Google Maps:** https://maps.google.com/?cid=10622085365544545497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/satellite-hotel-yoyogi-sangubashi-tokyo.it.html

### 28. Shimokita Stay シモキタステイ
- **id:** `f98f1372-2fe1-4fa2-9592-6bb3b4d774c6`
- **source:** onboarding
- **slug:** `shimokita-stay-tokyo`
- **città:** Tokyo
- **indirizzo:** 2-chōme-27-2 Kitazawa, Setagaya City, Tokyo 155-0031
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shimokita-stay-tokyo
- **sito:** https://www.airbnb.jp/users/154517762/listings
- **Google Maps:** https://maps.google.com/?cid=17361231262108564742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shimokita-stay-tokyo.it.html

### 29. Shinjuku Washington Hotel
- **id:** `f5408f6c-f9d1-418e-9ba9-d59c2b164d65`
- **source:** onboarding
- **slug:** `shinjuku-washington-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 3-chōme-2-9 Nishishinjuku, Shinjuku City, Tokyo 160-8336
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shinjuku-washington-hotel-tokyo
- **sito:** https://www.shinjyuku-wh.com/
- **Google Maps:** https://maps.google.com/?cid=6872319874272201570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shinjuku-washington-hotel-tokyo.it.html

### 30. Smile Hotel Tokyo Asagaya
- **id:** `7109dbb0-f113-468e-a797-914a520a982b`
- **source:** onboarding
- **slug:** `smile-hotel-tokyo-asagaya-tokyo`
- **città:** Tokyo
- **indirizzo:** 3-chōme-37-11 Asagayaminami, Suginami City, Tokyo 166-0004
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smile-hotel-tokyo-asagaya-tokyo
- **sito:** https://smile-hotels.com/hotels/show/tokyoasagaya
- **Google Maps:** https://maps.google.com/?cid=10553617340072222977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smile-hotel-tokyo-asagaya-tokyo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
