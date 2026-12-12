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

## Batch 496 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast “La Casa del Frenz”
- **id:** `88a63be9-1ed5-4b6e-b1ee-8f277ccad5e8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-del-frenz-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Sesia, 2, 05018 Sferracavallo TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-del-frenz-orvieto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11581882598563554318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-del-frenz-orvieto.it.html

### 2. Casa Vèra Orvieto Affittacamere Appartamenti Centro Storico
- **id:** `c96e4844-ede1-48cc-9824-7b215c648052`
- **source:** onboarding
- **slug:** `casa-vera-orvieto-affittacamere-appartamenti-cen-orvieto`
- **città:** Orvieto
- **indirizzo:** Vicolo Albani, 8, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vera-orvieto-affittacamere-appartamenti-cen-orvieto
- **sito:** http://www.casaveraorvieto.it/
- **Google Maps:** https://maps.google.com/?cid=6625193992374806831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vera-orvieto-affittacamere-appartamenti-cen-orvieto.it.html

### 3. Grand Hotel Italia
- **id:** `3e888f6f-14a9-4bd5-86f9-7d7f639ff95a`
- **source:** onboarding
- **slug:** `grand-hotel-italia-orvieto`
- **città:** Orvieto
- **indirizzo:** Via di Piazza del Popolo, 13, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-italia-orvieto
- **sito:** http://www.grandhotelitalia.it/
- **Google Maps:** https://maps.google.com/?cid=5693974867372550515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-italia-orvieto.it.html

### 4. Hotel Gialletti
- **id:** `9b4a62fc-29d1-417b-8082-7f957f281395`
- **source:** onboarding
- **slug:** `hotel-gialletti-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Angelo Costanzi, 71, 05018 Orvieto TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gialletti-orvieto
- **sito:** https://www.hotelgialletti.it/
- **Google Maps:** https://maps.google.com/?cid=17835164851721628726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gialletti-orvieto.it.html

