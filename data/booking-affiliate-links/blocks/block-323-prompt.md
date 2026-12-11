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

## Batch 323 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Relais & Ristorante Mevigo
- **id:** `5878e862-c3ca-4d28-8dd3-58e130adc23a`
- **source:** onboarding
- **slug:** `relais-ristorante-mevigo-casola-valsenio`
- **città:** Casola Valsenio
- **indirizzo:** Via del Monte, 35, 48032 Casola Valsenio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-ristorante-mevigo-casola-valsenio
- **sito:** https://relaismevigo.it/
- **Google Maps:** https://maps.google.com/?cid=8696510177927574144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-ristorante-mevigo-casola-valsenio.it.html

### 2. Agriturismo Erta
- **id:** `91c97b05-4f70-43ba-80a9-77528378ca5c`
- **source:** onboarding
- **slug:** `agriturismo-erta-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Loc, 53031 Monteguidi SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-erta-casole-d-elsa
- **sito:** http://www.erta.it/
- **Google Maps:** https://maps.google.com/?cid=13337469057454378473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-erta-casole-d-elsa.it.html

### 3. Agriturismo I Casali
- **id:** `a1a8cfbc-21c8-4534-a787-9c3cff3a4297`
- **source:** onboarding
- **slug:** `agriturismo-i-casali-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Via Podere I Casali, 121, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-casali-casole-d-elsa
- **sito:** https://www.agriturismoicasali.com/
- **Google Maps:** https://maps.google.com/?cid=10167760977796722502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-casali-casole-d-elsa.it.html

### 4. Agriturismo Podere Tremulini
- **id:** `1b83a567-11aa-48e0-bd9b-d0ed8e4b7158`
- **source:** onboarding
- **slug:** `agriturismo-podere-tremulini-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Podere Tremulini, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-tremulini-casole-d-elsa
- **sito:** https://poderetremulini.it/
- **Google Maps:** https://maps.google.com/?cid=6839022129469644617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-tremulini-casole-d-elsa.it.html

### 5. Agriturismo Solaio di Arianna Paolini
- **id:** `646974e8-beda-4142-a242-5d1c638a07f2`
- **source:** onboarding
- **slug:** `agriturismo-solaio-di-arianna-paolini-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Via di Solaio 145/A - Località Solaio, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-solaio-di-arianna-paolini-casole-d-elsa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10744369515603470382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-solaio-di-arianna-paolini-casole-d-elsa.it.html

### 6. Antica Fonte Resort
- **id:** `118732e2-8d44-46ca-a7d6-0d71dc93f4b3`
- **source:** onboarding
- **slug:** `antica-fonte-resort-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Localita' Podere Casanova, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-fonte-resort-casole-d-elsa
- **sito:** https://www.anticafonteresort.it/
- **Google Maps:** https://maps.google.com/?cid=9206339820347828297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-fonte-resort-casole-d-elsa.it.html

### 7. Bed & Breakfast Palazzo delle Erbe
- **id:** `bdc4e1bb-80ec-4ff3-baf5-2fdd9215c62e`
- **source:** onboarding
- **slug:** `bed-breakfast-palazzo-delle-erbe-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Via Roma, 66, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palazzo-delle-erbe-casole-d-elsa
- **sito:** http://www.palazzodellerbe.com/
- **Google Maps:** https://maps.google.com/?cid=7896045172930738363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palazzo-delle-erbe-casole-d-elsa.it.html

### 8. Borgo al Cerro
- **id:** `b78415c5-b3ff-49a2-8fb4-b442ca92dd18`
- **source:** onboarding
- **slug:** `borgo-al-cerro-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Localita' Podere Casanova, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-al-cerro-casole-d-elsa
- **sito:** http://www.borgoalcerro.com/
- **Google Maps:** https://maps.google.com/?cid=5113255026191566734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-al-cerro-casole-d-elsa.it.html

### 9. Castello di Casole, A Belmond Hotel, Tuscany
- **id:** `0df92670-024b-497b-87cf-e66c0451d8b9`
- **source:** onboarding
- **slug:** `castello-di-casole-a-belmond-hotel-tuscany-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Località Querceto, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-casole-a-belmond-hotel-tuscany-casole-d-elsa
- **sito:** https://www.belmond.com/hotels/europe/italy/tuscany/belmond-castello-di-casole/?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=16400630667838059584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-casole-a-belmond-hotel-tuscany-casole-d-elsa.it.html

