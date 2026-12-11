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

## Batch 615 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Valle del Tevere
- **id:** `4416246d-20a6-400c-b213-34b9d1096889`
- **source:** onboarding
- **slug:** `la-valle-del-tevere-cantalupo-in-sabina`
- **città:** Torrita Tiberina
- **indirizzo:** Borgo Regina Margherita, 46, 00060 Torrita Tiberina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-del-tevere-cantalupo-in-sabina
- **sito:** https://www.lavalledeltevere.it/
- **Google Maps:** https://maps.google.com/?cid=902774164158173111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-del-tevere-cantalupo-in-sabina.it.html

### 2. Albergo Villa Viola
- **id:** `beee18ef-0d7c-4840-814c-b52dfc8296d0`
- **source:** onboarding
- **slug:** `albergo-villa-viola-tortona`
- **città:** Tortona
- **indirizzo:** Via S. Devani, 33, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-viola-tortona
- **sito:** http://www.albergovillaviola.it/
- **Google Maps:** https://maps.google.com/?cid=1581782012309249646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-viola-tortona.it.html

### 3. casa cigana
- **id:** `e98be855-9c62-4845-a7ec-3397d519fa7c`
- **source:** onboarding
- **slug:** `casa-cigana-tortona`
- **città:** Tortona
- **indirizzo:** Strada Comunale per Vho, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cigana-tortona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12032297410154544450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cigana-tortona.it.html

### 4. Casa della seteria Sironi
- **id:** `1cfe2569-c8dc-4546-ad4e-9edd844aefb9`
- **source:** onboarding
- **slug:** `casa-della-seteria-sironi-tortona`
- **città:** Tortona
- **indirizzo:** Via Calcinara Ottone, 6, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-seteria-sironi-tortona
- **sito:** http://www.casaseteriasironi.it/
- **Google Maps:** https://maps.google.com/?cid=9313403864937938373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-seteria-sironi-tortona.it.html

### 5. Cascina Folletto
- **id:** `eee621b8-98d4-4ad7-8596-96af72e2e814`
- **source:** onboarding
- **slug:** `cascina-folletto-tortona`
- **città:** Tortona
- **indirizzo:** SC Veneziana, 9, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-folletto-tortona
- **sito:** https://www.cascinafolletto.com/
- **Google Maps:** https://maps.google.com/?cid=8244512102041029710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-folletto-tortona.it.html

### 6. Hotel Motel 2 Tortona
- **id:** `0a07fff5-f6f7-44c0-a1ee-6ba4ae423c11`
- **source:** onboarding
- **slug:** `hotel-motel-2-tortona-tortona`
- **città:** Tortona
- **indirizzo:** SP211, 14, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-2-tortona-tortona
- **sito:** https://www.motel2.it/
- **Google Maps:** https://maps.google.com/?cid=5821121088975836194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-2-tortona-tortona.it.html

### 7. Hotel Oasi Bar Ristorante
- **id:** `2aa7868c-8c57-4a8f-9797-022af4945f5e`
- **source:** onboarding
- **slug:** `hotel-oasi-bar-ristorante-tortona`
- **città:** Tortona
- **indirizzo:** Strada Statale per Voghera, 87, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-oasi-bar-ristorante-tortona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2986862424381014612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-oasi-bar-ristorante-tortona.it.html

### 8. Hotel Villa Giulia
- **id:** `ef963add-d53e-4644-85d9-5b13d54422f9`
- **source:** onboarding
- **slug:** `hotel-villa-giulia-tortona`
- **città:** Tortona
- **indirizzo:** Strada Statale per Alessandria, 7/A, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-giulia-tortona
- **sito:** http://www.villagiulia-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=4746035166088325801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-giulia-tortona.it.html

### 9. Il Carrettino Country Hotel tortona
- **id:** `55b927d3-d64b-4e25-9541-9ab553b76000`
- **source:** onboarding
- **slug:** `il-carrettino-country-hotel-tortona-tortona`
- **città:** Tortona
- **indirizzo:** Strada Provinciale per Pozzolo Formigaro, 15, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-carrettino-country-hotel-tortona-tortona
- **sito:** https://www.ilcarrettino.com/
- **Google Maps:** https://maps.google.com/?cid=9845127971791724721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-carrettino-country-hotel-tortona-tortona.it.html

### 10. LA BEDOLLA ‘41
- **id:** `fddf38cc-055e-45ae-b451-fbd66fe127b7`
- **source:** onboarding
- **slug:** `la-bedolla-41-tortona`
- **città:** Tortona
- **indirizzo:** Str. Bedolla, 41, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bedolla-41-tortona
- **sito:** http://la-bedolla-41.org.es/
- **Google Maps:** https://maps.google.com/?cid=14708963230594185923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bedolla-41-tortona.it.html

