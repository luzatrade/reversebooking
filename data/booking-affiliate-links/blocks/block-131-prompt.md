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

## Batch 131 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel il Cavallo
- **id:** `de43ed2a-74ef-44fe-a134-f89fa4c5b9d7`
- **source:** onboarding
- **slug:** `hotel-il-cavallo-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Viale della Repubblica, 7, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-cavallo-barberino-di-mugello
- **sito:** http://www.hotelilcavallo.it/
- **Google Maps:** https://maps.google.com/?cid=13409298083555776299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-cavallo-barberino-di-mugello.it.html

### 2. Il Casale di Santamettole
- **id:** `aa76af40-53a4-4a92-bda8-864bfbe91696`
- **source:** onboarding
- **slug:** `il-casale-di-santamettole-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via di Castello, 9, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-di-santamettole-barberino-di-mugello
- **sito:** https://www.ilcasaledisantamettole.it/
- **Google Maps:** https://maps.google.com/?cid=3219415829551116284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-di-santamettole-barberino-di-mugello.it.html

### 3. Il Marrondindo Bed & Breakfast
- **id:** `87ea1ee6-d5e9-4d88-8462-3821f8243e1e`
- **source:** onboarding
- **slug:** `il-marrondindo-bed-breakfast-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Sant'Agata, 35b, 50031 Galliano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-marrondindo-bed-breakfast-barberino-di-mugello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11454571982547161062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-marrondindo-bed-breakfast-barberino-di-mugello.it.html

### 4. Il Paiolo
- **id:** `e3efa68d-c13c-4cd7-962e-c027111f5c01`
- **source:** onboarding
- **slug:** `il-paiolo-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Cornocchio, 1, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paiolo-barberino-di-mugello
- **sito:** http://www.ilpaioloristorantebedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=8785055655036508681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paiolo-barberino-di-mugello.it.html

### 5. Il Vignolino Home Restaurant - Bed & Breakfast
- **id:** `a0dece9d-3188-4eb4-91a8-61e89e39466d`
- **source:** onboarding
- **slug:** `il-vignolino-home-restaurant-bed-breakfast-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via di Castello, 13, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vignolino-home-restaurant-bed-breakfast-barberino-di-mugello
- **sito:** http://www.vignolinobedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=14033765744816622059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vignolino-home-restaurant-bed-breakfast-barberino-di-mugello.it.html

### 6. Inn Hotel
- **id:** `e0d9bd7f-aa7a-4044-a773-2b815571cdda`
- **source:** onboarding
- **slug:** `inn-hotel-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Enrico Fermi, 4, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inn-hotel-barberino-di-mugello
- **sito:** http://www.innhotel.it/
- **Google Maps:** https://maps.google.com/?cid=17317129439014416717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inn-hotel-barberino-di-mugello.it.html

### 7. La Valle de Medici
- **id:** `f22eb62e-3d5e-4b6d-a0d3-9b7efa737eac`
- **source:** onboarding
- **slug:** `la-valle-de-medici-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via S. Gavino, 57/A, 50031 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-de-medici-barberino-di-mugello
- **sito:** http://lavalledemedici.it/
- **Google Maps:** https://maps.google.com/?cid=14169479645756809759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-de-medici-barberino-di-mugello.it.html

### 8. Selvuccia Lodge
- **id:** `a9515538-086e-401d-8b7c-70bd48302ee8`
- **source:** onboarding
- **slug:** `selvuccia-lodge-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Località Coldaia, 9, 50037 San Piero a Sieve FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/selvuccia-lodge-barberino-di-mugello
- **sito:** https://schifanoia.farm/selvuccia-lodge
- **Google Maps:** https://maps.google.com/?cid=13185083799148842956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/selvuccia-lodge-barberino-di-mugello.it.html

### 9. Villa del lago
- **id:** `7d6890fb-3d01-4876-b497-240303a21ce4`
- **source:** onboarding
- **slug:** `villa-del-lago-barberino-di-mugello`
- **città:** Barberino di Mugello
- **indirizzo:** Via Gastone Nencini, 27, 50037 Barberino di Mugello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-del-lago-barberino-di-mugello
- **sito:** https://petrrecommends.com/villa-del-lago-barberino-di-mugello-italy
- **Google Maps:** https://maps.google.com/?cid=4404675738413770228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-del-lago-barberino-di-mugello.it.html

### 10. Agriturismo Poggio alle Lame
- **id:** `67ee4008-bad6-490b-95ff-9669ba6dd72e`
- **source:** onboarding
- **slug:** `agriturismo-poggio-alle-lame-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Str. delle Lame, 8, 50028 Tavarnelle Val di Pesa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-poggio-alle-lame-barberino-tavarnelle
- **sito:** http://www.poggioallelame.it/
- **Google Maps:** https://maps.google.com/?cid=11089443870294359954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-poggio-alle-lame-barberino-tavarnelle.it.html

### 11. Al Gelso Bianco - Barberino Val d'Elsa
- **id:** `d4c644bb-ecd4-4697-9873-3c07bceca06d`
- **source:** onboarding
- **slug:** `al-gelso-bianco-barberino-val-d-elsa-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Strada di Sant' Appiano, 47, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-gelso-bianco-barberino-val-d-elsa-barberino-tavarnelle
- **sito:** http://www.algelsobianco.it/
- **Google Maps:** https://maps.google.com/?cid=2712600981494559989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-gelso-bianco-barberino-val-d-elsa-barberino-tavarnelle.it.html

