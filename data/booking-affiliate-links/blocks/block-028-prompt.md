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

## Batch 028 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Adler
- **id:** `62870b21-b0b6-451b-bf4d-65594a6de02f`
- **source:** onboarding
- **slug:** `hotel-adler-alassio`
- **città:** Alassio
- **indirizzo:** Via P. Ferreri, 77, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adler-alassio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5325184947730924172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adler-alassio.it.html

### 2. Hotel Aida
- **id:** `8c007db7-846c-4470-bba4-697f9684c352`
- **source:** onboarding
- **slug:** `hotel-aida-alassio`
- **città:** Alassio
- **indirizzo:** Via Flavio Gioia, 25, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aida-alassio
- **sito:** http://www.hotelaida.it/
- **Google Maps:** https://maps.google.com/?cid=17304293438276462249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aida-alassio.it.html

### 3. Hotel Alla Fontanella
- **id:** `f0d65522-efd1-4c96-b4bf-55597969e1e3`
- **source:** onboarding
- **slug:** `hotel-alla-fontanella-alassio`
- **città:** Alassio
- **indirizzo:** Vico al Tienna, 22, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-fontanella-alassio
- **sito:** http://www.hotelallafontanella.it/
- **Google Maps:** https://maps.google.com/?cid=15487883407887169731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-fontanella-alassio.it.html

### 4. Hotel Badano
- **id:** `812ee00b-5671-4910-8b2b-54908932488e`
- **source:** onboarding
- **slug:** `hotel-badano-alassio`
- **città:** Alassio
- **indirizzo:** Via Antonio Gramsci, 36, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-badano-alassio
- **sito:** https://badano.com/it/
- **Google Maps:** https://maps.google.com/?cid=7439186285099795987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-badano-alassio.it.html

### 5. Hotel Danio Lungomare
- **id:** `05facbea-f0ed-4b09-9e08-5ad96805d2e9`
- **source:** onboarding
- **slug:** `hotel-danio-lungomare-alassio`
- **città:** Alassio
- **indirizzo:** Via Roma, 23, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-danio-lungomare-alassio
- **sito:** http://www.hoteldaniolungomare.it/
- **Google Maps:** https://maps.google.com/?cid=12918266743475170690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-danio-lungomare-alassio.it.html

### 6. Hotel Gabbiano
- **id:** `b1dd5178-d367-4dc0-8650-bd42e5820e6d`
- **source:** onboarding
- **slug:** `hotel-gabbiano-alassio`
- **città:** Alassio
- **indirizzo:** Via Leonardo da Vinci, 226, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gabbiano-alassio
- **sito:** http://www.hotelgabbianoalassio.it
- **Google Maps:** https://maps.google.com/?cid=8690477319231700555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gabbiano-alassio.it.html

### 7. Hotel Garden
- **id:** `708807a3-8e10-4074-bc3f-4c5da94ea88a`
- **source:** onboarding
- **slug:** `hotel-garden-alassio`
- **città:** Alassio
- **indirizzo:** Via Privata Amelia Ferro, 1, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-alassio
- **sito:** http://www.hotelgarden-alassio.it/
- **Google Maps:** https://maps.google.com/?cid=17103252138271389893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-alassio.it.html

### 8. Hotel Lamberti
- **id:** `f3641427-6ad4-45bd-9ec9-24cc1069cd9f`
- **source:** onboarding
- **slug:** `hotel-lamberti-alassio`
- **città:** Alassio
- **indirizzo:** Via Antonio Gramsci, 57, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lamberti-alassio
- **sito:** https://www.hotellamberti.it/
- **Google Maps:** https://maps.google.com/?cid=8216002114175512421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lamberti-alassio.it.html

### 9. Hotel Lydia
- **id:** `1c14c16a-545d-4664-805b-1119101375a5`
- **source:** onboarding
- **slug:** `hotel-lydia-alassio`
- **città:** Alassio
- **indirizzo:** Via Leonardo da Vinci, 87, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lydia-alassio
- **sito:** https://www.hotellydia.com/
- **Google Maps:** https://maps.google.com/?cid=13158964349643141064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lydia-alassio.it.html

### 10. Hotel Regina
- **id:** `4b7bf6e5-a9b0-4281-ab5f-b8890695ffc9`
- **source:** onboarding
- **slug:** `hotel-regina-alassio`
- **città:** Alassio
- **indirizzo:** Viale Daniel Hanbury, 220, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-alassio
- **sito:** http://www.reginahotel.it/
- **Google Maps:** https://maps.google.com/?cid=14208724462471674937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-alassio.it.html

