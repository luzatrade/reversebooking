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

## Batch 239 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bellini Bed and Breakfast
- **id:** `869e9b8c-1a59-4530-9dec-fbd6643b1d0f`
- **source:** onboarding
- **slug:** `bellini-bed-and-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Vincenzo Bellini, 21, 09128 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellini-bed-and-breakfast-cagliari
- **sito:** http://www.bellinibedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=1638743586372342833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellini-bed-and-breakfast-cagliari.it.html

### 2. CAGLIARI
- **id:** `505b6ae4-ac89-4d64-b41a-477c47c2693d`
- **source:** onboarding
- **slug:** `cagliari-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Giambattista Morgagni, 7, 09126 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cagliari-cagliari
- **sito:** http://www.antanabb.com/
- **Google Maps:** https://maps.google.com/?cid=2468354479483686031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cagliari-cagliari.it.html

### 3. Cagliari Old Town B&B
- **id:** `8e381aaf-8b8f-41c6-809d-e57d694f1146`
- **source:** onboarding
- **slug:** `cagliari-old-town-b-b-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Vittorio Porcile, 11, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cagliari-old-town-b-b-cagliari
- **sito:** https://www.cagliarioldtown.com/
- **Google Maps:** https://maps.google.com/?cid=6904117642143774053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cagliari-old-town-b-b-cagliari.it.html

### 4. CRAMU Bed & Breakfast
- **id:** `16a87174-beb2-4d1b-9232-b5aaf47e2ef4`
- **source:** onboarding
- **slug:** `cramu-bed-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Viale Trieste, 6, 09123 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cramu-bed-breakfast-cagliari
- **sito:** https://www.cramu.it/
- **Google Maps:** https://maps.google.com/?cid=18072014522808197104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cramu-bed-breakfast-cagliari.it.html

### 5. Dome
- **id:** `23a6f581-6b6c-4cfc-aed8-581212a71c9c`
- **source:** onboarding
- **slug:** `dome-cagliari`
- **città:** Cagliari
- **indirizzo:** Corso Vittorio Emanuele II, 1, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dome-cagliari
- **sito:** https://domecagliari.com/
- **Google Maps:** https://maps.google.com/?cid=16700737623219702713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dome-cagliari.it.html

### 6. Holiday Inn Cagliari
- **id:** `cdd95fe5-0c9d-4ead-8e8a-3874bc1bdaff`
- **source:** onboarding
- **slug:** `holiday-inn-cagliari-cagliari`
- **città:** Cagliari
- **indirizzo:** Viale Umberto Ticca, 23, 09122 Cagliari CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-inn-cagliari-cagliari
- **sito:** https://www.hicagliari.com/
- **Google Maps:** https://maps.google.com/?cid=9593876843713376092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-inn-cagliari-cagliari.it.html

### 7. Il Cagliarese B&B
- **id:** `838f5ce9-4705-48bb-8b2e-092eb97b5796`
- **source:** onboarding
- **slug:** `il-cagliarese-b-b-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Vittorio Porcile, 19, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cagliarese-b-b-cagliari
- **sito:** http://www.ilcagliarese.com/
- **Google Maps:** https://maps.google.com/?cid=5808817882024770017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cagliarese-b-b-cagliari.it.html

### 8. Magnini Rooms
- **id:** `b7b813d6-e3c8-42c0-92c9-0b5654f07d3b`
- **source:** onboarding
- **slug:** `magnini-rooms-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Roma, 121, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magnini-rooms-cagliari
- **sito:** https://smarthotelstay.com/magnini-rooms-cagliari/
- **Google Maps:** https://maps.google.com/?cid=13890127913927901467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magnini-rooms-cagliari.it.html

### 9. Sa Domu Cheta
- **id:** `64563239-024d-45d3-925b-68b7285fbf15`
- **source:** onboarding
- **slug:** `sa-domu-cheta-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Porto Scalas, 30, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-domu-cheta-cagliari
- **sito:** http://www.sadomucheta.it/
- **Google Maps:** https://maps.google.com/?cid=13378504442717981876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-domu-cheta-cagliari.it.html

### 10. Sa mama 'e su sole - Bed and breakfast
- **id:** `012fc5d2-177f-4271-babf-47829b753b09`
- **source:** onboarding
- **slug:** `sa-mama-e-su-sole-bed-and-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Sant'Ignazio da Laconi, 26, 09123 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-mama-e-su-sole-bed-and-breakfast-cagliari
- **sito:** https://www.samamaesusole.it/
- **Google Maps:** https://maps.google.com/?cid=2351683325822825050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-mama-e-su-sole-bed-and-breakfast-cagliari.it.html

### 11. Sa Sindria - Cagliari
- **id:** `43dd0e68-0174-4aa0-a1d6-6477dffc0cc3`
- **source:** onboarding
- **slug:** `sa-sindria-cagliari-cagliari`
- **città:** Cagliari
- **indirizzo:** Viale Sant'Avendrace, 351, 09122 Cagliari CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-sindria-cagliari-cagliari
- **sito:** https://bbsasindria.wixsite.com/cagliari
- **Google Maps:** https://maps.google.com/?cid=17142621597174857191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-sindria-cagliari-cagliari.it.html

