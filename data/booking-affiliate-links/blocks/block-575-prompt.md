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

## Batch 575 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. 700 Enolocanda
- **id:** `7b78a093-a699-4b1b-bf08-5193a674b45a`
- **source:** onboarding
- **slug:** `700-enolocanda-santa-giuletta`
- **città:** Santa Giuletta
- **indirizzo:** Via Castello, 31, 27046 Santa Giuletta PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/700-enolocanda-santa-giuletta
- **sito:** https://www.700enolocanda.it/
- **Google Maps:** https://maps.google.com/?cid=2368348345688267081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/700-enolocanda-santa-giuletta.it.html

### 2. Agriturismo Corte Montini
- **id:** `439894ad-8365-4f89-b971-eb39488d84d1`
- **source:** onboarding
- **slug:** `agriturismo-corte-montini-santa-giuletta`
- **città:** Santa Giuletta
- **indirizzo:** via edoardo montini, 1, 27046 Santa Giuletta PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-montini-santa-giuletta
- **sito:** https://www.cortemontini.it/
- **Google Maps:** https://maps.google.com/?cid=4316341760313994086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-montini-santa-giuletta.it.html

### 3. Azienda Agricola Borgo Santuletta
- **id:** `24208186-454b-4d27-93c6-e27ffebb9cde`
- **source:** onboarding
- **slug:** `azienda-agricola-borgo-santuletta-santa-giuletta`
- **città:** Santa Giuletta
- **indirizzo:** Cascina Giampietro, 1, 27046 Santa Giuletta PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-borgo-santuletta-santa-giuletta
- **sito:** http://www.borgosantuletta.com/
- **Google Maps:** https://maps.google.com/?cid=15074149045395077520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-borgo-santuletta-santa-giuletta.it.html

### 4. Beb l’ulivo
- **id:** `c322fc88-4215-4f38-9a9e-418d4eb31904`
- **source:** onboarding
- **slug:** `beb-l-ulivo-santa-giuletta`
- **città:** Santa Giuletta
- **indirizzo:** Strada Privata delle Robinie, 1, 27046 Santa Giuletta PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-l-ulivo-santa-giuletta
- **sito:** https://www.beblulivo.com/
- **Google Maps:** https://maps.google.com/?cid=17944963277723433252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-l-ulivo-santa-giuletta.it.html

### 5. Eight Paraggi
- **id:** `0d4dbb0e-9a90-4636-8f90-0a05a3ca28cf`
- **source:** onboarding
- **slug:** `eight-paraggi-santa-margherita-ligure`
- **città:** Santa Margherita Ligure
- **indirizzo:** Via Paraggi a mare, 8, 16038 Santa Margherita Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eight-paraggi-santa-margherita-ligure
- **sito:** https://paraggi.eighthotels.it/
- **Google Maps:** https://maps.google.com/?cid=3714404573333920744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eight-paraggi-santa-margherita-ligure.it.html

### 6. Hotel Argentina Portofino
- **id:** `1e5a91fa-d809-4d74-947d-69838f4b9a9f`
- **source:** onboarding
- **slug:** `hotel-argentina-portofino-santa-margherita-ligure`
- **città:** Santa Margherita Ligure
- **indirizzo:** Via Paraggi a Monte, 56, 16038 Santa Margherita Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-argentina-portofino-santa-margherita-ligure
- **sito:** https://www.hotelargentinaportofino.it/
- **Google Maps:** https://maps.google.com/?cid=3118669603287576819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-argentina-portofino-santa-margherita-ligure.it.html

### 7. Il Poeta Albergo
- **id:** `9f5e1f89-f504-4487-ab76-d11f3432c8e7`
- **source:** onboarding
- **slug:** `il-poeta-albergo-santa-maria-a-monte`
- **città:** Santa Maria A Monte
- **indirizzo:** Via Francesca Sud, 248, 56020 Santa Maria A Monte PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poeta-albergo-santa-maria-a-monte
- **sito:** http://www.hotelilpoeta.it/
- **Google Maps:** https://maps.google.com/?cid=12777884526983796100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poeta-albergo-santa-maria-a-monte.it.html

