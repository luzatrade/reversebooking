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

## Batch 392 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel D'Azeglio
- **id:** `1580ec92-e748-46d6-9b5e-bf020bd00cb7`
- **source:** onboarding
- **slug:** `hotel-d-azeglio-azeglio`
- **città:** Firenze
- **indirizzo:** Via della Mattonaia, 43, 50121 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-d-azeglio-azeglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6614306003470200217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-d-azeglio-azeglio.it.html

### 2. Hotel Dali
- **id:** `ccd10954-f5a9-408e-a4ac-c6f2e5db7354`
- **source:** onboarding
- **slug:** `hotel-dali-firenze`
- **città:** Firenze
- **indirizzo:** V. dell'Oriuolo, 17, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dali-firenze
- **sito:** http://www.hoteldali.com/
- **Google Maps:** https://maps.google.com/?cid=592401104019557647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dali-firenze.it.html

### 3. Hotel degli Orafi
- **id:** `574f7732-ab33-46c5-8218-0cf8feb1ec50`
- **source:** onboarding
- **slug:** `hotel-degli-orafi-firenze`
- **città:** Firenze
- **indirizzo:** Lungarno degli Archibusieri, 4, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-degli-orafi-firenze
- **sito:** https://hotelorafi.it/
- **Google Maps:** https://maps.google.com/?cid=14465873239172771941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-degli-orafi-firenze.it.html

### 4. Hotel del Corso Firenze
- **id:** `fc9d38cb-de1a-4303-8ddf-dea2b2ada076`
- **source:** onboarding
- **slug:** `hotel-del-corso-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via del Corso, 1, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-corso-firenze-firenze
- **sito:** http://www.hoteldelcorsofirenze.it/
- **Google Maps:** https://maps.google.com/?cid=866504026999590966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-corso-firenze-firenze.it.html

### 5. Hotel della Signoria
- **id:** `9ff4b243-2961-48bf-bee9-c308711488aa`
- **source:** onboarding
- **slug:** `hotel-della-signoria-firenze`
- **città:** Firenze
- **indirizzo:** Via delle Terme, 1, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-signoria-firenze
- **sito:** https://www.hoteldellasignoria.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11311282051775585860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-signoria-firenze.it.html

### 6. Hotel Duomo Firenze
- **id:** `679c3d6b-fb3d-4069-9976-4d7761261cea`
- **source:** onboarding
- **slug:** `hotel-duomo-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Piazza del Duomo, 1, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duomo-firenze-firenze
- **sito:** https://www.hotelduomofirenze.it/
- **Google Maps:** https://maps.google.com/?cid=5371120408482843862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duomo-firenze-firenze.it.html

