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

## Batch 629 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Fashion Hotel
- **id:** `b4ceee1f-e4ff-4160-944a-707db28dd54b`
- **source:** onboarding
- **slug:** `fashion-hotel-valmontone`
- **città:** Valmontone
- **indirizzo:** Via della Pace, 1-2, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fashion-hotel-valmontone
- **sito:** https://www.fashion-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=10933840450581439137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fashion-hotel-valmontone.it.html

### 2. Hotel 1000 mt casello A1 autostrada Valmontone un minuto dal parco rainbow magicland -( Hotel Magnolia Valmontone)
- **id:** `89be7aaa-de09-483b-88b3-544989ecb219`
- **source:** onboarding
- **slug:** `hotel-1000-mt-casello-a1-autostrada-valmontone-u-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Aldo Moro, 61, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-1000-mt-casello-a1-autostrada-valmontone-u-valmontone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11102775207299365884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-1000-mt-casello-a1-autostrada-valmontone-u-valmontone.it.html

### 3. Hotel La Quercia
- **id:** `9ad017db-4792-4958-85a1-adaa022caf6c`
- **source:** onboarding
- **slug:** `hotel-la-quercia-valmontone`
- **città:** Valmontone
- **indirizzo:** Via della Pace, Snc, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-quercia-valmontone
- **sito:** https://www.laquerciahotel.it/
- **Google Maps:** https://maps.google.com/?cid=254224994056413225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-quercia-valmontone.it.html

### 4. Le Stanze dei Doria
- **id:** `932bfb98-ca63-4680-92eb-46c19c7a891a`
- **source:** onboarding
- **slug:** `le-stanze-dei-doria-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Molino S. Giovanni, 69/primo e secondo piano, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-dei-doria-valmontone
- **sito:** https://www.lestanzedeidoria.it/
- **Google Maps:** https://maps.google.com/?cid=12979494713723666747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-dei-doria-valmontone.it.html

### 5. Raggio di Luna affittacamere
- **id:** `bf10609a-e1c3-4589-9def-c2417f8171bd`
- **source:** onboarding
- **slug:** `raggio-di-luna-affittacamere-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Casilina, 141, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/raggio-di-luna-affittacamere-valmontone
- **sito:** https://antonialovestotravel.eu/raggio-di-luna-valmontone-italy
- **Google Maps:** https://maps.google.com/?cid=12363708376717626597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/raggio-di-luna-affittacamere-valmontone.it.html

### 6. Albergo Ristorante Michieletto
- **id:** `dd7d5538-d5b4-4d5d-aada-dfd55ba5b653`
- **source:** onboarding
- **slug:** `albergo-ristorante-michieletto-valmorea`
- **città:** Valmorea
- **indirizzo:** Via Roma, 1312, 22070 Valmorea CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-michieletto-valmorea
- **sito:** http://www.albergomichieletto.eu/
- **Google Maps:** https://maps.google.com/?cid=17204384577862217177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-michieletto-valmorea.it.html

### 7. B&B Ca' d'Andrea
- **id:** `06526fa4-21c6-4b0b-844c-9b7bd516006b`
- **source:** onboarding
- **slug:** `b-b-ca-d-andrea-valmozzola`
- **città:** Valmozzola
- **indirizzo:** Via Provinciale, 48, 43050 Valmozzola PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-d-andrea-valmozzola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5086775312629474506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-d-andrea-valmozzola.it.html

### 8. La Bonauda Affittacamere
- **id:** `f8c59bd0-b182-4ec2-8311-d2068c0191ef`
- **source:** onboarding
- **slug:** `la-bonauda-affittacamere-valperga`
- **città:** Valperga
- **indirizzo:** Frazione Gallenca, 98, 10087 Valperga TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bonauda-affittacamere-valperga
- **sito:** https://labonauda.it/
- **Google Maps:** https://maps.google.com/?cid=6700196887878389935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bonauda-affittacamere-valperga.it.html

### 9. Albergo Stella d'Italia
- **id:** `75bff09a-72fa-4576-97ba-1ab4a361fa8d`
- **source:** onboarding
- **slug:** `albergo-stella-d-italia-valsolda`
- **città:** Valsolda
- **indirizzo:** P.za Roma, 1, 22010 Valsolda CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-d-italia-valsolda
- **sito:** http://www.stelladitalia.com/
- **Google Maps:** https://maps.google.com/?cid=332130991382692685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-d-italia-valsolda.it.html

### 10. Albergo Ristorante Pizzo Tre Signori
- **id:** `e98d1fdb-71ec-4d14-ac9e-6bd351af7cf8`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzo-tre-signori-valtorta`
- **città:** Valtorta
- **indirizzo:** Via Comm Pietro Busi, 25, 24010 Valtorta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzo-tre-signori-valtorta
- **sito:** https://www.albergotresignori.it/
- **Google Maps:** https://maps.google.com/?cid=14695032960404445836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzo-tre-signori-valtorta.it.html

