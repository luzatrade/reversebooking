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

## Batch 521 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. il Cortiletto del Borgo
- **id:** `a579406c-64b2-4f41-93e5-45b4a6cc4010`
- **source:** onboarding
- **slug:** `il-cortiletto-del-borgo-pietramontecorvino`
- **città:** Pietramontecorvino
- **indirizzo:** Vico Sauchelli, 71038 Pietramontecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortiletto-del-borgo-pietramontecorvino
- **sito:** https://ilcortilettodelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=15968458448998132463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortiletto-del-borgo-pietramontecorvino.it.html

### 2. La Veranda Fiorita
- **id:** `831fa84d-8a29-4ef3-9664-0b954b8e379f`
- **source:** onboarding
- **slug:** `la-veranda-fiorita-pietramontecorvino`
- **città:** Pietramontecorvino
- **indirizzo:** Via Roma, 17, 71038 Pietramontecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-veranda-fiorita-pietramontecorvino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15872041182100791019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-veranda-fiorita-pietramontecorvino.it.html

### 3. Locanda di Ody
- **id:** `7b512216-694c-42f1-a333-3276f1385918`
- **source:** onboarding
- **slug:** `locanda-di-ody-pietramontecorvino`
- **città:** Pietramontecorvino
- **indirizzo:** Via Roma, 50, 71038 Pietramontecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-ody-pietramontecorvino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6820448362960938942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-ody-pietramontecorvino.it.html

### 4. Vista Normanna
- **id:** `0c57e20c-ba4e-47b3-b203-75ced2f4d21e`
- **source:** onboarding
- **slug:** `vista-normanna-pietramontecorvino`
- **città:** Pietramontecorvino
- **indirizzo:** Via Fares, 23, 71038 Pietramontecorvino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-normanna-pietramontecorvino
- **sito:** https://bebpietramontecorvino.it/
- **Google Maps:** https://maps.google.com/?cid=476977497883393401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-normanna-pietramontecorvino.it.html

### 5. Grand Hostel Calabria
- **id:** `076f7714-3e28-4d43-8afb-c5189070bca2`
- **source:** onboarding
- **slug:** `grand-hostel-calabria-pietrapaola`
- **città:** Pietrapaola
- **indirizzo:** Via Amalfi, 18, 87060 Pietrapaola CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hostel-calabria-pietrapaola
- **sito:** http://www.grandhostelcalabria.com/
- **Google Maps:** https://maps.google.com/?cid=14279084906760546916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hostel-calabria-pietrapaola.it.html

### 6. Hotel Ristorante Pizzeria Costa Azzurra a Pietrapaola
- **id:** `7a04ba83-19ae-4c39-8e81-e4209877f645`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-costa-azzurra-a-pietra-pietrapaola`
- **città:** Pietrapaola
- **indirizzo:** Via Firenze, 87060 Pietrapaola CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-costa-azzurra-a-pietra-pietrapaola
- **sito:** http://www.hotel-costaazzurra.com/
- **Google Maps:** https://maps.google.com/?cid=5738833353923439389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-costa-azzurra-a-pietra-pietrapaola.it.html

### 7. B&b A due passi
- **id:** `9f51c8f3-bd0b-4455-b48f-9e6194386c03`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-accettura`
- **città:** Pietrapertosa
- **indirizzo:** Vico I Michele torraca, 5, 85010 Pietrapertosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-accettura
- **sito:** https://coastit.cyou/due-passi-3imzkg
- **Google Maps:** https://maps.google.com/?cid=6217812453851085253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-accettura.it.html

### 8. La Pietra Verde
- **id:** `0c4b15e1-3654-43a7-a5e6-5526f3716575`
- **source:** onboarding
- **slug:** `la-pietra-verde-pietrapertosa`
- **città:** Pietrapertosa
- **indirizzo:** Vico I Mario Pagano, 5, 85010 Pietrapertosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pietra-verde-pietrapertosa
- **sito:** https://lapietra.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=18377334725454145089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pietra-verde-pietrapertosa.it.html

### 9. lupo
- **id:** `3c594405-d986-4f25-bd77-a7d8285b29a7`
- **source:** onboarding
- **slug:** `lupo-pietrapertosa`
- **città:** Pietrapertosa
- **indirizzo:** Via santa margherita, 1, 85010 Pietrapertosa PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lupo-pietrapertosa
- **sito:** https://lupo.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=7184005272123507684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lupo-pietrapertosa.it.html