### 10. Grecinella
- **id:** `f1b39303-bc0f-4402-9851-89b6becd2ef3`
- **source:** onboarding
- **slug:** `grecinella-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Loc. Grecinella, 28, SP27, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grecinella-casole-d-elsa
- **sito:** http://www.grecinella.com/
- **Google Maps:** https://maps.google.com/?cid=2920774978949989032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grecinella-casole-d-elsa.it.html

### 11. HOTEL AL VECCHIO PIETRETO
- **id:** `96156c82-d25f-4aac-a7c5-e852ff041970`
- **source:** onboarding
- **slug:** `hotel-al-vecchio-pietreto-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Strada Vicinale del Pietreto, 73, 53034 Colle di Val d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-vecchio-pietreto-casole-d-elsa
- **sito:** https://www.hotelpietreto.it/
- **Google Maps:** https://maps.google.com/?cid=3493084106164379660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-vecchio-pietreto-casole-d-elsa.it.html

### 12. HOTEL LA SELVA - HOLISTIC HOTEL
- **id:** `87adad06-cf19-44e1-b443-b41498f21441`
- **source:** onboarding
- **slug:** `hotel-la-selva-holistic-hotel-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Località Podere Pagliano, 22, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-selva-holistic-hotel-casole-d-elsa
- **sito:** https://madreselva.earth/
- **Google Maps:** https://maps.google.com/?cid=18139005085530142926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-selva-holistic-hotel-casole-d-elsa.it.html

### 13. Hotel Villa Belvedere
- **id:** `b5ce8b62-fe2b-4e1f-a49c-9d9e76342d96`
- **source:** onboarding
- **slug:** `hotel-villa-belvedere-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Via Senese, 53034 Loc. Belvedere, Colle Val d’Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-belvedere-casole-d-elsa
- **sito:** http://www.villabelvedere.com/
- **Google Maps:** https://maps.google.com/?cid=13521860962685467136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-belvedere-casole-d-elsa.it.html

### 14. La casa di Arianna
- **id:** `7e2d2475-c7ac-483e-a967-9f9082e746d9`
- **source:** onboarding
- **slug:** `la-casa-di-arianna-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-arianna-casole-d-elsa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6334649450807896575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-arianna-casole-d-elsa.it.html

### 15. La Peschiera Casole d'Elsa - Agriturismo
- **id:** `5fc457f7-92fe-460d-81c5-24f99ff93ab9`
- **source:** onboarding
- **slug:** `la-peschiera-casole-d-elsa-agriturismo-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Località Cavallano, 8, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-peschiera-casole-d-elsa-agriturismo-casole-d-elsa
- **sito:** https://www.ilcanneto.net/agriturismo-singolo.php?url=la-peschiera
- **Google Maps:** https://maps.google.com/?cid=10604989774593990834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-peschiera-casole-d-elsa-agriturismo-casole-d-elsa.it.html

### 16. Monti 1824 - Cottages & Apartments
- **id:** `d4567ae3-24a1-475e-bc04-885f40200760`
- **source:** onboarding
- **slug:** `monti-1824-cottages-apartments-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Viale della Rimembranza, 12, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monti-1824-cottages-apartments-casole-d-elsa
- **sito:** https://monti1824.com/
- **Google Maps:** https://maps.google.com/?cid=18349592713774176039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monti-1824-cottages-apartments-casole-d-elsa.it.html

### 17. Podere la Ciabatta
- **id:** `de057c21-2fcf-43da-a455-e93e2deafc0a`
- **source:** onboarding
- **slug:** `podere-la-ciabatta-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Località Monti, 16, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-la-ciabatta-casole-d-elsa
- **sito:** https://www.podereciabatta.com/
- **Google Maps:** https://maps.google.com/?cid=3196372600593488564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-la-ciabatta-casole-d-elsa.it.html

### 18. Relax Hotel Acquaviva – Tuscany Hills
- **id:** `70e44bcd-dc40-49f2-b57c-867146f8145e`
- **source:** onboarding
- **slug:** `relax-hotel-acquaviva-tuscany-hills-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Località Acquaviva, 1, 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-hotel-acquaviva-tuscany-hills-casole-d-elsa
- **sito:** https://www.acquavivasparelaxhotelcasole.it/it/
- **Google Maps:** https://maps.google.com/?cid=5504090143151363579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-hotel-acquaviva-tuscany-hills-casole-d-elsa.it.html

### 19. Ripostena
- **id:** `cbb3a437-bc5a-4bc4-9e5d-dcce2a4064b1`
- **source:** onboarding
- **slug:** `ripostena-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** 53031 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ripostena-casole-d-elsa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17374904521623376096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ripostena-casole-d-elsa.it.html

