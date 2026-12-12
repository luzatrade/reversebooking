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

## Batch 374 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Achibea
- **id:** `4147ecc8-1f8e-4c3f-931d-7d83131cb6fe`
- **source:** onboarding
- **slug:** `hotel-achibea-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Verdesca, 26, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-achibea-custonaci
- **sito:** https://www.hotelachibea.it/
- **Google Maps:** https://maps.google.com/?cid=6289628095936897245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-achibea-custonaci.it.html

### 2. Hotel Baglio Catalano
- **id:** `9a376345-e109-4f93-9018-6ebd62639db8`
- **source:** onboarding
- **slug:** `hotel-baglio-catalano-custonaci`
- **città:** Custonaci
- **indirizzo:** Contrada Purgatorio, 18, 91015 Purgatorio TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baglio-catalano-custonaci
- **sito:** https://www.hotelbagliocatalano.com/
- **Google Maps:** https://maps.google.com/?cid=17564594422073939351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baglio-catalano-custonaci.it.html

### 3. IL CORTILE | HOTEL & RESTAURANT
- **id:** `091cf598-779c-405f-8c26-705ac5813383`
- **source:** onboarding
- **slug:** `il-cortile-hotel-restaurant-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Padre Francesco Randazzo, 33B, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-hotel-restaurant-custonaci
- **sito:** https://hotelilcortile.com/
- **Google Maps:** https://maps.google.com/?cid=5557682281537549384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-hotel-restaurant-custonaci.it.html

### 4. Il Giardino della Nonna
- **id:** `4daec780-e4e7-4b19-91e1-6bec2ce49074`
- **source:** onboarding
- **slug:** `il-giardino-della-nonna-custonaci`
- **città:** Custonaci
- **indirizzo:** Viale C. Colombo, 162, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-della-nonna-custonaci
- **sito:** http://www.ilgiardinodellanonna.com/
- **Google Maps:** https://maps.google.com/?cid=16604136510211099684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-della-nonna-custonaci.it.html

### 5. Il Tramonto B&B
- **id:** `7bc3657f-5d22-4931-8493-163ecd133a8a`
- **source:** onboarding
- **slug:** `il-tramonto-b-b-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Don Bartolo, 7, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tramonto-b-b-custonaci
- **sito:** https://iltramontobeb.it/
- **Google Maps:** https://maps.google.com/?cid=14398023595420319752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tramonto-b-b-custonaci.it.html

### 6. Raggi di Sole
- **id:** `fe72d233-da54-4781-9651-f668a0522dab`
- **source:** onboarding
- **slug:** `raggi-di-sole-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Arezzo, 18, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/raggi-di-sole-custonaci
- **sito:** https://raggidisoleholiday.com/
- **Google Maps:** https://maps.google.com/?cid=6502116125558631646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/raggi-di-sole-custonaci.it.html

### 7. Rotte e Sentieri B&B
- **id:** `46f1fa1b-b833-4d2c-a8b9-36e68f07b808`
- **source:** onboarding
- **slug:** `rotte-e-sentieri-b-b-custonaci`
- **città:** Custonaci
- **indirizzo:** Viale C. Colombo, 157, 91030 Castelluzzo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rotte-e-sentieri-b-b-custonaci
- **sito:** http://www.rotteesentieri.com/
- **Google Maps:** https://maps.google.com/?cid=900874182807742710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rotte-e-sentieri-b-b-custonaci.it.html

### 8. Villa Zina Family Resort
- **id:** `49154f28-731d-4e5e-af03-4b8ea312ff24`
- **source:** onboarding
- **slug:** `villa-zina-family-resort-custonaci`
- **città:** Custonaci
- **indirizzo:** Via Viterbo, 20, 91015 Custonaci TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-zina-family-resort-custonaci
- **sito:** http://www.villazina.it/
- **Google Maps:** https://maps.google.com/?cid=14523538029419306769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-zina-family-resort-custonaci.it.html

### 9. Palazzo Vittoria B&B
- **id:** `577d8192-8e73-4ff7-b45b-3961edb5ceee`
- **source:** onboarding
- **slug:** `palazzo-vittoria-b-b-cutrofiano`
- **città:** Cutrofiano
- **indirizzo:** Strada Vicinale Angelelli Paolo, 73020 Cutrofiano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-vittoria-b-b-cutrofiano
- **sito:** https://www.palazzovittoria.com/
- **Google Maps:** https://maps.google.com/?cid=14104806706740244277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-vittoria-b-b-cutrofiano.it.html

### 10. Agrit. - Lago D'Oro
- **id:** `c56e2e0c-9845-4623-a05b-deea1a725931`
- **source:** onboarding
- **slug:** `agrit-lago-d-oro-cuveglio`
- **città:** Cuveglio
- **indirizzo:** Via per Cavona, 14, 21030 Cuveglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrit-lago-d-oro-cuveglio
- **sito:** http://www.agriturismolagodoro.com/
- **Google Maps:** https://maps.google.com/?cid=10909196848427591488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrit-lago-d-oro-cuveglio.it.html