### 11. Hotel Riva Alassio
- **id:** `120e268d-f3c2-4032-9041-372256df1f0b`
- **source:** onboarding
- **slug:** `hotel-riva-alassio-alassio`
- **città:** Alassio
- **indirizzo:** Corso Europa, 64, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riva-alassio-alassio
- **sito:** http://rivahotelalassio.it/
- **Google Maps:** https://maps.google.com/?cid=5036043250692565304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riva-alassio-alassio.it.html

### 12. Hotel San Giorgio
- **id:** `496aa3a3-e880-4dde-9f7b-44dfce91ed63`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-alassio`
- **città:** Alassio
- **indirizzo:** Viale Daniel Hanbury, 190/F, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-alassio
- **sito:** https://sites.google.com/view/hotel-san-giorgio/
- **Google Maps:** https://maps.google.com/?cid=971418418170602224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-alassio.it.html

### 13. Hotel Savoia Alassio
- **id:** `bf1590ad-ebf8-4e18-bd20-2ad5adc40984`
- **source:** onboarding
- **slug:** `hotel-savoia-alassio-alassio`
- **città:** Alassio
- **indirizzo:** Via Milano, 14, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-savoia-alassio-alassio
- **sito:** https://www.hotelsavoia.it/
- **Google Maps:** https://maps.google.com/?cid=4077941116188190961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-savoia-alassio-alassio.it.html

### 14. Hotel Toscana
- **id:** `fc5a829d-ff36-40f6-b4a2-f04cc6c32808`
- **source:** onboarding
- **slug:** `hotel-toscana-alassio`
- **città:** Alassio
- **indirizzo:** Corso Dante Alighieri, 83, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-toscana-alassio
- **sito:** https://www.hoteltoscanaalassio.it/
- **Google Maps:** https://maps.google.com/?cid=1125505635528033958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-toscana-alassio.it.html

### 15. Hotel West End
- **id:** `a50ea38d-3651-47b9-b100-49a26eb042a5`
- **source:** onboarding
- **slug:** `hotel-west-end-alassio`
- **città:** Alassio
- **indirizzo:** Via Roma, 42, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-west-end-alassio
- **sito:** http://www.hotel-west-end.it/
- **Google Maps:** https://maps.google.com/?cid=5411881923573239696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-west-end-alassio.it.html

### 16. La Casita
- **id:** `a6a07100-e313-46cf-b6ec-3acaaf7cf3fe`
- **source:** onboarding
- **slug:** `la-casita-alassio`
- **città:** Alassio
- **indirizzo:** Via P. Ferreri, 75/Interno 13, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casita-alassio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12557639641241538197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casita-alassio.it.html

### 17. LVG Hotel Collection - Majestic
- **id:** `d240fce2-c6ce-4b83-9d25-7b709c5cfb2d`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-majestic-alassio`
- **città:** Alassio
- **indirizzo:** Via Leonardo da Vinci, 300, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-majestic-alassio
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-majestic-alassio/
- **Google Maps:** https://maps.google.com/?cid=2347688341591426294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-majestic-alassio.it.html

### 18. Sabbia Blu Alassio - GuestRoom
- **id:** `75a781bc-8a51-475c-bdf2-c01e52237674`
- **source:** onboarding
- **slug:** `sabbia-blu-alassio-guestroom-alassio`
- **città:** Alassio
- **indirizzo:** Via Privata Giotto, 1, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sabbia-blu-alassio-guestroom-alassio
- **sito:** http://www.sabbiablualassio.it/
- **Google Maps:** https://maps.google.com/?cid=12288900875264156495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sabbia-blu-alassio-guestroom-alassio.it.html

### 19. B&B L'antico cortile Alatri
- **id:** `d9c514fc-aab7-44f8-9acf-4fd95b1d3bd8`
- **source:** onboarding
- **slug:** `b-b-l-antico-cortile-alatri-alatri`
- **città:** Alatri
- **indirizzo:** Via della Repubblica, 53, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-antico-cortile-alatri-alatri
- **sito:** https://www.booking.com/hotel/it/b-amp-b-l-antico-cortile.tl.html
- **Google Maps:** https://maps.google.com/?cid=3037503997288866609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-antico-cortile-alatri-alatri.it.html

### 20. B&B Le Mura
- **id:** `4731139c-1e38-47a1-942f-27efb13d31b3`
- **source:** onboarding
- **slug:** `b-b-le-mura-alatri`
- **città:** Alatri
- **indirizzo:** piazzale ceci, Via del Torrione, 9, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-mura-alatri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12721516413758348122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-mura-alatri.it.html

### 21. B&B Le XII Marie
- **id:** `5439bd2b-7eea-4f7f-848a-85f2bce9a326`
- **source:** onboarding
- **slug:** `b-b-le-xii-marie-alatri`
- **città:** Alatri
- **indirizzo:** Via Luigi Fiorletta, 4, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-xii-marie-alatri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6006180989608461549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-xii-marie-alatri.it.html