### 5. Hotel Posta
- **id:** `2a6837e0-e051-412f-89f6-88bcc655d517`
- **source:** onboarding
- **slug:** `hotel-posta-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Luca Signorelli, 18, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-orvieto
- **sito:** https://www.hotelpostaorvieto.it/
- **Google Maps:** https://maps.google.com/?cid=8912505293341774233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-orvieto.it.html

### 6. Hotel Villa Acquafredda
- **id:** `992e5967-fe5e-415b-8ccd-b311d60660f7`
- **source:** onboarding
- **slug:** `hotel-villa-acquafredda-orvieto`
- **città:** Orvieto
- **indirizzo:** Località Acquafredda, 1, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-acquafredda-orvieto
- **sito:** https://hotel-villa-acquafredda.com.es/
- **Google Maps:** https://maps.google.com/?cid=16871704527097323083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-acquafredda-orvieto.it.html

### 7. La Magnolia Orvieto
- **id:** `c44dc69e-3ef9-47b2-8fc2-7011c7f5c2c7`
- **source:** onboarding
- **slug:** `la-magnolia-orvieto-orvieto`
- **città:** Orvieto
- **indirizzo:** Via del Duomo, 29, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-magnolia-orvieto-orvieto
- **sito:** https://www.bblamagnolia.it/
- **Google Maps:** https://maps.google.com/?cid=9397089685690066512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-magnolia-orvieto-orvieto.it.html

### 8. La Soffitta e La Torre Affittacamere
- **id:** `a3514c69-7e8e-401b-84fa-c5ecf448b6c1`
- **source:** onboarding
- **slug:** `la-soffitta-e-la-torre-affittacamere-orvieto`
- **città:** Orvieto
- **indirizzo:** Via del Popolo, 2, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-soffitta-e-la-torre-affittacamere-orvieto
- **sito:** http://www.bandblasoffitta.com/
- **Google Maps:** https://maps.google.com/?cid=2447377230174549035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-soffitta-e-la-torre-affittacamere-orvieto.it.html

### 9. Ripa Medici, Rooms and Suites
- **id:** `e39afe70-b7e9-48ee-9be8-74a58216dc18`
- **source:** onboarding
- **slug:** `ripa-medici-rooms-and-suites-orvieto`
- **città:** Orvieto
- **indirizzo:** Vicolo Ripa Medici, 14, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ripa-medici-rooms-and-suites-orvieto
- **sito:** http://www.ripamedici.com/
- **Google Maps:** https://maps.google.com/?cid=5255992421752661393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ripa-medici-rooms-and-suites-orvieto.it.html

### 10. Sant'Angelo 42
- **id:** `2603770a-5f25-4257-8b97-2096e952b88b`
- **source:** onboarding
- **slug:** `sant-angelo-42-orvieto`
- **città:** Orvieto
- **indirizzo:** Via Sant'Angelo, 42, 05018 Orvieto TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sant-angelo-42-orvieto
- **sito:** http://www.bborvieto.com/
- **Google Maps:** https://maps.google.com/?cid=16228995649556440240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sant-angelo-42-orvieto.it.html

### 11. B&B Il Sorriso Dei Monti
- **id:** `26fd959e-2fff-4ad8-9876-a2c6a920278d`
- **source:** onboarding
- **slug:** `b-b-il-sorriso-dei-monti-agosta`
- **città:** Orvinio
- **indirizzo:** Via Segni, 20, 02035 Orvinio RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sorriso-dei-monti-agosta
- **sito:** http://www.ilsorrisodeimonti.it/
- **Google Maps:** https://maps.google.com/?cid=12096821163936039156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sorriso-dei-monti-agosta.it.html

### 12. AdisArtur Elegant B&B
- **id:** `29df01a3-269a-4198-a496-194e99ddf6db`
- **source:** onboarding
- **slug:** `adisartur-elegant-b-b-azzanello`
- **città:** Orzinuovi
- **indirizzo:** Via Munizione, 14, 25034 Orzinuovi BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adisartur-elegant-b-b-azzanello
- **sito:** https://www.adisartur.it/
- **Google Maps:** https://maps.google.com/?cid=17229609043295812132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adisartur-elegant-b-b-azzanello.it.html

### 13. Hotel Gambero
- **id:** `cc96957d-8bd5-40bb-9f4e-adb1f06110f6`
- **source:** onboarding
- **slug:** `hotel-gambero-orzinuovi`
- **città:** Orzinuovi
- **indirizzo:** Via Verolanuova, 99, 25034 Orzinuovi BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gambero-orzinuovi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14128107151259536602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gambero-orzinuovi.it.html

### 14. &And Hostel Hommachi East
- **id:** `e030681b-8632-40e7-90cb-509145f58a3a`
- **source:** onboarding
- **slug:** `and-hostel-hommachi-east-osaka`
- **città:** Osaka
- **indirizzo:** 2-chōme-3-14 Tokiwamachi, Chuo Ward, Osaka, 540-0028
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/and-hostel-hommachi-east-osaka
- **sito:** https://andhostel.jp/hommachieast/
- **Google Maps:** https://maps.google.com/?cid=17842000622791295913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/and-hostel-hommachi-east-osaka.it.html

### 15. Best Western Plus Hotel Fino Osaka Kitahama
- **id:** `8ef192ea-7296-4c08-80f8-bf761fe0b8a4`
- **source:** onboarding
- **slug:** `best-western-plus-hotel-fino-osaka-kitahama-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-7-17 Imabashi, Chuo Ward, Osaka, 541-0042
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-plus-hotel-fino-osaka-kitahama-osaka
- **sito:** https://bwhotels.jp/osaka-kitahama
- **Google Maps:** https://maps.google.com/?cid=7659693664001107500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-plus-hotel-fino-osaka-kitahama-osaka.it.html

### 16. Hotel Cordia Osaka Hommachi
- **id:** `e2b84701-a89e-4dcb-86a6-d125c5b5ae83`
- **source:** onboarding
- **slug:** `hotel-cordia-osaka-hommachi-osaka`
- **città:** Osaka
- **indirizzo:** 4-chōme-6-14 Honmachi, Chuo Ward, Osaka, 541-0053
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cordia-osaka-hommachi-osaka
- **sito:** https://cordia-osaka.com/hommachi/
- **Google Maps:** https://maps.google.com/?cid=794594119318815600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cordia-osaka-hommachi-osaka.it.html