### 11. agriturismo campo dei fiori
- **id:** `3f6c1501-655f-4208-b89f-2f523a28b415`
- **source:** onboarding
- **slug:** `agriturismo-campo-dei-fiori-cuveglio`
- **città:** Cuveglio
- **indirizzo:** Via Battaglia S. Martino, 147, 21030 Cuveglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campo-dei-fiori-cuveglio
- **sito:** http://www.agriturismocampodeifiori.it/
- **Google Maps:** https://maps.google.com/?cid=6853847815250490520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campo-dei-fiori-cuveglio.it.html

### 12. HOTEL RISTORANTE CORONA
- **id:** `ba20c113-f08c-4875-8f57-ffab7846885c`
- **source:** onboarding
- **slug:** `hotel-ristorante-corona-cuvio`
- **città:** Cuvio
- **indirizzo:** Largo Cappia, 6, 21030 Cuvio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-corona-cuvio
- **sito:** http://www.hotelcoronacuvio.com/
- **Google Maps:** https://maps.google.com/?cid=4565371548036955131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-corona-cuvio.it.html

### 13. Bed and Breakfast La Delice
- **id:** `8c6e7965-4e84-4eef-b269-09f9febef2cf`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-delice-dalmine`
- **città:** Dalmine
- **indirizzo:** Via Brigata Alpina Orobica, 18 B, 24044 Dalmine BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-delice-dalmine
- **sito:** https://www.ladelice.it/
- **Google Maps:** https://maps.google.com/?cid=2575466292970924444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-delice-dalmine.it.html

### 14. Dalmine Luxury Suite
- **id:** `bae32053-4773-4ac9-9707-37bc413aa00c`
- **source:** onboarding
- **slug:** `dalmine-luxury-suite-dalmine`
- **città:** Dalmine
- **indirizzo:** Via Dante Alighieri, 40/C, 24044 Dalmine BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dalmine-luxury-suite-dalmine
- **sito:** http://www.dalmineluxurysuite.it/
- **Google Maps:** https://maps.google.com/?cid=6015291781313736251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dalmine-luxury-suite-dalmine.it.html

### 15. Garden Residence
- **id:** `0f9922da-8db5-4cb4-92e6-7cfd63887cca`
- **source:** onboarding
- **slug:** `garden-residence-dalmine`
- **città:** Dalmine
- **indirizzo:** Via Bastone, 24, 24044 Dalmine BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-residence-dalmine
- **sito:** https://www.gardenresidence.it/
- **Google Maps:** https://maps.google.com/?cid=1382045070895211450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-residence-dalmine.it.html

### 16. One Hotel Dalmine
- **id:** `131fc1eb-922a-433a-af96-a62964f4cb24`
- **source:** onboarding
- **slug:** `one-hotel-dalmine-dalmine`
- **città:** Dalmine
- **indirizzo:** Via Frà Galgario, 1, 24044 Dalmine BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/one-hotel-dalmine-dalmine
- **sito:** http://www.onehoteldalmine.com/
- **Google Maps:** https://maps.google.com/?cid=10144732514595630736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/one-hotel-dalmine-dalmine.it.html

### 17. Spa Hotel Parigi 2
- **id:** `4e076b86-ce96-4300-a726-c9f4f2c7dfcb`
- **source:** onboarding
- **slug:** `spa-hotel-parigi-2-dalmine`
- **città:** Dalmine
- **indirizzo:** Via Ruggero Leoncavallo, 5, 24044 Dalmine BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spa-hotel-parigi-2-dalmine
- **sito:** https://www.hotelparigi2.it/
- **Google Maps:** https://maps.google.com/?cid=10212849535264873774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spa-hotel-parigi-2-dalmine.it.html

### 18. A
- **id:** `a59e2a76-149d-487a-8700-1af06723a3c6`
- **source:** onboarding
- **slug:** `a-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Fausto Cadeo, 10, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-darfo-boario-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7908821514505709192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-darfo-boario-terme.it.html

