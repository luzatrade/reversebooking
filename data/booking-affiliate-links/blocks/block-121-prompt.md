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

## Batch 121 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Park Hotel Regina - Piscine riscaldate
- **id:** `7fb0de9a-0682-4ef1-b5c7-1c134c55747e`
- **source:** onboarding
- **slug:** `park-hotel-regina-piscine-riscaldate-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Viale Umberto I', 157, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-regina-piscine-riscaldate-bagni-di-lucca
- **sito:** https://www.parkhotelregina.it/
- **Google Maps:** https://maps.google.com/?cid=14759945749210111109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-regina-piscine-riscaldate-bagni-di-lucca.it.html

### 2. Tenuta la Fratta
- **id:** `03dd2d9b-6af0-453c-8a26-84e0dcdad544`
- **source:** onboarding
- **slug:** `tenuta-la-fratta-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Loc.la Fratta, 55022 Fornoli LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-fratta-bagni-di-lucca
- **sito:** http://www.tenuta-lafratta.com/
- **Google Maps:** https://maps.google.com/?cid=15756406144648285201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-fratta-bagni-di-lucca.it.html

### 3. VILLA CONTESSA
- **id:** `53f1c449-aefb-47a2-927b-1e0a0d9f99b8`
- **source:** onboarding
- **slug:** `villa-contessa-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via Contessa Casalini, 24, 55022 Villa, LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-contessa-bagni-di-lucca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14846183581685062890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-contessa-bagni-di-lucca.it.html

### 4. Villa Debora Bed & Breakfast
- **id:** `99a34228-3447-4578-9d0d-21c8c5a33553`
- **source:** onboarding
- **slug:** `villa-debora-bed-breakfast-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Via Controneria, 1, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-debora-bed-breakfast-bagni-di-lucca
- **sito:** https://villa-debora-bed-breakfast.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1664658012339127373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-debora-bed-breakfast-bagni-di-lucca.it.html

### 5. Villa Lucchesi
- **id:** `73b66213-2f36-49d6-93c8-90dde5597e2c`
- **source:** onboarding
- **slug:** `villa-lucchesi-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Viale Roma, 24, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lucchesi-bagni-di-lucca
- **sito:** http://www.villalucchesi.com/
- **Google Maps:** https://maps.google.com/?cid=5041501990913006700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lucchesi-bagni-di-lucca.it.html

### 6. Villa Moni
- **id:** `25bfc7c4-1cc8-4b90-b85c-b7fcd047bbad`
- **source:** onboarding
- **slug:** `villa-moni-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** Viale Roma, 28, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-moni-bagni-di-lucca
- **sito:** https://recommendedbyali.eu/villa-moni-bagni-di-lucca-italy
- **Google Maps:** https://maps.google.com/?cid=15968595091452448407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-moni-bagni-di-lucca.it.html

### 7. Villa Rosalena
- **id:** `c836f5a9-02e1-4ea4-8d5e-5f9b544f2730`
- **source:** onboarding
- **slug:** `villa-rosalena-bagni-di-lucca`
- **città:** Bagni di Lucca
- **indirizzo:** loc. Camaione di sotto 21Ponte a Serraglio, 55022 Bagni di Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosalena-bagni-di-lucca
- **sito:** http://www.villarosalena.com/
- **Google Maps:** https://maps.google.com/?cid=8806832329338585999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosalena-bagni-di-lucca.it.html

### 8. Agriturismo Villa Dauphiné
- **id:** `77a8a2e0-c091-4f14-b401-8cd1bb530aae`
- **source:** onboarding
- **slug:** `agriturismo-villa-dauphine-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via Roma, 563, 50012 Bagno A Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-dauphine-bagno-a-ripoli
- **sito:** http://agriturismovilladauphine.com/
- **Google Maps:** https://maps.google.com/?cid=13822687015640815258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-dauphine-bagno-a-ripoli.it.html

### 9. Antella Residence
- **id:** `161e1333-e07c-45a1-9b01-694e734c296a`
- **source:** onboarding
- **slug:** `antella-residence-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Bagno a Ripoli FI IT, Via Romanelli, 37/B, 50012 Antella FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antella-residence-bagno-a-ripoli
- **sito:** https://www.antellaresidence.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12311145283372696431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antella-residence-bagno-a-ripoli.it.html

