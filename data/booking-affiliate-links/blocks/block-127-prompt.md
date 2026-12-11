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

## Batch 127 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Lullaby B&B
- **id:** `85349b06-d423-4c90-b6b6-60eac06c946e`
- **source:** onboarding
- **slug:** `lullaby-b-b-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Europa, 1, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lullaby-b-b-ballabio
- **sito:** http://www.lullaby-bb.it/
- **Google Maps:** https://maps.google.com/?cid=1968445126103640500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lullaby-b-b-ballabio.it.html

### 2. Tra Monti e Lago
- **id:** `54711f9e-9090-4834-b3e9-1e157d0726e4`
- **source:** onboarding
- **slug:** `tra-monti-e-lago-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Carrobbio, 1, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tra-monti-e-lago-ballabio
- **sito:** https://www.tramontielagolecco.it/
- **Google Maps:** https://maps.google.com/?cid=4908300971487029115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tra-monti-e-lago-ballabio.it.html

### 3. Villa Annamaria
- **id:** `332e338c-a482-4daf-95b2-f1fe1bab1610`
- **source:** onboarding
- **slug:** `villa-annamaria-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Provinciale, 1, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-annamaria-ballabio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11619887676833194028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-annamaria-ballabio.it.html

### 4. B&B Su Semucu
- **id:** `e2c9a61d-4c73-4673-bc2e-37e942efda5d`
- **source:** onboarding
- **slug:** `b-b-su-semucu-ballao`
- **città:** Ballao
- **indirizzo:** Via Margherita, 3, 09040 Ballao CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-su-semucu-ballao
- **sito:** http://su-semucu.org.es/
- **Google Maps:** https://maps.google.com/?cid=201151407236022852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-su-semucu-ballao.it.html

### 5. HOTEL Mater Mediterranea
- **id:** `da436e80-212d-4c5c-9b05-131501611bbd`
- **source:** onboarding
- **slug:** `hotel-mater-mediterranea-ballao`
- **città:** Ballao
- **indirizzo:** Via Piemonte, 23, 09040 Senorbì CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mater-mediterranea-ballao
- **sito:** http://www.hotelmatermediterranea.it/
- **Google Maps:** https://maps.google.com/?cid=15590353281402323388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mater-mediterranea-ballao.it.html

### 6. Casa Curnet
- **id:** `9f392210-73aa-4bb6-aaa3-98cd1889cdf5`
- **source:** onboarding
- **slug:** `casa-curnet-balme`
- **città:** Balme
- **indirizzo:** Frazione Cornetti, 61, 10070 Balme TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-curnet-balme
- **sito:** https://www.casacurnet.it/
- **Google Maps:** https://maps.google.com/?cid=17060497790253897740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-curnet-balme.it.html

### 7. Les Montagnards
- **id:** `21e6fc43-3bdb-4e44-805e-2cf0b6216655`
- **source:** onboarding
- **slug:** `les-montagnards-balme`
- **città:** Balme
- **indirizzo:** Frazione Cornetti, 73, 10070 Balme TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-montagnards-balme
- **sito:** http://www.lesmontagnards.it/
- **Google Maps:** https://maps.google.com/?cid=872140321882522565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-montagnards-balme.it.html

### 8. Sunrise Inn & Spa
- **id:** `aad4bb4d-f03b-4967-8b71-d653f56da51c`
- **source:** onboarding
- **slug:** `sunrise-inn-spa-balme`
- **città:** Balme
- **indirizzo:** Frazione Gisola, 27, 10070 Gisola TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunrise-inn-spa-balme
- **sito:** https://sunriseinn.it/
- **Google Maps:** https://maps.google.com/?cid=5262851810619902856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunrise-inn-spa-balme.it.html

### 9. Castello della Bastia
- **id:** `65591bd6-a8dc-447d-bb5f-55c668547c21`
- **source:** onboarding
- **slug:** `castello-della-bastia-balocco`
- **città:** Balocco
- **indirizzo:** Frazione Bastia, Piazza Castello, 5/C, 13040 Balocco VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-della-bastia-balocco
- **sito:** https://www.castellodellabastia.it/
- **Google Maps:** https://maps.google.com/?cid=17522707979909181993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-della-bastia-balocco.it.html

### 10. ANTICA TENUTA AGRITURISMO
- **id:** `4773804c-18f2-4720-aee6-fcba32eef6a2`
- **source:** onboarding
- **slug:** `antica-tenuta-agriturismo-balsorano`
- **città:** Balsorano
- **indirizzo:** Case Sparse, 67052 Balsorano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-tenuta-agriturismo-balsorano
- **sito:** http://www.anticatenuta.it/
- **Google Maps:** https://maps.google.com/?cid=9391994949403925149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-tenuta-agriturismo-balsorano.it.html

### 11. Locanda Del Ponte
- **id:** `e4d42b73-3168-47ea-bec9-236d5cfcf3e1`
- **source:** onboarding
- **slug:** `locanda-del-ponte-balsorano`
- **città:** Balsorano
- **indirizzo:** Località Ponte Collepiano 11, 67052 Balsorano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-ponte-balsorano
- **sito:** http://www.locandadelponte11.it/
- **Google Maps:** https://maps.google.com/?cid=1744151765691200816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-ponte-balsorano.it.html

### 12. The Garden di Fontana Maria Cristina
- **id:** `8b518569-4363-45bb-ac6b-134e4c4abfab`
- **source:** onboarding
- **slug:** `the-garden-di-fontana-maria-cristina-balsorano`
- **città:** Balsorano
- **indirizzo:** Via Marsicana, 67050 Canistro Inferiore AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-garden-di-fontana-maria-cristina-balsorano
- **sito:** https://www.thegarden-beb.com/it
- **Google Maps:** https://maps.google.com/?cid=13813889570726338166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-garden-di-fontana-maria-cristina-balsorano.it.html

### 13. BeB Villareal
- **id:** `d0119684-cacb-445b-8d77-2a506f8795dc`
- **source:** onboarding
- **slug:** `beb-villareal-balvano`
- **città:** Balvano
- **indirizzo:** 200 metri dal centro, 3klm dalla Zona Industriale, Via San Sebastiano, 45/B, 85050 Balvano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-villareal-balvano
- **sito:** http://www.bbvillareal.it/
- **Google Maps:** https://maps.google.com/?cid=13581294534989806089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-villareal-balvano.it.html

### 14. Bed and Breakfast Mezzanotte
- **id:** `b19da493-6518-4368-81e8-50f7b40a6be4`
- **source:** onboarding
- **slug:** `bed-and-breakfast-mezzanotte-auletta`
- **città:** Balvano
- **indirizzo:** Contrada gara gara, 85050 Balvano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-mezzanotte-auletta
- **sito:** https://mezzanotte.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=15451770035444065045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-mezzanotte-auletta.it.html

### 15. Eità Palace Hotel
- **id:** `a913d344-7d79-45b1-b880-0a0308f2da02`
- **source:** onboarding
- **slug:** `eita-palace-hotel-balvano`
- **città:** Balvano
- **indirizzo:** Strada Prima Cugni, 25, 85058 Vietri di Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eita-palace-hotel-balvano
- **sito:** https://sites.google.com/view/eitapalacehotel/home
- **Google Maps:** https://maps.google.com/?cid=4300451619796994024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eita-palace-hotel-balvano.it.html

### 16. Hotel Giordan GM S.R.L.S
- **id:** `fbebd705-b625-45f1-9f8d-b42b39d060b5`
- **source:** onboarding
- **slug:** `hotel-giordan-gm-s-r-l-s-balvano`
- **città:** Balvano
- **indirizzo:** Contrada Tusciano, 16, 85058 Vietri di Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giordan-gm-s-r-l-s-balvano
- **sito:** https://hotelgiordan.com/
- **Google Maps:** https://maps.google.com/?cid=12367453615245498250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giordan-gm-s-r-l-s-balvano.it.html

### 17. Cascina Montalbano
- **id:** `61bbdbc5-6abe-4819-a0cf-ae27831a2494`
- **source:** onboarding
- **slug:** `cascina-montalbano-balzola`
- **città:** Balzola
- **indirizzo:** Località Cascina Montalbano, 64, 15030 Cascina Montalbano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-montalbano-balzola
- **sito:** http://www.montalbanobeb.it/
- **Google Maps:** https://maps.google.com/?cid=5024294972618127058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-montalbano-balzola.it.html

### 18. B&B La Perla Bianca
- **id:** `1ee36402-9b20-46d3-91ac-c7772e366000`
- **source:** onboarding
- **slug:** `b-b-la-perla-bianca-banari`
- **città:** Banari
- **indirizzo:** Via Salvo D'Acquisto, 10, 07100 Li Punti SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-perla-bianca-banari
- **sito:** http://www.bblaperlabianca.it/
- **Google Maps:** https://maps.google.com/?cid=8714027972417326692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-perla-bianca-banari.it.html

### 19. Bed and Breakfast S'Asilo
- **id:** `e6069a00-6c65-48e0-9762-995afa652063`
- **source:** onboarding
- **slug:** `bed-and-breakfast-s-asilo-banari`
- **città:** Banari
- **indirizzo:** Via Marongiu, 28, 07040 Banari SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-s-asilo-banari
- **sito:** http://bbsasilo.it/
- **Google Maps:** https://maps.google.com/?cid=5175906791405844867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-s-asilo-banari.it.html

### 20. B&B Il Piccione Viaggiatore
- **id:** `948a69cf-f550-41c7-8889-d292af4756eb`
- **source:** onboarding
- **slug:** `b-b-il-piccione-viaggiatore-banchette`
- **città:** Banchette
- **indirizzo:** Via A. Testa, 30, 10010 Banchette TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piccione-viaggiatore-banchette
- **sito:** http://www.bbilpiccioneviaggiatore.com/
- **Google Maps:** https://maps.google.com/?cid=12544446915097834419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piccione-viaggiatore-banchette.it.html

### 21. KaRe Hotel Ivrea
- **id:** `ba91247c-14a2-4132-9bff-00170d292f6b`
- **source:** onboarding
- **slug:** `kare-hotel-ivrea-banchette`
- **città:** Banchette
- **indirizzo:** Via Circonvallazione, 4/F, 10010 Banchette TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kare-hotel-ivrea-banchette
- **sito:** https://karehotel.it/
- **Google Maps:** https://maps.google.com/?cid=9928098827518387653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kare-hotel-ivrea-banchette.it.html

### 22. Villa Silvia Olivetti Ivrea (Torino)
- **id:** `ea661961-f2c4-4068-8fbf-e3e93198b2a3`
- **source:** onboarding
- **slug:** `villa-silvia-olivetti-ivrea-torino-banchette`
- **città:** Banchette
- **indirizzo:** Via Castellamonte, 46/1, 10010 Banchette TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-silvia-olivetti-ivrea-torino-banchette
- **sito:** https://www.villasilviaolivetti.eu/
- **Google Maps:** https://maps.google.com/?cid=281976686837077120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-silvia-olivetti-ivrea-torino-banchette.it.html

### 23. Asia Hotel Bangkok
- **id:** `3f24ebdc-f8f1-4b07-9f0b-44edab141533`
- **source:** onboarding
- **slug:** `asia-hotel-bangkok-bangkok`
- **città:** Bangkok
- **indirizzo:** 296 Phaya Thai Rd, Khwaeng Thanon Phetchaburi, Khet Ratchathewi, Krung Thep Maha Nakhon 10400
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asia-hotel-bangkok-bangkok
- **sito:** http://www.asiahotel.co.th/asia_bangkok/
- **Google Maps:** https://maps.google.com/?cid=4942228465726928586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asia-hotel-bangkok-bangkok.it.html

### 24. Bangkok City Hotel
- **id:** `e2b9a57d-07db-447c-89a7-7c3a1724bd7e`
- **source:** onboarding
- **slug:** `bangkok-city-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 268 Thanon Phetchaburi, Khwaeng Thanon Phetchaburi, Khet Ratchathewi, Krung Thep Maha Nakhon 10400
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bangkok-city-hotel-bangkok
- **sito:** https://www.bangkokcityhotel.com/
- **Google Maps:** https://maps.google.com/?cid=12304841137257232858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bangkok-city-hotel-bangkok.it.html