### 11. MontecarloB&B
- **id:** `9b1bf36a-211c-4283-8a3c-f3560287789a`
- **source:** onboarding
- **slug:** `montecarlob-b-tortona`
- **città:** Tortona
- **indirizzo:** SP130, 17, 15057 Tortona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montecarlob-b-tortona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7789436414626621617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montecarlob-b-tortona.it.html

### 12. Hotel Brutium
- **id:** `adb47fef-46ee-4836-aa01-29ff5c67351b`
- **source:** onboarding
- **slug:** `hotel-brutium-tortora`
- **città:** Tortora
- **indirizzo:** contrada sarre, 5, 87020 Tortora CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brutium-tortora
- **sito:** https://hotelbrutium.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=17593644496792937309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brutium-tortora.it.html

### 13. Hotel La Loggia
- **id:** `a51e6a9d-9537-4af0-8f52-8bad6f49308e`
- **source:** onboarding
- **slug:** `hotel-la-loggia-tortora`
- **città:** Tortora
- **indirizzo:** Centro storico, 87020 Tortora CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-loggia-tortora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12107800943534761987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-loggia-tortora.it.html

### 14. Casa Vacanze Il Melograno
- **id:** `f760a938-4961-4a55-9c28-c4e5faab8588`
- **source:** onboarding
- **slug:** `casa-vacanze-il-melograno-tortorella`
- **città:** Tortorella
- **indirizzo:** via, Via Giuseppe Garibaldi, 1, 84030 Tortorella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-il-melograno-tortorella
- **sito:** https://casa-vacanze-il-melograno.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=4524557238407263335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-il-melograno-tortorella.it.html

### 15. Casa Vacanze Nicola e Lina
- **id:** `b434f28c-971a-4a5a-8ef4-d75a34ac1b23`
- **source:** onboarding
- **slug:** `casa-vacanze-nicola-e-lina-tortorella`
- **città:** Tortorella
- **indirizzo:** Piazza Umberto I, 84030 Tortorella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-nicola-e-lina-tortorella
- **sito:** https://mymenuweb.com/it/restaurants/785777/?utm_source=google_profile&utm_medium=google_profile&utm_campaign=admin
- **Google Maps:** https://maps.google.com/?cid=7456506737223228704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-nicola-e-lina-tortorella.it.html

### 16. Masseria Agromusicale Cata Catascia
- **id:** `13ae2ef8-178e-4181-901e-ba7266fd7cd3`
- **source:** onboarding
- **slug:** `masseria-agromusicale-cata-catascia-tortorella`
- **città:** Tortorella
- **indirizzo:** contrada San Nicola, snc, 84030 Tortorella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-agromusicale-cata-catascia-tortorella
- **sito:** https://www.masseriacatacatascia.it/
- **Google Maps:** https://maps.google.com/?cid=17857861122313284563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-agromusicale-cata-catascia-tortorella.it.html

### 17. Tenuta Vallina
- **id:** `36a13c7a-659a-49c1-8a14-15a532b454c4`
- **source:** onboarding
- **slug:** `tenuta-vallina-tortorella`
- **città:** Tortorella
- **indirizzo:** Contrada Vallina, 84030 Tortorella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-vallina-tortorella
- **sito:** http://www.tenutavallina.it/
- **Google Maps:** https://maps.google.com/?cid=7609017727884265793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-vallina-tortorella.it.html

### 18. Il Parco Sul Mare Resort & SPA
- **id:** `9a0e6a98-5a54-4852-b415-72ea525de94b`
- **source:** onboarding
- **slug:** `il-parco-sul-mare-resort-spa-tortoreto`
- **città:** Tortoreto
- **indirizzo:** Via Vascello, 17A, 64018 Tortoreto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-parco-sul-mare-resort-spa-tortoreto
- **sito:** http://www.ilparcosulmare.com/
- **Google Maps:** https://maps.google.com/?cid=9792866672151356086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-parco-sul-mare-resort-spa-tortoreto.it.html

### 19. Villa Floriana
- **id:** `71fa37bd-b310-45e2-9e61-3d2c40b605b8`
- **source:** onboarding
- **slug:** `villa-floriana-tortoreto`
- **città:** Tortoreto
- **indirizzo:** Via dell'Acquedotto, 2, 64018 Tortoreto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-floriana-tortoreto
- **sito:** http://www.villafloriana.com/
- **Google Maps:** https://maps.google.com/?cid=480094835721774980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-floriana-tortoreto.it.html

### 20. Agriturismo Fontanapietra
- **id:** `b3e3fd38-6867-4a45-a510-a83db526c5f7`
- **source:** onboarding
- **slug:** `agriturismo-fontanapietra-tortorici`
- **città:** Tortorici
- **indirizzo:** Contrada Colla, 8, 98078 Tortorici ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fontanapietra-tortorici
- **sito:** http://www.agriturismofontanapietra.it/
- **Google Maps:** https://maps.google.com/?cid=10879638796501578781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fontanapietra-tortorici.it.html