### 8. Antica Capua Bed and Breakfast
- **id:** `d3ebbb96-ea64-4d70-b393-4a7a9994d9b5`
- **source:** onboarding
- **slug:** `antica-capua-bed-and-breakfast-santa-maria-capua-vetere`
- **città:** Santa Maria Capua Vetere
- **indirizzo:** Via Alcide de Gasperi, 189, 81055 Santa Maria Capua Vetere CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-capua-bed-and-breakfast-santa-maria-capua-vetere
- **sito:** https://www.antica-capua.it/
- **Google Maps:** https://maps.google.com/?cid=17905109671571665503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-capua-bed-and-breakfast-santa-maria-capua-vetere.it.html

### 9. B&B Anfiteatro Campano
- **id:** `a3648bb2-1990-4a92-84ea-b5c4a97ed812`
- **source:** onboarding
- **slug:** `b-b-anfiteatro-campano-santa-maria-capua-vetere`
- **città:** Santa Maria Capua Vetere
- **indirizzo:** Via Pietro Mascagni, 14, 81055 Santa Maria Capua Vetere CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-anfiteatro-campano-santa-maria-capua-vetere
- **sito:** https://www.facebook.com/share/17BfaLHxEr/?mibextid=wwXIfr
- **Google Maps:** https://maps.google.com/?cid=2251031051750613311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-anfiteatro-campano-santa-maria-capua-vetere.it.html

### 10. Domus Antica Guest House
- **id:** `bfc93259-0eea-43d2-99ec-4b85116119c1`
- **source:** onboarding
- **slug:** `domus-antica-guest-house-santa-maria-capua-vetere`
- **città:** Santa Maria Capua Vetere
- **indirizzo:** Via Pietro Morelli, 13, 81055 Santa Maria Capua Vetere CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-antica-guest-house-santa-maria-capua-vetere
- **sito:** https://www.domusantica.it/
- **Google Maps:** https://maps.google.com/?cid=6490508501170163762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-antica-guest-house-santa-maria-capua-vetere.it.html

### 11. Royal Residence
- **id:** `b94bca53-9383-4af0-8914-ada813bd452a`
- **source:** onboarding
- **slug:** `royal-residence-santa-maria-capua-vetere`
- **città:** Santa Maria Capua Vetere
- **indirizzo:** Via Raffaele Uccella, 25, 81055 Santa Maria Capua Vetere CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-residence-santa-maria-capua-vetere
- **sito:** http://royalresidence.it/
- **Google Maps:** https://maps.google.com/?cid=12089326336670798751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-residence-santa-maria-capua-vetere.it.html

### 12. Albergo ristorante Doria
- **id:** `d7f005f6-a126-4147-a23f-42dd271d2463`
- **source:** onboarding
- **slug:** `albergo-ristorante-doria-santa-maria-coghinas`
- **città:** Santa Maria Coghinas
- **indirizzo:** Traversa S. Nicola, 07030 Santa Maria Coghinas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-doria-santa-maria-coghinas
- **sito:** https://albergo-ristorante-doria.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=7021364821830681304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-doria-santa-maria-coghinas.it.html

### 13. B&B da Donatella
- **id:** `81e8ac21-af55-46ec-b3d7-40be2a1b1d03`
- **source:** onboarding
- **slug:** `b-b-da-donatella-santa-maria-coghinas`
- **città:** Santa Maria Coghinas
- **indirizzo:** Viale Sardegna, 262, 07030 Santa Maria Coghinas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-donatella-santa-maria-coghinas
- **sito:** https://www.booking.com/Share-vOKzK9
- **Google Maps:** https://maps.google.com/?cid=17240470723474724202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-donatella-santa-maria-coghinas.it.html

### 14. Montiruju Hotel
- **id:** `40347d0e-e309-4966-ab58-07650fc87287`
- **source:** onboarding
- **slug:** `montiruju-hotel-santa-maria-coghinas`
- **città:** Santa Maria Coghinas
- **indirizzo:** Viale delle Terme, 1, 07030 Santa Maria Coghinas SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montiruju-hotel-santa-maria-coghinas
- **sito:** http://www.montirujuhotel.com/
- **Google Maps:** https://maps.google.com/?cid=11666421202355839317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montiruju-hotel-santa-maria-coghinas.it.html

### 15. B&B I Mulini
- **id:** `6e1ba13b-76d9-43a1-b184-0fc1f86f42ff`
- **source:** onboarding
- **slug:** `b-b-i-mulini-santa-maria-del-molise`
- **città:** Santa Maria del Molise
- **indirizzo:** G9XF+FW, 86096 Santa Maria del Molise IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-mulini-santa-maria-del-molise
- **sito:** https://rafcusano.wixstudio.io/bebimulini
- **Google Maps:** https://maps.google.com/?cid=15461046262911328455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-mulini-santa-maria-del-molise.it.html

