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

## Batch 230 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Falabella Teresa
- **id:** `6d4ddbe4-f493-4fd4-8306-8ce5e555cc0e`
- **source:** onboarding
- **slug:** `affittacamere-falabella-teresa-buonabitacolo`
- **città:** Buonabitacolo
- **indirizzo:** Via Roma, 18, 84032 Buonabitacolo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-falabella-teresa-buonabitacolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17334789520271188373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-falabella-teresa-buonabitacolo.it.html

### 2. Affittacamere Girasole
- **id:** `dfb87d81-55e2-4b58-80e3-795197418575`
- **source:** onboarding
- **slug:** `affittacamere-girasole-buonabitacolo`
- **città:** Buonabitacolo
- **indirizzo:** Via Roma, 93, 84032 Buonabitacolo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-girasole-buonabitacolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9823440819837084029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-girasole-buonabitacolo.it.html

### 3. B&B Agriturismo La Dolce Mela
- **id:** `da47590f-762c-4635-a6a1-116b7336650c`
- **source:** onboarding
- **slug:** `b-b-agriturismo-la-dolce-mela-buonabitacolo`
- **città:** Buonabitacolo
- **indirizzo:** Via Tempa Petrini, 3, 84032 Buonabitacolo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agriturismo-la-dolce-mela-buonabitacolo
- **sito:** http://www.agriturismoladolcemela.com/
- **Google Maps:** https://maps.google.com/?cid=11058862662024428808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agriturismo-la-dolce-mela-buonabitacolo.it.html

### 4. Hotel Venezuela - Albergo
- **id:** `fd7cb32e-b0f2-4e63-a0a8-d3e20806abe4`
- **source:** onboarding
- **slug:** `hotel-venezuela-albergo-buonabitacolo`
- **città:** Buonabitacolo
- **indirizzo:** Via Cesare Battisti, 34, 84033 Montesano Scalo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venezuela-albergo-buonabitacolo
- **sito:** https://www.hotelvenezuelasnc.it/web/
- **Google Maps:** https://maps.google.com/?cid=9201187284041528682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venezuela-albergo-buonabitacolo.it.html

### 5. Natural House
- **id:** `61c0b753-5a82-429f-9235-2beaa11ff8b2`
- **source:** onboarding
- **slug:** `natural-house-buonabitacolo`
- **città:** Buonabitacolo
- **indirizzo:** 84032 Buonabitacolo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/natural-house-buonabitacolo
- **sito:** https://aliastraveltips.com/natural-house-buonabitacolo-italy
- **Google Maps:** https://maps.google.com/?cid=16203847540746500686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/natural-house-buonabitacolo.it.html

### 6. Affittacamere Caliani
- **id:** `519915d5-dd7b-4cc5-8fee-2a76794a8107`
- **source:** onboarding
- **slug:** `affittacamere-caliani-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Piazza Giacomo Matteotti, 6, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-caliani-buonconvento
- **sito:** https://affittacamerecaliani.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=13075261004799257689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-caliani-buonconvento.it.html

### 7. Affittacamere Martelli
- **id:** `5c86a505-ce1b-4f1f-940c-432be9736ddf`
- **source:** onboarding
- **slug:** `affittacamere-martelli-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Via Cassia, 18, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-martelli-buonconvento
- **sito:** http://www.affittacameremartelli.it/
- **Google Maps:** https://maps.google.com/?cid=8518234064589595460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-martelli-buonconvento.it.html

### 8. Affittacamere Podere Il Crocifisso
- **id:** `b28263ac-92de-4e70-aee6-61d9fc92d58c`
- **source:** onboarding
- **slug:** `affittacamere-podere-il-crocifisso-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Strada Statale Cassia Nord, 210, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-podere-il-crocifisso-buonconvento
- **sito:** http://www.ilcrocifisso.com/
- **Google Maps:** https://maps.google.com/?cid=3885298146684184339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-podere-il-crocifisso-buonconvento.it.html

### 9. Agriturismo La Frattina
- **id:** `c683ec91-14a0-4a81-b664-c9bc07176583`
- **source:** onboarding
- **slug:** `agriturismo-la-frattina-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Podere Frattina, 54, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-frattina-buonconvento
- **sito:** https://www.lafrattina.com/
- **Google Maps:** https://maps.google.com/?cid=15153293157350473822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-frattina-buonconvento.it.html