### 10. B&B Dolce Miele
- **id:** `0fbb8b11-c39f-4edc-9713-36bb95be895d`
- **source:** onboarding
- **slug:** `b-b-dolce-miele-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via della Martellina, 40E, 50012 Bagno A Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolce-miele-bagno-a-ripoli
- **sito:** https://www.bebmiele.com/
- **Google Maps:** https://maps.google.com/?cid=12253267742798518510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolce-miele-bagno-a-ripoli.it.html

### 11. b&b i due cipressi
- **id:** `cfaef8ff-ef9f-4d0e-b968-f4bdb17db7cf`
- **source:** onboarding
- **slug:** `b-b-i-due-cipressi-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via di Vacciano, 26, 50012 Grassina FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-due-cipressi-bagno-a-ripoli
- **sito:** http://www.iduecipressi.com/
- **Google Maps:** https://maps.google.com/?cid=1774835156576135004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-due-cipressi-bagno-a-ripoli.it.html

### 12. Casa Martellina - Holiday Home
- **id:** `b0b28dfb-4bdf-49c1-ac31-312cf67a075b`
- **source:** onboarding
- **slug:** `casa-martellina-holiday-home-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via della Martellina, 15, 50012 Bagno A Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-martellina-holiday-home-bagno-a-ripoli
- **sito:** http://casa-martellina-holiday-home.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=18071461780251200200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-martellina-holiday-home-bagno-a-ripoli.it.html

### 13. Il porto relais b&b
- **id:** `2ed9aeb7-16d8-45d7-be3a-a6ef7ed8e085`
- **source:** onboarding
- **slug:** `il-porto-relais-b-b-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via Alessandro Sinigaglia, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-porto-relais-b-b-bagno-a-ripoli
- **sito:** https://www.ilportorelais.it/
- **Google Maps:** https://maps.google.com/?cid=10052221892778315354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-porto-relais-b-b-bagno-a-ripoli.it.html

### 14. La Corte di Ripoli
- **id:** `28848bbc-9b31-4208-981f-b64883495f4d`
- **source:** onboarding
- **slug:** `la-corte-di-ripoli-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via della Nave A Rovezzano, 16, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-ripoli-bagno-a-ripoli
- **sito:** http://www.lacortediripoli.it/
- **Google Maps:** https://maps.google.com/?cid=2765777849025315466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-ripoli-bagno-a-ripoli.it.html

### 15. Le Civette Country Resort
- **id:** `1d2df8df-aad5-4897-876d-2961ca355242`
- **source:** onboarding
- **slug:** `le-civette-country-resort-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via del Carota, 3, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-civette-country-resort-bagno-a-ripoli
- **sito:** https://lecivetteresort.it/
- **Google Maps:** https://maps.google.com/?cid=11984863471523018895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-civette-country-resort-bagno-a-ripoli.it.html

### 16. Poggio Baronti B&B
- **id:** `efc17534-ce3c-4a57-9e52-88fa51533810`
- **source:** onboarding
- **slug:** `poggio-baronti-b-b-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via dell'Eremo, 3, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-baronti-b-b-bagno-a-ripoli
- **sito:** https://www.poggiobaronti.com/
- **Google Maps:** https://maps.google.com/?cid=14983320674381322762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-baronti-b-b-bagno-a-ripoli.it.html

### 17. Together Florence Urban Resort
- **id:** `cf71b1e3-fad1-433f-9e26-8a389e804890`
- **source:** onboarding
- **slug:** `together-florence-urban-resort-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via Alcide de Gasperi, 6, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/together-florence-urban-resort-bagno-a-ripoli
- **sito:** http://www.togetherflorence.com/
- **Google Maps:** https://maps.google.com/?cid=1007842468099597244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/together-florence-urban-resort-bagno-a-ripoli.it.html

### 18. Villa il Colle B&B
- **id:** `aa7c03b6-b11c-4754-98bd-8affe490758f`
- **source:** onboarding
- **slug:** `villa-il-colle-b-b-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Bagno a Ripoli FI IT, Via Montisoni, 45, 50012 Antella FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-il-colle-b-b-bagno-a-ripoli
- **sito:** https://www.villailcolle.it/
- **Google Maps:** https://maps.google.com/?cid=9597072194885049602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-il-colle-b-b-bagno-a-ripoli.it.html

### 19. Villa Il Padule B&B Dimora Storica Firenze Sud
- **id:** `e2227e95-ef8c-496c-b51a-69f2b74f6866`
- **source:** onboarding
- **slug:** `villa-il-padule-b-b-dimora-storica-firenze-sud-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via del Padule, 33, 50012 Bagno a Ripoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-il-padule-b-b-dimora-storica-firenze-sud-bagno-a-ripoli
- **sito:** http://www.villailpadule.it/
- **Google Maps:** https://maps.google.com/?cid=16089013080441363918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-il-padule-b-b-dimora-storica-firenze-sud-bagno-a-ripoli.it.html

