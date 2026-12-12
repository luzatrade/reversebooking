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

## Batch 357 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa Rosso - Le Cantine
- **id:** `1b9feed4-95f1-46f0-8a95-27b4a3a065f7`
- **source:** onboarding
- **slug:** `b-b-casa-rosso-le-cantine-cisano-sul-neva`
- **città:** Cisano sul Neva
- **indirizzo:** Via Nuova, 40, 17035 Cisano sul Neva SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-rosso-le-cantine-cisano-sul-neva
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6106400955209293454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-rosso-le-cantine-cisano-sul-neva.it.html

### 2. Agriturismo Cascina Scanna
- **id:** `8a59d156-a3ef-4b52-b628-f243e57303f7`
- **source:** onboarding
- **slug:** `agriturismo-cascina-scanna-cisliano`
- **città:** Cisliano
- **indirizzo:** VIA CASCINA SCANNA. PARI, 20046 Cisliano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-scanna-cisliano
- **sito:** http://www.cascinascanna.it/
- **Google Maps:** https://maps.google.com/?cid=15431005459690970709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-scanna-cisliano.it.html

### 3. Residence Radice Verde
- **id:** `60295786-b3b9-47cb-9a25-c647d9448e6f`
- **source:** onboarding
- **slug:** `residence-radice-verde-cissone`
- **città:** Cissone
- **indirizzo:** Via Airali, 8, 12050 Cissone CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-radice-verde-cissone
- **sito:** https://radiceverde.it/
- **Google Maps:** https://maps.google.com/?cid=12794866136861697588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-radice-verde-cissone.it.html

### 4. B&B Sotto le Mura
- **id:** `ba1cc3f8-0a5c-463c-91a4-2d4246ba1dae`
- **source:** onboarding
- **slug:** `b-b-sotto-le-mura-cittadella`
- **città:** Cittadella
- **indirizzo:** Via Trieste, 24, 35013 Cittadella PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sotto-le-mura-cittadella
- **sito:** https://www.sottolemuracittadella.it/
- **Google Maps:** https://maps.google.com/?cid=6571472269083493128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sotto-le-mura-cittadella.it.html

### 5. Bed and Breakfast Il Picchio Verde Cittaducale
- **id:** `4f246201-d4fe-49db-9adc-45377fa9933e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-picchio-verde-cittaducale-cittaducale`
- **città:** Cittaducale
- **indirizzo:** Via Mezzanola, 2, 02015 Cittaducale RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-picchio-verde-cittaducale-cittaducale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15708564505336645947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-picchio-verde-cittaducale-cittaducale.it.html

### 6. Da Artù
- **id:** `7edd24e0-344b-4c92-8129-bbb84f609d98`
- **source:** onboarding
- **slug:** `da-artu-cittaducale`
- **città:** Cittaducale
- **indirizzo:** Via Monviso, 7, 02015 Cittaducale RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-artu-cittaducale
- **sito:** https://daartu.top/
- **Google Maps:** https://maps.google.com/?cid=14897748659393743967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-artu-cittaducale.it.html

### 7. B&B Antares
- **id:** `d9b5bdf4-7b2b-4942-8ac4-6c5dacce5867`
- **source:** onboarding
- **slug:** `b-b-antares-cittanova`
- **città:** Cittanova
- **indirizzo:** Via Giuseppe Mazzini, 46, 89022 Cittanova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antares-cittanova
- **sito:** https://sherenstravelexperience.com/b-amp-b-antares-cittanova-italy
- **Google Maps:** https://maps.google.com/?cid=13959912831176357976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antares-cittanova.it.html

### 8. B&B La Villa Cittanova
- **id:** `19201503-9a3a-4754-970f-cf81ed78b818`
- **source:** onboarding
- **slug:** `b-b-la-villa-cittanova-cittanova`
- **città:** Cittanova
- **indirizzo:** Via Vincenzo Zito, 66, 89022 Cittanova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villa-cittanova-cittanova
- **sito:** https://www.lavilla.academy/accoglienza/
- **Google Maps:** https://maps.google.com/?cid=523096063836058495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villa-cittanova-cittanova.it.html

