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

## Batch 656 / 656 (23 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residenze del Borgo
- **id:** `e5d2de8d-15ad-42e1-b690-ca29d18a6f80`
- **source:** onboarding
- **slug:** `residenze-del-borgo-alta-val-tidone`
- **città:** Zavattarello
- **indirizzo:** Via Marconi, 27059 Zavattarello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-del-borgo-alta-val-tidone
- **sito:** http://www.residenzedelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=13415124895121909939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-del-borgo-alta-val-tidone.it.html

### 2. Hotel National
- **id:** `0b385f3e-5cfe-4204-80d8-a2046780e14d`
- **source:** onboarding
- **slug:** `hotel-national-zelbio`
- **città:** Zelbio
- **indirizzo:** Piazza Rimembranza, 1, 22020 Zelbio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-national-zelbio
- **sito:** http://www.hotelnational.it/
- **Google Maps:** https://maps.google.com/?cid=10359758501777884691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-national-zelbio.it.html

### 3. Hotel Niki 3 STELLE
- **id:** `45ce5780-2c07-4446-970a-80b945bb2cd4`
- **source:** onboarding
- **slug:** `hotel-niki-3-stelle-abbadia-cerreto`
- **città:** Zelo Buon Persico
- **indirizzo:** Strada Provinciale ex SS 415 Paullese, 15, 26839 Zelo Buon Persico (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-niki-3-stelle-abbadia-cerreto
- **sito:** https://www.hotelniki.it/
- **Google Maps:** https://maps.google.com/?cid=8600241311495294695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-niki-3-stelle-abbadia-cerreto.it.html

### 4. Albergo Capannette di Pei
- **id:** `fbbb5616-7e89-47e3-b147-524ff5379a64`
- **source:** onboarding
- **slug:** `albergo-capannette-di-pei-albera-ligure`
- **città:** Zerba
- **indirizzo:** Localita' Capannette, 26, 29020 Zerba PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-capannette-di-pei-albera-ligure
- **sito:** https://www.capannettedipei.it/
- **Google Maps:** https://maps.google.com/?cid=14596001256591535483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-capannette-di-pei-albera-ligure.it.html

### 5. Albergo Ristorante Locanda Belvedere Pey
- **id:** `30cecc94-0abd-4016-9df5-092a4e2ac191`
- **source:** onboarding
- **slug:** `albergo-ristorante-locanda-belvedere-pey-albera-ligure`
- **città:** Zerba
- **indirizzo:** Località Pey, 22, 29020 Zerba PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-locanda-belvedere-pey-albera-ligure
- **sito:** https://www.locandabelvederepey.it/
- **Google Maps:** https://maps.google.com/?cid=3586082754768549430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-locanda-belvedere-pey-albera-ligure.it.html

### 6. Agriturismo Mulino Marghen
- **id:** `a4d975ed-34cd-4852-9b8c-fe6a228f5c29`
- **source:** onboarding
- **slug:** `agriturismo-mulino-marghen-albareto`
- **città:** Zeri
- **indirizzo:** Località Noce, 54029 Zeri MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mulino-marghen-albareto
- **sito:** https://booking.inreception.com/agriturismomulinomarghen
- **Google Maps:** https://maps.google.com/?cid=12244446017888738931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mulino-marghen-albareto.it.html

### 7. Tenuta Molino dei Sassi | Ristorante - Matrimoni - Eventi - Hotel
- **id:** `4e163524-9adc-4b56-be47-d2fb12b0a3d5`
- **source:** onboarding
- **slug:** `tenuta-molino-dei-sassi-ristorante-matrimoni-eve-zevio`
- **città:** Zevio
- **indirizzo:** Via Ronchesana, 2, 37059 Zevio VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-molino-dei-sassi-ristorante-matrimoni-eve-zevio
- **sito:** http://www.tenutamolinodeisassi.it/
- **Google Maps:** https://maps.google.com/?cid=14891718789345212826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-molino-dei-sassi-ristorante-matrimoni-eve-zevio.it.html

### 8. Agriturismo Bacchanalis
- **id:** `c0fd0426-3760-454a-9cf5-53cacccfa674`
- **source:** onboarding
- **slug:** `agriturismo-bacchanalis-ziano-piacentino`
- **città:** Ziano Piacentino
- **indirizzo:** Località Negrese, 311, 29010 Ziano Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bacchanalis-ziano-piacentino
- **sito:** https://www.bacchanalis.it/
- **Google Maps:** https://maps.google.com/?cid=1848004765707164268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bacchanalis-ziano-piacentino.it.html

### 9. Agriturismo Ca' Vida
- **id:** `ff3e959b-8309-4d7c-9e0a-5274855cf126`
- **source:** onboarding
- **slug:** `agriturismo-ca-vida-ziano-piacentino`
- **città:** Ziano Piacentino
- **indirizzo:** Viale dei Mille, 37, 29010 Ziano Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-vida-ziano-piacentino
- **sito:** http://cavida.it/
- **Google Maps:** https://maps.google.com/?cid=11474099119650276012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-vida-ziano-piacentino.it.html

### 10. Villa Luisa
- **id:** `50ed9dc6-43d4-4f49-90ae-dad28a917e56`
- **source:** onboarding
- **slug:** `villa-luisa-bosnasco`
- **città:** Ziano Piacentino
- **indirizzo:** Via Creta, 29010 Ziano Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-luisa-bosnasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8795346218412271938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-luisa-bosnasco.it.html

### 11. B&B Il Glicine
- **id:** `7742ec10-280e-471c-9db9-da56465bea21`
- **source:** onboarding
- **slug:** `b-b-il-glicine-zimone`
- **città:** Zimone
- **indirizzo:** Via Lovis, 3, 13887 Zimone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-zimone
- **sito:** http://www.bebilglicine.com/
- **Google Maps:** https://maps.google.com/?cid=1507828813077641375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-zimone.it.html

### 12. HOTEL ZOAGLI
- **id:** `f2959f80-776f-4854-af23-e8a8bc874d42`
- **source:** onboarding
- **slug:** `hotel-zoagli-zoagli`
- **città:** Zoagli
- **indirizzo:** Piazza della Stazione, 5, 16030 Zoagli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zoagli-zoagli
- **sito:** http://www.hotelzoagli.it/i/hotel.htm
- **Google Maps:** https://maps.google.com/?cid=14808448570607019627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zoagli-zoagli.it.html

### 13. Albergo da Gianni
- **id:** `f72d96ca-9e1c-40e1-8bc0-c391331fd61e`
- **source:** onboarding
- **slug:** `albergo-da-gianni-zogno`
- **città:** Zogno
- **indirizzo:** Via Tiolo, 37, 24019 Zogno BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-gianni-zogno
- **sito:** https://www.albergodagianni.com/?page_id=18
- **Google Maps:** https://maps.google.com/?cid=7302790806636183642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-gianni-zogno.it.html

### 14. Ristorante Da Gianni di Bertinotti G. & C.
- **id:** `4ed502af-5d9b-409c-979c-8da8b256dde1`
- **source:** onboarding
- **slug:** `ristorante-da-gianni-di-bertinotti-g-c-zogno`
- **città:** Zogno
- **indirizzo:** Via Tiolo, 37, 24019 Zogno BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-da-gianni-di-bertinotti-g-c-zogno
- **sito:** http://www.albergodagianni.com/
- **Google Maps:** https://maps.google.com/?cid=17443596535394028230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-da-gianni-di-bertinotti-g-c-zogno.it.html

### 15. Agriturismo Borgo Delle Vigne
- **id:** `b77eabfc-27b8-468f-bb1a-77da4ea2d227`
- **source:** onboarding
- **slug:** `agriturismo-borgo-delle-vigne-bastiglia`
- **città:** Zola Predosa
- **indirizzo:** Via Francesco Raibolini il Francia, 55, 40069 Zola Predosa BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-delle-vigne-bastiglia
- **sito:** http://www.gaggiolivini.it/
- **Google Maps:** https://maps.google.com/?cid=9021653180654370158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-delle-vigne-bastiglia.it.html

### 16. Continental Urban Art Hotel
- **id:** `54f79334-15ed-4476-b7ae-bd57a48fbc8a`
- **source:** onboarding
- **slug:** `continental-urban-art-hotel-zola-predosa`
- **città:** Zola Predosa
- **indirizzo:** Via G. Garibaldi, 8, 40069 Zola Predosa BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/continental-urban-art-hotel-zola-predosa
- **sito:** http://www.hotelcontinentalbologna.com/
- **Google Maps:** https://maps.google.com/?cid=6054984338070456526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/continental-urban-art-hotel-zola-predosa.it.html

### 17. MalaMù BnB Eventi
- **id:** `768aa762-297d-43d9-9bb5-e1fbd8b58088`
- **source:** onboarding
- **slug:** `malamu-bnb-eventi-zola-predosa`
- **città:** Zola Predosa
- **indirizzo:** Via Pepoli, 19, 40069 Zola Predosa BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malamu-bnb-eventi-zola-predosa
- **sito:** https://www.malamubnbeventi.com/
- **Google Maps:** https://maps.google.com/?cid=6132739725651500604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malamu-bnb-eventi-zola-predosa.it.html

### 18. Mb bed & breakfast
- **id:** `412a15f8-84a1-425e-b635-29b350f0f5d7`
- **source:** onboarding
- **slug:** `mb-bed-breakfast-zola-predosa`
- **città:** Zola Predosa
- **indirizzo:** Via delle Scuderie, 16/2, 40069 Zola Predosa BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mb-bed-breakfast-zola-predosa
- **sito:** https://mb-bed-breakfast.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11055362317870975066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mb-bed-breakfast-zola-predosa.it.html

### 19. SHG Hotel Bologna
- **id:** `69837fbe-0ff5-4861-8a24-2efff82c1fca`
- **source:** onboarding
- **slug:** `shg-hotel-bologna-zola-predosa`
- **città:** Zola Predosa
- **indirizzo:** Via Risorgimento, 186, 40069 Zola Predosa BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shg-hotel-bologna-zola-predosa
- **sito:** https://www.shghotelbologna.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=10463579414201843504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shg-hotel-bologna-zola-predosa.it.html

### 20. Agriturismo Casarai
- **id:** `38784dc3-1bba-4f2a-9f71-cb5b3e565d1f`
- **source:** onboarding
- **slug:** `agriturismo-casarai-bossico`
- **città:** Zone
- **indirizzo:** Via Rucca, 29A, 25050 Zone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casarai-bossico
- **sito:** http://www.casarai.com/
- **Google Maps:** https://maps.google.com/?cid=12703793108854759445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casarai-bossico.it.html

### 21. Hotel Conca Verde
- **id:** `4b804862-82d3-4816-955a-dd85d6540f2d`
- **source:** onboarding
- **slug:** `hotel-conca-verde-bossico`
- **città:** Zone
- **indirizzo:** Via Valurbes, 31, 25050 Zone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-conca-verde-bossico
- **sito:** https://www.concaverde.com/
- **Google Maps:** https://maps.google.com/?cid=760836856354690659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-conca-verde-bossico.it.html

### 22. Ristorante Pizzeria La Lucciola Ostello Trentapassi
- **id:** `80a6363c-aef1-4481-907a-e8fb0a932375`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-la-lucciola-ostello-trentapa-bossico`
- **città:** Zone
- **indirizzo:** Via Loden, 6, 25050 Zone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-la-lucciola-ostello-trentapa-bossico
- **sito:** https://www.ristorantepizzerialucciola.it/
- **Google Maps:** https://maps.google.com/?cid=18310248112014572564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-la-lucciola-ostello-trentapa-bossico.it.html

### 23. Albergo Tuan Srl
- **id:** `5893312f-7891-4010-9ab9-2320d6ac8219`
- **source:** onboarding
- **slug:** `albergo-tuan-srl-zoppola`
- **città:** Zoppola
- **indirizzo:** Via Nazionale, 3, 33080 Zoppola PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tuan-srl-zoppola
- **sito:** https://hthoteltuan.it/
- **Google Maps:** https://maps.google.com/?cid=8977106453424818622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tuan-srl-zoppola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