### 16. Il campanile
- **id:** `54e6b1a9-2bfc-46f9-ad10-b94e1cf4b0db`
- **source:** onboarding
- **slug:** `il-campanile-bojano`
- **città:** Santa Maria del Molise
- **indirizzo:** Via Guglielmo Marconi, 3, 86096 Santa Maria del Molise IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-campanile-bojano
- **sito:** https://stayoly.eu/il-campanile-santa-maria-molise/
- **Google Maps:** https://maps.google.com/?cid=17806180197112914982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-campanile-bojano.it.html

### 17. Bosco Longhino - Az. Agr. vitivinicola e agrituristica
- **id:** `df1ead36-6f8f-4711-97d0-8a7a5b26aceb`
- **source:** onboarding
- **slug:** `bosco-longhino-az-agr-vitivinicola-e-agrituristi-santa-maria-della-versa`
- **città:** Santa Maria della Versa
- **indirizzo:** frazione MOLINO MARCONI, 27047 Santa Maria della Versa PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosco-longhino-az-agr-vitivinicola-e-agrituristi-santa-maria-della-versa
- **sito:** http://www.boscolonghino.it/
- **Google Maps:** https://maps.google.com/?cid=17412847390189192256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosco-longhino-az-agr-vitivinicola-e-agrituristi-santa-maria-della-versa.it.html

### 18. Bed & Breakfast Dimora d'Artista
- **id:** `3335463c-4e05-4ac3-9008-cd81cd8bb066`
- **source:** onboarding
- **slug:** `bed-breakfast-dimora-d-artista-santa-maria-maggiore`
- **città:** Santa Maria Maggiore
- **indirizzo:** Via Rossetti Valentini, 23, 28857 Santa Maria Maggiore VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-dimora-d-artista-santa-maria-maggiore
- **sito:** http://dimoradartista.it/
- **Google Maps:** https://maps.google.com/?cid=11597797069213485617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-dimora-d-artista-santa-maria-maggiore.it.html

### 19. Hotel Miramonti
- **id:** `8e4a5ce2-63a1-440c-8e12-f4f4b3affe1e`
- **source:** onboarding
- **slug:** `hotel-miramonti-santa-maria-maggiore`
- **città:** Santa Maria Maggiore
- **indirizzo:** Piazzale Armando Diaz, 3, 28857 Santa Maria Maggiore VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-santa-maria-maggiore
- **sito:** http://www.almiramonti.com/
- **Google Maps:** https://maps.google.com/?cid=9724005926086432595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-santa-maria-maggiore.it.html

### 20. La Casermetta - Santa Maria Maggiore
- **id:** `ce3cbb9e-e052-49a8-b16c-bb9a3f8d9fe9`
- **source:** onboarding
- **slug:** `la-casermetta-santa-maria-maggiore-santa-maria-maggiore`
- **città:** Santa Maria Maggiore
- **indirizzo:** Via Pittor G.Borgnis, 3, 28857 Santa Maria Maggiore VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casermetta-santa-maria-maggiore-santa-maria-maggiore
- **sito:** https://www.lacasermetta.com/
- **Google Maps:** https://maps.google.com/?cid=12870633613600196203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casermetta-santa-maria-maggiore-santa-maria-maggiore.it.html

### 21. Agriturismo Murikè
- **id:** `11e3ee0e-1741-44b9-b65e-0b3bc522d1e6`
- **source:** onboarding
- **slug:** `agriturismo-murike-santa-marina`
- **città:** Santa Marina
- **indirizzo:** 84067 Santa Marina SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-murike-santa-marina
- **sito:** http://www.murike.it/
- **Google Maps:** https://maps.google.com/?cid=13650870424330539034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-murike-santa-marina.it.html

### 22. B&B del Corso
- **id:** `c43c2340-06d0-4b49-8365-8d76f48df2f9`
- **source:** onboarding
- **slug:** `b-b-del-corso-santa-ninfa`
- **città:** Santa Ninfa
- **indirizzo:** Via Alessandro Manzoni, 4, 91029 Santa Ninfa TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-corso-santa-ninfa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17576993804158136502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-corso-santa-ninfa.it.html