### 7. Hotel Eden Firenze
- **id:** `92265eac-ecf2-4675-ab6f-1fd458b27ccd`
- **source:** onboarding
- **slug:** `hotel-eden-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 55, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-firenze-firenze
- **sito:** https://hoteledenfirenze.it/
- **Google Maps:** https://maps.google.com/?cid=8024294096473643452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-firenze-firenze.it.html

### 8. Hotel Esperanza
- **id:** `73b30cb6-bb16-4398-a1b0-652bec08fd20`
- **source:** onboarding
- **slug:** `hotel-esperanza-firenze`
- **città:** Firenze
- **indirizzo:** Via dell'Inferno, 3, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-esperanza-firenze
- **sito:** http://www.hotelesperanza.it/
- **Google Maps:** https://maps.google.com/?cid=13665440833273255658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-esperanza-firenze.it.html

### 9. Hotel Ester
- **id:** `606cf3de-48a1-4412-af92-79de21e80544`
- **source:** onboarding
- **slug:** `hotel-ester-firenze`
- **città:** Firenze
- **indirizzo:** Largo Fratelli Alinari, 15, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ester-firenze
- **sito:** https://hotelester.it/
- **Google Maps:** https://maps.google.com/?cid=13750662314907893526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ester-firenze.it.html

### 10. Hotel Ferrucci
- **id:** `03a0724e-c1a7-4379-983f-017d4b4ce344`
- **source:** onboarding
- **slug:** `hotel-ferrucci-firenze`
- **città:** Firenze
- **indirizzo:** Via di Ricorboli, 2, 50126 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferrucci-firenze
- **sito:** https://www.hotelferruccifirenze.it/
- **Google Maps:** https://maps.google.com/?cid=17493347472929486891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferrucci-firenze.it.html

### 11. Hotel Ginori al Duomo - dBe Hotels
- **id:** `f326574b-0469-4485-922b-b09030c6c144`
- **source:** onboarding
- **slug:** `hotel-ginori-al-duomo-dbe-hotels-firenze`
- **città:** Firenze
- **indirizzo:** Via de' Ginori, 24, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ginori-al-duomo-dbe-hotels-firenze
- **sito:** http://www.hotelginorialduomo.com/
- **Google Maps:** https://maps.google.com/?cid=5601801066732948298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ginori-al-duomo-dbe-hotels-firenze.it.html

### 12. Hotel Grifone Firenze
- **id:** `a613cba9-ccdf-4899-8ee9-b8e807f39312`
- **source:** onboarding
- **slug:** `hotel-grifone-firenze-bagno-a-ripoli`
- **città:** Firenze
- **indirizzo:** Via Gaetano Pilati, 20/22, 50136 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grifone-firenze-bagno-a-ripoli
- **sito:** https://www.hotelgrifonefirenze.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6841079878824739171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grifone-firenze-bagno-a-ripoli.it.html

### 13. Hotel Hermitage
- **id:** `3fd43223-9d2b-4752-87de-daeb45e4cdb1`
- **source:** onboarding
- **slug:** `hotel-hermitage-firenze`
- **città:** Firenze
- **indirizzo:** Vicolo Marzio, 1, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hermitage-firenze
- **sito:** https://www.hermitagehotel.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11513405742474058559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hermitage-firenze.it.html

### 14. Hotel Il Guelfo Bianco
- **id:** `36aefe5a-7e44-4402-b012-b6d43e28a7c7`
- **source:** onboarding
- **slug:** `hotel-il-guelfo-bianco-firenze`
- **città:** Firenze
- **indirizzo:** Via Camillo Cavour, 29, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-guelfo-bianco-firenze
- **sito:** https://ilguelfobianco.it/
- **Google Maps:** https://maps.google.com/?cid=12632193553529138699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-guelfo-bianco-firenze.it.html

### 15. Hotel Kursaal & Ausonia
- **id:** `5f66d839-dafe-4d56-9191-55a57b82ff5c`
- **source:** onboarding
- **slug:** `hotel-kursaal-ausonia-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 24, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kursaal-ausonia-firenze
- **sito:** http://www.kursonia.com/
- **Google Maps:** https://maps.google.com/?cid=17884338760947400996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kursaal-ausonia-firenze.it.html

### 16. Hotel La Fortezza
- **id:** `0f56e26e-4d8e-4ae8-81a6-f8f16eef48fc`
- **source:** onboarding
- **slug:** `hotel-la-fortezza-firenze`
- **città:** Firenze
- **indirizzo:** V.le Giovanni Milton, 95, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fortezza-firenze
- **sito:** https://www.hotelfortezza.com/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7507346915866228080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fortezza-firenze.it.html

### 17. Hotel La Gemma
- **id:** `8cd8df29-384b-4569-a4b5-70daa2211bad`
- **source:** onboarding
- **slug:** `hotel-la-gemma-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Cavalieri, 2/C, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-gemma-firenze
- **sito:** https://lagemmahotel.com/
- **Google Maps:** https://maps.google.com/?cid=1707838840257588730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-gemma-firenze.it.html

### 18. Hotel La Scaletta al Ponte Vecchio
- **id:** `a8b9fa11-dda9-4f62-9a02-873fe804065e`
- **source:** onboarding
- **slug:** `hotel-la-scaletta-al-ponte-vecchio-firenze`
- **città:** Firenze
- **indirizzo:** Via de' Guicciardini, 13, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-scaletta-al-ponte-vecchio-firenze
- **sito:** https://www.hotellascaletta.it/
- **Google Maps:** https://maps.google.com/?cid=7987558610369459845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-scaletta-al-ponte-vecchio-firenze.it.html

### 19. Hotel Lombardia
- **id:** `8d5a8935-e501-4edf-b9fd-6d5873058465`
- **source:** onboarding
- **slug:** `hotel-lombardia-firenze`
- **città:** Firenze
- **indirizzo:** Via Panzani, 19NERO, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lombardia-firenze
- **sito:** https://www.hotellombardiafirenze.com/
- **Google Maps:** https://maps.google.com/?cid=59550565830473017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lombardia-firenze.it.html

### 20. Hotel Lungarno
- **id:** `206ee3af-3ca0-48f1-a004-831ce79fe7d9`
- **source:** onboarding
- **slug:** `hotel-lungarno-firenze`
- **città:** Firenze
- **indirizzo:** Borgo San Iacopo, 14, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lungarno-firenze
- **sito:** https://www.lungarnocollection.com/hotel-lungarno
- **Google Maps:** https://maps.google.com/?cid=7660690104345036009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lungarno-firenze.it.html

### 21. Hotel Machiavelli Palace
- **id:** `178d08df-08de-4eaf-aee9-25403b2493de`
- **source:** onboarding
- **slug:** `hotel-machiavelli-palace-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 10, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-machiavelli-palace-firenze
- **sito:** https://www.hotelmachiavelli.it/?utm_source=google&utm_medium=organic&utm_campaign=knowledge-graph
- **Google Maps:** https://maps.google.com/?cid=9009796389761975996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-machiavelli-palace-firenze.it.html

