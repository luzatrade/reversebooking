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

## Batch 045 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Della Mimosa
- **id:** `24023fec-b9a6-4b11-876b-36a2d12ebeb6`
- **source:** onboarding
- **slug:** `villa-della-mimosa-alia`
- **città:** Alia
- **indirizzo:** Contrada Bordone, Alia 90021, 90021 Alia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-della-mimosa-alia
- **sito:** http://www.villadellamimosa.it/
- **Google Maps:** https://maps.google.com/?cid=14835333540007928329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-della-mimosa-alia.it.html

### 2. Agriturismo Masseria Castiglione
- **id:** `d8ba2736-9424-4abb-b896-e0291ac9dfbd`
- **source:** onboarding
- **slug:** `agriturismo-masseria-castiglione-aliano`
- **città:** Aliano
- **indirizzo:** 85010 Castiglione PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-castiglione-aliano
- **sito:** https://agriturismo-masseria-castiglione.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=15405826041170395546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-castiglione-aliano.it.html

### 3. Casa dell'Americano
- **id:** `99c8de9f-09ad-429e-af0a-e881e92d876b`
- **source:** onboarding
- **slug:** `casa-dell-americano-aliano`
- **città:** Aliano
- **indirizzo:** Via Martiri D'Ungheria, 6, 75010 Aliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dell-americano-aliano
- **sito:** http://www.casadellamericano.it/
- **Google Maps:** https://maps.google.com/?cid=9520156859073097243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dell-americano-aliano.it.html

### 4. Il Casale dei Calanchi
- **id:** `ec1067ac-5f25-4c90-b8e5-3b92d3221a0b`
- **source:** onboarding
- **slug:** `il-casale-dei-calanchi-aliano`
- **città:** Aliano
- **indirizzo:** Località Pantano, 75010 Aliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-dei-calanchi-aliano
- **sito:** http://www.ilcasaledeicalanchi.it/
- **Google Maps:** https://maps.google.com/?cid=4126577562991333310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-dei-calanchi-aliano.it.html

### 5. Il Paesaggio Lunare - Affittacamere
- **id:** `ed81f319-9425-45c0-9fe0-ceab40f09f7d`
- **source:** onboarding
- **slug:** `il-paesaggio-lunare-affittacamere-aliano`
- **città:** Aliano
- **indirizzo:** Via Sole, 20, 75010 Aliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paesaggio-lunare-affittacamere-aliano
- **sito:** http://www.ilpaesaggiolunare.it/
- **Google Maps:** https://maps.google.com/?cid=9092772350502984239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paesaggio-lunare-affittacamere-aliano.it.html

### 6. La Sterpina
- **id:** `79396c4b-dfb4-4122-aab5-ad393cc4d0c5`
- **source:** onboarding
- **slug:** `la-sterpina-aliano`
- **città:** Aliano
- **indirizzo:** Contrada La Sterpina, snc, 85037 San Brancato PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sterpina-aliano
- **sito:** http://www.lasterpina.com/
- **Google Maps:** https://maps.google.com/?cid=17360916832934079150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sterpina-aliano.it.html

### 7. Palazzo Scelzi
- **id:** `b24f13a0-1090-4da6-ad9f-9ff9a64ae784`
- **source:** onboarding
- **slug:** `palazzo-scelzi-aliano`
- **città:** Aliano
- **indirizzo:** Piazza S. Luigi Gonzaga, 1/A, 75010 Aliano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-scelzi-aliano
- **sito:** https://palazzo-scelzi.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=7011243450266774446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-scelzi-aliano.it.html

### 8. B&B Casa Fiorita
- **id:** `c6494469-fac1-4924-a040-ebb0894e2c5c`
- **source:** onboarding
- **slug:** `b-b-casa-fiorita-alice-bel-colle`
- **città:** Alice Bel Colle
- **indirizzo:** Str. Moirano, 244, 15011 Ghiazza AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-fiorita-alice-bel-colle
- **sito:** https://timothylovestotravel.com/b-amp-b-casa-fiorita-acqui-terme-italy
- **Google Maps:** https://maps.google.com/?cid=11820733720293155992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-fiorita-alice-bel-colle.it.html

### 9. Hotel Belvedere
- **id:** `a262f152-b285-46f3-818b-f1558e151c1b`
- **source:** onboarding
- **slug:** `hotel-belvedere-alice-bel-colle`
- **città:** Alice Bel Colle
- **indirizzo:** Piazza Guacchione, 15010 Alice Bel Colle AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-alice-bel-colle
- **sito:** http://www.belvederealice.it/
- **Google Maps:** https://maps.google.com/?cid=13710134272293978135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-alice-bel-colle.it.html

### 10. Laficaia
- **id:** `c1ddf4b7-870b-4904-b0f4-eedb3141bb43`
- **source:** onboarding
- **slug:** `laficaia-alice-bel-colle`
- **città:** Alice Bel Colle
- **indirizzo:** Via San Michele, 41, 14046 Casalotto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laficaia-alice-bel-colle
- **sito:** http://www.laficaia.wine/
- **Google Maps:** https://maps.google.com/?cid=4324065159984969773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laficaia-alice-bel-colle.it.html

