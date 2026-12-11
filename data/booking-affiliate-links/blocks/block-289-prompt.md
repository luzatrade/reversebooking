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

## Batch 289 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Capo di Stella
- **id:** `65507041-f91e-448e-aaf5-235cf13aa987`
- **source:** onboarding
- **slug:** `hotel-capo-di-stella-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Via Capo di Stella, 57031 Lacona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capo-di-stella-capoliveri
- **sito:** http://www.hotelcapodistella.it/
- **Google Maps:** https://maps.google.com/?cid=1754702538185137467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capo-di-stella-capoliveri.it.html

### 2. Hotel Dino
- **id:** `7accb3a8-427d-42ae-a25f-113d924e5857`
- **source:** onboarding
- **slug:** `hotel-dino-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Localita' Pareti, 1, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dino-capoliveri
- **sito:** http://www.elbahoteldino.com/
- **Google Maps:** https://maps.google.com/?cid=189703973725285148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dino-capoliveri.it.html

### 3. Hotel Frank's
- **id:** `b4c4d277-850d-49e3-b708-14d872979280`
- **source:** onboarding
- **slug:** `hotel-frank-s-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Località Naregno, 34, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-frank-s-capoliveri
- **sito:** http://www.frankshotel.com/
- **Google Maps:** https://maps.google.com/?cid=5517500163593272939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-frank-s-capoliveri.it.html

### 4. Hotel Golfo Azzurro
- **id:** `ce4436c9-7ca8-4923-a43e-db78bd828571`
- **source:** onboarding
- **slug:** `hotel-golfo-azzurro-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Via Claris Appiani, 5, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-golfo-azzurro-capoliveri
- **sito:** https://www.hotelgolfoazzurro.it/
- **Google Maps:** https://maps.google.com/?cid=765625242019625094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-golfo-azzurro-capoliveri.it.html

### 5. Hotel Stella Maris
- **id:** `df4dcefb-8566-41c8-8552-a36113681bd3`
- **source:** onboarding
- **slug:** `hotel-stella-maris-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Localita' Pareti, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-maris-capoliveri
- **sito:** http://www.albergostellamaris.it/
- **Google Maps:** https://maps.google.com/?cid=15589259558280054116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-maris-capoliveri.it.html

### 6. Hotel Villa Rodriguez - B&B Capoliveri Isola d'Elba
- **id:** `8b46cf39-e8c2-4ab3-b594-40b70397df20`
- **source:** onboarding
- **slug:** `hotel-villa-rodriguez-b-b-capoliveri-isola-d-elb-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Loc, 57031 Naregno LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rodriguez-b-b-capoliveri-isola-d-elb-capoliveri
- **sito:** https://www.villarodriguez.it/
- **Google Maps:** https://maps.google.com/?cid=9223536964381868217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rodriguez-b-b-capoliveri-isola-d-elb-capoliveri.it.html

### 7. I Fiori di Salici
- **id:** `f48aa520-6914-46d2-93ea-fa3f08d6ba30`
- **source:** onboarding
- **slug:** `i-fiori-di-salici-capoliveri`
- **città:** Capoliveri
- **indirizzo:** località salici, 2, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-fiori-di-salici-capoliveri
- **sito:** https://www.ifioridisalici.it/
- **Google Maps:** https://maps.google.com/?cid=6035559578211574254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-fiori-di-salici-capoliveri.it.html

### 8. Innamorata - Capoliveri (li)
- **id:** `e9b70d36-7da1-4649-8232-01896736b59b`
- **source:** onboarding
- **slug:** `innamorata-capoliveri-li-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Via Innamorata, 13, 57031 Innamorata LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/innamorata-capoliveri-li-capoliveri
- **sito:** https://liveit.cyou/innamorata-capoliveri-li-w99nag
- **Google Maps:** https://maps.google.com/?cid=16701425060651637183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/innamorata-capoliveri-li-capoliveri.it.html

### 9. JR Resort Elba International
- **id:** `8b99bff4-f0ab-4f52-9123-47168d056d8d`
- **source:** onboarding
- **slug:** `jr-resort-elba-international-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Località Baia delle Fontanelle, 57031 Naregno LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-resort-elba-international-capoliveri
- **sito:** https://www.jr-hotels.com/it/collection/jr-resort-elba-international
- **Google Maps:** https://maps.google.com/?cid=14694309845527711573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-resort-elba-international-capoliveri.it.html

