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

## Batch 237 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Canciumati Di Certo Mario Francesco
- **id:** `1e2d0cb6-044c-4b61-846e-ecf00491e88b`
- **source:** onboarding
- **slug:** `agriturismo-canciumati-di-certo-mario-francesco-caccuri`
- **città:** Caccuri
- **indirizzo:** Contrada Canciumati, 1, 88833 Caccuri KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-canciumati-di-certo-mario-francesco-caccuri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8977681818849435641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-canciumati-di-certo-mario-francesco-caccuri.it.html

### 2. B&B IL BORGO di Maurizio Loria
- **id:** `1f7d4de5-9ff9-4c31-9bd4-6dcf76a4fc1a`
- **source:** onboarding
- **slug:** `b-b-il-borgo-di-maurizio-loria-caccuri`
- **città:** Caccuri
- **indirizzo:** Via Parte, 1, 88833 Caccuri KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borgo-di-maurizio-loria-caccuri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12768876430520534327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borgo-di-maurizio-loria-caccuri.it.html

### 3. Castello Di Caccuri Suites
- **id:** `d1208d5f-b23c-4eb9-abd1-79184a938179`
- **source:** onboarding
- **slug:** `castello-di-caccuri-suites-caccuri`
- **città:** Caccuri
- **indirizzo:** Salita Castello, 88833 Caccuri KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-caccuri-suites-caccuri
- **sito:** https://lucasrecommends.eu/relais-chateau-caccuri-italy
- **Google Maps:** https://maps.google.com/?cid=9426693972974476708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-caccuri-suites-caccuri.it.html

### 4. Grancia del Vurdoj
- **id:** `e91c6ca4-b1e7-4fad-a1a6-f9e8b7bdf0c9`
- **source:** onboarding
- **slug:** `grancia-del-vurdoj-caccuri`
- **città:** Caccuri
- **indirizzo:** Granciadelvurdoj@gmail.com, 88833 Caccuri KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grancia-del-vurdoj-caccuri
- **sito:** http://www.granciadelvurdoj.it/
- **Google Maps:** https://maps.google.com/?cid=1777781763814876330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grancia-del-vurdoj-caccuri.it.html

### 5. Villa di Gioia B&B
- **id:** `fc7a1e85-5d2c-470a-ae1c-49c21ef8c638`
- **source:** onboarding
- **slug:** `villa-di-gioia-b-b-caccuri`
- **città:** Caccuri
- **indirizzo:** Contrada Zifarelli, 3, 88833 Caccuri KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-gioia-b-b-caccuri
- **sito:** https://www.booking.com/Pulse-pSFsi9
- **Google Maps:** https://maps.google.com/?cid=13258545704150892603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-gioia-b-b-caccuri.it.html

### 6. Agriturismo Villa Brugolta
- **id:** `430e1efa-6577-4cdd-a563-38c390a15ef0`
- **source:** onboarding
- **slug:** `agriturismo-villa-brugolta-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** 21031 Cadegliano-Viconago VA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-brugolta-cadegliano-viconago
- **sito:** https://rafaelstravelexperience.com/agriturismo-villa-brugolta-italy
- **Google Maps:** https://maps.google.com/?cid=4175997315840172489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-brugolta-cadegliano-viconago.it.html

### 7. Az. Agri. piccoli frutti rossi
- **id:** `92028696-6c5d-4ec3-97d7-e8a2df376da7`
- **source:** onboarding
- **slug:** `az-agri-piccoli-frutti-rossi-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** località Cognolo, 21031 Cadegliano-Viconago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agri-piccoli-frutti-rossi-cadegliano-viconago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16337851270518971441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agri-piccoli-frutti-rossi-cadegliano-viconago.it.html

### 8. Minerva Residence
- **id:** `56de3192-8552-4344-a90b-c116816eec11`
- **source:** onboarding
- **slug:** `minerva-residence-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** Via Ponte Tresa, 60, 21031 Cadegliano-Viconago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/minerva-residence-cadegliano-viconago
- **sito:** http://www.minervaresidence.com/
- **Google Maps:** https://maps.google.com/?cid=890834926703455520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/minerva-residence-cadegliano-viconago.it.html

### 9. Rosso Di Sera
- **id:** `ccd67471-b392-4d9c-b5dc-b3f98bcc278a`
- **source:** onboarding
- **slug:** `rosso-di-sera-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** Via Camer, 8, 21031 Cadegliano-Viconago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosso-di-sera-cadegliano-viconago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16523963977786740477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosso-di-sera-cadegliano-viconago.it.html