### 12. TigellioTre Bed and Breakfast
- **id:** `d4ec35e7-530a-40fd-a372-33ba13cd6d98`
- **source:** onboarding
- **slug:** `tigelliotre-bed-and-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Tigellio, 3, 09123 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tigelliotre-bed-and-breakfast-cagliari
- **sito:** http://www.tigelliotre.com/
- **Google Maps:** https://maps.google.com/?cid=17463566772788720767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tigelliotre-bed-and-breakfast-cagliari.it.html

### 13. Residenza Santa Valeria
- **id:** `bd4d5b4f-68a7-44b4-b1b9-d2a3bb79c622`
- **source:** onboarding
- **slug:** `residenza-santa-valeria-caglio`
- **città:** Caglio
- **indirizzo:** Via Giovanni Segantini, 14, 22030 Caglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-santa-valeria-caglio
- **sito:** https://vacation-stays.com/residenza-santa-valeria-2-italy
- **Google Maps:** https://maps.google.com/?cid=10426829482052090650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-santa-valeria-caglio.it.html

### 14. Sara Hotel
- **id:** `47a8cf86-092a-446b-9b5a-4c8d392d0bda`
- **source:** onboarding
- **slug:** `sara-hotel-caglio`
- **città:** Caglio
- **indirizzo:** Via Santa Valeria, 10, 22030 Caglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sara-hotel-caglio
- **sito:** http://www.hotelsaracaglio.it/
- **Google Maps:** https://maps.google.com/?cid=10072614350880890896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sara-hotel-caglio.it.html

### 15. Agriturismo Cupello
- **id:** `8289a84a-bebd-4b15-a9e3-ef49e2aeb61c`
- **source:** onboarding
- **slug:** `agriturismo-cupello-antrodoco`
- **città:** Cagnano Amiterno
- **indirizzo:** Via Amiternum, 1, 67012 Cagnano Amiterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cupello-antrodoco
- **sito:** http://www.agricupello.it/
- **Google Maps:** https://maps.google.com/?cid=13939660246854188924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cupello-antrodoco.it.html

### 16. Bed and Breakfast Emilia
- **id:** `ad6f6d60-149b-43c7-aec3-70587948a824`
- **source:** onboarding
- **slug:** `bed-and-breakfast-emilia-amatrice`
- **città:** Cagnano Amiterno
- **indirizzo:** Via del Campo Sportivo, 2, 67012 Cagnano Amiterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-emilia-amatrice
- **sito:** http://bnb-emilia.com.es/
- **Google Maps:** https://maps.google.com/?cid=6608335690265838037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-emilia-amatrice.it.html

### 17. Hotel Ristorante Pizzeria Il Giardino
- **id:** `fcf0dae8-c5e3-4035-8f09-556c6bf2de72`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-il-giardino-cagnano-amiterno`
- **città:** Cagnano Amiterno
- **indirizzo:** Via Sallustio, 12, 67012 Cagnano Amiterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-il-giardino-cagnano-amiterno
- **sito:** https://hotel-ristorante-pizzeria-il-giardino.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=2171051228825455855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-il-giardino-cagnano-amiterno.it.html

### 18. Le stanze di Bacco
- **id:** `0bd11919-2aa5-42be-947a-06f8a9d45afa`
- **source:** onboarding
- **slug:** `le-stanze-di-bacco-cagnano-amiterno`
- **città:** Cagnano Amiterno
- **indirizzo:** Via S. Giovanni, 53, 67012 Cagnano Amiterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-bacco-cagnano-amiterno
- **sito:** https://dibacco.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=15409622793449756963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-bacco-cagnano-amiterno.it.html

### 19. San Donato Golf Resort & Spa
- **id:** `b2a8e377-4593-405f-b466-70c4ecb563ff`
- **source:** onboarding
- **slug:** `san-donato-golf-resort-spa-cagnano-amiterno`
- **città:** Cagnano Amiterno
- **indirizzo:** S.P. per Menzano snc, 67100 Santi di Preturo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-donato-golf-resort-spa-cagnano-amiterno
- **sito:** http://www.sandonatogolf.it/
- **Google Maps:** https://maps.google.com/?cid=18265939962663275491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-donato-golf-resort-spa-cagnano-amiterno.it.html

### 20. Agriturismo Morus Alba Gargano
- **id:** `3e3a6ac7-69e2-4a69-89cd-09e88006d5e3`
- **source:** onboarding
- **slug:** `agriturismo-morus-alba-gargano-cagnano-varano`
- **città:** Cagnano Varano
- **indirizzo:** Via Torre Varano, 40, 71010 Foce Varano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-morus-alba-gargano-cagnano-varano
- **sito:** https://morusalbagargano.com/
- **Google Maps:** https://maps.google.com/?cid=5876763882887098288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-morus-alba-gargano-cagnano-varano.it.html