### 25. Bangkok City Suite Hotel
- **id:** `af1ca109-517d-4cc5-982f-72180fd03e4b`
- **source:** onboarding
- **slug:** `bangkok-city-suite-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 1 Thanon Phetchaburi, Khwaeng Thung Phaya Thai, Khet Ratchathewi, Krung Thep Maha Nakhon 10400
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bangkok-city-suite-hotel-bangkok
- **sito:** https://www.bangkoksuite.com/
- **Google Maps:** https://maps.google.com/?cid=15966098120932813394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bangkok-city-suite-hotel-bangkok.it.html

### 26. Centara Life Hotel Bangkok Phra Nakhon
- **id:** `30dde603-78d3-4eb4-9f65-f94cb7306774`
- **source:** onboarding
- **slug:** `centara-life-hotel-bangkok-phra-nakhon-bangkok`
- **città:** Bangkok
- **indirizzo:** 78, Khwaeng Ban Phan Thom, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centara-life-hotel-bangkok-phra-nakhon-bangkok
- **sito:** https://www.centarahotelsresorts.com/centra/cbp
- **Google Maps:** https://maps.google.com/?cid=17573329859420819607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centara-life-hotel-bangkok-phra-nakhon-bangkok.it.html

### 27. Dinso Home Boutique Hotel
- **id:** `04a659bd-7b6a-4387-aa0d-988c85d85c10`
- **source:** onboarding
- **slug:** `dinso-home-boutique-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 78 Parinayok Soi 3, Khwaeng Wat Bowon Niwet, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dinso-home-boutique-hotel-bangkok
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3367688712447202968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dinso-home-boutique-hotel-bangkok.it.html

