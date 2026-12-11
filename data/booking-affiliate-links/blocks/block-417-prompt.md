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

## Batch 417 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. CONFIDENCE HOTEL LIGABUE
- **id:** `aba19a80-fbed-4e91-bd3b-9278a3ec30d7`
- **source:** onboarding
- **slug:** `confidence-hotel-ligabue-gualtieri`
- **città:** Gualtieri
- **indirizzo:** Piazza IV Novembre, 6, 42044 Gualtieri RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confidence-hotel-ligabue-gualtieri
- **sito:** https://albergoligabue.it/
- **Google Maps:** https://maps.google.com/?cid=17340359973829348157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confidence-hotel-ligabue-gualtieri.it.html

### 2. Agriturismo L'Arco
- **id:** `92ca60d5-282e-453c-8845-101690a1c237`
- **source:** onboarding
- **slug:** `agriturismo-l-arco-guarcino`
- **città:** Guarcino
- **indirizzo:** Contrada Coriano, 3, 03016 Guarcino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-arco-guarcino
- **sito:** http://agriturismolarco.com/
- **Google Maps:** https://maps.google.com/?cid=8518388179587591892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-arco-guarcino.it.html

### 3. Agriturismo I Quarti
- **id:** `9a7cbc61-9c53-48b3-9861-e900a55142a4`
- **source:** onboarding
- **slug:** `agriturismo-i-quarti-guarda-veneta`
- **città:** Guarda Veneta
- **indirizzo:** Via John Fitzgerald Kennedy, 1290, 45030 Guarda Veneta RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-quarti-guarda-veneta
- **sito:** https://www.agriturismoiquarti.com/
- **Google Maps:** https://maps.google.com/?cid=12474230307540860282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-quarti-guarda-veneta.it.html

### 4. Torre del Po
- **id:** `600cfade-59c5-48cb-8d0b-d58e7456be5d`
- **source:** onboarding
- **slug:** `torre-del-po-guarda-veneta`
- **città:** Guarda Veneta
- **indirizzo:** Via Novi, 140, 45030 Guarda Veneta RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-del-po-guarda-veneta
- **sito:** https://www.torredelpo.it/
- **Google Maps:** https://maps.google.com/?cid=8116269127688092735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-del-po-guarda-veneta.it.html

### 5. La Burla
- **id:** `1766699e-63dd-4ae2-9936-21fba71482b0`
- **source:** onboarding
- **slug:** `la-burla-ailoche`
- **città:** Guardabosone
- **indirizzo:** Località La Burla, 13010 Guardabosone VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-burla-ailoche
- **sito:** http://www.agriturismolaburla.it/
- **Google Maps:** https://maps.google.com/?cid=7811433386895525060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-burla-ailoche.it.html

### 6. Locanda di Campagna Guardabosone
- **id:** `a47d341f-fece-4934-90d6-6d45bdeb46cc`
- **source:** onboarding
- **slug:** `locanda-di-campagna-guardabosone-ailoche`
- **città:** Guardabosone
- **indirizzo:** Via Roma, 37G, 13010 Guardabosone VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-campagna-guardabosone-ailoche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7081351148398430128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-campagna-guardabosone-ailoche.it.html

### 7. Villa Erbetta Home Restaurant+B&B
- **id:** `8dd512f7-fe59-4b56-bc98-5cf6a81c6367`
- **source:** onboarding
- **slug:** `villa-erbetta-home-restaurant-b-b-ailoche`
- **città:** Guardabosone
- **indirizzo:** Via Torchio, 13010 Guardabosone VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-erbetta-home-restaurant-b-b-ailoche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=138927846157897242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-erbetta-home-restaurant-b-b-ailoche.it.html

### 8. Hotel Nord
- **id:** `27520d07-5574-4075-817a-1f3c02cb875a`
- **source:** onboarding
- **slug:** `hotel-nord-guardamiglio`
- **città:** Guardamiglio
- **indirizzo:** Via I Maggio, 3, 26862 Guardamiglio LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nord-guardamiglio
- **sito:** https://www.piacenzahotels.com/it/hotelnord/
- **Google Maps:** https://maps.google.com/?cid=7638089962814875402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nord-guardamiglio.it.html