### 10. Agriturismo La Ripolina
- **id:** `6a939c66-96ea-4c2f-be90-bea92ea7c03d`
- **source:** onboarding
- **slug:** `agriturismo-la-ripolina-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Pod.Sant'Ignazio, SC di Piana, 173, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ripolina-buonconvento
- **sito:** http://www.laripolina.it/
- **Google Maps:** https://maps.google.com/?cid=14783308125503853181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ripolina-buonconvento.it.html

### 11. Agriturismo Percenna
- **id:** `444c0617-0097-4401-8ebe-d1d71643a2f6`
- **source:** onboarding
- **slug:** `agriturismo-percenna-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Via Percenna alta, n. 61, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-percenna-buonconvento
- **sito:** https://agriturismopercenna.com/
- **Google Maps:** https://maps.google.com/?cid=6938481912325968006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-percenna-buonconvento.it.html

### 12. Agriturismo Podere Cunina
- **id:** `f6515230-4d13-4d11-a353-d500bb8437c0`
- **source:** onboarding
- **slug:** `agriturismo-podere-cunina-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Località Cunina di Sopra, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-cunina-buonconvento
- **sito:** http://www.agriturismopoderecunina.com/
- **Google Maps:** https://maps.google.com/?cid=1472122941818907112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-cunina-buonconvento.it.html

### 13. Agriturismo Quarantallina
- **id:** `c2edbfe4-7d2b-494a-9b0f-6fe91db0faa4`
- **source:** onboarding
- **slug:** `agriturismo-quarantallina-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Podere Quarantallino, 97, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-quarantallina-buonconvento
- **sito:** https://quarantallina.com/
- **Google Maps:** https://maps.google.com/?cid=9707623234079444449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-quarantallina-buonconvento.it.html

### 14. B&B Al Colle
- **id:** `838f1736-68c6-48ec-a3fd-d5584e0c2ecd`
- **source:** onboarding
- **slug:** `b-b-al-colle-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Podere Casello, 118, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-colle-buonconvento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5886742069789111673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-colle-buonconvento.it.html

### 15. Borgo Finocchieto
- **id:** `f1af89fd-1dc4-4b72-bbb1-01a796edc2ce`
- **source:** onboarding
- **slug:** `borgo-finocchieto-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Località Bibbiano, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-finocchieto-buonconvento
- **sito:** http://www.borgofinocchieto.com/
- **Google Maps:** https://maps.google.com/?cid=15656314964216317142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-finocchieto-buonconvento.it.html

### 16. Casa Vacanze Fornace - Buonconvento
- **id:** `44a1de47-70f8-4eb2-956a-529fcc947432`
- **source:** onboarding
- **slug:** `casa-vacanze-fornace-buonconvento-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Podere Fornace Palazzone 94, SS2, 94, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-fornace-buonconvento-buonconvento
- **sito:** http://www.casavacanzefornace.it/
- **Google Maps:** https://maps.google.com/?cid=18227039503811389593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-fornace-buonconvento-buonconvento.it.html

### 17. Castiglion del Bosco, A Rosewood Hotel
- **id:** `bba9eba0-6913-4dd5-84d8-46ea2020d42b`
- **source:** onboarding
- **slug:** `castiglion-del-bosco-a-rosewood-hotel-buonconvento`
- **città:** Buonconvento
- **indirizzo:** SP103, 53024 Castiglion del Bosco SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castiglion-del-bosco-a-rosewood-hotel-buonconvento
- **sito:** https://www.rosewoodhotels.com/en/castiglion-del-bosco
- **Google Maps:** https://maps.google.com/?cid=4642913502736148015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castiglion-del-bosco-a-rosewood-hotel-buonconvento.it.html

### 18. Hotel Albergo Ghibellino
- **id:** `2e794fda-6a5e-429c-a710-c5ff4f5245fa`
- **source:** onboarding
- **slug:** `hotel-albergo-ghibellino-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Via D. Alighieri, 2, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-ghibellino-buonconvento
- **sito:** https://www.hotelghibellino.it/
- **Google Maps:** https://maps.google.com/?cid=3209790623049065675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-ghibellino-buonconvento.it.html

### 19. La Sosta a Casa Anita
- **id:** `bb40c678-f973-4880-a3a4-b6a3f671a67b`
- **source:** onboarding
- **slug:** `la-sosta-a-casa-anita-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Via del Sole, 80, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sosta-a-casa-anita-buonconvento
- **sito:** https://la-sosta-a-casa-anita.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=14942244180613187167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sosta-a-casa-anita-buonconvento.it.html

### 20. Ombroneta (Casali di Bibbiano) Villa I Winery I Tuscany
- **id:** `31bf3910-5905-492c-99d0-7dcd49eeb63e`
- **source:** onboarding
- **slug:** `ombroneta-casali-di-bibbiano-villa-i-winery-i-tu-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Bibbiano snc, SP103, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ombroneta-casali-di-bibbiano-villa-i-winery-i-tu-buonconvento
- **sito:** https://ombroneta.com/
- **Google Maps:** https://maps.google.com/?cid=13029269840866519631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ombroneta-casali-di-bibbiano-villa-i-winery-i-tu-buonconvento.it.html