### 11. B&B Le Orchidee
- **id:** `39600d13-d45f-4169-901d-154fb09939d6`
- **source:** onboarding
- **slug:** `b-b-le-orchidee-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Via Santhià, 14, 13040 Madonna VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-orchidee-alice-castello
- **sito:** https://amalfit.cyou/orchidee-hostal-f0i5lo
- **Google Maps:** https://maps.google.com/?cid=8673993095631204677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-orchidee-alice-castello.it.html

### 12. BOSQUEY RANCH - Maneggio e Bed & Breakfast - Biella Vercelli Piemonte
- **id:** `8a83ea40-fedf-4a11-ad4e-47607b23c6bf`
- **source:** onboarding
- **slug:** `bosquey-ranch-maneggio-e-bed-breakfast-biella-ve-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Via Selva, 22, 13040 Alice Castello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosquey-ranch-maneggio-e-bed-breakfast-biella-ve-alice-castello
- **sito:** https://www.instagram.com/bosqueyranch/
- **Google Maps:** https://maps.google.com/?cid=2868025370887518253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosquey-ranch-maneggio-e-bed-breakfast-biella-ve-alice-castello.it.html

### 13. Fattoria delle Rose - Società Semplice Agricola
- **id:** `a669991e-7458-4dc3-82f9-f79c35c30b4d`
- **source:** onboarding
- **slug:** `fattoria-delle-rose-societa-semplice-agricola-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Cascina Emilia, Via Dante Alighieri, 61, 13885 Vigellio BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-delle-rose-societa-semplice-agricola-alice-castello
- **sito:** http://www.fattoriadellerose.com/
- **Google Maps:** https://maps.google.com/?cid=2417630234660161129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-delle-rose-societa-semplice-agricola-alice-castello.it.html

### 14. Hotel Ristorante La Torretta
- **id:** `e95d2023-45b1-4144-b2d6-6b22829f153f`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-torretta-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Via Livorno Ferraris, 1, 13041 Bianzè VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-torretta-alice-castello
- **sito:** https://www.hotelristorantelatorretta.com/
- **Google Maps:** https://maps.google.com/?cid=2247077720741739441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-torretta-alice-castello.it.html

### 15. Piscina San Lorenzo
- **id:** `27b0c0a3-9938-4255-bf20-4e370db6af0e`
- **source:** onboarding
- **slug:** `piscina-san-lorenzo-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Corso XXV aprile, 52, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piscina-san-lorenzo-alice-castello
- **sito:** https://www.piscinasanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=8909812195533244111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piscina-san-lorenzo-alice-castello.it.html

### 16. Riders
- **id:** `5da43453-deeb-44e2-a880-c4c7fb62faea`
- **source:** onboarding
- **slug:** `riders-alice-castello`
- **città:** Alice Castello
- **indirizzo:** Via Santhià, 24, 13040 Alice Castello VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riders-alice-castello
- **sito:** https://beb.it/riders
- **Google Maps:** https://maps.google.com/?cid=2396212112419666689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riders-alice-castello.it.html

### 17. RAJA ROOMS
- **id:** `2e0694f8-aff4-4968-94e5-b778fb6c30d6`
- **source:** onboarding
- **slug:** `raja-rooms-alife`
- **città:** Alife
- **indirizzo:** Viale Caduti Sul Lavoro, 86, 81011 Alife CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/raja-rooms-alife
- **sito:** https://staycentral.eu/raja-rooms-alife/
- **Google Maps:** https://maps.google.com/?cid=1103292132362050011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/raja-rooms-alife.it.html

### 18. Vernelle Country Resort
- **id:** `69a793e4-86c4-4467-88b4-4192576de356`
- **source:** onboarding
- **slug:** `vernelle-country-resort-alife`
- **città:** Alife
- **indirizzo:** Via Mulino Vernelle, 81011 Zona Industriale, Alife CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vernelle-country-resort-alife
- **sito:** http://www.vernelle.it/
- **Google Maps:** https://maps.google.com/?cid=2969296272785707010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vernelle-country-resort-alife.it.html

### 19. B&B Ottolune Accomodations
- **id:** `64dbbf0c-d667-4ac7-80ed-e84b3ff99ec8`
- **source:** onboarding
- **slug:** `b-b-ottolune-accomodations-aliminusa`
- **città:** Aliminusa
- **indirizzo:** Via Salvatore Cipolla, 60, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ottolune-accomodations-aliminusa
- **sito:** https://www.ottoluneaccomodations.it/
- **Google Maps:** https://maps.google.com/?cid=3430607103013181846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ottolune-accomodations-aliminusa.it.html

