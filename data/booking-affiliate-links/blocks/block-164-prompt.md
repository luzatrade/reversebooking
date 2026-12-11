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

## Batch 164 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Air Hotel
- **id:** `cbfc2956-7985-4d41-8a5e-99c16c67e187`
- **source:** onboarding
- **slug:** `air-hotel-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Nereo Morandi, 7, 47121 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/air-hotel-bertinoro
- **sito:** https://www.hotelair.it/
- **Google Maps:** https://maps.google.com/?cid=16215518854382232575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/air-hotel-bertinoro.it.html

### 2. B&B del Borgo Bertinoro
- **id:** `f48ddc0d-92f8-489e-8d52-cc4052b2354a`
- **source:** onboarding
- **slug:** `b-b-del-borgo-bertinoro-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Giuseppe Mazzini, 35, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-borgo-bertinoro-bertinoro
- **sito:** https://www.bbdelborgobertinoro.it/
- **Google Maps:** https://maps.google.com/?cid=5582158897040356834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-borgo-bertinoro-bertinoro.it.html

### 3. Bed and Breakfast Chez ZInia a Bertinoro (FC)
- **id:** `e1dee844-7066-4457-b5ac-fb1951bab736`
- **source:** onboarding
- **slug:** `bed-and-breakfast-chez-zinia-a-bertinoro-fc-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Cappuccini, 801, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-chez-zinia-a-bertinoro-fc-bertinoro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11384258120714637462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-chez-zinia-a-bertinoro-fc-bertinoro.it.html

### 4. Ca' Bevilacqua B&B
- **id:** `5303a6c0-96e7-4d05-94a0-1ed92a9a1a53`
- **source:** onboarding
- **slug:** `ca-bevilacqua-b-b-bevilacqua`
- **città:** Bertinoro
- **indirizzo:** Via Santa Croce, 5607, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-bevilacqua-b-b-bevilacqua
- **sito:** https://www.cabevilacqua.com/
- **Google Maps:** https://maps.google.com/?cid=17883023450729911027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-bevilacqua-b-b-bevilacqua.it.html

### 5. Giardino34
- **id:** `87b1d592-4762-4296-bfb3-fdd8410d4bd7`
- **source:** onboarding
- **slug:** `giardino34-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via S. Pellegrino Laziosi, 34, 47121 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino34-bertinoro
- **sito:** http://www.giardino34.it/
- **Google Maps:** https://maps.google.com/?cid=6931652054980313869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino34-bertinoro.it.html

### 6. Grand Hotel Forlì
- **id:** `178b7c40-0425-44d2-8e8d-0225297a7268`
- **source:** onboarding
- **slug:** `grand-hotel-forli-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Del Partigiano, 12/bis, 47121 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-forli-bertinoro
- **sito:** https://www.grandhotelforli.com/
- **Google Maps:** https://maps.google.com/?cid=6056649241205709872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-forli-bertinoro.it.html

### 7. Hotel Fontanelle
- **id:** `59eb2246-9218-4d79-b16d-7ecda549c1ec`
- **source:** onboarding
- **slug:** `hotel-fontanelle-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Loreta, 271, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontanelle-bertinoro
- **sito:** http://www.hotelfontanelle.it/
- **Google Maps:** https://maps.google.com/?cid=13448938832929901652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontanelle-bertinoro.it.html

### 8. Hotel La Colonna
- **id:** `8256aa6c-ba37-4c4c-a830-33938a1f3f01`
- **source:** onboarding
- **slug:** `hotel-la-colonna-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Piazza della Libertà, 8, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-colonna-bertinoro
- **sito:** http://www.hotellacolonna.it/
- **Google Maps:** https://maps.google.com/?cid=241219768668253007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-colonna-bertinoro.it.html

### 9. Hotel Marta
- **id:** `a2b559d1-0d52-4089-bf23-12745aae772d`
- **source:** onboarding
- **slug:** `hotel-marta-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Carlo Cignani, 11, 47121 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marta-bertinoro
- **sito:** http://www.hotelmartaforli.it/
- **Google Maps:** https://maps.google.com/?cid=4005505855073567119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marta-bertinoro.it.html

### 10. Hotel Masini
- **id:** `12af8f1b-f179-4fe0-9d51-8474f9df600f`
- **source:** onboarding
- **slug:** `hotel-masini-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Corso Giuseppe Garibaldi, 28, 47121 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-masini-bertinoro
- **sito:** http://www.hotelmasini.it/
- **Google Maps:** https://maps.google.com/?cid=3430111200465670193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-masini-bertinoro.it.html

### 11. Hotel Michelangelo Forlì
- **id:** `1be6d512-3154-4deb-b04c-cc56093ce5ef`
- **source:** onboarding
- **slug:** `hotel-michelangelo-forli-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Michelangelo Buonarroti, 4/6, 47122 Forlì FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-michelangelo-forli-bertinoro
- **sito:** http://www.hotelmichelangelo.fc.it/
- **Google Maps:** https://maps.google.com/?cid=1825280812722335385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-michelangelo-forli-bertinoro.it.html

