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

## Batch 046 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Orso Grigio
- **id:** `6a3a2553-caf1-4880-8741-2b14392ace38`
- **source:** onboarding
- **slug:** `hotel-orso-grigio-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Pescul, 103/105, 32020 Pescul BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orso-grigio-alleghe
- **sito:** http://www.hotelorsogrigio.eu/
- **Google Maps:** https://maps.google.com/?cid=10263154808446763938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orso-grigio-alleghe.it.html

### 2. Hotel Ristorante Aurora
- **id:** `6dd20970-8159-4d70-bb0c-3a070393f4a1`
- **source:** onboarding
- **slug:** `hotel-ristorante-aurora-alleghe`
- **città:** Alleghe
- **indirizzo:** Località Saviner di Laste, 60, 32023 Saviner di Laste BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-aurora-alleghe
- **sito:** http://www.hotelauroramarmolada.it/
- **Google Maps:** https://maps.google.com/?cid=13324075465242734512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-aurora-alleghe.it.html

### 3. Hotel Tea Dolomiti
- **id:** `7f8326f9-d77c-4d39-af8a-be49a3a69c5c`
- **source:** onboarding
- **slug:** `hotel-tea-dolomiti-alleghe`
- **città:** Alleghe
- **indirizzo:** Corso Italia, 86, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tea-dolomiti-alleghe
- **sito:** http://www.teadolomiti.com/
- **Google Maps:** https://maps.google.com/?cid=12712978870634915958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tea-dolomiti-alleghe.it.html

### 4. Hotel Valgranda **** Wellness & SPA
- **id:** `05adcfef-ec55-4a70-b69d-703c80c8fcd9`
- **source:** onboarding
- **slug:** `hotel-valgranda-wellness-spa-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Pecol, 11, 32012 Pecol BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valgranda-wellness-spa-alleghe
- **sito:** https://valgranda.italianhotelgroup.it/
- **Google Maps:** https://maps.google.com/?cid=5360298717070353722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valgranda-wellness-spa-alleghe.it.html

### 5. Hotel Venezia
- **id:** `a9254242-b4d0-4ee7-a0cd-8aa03662a633`
- **source:** onboarding
- **slug:** `hotel-venezia-alleghe`
- **città:** Alleghe
- **indirizzo:** Località Saviner di Laste, 50, 32023 Saviner di Laste BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venezia-alleghe
- **sito:** http://www.hotelvenezia.net/
- **Google Maps:** https://maps.google.com/?cid=6609703766016502354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venezia-alleghe.it.html