### 11. Bed & Breakfast Miraville
- **id:** `2691eccc-e55c-4fb6-b298-e7aca6a8340e`
- **source:** onboarding
- **slug:** `bed-breakfast-miraville-valva`
- **città:** Valva
- **indirizzo:** Corso Umberto I, 84020 Valva SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-miraville-valva
- **sito:** https://www.booking.com/Share-iZi1uN
- **Google Maps:** https://maps.google.com/?cid=17891333051428167710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-miraville-valva.it.html

### 12. La Bottega del Falegname
- **id:** `abbacf68-c693-4d05-be18-91903463789c`
- **source:** onboarding
- **slug:** `la-bottega-del-falegname-bellinzago-novarese`
- **città:** Vanzaghello
- **indirizzo:** Via Repubblica, 20, 20020 Vanzaghello MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bottega-del-falegname-bellinzago-novarese
- **sito:** http://affittacamerevanzaghello.it/
- **Google Maps:** https://maps.google.com/?cid=6625818326340184624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bottega-del-falegname-bellinzago-novarese.it.html

### 13. Bigatt B&B
- **id:** `5e03d416-14cc-4dd1-9e24-ac0121ae0f26`
- **source:** onboarding
- **slug:** `bigatt-b-b-caponago`
- **città:** Vanzago
- **indirizzo:** Via S. G. Bosco, 7, 20043 Vanzago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bigatt-b-b-caponago
- **sito:** http://bigatt.com/
- **Google Maps:** https://maps.google.com/?cid=9832312878082804582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bigatt-b-b-caponago.it.html

### 14. A CASA DI TERRY
- **id:** `9f0db8fe-928c-47d5-b4de-ee645046a009`
- **source:** onboarding
- **slug:** `a-casa-di-terry-canonica-d-adda`
- **città:** Vaprio d'Adda
- **indirizzo:** Via Campo Roseo, 2, 20069 Vaprio d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-terry-canonica-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8559774609097765644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-terry-canonica-d-adda.it.html

### 15. B&B La finestra sul fiume
- **id:** `420d09f2-5365-4bc4-92c5-370db2d0e4b9`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sul-fiume-canonica-d-adda`
- **città:** Vaprio d'Adda
- **indirizzo:** Vicolo Antonio Pizzagalli, 26, 20069 Vaprio d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sul-fiume-canonica-d-adda
- **sito:** https://www.booking.com/hotel/it/b-amp-b-quot-la-finestra-sul-fiume-quot.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=7006967335585623539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sul-fiume-canonica-d-adda.it.html

### 16. B&B Mirna
- **id:** `9e512470-f635-435d-be27-9343388a9b27`
- **source:** onboarding
- **slug:** `b-b-mirna-canonica-d-adda`
- **città:** Vaprio d'Adda
- **indirizzo:** Via Antonio Motta, 5, 20069 Vaprio d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mirna-canonica-d-adda
- **sito:** https://b-b-mirna.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=9801637697709882578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mirna-canonica-d-adda.it.html

### 17. Country Hotel Castelbarco
- **id:** `cbd20727-0743-42b6-97c2-13509062815d`
- **source:** onboarding
- **slug:** `country-hotel-castelbarco-arcene`
- **città:** Vaprio d'Adda
- **indirizzo:** Via Concesa, 20069 Vaprio d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-castelbarco-arcene
- **sito:** http://www.countryhotelcastelbarco.it/
- **Google Maps:** https://maps.google.com/?cid=13897965288215434523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-castelbarco-arcene.it.html

### 18. La casa di Amos
- **id:** `fad421b6-91f6-46e4-b5e5-eab75af221db`
- **source:** onboarding
- **slug:** `la-casa-di-amos-vaprio-d-adda`
- **città:** Vaprio d'Adda
- **indirizzo:** Via XX Settembre, 19, 20069 Vaprio d'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-amos-vaprio-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1859214971651538772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-amos-vaprio-d-adda.it.html

### 19. Albergo Italia
- **id:** `bc0940ea-1b2d-4878-926c-3a04f321b529`
- **source:** onboarding
- **slug:** `albergo-italia-ailoche`
- **città:** Varallo
- **indirizzo:** Corso Roma, 6, 13019 Varallo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-ailoche
- **sito:** http://www.albergoitalia.net/
- **Google Maps:** https://maps.google.com/?cid=4399910898144176883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-ailoche.it.html

### 20. Albergo Ristorante Sacro Monte
- **id:** `3b4a6424-5a3a-48d0-8d4f-a8302303c834`
- **source:** onboarding
- **slug:** `albergo-ristorante-sacro-monte-varallo`
- **città:** Varallo
- **indirizzo:** Località, Via Sacro Monte, 14, 13019 Varallo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sacro-monte-varallo
- **sito:** https://www.albergosacromonte.it/
- **Google Maps:** https://maps.google.com/?cid=14765308519963465631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sacro-monte-varallo.it.html

### 21. B&B Al Vicolo del Gallo
- **id:** `b36caee8-7a9e-4f18-b9ec-a24729d46aa8`
- **source:** onboarding
- **slug:** `b-b-al-vicolo-del-gallo-varallo`
- **città:** Varallo
- **indirizzo:** Vicolo del gallo, 5, 13019 Varallo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vicolo-del-gallo-varallo
- **sito:** http://www.alvicolodelgallo.com/
- **Google Maps:** https://maps.google.com/?cid=9076822326349942929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vicolo-del-gallo-varallo.it.html

### 22. B&B LA BAITA DELLE COCCINELLE
- **id:** `e7380d36-da6a-487b-a80f-bc22fa4c2019`
- **source:** onboarding
- **slug:** `b-b-la-baita-delle-coccinelle-varallo`
- **città:** Varallo
- **indirizzo:** Localita Roncaglio, 13019 Varallo VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-baita-delle-coccinelle-varallo
- **sito:** http://www.labaitadellecoccinelle.it/
- **Google Maps:** https://maps.google.com/?cid=7187933179595532764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-baita-delle-coccinelle-varallo.it.html

### 23. Hotel Ristorante La Perla
- **id:** `25ae1dd8-5118-4fbe-a437-fbfeae996025`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-perla-varallo-pombia`
- **città:** Varallo Pombia
- **indirizzo:** Via Sottomonte, 4, 28040 Varallo Pombia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-perla-varallo-pombia
- **sito:** https://www.hotelristorantelaperla.it/it/hotel-ristorante-4-stelle-varallo-pombia/hotel
- **Google Maps:** https://maps.google.com/?cid=10498614080487119575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-perla-varallo-pombia.it.html

