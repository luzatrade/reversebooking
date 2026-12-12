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

## Batch 128 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Prince Palace Hotel Bangkok
- **id:** `71551f05-4aed-4cdf-a528-aaf8aaa3e4a3`
- **source:** onboarding
- **slug:** `prince-palace-hotel-bangkok-bangkok`
- **città:** Bangkok
- **indirizzo:** 488/800 Thanon Damrong Rak, Khwaeng Khlong Maha Nak, Khet Pom Prap Sattru Phai, Krung Thep Maha Nakhon 10100
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prince-palace-hotel-bangkok-bangkok
- **sito:** https://www.princepalace.co.th/
- **Google Maps:** https://maps.google.com/?cid=13851218309416466479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prince-palace-hotel-bangkok-bangkok.it.html

### 2. Rambuttri Village Hotel
- **id:** `d06cbd26-a6cb-4a8c-a05c-eba95f024714`
- **source:** onboarding
- **slug:** `rambuttri-village-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 95 Soi Ram Buttri, Khwaeng Chana Songkhram, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rambuttri-village-hotel-bangkok
- **sito:** http://www.rambuttrivillage.com/
- **Google Maps:** https://maps.google.com/?cid=13950048454490247555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rambuttri-village-hotel-bangkok.it.html

### 3. Riva Surya Bangkok
- **id:** `e9f05fcd-085e-4371-b107-9870d9762142`
- **source:** onboarding
- **slug:** `riva-surya-bangkok-bangkok`
- **città:** Bangkok
- **indirizzo:** 23 Thanon Phra Athit, Khwaeng Chana Songkhram, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riva-surya-bangkok-bangkok
- **sito:** https://www.rivasuryabangkok.com/en/?partner=6212&utm_source=google&utm_medium=gmb&utm_campaign=web_link
- **Google Maps:** https://maps.google.com/?cid=6094961576667241195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riva-surya-bangkok-bangkok.it.html

### 4. Royal Rattanakosin Hotel
- **id:** `e4d18b31-daa8-415c-92a8-7c203c486cfa`
- **source:** onboarding
- **slug:** `royal-rattanakosin-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 2 Thanon Ratchadamnoen Klang, Khwaeng Wat Bowon Niwet, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-rattanakosin-hotel-bangkok
- **sito:** http://www.rattanakosinhotel.com/
- **Google Maps:** https://maps.google.com/?cid=10112062244905950874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-rattanakosin-hotel-bangkok.it.html

### 5. Siam@Siam Design Hotel Bangkok
- **id:** `c78f8ac9-d0c2-4111-a536-25f8ac5064b3`
- **source:** onboarding
- **slug:** `siam-siam-design-hotel-bangkok-bangkok`
- **città:** Bangkok
- **indirizzo:** Opposite National Stadium 865 Rama I Rd, Khwaeng Wang Mai, Pathum Wan, Krung Thep Maha Nakhon 10330
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siam-siam-design-hotel-bangkok-bangkok
- **sito:** https://www.siamatsiam.com/bangkok/?utm_content_GMB
- **Google Maps:** https://maps.google.com/?cid=11776921437725108806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siam-siam-design-hotel-bangkok-bangkok.it.html

### 6. Siri Grand Bangkok Hotel
- **id:** `2a0cbcfe-6f6f-41fa-9bcd-1c098a84ed1c`
- **source:** onboarding
- **slug:** `siri-grand-bangkok-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 98 Soi Damnoen Klang Tai, Khwaeng Wat Bowon Niwet, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siri-grand-bangkok-hotel-bangkok
- **sito:** https://ibe.hoteliers.guru/ibe/en/Siri-Grand-Bangkok-Hotel-Phanakorn-Bangkok-TH?tid=be4c856a6fd3af6e7e40f18ff01a7c87
- **Google Maps:** https://maps.google.com/?cid=4451340259162316795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siri-grand-bangkok-hotel-bangkok.it.html

### 7. Siri Ratchadamnoen Bangkok Hotel
- **id:** `ed0973df-77fc-4a43-8673-b5d17d1d56f4`
- **source:** onboarding
- **slug:** `siri-ratchadamnoen-bangkok-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 104 Soi Ratchadamnoen Klang Tai, Khwaeng Wat Bowon Niwet, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siri-ratchadamnoen-bangkok-hotel-bangkok
- **sito:** https://ibe.hoteliers.guru/ibe/en/Siri-Ratchadamnoen-Bangkok-hotel-Phra-Nakhon-Bangkok-TH?tid=71681ecb9e0f77696ea75a32f6a64774&
- **Google Maps:** https://maps.google.com/?cid=5948329980765840236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siri-ratchadamnoen-bangkok-hotel-bangkok.it.html