### 6. Naturae Lodge
- **id:** `99f54ca8-6969-4748-a2b9-62c0d8378f8b`
- **source:** onboarding
- **slug:** `naturae-lodge-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Lungo Lago, 12, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naturae-lodge-alleghe
- **sito:** https://www.naturaelodge.com/
- **Google Maps:** https://maps.google.com/?cid=11304314203281634800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naturae-lodge-alleghe.it.html

### 7. Sporthotel Europa
- **id:** `9ff72e2f-dabe-43d1-9f77-3ec002a1d39f`
- **source:** onboarding
- **slug:** `sporthotel-europa-alleghe`
- **città:** Alleghe
- **indirizzo:** Via Europa, 10, 32022 Alleghe BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporthotel-europa-alleghe
- **sito:** http://www.sporthoteleuropa.com/
- **Google Maps:** https://maps.google.com/?cid=14162789408286676456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporthotel-europa-alleghe.it.html

### 8. Agriturismo Lo Ratele
- **id:** `03a5adf1-81f0-4ed0-acca-d2642d269a4c`
- **source:** onboarding
- **slug:** `agriturismo-lo-ratele-allein`
- **città:** Allein
- **indirizzo:** frazione villa n3, 11010 Allein AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lo-ratele-allein
- **sito:** http://www.agriturismoloratele.it/
- **Google Maps:** https://maps.google.com/?cid=10862034222126647130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lo-ratele-allein.it.html

### 9. B&B EnChanté
- **id:** `2de33504-20e5-4b16-9ba6-a1e78553f20e`
- **source:** onboarding
- **slug:** `b-b-enchante-allein`
- **città:** Allein
- **indirizzo:** Frazione Chanté, 12, 11010 Chanté AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-enchante-allein
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=219886239393753924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-enchante-allein.it.html

### 10. B&B Maison Cerise
- **id:** `e486c833-a655-4a77-a544-45797b71ccc3`
- **source:** onboarding
- **slug:** `b-b-maison-cerise-allein`
- **città:** Allein
- **indirizzo:** 11010 Allein AO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-cerise-allein
- **sito:** http://www.maisoncerise.eu/
- **Google Maps:** https://maps.google.com/?cid=18127558785857721268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-cerise-allein.it.html

### 11. SUISSE Hotel
- **id:** `0de76063-173e-4f44-9d86-ff1a5d4832f8`
- **source:** onboarding
- **slug:** `suisse-hotel-allein`
- **città:** Allein
- **indirizzo:** Via Roma, 26, 11010 Saint-Rhémy AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suisse-hotel-allein
- **sito:** https://www.suissehotel.it/
- **Google Maps:** https://maps.google.com/?cid=715914940603059126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suisse-hotel-allein.it.html

### 12. Agriturismo Bardanella
- **id:** `7664ee41-2a62-4a0b-b848-7da9ffc092c5`
- **source:** onboarding
- **slug:** `agriturismo-bardanella-allerona`
- **città:** Allerona
- **indirizzo:** Voc Bardanella, 78, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bardanella-allerona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6835006012519795537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bardanella-allerona.it.html

### 13. Agriturismo Belvedere Delle Crete
- **id:** `815bcda7-091c-49f2-becb-90c3e6b386de`
- **source:** onboarding
- **slug:** `agriturismo-belvedere-delle-crete-allerona`
- **città:** Allerona
- **indirizzo:** Vocabolo Belvedere, 44/a, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-belvedere-delle-crete-allerona
- **sito:** http://www.belvederedellecrete.com/
- **Google Maps:** https://maps.google.com/?cid=14591082405559899421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-belvedere-delle-crete-allerona.it.html

### 14. agriturismo riparossa
- **id:** `19d072ad-d041-493c-b553-7512a8675b60`
- **source:** onboarding
- **slug:** `agriturismo-riparossa-allerona`
- **città:** Allerona
- **indirizzo:** vocabolo villa crespi 6, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riparossa-allerona
- **sito:** http://www.agriturismoriparossa.it/
- **Google Maps:** https://maps.google.com/?cid=16091964955990483502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riparossa-allerona.it.html

### 15. Agriturismo San Pietro Aquaeortus
- **id:** `f0bcbbc9-716e-4071-b0a0-7b0d83250dc4`
- **source:** onboarding
- **slug:** `agriturismo-san-pietro-aquaeortus-allerona`
- **città:** Allerona
- **indirizzo:** Via Vocabolo Leprara 24, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-pietro-aquaeortus-allerona
- **sito:** https://sanpietro-agriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=10278604933563372278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-pietro-aquaeortus-allerona.it.html

### 16. Agriturismo Selvella
- **id:** `e35b3217-6604-4ade-98f0-4de4c3b7d76a`
- **source:** onboarding
- **slug:** `agriturismo-selvella-allerona`
- **città:** Allerona
- **indirizzo:** Localita' Selvella, 5, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-selvella-allerona
- **sito:** https://www.agriturismoselvella.it/
- **Google Maps:** https://maps.google.com/?cid=1444929410773133441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-selvella-allerona.it.html

### 17. B&B Campitelli
- **id:** `75e2e3be-d0a6-470b-a08c-eecb25884f4c`
- **source:** onboarding
- **slug:** `b-b-campitelli-allerona`
- **città:** Allerona
- **indirizzo:** Via Campitelli, 114, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campitelli-allerona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=906578270885965873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campitelli-allerona.it.html

### 18. Six Keys Guesthouse
- **id:** `961dd4c6-b2d1-40c2-b8dc-c7f1bac147cd`
- **source:** onboarding
- **slug:** `six-keys-guesthouse-allerona`
- **città:** Allerona
- **indirizzo:** Via Nuova, 9, 05011 Allerona TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/six-keys-guesthouse-allerona
- **sito:** http://www.sixkeysumbria.com/
- **Google Maps:** https://maps.google.com/?cid=2282760084629579220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/six-keys-guesthouse-allerona.it.html

### 19. Aurosa Vacanze Bed and Breakfast
- **id:** `e2793448-bc62-492b-a793-95f1537c313e`
- **source:** onboarding
- **slug:** `aurosa-vacanze-bed-and-breakfast-alliste`
- **città:** Alliste
- **indirizzo:** Via Capitano Antonio Cutrupia, 23, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aurosa-vacanze-bed-and-breakfast-alliste
- **sito:** http://www.aurosavacanze.it/
- **Google Maps:** https://maps.google.com/?cid=11530715165280487547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aurosa-vacanze-bed-and-breakfast-alliste.it.html

### 20. B&B Santa Potenza
- **id:** `89532104-c042-4c2a-a27e-9c02fce1321d`
- **source:** onboarding
- **slug:** `b-b-santa-potenza-alliste`
- **città:** Alliste
- **indirizzo:** S.da Provinciale 266, 73040 Felline LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-potenza-alliste
- **sito:** https://bb-santa-potenza.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=3269156383755390112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-potenza-alliste.it.html

### 21. Corterè B&B
- **id:** `8ab97ee6-c7b9-45f2-be91-3751bce57ee4`
- **source:** onboarding
- **slug:** `cortere-b-b-alliste`
- **città:** Alliste
- **indirizzo:** Via le Croci, 23, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cortere-b-b-alliste
- **sito:** http://www.cortere.it/
- **Google Maps:** https://maps.google.com/?cid=17195113369418061969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cortere-b-b-alliste.it.html

### 22. DONNA FIORA Antica Dimora
- **id:** `ea6197a4-8355-4046-b2b2-063100bc47ea`
- **source:** onboarding
- **slug:** `donna-fiora-antica-dimora-alliste`
- **città:** Alliste
- **indirizzo:** Via P. Leone, 9, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-fiora-antica-dimora-alliste
- **sito:** http://www.dimoradonnafiora.it/
- **Google Maps:** https://maps.google.com/?cid=11200133133121595706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-fiora-antica-dimora-alliste.it.html

### 23. Hotel Giardino dei Pini
- **id:** `495a2e9d-30af-4fd3-af71-062f3e89456d`
- **source:** onboarding
- **slug:** `hotel-giardino-dei-pini-alliste`
- **città:** Alliste
- **indirizzo:** S.da Provinciale 266, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-dei-pini-alliste
- **sito:** http://www.giardinodeipini.it/
- **Google Maps:** https://maps.google.com/?cid=11817470477309810620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-dei-pini-alliste.it.html

### 24. Il Giardino di Paola B&B
- **id:** `7c867fff-e844-417c-b03b-2876b93f5cab`
- **source:** onboarding
- **slug:** `il-giardino-di-paola-b-b-alliste`
- **città:** Alliste
- **indirizzo:** Via Macagnino, 5, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-paola-b-b-alliste
- **sito:** https://www.ilgiardinodipaola.it/
- **Google Maps:** https://maps.google.com/?cid=16671545738146959130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-paola-b-b-alliste.it.html

### 25. Le Gemelle Boutique Hotel
- **id:** `d4573e68-9d30-49dd-ab2b-51c71f281626`
- **source:** onboarding
- **slug:** `le-gemelle-boutique-hotel-alliste`
- **città:** Alliste
- **indirizzo:** Via Morelli, 2, 73055 Torre Suda LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-gemelle-boutique-hotel-alliste
- **sito:** http://www.bblegemelle.it/
- **Google Maps:** https://maps.google.com/?cid=7758630330586662683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-gemelle-boutique-hotel-alliste.it.html

### 26. Mari Giò Room & Restaurant
- **id:** `dd5f57ec-161c-485d-9702-12462cb4d87a`
- **source:** onboarding
- **slug:** `mari-gio-room-restaurant-alliste`
- **città:** Alliste
- **indirizzo:** Via Enrico Toti, 20, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mari-gio-room-restaurant-alliste
- **sito:** https://marigiorooms.com/
- **Google Maps:** https://maps.google.com/?cid=654856175976952138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mari-gio-room-restaurant-alliste.it.html

### 27. Palummare Agri Hotel Relais
- **id:** `edb7f25e-ec4f-4701-a74e-3e108475476c`
- **source:** onboarding
- **slug:** `palummare-agri-hotel-relais-alliste`
- **città:** Alliste
- **indirizzo:** Via Longa, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palummare-agri-hotel-relais-alliste
- **sito:** http://www.palummare.it/
- **Google Maps:** https://maps.google.com/?cid=8152246739765728669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palummare-agri-hotel-relais-alliste.it.html

### 28. Rosso Salento B&B
- **id:** `5cb3e9c6-04df-4e02-bbfc-dbd2cbe0a80a`
- **source:** onboarding
- **slug:** `rosso-salento-b-b-alliste`
- **città:** Alliste
- **indirizzo:** Via Antonaci, 10, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosso-salento-b-b-alliste
- **sito:** http://www.rossosalento.it/
- **Google Maps:** https://maps.google.com/?cid=4007059959260639432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosso-salento-b-b-alliste.it.html

### 29. Salenterra B&B
- **id:** `c536ab87-8617-4db6-9e90-ec1715cdfeba`
- **source:** onboarding
- **slug:** `salenterra-b-b-alliste`
- **città:** Alliste
- **indirizzo:** Piazza Indipendenza, 73040 Alliste LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salenterra-b-b-alliste
- **sito:** https://sites.google.com/view/salenterra
- **Google Maps:** https://maps.google.com/?cid=11476746620641151063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salenterra-b-b-alliste.it.html

### 30. Country House Villacolle B&B
- **id:** `999dd304-bc56-4f47-a158-0a2e56876089`
- **source:** onboarding
- **slug:** `country-house-villacolle-b-b-allumiere`
- **città:** Allumiere
- **indirizzo:** Loc. Monte Pietroso, snc, 00051 Allumiere RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-villacolle-b-b-allumiere
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14967856990970373953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-villacolle-b-b-allumiere.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
