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

## Batch 487 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Heritage Room
- **id:** `e8be34c5-6ff6-4681-aae3-9c87cba99424`
- **source:** onboarding
- **slug:** `heritage-room-avella`
- **città:** Nola
- **indirizzo:** Via On. Francesco Napolitano, 229, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/heritage-room-avella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6500521538738143874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/heritage-room-avella.it.html

### 2. Hotel Belsito
- **id:** `5adf766c-2c8a-42d1-840f-5af99f05759c`
- **source:** onboarding
- **slug:** `hotel-belsito-nola`
- **città:** Nola
- **indirizzo:** Via S. Paolo Belsito, 126, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belsito-nola
- **sito:** https://www.hotelbelsitonola.it/
- **Google Maps:** https://maps.google.com/?cid=2887169845456481263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belsito-nola.it.html

### 3. Hotel dei Platani
- **id:** `6a076bbc-1971-4269-a113-31cc435007fd`
- **source:** onboarding
- **slug:** `hotel-dei-platani-nola`
- **città:** Nola
- **indirizzo:** SS7bis, 26, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-platani-nola
- **sito:** http://www.hoteldeiplatani.it/
- **Google Maps:** https://maps.google.com/?cid=1166851018755072032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-platani-nola.it.html

### 4. Hotel I Gigli & Ristorante
- **id:** `c150e4b6-49e9-4adf-b8c5-6482423a720c`
- **source:** onboarding
- **slug:** `hotel-i-gigli-ristorante-nola`
- **città:** Nola
- **indirizzo:** Via Giacomo Puccini, 32, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-gigli-ristorante-nola
- **sito:** https://www.hoteligigli.it/
- **Google Maps:** https://maps.google.com/?cid=13267081634250793973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-gigli-ristorante-nola.it.html

### 5. Hotel il Giardino degli Aranci a Nola
- **id:** `6d2a330d-dc32-4060-b62b-ee5c1af3f212`
- **source:** onboarding
- **slug:** `hotel-il-giardino-degli-aranci-a-nola-nola`
- **città:** Nola
- **indirizzo:** Via Parrocchia, 152, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-giardino-degli-aranci-a-nola-nola
- **sito:** https://www.hotelilgiardinodegliaranci.it/sito/index.html
- **Google Maps:** https://maps.google.com/?cid=1317533639376926577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-giardino-degli-aranci-a-nola-nola.it.html

### 6. Hotel Palazzo Giordano Bruno
- **id:** `61b6d798-cc8f-4ecf-afb8-ffafc75da049`
- **source:** onboarding
- **slug:** `hotel-palazzo-giordano-bruno-nola`
- **città:** Nola
- **indirizzo:** SS7bis, 321, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-giordano-bruno-nola
- **sito:** http://www.palazzogiordanobruno.it/
- **Google Maps:** https://maps.google.com/?cid=14442677470110520506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-giordano-bruno-nola.it.html

### 7. Hotel Privacy
- **id:** `e9eadc60-bd06-4ba2-bfd7-d229edcc98a7`
- **source:** onboarding
- **slug:** `hotel-privacy-avella`
- **città:** Nola
- **indirizzo:** Via de Siervo, 4, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-privacy-avella
- **sito:** http://www.hotelprivacy.it/
- **Google Maps:** https://maps.google.com/?cid=4484338395111202032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-privacy-avella.it.html

### 8. Hotel XBusiness
- **id:** `75a3024c-dc9a-4d21-b5d1-6106f171bd0c`
- **source:** onboarding
- **slug:** `hotel-xbusiness-avella`
- **città:** Nola
- **indirizzo:** V. Polveriera, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-xbusiness-avella
- **sito:** https://www.hotelxb.com/
- **Google Maps:** https://maps.google.com/?cid=12838810215272697021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-xbusiness-avella.it.html

### 9. Il Giardino delle Ninfee
- **id:** `5254f3b0-1d10-488c-bc62-a717beb0a9d3`
- **source:** onboarding
- **slug:** `il-giardino-delle-ninfee-avella`
- **città:** Nola
- **indirizzo:** Via Giacomo Imbroda, 1, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-delle-ninfee-avella
- **sito:** http://ilgiardino-delleninfee.com.es/
- **Google Maps:** https://maps.google.com/?cid=17165432608725846865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-delle-ninfee-avella.it.html

### 10. LADI HOUSE
- **id:** `2345be50-e3d6-4ed7-a1f5-6b6c1830b10c`
- **source:** onboarding
- **slug:** `ladi-house-nola`
- **città:** Nola
- **indirizzo:** Via Monsignor Amilcare Boccio, 109, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ladi-house-nola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5297400954129357103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ladi-house-nola.it.html