### 9. Agriturismo Fassi
- **id:** `e9099b11-e71b-4b95-8cac-5bc6d705a9c5`
- **source:** onboarding
- **slug:** `agriturismo-fassi-guardavalle`
- **città:** Guardavalle
- **indirizzo:** Contrada Fassi, 88065 Guardavalle CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fassi-guardavalle
- **sito:** https://www.agriturismofassi.com/
- **Google Maps:** https://maps.google.com/?cid=12935568890563056849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fassi-guardavalle.it.html

### 10. Agriturismo Villa Vittoria
- **id:** `b18cb36c-6a7e-4ef2-813c-e0295c03fb37`
- **source:** onboarding
- **slug:** `agriturismo-villa-vittoria-guardavalle`
- **città:** Guardavalle
- **indirizzo:** Contrada Botteria, 88065 Guardavalle CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-vittoria-guardavalle
- **sito:** http://www.agriturismovillavittoria.it/
- **Google Maps:** https://maps.google.com/?cid=930419865496389610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-vittoria-guardavalle.it.html

### 11. Grand Hotel delle Terme
- **id:** `2edba8e1-35bd-4567-b8a6-f67e0c9e263d`
- **source:** onboarding
- **slug:** `grand-hotel-delle-terme-guardia-piemontese`
- **città:** Guardia Piemontese
- **indirizzo:** Via Terme, 87020 Guardia Piemontese CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-delle-terme-guardia-piemontese
- **sito:** https://www.hotelscheck-in.com/grandhoteltermeluigiane/it/
- **Google Maps:** https://maps.google.com/?cid=6696747245189583741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-delle-terme-guardia-piemontese.it.html

### 12. Hotel Zilema
- **id:** `dad35cf7-6d00-4145-87f3-4afdf2505c81`
- **source:** onboarding
- **slug:** `hotel-zilema-guardia-piemontese`
- **città:** Guardia Piemontese
- **indirizzo:** SS 18 Tirrena Inferiore, 271, 87020 Guardia Piemontese CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zilema-guardia-piemontese
- **sito:** https://www.hotelzilema.com/
- **Google Maps:** https://maps.google.com/?cid=11800880153328364434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zilema-guardia-piemontese.it.html

### 13. Meridian Hotel
- **id:** `4f6f658b-9184-4db5-bb01-033b33180d65`
- **source:** onboarding
- **slug:** `meridian-hotel-guardia-piemontese`
- **città:** Guardia Piemontese
- **indirizzo:** Via Amerigo Vespucci, 1, 87020 Guardia Piemontese CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meridian-hotel-guardia-piemontese
- **sito:** https://www.hotelscheck-in.com/meridianhotelitaly/it/
- **Google Maps:** https://maps.google.com/?cid=5010449248555111658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meridian-hotel-guardia-piemontese.it.html

### 14. Grelios stanze preziose
- **id:** `63cb35d2-8ba7-459a-94a3-d3e2c175d064`
- **source:** onboarding
- **slug:** `grelios-stanze-preziose-guardiagrele`
- **città:** Guardiagrele
- **indirizzo:** Vicolo Zulli, 2, 66016 Guardiagrele CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grelios-stanze-preziose-guardiagrele
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=73265576063680480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grelios-stanze-preziose-guardiagrele.it.html

### 15. Hotel Altevie
- **id:** `c2a7d583-af2e-4261-a33e-137d71270053`
- **source:** onboarding
- **slug:** `hotel-altevie-guardiagrele`
- **città:** Guardiagrele
- **indirizzo:** Via Bocca di Valle, 115, 66016 Guardiagrele CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-altevie-guardiagrele
- **sito:** https://www.hotelaltevie.it/
- **Google Maps:** https://maps.google.com/?cid=9817612394695700054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-altevie-guardiagrele.it.html