### 8. Albergo Bar Ristorante PASSO BARANCA
- **id:** `b41d23ed-daf7-438a-802a-bc07229729e4`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-passo-baranca-bannio-anzino`
- **città:** Bannio Anzino
- **indirizzo:** Piazza monsignor Cocchinetti, 2, 28871 Bannio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-passo-baranca-bannio-anzino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17245239345108618481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-passo-baranca-bannio-anzino.it.html

### 9. B&B Casa Quaroni
- **id:** `253a1f23-753d-4edb-8168-84a5ed076098`
- **source:** onboarding
- **slug:** `b-b-casa-quaroni-bannio-anzino`
- **città:** Bannio Anzino
- **indirizzo:** via del Ri, 2, 28871 Bannio Anzino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-quaroni-bannio-anzino
- **sito:** http://www.casaquaroni.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=10136003240262127452
- **Google Maps:** https://maps.google.com/?cid=12992119914913420438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-quaroni-bannio-anzino.it.html

### 10. B&B Villa Rosa
- **id:** `32a1bb1e-6412-4092-a779-653bf56f0156`
- **source:** onboarding
- **slug:** `b-b-villa-rosa-bannio-anzino`
- **città:** Bannio Anzino
- **indirizzo:** Via Monte Rosa, 34, 28871 Bannio Anzino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-rosa-bannio-anzino
- **sito:** https://www.distrettolaghi.it/en/accomodation/villa-rosa
- **Google Maps:** https://maps.google.com/?cid=10981505492197128750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-rosa-bannio-anzino.it.html

### 11. Il Camino
- **id:** `d18aed12-7bb7-47ef-af8a-6e749dd798bb`
- **source:** onboarding
- **slug:** `il-camino-bannio-anzino`
- **città:** Bannio Anzino
- **indirizzo:** Via Spadina, 7, 28871 Bannio Anzino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-camino-bannio-anzino
- **sito:** https://www.booking.com/hotel/it/il-camino-bannio-anzino.it.html
- **Google Maps:** https://maps.google.com/?cid=14420641584531284491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-camino-bannio-anzino.it.html

### 12. La Residenza dello Scoiattolo Bed And Breakfast
- **id:** `1a6c909c-b2f2-49e6-8d2c-77a674b529c3`
- **source:** onboarding
- **slug:** `la-residenza-dello-scoiattolo-bed-and-breakfast-bannio-anzino`
- **città:** Bannio Anzino
- **indirizzo:** Via S. Pietro, 21, 28871 Pontegrande VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-residenza-dello-scoiattolo-bed-and-breakfast-bannio-anzino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4972793825351786381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-residenza-dello-scoiattolo-bed-and-breakfast-bannio-anzino.it.html

### 13. Agriturismo Carrera della Regina
- **id:** `6ad32a8a-e22a-463d-bab3-a9ee6bd0b195`
- **source:** onboarding
- **slug:** `agriturismo-carrera-della-regina-banzi`
- **città:** Banzi
- **indirizzo:** SP169 km 48,800, 85010 Contrada Panetteria, Banzi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-carrera-della-regina-banzi
- **sito:** https://agriturismo-carrera-della-regina.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9736729506195149984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-carrera-della-regina-banzi.it.html

### 14. B&B Palazzo Garibaldi
- **id:** `ee4d235c-f529-496c-8493-b3f148b6f273`
- **source:** onboarding
- **slug:** `b-b-palazzo-garibaldi-banzi`
- **città:** Banzi
- **indirizzo:** Corso Garibaldi, 42, 85013 Genzano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-garibaldi-banzi
- **sito:** http://www.palazzogaribaldi.it/b&b/
- **Google Maps:** https://maps.google.com/?cid=12920006442644563522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-garibaldi-banzi.it.html

### 15. Hotel Kristall
- **id:** `db110818-6dfb-41bd-a403-5298217ac6e6`
- **source:** onboarding
- **slug:** `hotel-kristall-banzi`
- **città:** Banzi
- **indirizzo:** Piazza Municipio, 8, 85013 Genzano di Lucania PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kristall-banzi
- **sito:** https://www.hotelristorantekristall.it/
- **Google Maps:** https://maps.google.com/?cid=11725248921037983088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kristall-banzi.it.html

### 16. La Badia
- **id:** `bfdd251b-8c91-4cc1-807a-cfe2f6f2621b`
- **source:** onboarding
- **slug:** `la-badia-banzi`
- **città:** Banzi
- **indirizzo:** Largo Urbano II, 7, 85010 Banzi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-badia-banzi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7840202701899233907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-badia-banzi.it.html

### 17. Agriturismo Alba
- **id:** `87b5f36b-a76d-4baf-978a-5540685070f1`
- **source:** onboarding
- **slug:** `agriturismo-alba-baone`
- **città:** Baone
- **indirizzo:** Via Madonnetta delle Ave, 14, 35030 Baone PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alba-baone
- **sito:** http://www.agriturismoalba.it/
- **Google Maps:** https://maps.google.com/?cid=13743147001339244220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alba-baone.it.html

### 18. B&B Ai Filari
- **id:** `b2da32ee-bf94-4d3a-9e6d-e5be2579d876`
- **source:** onboarding
- **slug:** `b-b-ai-filari-baone`
- **città:** Baone
- **indirizzo:** Via Tavole, 7, 35030 Baone PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-filari-baone
- **sito:** http://www.aifilari.it/
- **Google Maps:** https://maps.google.com/?cid=1030981012817577767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-filari-baone.it.html

### 19. Ca' Orologio
- **id:** `860841f8-b93d-4468-a5e0-0b9377bb22d6`
- **source:** onboarding
- **slug:** `ca-orologio-baone`
- **città:** Baone
- **indirizzo:** Via Ca' Orologio, 7A, 35030 Baone PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-orologio-baone
- **sito:** http://www.caorologio.com/
- **Google Maps:** https://maps.google.com/?cid=537656413130986544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-orologio-baone.it.html

### 20. le casette di Olga
- **id:** `7f6b2b52-7550-493b-93d9-f4eb8021daef`
- **source:** onboarding
- **slug:** `le-casette-di-olga-baone`
- **città:** Baone
- **indirizzo:** Via Amolaro, 15, 35030 Baone PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-casette-di-olga-baone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=672698265216492301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-casette-di-olga-baone.it.html

### 21. Le Volpi Wine Relais
- **id:** `59d4412a-37f2-481e-b3bf-e3b29d795640`
- **source:** onboarding
- **slug:** `le-volpi-wine-relais-agugliaro`
- **città:** Baone
- **indirizzo:** Via Gemola, 14, 35030 Baone PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-volpi-wine-relais-agugliaro
- **sito:** https://www.levolpiwinerelais.it/
- **Google Maps:** https://maps.google.com/?cid=17504753170457105580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-volpi-wine-relais-agugliaro.it.html

### 22. Bed and Breakfast All in Basilicata
- **id:** `970e3feb-324d-41f5-b86a-e1e527374fd1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-all-in-basilicata-baragiano`
- **città:** Baragiano
- **indirizzo:** Via S. Rocco, piazza Plebiscito, Piazza Plebiscito, 11, 85050 Baragiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-all-in-basilicata-baragiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11551096152510210002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-all-in-basilicata-baragiano.it.html

### 23. B&B Dimora Spina
- **id:** `c94f4551-3e45-44eb-9d1e-8e15ee5472d8`
- **source:** onboarding
- **slug:** `b-b-dimora-spina-baranello`
- **città:** Baranello
- **indirizzo:** Via Leonardo Da Vinci, 34, 86010 Nuova Comunità CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-spina-baranello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12649580356636192231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-spina-baranello.it.html

### 24. La Fonte B&B
- **id:** `f115869d-b670-4066-82bb-16184186048d`
- **source:** onboarding
- **slug:** `la-fonte-b-b-baranello`
- **città:** Baranello
- **indirizzo:** Contrada Terranova, 25, 86011 Baranello CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fonte-b-b-baranello
- **sito:** https://www.lafontebnb.it/
- **Google Maps:** https://maps.google.com/?cid=7716790764335458896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fonte-b-b-baranello.it.html

### 25. Le Cupolette
- **id:** `ddb190ca-f2c7-4502-9018-2310416d3853`
- **source:** onboarding
- **slug:** `le-cupolette-baranello`
- **città:** Baranello
- **indirizzo:** 86019 Zona Industriale Campobasso-Bojano CB, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cupolette-baranello
- **sito:** https://resvit.cyou/cupolette-retreat-od153z
- **Google Maps:** https://maps.google.com/?cid=363089715763709025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cupolette-baranello.it.html

### 26. Le tre cime
- **id:** `2c3b97b6-9cd1-48d5-8d2f-8d58e0928fa4`
- **source:** onboarding
- **slug:** `le-tre-cime-baranello`
- **città:** Baranello
- **indirizzo:** SP49, 37-39, 86011, 86011 Largo Zullo-Sterparo CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-cime-baranello
- **sito:** http://www.letrecime.com/
- **Google Maps:** https://maps.google.com/?cid=13123321994219087296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-cime-baranello.it.html

### 27. Tenuta Dafne
- **id:** `1086bb7e-8ed7-4236-a68a-a26caf7d243a`
- **source:** onboarding
- **slug:** `tenuta-dafne-baranello`
- **città:** Baranello
- **indirizzo:** 86019 Aia Vecchia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-dafne-baranello
- **sito:** http://www.tenutadafne.it/
- **Google Maps:** https://maps.google.com/?cid=14833981038037209397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-dafne-baranello.it.html

### 28. Albergo Villa Giusto
- **id:** `890e4874-fe38-4a7c-a83e-d8b6fdcd928d`
- **source:** onboarding
- **slug:** `albergo-villa-giusto-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 11, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-giusto-barano-d-ischia
- **sito:** http://www.villagiusto.it/
- **Google Maps:** https://maps.google.com/?cid=17580404674046156025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-giusto-barano-d-ischia.it.html

### 29. Hotel Angelino
- **id:** `87c98ea2-bd70-4837-ad4d-318d5d77ba8f`
- **source:** onboarding
- **slug:** `hotel-angelino-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Maronti, 69, 80072 Barano d'Ischia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-angelino-barano-d-ischia
- **sito:** https://hotelscheck-in.com/hotelangelinoischia/it/
- **Google Maps:** https://maps.google.com/?cid=6678761601913836559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-angelino-barano-d-ischia.it.html

### 30. Hotel Internazionale Ischia
- **id:** `c3d3e760-18e7-4c81-b5e4-c8a137731e48`
- **source:** onboarding
- **slug:** `hotel-internazionale-ischia-barano-d-ischia`
- **città:** Barano d'Ischia
- **indirizzo:** Via Acquedotto, 33, 80072 Barano dʼIschia NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-internazionale-ischia-barano-d-ischia
- **sito:** https://www.hotelinternazionaleischia.it/
- **Google Maps:** https://maps.google.com/?cid=3175865169784943892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-internazionale-ischia-barano-d-ischia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