### 11. Nola Boutique Hotel
- **id:** `0fa8bed5-fff3-4c9b-9819-acca37f066b5`
- **source:** onboarding
- **slug:** `nola-boutique-hotel-avella`
- **città:** Nola
- **indirizzo:** Via Taranto, 36, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nola-boutique-hotel-avella
- **sito:** http://www.nolaboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=4991962655239613354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nola-boutique-hotel-avella.it.html

### 12. OhAhSi
- **id:** `e74063fd-881a-4c94-9de1-6b084521a020`
- **source:** onboarding
- **slug:** `ohahsi-nola`
- **città:** Nola
- **indirizzo:** V. Nazionale delle Puglie, 107, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ohahsi-nola
- **sito:** https://www.ohahsi.it/it
- **Google Maps:** https://maps.google.com/?cid=14407727427947832131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ohahsi-nola.it.html

### 13. Palazzo 22 B&B
- **id:** `04ae9529-d6f5-49a6-8827-1f5a72e50f41`
- **source:** onboarding
- **slug:** `palazzo-22-b-b-nola`
- **città:** Nola
- **indirizzo:** Via San Pietro, 22, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-22-b-b-nola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5956069939423851415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-22-b-b-nola.it.html

### 14. Radisson Hotel Naples Nola
- **id:** `c75b838d-de58-4ae5-822a-d62fca3cd10d`
- **source:** onboarding
- **slug:** `radisson-hotel-naples-nola-nola`
- **città:** Nola
- **indirizzo:** Ss/7 Bis, km 50, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radisson-hotel-naples-nola-nola
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-naples-nola?cid=a:se+b:gmb+c:emea+i:local+e:rad+d:cese+h:ITNAPNLA
- **Google Maps:** https://maps.google.com/?cid=11701553354830441419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radisson-hotel-naples-nola-nola.it.html

### 15. voco Nola - Naples Vulcano Buono by IHG
- **id:** `134a74f2-097f-4612-9946-c5c0c68e379b`
- **source:** onboarding
- **slug:** `voco-nola-naples-vulcano-buono-by-ihg-nola`
- **città:** Nola
- **indirizzo:** Localita Boscofangone, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/voco-nola-naples-vulcano-buono-by-ihg-nola
- **sito:** https://www.ihg.com/voco/hotels/us/en/nola/napvb/hoteldetail?cm_mmc=GoogleMaps-_-VX-_-IT-_-NAPVB
- **Google Maps:** https://maps.google.com/?cid=5193779047875066227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/voco-nola-naples-vulcano-buono-by-ihg-nola.it.html

### 16. Hotel Italia
- **id:** `f2c6cd20-6c51-4945-b751-28098fc9047c`
- **source:** onboarding
- **slug:** `hotel-italia-noli`
- **città:** Noli
- **indirizzo:** Corso Italia, 23, 17026 Noli SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-noli
- **sito:** http://www.hotelitalianoli.com/
- **Google Maps:** https://maps.google.com/?cid=2675701557159231507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-noli.it.html

### 17. Miramare
- **id:** `088bea89-8793-4823-8071-9c882d09f63c`
- **source:** onboarding
- **slug:** `miramare-noli`
- **città:** Noli
- **indirizzo:** Corso Italia, 2, 17026 Noli SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramare-noli
- **sito:** http://www.hotelmiramarenoli.it/
- **Google Maps:** https://maps.google.com/?cid=17857644419275403801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramare-noli.it.html

### 18. Casa Carpanelli
- **id:** `e3b06398-0cb2-482d-97ed-6c6a0b9d1af8`
- **source:** onboarding
- **slug:** `casa-carpanelli-nonantola`
- **città:** Nonantola
- **indirizzo:** Via Oppio, 88, 41015 Nonantola MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-carpanelli-nonantola
- **sito:** https://www.casacarpanelli.com/
- **Google Maps:** https://maps.google.com/?cid=17878125226539088280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-carpanelli-nonantola.it.html

### 19. La Selvatica 50 B&B
- **id:** `78f82df2-a500-4006-8d94-9d1a80b421ca`
- **source:** onboarding
- **slug:** `la-selvatica-50-b-b-nonantola`
- **città:** Nonantola
- **indirizzo:** Via Selvatica, 50, 41015 Nonantola MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-selvatica-50-b-b-nonantola
- **sito:** https://www.laselvatica50.it/
- **Google Maps:** https://maps.google.com/?cid=4519637668618504425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-selvatica-50-b-b-nonantola.it.html

### 20. Agriturismo Cascina Ollera Aurelio Ceresa
- **id:** `198d46e9-2af3-479c-bbe3-de4d909101ba`
- **source:** onboarding
- **slug:** `agriturismo-cascina-ollera-aurelio-ceresa-none`
- **città:** None
- **indirizzo:** Cascina Ollera, 10, 10060 None TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-ollera-aurelio-ceresa-none
- **sito:** http://www.ollera.it/
- **Google Maps:** https://maps.google.com/?cid=2914424779670691404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-ollera-aurelio-ceresa-none.it.html