### 22. Hotel Magenta
- **id:** `28b05928-140d-4f9c-8c32-c9d804476695`
- **source:** onboarding
- **slug:** `hotel-magenta-firenze`
- **città:** Firenze
- **indirizzo:** V. Montebello, 40, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-magenta-firenze
- **sito:** https://hotelmagentafirenze.it/
- **Google Maps:** https://maps.google.com/?cid=15558843994747992338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-magenta-firenze.it.html

### 23. Hotel Mario's
- **id:** `dc31c8c3-7753-43c0-8b8c-ccc14eb34509`
- **source:** onboarding
- **slug:** `hotel-mario-s-firenze`
- **città:** Firenze
- **indirizzo:** Via Faenza, 89, 50123 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mario-s-firenze
- **sito:** http://www.hotelmarios.com/
- **Google Maps:** https://maps.google.com/?cid=9947769535943537321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mario-s-firenze.it.html

### 24. Hotel Martelli
- **id:** `560e59da-6b4b-4c1b-a35b-ff6e39e9f850`
- **source:** onboarding
- **slug:** `hotel-martelli-firenze`
- **città:** Firenze
- **indirizzo:** Via Panzani, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-martelli-firenze
- **sito:** http://www.hotelmartelli.com/
- **Google Maps:** https://maps.google.com/?cid=299942946038749660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-martelli-firenze.it.html

### 25. Hotel Medici
- **id:** `5284d237-ef03-4143-9289-326d6dc2510c`
- **source:** onboarding
- **slug:** `hotel-medici-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Medici, 6, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-medici-firenze
- **sito:** http://www.hotelmedici.it/
- **Google Maps:** https://maps.google.com/?cid=2871048148946859006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-medici-firenze.it.html

### 26. Hotel Mercure Firenze Centro
- **id:** `2aacb69a-7672-4e3a-8558-ed84cb0fd3bf`
- **source:** onboarding
- **slug:** `hotel-mercure-firenze-centro-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 21/23 R, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercure-firenze-centro-firenze
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=9131&merchantid=seo-maps-IT-9131&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=15452971020045400661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercure-firenze-centro-firenze.it.html

### 27. Hotel Monica
- **id:** `eeaa7bb9-0f2c-463a-ad76-0844a1b498eb`
- **source:** onboarding
- **slug:** `hotel-monica-firenze`
- **città:** Firenze
- **indirizzo:** Via Faenza, 66, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monica-firenze
- **sito:** http://www.hotelmonicaflorence.com/
- **Google Maps:** https://maps.google.com/?cid=2053300052229643307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monica-firenze.it.html

### 28. Hotel NH Firenze
- **id:** `35d3a026-e9b0-4823-b8b8-ef97be3fd939`
- **source:** onboarding
- **slug:** `hotel-nh-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Vittorio Veneto, 4, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-firenze-firenze
- **sito:** https://www.nh-hotels.com/en/hotel/nh-firenze?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=10611420936254124256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-firenze-firenze.it.html

### 29. Hotel Nuova Italia
- **id:** `6f1f83de-076a-4304-8021-0b63694ae459`
- **source:** onboarding
- **slug:** `hotel-nuova-italia-firenze`
- **città:** Firenze
- **indirizzo:** Via Faenza, 26, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuova-italia-firenze
- **sito:** http://www.hotel-nuovaitalia.com/
- **Google Maps:** https://maps.google.com/?cid=1326773687573132717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuova-italia-firenze.it.html

### 30. Hotel Palazzo Benci
- **id:** `a82b5674-97c8-4b96-b32b-08781d59e891`
- **source:** onboarding
- **slug:** `hotel-palazzo-benci-firenze`
- **città:** Firenze
- **indirizzo:** Piazza di Madonna degli Aldobrandini, 3, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-benci-firenze
- **sito:** http://www.palazzobenci.com/
- **Google Maps:** https://maps.google.com/?cid=11836411132639683465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-benci-firenze.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