### 17. HOTEL FORZA OSAKA KITAHAMA
- **id:** `e7076ccc-e4d8-4e3a-9643-665fa65eed1f`
- **source:** onboarding
- **slug:** `hotel-forza-osaka-kitahama-osaka`
- **città:** Osaka
- **indirizzo:** 2-chōme-2-21 Imabashi, Chuo Ward, Osaka, 541-0042
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-forza-osaka-kitahama-osaka
- **sito:** https://www.hotelforza.jp/osakakitahama
- **Google Maps:** https://maps.google.com/?cid=7211316544384460841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-forza-osaka-kitahama-osaka.it.html

### 18. Hotel Hillarys Shinsaibashi
- **id:** `2024da0c-e119-4b70-baa3-2c4237f2a347`
- **source:** onboarding
- **slug:** `hotel-hillarys-shinsaibashi-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-17-11 Higashishinsaibashi, Chuo Ward, Osaka, 542-0083
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hillarys-shinsaibashi-osaka
- **sito:** https://www.hotel-hillarys.com/shinsaibashi/
- **Google Maps:** https://maps.google.com/?cid=6945130319662163104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hillarys-shinsaibashi-osaka.it.html

### 19. Hotel Kansai
- **id:** `c2539f18-89f5-4686-8872-e5b45ff19723`
- **source:** onboarding
- **slug:** `hotel-kansai-osaka`
- **città:** Osaka
- **indirizzo:** 9-15 Toganochō, Kita Ward, Osaka, 530-0056
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kansai-osaka
- **sito:** http://www.hotel-kansai.co.jp/
- **Google Maps:** https://maps.google.com/?cid=6489988779039540814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kansai-osaka.it.html

### 20. Hotel Livemax Osaka-Yodoyabashi
- **id:** `d022ccf7-e1cb-4c8a-8bd5-16aef067857b`
- **source:** onboarding
- **slug:** `hotel-livemax-osaka-yodoyabashi-osaka`
- **città:** Osaka
- **indirizzo:** 2-chōme-6-9 Awajimachi, Chuo Ward, Osaka, 541-0047
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-livemax-osaka-yodoyabashi-osaka
- **sito:** https://www.hotel-livemax.com/osaka/yodoyabashi/
- **Google Maps:** https://maps.google.com/?cid=11748462590658345842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-livemax-osaka-yodoyabashi-osaka.it.html

### 21. HOTEL LiVEMAX Umeda Central
- **id:** `058a190a-f3fe-4bf2-9f79-bf25678e7bc9`
- **source:** onboarding
- **slug:** `hotel-livemax-umeda-central-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-5-23 Sonezaki, Kita Ward, Osaka, 530-0057
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-livemax-umeda-central-osaka
- **sito:** https://www.hotel-livemax.com/osaka/umeda-central/
- **Google Maps:** https://maps.google.com/?cid=18049544823021572602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-livemax-umeda-central-osaka.it.html

### 22. Hotel Lore Shinsaibashi
- **id:** `dfd7f7b7-6379-4bb5-ad7c-fdffede9be95`
- **source:** onboarding
- **slug:** `hotel-lore-shinsaibashi-osaka`
- **città:** Osaka
- **indirizzo:** 〒542-0082 Osaka, Chuo Ward, Shimanouchi, 1-chōme−18−８ 4F
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lore-shinsaibashi-osaka
- **sito:** https://hpdsp.jp/hotel-ekichika/
- **Google Maps:** https://maps.google.com/?cid=15168143431750717410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lore-shinsaibashi-osaka.it.html