### 12. Antica Pieve B&B
- **id:** `a6dd579a-97aa-4bde-9e40-9035d831d651`
- **source:** onboarding
- **slug:** `antica-pieve-b-b-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Str. della Pieve, 1, 50028 Tavarnelle Val di Pesa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-pieve-b-b-barberino-tavarnelle
- **sito:** http://www.anticapieve.net/
- **Google Maps:** https://maps.google.com/?cid=3714869267404386022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-pieve-b-b-barberino-tavarnelle.it.html

### 13. Borgo Petrognano
- **id:** `c49794ca-79d1-41cc-a74f-ebd665e92636`
- **source:** onboarding
- **slug:** `borgo-petrognano-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Strada di Petrognano, 1, 50028 Petrognano FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-petrognano-barberino-tavarnelle
- **sito:** http://www.borgopetrognano.com/
- **Google Maps:** https://maps.google.com/?cid=6578014655073532222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-petrognano-barberino-tavarnelle.it.html

### 14. Chianti Village Morrocco
- **id:** `bc4ef4bb-6ca9-443a-b5ec-787efcf4359e`
- **source:** onboarding
- **slug:** `chianti-village-morrocco-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Str. Morrocco, 36/A, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chianti-village-morrocco-barberino-tavarnelle
- **sito:** https://www.chiantivillage.it/
- **Google Maps:** https://maps.google.com/?cid=7849507360500952419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chianti-village-morrocco-barberino-tavarnelle.it.html

### 15. COMO Castello Del Nero
- **id:** `94e47cc6-c98d-4640-bb1a-00801fe50d7e`
- **source:** onboarding
- **slug:** `como-castello-del-nero-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Str. Spicciano, 7, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-castello-del-nero-barberino-tavarnelle
- **sito:** https://www.comohotels.com/italy/como-castello-del-nero?utm_source=Google&utm_medium=GoogleMyBusiness&utm_campaign=GMBprofile
- **Google Maps:** https://maps.google.com/?cid=15813829824332271095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-castello-del-nero-barberino-tavarnelle.it.html

### 16. Hotel Borgo di Cortefreda
- **id:** `31b86978-480d-4574-8490-4d95cc199726`
- **source:** onboarding
- **slug:** `hotel-borgo-di-cortefreda-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via Roma, 191, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-di-cortefreda-barberino-tavarnelle
- **sito:** https://www.borgodicortefreda.com/
- **Google Maps:** https://maps.google.com/?cid=15614182875362136600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-di-cortefreda-barberino-tavarnelle.it.html

### 17. Hotel Primavera
- **id:** `64393cc1-2fca-4b30-b0a2-480d6ee8bcf4`
- **source:** onboarding
- **slug:** `hotel-primavera-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via della Repubblica, 27, 50028 Barberino Val D'elsa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-primavera-barberino-tavarnelle
- **sito:** http://www.primavera-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=56873453397178290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-primavera-barberino-tavarnelle.it.html

### 18. Hotel Semifonte
- **id:** `c6f5d8da-235a-447e-8212-59a62596f004`
- **source:** onboarding
- **slug:** `hotel-semifonte-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via Pisana, 1 Loc, 50021 Barberino Val D'elsa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-semifonte-barberino-tavarnelle
- **sito:** http://www.semifontehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2605450413939333217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-semifonte-barberino-tavarnelle.it.html

### 19. Il Paretaio
- **id:** `4ea3a900-b019-4699-99bf-dfb3ef4d4bc9`
- **source:** onboarding
- **slug:** `il-paretaio-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via delle Ginestre, 12, 50028 Barberino Val D'elsa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paretaio-barberino-tavarnelle
- **sito:** https://www.ilparetaio.it/
- **Google Maps:** https://maps.google.com/?cid=14447177120477626881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paretaio-barberino-tavarnelle.it.html

### 20. La Locanda di Pietracupa
- **id:** `12623fc0-0458-4a13-bdc8-8479dd7868fb`
- **source:** onboarding
- **slug:** `la-locanda-di-pietracupa-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Strada Pietracupa, 31, 50028 Madonna di Pietracupa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-pietracupa-barberino-tavarnelle
- **sito:** http://www.locandapietracupa.it/
- **Google Maps:** https://maps.google.com/?cid=10745160343636080558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-pietracupa-barberino-tavarnelle.it.html

### 21. Le Terrazze del Chianti bed & breakfast Residenza d'Epoca e di Charme
- **id:** `acd32d06-2e8a-4d34-8744-8b0b58a41b29`
- **source:** onboarding
- **slug:** `le-terrazze-del-chianti-bed-breakfast-residenza-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via del Giglio, 26 San Donato in Poggio - Chianti, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-del-chianti-bed-breakfast-residenza-barberino-tavarnelle
- **sito:** https://www.leterrazzedelchianti.it/
- **Google Maps:** https://maps.google.com/?cid=6403271381651300644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-del-chianti-bed-breakfast-residenza-barberino-tavarnelle.it.html