### 21. B&B Atlantide
- **id:** `a719ed0a-025b-465d-a735-cb21c90ba536`
- **source:** onboarding
- **slug:** `b-b-atlantide-cagnano-varano`
- **città:** Cagnano Varano
- **indirizzo:** Corso Pietro Giannone, 158, 71010 Cagnano Varano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-atlantide-cagnano-varano
- **sito:** http://www.atlantidebeb.it/
- **Google Maps:** https://maps.google.com/?cid=15296713978321564542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-atlantide-cagnano-varano.it.html

### 22. B&B Tancredi
- **id:** `d96e1aef-3377-4620-ac09-ef5de98c5a73`
- **source:** onboarding
- **slug:** `b-b-tancredi-cagnano-varano`
- **città:** Cagnano Varano
- **indirizzo:** Via G. Marconi, 2, 71010 Cagnano Varano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tancredi-cagnano-varano
- **sito:** https://alisastraveltips.com/b-amp-b-tancredi-italy
- **Google Maps:** https://maps.google.com/?cid=16523488542488188246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tancredi-cagnano-varano.it.html

### 23. B&B Torre Del Lago
- **id:** `65731b80-4dda-4fea-8305-8ac3237ec3c9`
- **source:** onboarding
- **slug:** `b-b-torre-del-lago-cagnano-varano`
- **città:** Cagnano Varano
- **indirizzo:** Via Torre Varano, 78, 71010 Foce Varano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-del-lago-cagnano-varano
- **sito:** http://www.bbtorredellago.net/
- **Google Maps:** https://maps.google.com/?cid=7338474120411149369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-del-lago-cagnano-varano.it.html

### 24. Agriturismo La Monaca
- **id:** `9caca897-c490-4fdb-b19a-c1b4c5987416`
- **source:** onboarding
- **slug:** `agriturismo-la-monaca-caianello`
- **città:** Caianello
- **indirizzo:** Via Vecchia Ceraselle, 81059 Caianello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-monaca-caianello
- **sito:** http://www.agriturismolamonaca.it/
- **Google Maps:** https://maps.google.com/?cid=14887812600606552426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-monaca-caianello.it.html

### 25. Casa della nonna b&b
- **id:** `1a9f8029-0624-48a8-b420-d87f340dbf12`
- **source:** onboarding
- **slug:** `casa-della-nonna-b-b-caianello`
- **città:** Caianello
- **indirizzo:** Via de Quattro, 81058 Vairano Scalo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-nonna-b-b-caianello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16095360024684587732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-nonna-b-b-caianello.it.html

### 26. Golden Residence
- **id:** `346335ea-7e43-4c58-8c61-7798b4020c99`
- **source:** onboarding
- **slug:** `golden-residence-caianello`
- **città:** Caianello
- **indirizzo:** Traversa I, Via Ceraselle, 30, 81059 Caianello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golden-residence-caianello
- **sito:** http://www.goldencafe.it/golden-residence/
- **Google Maps:** https://maps.google.com/?cid=7456738928288280818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golden-residence-caianello.it.html

### 27. Re Di Cuori Hotel
- **id:** `d34a4400-0636-4a00-8708-a4a5502cdac6`
- **source:** onboarding
- **slug:** `re-di-cuori-hotel-caianello`
- **città:** Caianello
- **indirizzo:** Via Ceraselle, 156, 81059 Caianello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/re-di-cuori-hotel-caianello
- **sito:** http://www.hotelredicuori.it/
- **Google Maps:** https://maps.google.com/?cid=1903379487039440910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/re-di-cuori-hotel-caianello.it.html

### 28. Villa Rosanna b&b
- **id:** `7973ff45-b8c4-44e3-b1ab-a824ed6619cd`
- **source:** onboarding
- **slug:** `villa-rosanna-b-b-caianello`
- **città:** Caianello
- **indirizzo:** Via Santo Spirito, 2, 81058 Caianello CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosanna-b-b-caianello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15409454787472874224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosanna-b-b-caianello.it.html

### 29. A Casa di Nunzia
- **id:** `b7d83a69-bbcc-491f-912c-93995140f7e1`
- **source:** onboarding
- **slug:** `a-casa-di-nunzia-caiazzo`
- **città:** Caiazzo
- **indirizzo:** 81013 Caiazzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-nunzia-caiazzo
- **sito:** https://alisastraveltips.com/casa-di-nunzia-italy
- **Google Maps:** https://maps.google.com/?cid=2560664507626289638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-nunzia-caiazzo.it.html

### 30. Agriturismo Le Ghiandaie
- **id:** `ee6fd644-2cc3-4d55-9a45-ef10ecbf23fe`
- **source:** onboarding
- **slug:** `agriturismo-le-ghiandaie-caiazzo`
- **città:** Caiazzo
- **indirizzo:** Via Polizzano, 50, 81013 Piana di Monte Verna CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-ghiandaie-caiazzo
- **sito:** http://www.agriturismoleghiandaie.it/
- **Google Maps:** https://maps.google.com/?cid=13647376847689171605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-ghiandaie-caiazzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