### 23. Hotel Meldia Osaka Higobashi
- **id:** `2b32a0da-8979-46bd-9ea7-e2f8b8dbe2a9`
- **source:** onboarding
- **slug:** `hotel-meldia-osaka-higobashi-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-16-28 Edobori, Nishi Ward, Osaka, 550-0002
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meldia-osaka-higobashi-osaka
- **sito:** https://stay.rakuten.co.jp/urban/osaka-higobashi/
- **Google Maps:** https://maps.google.com/?cid=6939168785984711251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meldia-osaka-higobashi-osaka.it.html

### 24. HOTEL RESOL TRINITY OSAKA
- **id:** `bd529ac4-45ac-49d3-a9b5-7329e508209b`
- **source:** onboarding
- **slug:** `hotel-resol-trinity-osaka-osaka`
- **città:** Osaka
- **indirizzo:** 2-chōme-6-6 Kōraibashi, Chuo Ward, Osaka, 541-0043
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-resol-trinity-osaka-osaka
- **sito:** https://www.resol-hotel.jp/trinity-osaka/
- **Google Maps:** https://maps.google.com/?cid=13727323688890617063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-resol-trinity-osaka-osaka.it.html

### 25. HOTEL VINE OSAKA KITAHAMA
- **id:** `8e9312f2-519f-4925-b090-462b10b2d59d`
- **source:** onboarding
- **slug:** `hotel-vine-osaka-kitahama-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-6-6 Hiranomachi, Chuo Ward, Osaka, 541-0046
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vine-osaka-kitahama-osaka
- **sito:** https://hotelvine.jp/
- **Google Maps:** https://maps.google.com/?cid=8024068121623646394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vine-osaka-kitahama-osaka.it.html

### 26. Premier Hotel -CABIN PRESIDENT- Osaka
- **id:** `21b7ac94-0cdf-4a58-8511-f9909c8e8417`
- **source:** onboarding
- **slug:** `premier-hotel-cabin-president-osaka-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-3-19 Minamimorimachi, Kita Ward, Osaka, 530-0054
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/premier-hotel-cabin-president-osaka-osaka
- **sito:** https://cabin.kenhotels.com/osaka/
- **Google Maps:** https://maps.google.com/?cid=9098021643788265576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/premier-hotel-cabin-president-osaka-osaka.it.html

### 27. Smile Hotel Osaka Yotsubashi
- **id:** `07cc3207-3ec1-4a7d-9b00-b915e3293a21`
- **source:** onboarding
- **slug:** `smile-hotel-osaka-yotsubashi-osaka`
- **città:** Osaka
- **indirizzo:** 1-chōme-4-12 Shinmachi, Nishi Ward, Osaka, 550-0013
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smile-hotel-osaka-yotsubashi-osaka
- **sito:** https://smile-hotels.com/hotels/show/osakayotsubashi
- **Google Maps:** https://maps.google.com/?cid=3849749895330325244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smile-hotel-osaka-yotsubashi-osaka.it.html

### 28. The Royal Park Hotel Iconic Osaka-Midosuji
- **id:** `ac07bd72-af06-4f53-9613-c76e7ef62dd9`
- **source:** onboarding
- **slug:** `the-royal-park-hotel-iconic-osaka-midosuji-osaka`
- **città:** Osaka
- **indirizzo:** 〒541-0046 Osaka, Chuo Ward, Hiranomachi, 4-chōme−2−３ 15F
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-royal-park-hotel-iconic-osaka-midosuji-osaka
- **sito:** https://www.royalparkhotels.co.jp/ic/osakamidosuji/
- **Google Maps:** https://maps.google.com/?cid=5573842255134121516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-royal-park-hotel-iconic-osaka-midosuji-osaka.it.html

### 29. A Casa di Zia
- **id:** `8456db71-3080-4087-92a6-77ea50dc5d12`
- **source:** onboarding
- **slug:** `a-casa-di-zia-oschiri`
- **città:** Oschiri
- **indirizzo:** Via Giosuè Carducci, 14, 07027 Oschiri OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-zia-oschiri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1057501130474876822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-zia-oschiri.it.html

### 30. B&B Villa Teresa
- **id:** `5b27d099-1869-4c49-8750-76ecd51cdac8`
- **source:** onboarding
- **slug:** `b-b-villa-teresa-oschiri`
- **città:** Oschiri
- **indirizzo:** Viale Italia, 30, 07027 Oschiri OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-teresa-oschiri
- **sito:** https://www.bebvillateresa.it/
- **Google Maps:** https://maps.google.com/?cid=1612189860829535986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-teresa-oschiri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
