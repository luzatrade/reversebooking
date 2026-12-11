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

## Batch 103 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Cielo Stellato
- **id:** `3c9ef07e-9d77-4ce6-b7e1-826f118dace4`
- **source:** onboarding
- **slug:** `b-b-cielo-stellato-atella`
- **città:** Atella
- **indirizzo:** Via Torretta, 134, 85021 Possidente PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cielo-stellato-atella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12428942918193302868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cielo-stellato-atella.it.html

### 2. B&B RoMa Atella
- **id:** `9615bd4e-ec1b-4bf1-97e3-ce7e919a568b`
- **source:** onboarding
- **slug:** `b-b-roma-atella-atella`
- **città:** Atella
- **indirizzo:** Vico Caracciolo, 5, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-roma-atella-atella
- **sito:** https://www.robytravel.com/
- **Google Maps:** https://maps.google.com/?cid=846957510697114139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-roma-atella-atella.it.html

### 3. Bed & Breakfast La Torre
- **id:** `7268a65f-edce-46db-b9f1-636eb02ca909`
- **source:** onboarding
- **slug:** `bed-breakfast-la-torre-atella`
- **città:** Atella
- **indirizzo:** Via Annunziata, 14, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-torre-atella
- **sito:** https://sites.google.com/view/latorrebedandbreakfastatella/home-page
- **Google Maps:** https://maps.google.com/?cid=17021103300264535725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-torre-atella.it.html

### 4. Grand Hotel Garden
- **id:** `ae6cfbae-5bf7-488a-8bfd-83e8de02954e`
- **source:** onboarding
- **slug:** `grand-hotel-garden-atella`
- **città:** Atella
- **indirizzo:** SS 93 Km. 75, 85022, 85022 Località Giardino, PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-garden-atella
- **sito:** http://www.grandhotelgarden.com/
- **Google Maps:** https://maps.google.com/?cid=16520654511411893014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-garden-atella.it.html

### 5. Palazzo Badiale History&Rooms
- **id:** `e9f13818-a10d-445e-9746-71dd15c7ff00`
- **source:** onboarding
- **slug:** `palazzo-badiale-history-rooms-atella`
- **città:** Atella
- **indirizzo:** Via Marconi, 42, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-badiale-history-rooms-atella
- **sito:** http://www.palazzobadiale.it/
- **Google Maps:** https://maps.google.com/?cid=12801929785463585431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-badiale-history-rooms-atella.it.html

### 6. Residence Villa Rosa
- **id:** `ed3fe454-51fc-4eac-a6b8-cab6e8fa2157`
- **source:** onboarding
- **slug:** `residence-villa-rosa-atella`
- **città:** Atella
- **indirizzo:** Via Storto S.Antonio, 24, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-rosa-atella
- **sito:** https://residence-villa-rosa.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17824934292783851371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-rosa-atella.it.html

### 7. Torre Serena B&B
- **id:** `7aafa58b-80ac-41c7-b600-1d51fcfcc560`
- **source:** onboarding
- **slug:** `torre-serena-b-b-atella`
- **città:** Atella
- **indirizzo:** Via Piave, 66, 85020 Atella PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-serena-b-b-atella
- **sito:** https://booking.inreception.com/torreserenabb
- **Google Maps:** https://maps.google.com/?cid=7544901908990340505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-serena-b-b-atella.it.html

### 8. 1 e Resort Agriturismo Maliandi
- **id:** `e06c8438-eff8-4661-afe9-2cc8da9b181e`
- **source:** onboarding
- **slug:** `1-e-resort-agriturismo-maliandi-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Tempa Dietro Difesa, 84030 San Pietro al Tanagro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1-e-resort-agriturismo-maliandi-atena-lucana
- **sito:** http://www.maliandi.it/
- **Google Maps:** https://maps.google.com/?cid=5267478439068511884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1-e-resort-agriturismo-maliandi-atena-lucana.it.html

### 9. Acteon Palace Hotel
- **id:** `ff53c902-4da4-429c-a673-3f6e4926999a`
- **source:** onboarding
- **slug:** `acteon-palace-hotel-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Mascero, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acteon-palace-hotel-atena-lucana
- **sito:** http://www.acteonpalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=14873567152565422404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acteon-palace-hotel-atena-lucana.it.html