### 20. Sportland la badia
- **id:** `df4a4f73-35d5-4796-a520-1f1675efedcd`
- **source:** onboarding
- **slug:** `sportland-la-badia-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Via Liguria, 1, 53034 Colle di Val d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sportland-la-badia-casole-d-elsa
- **sito:** https://www.sportlandlabadia.it/
- **Google Maps:** https://maps.google.com/?cid=7431773809819714123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sportland-la-badia-casole-d-elsa.it.html

### 21. Tenuta Colombaio
- **id:** `87ddd735-5730-4133-84ee-e7205b694664`
- **source:** onboarding
- **slug:** `tenuta-colombaio-casole-d-elsa`
- **città:** Casole d'Elsa
- **indirizzo:** Loc. Colombaio, Viale della Rimembranza, 27, 53034 Casole d'Elsa SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-colombaio-casole-d-elsa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=818293789579699033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-colombaio-casole-d-elsa.it.html

### 22. Palazzo Tilli
- **id:** `06c0bdc0-c95a-4b17-a4cd-34ca891fb355`
- **source:** onboarding
- **slug:** `palazzo-tilli-casoli`
- **città:** Casoli
- **indirizzo:** Largo del Fiore, 1, 66043 Casoli CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-tilli-casoli
- **sito:** http://www.palazzotilli.it/
- **Google Maps:** https://maps.google.com/?cid=16439183461408498584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-tilli-casoli.it.html

### 23. B&B La Corte
- **id:** `6e2e9866-cc3e-4743-bc57-48da075f8fc6`
- **source:** onboarding
- **slug:** `b-b-la-corte-bubbiano`
- **città:** Casorate Primo
- **indirizzo:** Via Battisti, 48, 27022 Casorate Primo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-bubbiano
- **sito:** http://www.beblacorte.eu/
- **Google Maps:** https://maps.google.com/?cid=1632841608512655505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-bubbiano.it.html

### 24. Casa Dolce Casa
- **id:** `c0c01c98-7860-4b24-ab8a-b4387b4622c1`
- **source:** onboarding
- **slug:** `casa-dolce-casa-abbiategrasso`
- **città:** Casorate Primo
- **indirizzo:** Via Alessandro Santagostino, 59, 27022 Casorate Primo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dolce-casa-abbiategrasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16667793723237047497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dolce-casa-abbiategrasso.it.html

### 25. Air Bed - Milano Malpensa Airport
- **id:** `4cea8eb0-266d-460f-b57d-fb76b33299f8`
- **source:** onboarding
- **slug:** `air-bed-milano-malpensa-airport-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Marmolada, 5, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/air-bed-milano-malpensa-airport-casorate-sempione
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=423144808966405952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/air-bed-milano-malpensa-airport-casorate-sempione.it.html

### 26. B&B il Cortile
- **id:** `5e817a3b-92bd-43c0-86ee-078aaf2e0d0f`
- **source:** onboarding
- **slug:** `b-b-il-cortile-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Torino, 63, 21011 Casorate Sempione VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cortile-casorate-sempione
- **sito:** https://www.bebilcortilemalpensa.it/
- **Google Maps:** https://maps.google.com/?cid=14920111689359429579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cortile-casorate-sempione.it.html

### 27. B&B Il Poggio
- **id:** `0c5d3832-0053-40cb-9b02-7dbc55b0935f`
- **source:** onboarding
- **slug:** `b-b-il-poggio-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via S. Martino, 11, 21011 Casorate Sempione VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggio-casorate-sempione
- **sito:** http://www.ilpoggiodiste.it/
- **Google Maps:** https://maps.google.com/?cid=11142507466171872793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggio-casorate-sempione.it.html

### 28. B&B Il Pozzo Malpensa
- **id:** `0df2bf6e-068b-4655-8557-8ea80dd5cebb`
- **source:** onboarding
- **slug:** `b-b-il-pozzo-malpensa-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Piave, 17, 21011 Casorate Sempione VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pozzo-malpensa-casorate-sempione
- **sito:** http://www.bebmalpensa.it/
- **Google Maps:** https://maps.google.com/?cid=1602808477470505757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pozzo-malpensa-casorate-sempione.it.html

### 29. Hotel Osteria della Pista
- **id:** `0efe321c-910f-41b6-b29f-f56d2bcc28e1`
- **source:** onboarding
- **slug:** `hotel-osteria-della-pista-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Verbano, 1, 21011 Casorate Sempione VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-osteria-della-pista-casorate-sempione
- **sito:** http://www.osteriadellapista.com/
- **Google Maps:** https://maps.google.com/?cid=11792338139920240754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-osteria-della-pista-casorate-sempione.it.html

### 30. Hotel Ristorante Sempione
- **id:** `59e24984-1468-4054-8c10-1716632e9b78`
- **source:** onboarding
- **slug:** `hotel-ristorante-sempione-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Sempione, 69, 21011 Casorate Sempione VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sempione-casorate-sempione
- **sito:** http://www.sempionehotel.it/
- **Google Maps:** https://maps.google.com/?cid=906255775562635820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sempione-casorate-sempione.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