### 16. Solelago
- **id:** `22bd8532-5bcc-4048-ade1-05d0904d60c8`
- **source:** onboarding
- **slug:** `solelago-guardialfiera`
- **città:** Guardialfiera
- **indirizzo:** Contrada Difesa delle Camerelle, 86030 Guardialfiera CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solelago-guardialfiera
- **sito:** https://www.solelago.eu/
- **Google Maps:** https://maps.google.com/?cid=11528775098342985923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solelago-guardialfiera.it.html

### 17. Il Palazzetto dei Briganti
- **id:** `089b9493-60af-4253-9394-31c812476500`
- **source:** onboarding
- **slug:** `il-palazzetto-dei-briganti-guardiaregia`
- **città:** Guardiaregia
- **indirizzo:** Via Roma, 10, 86014 Guardiaregia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzetto-dei-briganti-guardiaregia
- **sito:** https://stayvia.eu/the-palace-of-briganti-guardiaregia
- **Google Maps:** https://maps.google.com/?cid=195150702668724667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzetto-dei-briganti-guardiaregia.it.html

### 18. Locanda Arcari
- **id:** `68d6bace-f08a-4a4b-969f-777a1c4cd483`
- **source:** onboarding
- **slug:** `locanda-arcari-guardiaregia`
- **città:** Guardiaregia
- **indirizzo:** Via Colle Croce, 1, 86014 Guardiaregia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-arcari-guardiaregia
- **sito:** http://www.agriturismoilgrifone.it/
- **Google Maps:** https://maps.google.com/?cid=488871657956580646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-arcari-guardiaregia.it.html

### 19. Beata Relais
- **id:** `c9166f22-7763-41f4-8656-1bdf1d06c3ae`
- **source:** onboarding
- **slug:** `beata-relais-bibbona`
- **città:** Guardistallo
- **indirizzo:** Via Roma, 37, 56040 Guardistallo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beata-relais-bibbona
- **sito:** https://www.beatabb.it/
- **Google Maps:** https://maps.google.com/?cid=1407177132917503503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beata-relais-bibbona.it.html

### 20. Residence Ristorante Il Paradiso
- **id:** `0362ec3f-9861-42d8-af55-2a59101f7a39`
- **source:** onboarding
- **slug:** `residence-ristorante-il-paradiso-bibbona`
- **città:** Guardistallo
- **indirizzo:** Strada Provinciale del Poggetto, 55, 56040 Guardistallo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-ristorante-il-paradiso-bibbona
- **sito:** http://www.residenceilparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=8583166666691169679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-ristorante-il-paradiso-bibbona.it.html

### 21. B&B Il Giardino sul Tetto
- **id:** `8b659638-7d31-44b7-83dd-a93a73b59c15`
- **source:** onboarding
- **slug:** `b-b-il-giardino-sul-tetto-guarene`
- **città:** Guarene
- **indirizzo:** Via Secondo Paoletti, 9, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-sul-tetto-guarene
- **sito:** https://bb-il-giardino-sul-tetto.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=10194283408545073960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-sul-tetto-guarene.it.html

### 22. Casalora Camere di Charme - La Madernassa Resort
- **id:** `bf5ac4d2-30dc-4c3a-9691-921479d0a391`
- **source:** onboarding
- **slug:** `casalora-camere-di-charme-la-madernassa-resort-guarene`
- **città:** Guarene
- **indirizzo:** Loc. Lora, 3, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casalora-camere-di-charme-la-madernassa-resort-guarene
- **sito:** https://www.lamadernassa.it/camere/
- **Google Maps:** https://maps.google.com/?cid=6213391521180254478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casalora-camere-di-charme-la-madernassa-resort-guarene.it.html