### 23. Agriturismo e Winery FEUDO DI CASTELMOZZO
- **id:** `49df16fa-eee4-4e44-a316-421552fd74d0`
- **source:** onboarding
- **slug:** `agriturismo-e-winery-feudo-di-castelmozzo-santa-paolina`
- **città:** Santa Paolina
- **indirizzo:** Via Tuori, 23, 83030 Santa Paolina AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-winery-feudo-di-castelmozzo-santa-paolina
- **sito:** https://www.feudodicastelmozzo.it/
- **Google Maps:** https://maps.google.com/?cid=11476248733686869779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-winery-feudo-di-castelmozzo-santa-paolina.it.html

### 24. Azienda Agrituristica Biologica Il Querceto
- **id:** `4d455c7f-b739-4476-bf74-d3f04efe313e`
- **source:** onboarding
- **slug:** `azienda-agrituristica-biologica-il-querceto-andali`
- **città:** Santa Severina
- **indirizzo:** Località Cerzeto, 1, 88832 Santa Severina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-biologica-il-querceto-andali
- **sito:** http://ilquercetoagriturismo.myadj.it/
- **Google Maps:** https://maps.google.com/?cid=4405247447860647410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-biologica-il-querceto-andali.it.html

### 25. Azienda Agrituristica Le Puzelle
- **id:** `36a1c887-921a-4d39-8ceb-072c328ce9db`
- **source:** onboarding
- **slug:** `azienda-agrituristica-le-puzelle-andali`
- **città:** Santa Severina
- **indirizzo:** Località Puzelle, SS107bis, 88832 Santa Severina KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-le-puzelle-andali
- **sito:** http://www.lepuzelle.it/
- **Google Maps:** https://maps.google.com/?cid=10161969979907505577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-le-puzelle-andali.it.html

### 26. Hotel Castello di Santa Vittoria - Santa vittoria d’alba
- **id:** `5f8bfe80-a188-47a3-940d-6b3b109c594c`
- **source:** onboarding
- **slug:** `hotel-castello-di-santa-vittoria-santa-vittoria-carr`
- **città:** Santa Vittoria d'Alba
- **indirizzo:** Via Cagna, 4, 12069 Santa Vittoria d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castello-di-santa-vittoria-santa-vittoria-carr
- **sito:** https://www.hotelsantavittoria.com/
- **Google Maps:** https://maps.google.com/?cid=5027576606456434519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castello-di-santa-vittoria-santa-vittoria-carr.it.html

### 27. 3 Cannelle b&b e Bike Hotel
- **id:** `a778f980-8fea-4ddc-af9f-a3ac1990048a`
- **source:** onboarding
- **slug:** `3-cannelle-b-b-e-bike-hotel-camerata-nuova`
- **città:** Sante Marie
- **indirizzo:** Via Roma, 24, 67067 Sante Marie AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/3-cannelle-b-b-e-bike-hotel-camerata-nuova
- **sito:** http://www.3cannellebb.it/
- **Google Maps:** https://maps.google.com/?cid=9903014259211239067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/3-cannelle-b-b-e-bike-hotel-camerata-nuova.it.html

### 28. Agriturismo L'antico Pioppo
- **id:** `4ae3a4f1-59bb-4f3f-8156-e48d4c4acad4`
- **source:** onboarding
- **slug:** `agriturismo-l-antico-pioppo-santena`
- **città:** Santena
- **indirizzo:** Via Badini Confalonieri, 28, 10026 Santena TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antico-pioppo-santena
- **sito:** http://www.anticopioppo.it/
- **Google Maps:** https://maps.google.com/?cid=5936938574206078382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antico-pioppo-santena.it.html

### 29. Cascina Lai - Camere private in affitto
- **id:** `8f688152-1458-402d-ba91-45d5745accda`
- **source:** onboarding
- **slug:** `cascina-lai-camere-private-in-affitto-casalgrasso`
- **città:** Santena
- **indirizzo:** Via Luserna, 7, 10026 Santena TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-lai-camere-private-in-affitto-casalgrasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3758160469812515275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-lai-camere-private-in-affitto-casalgrasso.it.html

### 30. Relais San Maurizio
- **id:** `eaa65445-d256-4e28-a052-ecdc0fc62ac4`
- **source:** onboarding
- **slug:** `relais-san-maurizio-carr`
- **città:** Santo Stefano Belbo
- **indirizzo:** Località San Maurizio, 39, 12058 Santo Stefano Belbo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-maurizio-carr
- **sito:** http://www.relaissanmaurizio.it/
- **Google Maps:** https://maps.google.com/?cid=1666578247864660085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-maurizio-carr.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