### 10. Agriturismo Domus Otium
- **id:** `04078879-3b22-4693-afd0-9dc306e402be`
- **source:** onboarding
- **slug:** `agriturismo-domus-otium-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Tempo degli Arnici, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-domus-otium-atena-lucana
- **sito:** http://www.domusotium.it/
- **Google Maps:** https://maps.google.com/?cid=7640070786442575603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-domus-otium-atena-lucana.it.html

### 11. B&B Adamà-Inbar cooks italian
- **id:** `e93ff45f-331f-488e-b2d6-a8d84d21f48b`
- **source:** onboarding
- **slug:** `b-b-adama-inbar-cooks-italian-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Stretta della Croce, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-adama-inbar-cooks-italian-atena-lucana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17609188657174818624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-adama-inbar-cooks-italian-atena-lucana.it.html

### 12. Caffè del Viale
- **id:** `b2f3d244-ee7c-4023-953d-80d64fd3876e`
- **source:** onboarding
- **slug:** `caffe-del-viale-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Viale Kennedy, 5, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caffe-del-viale-atena-lucana
- **sito:** https://caff-del-viale.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=297872083078381714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caffe-del-viale-atena-lucana.it.html

### 13. Casa Aurora
- **id:** `891ddd0d-5dd1-462d-ab56-a09108c150a1`
- **source:** onboarding
- **slug:** `casa-aurora-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Vico III Corso S. Nicola, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-aurora-atena-lucana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14696861492587342652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-aurora-atena-lucana.it.html

### 14. Grand Hotel Osman
- **id:** `5572484b-ded2-4904-9ecf-f38b1844cc7e`
- **source:** onboarding
- **slug:** `grand-hotel-osman-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Nazionale, 25, 84030 San Giuseppe SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-osman-atena-lucana
- **sito:** https://www.hotelosman.com/
- **Google Maps:** https://maps.google.com/?cid=5770859591592668034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-osman-atena-lucana.it.html

### 15. Hotel - Ristorante Villa Torre Antica
- **id:** `28092cea-c937-4266-87d8-2670f7e3c00f`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-torre-antica-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Indipendenza, 32, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-torre-antica-atena-lucana
- **sito:** http://www.hoteltorreantica.com/
- **Google Maps:** https://maps.google.com/?cid=8565777592342080486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-torre-antica-atena-lucana.it.html

### 16. Hotel Villa Venus Resort & Spa
- **id:** `e1c4d294-c7e1-47a7-9275-6507cd353cb9`
- **source:** onboarding
- **slug:** `hotel-villa-venus-resort-spa-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Contrada Mascero, 5, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-venus-resort-spa-atena-lucana
- **sito:** http://www.hotelvillavenus.it/
- **Google Maps:** https://maps.google.com/?cid=8098933221371925714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-venus-resort-spa-atena-lucana.it.html

### 17. Kristall Palace Hotel
- **id:** `8daba1b1-85be-455c-9b77-19efc4c2cdea`
- **source:** onboarding
- **slug:** `kristall-palace-hotel-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Svincolo Autostradale, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kristall-palace-hotel-atena-lucana
- **sito:** http://www.kristallpalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=12611805513095039912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kristall-palace-hotel-atena-lucana.it.html

### 18. Magic Hotel
- **id:** `d8289013-98a1-4af6-8e06-2c11d70323e2`
- **source:** onboarding
- **slug:** `magic-hotel-atena-lucana`
- **città:** Atena Lucana
- **indirizzo:** Via Nazionale, 2, 84030 Atena Lucana SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magic-hotel-atena-lucana
- **sito:** https://www.magichotel.it/it/
- **Google Maps:** https://maps.google.com/?cid=2198199381489016372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magic-hotel-atena-lucana.it.html

### 19. B&B ex Albergo Centrale Atessa
- **id:** `8c9dc0a2-96e4-4f20-8878-4b3a669e323b`
- **source:** onboarding
- **slug:** `b-b-ex-albergo-centrale-atessa-atessa`
- **città:** Atessa
- **indirizzo:** Via Roma, 7, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ex-albergo-centrale-atessa-atessa
- **sito:** https://talesofabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=17180979702266541563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ex-albergo-centrale-atessa-atessa.it.html

### 20. Hotel Ristorante Al Duca
- **id:** `045be9f7-b5bf-40a9-af0c-1129e9dad13b`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-duca-atessa`
- **città:** Atessa
- **indirizzo:** Viale Duca degli Abruzzi, 26, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-duca-atessa
- **sito:** http://www.hotelalduca.it/
- **Google Maps:** https://maps.google.com/?cid=13589767489821081716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-duca-atessa.it.html

### 21. Hotel Ristorante L'anfora
- **id:** `430b4896-0e8d-46c1-b293-cebb3cf3207b`
- **source:** onboarding
- **slug:** `hotel-ristorante-l-anfora-atessa`
- **città:** Atessa
- **indirizzo:** Via Monte Marcone, 40, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-l-anfora-atessa
- **sito:** http://www.hotellanfora.com/
- **Google Maps:** https://maps.google.com/?cid=11712972280066299142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-l-anfora-atessa.it.html