### 20. Villa Medicea di Lilliano, Wine Estate
- **id:** `db7a7433-afe2-4a57-b3cb-949d8bc44556`
- **source:** onboarding
- **slug:** `villa-medicea-di-lilliano-wine-estate-bagno-a-ripoli`
- **città:** Bagno a Ripoli
- **indirizzo:** Via Lilliano e Meoli, 82, 50012 Grassina FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-medicea-di-lilliano-wine-estate-bagno-a-ripoli
- **sito:** http://www.medicivilla.com/
- **Google Maps:** https://maps.google.com/?cid=2655516726329004840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-medicea-di-lilliano-wine-estate-bagno-a-ripoli.it.html

### 21. Agriturismo al Monte
- **id:** `492622f1-a9de-40f4-a7a9-1eff16363f46`
- **source:** onboarding
- **slug:** `agriturismo-al-monte-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Montegranelli Montesalvetti, 17, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-monte-bagno-di-romagna
- **sito:** http://www.agriturismoalmonte.it/
- **Google Maps:** https://maps.google.com/?cid=15124902474912631373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-monte-bagno-di-romagna.it.html

### 22. Agriturismo Incisa
- **id:** `f3c8d719-db4d-4d26-ab60-4e750f43629d`
- **source:** onboarding
- **slug:** `agriturismo-incisa-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Località Incisa, 233, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-incisa-bagno-di-romagna
- **sito:** http://www.agriturismoincisa.it/
- **Google Maps:** https://maps.google.com/?cid=12837263561188597124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-incisa-bagno-di-romagna.it.html

### 23. Albergo Del Ponte
- **id:** `356fa3e3-8520-4935-8bc0-c02a85d3ae76`
- **source:** onboarding
- **slug:** `albergo-del-ponte-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Camillo Benso Conte di Cavour, 42, 47021 San Piero In Bagno FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-ponte-bagno-di-romagna
- **sito:** https://www.ristorantedelponte.it/
- **Google Maps:** https://maps.google.com/?cid=17498181674279951936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-ponte-bagno-di-romagna.it.html

### 24. Albergo Roma
- **id:** `300dc208-6911-4a3f-a905-66ed20d7c048`
- **source:** onboarding
- **slug:** `albergo-roma-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Della Fonte, 2, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-roma-bagno-di-romagna
- **sito:** https://dormirealroma.com/
- **Google Maps:** https://maps.google.com/?cid=18307514867136497501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-roma-bagno-di-romagna.it.html

### 25. Borgo I Tre Baroni
- **id:** `e6e2e150-d290-491a-b45e-cbdbfc0709c3`
- **source:** onboarding
- **slug:** `borgo-i-tre-baroni-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via di Camaldoli, 52, 52014 Moggiona AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-i-tre-baroni-bagno-di-romagna
- **sito:** http://www.itrebaroni.it/
- **Google Maps:** https://maps.google.com/?cid=2416327536585187614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-i-tre-baroni-bagno-di-romagna.it.html

### 26. Ca' Serafina
- **id:** `770de37d-e68a-4bde-b2b8-ca66a0592b48`
- **source:** onboarding
- **slug:** `ca-serafina-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Piazza Ricasoli, 8, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-serafina-bagno-di-romagna
- **sito:** http://www.caserafina.it/
- **Google Maps:** https://maps.google.com/?cid=3733088396720512604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-serafina-bagno-di-romagna.it.html

### 27. Grand Hotel Terme Roseo
- **id:** `0a8a53e6-eae3-4776-ab73-1b7dd9742fe5`
- **source:** onboarding
- **slug:** `grand-hotel-terme-roseo-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Piazza Ricasoli, 15, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-terme-roseo-bagno-di-romagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13496678143838935584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-terme-roseo-bagno-di-romagna.it.html

### 28. Hotel Balneum
- **id:** `ba6b3f35-94ca-446c-b183-692a56abbb63`
- **source:** onboarding
- **slug:** `hotel-balneum-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Lungo Savio, 17, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-balneum-bagno-di-romagna
- **sito:** http://www.hotelbalneum.it/
- **Google Maps:** https://maps.google.com/?cid=11693998861863988107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-balneum-bagno-di-romagna.it.html

### 29. Hotel delle Terme Santa Agnese
- **id:** `ebee3fe3-d879-47d6-83e7-40b1517d0edc`
- **source:** onboarding
- **slug:** `hotel-delle-terme-santa-agnese-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Fiorentina, 17, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-terme-santa-agnese-bagno-di-romagna
- **sito:** http://www.termesantagnese.it/
- **Google Maps:** https://maps.google.com/?cid=118870336785583959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-terme-santa-agnese-bagno-di-romagna.it.html

### 30. Hotel La Pace
- **id:** `f5341afa-b6cc-4677-8dd3-74485854b776`
- **source:** onboarding
- **slug:** `hotel-la-pace-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Lungo Savio, 4, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-bagno-di-romagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1358401656096477432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-bagno-di-romagna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