### 23. Cascina Cortine
- **id:** `94bef36f-9484-42c2-b74b-88bafd3de57e`
- **source:** onboarding
- **slug:** `cascina-cortine-guarene`
- **città:** Guarene
- **indirizzo:** Viale Bouillargues, 15, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-cortine-guarene
- **sito:** http://www.cascinacortine.com/
- **Google Maps:** https://maps.google.com/?cid=13397598033659944476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-cortine-guarene.it.html

### 24. Castello di Guarene - Relais & Chateaux
- **id:** `f6b3b6b4-98ad-44f2-80dd-ee1a7f0007be`
- **source:** onboarding
- **slug:** `castello-di-guarene-relais-chateaux-guarene`
- **città:** Guarene
- **indirizzo:** Via Alessandro Roero, 2, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-guarene-relais-chateaux-guarene
- **sito:** http://www.castellodiguarene.com/
- **Google Maps:** https://maps.google.com/?cid=15426102684272868419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-guarene-relais-chateaux-guarene.it.html

### 25. Hotel le Botti
- **id:** `6811a942-31da-4e75-ab0f-5f0eaa137343`
- **source:** onboarding
- **slug:** `hotel-le-botti-guarene`
- **città:** Guarene
- **indirizzo:** Str. Isola, 13, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-botti-guarene
- **sito:** http://www.hotellebotti.it/
- **Google Maps:** https://maps.google.com/?cid=16680750422747625266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-botti-guarene.it.html

### 26. Il Cortile di San Michele
- **id:** `d63a6c69-5bbd-486d-a657-96a40ae8cf15`
- **source:** onboarding
- **slug:** `il-cortile-di-san-michele-guarene`
- **città:** Guarene
- **indirizzo:** Via Secondo Paoletti, 23, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-di-san-michele-guarene
- **sito:** https://www.ilcortiledisanmichele.com/
- **Google Maps:** https://maps.google.com/?cid=11877856664184769778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-di-san-michele-guarene.it.html

### 27. La Madernassa Resort
- **id:** `c80ca43f-abfa-456e-8e20-b5c7c2b4d0be`
- **source:** onboarding
- **slug:** `la-madernassa-resort-guarene`
- **città:** Guarene
- **indirizzo:** Reg. Lora, 2, 12050 Guarene CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-madernassa-resort-guarene
- **sito:** http://www.lamadernassa.it/
- **Google Maps:** https://maps.google.com/?cid=17185894116679514830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-madernassa-resort-guarene.it.html

### 28. bed and breakfast l'Ulma e l'Opi
- **id:** `27da97bc-0a4d-4b05-a999-fb2f1a4ec55f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-l-ulma-e-l-opi-guastalla`
- **città:** Guastalla
- **indirizzo:** Via Sacco e Vanzetti, 5/B, 42016 Guastalla RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-l-ulma-e-l-opi-guastalla
- **sito:** http://www.ulmaeopi.it/
- **Google Maps:** https://maps.google.com/?cid=476053257984168778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-l-ulma-e-l-opi-guastalla.it.html

### 29. Agriturismo Aurora Gubbio Umbria
- **id:** `f7f2dec6-1aac-4ce9-976a-bec1e6c069f3`
- **source:** onboarding
- **slug:** `agriturismo-aurora-gubbio-umbria-cantiano`
- **città:** Gubbio
- **indirizzo:** frazione Nogna, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aurora-gubbio-umbria-cantiano
- **sito:** http://www.agriturismoaurora.it/
- **Google Maps:** https://maps.google.com/?cid=2220253604117978534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aurora-gubbio-umbria-cantiano.it.html

### 30. Agriturismo Foglie
- **id:** `c7c91ca4-7d9f-426a-aef3-5f6e41620913`
- **source:** onboarding
- **slug:** `agriturismo-foglie-cantiano`
- **città:** Gubbio
- **indirizzo:** Frazione S. Bartolomeo di Burano, 06024 Gubbio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-foglie-cantiano
- **sito:** http://www.agriturismofoglie.com/
- **Google Maps:** https://maps.google.com/?cid=12138854275959168291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-foglie-cantiano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