### 22. Hotel Ristorante La Castellana
- **id:** `0808b34b-f50c-4ad2-88d9-1ad97d3fbe46`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-castellana-atessa`
- **città:** Atessa
- **indirizzo:** Via Piana La Fara, 18, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-castellana-atessa
- **sito:** http://www.lacastellana.org/
- **Google Maps:** https://maps.google.com/?cid=3408752363938860517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-castellana-atessa.it.html

### 23. Hotel Select Wellness & Spa
- **id:** `ab3ff532-b206-4c77-8365-3a8ef2ecba0c`
- **source:** onboarding
- **slug:** `hotel-select-wellness-spa-atessa`
- **città:** Atessa
- **indirizzo:** Via Piazzano, 90, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-select-wellness-spa-atessa
- **sito:** http://www.select-hotel.eu/
- **Google Maps:** https://maps.google.com/?cid=12435571531599658045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-select-wellness-spa-atessa.it.html

### 24. Il Castello
- **id:** `93ba7411-25d4-42dd-9a6e-af9c99385704`
- **source:** onboarding
- **slug:** `il-castello-atessa`
- **città:** Atessa
- **indirizzo:** Largo Castello, 4, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-atessa
- **sito:** https://www.ilcastelloatessa.it/
- **Google Maps:** https://maps.google.com/?cid=2923315430504344102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-atessa.it.html

### 25. Ospitati - B&B Sangro
- **id:** `08d1712d-848f-45d5-8f2a-e8d002b2a55d`
- **source:** onboarding
- **slug:** `ospitati-b-b-sangro-atessa`
- **città:** Atessa
- **indirizzo:** Piazza Abruzzo, 1, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospitati-b-b-sangro-atessa
- **sito:** https://www.ospitati.it/atessa/
- **Google Maps:** https://maps.google.com/?cid=11208262631318215914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospitati-b-b-sangro-atessa.it.html

### 26. Ristorante Hotel La Masseria
- **id:** `b069dcf0-9b93-48c5-a4cf-f70245975302`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-masseria-atessa`
- **città:** Atessa
- **indirizzo:** Via Piazzano, 69, 66041 Atessa CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-masseria-atessa
- **sito:** http://www.lamasseria.eu/
- **Google Maps:** https://maps.google.com/?cid=18393966079765883054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-masseria-atessa.it.html

### 27. Agriturismo Belvedere
- **id:** `a61ab612-fd99-41bf-bc23-428d328be454`
- **source:** onboarding
- **slug:** `agriturismo-belvedere-atina`
- **città:** Atina
- **indirizzo:** Via del Belvedere, 1650, 03042 Atina FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-belvedere-atina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7137033727978714308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-belvedere-atina.it.html

### 28. Albergo Diffuso La Castellana Residenza d'epoca
- **id:** `611dbb6a-80fe-4b20-b471-6adab67ae964`
- **source:** onboarding
- **slug:** `albergo-diffuso-la-castellana-residenza-d-epoca-atina`
- **città:** Atina
- **indirizzo:** Vicolo Costarella, 41, 03046 San Donato Val di Comino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-la-castellana-residenza-d-epoca-atina
- **sito:** https://www.alberghidiffusi.it/?lang=en
- **Google Maps:** https://maps.google.com/?cid=5923151152592761459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-la-castellana-residenza-d-epoca-atina.it.html

### 29. Bed & Breakfast Il Feudo
- **id:** `9fbaa3f8-72a4-4fe1-9306-213d7af2f051`
- **source:** onboarding
- **slug:** `bed-breakfast-il-feudo-atina`
- **città:** Atina
- **indirizzo:** Via del Feudo, 14, 03030 Pennacchia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-feudo-atina
- **sito:** https://stayedhotels.com/b-amp-b-il-feudo-fontechiari-italy
- **Google Maps:** https://maps.google.com/?cid=15706598160599209229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-feudo-atina.it.html

### 30. Fontana Vecchia
- **id:** `1286fd86-e582-4f64-8f6e-3945a381e6a3`
- **source:** onboarding
- **slug:** `fontana-vecchia-atina`
- **città:** Atina
- **indirizzo:** Via Vecchia Sferracavallo, 1247, 03042 Atina FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fontana-vecchia-atina
- **sito:** http://www.fontanavecchiatina.it/
- **Google Maps:** https://maps.google.com/?cid=12424994418698283501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fontana-vecchia-atina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