### 10. Stampa 1968 Hotel e Ristorante
- **id:** `69712087-7da8-4f19-9a1f-b8ffa339afc9`
- **source:** onboarding
- **slug:** `stampa-1968-hotel-e-ristorante-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** Via Stampa, 3, 21031 Cadegliano-Viconago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stampa-1968-hotel-e-ristorante-cadegliano-viconago
- **sito:** https://www.stampa1968.com/
- **Google Maps:** https://maps.google.com/?cid=13128871303551031337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stampa-1968-hotel-e-ristorante-cadegliano-viconago.it.html

### 11. Villa Floreal, Ferienwohnungen
- **id:** `ad076dc9-4281-4eab-b656-79f895a13b76`
- **source:** onboarding
- **slug:** `villa-floreal-ferienwohnungen-cadegliano-viconago`
- **città:** Cadegliano-Viconago
- **indirizzo:** Via Francesco Monico, 30, 21031 Cadegliano-Viconago VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-floreal-ferienwohnungen-cadegliano-viconago
- **sito:** http://www.villa-floreal.com/
- **Google Maps:** https://maps.google.com/?cid=6025739333012511151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-floreal-ferienwohnungen-cadegliano-viconago.it.html

### 12. Agriturismo Aquila Nera
- **id:** `3cb5d9d6-2d77-4e9a-ba72-0432af199305`
- **source:** onboarding
- **slug:** `agriturismo-aquila-nera-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** RE, Via Ponte Forca, 65, 42023 Ponte Forca RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aquila-nera-cadelbosco-di-sopra
- **sito:** https://www.agriturismoaquilanera.it/
- **Google Maps:** https://maps.google.com/?cid=11130689275301975563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aquila-nera-cadelbosco-di-sopra.it.html

### 13. Agriturismo Due Papaveri
- **id:** `7e67ab35-53f6-4dae-9f79-bb02b8d7303d`
- **source:** onboarding
- **slug:** `agriturismo-due-papaveri-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Via Spinzola, 42, 41026 Benedello, Pavullo MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-due-papaveri-cadelbosco-di-sopra
- **sito:** http://www.duepapaveri.com/
- **Google Maps:** https://maps.google.com/?cid=16907788962452350045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-due-papaveri-cadelbosco-di-sopra.it.html

### 14. B&B Joseph joestar
- **id:** `62b7f0d9-bcde-4b4c-828d-8654368ad613`
- **source:** onboarding
- **slug:** `b-b-joseph-joestar-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Piazza della Pace J. Lennon, 1B, 42023 Cadelbosco di Sopra RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-joseph-joestar-cadelbosco-di-sopra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13921799317226846336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-joseph-joestar-cadelbosco-di-sopra.it.html

### 15. Casa Isabel
- **id:** `c3515951-3cff-44ed-b563-ce6baf3c5497`
- **source:** onboarding
- **slug:** `casa-isabel-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Via Caduti di Via Nuova, 6, 42023 Cadelbosco di Sopra RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-isabel-cadelbosco-di-sopra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3005389216545687624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-isabel-cadelbosco-di-sopra.it.html

### 16. IL CASALE Bed & Breakfast
- **id:** `454fc660-a0af-497c-ae4e-4563e4f4796e`
- **source:** onboarding
- **slug:** `il-casale-bed-breakfast-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Via Leonardo da Vinci, 23, 42023 Cadelbosco di Sotto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-bed-breakfast-cadelbosco-di-sopra
- **sito:** http://ilcasal.it/
- **Google Maps:** https://maps.google.com/?cid=3628851438265020941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-bed-breakfast-cadelbosco-di-sopra.it.html

### 17. Master Hotel
- **id:** `e396cf4f-3b0d-427b-acfa-8b461e162560`
- **source:** onboarding
- **slug:** `master-hotel-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Galleria Giuseppe Carretti, 3/a, 42023 Cadelbosco di Sopra RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/master-hotel-cadelbosco-di-sopra
- **sito:** http://www.master-hotel.net/
- **Google Maps:** https://maps.google.com/?cid=1255087089187231119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/master-hotel-cadelbosco-di-sopra.it.html

### 18. Ristorante Hotel Bar Gemmi
- **id:** `e2df1efb-9396-451c-86b4-7c00f2c51b8e`
- **source:** onboarding
- **slug:** `ristorante-hotel-bar-gemmi-cadelbosco-di-sopra`
- **città:** Cadelbosco di Sopra
- **indirizzo:** Via G. Marconi, 2, 42023 Cadelbosco di Sotto RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-bar-gemmi-cadelbosco-di-sopra
- **sito:** http://www.hotelgemmi.it/
- **Google Maps:** https://maps.google.com/?cid=5651181334990957423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-bar-gemmi-cadelbosco-di-sopra.it.html

### 19. Affittacamere R&B Emilia 54
- **id:** `66cd9dfa-2ab9-422b-9ad7-dbffffea4005`
- **source:** onboarding
- **slug:** `affittacamere-r-b-emilia-54-cadeo`
- **città:** Cadeo
- **indirizzo:** Via S. Rocco, 2, 29010 Cadeo PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-r-b-emilia-54-cadeo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4011888446522879317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-r-b-emilia-54-cadeo.it.html

### 20. La Scottina Relais & Bistrot
- **id:** `0a7e6e93-ed9b-48f1-a32d-7331c30d4fb6`
- **source:** onboarding
- **slug:** `la-scottina-relais-bistrot-cadeo`
- **città:** Cadeo
- **indirizzo:** Str. Riglio, snc, 29010 Cadeo PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scottina-relais-bistrot-cadeo
- **sito:** https://www.lascottina.it/
- **Google Maps:** https://maps.google.com/?cid=1615106706716380598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scottina-relais-bistrot-cadeo.it.html

### 21. Locanda Da Romano
- **id:** `b1f8ce8c-d3ab-4c92-95be-ae9267565ca4`
- **source:** onboarding
- **slug:** `locanda-da-romano-cadeo`
- **città:** Cadeo
- **indirizzo:** Via Emilia, 71, 29010 Cadeo PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-romano-cadeo
- **sito:** https://daromano.com/
- **Google Maps:** https://maps.google.com/?cid=3385959452095593898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-romano-cadeo.it.html

### 22. Albergo Palazzo Lodron Bertelli
- **id:** `7862b7ba-6720-4581-b33c-f93ff98b88de`
- **source:** onboarding
- **slug:** `albergo-palazzo-lodron-bertelli-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Piazza S. Antonio, 38080 Caderzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-palazzo-lodron-bertelli-caderzone-terme
- **sito:** http://www.palazzolodronbertelli.it/
- **Google Maps:** https://maps.google.com/?cid=162464936260017629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-palazzo-lodron-bertelli-caderzone-terme.it.html