### 22. Il Maltese Bed & Breakfast
- **id:** `ecdce1b4-b01f-4926-a406-da17edac25d9`
- **source:** onboarding
- **slug:** `il-maltese-bed-breakfast-alatri`
- **città:** Alatri
- **indirizzo:** Corso Giuseppe Garibaldi, 81, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-maltese-bed-breakfast-alatri
- **sito:** http://www.maltesebedalatri.com/
- **Google Maps:** https://maps.google.com/?cid=9696259622304184539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-maltese-bed-breakfast-alatri.it.html

### 23. Il Rosone - Rooms&Apartments
- **id:** `ccf6f21c-0b3d-4797-b74b-507a9a15d026`
- **source:** onboarding
- **slug:** `il-rosone-rooms-apartments-alatri`
- **città:** Alatri
- **indirizzo:** Corso Re Umberto I, 7, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rosone-rooms-apartments-alatri
- **sito:** https://ilrosonerooms.netlify.app/
- **Google Maps:** https://maps.google.com/?cid=2321140840504606223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rosone-rooms-apartments-alatri.it.html

### 24. L’Arco Rosa
- **id:** `a050b006-ae41-48e7-90a7-404efc89a9ce`
- **source:** onboarding
- **slug:** `l-arco-rosa-alatri`
- **città:** Alatri
- **indirizzo:** Via Carlo Minnocci, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-arco-rosa-alatri
- **sito:** https://booking.passepartout.cloud/booking?oidPortale=17214&arrivo=2023-08-10&partenza=2023-08-11&lingua=it
- **Google Maps:** https://maps.google.com/?cid=8887904605900040245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-arco-rosa-alatri.it.html

### 25. La Zaffera
- **id:** `f9c461b7-1b19-43ba-b0ee-2a4d3e08f98d`
- **source:** onboarding
- **slug:** `la-zaffera-alatri`
- **città:** Alatri
- **indirizzo:** Piazzetta Santa Giusta, 7, 03011 Alatri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-zaffera-alatri
- **sito:** https://www.booking.com/hotel/it/la-zaffera.it.html?aid=334359;
- **Google Maps:** https://maps.google.com/?cid=14078105008119644995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-zaffera-alatri.it.html

### 26. Agriturismo Casa Ressia
- **id:** `5f586dd7-2227-4f79-bb4e-c84011cc6de3`
- **source:** onboarding
- **slug:** `agriturismo-casa-ressia-belforte-monferrato`
- **città:** Alba
- **indirizzo:** Località Altavilla, 42, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-ressia-belforte-monferrato
- **sito:** http://www.casaressia.com/
- **Google Maps:** https://maps.google.com/?cid=2969710427691922786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-ressia-belforte-monferrato.it.html

### 27. Agriturismo da Mamma
- **id:** `5040ed3f-9218-4aac-99f1-1f08d5180943`
- **source:** onboarding
- **slug:** `agriturismo-da-mamma-alba`
- **città:** Alba
- **indirizzo:** Strada Scaparoni, 4, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-mamma-alba
- **sito:** http://www.damamma.it/
- **Google Maps:** https://maps.google.com/?cid=8744285483232550865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-mamma-alba.it.html

### 28. Agriturismo Paitin
- **id:** `d7e77e97-2554-4a12-a645-ae76da9a147f`
- **source:** onboarding
- **slug:** `agriturismo-paitin-belforte-monferrato`
- **città:** Alba
- **indirizzo:** Località Rivoli, 17, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-paitin-belforte-monferrato
- **sito:** http://www.paitin.it/
- **Google Maps:** https://maps.google.com/?cid=12031703218120137655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-paitin-belforte-monferrato.it.html

### 29. Agriturismo Villa La Favorita
- **id:** `463396bb-2a20-40d2-8e45-9d92904d3d74`
- **source:** onboarding
- **slug:** `agriturismo-villa-la-favorita-alba`
- **città:** Alba
- **indirizzo:** Località Altavilla, 12, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-la-favorita-alba
- **sito:** https://www.villa-lafavorita.it/
- **Google Maps:** https://maps.google.com/?cid=7392098725177561090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-la-favorita-alba.it.html

### 30. Alba Serena Camere e Appartamenti
- **id:** `46c7a6a7-15f8-4bde-a03c-88cc73e0e841`
- **source:** onboarding
- **slug:** `alba-serena-camere-e-appartamenti-alba`
- **città:** Alba
- **indirizzo:** Corso Bra, 38, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-serena-camere-e-appartamenti-alba
- **sito:** http://www.bbalbaserena.it/
- **Google Maps:** https://maps.google.com/?cid=11150204188245301897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-serena-camere-e-appartamenti-alba.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
