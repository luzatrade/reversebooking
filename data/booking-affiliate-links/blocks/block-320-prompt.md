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

## Batch 320 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Euro Hotel
- **id:** `f611acf1-1ba7-485a-9aed-081658620359`
- **source:** onboarding
- **slug:** `euro-hotel-cascina`
- **città:** Cascina
- **indirizzo:** Viale Europa, 6, 56021 Cascina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/euro-hotel-cascina
- **sito:** http://eurohotelpisa.it/
- **Google Maps:** https://maps.google.com/?cid=18045140166849325460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/euro-hotel-cascina.it.html

### 2. L' Angolo Verde - Bed & Breakfast
- **id:** `02593831-b760-4cfb-81e8-856a57804ccc`
- **source:** onboarding
- **slug:** `l-angolo-verde-bed-breakfast-cascina`
- **città:** Cascina
- **indirizzo:** Via Piastroni, 56, 56021 Cascina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angolo-verde-bed-breakfast-cascina
- **sito:** http://www.langoloverde.pisa.it/
- **Google Maps:** https://maps.google.com/?cid=11686853752821995433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angolo-verde-bed-breakfast-cascina.it.html

### 3. L'artè
- **id:** `c36d5f51-a651-4b8e-bb31-bb14b3e92518`
- **source:** onboarding
- **slug:** `l-arte-cascina`
- **città:** Cascina
- **indirizzo:** Via Tosco Romagnola, 1047, 56021 Cascina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-arte-cascina
- **sito:** http://www.beblarte.it/
- **Google Maps:** https://maps.google.com/?cid=17270416013206391579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-arte-cascina.it.html

### 4. La Casa di Jo
- **id:** `c63860e0-31a2-4cae-9910-5593676b4d57`
- **source:** onboarding
- **slug:** `la-casa-di-jo-cascina`
- **città:** Cascina
- **indirizzo:** Via Giulio Pastore, 31, 56023 Cascina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-jo-cascina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9381712180607008811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-jo-cascina.it.html

### 5. Villa Maya
- **id:** `351e625c-5473-434f-a7d2-719674e2f494`
- **source:** onboarding
- **slug:** `villa-maya-cascina`
- **città:** Cascina
- **indirizzo:** Via Piccina, 14, 56021 Cascina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maya-cascina
- **sito:** https://www.villamaya.it/
- **Google Maps:** https://maps.google.com/?cid=5786238738051849340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maya-cascina.it.html

### 6. In-Famiglia
- **id:** `5117e697-4838-4ee1-9069-3767c9481589`
- **source:** onboarding
- **slug:** `in-famiglia-cascinette-d-ivrea`
- **città:** Cascinette d'Ivrea
- **indirizzo:** Via Chiaverano, 16, 10010 Cascinette d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-famiglia-cascinette-d-ivrea
- **sito:** https://recommendedbypeter.com/in-famiglia-cascinette-d-39-ivrea-italy
- **Google Maps:** https://maps.google.com/?cid=153453283051179280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-famiglia-cascinette-d-ivrea.it.html

### 7. Hotel Motel K Suite a Tema & Wellness
- **id:** `66833f3f-a328-45f6-8e0c-7d77f051b23b`
- **source:** onboarding
- **slug:** `hotel-motel-k-suite-a-tema-wellness-alzano-scrivia`
- **città:** Casei Gerola
- **indirizzo:** Via Valloni, 8, 27050 Casei Gerola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-k-suite-a-tema-wellness-alzano-scrivia
- **sito:** https://www.motelk.com/
- **Google Maps:** https://maps.google.com/?cid=6106533677782646591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-k-suite-a-tema-wellness-alzano-scrivia.it.html

### 8. Hotel Ristorante Bellinzona
- **id:** `40488abb-6656-4aa8-b20e-95c4e6347970`
- **source:** onboarding
- **slug:** `hotel-ristorante-bellinzona-alzano-scrivia`
- **città:** Casei Gerola
- **indirizzo:** Via G. Mazzini, 71, 27050 Casei Gerola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bellinzona-alzano-scrivia
- **sito:** http://www.hotelbellinzona.it/
- **Google Maps:** https://maps.google.com/?cid=8091432394098177079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bellinzona-alzano-scrivia.it.html

### 9. Agriturismo Le Giare
- **id:** `00a8383f-f20f-43dd-afd7-7ca8cbccdf4e`
- **source:** onboarding
- **slug:** `agriturismo-le-giare-casella`
- **città:** Casella
- **indirizzo:** Via Carpeneli, 17, 16015 Casella GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-giare-casella
- **sito:** http://agriturismo-le-giare.org.es/
- **Google Maps:** https://maps.google.com/?cid=14971179006618272875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-giare-casella.it.html