### 23. B&B Casa Nostra
- **id:** `5f2be28d-4b3e-4cd9-aacf-4d552b713728`
- **source:** onboarding
- **slug:** `b-b-casa-nostra-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Via Regina Elena, 67/A, 38080 Caderzone Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-nostra-caderzone-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14405915324805985448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-nostra-caderzone-terme.it.html

### 24. B&B Piazzi.
- **id:** `3edc9a2e-e8a9-4694-bcc8-7c2d3b9d5e81`
- **source:** onboarding
- **slug:** `b-b-piazzi-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Via Bassett, 26, 38080 Caderzone Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazzi-caderzone-terme
- **sito:** https://www.visittrentino.info/it/dove-dormire/cerca-prenota/B-B-PIAZZI-Bed-Breakfast-Caderzone_ad-37069894
- **Google Maps:** https://maps.google.com/?cid=14013809386293401432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazzi-caderzone-terme.it.html

### 25. Hotel Regina Elena
- **id:** `22c8eb28-2acd-44ab-b13f-b3d785a57d91`
- **source:** onboarding
- **slug:** `hotel-regina-elena-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Via Regina Elena, 35, 38080 Caderzone Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-elena-caderzone-terme
- **sito:** https://www.reginaelena.com/
- **Google Maps:** https://maps.google.com/?cid=16325546862696629339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-elena-caderzone-terme.it.html

### 26. Hotel Rio
- **id:** `67dc609a-32a9-4272-851a-dde613cb2f61`
- **source:** onboarding
- **slug:** `hotel-rio-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Via A. Diaz, 34, 38080 Caderzone Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rio-caderzone-terme
- **sito:** https://www.hotel-rio.it/
- **Google Maps:** https://maps.google.com/?cid=15865419821005346000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rio-caderzone-terme.it.html

### 27. Maso del Brenta
- **id:** `4a1fce65-b05f-4406-bc5c-7ce0d4444f74`
- **source:** onboarding
- **slug:** `maso-del-brenta-caderzone-terme`
- **città:** Caderzone Terme
- **indirizzo:** Località Pan, 38080 Caderzone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maso-del-brenta-caderzone-terme
- **sito:** http://www.masodelbrenta.it/
- **Google Maps:** https://maps.google.com/?cid=14680210383737972201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maso-del-brenta-caderzone-terme.it.html

### 28. Bed and Breakfast Agostini Daniela
- **id:** `933d7be5-74de-4010-b202-4e6e98895712`
- **source:** onboarding
- **slug:** `bed-and-breakfast-agostini-daniela-cadoneghe`
- **città:** Cadoneghe
- **indirizzo:** Via Belvedere, 1, 35010 Cadoneghe PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-agostini-daniela-cadoneghe
- **sito:** http://www.bedpadova.com/
- **Google Maps:** https://maps.google.com/?cid=17067375263941353303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-agostini-daniela-cadoneghe.it.html

### 29. Villa Da Ponte
- **id:** `e8ef5f44-5890-4571-b930-2320e7122f61`
- **source:** onboarding
- **slug:** `villa-da-ponte-campodarsego`
- **città:** Cadoneghe
- **indirizzo:** Via Roma, 72, 35010 Cadoneghe PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-da-ponte-campodarsego
- **sito:** http://www.villadaponte.it/
- **Google Maps:** https://maps.google.com/?cid=15096814005934586386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-da-ponte-campodarsego.it.html

### 30. GreenRose Guest House
- **id:** `1af9300a-df34-4ae7-bc59-fc88dd01effe`
- **source:** onboarding
- **slug:** `greenrose-guest-house-cadrezzate-con-osmate`
- **città:** Cadrezzate con Osmate
- **indirizzo:** Via Maggiore, 10, 21062 Cadrezzate con Osmate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/greenrose-guest-house-cadrezzate-con-osmate
- **sito:** https://greenroselake.com/
- **Google Maps:** https://maps.google.com/?cid=4535214605413041491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/greenrose-guest-house-cadrezzate-con-osmate.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