### 20. Belvedere Rent Rooms
- **id:** `c3ef6053-b571-48de-8039-8b1e139dcd15`
- **source:** onboarding
- **slug:** `belvedere-rent-rooms-aliminusa`
- **città:** Aliminusa
- **indirizzo:** Via Imera, 4, 90010 Campofelice di Roccella PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-rent-rooms-aliminusa
- **sito:** http://www.belvederecampofelice.it/
- **Google Maps:** https://maps.google.com/?cid=12643308165257338183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-rent-rooms-aliminusa.it.html

### 21. Albergo B&B Astor
- **id:** `c362345f-1dab-4d32-9a2a-c96d05ebe546`
- **source:** onboarding
- **slug:** `albergo-b-b-astor-alleghe`
- **città:** Alleghe
- **indirizzo:** Corso Venezia, 17, 32022 Alleghe BL, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-b-b-astor-alleghe
- **sito:** http://www.albergoastoralleghe.it/
- **Google Maps:** https://maps.google.com/?cid=184429021440078884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-b-b-astor-alleghe.it.html

### 22. Hotel Adriana
- **id:** `5eb59782-6ec2-4de7-83f1-65581c4492ce`
- **source:** onboarding
- **slug:** `hotel-adriana-alleghe`
- **città:** Alleghe
- **indirizzo:** Corso Venezia, 20, 32022 Masaré BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adriana-alleghe
- **sito:** http://www.hoteladriana.com/
- **Google Maps:** https://maps.google.com/?cid=10054174925000171215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adriana-alleghe.it.html

### 23. Hotel Alle Alpi
- **id:** `3cf9dda9-25ee-46c6-babe-99b28b8c772c`
- **source:** onboarding
- **slug:** `hotel-alle-alpi-alleghe`
- **città:** Alleghe
- **indirizzo:** Piazza Kennedy, 26, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alle-alpi-alleghe
- **sito:** http://www.allealpihotel.com/
- **Google Maps:** https://maps.google.com/?cid=2010975325556885024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alle-alpi-alleghe.it.html

### 24. Hotel Alpenrose
- **id:** `6312530b-3d60-4439-a9fb-46324b632fa0`
- **source:** onboarding
- **slug:** `hotel-alpenrose-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Coldai, 85, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpenrose-alleghe
- **sito:** http://www.hotelalpenrosedolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=13308094278428263317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpenrose-alleghe.it.html

### 25. Hotel Centrale
- **id:** `63b9af96-5973-478f-8fe2-0569ee551b02`
- **source:** onboarding
- **slug:** `hotel-centrale-alleghe`
- **città:** Alleghe
- **indirizzo:** Piazza Kennedy, 1, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-alleghe
- **sito:** https://hotelcentralealleghe.com/
- **Google Maps:** https://maps.google.com/?cid=8033555785998753094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-alleghe.it.html

### 26. Hotel Ciclamino
- **id:** `131e0d65-4e42-4600-88d5-2d8e35280154`
- **source:** onboarding
- **slug:** `hotel-ciclamino-alleghe`
- **città:** Alleghe
- **indirizzo:** Corso Trieste, 8, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ciclamino-alleghe
- **sito:** https://hotel-ciclamino.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=2474719555576518249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ciclamino-alleghe.it.html

### 27. Hotel La Maison Wellness & SPA
- **id:** `4f0c75c7-e353-4e59-91e8-2b17352c0022`
- **source:** onboarding
- **slug:** `hotel-la-maison-wellness-spa-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Masarè, 58, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-maison-wellness-spa-alleghe
- **sito:** http://www.hotellamaison.it/
- **Google Maps:** https://maps.google.com/?cid=9084265944676224895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-maison-wellness-spa-alleghe.it.html

### 28. Hotel Maè e Residence Panorama
- **id:** `e149fac3-481e-4e43-baa6-55ce500c4a3a`
- **source:** onboarding
- **slug:** `hotel-mae-e-residence-panorama-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Masarei, 3, 32012 Val di Zoldo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mae-e-residence-panorama-alleghe
- **sito:** https://www.residence-panorama.net/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=11378304625402832897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mae-e-residence-panorama-alleghe.it.html

### 29. Hotel Mondeval
- **id:** `f26f038d-57f3-4f97-82c6-3283bf4dd108`
- **source:** onboarding
- **slug:** `hotel-mondeval-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Piz del Corvo, 16, 32020 Santa Fosca BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mondeval-alleghe
- **sito:** http://www.hotelmondeval.it/
- **Google Maps:** https://maps.google.com/?cid=15066342909408625979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mondeval-alleghe.it.html

### 30. Hotel Nigritella
- **id:** `db999e53-8a00-469d-8ff7-c581000a1029`
- **source:** onboarding
- **slug:** `hotel-nigritella-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Santa Fosca, 17, 32020 Selva di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nigritella-alleghe
- **sito:** http://www.hotelnigritella.com/
- **Google Maps:** https://maps.google.com/?cid=2301325797012301776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nigritella-alleghe.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