### 10. Agriturismo La Fattoria di San Francesco
- **id:** `5ffebf45-7bdd-4ee4-8098-d94acb9bb26c`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-di-san-francesco-pietraperzia`
- **città:** Pietraperzia
- **indirizzo:** Contrada Menta, Snc, 94016 Pietraperzia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-di-san-francesco-pietraperzia
- **sito:** https://www.lafattoriadisanfrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=8517366205839676637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-di-san-francesco-pietraperzia.it.html

### 11. Antico Albergo Italia
- **id:** `36ff2bcc-2d05-408d-9269-d3910bb0c351`
- **source:** onboarding
- **slug:** `antico-albergo-italia-caltanissetta`
- **città:** Pietraperzia
- **indirizzo:** Via Ronchi, 2, 94016 Pietraperzia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-albergo-italia-caltanissetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7831311199064071142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-albergo-italia-caltanissetta.it.html

### 12. Hotel Marconi
- **id:** `ff76a200-099b-4e95-8145-d25bddedf823`
- **source:** onboarding
- **slug:** `hotel-marconi-caltanissetta`
- **città:** Pietraperzia
- **indirizzo:** Via John Fitzgerald Kennedy, 5, 94016 Pietraperzia EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marconi-caltanissetta
- **sito:** http://www.hotelmarconi.sicilia.it/
- **Google Maps:** https://maps.google.com/?cid=8756312433648632424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marconi-caltanissetta.it.html

### 13. Albergo Regina delle Alpi
- **id:** `bd89ed96-aaca-4551-9ce2-f7b83224590c`
- **source:** onboarding
- **slug:** `albergo-regina-delle-alpi-pietraporzio`
- **città:** Pietraporzio
- **indirizzo:** Via Nazionale, 3, 12010 Pietraporzio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-regina-delle-alpi-pietraporzio
- **sito:** http://lnx.reginadellealpi.com/2017/
- **Google Maps:** https://maps.google.com/?cid=17007463222313443187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-regina-delle-alpi-pietraporzio.it.html

### 14. La Barmo Affittacamere
- **id:** `c9b7a603-9607-4ac7-8325-725d743d1d87`
- **source:** onboarding
- **slug:** `la-barmo-affittacamere-pietraporzio`
- **città:** Pietraporzio
- **indirizzo:** Via Longa, 9, 12010 Pietraporzio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-barmo-affittacamere-pietraporzio
- **sito:** https://la-barmo-affittacamere.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=7476097269333270950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-barmo-affittacamere-pietraporzio.it.html

### 15. Locanda delle Storie
- **id:** `f0fdd993-1aa4-49f6-b8b0-540528b2e302`
- **source:** onboarding
- **slug:** `locanda-delle-storie-pietrarubbia`
- **città:** Pietrarubbia
- **indirizzo:** Via Castello, 10, 61023 Pietrarubbia PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-delle-storie-pietrarubbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6785526865635233960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-delle-storie-pietrarubbia.it.html

### 16. Ristorante Hotel Urciuolo
- **id:** `4f7735bf-ce9a-4eb6-b80d-840683f2299c`
- **source:** onboarding
- **slug:** `ristorante-hotel-urciuolo-pietrastornina`
- **città:** Pietrastornina
- **indirizzo:** Via Due Strade, 1, 83015 Pietrastornina AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-urciuolo-pietrastornina
- **sito:** http://www.ristorantehotelurciuolo.it/
- **Google Maps:** https://maps.google.com/?cid=11556348147266419754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-urciuolo-pietrastornina.it.html

### 17. La Caveja
- **id:** `28856e4e-45b1-42f3-a248-e569dbe7774d`
- **source:** onboarding
- **slug:** `la-caveja-pietravairano`
- **città:** Pietravairano
- **indirizzo:** Via Santissima Annunziata, 10, 81040 Pietravairano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-caveja-pietravairano
- **sito:** http://lacaveja.com/
- **Google Maps:** https://maps.google.com/?cid=8293208986650682102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-caveja-pietravairano.it.html

### 18. Avalon (Rione Castello)
- **id:** `7b9768a5-e285-405b-9fc2-37d1d0feb73f`
- **source:** onboarding
- **slug:** `avalon-rione-castello-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** santa maria degli angeli, Salita Castello, 22, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/avalon-rione-castello-pietrelcina
- **sito:** https://www.airbnb.it/rooms/1516638954113587722
- **Google Maps:** https://maps.google.com/?cid=8968496523784898716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/avalon-rione-castello-pietrelcina.it.html

### 19. B&B Domus Tua
- **id:** `4f1b7e9a-4d8d-409d-9346-4db4a3b83d50`
- **source:** onboarding
- **slug:** `b-b-domus-tua-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Via S. Giuseppe, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-tua-pietrelcina
- **sito:** https://bb-domus-tua.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=15678156198656720379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-tua-pietrelcina.it.html

### 20. Dimora Forgione B&B
- **id:** `e95a032c-7ba2-40c8-8501-1609f08d4dd9`
- **source:** onboarding
- **slug:** `dimora-forgione-b-b-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Vico Storto Valle, 2-4-6-8, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-forgione-b-b-pietrelcina
- **sito:** http://www.dimoraforgione.it/
- **Google Maps:** https://maps.google.com/?cid=9348490261737167407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-forgione-b-b-pietrelcina.it.html