### 21. Hotel Quo Vadis
- **id:** `e45ab679-7e04-489a-9fe2-398f9af3a6f8`
- **source:** onboarding
- **slug:** `hotel-quo-vadis-none`
- **città:** None
- **indirizzo:** Via Sestriere, 71, 10060 None TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-quo-vadis-none
- **sito:** http://hotel-quovadis.it/
- **Google Maps:** https://maps.google.com/?cid=5064136226290090118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-quo-vadis-none.it.html

### 22. NONE HOLIDAY HOTEL
- **id:** `6a3e4693-8de5-491d-8eeb-c5e3d384c5c2`
- **source:** onboarding
- **slug:** `none-holiday-hotel-none`
- **città:** None
- **indirizzo:** Via Sestriere, 33, 10060 None TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/none-holiday-hotel-none
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5538853868074123602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/none-holiday-hotel-none.it.html

### 23. Agriturismo il Casale degli Amici
- **id:** `9c44d857-9357-4967-bf1c-b23f6a9f4510`
- **source:** onboarding
- **slug:** `agriturismo-il-casale-degli-amici-accumoli`
- **città:** Norcia
- **indirizzo:** Vocabolo Cappuccini, 157, 06046 Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casale-degli-amici-accumoli
- **sito:** http://ilcasaledegliamici.it/
- **Google Maps:** https://maps.google.com/?cid=1738912383407539769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casale-degli-amici-accumoli.it.html

### 24. Agriturismo la Valle delle Aquile
- **id:** `d4ee986d-2a83-4458-a09d-8a7eee923541`
- **source:** onboarding
- **slug:** `agriturismo-la-valle-delle-aquile-arquata-del-tronto`
- **città:** Norcia
- **indirizzo:** Codice CIR: 054035B501015066 Codice CIN: IT054035B501015066, Via del Pian Perduto, snc, 06046 Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-valle-delle-aquile-arquata-del-tronto
- **sito:** http://www.lavalledelleaquile.com/
- **Google Maps:** https://maps.google.com/?cid=5350201595643772033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-valle-delle-aquile-arquata-del-tronto.it.html

### 25. Agriturismo Le Sorgenti
- **id:** `7968c0c5-0d28-4d5a-bd3a-0ef566b5dcac`
- **source:** onboarding
- **slug:** `agriturismo-le-sorgenti-accumoli`
- **città:** Norcia
- **indirizzo:** Loc. Casali Legogne, 06046 Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-sorgenti-accumoli
- **sito:** http://www.agriturismolesorgenti.com/
- **Google Maps:** https://maps.google.com/?cid=3863455634177493680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-sorgenti-accumoli.it.html

### 26. Agriturismo Monte Veletta
- **id:** `bccfef1e-1453-438c-809a-b34a675b0cb9`
- **source:** onboarding
- **slug:** `agriturismo-monte-veletta-arquata-del-tronto`
- **città:** Norcia
- **indirizzo:** Via Sibilla, 09, 06046 Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monte-veletta-arquata-del-tronto
- **sito:** https://norcia.agriturismocastelluccio.it/
- **Google Maps:** https://maps.google.com/?cid=7164051281497333724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monte-veletta-arquata-del-tronto.it.html

### 27. Hotel Da Benito
- **id:** `c329edf2-0f25-43e2-bb90-830e9934f274`
- **source:** onboarding
- **slug:** `hotel-da-benito-amatrice`
- **città:** Norcia
- **indirizzo:** Via Guglielmo Marconi, 4, 06046 Norcia PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-benito-amatrice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10764283979004426971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-benito-amatrice.it.html

### 28. Guest House - Il Granaio
- **id:** `62d8baf7-cebf-4128-8919-8f3744d47c59`
- **source:** onboarding
- **slug:** `guest-house-il-granaio-norma`
- **città:** Norma
- **indirizzo:** P.za della Rinascita, 3, 04010 Norma LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-il-granaio-norma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4878906397298935228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-il-granaio-norma.it.html

### 29. Cataleya Resort & Spa
- **id:** `f92dce0b-6f5f-401b-8e16-025c6fcd9b60`
- **source:** onboarding
- **slug:** `cataleya-resort-spa-notaresco`
- **città:** Notaresco
- **indirizzo:** Via Istria, 2/A, 64024 Notaresco TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cataleya-resort-spa-notaresco
- **sito:** https://www.cataleyaresortspa.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16984769750718522105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cataleya-resort-spa-notaresco.it.html

### 30. Agrimilo
- **id:** `72622d08-65c4-49fc-ab92-c26d52ebc617`
- **source:** onboarding
- **slug:** `agrimilo-noto`
- **città:** Noto
- **indirizzo:** Contrada Piano Milo, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrimilo-noto
- **sito:** http://www.agrimilo.it/
- **Google Maps:** https://maps.google.com/?cid=12564725625849854382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrimilo-noto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