### 10. B&B e Home Restaurant Crocevia del Sale
- **id:** `14dca59f-ce56-4f5b-9f6f-a9ab802d9378`
- **source:** onboarding
- **slug:** `b-b-e-home-restaurant-crocevia-del-sale-casella`
- **città:** Casella
- **indirizzo:** Via Crocefieschi, 9, 16015 Casella GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-home-restaurant-crocevia-del-sale-casella
- **sito:** http://www.croceviadelsale.it/
- **Google Maps:** https://maps.google.com/?cid=17276862824186570667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-home-restaurant-crocevia-del-sale-casella.it.html

### 11. B&B L'Angolo Divino
- **id:** `0275be4f-4664-4202-92eb-b746fb4c65d8`
- **source:** onboarding
- **slug:** `b-b-l-angolo-divino-cabella-ligure`
- **città:** Casella
- **indirizzo:** Via Liggia, 8, 16015 Casella GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-angolo-divino-cabella-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4913879772795562477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-angolo-divino-cabella-ligure.it.html

### 12. B&B Caselle Cascina Della Rocca
- **id:** `8f49e5a7-c862-4310-aff2-c38c1b53f5ad`
- **source:** onboarding
- **slug:** `b-b-caselle-cascina-della-rocca-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via del Lazzaretto, 10, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caselle-cascina-della-rocca-caselle-torinese
- **sito:** https://www.facebook.com/profile.php?id=61564478357244
- **Google Maps:** https://maps.google.com/?cid=2339287116373716820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caselle-cascina-della-rocca-caselle-torinese.it.html

### 13. B&B La Bilancia
- **id:** `0cfff4dd-f94f-4797-b086-896b1291a1ab`
- **source:** onboarding
- **slug:** `b-b-la-bilancia-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via Vernone, 20/D, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-bilancia-caselle-torinese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7391951462015567354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-bilancia-caselle-torinese.it.html

### 14. Hotel Niagara
- **id:** `518a2d70-0189-4c1b-8286-da69d115c3b9`
- **source:** onboarding
- **slug:** `hotel-niagara-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via Carlo, Via C. Cravero, 70, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-niagara-caselle-torinese
- **sito:** http://hotel-niagara.com.es/
- **Google Maps:** https://maps.google.com/?cid=8014002943210314138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-niagara-caselle-torinese.it.html

### 15. Hotel Ristorante Ruatta
- **id:** `804220e4-e7a5-457b-b881-df8133ba58f8`
- **source:** onboarding
- **slug:** `hotel-ristorante-ruatta-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** via Devietti Goggia 80, Malanghero, San Maurizio Canavese - Caselle, 10077 Malanghero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ruatta-caselle-torinese
- **sito:** https://www.ruatta.it/
- **Google Maps:** https://maps.google.com/?cid=8153008274063343885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ruatta-caselle-torinese.it.html

### 16. Il Sole caselle apartment B&B Bed & Breakfast
- **id:** `8342b690-001f-4bfa-be3e-33d730ce7f38`
- **source:** onboarding
- **slug:** `il-sole-caselle-apartment-b-b-bed-breakfast-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via alle Fabbriche, 66, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sole-caselle-apartment-b-b-bed-breakfast-caselle-torinese
- **sito:** https://instagram.com/il_sole_caselle_apartment?igshid=OGQ5ZDc2ODk2ZA==
- **Google Maps:** https://maps.google.com/?cid=7643161390820432631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sole-caselle-apartment-b-b-bed-breakfast-caselle-torinese.it.html

### 17. Jet Hotel
- **id:** `8a6bce34-8e16-4448-9764-36d135c5a9c8`
- **source:** onboarding
- **slug:** `jet-hotel-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via della Zecca, 9, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jet-hotel-caselle-torinese
- **sito:** http://jet-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=9475847420624833052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jet-hotel-caselle-torinese.it.html

### 18. le Ginestre Bed And Breakfast
- **id:** `0ec6834b-6313-4141-9110-792e7a350c78`
- **source:** onboarding
- **slug:** `le-ginestre-bed-and-breakfast-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via Vietta, 5, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ginestre-bed-and-breakfast-caselle-torinese
- **sito:** https://tomrecommends.eu/le-ginestre-caselle-torinese-italy
- **Google Maps:** https://maps.google.com/?cid=13482226530872512814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ginestre-bed-and-breakfast-caselle-torinese.it.html

### 19. Residence Mirage
- **id:** `48dec313-9f64-4625-91d4-6e2dc3c57b3a`
- **source:** onboarding
- **slug:** `residence-mirage-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via degli Alpini, 1/1/C, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-mirage-caselle-torinese
- **sito:** https://www.residencemiragesas.it/
- **Google Maps:** https://maps.google.com/?cid=947323232899381076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-mirage-caselle-torinese.it.html

