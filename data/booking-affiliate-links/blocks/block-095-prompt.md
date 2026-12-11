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

## Batch 095 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ruitor
- **id:** `a94f4c05-4d23-43c2-a11e-660973f3177f`
- **source:** onboarding
- **slug:** `hotel-ruitor-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 38, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ruitor-arvier
- **sito:** http://www.hotelruitor.com/
- **Google Maps:** https://maps.google.com/?cid=6347139641227402364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ruitor-arvier.it.html

### 2. L'angolino di Bonny
- **id:** `1c5144db-44b4-47c0-9173-236aeb23bc39`
- **source:** onboarding
- **slug:** `l-angolino-di-bonny-arvier`
- **città:** Arvier
- **indirizzo:** Fraz, Via XIII Settembre, 47/B, 11011 Leverogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angolino-di-bonny-arvier
- **sito:** https://langolinodibonny.it/
- **Google Maps:** https://maps.google.com/?cid=18419596363298223597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angolino-di-bonny-arvier.it.html

### 3. Maison de la montagne - Chambres & Relax
- **id:** `7ae5b074-2b94-42b1-a3f7-05241bafd95c`
- **source:** onboarding
- **slug:** `maison-de-la-montagne-chambres-relax-arvier`
- **città:** Arvier
- **indirizzo:** Via Lostan, 19, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-de-la-montagne-chambres-relax-arvier
- **sito:** http://www.maisondelamontagne.net/
- **Google Maps:** https://maps.google.com/?cid=5509017345540792913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-de-la-montagne-chambres-relax-arvier.it.html

### 4. View of the vineyards
- **id:** `2dd9cdf2-4174-4767-bbac-42c0a6893b5b`
- **source:** onboarding
- **slug:** `view-of-the-vineyards-arvier`
- **città:** Arvier
- **indirizzo:** Via Corrado Gex, 79, 11011 Arvier AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/view-of-the-vineyards-arvier
- **sito:** http://viewofthevineyards.wixsite.com/arvier
- **Google Maps:** https://maps.google.com/?cid=12455781969433249549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/view-of-the-vineyards-arvier.it.html

### 5. 7Pines Resort Sardinia, part of Destination by Hyatt
- **id:** `31dd6182-c208-41fc-b93c-cfc42e7a493b`
- **source:** onboarding
- **slug:** `7pines-resort-sardinia-part-of-destination-by-hy-arzachena`
- **città:** Arzachena
- **indirizzo:** Loc. Li, Via Mucchi Bianchi, 07021 Baja Sardinia GA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/7pines-resort-sardinia-part-of-destination-by-hy-arzachena
- **sito:** https://www.hyatt.com/destination-by-hyatt/en-US/sardh-7-pines-resort-sardinia?src=corp_lclb_google_seo_sardh&utm_source=google&utm_medium=organic&utm_campaign=lmr
- **Google Maps:** https://maps.google.com/?cid=16465264713718010510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/7pines-resort-sardinia-part-of-destination-by-hy-arzachena.it.html

### 6. Casa Mia Ristorante Lounge bar - Costa Smeralda
- **id:** `f2db03c0-f0d1-4eac-829d-e9e130987bf6`
- **source:** onboarding
- **slug:** `casa-mia-ristorante-lounge-bar-costa-smeralda-arzachena`
- **città:** Arzachena
- **indirizzo:** Via Evangelista Torricelli, 3, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mia-ristorante-lounge-bar-costa-smeralda-arzachena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7713863512119575863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mia-ristorante-lounge-bar-costa-smeralda-arzachena.it.html

### 7. Cascioni Eco Retreat, an SLH Hotel
- **id:** `8f3169e9-1839-4c29-a134-a2d4ea686509`
- **source:** onboarding
- **slug:** `cascioni-eco-retreat-an-slh-hotel-arzachena`
- **città:** Arzachena
- **indirizzo:** SP 59 bis, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascioni-eco-retreat-an-slh-hotel-arzachena
- **sito:** https://www.cascioni.com/
- **Google Maps:** https://maps.google.com/?cid=15369014780868410612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascioni-eco-retreat-an-slh-hotel-arzachena.it.html

### 8. Cervo Hotel, Costa Smeralda Resort
- **id:** `75ac0421-8569-463b-a26c-5aa504dd6ca4`
- **source:** onboarding
- **slug:** `cervo-hotel-costa-smeralda-resort-arzachena`
- **città:** Arzachena
- **indirizzo:** Piazzetta Costa Smeralda, 07021 Porto Cervo OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cervo-hotel-costa-smeralda-resort-arzachena
- **sito:** https://www.marriott.com/en-us/hotels/olbsi-cervo-hotel-costa-smeralda-resort/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=14221387852079862666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cervo-hotel-costa-smeralda-resort-arzachena.it.html

### 9. Club Esse Cala Bitta - Baia Sardinia
- **id:** `773c8670-b3c9-4bc1-bdaa-4342eb2fd812`
- **source:** onboarding
- **slug:** `club-esse-cala-bitta-baia-sardinia-arzachena`
- **città:** Arzachena
- **indirizzo:** V. Cala Bitta, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-esse-cala-bitta-baia-sardinia-arzachena
- **sito:** https://www.clubesse.it/strutture/hotel-cala-bitta/?partner=9682&utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=11368077535498522346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-esse-cala-bitta-baia-sardinia-arzachena.it.html

### 10. Colonna Resort
- **id:** `057a6429-8605-4d23-b037-86747e820e2a`
- **source:** onboarding
- **slug:** `colonna-resort-arzachena`
- **città:** Arzachena
- **indirizzo:** Spiaggia Capo Ferro, 07021 Porto Cervo OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colonna-resort-arzachena
- **sito:** https://www.colonnaresort.com/?utm_medium=organic&utm_source=GB
- **Google Maps:** https://maps.google.com/?cid=6918242508589358758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colonna-resort-arzachena.it.html

### 11. Grand Hotel Cannigione
- **id:** `e242078e-403c-4259-9381-67b535116efb`
- **source:** onboarding
- **slug:** `grand-hotel-cannigione-arzachena`
- **città:** Arzachena
- **indirizzo:** Via Monti Corru, 07021 Cannigione OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-cannigione-arzachena
- **sito:** https://www.grandhotelcannigione.it/
- **Google Maps:** https://maps.google.com/?cid=8624588906766053829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-cannigione-arzachena.it.html

### 12. Hotel Cala di Volpe
- **id:** `66afcf15-0551-4104-b265-d1405cdbe019`
- **source:** onboarding
- **slug:** `hotel-cala-di-volpe-porto-cervo`
- **città:** Arzachena
- **indirizzo:** Costa Smeralda, 07021 Arzachena (SS), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-di-volpe-porto-cervo
- **sito:** https://www.marriott.com/en-us/hotels/olbcl-hotel-cala-di-volpe-a-luxury-collection-hotel-costa-smeralda/overview/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Cala%20di%20Volpe%2041.0935%2C9.5393
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-di-volpe-porto-cervo.it.html

### 13. Hotel Citti
- **id:** `37799c42-d8c2-4dfe-93db-3173db0ec9fc`
- **source:** onboarding
- **slug:** `hotel-citti-arzachena`
- **città:** Arzachena
- **indirizzo:** Viale Costa Smeralda, 197, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-citti-arzachena
- **sito:** http://www.hotelcitti.com/
- **Google Maps:** https://maps.google.com/?cid=15843120454646096277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-citti-arzachena.it.html

### 14. Hotel la Bisaccia
- **id:** `c7ef3c9a-1849-41aa-9852-593ba6b4670b`
- **source:** onboarding
- **slug:** `hotel-la-bisaccia-arzachena`
- **città:** Arzachena
- **indirizzo:** Via Baja Sardinia, 1, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bisaccia-arzachena
- **sito:** http://www.hotellabisaccia.it/
- **Google Maps:** https://maps.google.com/?cid=11207068772207291661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bisaccia-arzachena.it.html

### 15. Hotel Micalosu
- **id:** `1a02a0e7-637c-44c8-aca2-ecdcbfa50264`
- **source:** onboarding
- **slug:** `hotel-micalosu-arzachena`
- **città:** Arzachena
- **indirizzo:** Località Micalosu, Snc, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-micalosu-arzachena
- **sito:** http://www.hotelmicalosu.it/
- **Google Maps:** https://maps.google.com/?cid=15166007681826631896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-micalosu-arzachena.it.html

### 16. Hotel Olimpia
- **id:** `4d5f92ca-5d97-4f2f-b5ad-331f15826bb9`
- **source:** onboarding
- **slug:** `hotel-olimpia-arzachena`
- **città:** Arzachena
- **indirizzo:** Via del Mare, snc, 07021 Baja Sardinia OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpia-arzachena
- **sito:** http://www.hotelmeubleolimpia.it/
- **Google Maps:** https://maps.google.com/?cid=5230644425831751289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpia-arzachena.it.html

### 17. Hotel Pedra Santa
- **id:** `9c3f93c3-e71a-4e9c-9c45-0e7c21ce0987`
- **source:** onboarding
- **slug:** `hotel-pedra-santa-arzachena`
- **città:** Arzachena
- **indirizzo:** Località Pulicinu, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pedra-santa-arzachena
- **sito:** http://www.hotelpedrasanta.com/
- **Google Maps:** https://maps.google.com/?cid=6612254025294703086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pedra-santa-arzachena.it.html

### 18. Hotel Punta Est
- **id:** `1967e1d4-8be8-4436-82de-6e79edb49fa1`
- **source:** onboarding
- **slug:** `hotel-punta-est-arzachena`
- **città:** Arzachena
- **indirizzo:** Via i Cedri, 07021 Baja Sardinia OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-punta-est-arzachena
- **sito:** https://www.hotelpuntaest.it/
- **Google Maps:** https://maps.google.com/?cid=9784832410023609769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-punta-est-arzachena.it.html

### 19. La Jacia Hotel & Resort
- **id:** `5dcf7969-bbed-4fde-9e5d-ae83194e67e0`
- **source:** onboarding
- **slug:** `la-jacia-hotel-resort-arzachena`
- **città:** Arzachena
- **indirizzo:** Via Giuseppe Salaris, 07021 Mucchi Bianchi OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-jacia-hotel-resort-arzachena
- **sito:** http://www.hotellajacia.it/
- **Google Maps:** https://maps.google.com/?cid=2984801066858593646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-jacia-hotel-resort-arzachena.it.html

### 20. Li Finistreddi Exclusive Country Retreat
- **id:** `782472a9-ed55-40ce-9725-1363301f3dee`
- **source:** onboarding
- **slug:** `li-finistreddi-exclusive-country-retreat-arzachena`
- **città:** Arzachena
- **indirizzo:** Loc. Micalosu, via le Finestrelle, 07021 Cannigione OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/li-finistreddi-exclusive-country-retreat-arzachena
- **sito:** https://www.finistreddi.it/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=5295670132962836211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/li-finistreddi-exclusive-country-retreat-arzachena.it.html

### 21. Romazzino, a Belmond Hotel, Costa Smeralda
- **id:** `69ac45a9-3713-4732-9ae1-b1e720e4cc34`
- **source:** onboarding
- **slug:** `romazzino-a-belmond-hotel-costa-smeralda-arzachena`
- **città:** Arzachena
- **indirizzo:** Via Romazzino, 4, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romazzino-a-belmond-hotel-costa-smeralda-arzachena
- **sito:** https://www.belmond.com/hotels/europe/italy/costa-smeralda/belmond-romazzino?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=12832154120084717622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romazzino-a-belmond-hotel-costa-smeralda-arzachena.it.html

### 22. Stazzo Lu Ciaccaru
- **id:** `ee579a15-4492-40b2-9780-4ff4c5e2167b`
- **source:** onboarding
- **slug:** `stazzo-lu-ciaccaru-arzachena`
- **città:** Arzachena
- **indirizzo:** Via lu Ciaccaru, 19, 07021 Arzachena OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stazzo-lu-ciaccaru-arzachena
- **sito:** http://www.stazzoluciaccaru.it/
- **Google Maps:** https://maps.google.com/?cid=1204395189303879753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stazzo-lu-ciaccaru-arzachena.it.html

### 23. Motel Best
- **id:** `7c92ba2c-115e-4ae3-a45f-2d4151a595f7`
- **source:** onboarding
- **slug:** `motel-best-arzago-d-adda`
- **città:** Arzago d'Adda
- **indirizzo:** Via Lodi, 2, 24040 Arzago d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-best-arzago-d-adda
- **sito:** http://www.bestmotel.it/
- **Google Maps:** https://maps.google.com/?cid=326320250082440434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-best-arzago-d-adda.it.html

### 24. Aer Sana Locazione Turistica
- **id:** `571ba680-e89b-4758-a84a-38a48414c922`
- **source:** onboarding
- **slug:** `aer-sana-locazione-turistica-arzana`
- **città:** Arzana
- **indirizzo:** Via Don Bosco, 12, 08040 Arzana OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aer-sana-locazione-turistica-arzana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9209525413152877998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aer-sana-locazione-turistica-arzana.it.html

### 25. B&B Ruinas
- **id:** `2566394b-96c9-4c1f-9e68-b5320214d48c`
- **source:** onboarding
- **slug:** `b-b-ruinas-arzana`
- **città:** Arzana
- **indirizzo:** Via Amsicora, 1, 08040 Arzana OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ruinas-arzana
- **sito:** https://bb-ruinas-arzana.it/
- **Google Maps:** https://maps.google.com/?cid=12513956297416289599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ruinas-arzana.it.html

### 26. Hotel Murru
- **id:** `b36db0a9-d9a5-46f7-9af3-4a2920d9bb12`
- **source:** onboarding
- **slug:** `hotel-murru-arzana`
- **città:** Arzana
- **indirizzo:** Piazza Roma, 1, 08040 Arzana OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-murru-arzana
- **sito:** https://hotel-murru.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=17491786091425056184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-murru-arzana.it.html

### 27. Hotel Ristorante Il Nido Dell'Aquila
- **id:** `c5149f56-3d6e-4ded-b59a-ca694d5a16ca`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-nido-dell-aquila-arzana`
- **città:** Arzana
- **indirizzo:** Località su settili, 08040 Villanova Strisaili OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-nido-dell-aquila-arzana
- **sito:** http://www.ilnidodellaquila.com/
- **Google Maps:** https://maps.google.com/?cid=15843986734831534997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-nido-dell-aquila-arzana.it.html