### 21. B&B MARA E MONTI
- **id:** `7fa59550-2342-47da-a38c-a02017daed30`
- **source:** onboarding
- **slug:** `b-b-mara-e-monti-tossicia`
- **città:** Tossicia
- **indirizzo:** Fraz. Case Vaddino-Chiarino. snc, 64049 Tossicia TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mara-e-monti-tossicia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13535900524750149655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mara-e-monti-tossicia.it.html

### 22. Casa di Anna
- **id:** `155b6bc1-5315-4c31-ad18-4987b1382ad7`
- **source:** onboarding
- **slug:** `casa-di-anna-tovo-san-giacomo`
- **città:** Tovo San Giacomo
- **indirizzo:** Via Madonna della Neve, 78, 17020 Tovo San Giacomo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-anna-tovo-san-giacomo
- **sito:** https://www.facebook.com/BB-Casa-di-Anna-112960507028597
- **Google Maps:** https://maps.google.com/?cid=11453262412532670112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-anna-tovo-san-giacomo.it.html

### 23. Relais Il Casale
- **id:** `d1954ff5-8574-4bab-97c4-6533264b2c40`
- **source:** onboarding
- **slug:** `relais-il-casale-tovo-san-giacomo`
- **città:** Tovo San Giacomo
- **indirizzo:** Via Briffi, 22, 17020 Tovo San Giacomo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-casale-tovo-san-giacomo
- **sito:** http://www.ilcasale.it/
- **Google Maps:** https://maps.google.com/?cid=9547471508647671526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-casale-tovo-san-giacomo.it.html

### 24. Affittacamere Azzarello
- **id:** `f3424c03-2779-4934-8625-1781c4e9f0aa`
- **source:** onboarding
- **slug:** `affittacamere-azzarello-trabia`
- **città:** Trabia
- **indirizzo:** Via Piani 32, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-azzarello-trabia
- **sito:** https://homeit.cyou/affittacamere-azzarello-8doc6b
- **Google Maps:** https://maps.google.com/?cid=11705382476674150417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-azzarello-trabia.it.html

### 25. B&B A' NASSA
- **id:** `09deec70-13b5-400b-8b3c-839982c64851`
- **source:** onboarding
- **slug:** `b-b-a-nassa-trabia`
- **città:** Trabia
- **indirizzo:** Via Cascino, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-nassa-trabia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8771179640511708363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-nassa-trabia.it.html

### 26. B&B Benvenuti al Sud
- **id:** `fe0c8695-3005-40a3-854e-565c4f5e5f27`
- **source:** onboarding
- **slug:** `b-b-benvenuti-al-sud-trabia`
- **città:** Trabia
- **indirizzo:** Via Roccazzo, 11, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benvenuti-al-sud-trabia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5640702763623776714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benvenuti-al-sud-trabia.it.html

### 27. B&B Giardino dei Cedri
- **id:** `54743ecc-4355-454b-b008-91a2b5e25170`
- **source:** onboarding
- **slug:** `b-b-giardino-dei-cedri-trabia`
- **città:** Trabia
- **indirizzo:** Via Giardini 1, a, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giardino-dei-cedri-trabia
- **sito:** https://www.giardinodeicedri.com/
- **Google Maps:** https://maps.google.com/?cid=4239399893366394610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giardino-dei-cedri-trabia.it.html

### 28. Bed and Breakfast "La casa gialla"
- **id:** `eaa1f684-63f8-4d9d-9088-7c08886fb4bb`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-gialla-trabia`
- **città:** Trabia
- **indirizzo:** Via Piani 14, 10, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-gialla-trabia
- **sito:** http://www.lacasagialla.biz/
- **Google Maps:** https://maps.google.com/?cid=14398780950528276237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-gialla-trabia.it.html

### 29. Bed And Breakfast Ulivo
- **id:** `0de94381-cb01-483a-87c4-984b0003fcd9`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ulivo-trabia`
- **città:** Trabia
- **indirizzo:** Via Ettore Maiorana, 75, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ulivo-trabia
- **sito:** https://www.bedandbreakfastulivo.it/
- **Google Maps:** https://maps.google.com/?cid=14640485395332059636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ulivo-trabia.it.html

### 30. Casa Siciliana Altarbiah
- **id:** `f0ffc7ae-32e8-4c77-a939-e48e58e59437`
- **source:** onboarding
- **slug:** `casa-siciliana-altarbiah-trabia`
- **città:** Trabia
- **indirizzo:** Contrada Spinasanta, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-siciliana-altarbiah-trabia
- **sito:** https://casasicilianaaltarbiah.com/
- **Google Maps:** https://maps.google.com/?cid=11262110326068373745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-siciliana-altarbiah-trabia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