### 20. ROSA VERDE
- **id:** `7242d82e-74be-4455-b174-af2e7a835a6c`
- **source:** onboarding
- **slug:** `rosa-verde-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Strada S. Maurizio, 23, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-verde-caselle-torinese
- **sito:** https://rosaverdecaselletorinese.top/
- **Google Maps:** https://maps.google.com/?cid=9484471180297977144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-verde-caselle-torinese.it.html

### 21. Via Ai Portici Suite
- **id:** `594e6c30-5876-4864-a1ab-6d9ad079c8ca`
- **source:** onboarding
- **slug:** `via-ai-portici-suite-caselle-torinese`
- **città:** Caselle Torinese
- **indirizzo:** Via Gibellini, 87, 10072 Caselle Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-ai-portici-suite-caselle-torinese
- **sito:** https://www.porticisuite.it/
- **Google Maps:** https://maps.google.com/?cid=10523746235411019502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-ai-portici-suite-caselle-torinese.it.html

### 22. Afrodite Guest House
- **id:** `78886fe0-8eaa-4380-9ea3-e5326be552e6`
- **source:** onboarding
- **slug:** `afrodite-guest-house-caserta`
- **città:** Caserta
- **indirizzo:** Corso Pietro Giannone, 132, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/afrodite-guest-house-caserta
- **sito:** http://www.afroditeguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=18161295123608220595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/afrodite-guest-house-caserta.it.html

### 23. Artistic Charming House
- **id:** `cc8b01ad-9b29-499c-9ca7-c63c74323d5e`
- **source:** onboarding
- **slug:** `artistic-charming-house-caserta`
- **città:** Caserta
- **indirizzo:** Corso Trieste, 11, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artistic-charming-house-caserta
- **sito:** http://www.artisticcharminghouse.com/
- **Google Maps:** https://maps.google.com/?cid=11674671611845662192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artistic-charming-house-caserta.it.html

### 24. B & B a Casa di Adele
- **id:** `46d1863d-1318-4f40-a9eb-358f0e7ce574`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-adele-caserta`
- **città:** Caserta
- **indirizzo:** Viale Alberto Beneduce, 11, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-adele-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3424721892943297589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-adele-caserta.it.html

### 25. B&b 4th Floor Caserta
- **id:** `0964c62d-ce4f-433f-9362-5ec62ba5dc28`
- **source:** onboarding
- **slug:** `b-b-4th-floor-caserta-caserta`
- **città:** Caserta
- **indirizzo:** Via Cesare Battisti, 109, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-4th-floor-caserta-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14998186229423184131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-4th-floor-caserta-caserta.it.html

### 26. B&B La Reggia
- **id:** `37d4d1cc-c767-49a8-939d-a3f69311462e`
- **source:** onboarding
- **slug:** `b-b-la-reggia-caserta`
- **città:** Caserta
- **indirizzo:** Via Gaetano Salvemini, 27, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-reggia-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9084529626382461205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-reggia-caserta.it.html

### 27. B&B Roof Garden House
- **id:** `a1c85367-a219-48c7-8dcf-486ea9e80689`
- **source:** onboarding
- **slug:** `b-b-roof-garden-house-caserta`
- **città:** Caserta
- **indirizzo:** Corso Trieste, 19, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-roof-garden-house-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12858829287548247279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-roof-garden-house-caserta.it.html

### 28. B&B Tartaglione
- **id:** `a5d372da-58de-4a56-b803-9e77df891def`
- **source:** onboarding
- **slug:** `b-b-tartaglione-caserta`
- **città:** Caserta
- **indirizzo:** Via Giulio Antonio Acquaviva, 36, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tartaglione-caserta
- **sito:** https://roomconnecter.eu/bnb-tartaglione-caserta
- **Google Maps:** https://maps.google.com/?cid=4958262093139341521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tartaglione-caserta.it.html

### 29. B&b Terrazza Filangiò
- **id:** `d3639d66-93c7-4b7b-85b2-39c1496784cf`
- **source:** onboarding
- **slug:** `b-b-terrazza-filangio-caserta`
- **città:** Caserta
- **indirizzo:** Via Roma, 162, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terrazza-filangio-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5348440163936400104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terrazza-filangio-caserta.it.html

### 30. B&B Vanvitelli
- **id:** `50d9c1d3-0b51-4ebe-b722-c9d39e342291`
- **source:** onboarding
- **slug:** `b-b-vanvitelli-caserta`
- **città:** Caserta
- **indirizzo:** Via Alessandro de Franciscis, 50, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vanvitelli-caserta
- **sito:** https://www.bbvanvitelli.it/
- **Google Maps:** https://maps.google.com/?cid=1261781835557235713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vanvitelli-caserta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