### 24. Maple House
- **id:** `bfaac101-a41b-49a7-9e0e-b8fdbbefa3af`
- **source:** onboarding
- **slug:** `maple-house-varallo-pombia`
- **città:** Varallo Pombia
- **indirizzo:** Via Sottoronco, 29a, 28040 Varallo Pombia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maple-house-varallo-pombia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9182029058896055633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maple-house-varallo-pombia.it.html

### 25. Hotel Villa Borghi
- **id:** `f9075972-4d4f-4329-9f4e-62fe1e52ab96`
- **source:** onboarding
- **slug:** `hotel-villa-borghi-varano-borghi`
- **città:** Varano Borghi
- **indirizzo:** Piazza Borghi, 1, 21020 Varano Borghi VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-borghi-varano-borghi
- **sito:** http://www.hotelvillaborghi.it/
- **Google Maps:** https://maps.google.com/?cid=7398720648444514263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-borghi-varano-borghi.it.html

### 26. Agriturismo Incantesimo del Lago Salto
- **id:** `e1010921-9b64-45cd-94b6-46076025455c`
- **source:** onboarding
- **slug:** `agriturismo-incantesimo-del-lago-salto-arsoli`
- **città:** Varco Sabino
- **indirizzo:** Strada provinciale 27 Km 1, 02020 Varco Sabino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-incantesimo-del-lago-salto-arsoli
- **sito:** https://agriturismo-incantesimo-del-lago-salto.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4691293671699660015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-incantesimo-del-lago-salto-arsoli.it.html

### 27. Agriturismo la Ferrera
- **id:** `143bdcad-fcab-4cad-9ea4-ab28043524b1`
- **source:** onboarding
- **slug:** `agriturismo-la-ferrera-arsoli`
- **città:** Varco Sabino
- **indirizzo:** Via Giovanni Xxiii,, 02020 Varco Sabino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ferrera-arsoli
- **sito:** http://www.laferrera.it/
- **Google Maps:** https://maps.google.com/?cid=10629167284094413935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ferrera-arsoli.it.html

### 28. B&B Giulia
- **id:** `6e35a642-29db-4c11-ab1b-819bd66d38fc`
- **source:** onboarding
- **slug:** `b-b-giulia-varedo`
- **città:** Varedo
- **indirizzo:** Via Monza, 46B, 20814 Varedo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giulia-varedo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10301755351086147177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giulia-varedo.it.html

### 29. Bar Hotel Ristorante Golfetto
- **id:** `f2164c07-6847-46fe-a04b-712346cbc6a6`
- **source:** onboarding
- **slug:** `bar-hotel-ristorante-golfetto-varedo`
- **città:** Varedo
- **indirizzo:** Viale Brianza, 106, 20814 Varedo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-hotel-ristorante-golfetto-varedo
- **sito:** http://www.hotelgolfetto.com/
- **Google Maps:** https://maps.google.com/?cid=7290183442847724590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-hotel-ristorante-golfetto-varedo.it.html

### 30. Hotel Victoria
- **id:** `339a137e-037a-4f12-83e7-8c0146c31c32`
- **source:** onboarding
- **slug:** `hotel-victoria-varedo`
- **città:** Varedo
- **indirizzo:** Via Como, 7, 20039 Varedo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-varedo
- **sito:** https://dishabrap.pw/hotel-victoria-zlvnh1g
- **Google Maps:** https://maps.google.com/?cid=6379293603662172344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-varedo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