### 12. Hotel Panorama Bertinoro
- **id:** `eb00eeb0-c1e8-4acd-b62d-05a69aba7133`
- **source:** onboarding
- **slug:** `hotel-panorama-bertinoro-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Piazza della Libertà, 11, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-bertinoro-bertinoro
- **sito:** http://www.hotelpanoramabertinoro.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=12811405798013763747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-bertinoro-bertinoro.it.html

### 13. la cana dolce
- **id:** `c8cf7b65-a0cc-4c76-904f-cf5a687081eb`
- **source:** onboarding
- **slug:** `la-cana-dolce-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Viale Carducci, 151, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cana-dolce-bertinoro
- **sito:** http://www.lacanadolce.com/
- **Google Maps:** https://maps.google.com/?cid=1545463248715356894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cana-dolce-bertinoro.it.html

### 14. ALBERTA
- **id:** `9ef2075c-63dd-4b30-8b2c-69f1b300a811`
- **source:** onboarding
- **slug:** `alberta-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Latisana, 12, 33032 Bertiolo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alberta-bertiolo
- **sito:** https://hotelstays.eu/alberta-bertiolo-italy
- **Google Maps:** https://maps.google.com/?cid=5264900649766483470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alberta-bertiolo.it.html

### 15. B&B Dreon
- **id:** `c88cea7a-e4a6-471a-989a-60c5dad2b7f7`
- **source:** onboarding
- **slug:** `b-b-dreon-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Giuseppe Mazzini, 11, 30025 Fossalta di Portogruaro VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dreon-bertiolo
- **sito:** http://www.italiaholidays.info
- **Google Maps:** https://maps.google.com/?cid=17038691148316387891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dreon-bertiolo.it.html

### 16. B&B Gildo
- **id:** `133f7dec-8a87-4f39-9f95-12201048fe1b`
- **source:** onboarding
- **slug:** `b-b-gildo-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Margherita, 12, 33032 Bertiolo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gildo-bertiolo
- **sito:** http://www.bebgildo.it/
- **Google Maps:** https://maps.google.com/?cid=13175710230686250539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gildo-bertiolo.it.html

### 17. B&B Salvia e Rosmarino
- **id:** `45ecd3c8-97bd-4029-980d-428c0d100e61`
- **source:** onboarding
- **slug:** `b-b-salvia-e-rosmarino-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Piazza Mercato, 7, 33032 Bertiolo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salvia-e-rosmarino-bertiolo
- **sito:** https://bb-salvia-e-rosmarino.italytrip.top/
- **Google Maps:** https://maps.google.com/?cid=1405450789625849885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salvia-e-rosmarino-bertiolo.it.html

### 18. da Gastone
- **id:** `71932ab3-faa4-4eb0-abb9-35bd8c5552ba`
- **source:** onboarding
- **slug:** `da-gastone-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Gabriele D'Annunzio, 48, 33050 Flambruzzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-gastone-bertiolo
- **sito:** http://www.agriturismodagastone.it/
- **Google Maps:** https://maps.google.com/?cid=14408917751656349136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-gastone-bertiolo.it.html

### 19. EDERA dei Guatto
- **id:** `2a3d1faf-f772-48ad-bfb7-6f5e16879880`
- **source:** onboarding
- **slug:** `edera-dei-guatto-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Latisana, 32, 33032 Bertiolo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edera-dei-guatto-bertiolo
- **sito:** https://ederadeiguatto.wixsite.com/ilmiosito
- **Google Maps:** https://maps.google.com/?cid=6533577787288025027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edera-dei-guatto-bertiolo.it.html

### 20. Fiori di Maggio
- **id:** `1cba947d-bfc0-4921-9295-b1430d0530eb`
- **source:** onboarding
- **slug:** `fiori-di-maggio-bertiolo`
- **città:** Bertiolo
- **indirizzo:** Via Roveredo, 4, 33033 Muscletto UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiori-di-maggio-bertiolo
- **sito:** https://fiori-di-maggio.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=4971038980575266698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiori-di-maggio-bertiolo.it.html

### 21. Agriturismo Bella Ciao
- **id:** `5cbf8093-2d98-486a-80dc-a3f167c71c13`
- **source:** onboarding
- **slug:** `agriturismo-bella-ciao-berzano-di-san-pietro`
- **città:** Berzano di San Pietro
- **indirizzo:** Località, valle gervasio, 5/A, 14020 Berzano di San Pietro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bella-ciao-berzano-di-san-pietro
- **sito:** https://www.agriturismobellaciao.com/
- **Google Maps:** https://maps.google.com/?cid=11158497547944978931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bella-ciao-berzano-di-san-pietro.it.html