### 21. Giardini Hurz®
- **id:** `14982e10-56bc-4576-8052-250169347825`
- **source:** onboarding
- **slug:** `giardini-hurz-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Via Piana Romana, 46, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardini-hurz-pietrelcina
- **sito:** https://www.hurz.it/
- **Google Maps:** https://maps.google.com/?cid=4267581721007165326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardini-hurz-pietrelcina.it.html

### 22. Il Fortilizio Di Padre Pio S.A.S. Di Mazza I. & C.
- **id:** `35ae9fd2-6935-464a-912d-c9788adfd8ba`
- **source:** onboarding
- **slug:** `il-fortilizio-di-padre-pio-s-a-s-di-mazza-i-c-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Via Fontana dei Fieri, 113, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fortilizio-di-padre-pio-s-a-s-di-mazza-i-c-pietrelcina
- **sito:** https://il-fortilizio-di-padre-pio-sas-di-mazza.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=15875192358011217146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fortilizio-di-padre-pio-s-a-s-di-mazza-i-c-pietrelcina.it.html

### 23. La Maison Du Pont Relais | Bed and breakfast Hotel Pietrelcina
- **id:** `df62b7bb-859a-4006-8234-a68abb17b453`
- **source:** onboarding
- **slug:** `la-maison-du-pont-relais-bed-and-breakfast-hotel-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Via Paduli, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-du-pont-relais-bed-and-breakfast-hotel-pietrelcina
- **sito:** https://www.lamaisondupont.it/
- **Google Maps:** https://maps.google.com/?cid=14103209742845360252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-du-pont-relais-bed-and-breakfast-hotel-pietrelcina.it.html

### 24. La Vecchia Fattoria Agriturismo - cucina contadina
- **id:** `cf776e2b-e91a-46cb-895d-7581ea30a088`
- **source:** onboarding
- **slug:** `la-vecchia-fattoria-agriturismo-cucina-contadina-calitri`
- **città:** Pietrelcina
- **indirizzo:** Via Piana Romana, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vecchia-fattoria-agriturismo-cucina-contadina-calitri
- **sito:** http://lavecchiafattoriaagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=10913322823777329695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vecchia-fattoria-agriturismo-cucina-contadina-calitri.it.html

### 25. Petra
- **id:** `bce40e3a-d26f-4eab-af9e-43da783be53d`
- **source:** onboarding
- **slug:** `petra-pietrelcina`
- **città:** Pietrelcina
- **indirizzo:** Via nazionale, 32, 82020 Pietrelcina BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petra-pietrelcina
- **sito:** https://www.casavacanzepetra.it/
- **Google Maps:** https://maps.google.com/?cid=17942695105868062999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petra-pietrelcina.it.html

### 26. Agriturismo Castello Beccaria
- **id:** `7675790e-b38d-4ac3-a6e9-38fae1ba88cc`
- **source:** onboarding
- **slug:** `agriturismo-castello-beccaria-alluvioni-piovera`
- **città:** Pieve del Cairo
- **indirizzo:** Piazza Paltineri, 12, 27037 Pieve del Cairo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castello-beccaria-alluvioni-piovera
- **sito:** http://www.castellobeccaria.it/
- **Google Maps:** https://maps.google.com/?cid=2886779744085828826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castello-beccaria-alluvioni-piovera.it.html

### 27. Hotel Elys
- **id:** `d273f51a-436c-4509-8bc9-2c8d1825cdab`
- **source:** onboarding
- **slug:** `hotel-elys-pieve-emanuele`
- **città:** Pieve Emanuele
- **indirizzo:** Via Liguria, 5, 20090 Pieve Emanuele MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elys-pieve-emanuele
- **sito:** http://www.hotelelys.it/
- **Google Maps:** https://maps.google.com/?cid=10178148319604829225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elys-pieve-emanuele.it.html

### 28. Residenze Il Borromeo
- **id:** `63e30420-c50d-4bb4-bb65-5bf2c7cc5342`
- **source:** onboarding
- **slug:** `residenze-il-borromeo-pieve-emanuele`
- **città:** Pieve Emanuele
- **indirizzo:** Via Sardegna, 7, 20072 Pieve Emanuele MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-il-borromeo-pieve-emanuele
- **sito:** https://www.ilborromeo.it/
- **Google Maps:** https://maps.google.com/?cid=7093252230710257975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-il-borromeo-pieve-emanuele.it.html

### 29. Ripamonti Residence & Hotel Milano
- **id:** `2fa53b9f-8403-4eef-9f1f-436540a79823`
- **source:** onboarding
- **slug:** `ripamonti-residence-hotel-milano-bascap`
- **città:** Pieve Emanuele
- **indirizzo:** Via dei Pini, 3, 20072 Pieve Emanuele MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ripamonti-residence-hotel-milano-bascap
- **sito:** http://www.ripamontiresidencehotel.com/
- **Google Maps:** https://maps.google.com/?cid=12485753736879082191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ripamonti-residence-hotel-milano-bascap.it.html

### 30. Agriturismo Cascina Pezzolo
- **id:** `eb659f45-80b3-41a9-83eb-7958788f8372`
- **source:** onboarding
- **slug:** `agriturismo-cascina-pezzolo-pieve-fissiraga`
- **città:** Pieve Fissiraga
- **indirizzo:** Via Pezzolo, 2b, 26854 Pieve Fissiraga LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-pezzolo-pieve-fissiraga
- **sito:** http://www.agriturismopezzolo.it/
- **Google Maps:** https://maps.google.com/?cid=14510726555232387748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-pezzolo-pieve-fissiraga.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