### 28. Hotel Royal Bangkok
- **id:** `5ed2fd75-e4b2-4652-8f3e-79c656b8fe7b`
- **source:** onboarding
- **slug:** `hotel-royal-bangkok-bangkok`
- **città:** Bangkok
- **indirizzo:** 3 Floor, Room 302, 421/4 Yaowarat Rd, Khwaeng Samphanthawong, Khet Samphanthawong, Krung Thep Maha Nakhon 10100
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-bangkok-bangkok
- **sito:** http://www.hotelroyalbangkok.com/
- **Google Maps:** https://maps.google.com/?cid=6963490717749816758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-bangkok-bangkok.it.html

### 29. Nouvo City Hotel - โรงแรมนูโว ซิตี
- **id:** `38b01b2b-ca07-4b06-ab8d-aaa73d9e4fa7`
- **source:** onboarding
- **slug:** `nouvo-city-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 2 Soi Samsen 2, Khwaeng Ban Phan Thom, Khet Phra Nakhon, Krung Thep Maha Nakhon 10200
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nouvo-city-hotel-bangkok
- **sito:** https://www.nouvocityhotel.com/
- **Google Maps:** https://maps.google.com/?cid=476143131538209370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nouvo-city-hotel-bangkok.it.html

### 30. Pathumwan Princess Hotel
- **id:** `bd18cb07-c4be-498c-a45c-8c6ec83f5972`
- **source:** onboarding
- **slug:** `pathumwan-princess-hotel-bangkok`
- **città:** Bangkok
- **indirizzo:** 444 Phaya Thai Rd, Khwaeng Wang Mai, Pathum Wan, Krung Thep Maha Nakhon 10330
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pathumwan-princess-hotel-bangkok
- **sito:** https://www.pprincess.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=15041261411393447796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pathumwan-princess-hotel-bangkok.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