### 9. Uliveto Principessa Resort & Banqueting
- **id:** `2e9a00a6-ee54-4073-bd24-a41de3e72cab`
- **source:** onboarding
- **slug:** `uliveto-principessa-resort-banqueting-cittanova`
- **città:** Cittanova
- **indirizzo:** Contrada Oliveto Principessa, 1, 89022 Cittanova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/uliveto-principessa-resort-banqueting-cittanova
- **sito:** https://www.ulivetoprincipessa.com/
- **Google Maps:** https://maps.google.com/?cid=11491170204884122435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/uliveto-principessa-resort-banqueting-cittanova.it.html

### 10. Albergo Ristorante Cristallo
- **id:** `9095e3d0-d578-4ef9-9d0c-7f266693639a`
- **source:** onboarding
- **slug:** `albergo-ristorante-cristallo-cittiglio`
- **città:** Cittiglio
- **indirizzo:** Via Provinciale, 75, 21033 Cittiglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cristallo-cittiglio
- **sito:** http://www.albergocristallo.com/
- **Google Maps:** https://maps.google.com/?cid=7036032827252592137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cristallo-cittiglio.it.html

### 11. Hotel Ristorante la Bussola
- **id:** `2aa637b8-29c2-4aeb-aadc-886e503444ec`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-bussola-cittiglio`
- **città:** Cittiglio
- **indirizzo:** Via G. Marconi, 28, 21033 Cittiglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-bussola-cittiglio
- **sito:** https://www.labussolaristorante.it/
- **Google Maps:** https://maps.google.com/?cid=14306313967571017379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-bussola-cittiglio.it.html

### 12. Villa Le Arcate Cittiglio
- **id:** `d0012cb4-34b3-4aff-a8ee-5e67a00269f4`
- **source:** onboarding
- **slug:** `villa-le-arcate-cittiglio-cittiglio`
- **città:** Cittiglio
- **indirizzo:** Proseguire la salita dopo il N⁰ 29, Via N. Sauro, 27, 21033 Cittiglio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-arcate-cittiglio-cittiglio
- **sito:** https://abnb.me/qOevqBMYhzb
- **Google Maps:** https://maps.google.com/?cid=10430860331268131185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-arcate-cittiglio-cittiglio.it.html

### 13. b&b Al Pozzo
- **id:** `8754056b-c913-4371-825d-42090d890fef`
- **source:** onboarding
- **slug:** `b-b-al-pozzo-asso`
- **città:** Civate
- **indirizzo:** 23862 Civate LC, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-pozzo-asso
- **sito:** http://www.bbalpozzo.net/
- **Google Maps:** https://maps.google.com/?cid=9662592805837433976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-pozzo-asso.it.html

### 14. Dogana Vecchia
- **id:** `df0d0c38-fc0e-47c2-ae7d-74c57455dfea`
- **source:** onboarding
- **slug:** `dogana-vecchia-civate`
- **città:** Civate
- **indirizzo:** Via Provinciale, 25, 23862 Civate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dogana-vecchia-civate
- **sito:** http://www.doganavecchia.net/
- **Google Maps:** https://maps.google.com/?cid=6131632917711045431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dogana-vecchia-civate.it.html

### 15. Albergo Lago S.Colomba
- **id:** `cdeeeb9c-bc9e-452d-8a6f-696c60e94b57`
- **source:** onboarding
- **slug:** `albergo-lago-s-colomba-civezzano`
- **città:** Civezzano
- **indirizzo:** SP225, 80, 38045 Civezzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lago-s-colomba-civezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8854360898652851395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lago-s-colomba-civezzano.it.html

### 16. Albergo Posta Magnano Luigino S.R.L.
- **id:** `2941d88e-dfe9-4975-92a4-1871bd6f79a3`
- **source:** onboarding
- **slug:** `albergo-posta-magnano-luigino-s-r-l-civezzano`
- **città:** Civezzano
- **indirizzo:** Via Del Rio Farinella, 28, 38045 Civezzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-posta-magnano-luigino-s-r-l-civezzano
- **sito:** https://albergo-posta.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=454475157782803072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-posta-magnano-luigino-s-r-l-civezzano.it.html

### 17. Agriturismo Meridiano
- **id:** `a0e59120-6cad-46e7-8c01-7325956de08c`
- **source:** onboarding
- **slug:** `agriturismo-meridiano-cividale-del-friuli`
- **città:** Cividale del Friuli
- **indirizzo:** Localita' Busa Cappello, 1/4, 33043 Cividale del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-meridiano-cividale-del-friuli
- **sito:** https://www.agriturismomeridiano.it/
- **Google Maps:** https://maps.google.com/?cid=5148021442054372823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-meridiano-cividale-del-friuli.it.html

### 18. Borgo di Ponte Holiday Apartments & Rooms
- **id:** `9d1a8269-eaa7-4ce9-a538-ccd1cf5463c1`
- **source:** onboarding
- **slug:** `borgo-di-ponte-holiday-apartments-rooms-cividale-del-friuli`
- **città:** Cividale del Friuli
- **indirizzo:** Via Scipione di Manzano, 5, 33043 Cividale del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-di-ponte-holiday-apartments-rooms-cividale-del-friuli
- **sito:** http://www.borgodiponte.it/
- **Google Maps:** https://maps.google.com/?cid=10633606937398112260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-di-ponte-holiday-apartments-rooms-cividale-del-friuli.it.html

### 19. Le Alpi bed&living
- **id:** `a2f8394e-bf4c-42c6-be7b-dfc2bf5913fa`
- **source:** onboarding
- **slug:** `le-alpi-bed-living-cividate-camuno`
- **città:** Cividate Camuno
- **indirizzo:** Via Roma, 32, 25040 Cividate Camuno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-alpi-bed-living-cividate-camuno
- **sito:** http://www.lealpi.net/
- **Google Maps:** https://maps.google.com/?cid=6958481793157429717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-alpi-bed-living-cividate-camuno.it.html

### 20. Agriturismo La Valle Dei Bronzetti
- **id:** `0001276c-a881-4a2a-9452-7d8a8946d668`
- **source:** onboarding
- **slug:** `agriturismo-la-valle-dei-bronzetti-arquata-del-tronto`
- **città:** Civita
- **indirizzo:** SP473, 06043 Civita PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-valle-dei-bronzetti-arquata-del-tronto
- **sito:** http://lavalledeibronzetti.com.es/
- **Google Maps:** https://maps.google.com/?cid=331802038514404481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-valle-dei-bronzetti-arquata-del-tronto.it.html

### 21. B&B La Castellana
- **id:** `d2a2f91a-f324-4fd3-a72a-99deaf384510`
- **source:** onboarding
- **slug:** `b-b-la-castellana-civita`
- **città:** Civita
- **indirizzo:** Vicolo II Garibaldi, 87010 Civita CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-castellana-civita
- **sito:** https://www.lacastellanacivita.it/
- **Google Maps:** https://maps.google.com/?cid=14996057551179566813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-castellana-civita.it.html

### 22. B&B Le Terrazze
- **id:** `0d9f1e51-f8b8-4962-9518-73e02caee898`
- **source:** onboarding
- **slug:** `b-b-le-terrazze-civita`
- **città:** Civita
- **indirizzo:** Via S. Martino, 6, 87010 Civita CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-terrazze-civita
- **sito:** http://www.leterrazze.org/
- **Google Maps:** https://maps.google.com/?cid=11430913186285281729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-terrazze-civita.it.html

### 23. B&B Oasi del Raganello
- **id:** `967235f6-eef8-4f56-9355-238bcdbeb685`
- **source:** onboarding
- **slug:** `b-b-oasi-del-raganello-civita`
- **città:** Civita
- **indirizzo:** Via Discesa, Via del Ponte del Diavolo, 87010 Civita CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-del-raganello-civita
- **sito:** https://beboasidelraganello.it/
- **Google Maps:** https://maps.google.com/?cid=17016166070446637894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-del-raganello-civita.it.html

### 24. CORTE DELLA MAESTA' - ANTICA RESIDENZA
- **id:** `6f12b57b-67ee-4e67-a5cd-f55bf4dae90a`
- **source:** onboarding
- **slug:** `corte-della-maesta-antica-residenza-bagnoregio`
- **città:** Civita
- **indirizzo:** Vicolo della Maestà, 01022 Civita VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-della-maesta-antica-residenza-bagnoregio
- **sito:** http://www.cortedellamaesta.com/
- **Google Maps:** https://maps.google.com/?cid=8850866936654406738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-della-maesta-antica-residenza-bagnoregio.it.html

### 25. Il Belvedere
- **id:** `71e6f399-60ee-4ae2-9ac4-351785a7844f`
- **source:** onboarding
- **slug:** `il-belvedere-civita`
- **città:** Civita
- **indirizzo:** Corso Cavallotti, 27, 87010 Civita CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-belvedere-civita
- **sito:** http://belvederepollino.com/
- **Google Maps:** https://maps.google.com/?cid=18128063747031808697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-belvedere-civita.it.html

### 26. Agriturismo Cavalieri
- **id:** `4f521776-1409-4e99-b610-de36c0318a7a`
- **source:** onboarding
- **slug:** `agriturismo-cavalieri-civita-castellana`
- **città:** Civita Castellana
- **indirizzo:** Via della Gabelletta, 1, 01033 Civita Castellana VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cavalieri-civita-castellana
- **sito:** https://agriturismocavalieri.it/
- **Google Maps:** https://maps.google.com/?cid=9025086214590327729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cavalieri-civita-castellana.it.html

### 27. Agriturismo Le Forre Del Treja "CASALE"
- **id:** `bfbdaf5a-bb83-4338-acd5-5b66fd74ae3c`
- **source:** onboarding
- **slug:** `agriturismo-le-forre-del-treja-casale-civita-castellana`
- **città:** Civita Castellana
- **indirizzo:** Via Castel Sant'Elia, 5, Via Castel Sant'Elia, 7, 01033 Civita Castellana VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-forre-del-treja-casale-civita-castellana
- **sito:** http://agriturismoleforredeltreja.it/
- **Google Maps:** https://maps.google.com/?cid=13705872547581048819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-forre-del-treja-casale-civita-castellana.it.html

### 28. B&B Mimì e Cocò
- **id:** `553e35e3-cfcf-4914-ad9b-e29bb52dd370`
- **source:** onboarding
- **slug:** `b-b-mimi-e-coco-civita-castellana`
- **città:** Civita Castellana
- **indirizzo:** Via Antonio Gramsci, 15, 01033 Civita Castellana VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mimi-e-coco-civita-castellana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13653840484822137452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mimi-e-coco-civita-castellana.it.html

### 29. Hotel Sassacci
- **id:** `8faa858f-97ac-41d6-9e6d-6fae4dea476b`
- **source:** onboarding
- **slug:** `hotel-sassacci-civita-castellana`
- **città:** Civita Castellana
- **indirizzo:** Via Flaminia, Km 56, 01033 Civita Castellana VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sassacci-civita-castellana
- **sito:** http://www.hotelsassacci.it/
- **Google Maps:** https://maps.google.com/?cid=15626382191427163229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sassacci-civita-castellana.it.html

### 30. Locanda degli Illustri
- **id:** `33d35146-3dc4-4b56-bc97-3e3573791e76`
- **source:** onboarding
- **slug:** `locanda-degli-illustri-civitanova-del-sannio`
- **città:** Civitanova del Sannio
- **indirizzo:** Corso Antonio Cardarelli, 11, 86094 Civitanova del Sannio IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-degli-illustri-civitanova-del-sannio
- **sito:** https://locanda-degli-illustri.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=4630229763269908922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-degli-illustri-civitanova-del-sannio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