### 21. Pieve Sprenna Agriturismo & Tuscan Restaurant
- **id:** `e0ccede3-6228-4028-92ad-481fc0342b03`
- **source:** onboarding
- **slug:** `pieve-sprenna-agriturismo-tuscan-restaurant-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Località Serravalle, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pieve-sprenna-agriturismo-tuscan-restaurant-buonconvento
- **sito:** http://www.pievesprenna.com/
- **Google Maps:** https://maps.google.com/?cid=10998940114512069939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pieve-sprenna-agriturismo-tuscan-restaurant-buonconvento.it.html

### 22. Podere Salicotto
- **id:** `9385b9f3-e9d4-47fc-96fc-d537d33a9294`
- **source:** onboarding
- **slug:** `podere-salicotto-buonconvento`
- **città:** Buonconvento
- **indirizzo:** 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-salicotto-buonconvento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10658862943659412751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-salicotto-buonconvento.it.html

### 23. San Lorenzo Agriturismo
- **id:** `42edccbd-72bd-428d-9ecc-ade13b432743`
- **source:** onboarding
- **slug:** `san-lorenzo-agriturismo-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Localita' Serravalle, n51, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-lorenzo-agriturismo-buonconvento
- **sito:** http://www.sanlorenzoagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=13347690543981646462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-lorenzo-agriturismo-buonconvento.it.html

### 24. Villa Armena Luxury Relais
- **id:** `3fbe88b3-2405-48c2-b731-2a78991130a4`
- **source:** onboarding
- **slug:** `villa-armena-luxury-relais-buonconvento`
- **città:** Buonconvento
- **indirizzo:** Località Armena, 53022 Buonconvento SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-armena-luxury-relais-buonconvento
- **sito:** http://www.villaarmena.com/
- **Google Maps:** https://maps.google.com/?cid=16709693714596318533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-armena-luxury-relais-buonconvento.it.html

### 25. Albergo Diffuso Borgo dei Greci
- **id:** `48b2207f-9c61-4d00-a7ed-f4f1c3413402`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-dei-greci-buonvicino`
- **città:** Buonvicino
- **indirizzo:** Via Principe Umberto, 16, 87020 Buonvicino CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-dei-greci-buonvicino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14255018331796863078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-dei-greci-buonvicino.it.html

### 26. B&B Antica Locanda San Ciriaco
- **id:** `998a793a-a6b1-44de-ba42-1129f7fc08bf`
- **source:** onboarding
- **slug:** `b-b-antica-locanda-san-ciriaco-buonvicino`
- **città:** Buonvicino
- **indirizzo:** Via Principe Umberto, 87020 Buonvicino CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-locanda-san-ciriaco-buonvicino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12172315896733883805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-locanda-san-ciriaco-buonvicino.it.html

### 27. B&B Biancamano
- **id:** `1c6b6234-cd87-4648-b108-4e668eae15bd`
- **source:** onboarding
- **slug:** `b-b-biancamano-buonvicino`
- **città:** Buonvicino
- **indirizzo:** Via Roma, 12, 87020 Maierà CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-biancamano-buonvicino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5116727560728058571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-biancamano-buonvicino.it.html

### 28. Vista d'amare B&B
- **id:** `4e206cc4-6fd8-459c-8000-f4e3e5e1e40e`
- **source:** onboarding
- **slug:** `vista-d-amare-b-b-buonvicino`
- **città:** Buonvicino
- **indirizzo:** via, 87020 Celle CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-d-amare-b-b-buonvicino
- **sito:** https://www.vistadamare.eu/
- **Google Maps:** https://maps.google.com/?cid=12203370818232486443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-d-amare-b-b-buonvicino.it.html

### 29. B&B Le Camelie
- **id:** `32c3c642-93e1-4b3a-a259-25f08640555b`
- **source:** onboarding
- **slug:** `b-b-le-camelie-burago-di-molgora`
- **città:** Burago di Molgora
- **indirizzo:** Via Leonardo da Vinci, 16, 20875 Burago di Molgora MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camelie-burago-di-molgora
- **sito:** http://www.bblecamelie.com/
- **Google Maps:** https://maps.google.com/?cid=11340041622420773855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camelie-burago-di-molgora.it.html

### 30. B&b Rosy
- **id:** `bfc6188d-c189-46bc-b3e8-31fee321c421`
- **source:** onboarding
- **slug:** `b-b-rosy-burago-di-molgora`
- **città:** Burago di Molgora
- **indirizzo:** Via A. Gramsci, 30, 20875 Burago di Molgora MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosy-burago-di-molgora
- **sito:** http://bb-rosy.com.es/
- **Google Maps:** https://maps.google.com/?cid=12022533605704133441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosy-burago-di-molgora.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