### 10. Le Acacie Hotel & Residence Isola d'Elba
- **id:** `11682462-9b3b-4444-9a5a-619afefadc1c`
- **source:** onboarding
- **slug:** `le-acacie-hotel-residence-isola-d-elba-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Località Naregno, 57031 Capoliveri, Isola d' Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-acacie-hotel-residence-isola-d-elba-capoliveri
- **sito:** https://www.acacie.it/
- **Google Maps:** https://maps.google.com/?cid=5830080922233880761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-acacie-hotel-residence-isola-d-elba-capoliveri.it.html

### 11. Le Calanchiole Camping Village isola d'Elba
- **id:** `f9373416-4967-4a25-8ef8-d3c5f0e51e52`
- **source:** onboarding
- **slug:** `le-calanchiole-camping-village-isola-d-elba-capoliveri`
- **città:** Capoliveri
- **indirizzo:** 13 Localita' Calanchiole, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-calanchiole-camping-village-isola-d-elba-capoliveri
- **sito:** http://www.lecalanchiole.it/
- **Google Maps:** https://maps.google.com/?cid=15741682016986491549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-calanchiole-camping-village-isola-d-elba-capoliveri.it.html

### 12. Residential Hotel Villaggio Innamorata
- **id:** `b1722a39-314b-4d8a-a715-cf4b7385b6b2`
- **source:** onboarding
- **slug:** `residential-hotel-villaggio-innamorata-capoliveri`
- **città:** Capoliveri
- **indirizzo:** 57031 Innamorata LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residential-hotel-villaggio-innamorata-capoliveri
- **sito:** https://www.villaggioinnamorata.it/
- **Google Maps:** https://maps.google.com/?cid=12187675566219013584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residential-hotel-villaggio-innamorata-capoliveri.it.html

### 13. AGRITURISMO Azienda Agricola Il Pozzo
- **id:** `8e32970c-5213-488c-8318-d53325a92603`
- **source:** onboarding
- **slug:** `agriturismo-azienda-agricola-il-pozzo-capolona`
- **città:** Capolona
- **indirizzo:** Località Il Pozzo, 31b, 52010 Capolona AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-azienda-agricola-il-pozzo-capolona
- **sito:** http://www.agripozzo.it/
- **Google Maps:** https://maps.google.com/?cid=3259380992210242074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-azienda-agricola-il-pozzo-capolona.it.html

### 14. B&B Lavanda e Rosmarino
- **id:** `79f59d13-07b6-4af9-9774-549f756ad3ae`
- **source:** onboarding
- **slug:** `b-b-lavanda-e-rosmarino-capolona`
- **città:** Capolona
- **indirizzo:** Località il Cipresso, 187, 52010 Cenina AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lavanda-e-rosmarino-capolona
- **sito:** https://www.bblavandaerosmarino.it/
- **Google Maps:** https://maps.google.com/?cid=3564719620045631608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lavanda-e-rosmarino-capolona.it.html

### 15. Il Paradiso
- **id:** `81c7bdcd-4635-47a6-ba6b-055b25b4c2d9`
- **source:** onboarding
- **slug:** `il-paradiso-capolona`
- **città:** Capolona
- **indirizzo:** Località il Paradiso, 306, 52010 Capolona AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paradiso-capolona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1396973386933375315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paradiso-capolona.it.html

### 16. Villa la Nussa b&b
- **id:** `8dcd8335-cbaa-47ec-a33e-4aee362ff83c`
- **source:** onboarding
- **slug:** `villa-la-nussa-b-b-capolona`
- **città:** Capolona
- **indirizzo:** Via Veneto, 145, 52010 Capolona AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-nussa-b-b-capolona
- **sito:** http://www.lanussa.it/
- **Google Maps:** https://maps.google.com/?cid=12187791677317114271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-nussa-b-b-capolona.it.html

### 17. Villaspino
- **id:** `bcc9df7e-11ea-49ed-a1c7-684695398c94`
- **source:** onboarding
- **slug:** `villaspino-capolona`
- **città:** Capolona
- **indirizzo:** Pieve di Cenina, 163, 52010 Capolona AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaspino-capolona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10262742627095629743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaspino-capolona.it.html

### 18. B&B Casa Delle Magnolie
- **id:** `bd700571-f66f-4591-9778-f482cb605777`
- **source:** onboarding
- **slug:** `b-b-casa-delle-magnolie-caponago`
- **città:** Caponago
- **indirizzo:** Via delle Magnolie, 16, 20060 Cassina De' Pecchi MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-delle-magnolie-caponago
- **sito:** https://www.booking.com/hotel/it/casa-delle-magnolie.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=551091403729965396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-delle-magnolie-caponago.it.html

### 19. Devero Hotel
- **id:** `8b8b15dd-1d79-446f-8460-31e6a6c5aed7`
- **source:** onboarding
- **slug:** `devero-hotel-caponago`
- **città:** Caponago
- **indirizzo:** Largo J. F. Kennedy, 1, 20873 Cavenago di Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/devero-hotel-caponago
- **sito:** http://www.deverohotel.it/
- **Google Maps:** https://maps.google.com/?cid=5580247295397512445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/devero-hotel-caponago.it.html

### 20. Grow Green
- **id:** `070f201a-fc2e-4f96-8320-ec5212b646c2`
- **source:** onboarding
- **slug:** `grow-green-caponago`
- **città:** Caponago
- **indirizzo:** Cascina Turro, 20867 Caponago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grow-green-caponago
- **sito:** https://www.grow.green/
- **Google Maps:** https://maps.google.com/?cid=520350371405297829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grow-green-caponago.it.html

### 21. Rona Motel
- **id:** `157d40ad-cf87-4dcc-9f80-6872ea766268`
- **source:** onboarding
- **slug:** `rona-motel-caponago`
- **città:** Caponago
- **indirizzo:** Viale Monza, 15, 20867 Caponago MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rona-motel-caponago
- **sito:** https://www.hotelronamilan.com/
- **Google Maps:** https://maps.google.com/?cid=9260068016567225588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rona-motel-caponago.it.html

### 22. Antica Dimora del Tratturo Magno
- **id:** `3a1621a2-e213-476e-b73c-2b1ef026047d`
- **source:** onboarding
- **slug:** `antica-dimora-del-tratturo-magno-caporciano`
- **città:** Caporciano
- **indirizzo:** Via della Fonte, 1, 67020 Tussio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-del-tratturo-magno-caporciano
- **sito:** https://www.anticadimoradeltratturomagno.it/
- **Google Maps:** https://maps.google.com/?cid=1909396479725596684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-del-tratturo-magno-caporciano.it.html

### 23. Dimora al colle
- **id:** `e7c35fdc-2321-4524-8331-d6e5011bf251`
- **source:** onboarding
- **slug:** `dimora-al-colle-caporciano`
- **città:** Caporciano
- **indirizzo:** Via degli Orti, 2, 67020 Caporciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-al-colle-caporciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=22698463218753859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-al-colle-caporciano.it.html

### 24. Palazzo D'Alessandro Wunderkammer & Suites
- **id:** `327b58bd-00d9-4158-83a9-2a4596352d21`
- **source:** onboarding
- **slug:** `palazzo-d-alessandro-wunderkammer-suites-caporciano`
- **città:** Caporciano
- **indirizzo:** Via Vicinato Grande, 13, 67020 Caporciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-d-alessandro-wunderkammer-suites-caporciano
- **sito:** https://www.palazzodalessandro.it/
- **Google Maps:** https://maps.google.com/?cid=9098356804920561109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-d-alessandro-wunderkammer-suites-caporciano.it.html

### 25. Regio Tratturo
- **id:** `1bbc7385-f837-4368-afc9-1cc1cd9e55fc`
- **source:** onboarding
- **slug:** `regio-tratturo-caporciano`
- **città:** Caporciano
- **indirizzo:** Via Roma, 35, 67020 Caporciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regio-tratturo-caporciano
- **sito:** https://aliastraveltips.com/regio-tratturo-italy
- **Google Maps:** https://maps.google.com/?cid=16428548802634967416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regio-tratturo-caporciano.it.html

### 26. Agriturismo Locanda Nina - Irpinia
- **id:** `50ad132a-73cb-44a8-ba5d-8168b5bad89d`
- **source:** onboarding
- **slug:** `agriturismo-locanda-nina-irpinia-caposele`
- **città:** Caposele
- **indirizzo:** 83040 Ponteromito AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-locanda-nina-irpinia-caposele
- **sito:** https://www.locandanina.it/
- **Google Maps:** https://maps.google.com/?cid=5423944771675582956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-locanda-nina-irpinia-caposele.it.html

### 27. Albergo San Gerardo
- **id:** `46a14ea7-a649-4e61-bd4f-599d331ead09`
- **source:** onboarding
- **slug:** `albergo-san-gerardo-caposele`
- **città:** Caposele
- **indirizzo:** Via Santuario, 24, 83040 Caposele AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-gerardo-caposele
- **sito:** https://www.sangerardoalbergoanziani.it/
- **Google Maps:** https://maps.google.com/?cid=7985928518392586527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-gerardo-caposele.it.html

### 28. Bed and Breakfast "La Casa di Mimma"
- **id:** `005ee286-77b7-455f-b1f9-d68abb2ea0a6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-di-mimma-caposele`
- **città:** Caposele
- **indirizzo:** SS165, 83040 Caposele AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-di-mimma-caposele
- **sito:** http://www.lacasadimimma.it/
- **Google Maps:** https://maps.google.com/?cid=14740710108268082672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-di-mimma-caposele.it.html

### 29. Ristorante Bike Hotel Gerardo Di Masi
- **id:** `5f40dd8b-ffa9-4535-9e1d-812eaecf7abd`
- **source:** onboarding
- **slug:** `ristorante-bike-hotel-gerardo-di-masi-caposele`
- **città:** Caposele
- **indirizzo:** C.so S. Alfonso, 83040 Caposele AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-bike-hotel-gerardo-di-masi-caposele
- **sito:** https://www.albergodimasi.it/
- **Google Maps:** https://maps.google.com/?cid=2450829331500144522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-bike-hotel-gerardo-di-masi-caposele.it.html

### 30. ALBA
- **id:** `a01587d5-81f9-46d4-b0b5-4a15c7944c2a`
- **source:** onboarding
- **slug:** `alba-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Cagliari, 74, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-capoterra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5648856503585172015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-capoterra.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