### 22. Palazzo Malaspina B&B
- **id:** `3bec738a-6b1a-423d-acd7-22ec1d1a8af9`
- **source:** onboarding
- **slug:** `palazzo-malaspina-b-b-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via del Giglio, 35, 50028 San Donato FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-malaspina-b-b-barberino-tavarnelle
- **sito:** http://www.palazzomalaspina.it/
- **Google Maps:** https://maps.google.com/?cid=2850932176919576315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-malaspina-b-b-barberino-tavarnelle.it.html

### 23. Park Hotel Chianti
- **id:** `9c02c61d-9842-42bc-b9a7-f10f9eed5c66`
- **source:** onboarding
- **slug:** `park-hotel-chianti-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via Michelangelo, 5, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-chianti-barberino-tavarnelle
- **sito:** https://www.parkhotelchianti.it/
- **Google Maps:** https://maps.google.com/?cid=14048044989502931022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-chianti-barberino-tavarnelle.it.html

### 24. Relais Badia a Passignano
- **id:** `2267ee77-3def-4929-a95e-81d2c531dd4b`
- **source:** onboarding
- **slug:** `relais-badia-a-passignano-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via Martiri di Pratale, 12, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-badia-a-passignano-barberino-tavarnelle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=663341438107240771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-badia-a-passignano-barberino-tavarnelle.it.html

### 25. Soggiorno L'Italia
- **id:** `0788d152-61b3-42d9-977c-500340bfa4ae`
- **source:** onboarding
- **slug:** `soggiorno-l-italia-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via Roma, 136, 50028 Tavarnelle Val di Pesa FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soggiorno-l-italia-barberino-tavarnelle
- **sito:** http://www.soggiornoitalia.it/
- **Google Maps:** https://maps.google.com/?cid=2144690182455845419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soggiorno-l-italia-barberino-tavarnelle.it.html

### 26. Villa San Filippo | BZAR hotels
- **id:** `c42a8c2b-ba64-4344-9ee9-a29ba0564cd4`
- **source:** onboarding
- **slug:** `villa-san-filippo-bzar-hotels-barberino-tavarnelle`
- **città:** Barberino Tavarnelle
- **indirizzo:** Via delle Ginestre, 6, 50028 Barberino Tavarnelle FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-filippo-bzar-hotels-barberino-tavarnelle
- **sito:** https://villasanfilippo.it/
- **Google Maps:** https://maps.google.com/?cid=4547758460049850607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-filippo-bzar-hotels-barberino-tavarnelle.it.html

### 27. Bresbot B&B
- **id:** `a277d469-87cd-48e6-94e3-8ee622a94a60`
- **source:** onboarding
- **slug:** `bresbot-b-b-barbianello`
- **città:** Barbianello
- **indirizzo:** Via A. Depretis, 254, 27042 Bressana PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bresbot-b-b-barbianello
- **sito:** https://www.bresbotbeb.it/
- **Google Maps:** https://maps.google.com/?cid=7922265133333053049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bresbot-b-b-barbianello.it.html

### 28. Motel 7 Laghi
- **id:** `f4c79fee-f119-4fac-958a-c89d95b2f568`
- **source:** onboarding
- **slug:** `motel-7-laghi-barbianello`
- **città:** Barbianello
- **indirizzo:** Strada Provinciale Bressana - Salice, 2, 27040 Castelletto di Branduzzo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-7-laghi-barbianello
- **sito:** https://motelsettelaghi.eu/
- **Google Maps:** https://maps.google.com/?cid=5249163331823429688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-7-laghi-barbianello.it.html

### 29. Albergo Stern
- **id:** `55f3b1e5-9efd-441d-ac95-f6b38ec47bfc`
- **source:** onboarding
- **slug:** `albergo-stern-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Via Kunter, 1, 39040 Colma BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stern-barbiano-barbian
- **sito:** https://www.kollmannzimmer.com/
- **Google Maps:** https://maps.google.com/?cid=9203729169728835103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stern-barbiano-barbian.it.html

### 30. Frühaufhof apartments
- **id:** `e343c590-1942-433f-ad36-997faef49392`
- **source:** onboarding
- **slug:** `fruhaufhof-apartments-barbiano-barbian`
- **città:** Barbiano/Barbian
- **indirizzo:** Ganderbachstraße, 10, 39040 Barbiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fruhaufhof-apartments-barbiano-barbian
- **sito:** http://www.fruehaufhof.it/
- **Google Maps:** https://maps.google.com/?cid=14672681252365973163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fruhaufhof-apartments-barbiano-barbian.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