### 22. APS Casale Tierra Madre
- **id:** `7cefae83-4beb-49e9-a021-b47a0d2f7507`
- **source:** onboarding
- **slug:** `aps-casale-tierra-madre-berzano-di-san-pietro`
- **città:** Berzano di San Pietro
- **indirizzo:** Località, valle gervasio, 22, 14020 Berzano di San Pietro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aps-casale-tierra-madre-berzano-di-san-pietro
- **sito:** https://www.casaletierramadre.it/
- **Google Maps:** https://maps.google.com/?cid=13770647558864477633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aps-casale-tierra-madre-berzano-di-san-pietro.it.html

### 23. Cascina Cavana
- **id:** `02b2c3c0-f4e2-4fbd-bb76-c25626f764be`
- **source:** onboarding
- **slug:** `cascina-cavana-berzano-di-san-pietro`
- **città:** Berzano di San Pietro
- **indirizzo:** Asti, Valle Ochera, 34, 14020 Berzano di San Pietro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-cavana-berzano-di-san-pietro
- **sito:** https://airbnbit.cyou/cascina-cavana-ptshva
- **Google Maps:** https://maps.google.com/?cid=12832191822659509965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-cavana-berzano-di-san-pietro.it.html

### 24. La casa in collina B&B
- **id:** `f49101e2-75c2-4196-a46b-951d693d0be0`
- **source:** onboarding
- **slug:** `la-casa-in-collina-b-b-berzano-di-san-pietro`
- **città:** Berzano di San Pietro
- **indirizzo:** Valle Ochera, 26, 14020 Berzano di San Pietro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-in-collina-b-b-berzano-di-san-pietro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14774205691880655734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-in-collina-b-b-berzano-di-san-pietro.it.html

### 25. Montegualdone
- **id:** `40247172-b5a7-4c24-a115-e16a8330798d`
- **source:** onboarding
- **slug:** `montegualdone-berzano-di-tortona`
- **città:** Berzano di Tortona
- **indirizzo:** S.da Montegualdone, 13, 15050 Cascine AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montegualdone-berzano-di-tortona
- **sito:** http://www.agriturismomontegualdone.com/
- **Google Maps:** https://maps.google.com/?cid=4087769445878621961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montegualdone-berzano-di-tortona.it.html

### 26. Albergo Cumili'
- **id:** `d7d11b68-f813-44a4-8505-bd9638e76715`
- **source:** onboarding
- **slug:** `albergo-cumili-berzo-demo`
- **città:** Berzo Demo
- **indirizzo:** Via Stazione, 1, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cumili-berzo-demo
- **sito:** https://www.facebook.com/hotelcumili
- **Google Maps:** https://maps.google.com/?cid=2038019528161217321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cumili-berzo-demo.it.html

### 27. B&B San Rocco
- **id:** `ba46067e-9737-4823-8cf9-ad8f9cd9e31d`
- **source:** onboarding
- **slug:** `b-b-san-rocco-berzo-demo`
- **città:** Berzo Demo
- **indirizzo:** Via 25 Aprile, 30, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-rocco-berzo-demo
- **sito:** https://recommendedbymartin.com/b-amp-b-san-rocco-capo-di-ponte-italy
- **Google Maps:** https://maps.google.com/?cid=4560000675892888737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-rocco-berzo-demo.it.html

### 28. B&B Valtili
- **id:** `d1f04518-d475-44da-b384-a84c407b8775`
- **source:** onboarding
- **slug:** `b-b-valtili-berzo-demo`
- **città:** Berzo Demo
- **indirizzo:** Località Valtilì, 1, 25040 Berzo Demo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valtili-berzo-demo
- **sito:** https://www.booking.com/hotel/it/b-amp-b-valtili.it.html?aid=2311236&label=it-it-booking-desktop-VRZD0IC5lt9Ulq%2AajTZ_bgS652829000338%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp9221402%3Ali%3Adec%3Adm&sid=64ccf8b93e79a2603ceee79897d12540&dest_id=2735050&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1736856394&srpvid=af40552481a00907&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=13406226274288780268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valtili-berzo-demo.it.html

### 29. Bed & Breakfast "Alla Fontana"
- **id:** `6da020e7-aff2-4d2d-8bab-e15da6d11eaa`
- **source:** onboarding
- **slug:** `bed-breakfast-alla-fontana-berzo-demo`
- **città:** Berzo Demo
- **indirizzo:** Via S. Paolo, 46, 25040 Villa BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-alla-fontana-berzo-demo
- **sito:** http://www.scalve.it/allafontana
- **Google Maps:** https://maps.google.com/?cid=8902435777995163715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-alla-fontana-berzo-demo.it.html

### 30. Graffitipark Hotel Ristorante
- **id:** `3133280f-523d-415b-b1c8-4dabe660b10b`
- **source:** onboarding
- **slug:** `graffitipark-hotel-ristorante-berzo-inferiore`
- **città:** Berzo Inferiore
- **indirizzo:** Via Sebastiano Briscioli, 42, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/graffitipark-hotel-ristorante-berzo-inferiore
- **sito:** https://graffitipark.eu/
- **Google Maps:** https://maps.google.com/?cid=4118571134028058675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/graffitipark-hotel-ristorante-berzo-inferiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