### 19. Agriturismo Ruc del Lac
- **id:** `25a66bc9-9c98-4332-af43-dfbceb6e67fb`
- **source:** onboarding
- **slug:** `agriturismo-ruc-del-lac-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Lago Moro, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ruc-del-lac-darfo-boario-terme
- **sito:** http://www.rucdellac.it/
- **Google Maps:** https://maps.google.com/?cid=3648667030113041098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ruc-del-lac-darfo-boario-terme.it.html

### 20. Albergo Aprica
- **id:** `50a25e64-9fc2-4669-ba69-84a2bfc40431`
- **source:** onboarding
- **slug:** `albergo-aprica-aprica-2`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Trento, 7, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aprica-aprica-2
- **sito:** http://www.albergoaprica.it/
- **Google Maps:** https://maps.google.com/?cid=10594304034879634632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aprica-aprica-2.it.html

### 21. Albergo La Baita B & B
- **id:** `db6dac10-9935-46bf-8732-13b2b1870624`
- **source:** onboarding
- **slug:** `albergo-la-baita-b-b-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Viale Alessandro Manzoni, 49, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-baita-b-b-darfo-boario-terme
- **sito:** http://www.labaitaboario.com/
- **Google Maps:** https://maps.google.com/?cid=11374265226309701088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-baita-b-b-darfo-boario-terme.it.html

### 22. Albergo Ristorante Airone
- **id:** `8c52711b-c3e9-43c1-9c19-3d29f0e6ab71`
- **source:** onboarding
- **slug:** `albergo-ristorante-airone-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Nazionale, 15, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-airone-darfo-boario-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6341207283441041198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-airone-darfo-boario-terme.it.html

### 23. Albergo Sorriso
- **id:** `731676f5-07cc-42e9-b8a9-dd1b3358ad9c`
- **source:** onboarding
- **slug:** `albergo-sorriso-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Roccole, 1/3, 25041 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sorriso-darfo-boario-terme
- **sito:** http://www.albergosorriso.it/
- **Google Maps:** https://maps.google.com/?cid=480997605849897949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sorriso-darfo-boario-terme.it.html

### 24. B & B "La Teiera"
- **id:** `4a869232-dd38-4035-978f-9cf26f136f56`
- **source:** onboarding
- **slug:** `b-b-la-teiera-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** V.cl Torrente Dezzo, 13, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-teiera-darfo-boario-terme
- **sito:** http://www.bblateiera.com/
- **Google Maps:** https://maps.google.com/?cid=3723403065070213407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-teiera-darfo-boario-terme.it.html

### 25. B&B Daniela
- **id:** `d74a8cd9-541a-4d56-a61c-d11ba772d0ec`
- **source:** onboarding
- **slug:** `b-b-daniela-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Tezze, 3, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-daniela-darfo-boario-terme
- **sito:** https://bb-daniela.veritalia.top/
- **Google Maps:** https://maps.google.com/?cid=13189004970167496391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-daniela-darfo-boario-terme.it.html

### 26. Casa Amalia B&B
- **id:** `60a0886b-75f1-43fa-8c52-7e26a4cc96aa`
- **source:** onboarding
- **slug:** `casa-amalia-b-b-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Roma, 8, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-amalia-b-b-darfo-boario-terme
- **sito:** http://www.bbamalia.jimdo.com/
- **Google Maps:** https://maps.google.com/?cid=7896016328098057041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-amalia-b-b-darfo-boario-terme.it.html

### 27. Hotel Brescia
- **id:** `6ffbeed5-3700-4812-b867-4d6072f1e9ca`
- **source:** onboarding
- **slug:** `hotel-brescia-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via Giuseppe Zanardelli, 6, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brescia-darfo-boario-terme
- **sito:** http://www.hotelbrescia.it/
- **Google Maps:** https://maps.google.com/?cid=10333848400815525871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brescia-darfo-boario-terme.it.html

### 28. Hotel Diana
- **id:** `ec0f4a09-5e95-4690-a322-8194fec0fe51`
- **source:** onboarding
- **slug:** `hotel-diana-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** V. Manifattura Vittorio Olcese, 12, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diana-darfo-boario-terme
- **sito:** http://www.hoteldianadarfoboarioterme.com/
- **Google Maps:** https://maps.google.com/?cid=9851082459920829024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diana-darfo-boario-terme.it.html

### 29. Hotel San Martino
- **id:** `673f0e08-fa82-404d-a9cd-1ccd4d7cd009`
- **source:** onboarding
- **slug:** `hotel-san-martino-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Via S. Martino, 28, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-martino-darfo-boario-terme
- **sito:** http://www.sanmartinohotel.com/
- **Google Maps:** https://maps.google.com/?cid=12866347574244212606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-martino-darfo-boario-terme.it.html

### 30. Rizzi Aquacharme Hotel & SPA
- **id:** `c8e5cfb4-1b99-4a73-890f-e96d2a650b93`
- **source:** onboarding
- **slug:** `rizzi-aquacharme-hotel-spa-darfo-boario-terme`
- **città:** Darfo Boario Terme
- **indirizzo:** Viale Giosuè Carducci, 11, 25047 Darfo Boario Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rizzi-aquacharme-hotel-spa-darfo-boario-terme
- **sito:** http://www.rizziaquacharme.it/
- **Google Maps:** https://maps.google.com/?cid=17857972628172643087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rizzi-aquacharme-hotel-spa-darfo-boario-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