### 28. Redabba House - Rifugio naturalistico esperienziale in Ogliastra
- **id:** `d8d8e04e-1eba-4f37-9446-60763337342b`
- **source:** onboarding
- **slug:** `redabba-house-rifugio-naturalistico-esperienzial-arzana`
- **città:** Arzana
- **indirizzo:** Località Redabba, 08040 Arzana OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/redabba-house-rifugio-naturalistico-esperienzial-arzana
- **sito:** https://www.redabbahouse.it/
- **Google Maps:** https://maps.google.com/?cid=10900407621842061714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/redabba-house-rifugio-naturalistico-esperienzial-arzana.it.html

### 29. Agriturismo il VULCANO
- **id:** `bb4be71b-9fc2-4251-9434-c39f49fa7983`
- **source:** onboarding
- **slug:** `agriturismo-il-vulcano-arzano`
- **città:** Arzano
- **indirizzo:** Via Flauti, 8, 80040 San Sebastiano Al Vesuvio NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-vulcano-arzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5405021421982433217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-vulcano-arzano.it.html

### 30. Hotel Il Salice
- **id:** `9699065d-f500-4a6d-b19a-df2a4c614fc5`
- **source:** onboarding
- **slug:** `hotel-il-salice-arzano`
- **città:** Arzano
- **indirizzo:** SP1, 80022 Arzano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-salice-arzano
- **sito:** https://hotel-il-salice.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=15509090476843007073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-salice-arzano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
