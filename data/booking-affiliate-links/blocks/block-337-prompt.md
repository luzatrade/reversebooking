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

## Batch 337 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'angolo fiorito
- **id:** `306651de-f996-415d-8bbb-c8bdaf6d81b0`
- **source:** onboarding
- **slug:** `l-angolo-fiorito-ailano`
- **città:** Castelpetroso
- **indirizzo:** Via Nazionale dei Pentri, 47, 86090 Castelpetroso IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angolo-fiorito-ailano
- **sito:** https://fiorito.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=12192825884512521901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angolo-fiorito-ailano.it.html

### 2. La Fonte dell'Astore
- **id:** `2271517f-cf82-4c2c-940d-c5e1c0893189`
- **source:** onboarding
- **slug:** `la-fonte-dell-astore-castelpetroso`
- **città:** Castelpetroso
- **indirizzo:** Via Santuario, 15, 86090 Castelpetroso IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fonte-dell-astore-castelpetroso
- **sito:** http://www.lafontedellastore.it/
- **Google Maps:** https://maps.google.com/?cid=9939310830940960838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fonte-dell-astore-castelpetroso.it.html

### 3. Agriturismo Il Colle Del Contadino
- **id:** `7b34edee-8905-40e0-95c1-24beddfd7350`
- **source:** onboarding
- **slug:** `agriturismo-il-colle-del-contadino-castelraimondo`
- **città:** Castelraimondo
- **indirizzo:** Contrada Valeano, 21, 62022 Castelraimondo MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-colle-del-contadino-castelraimondo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5661993673873634834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-colle-del-contadino-castelraimondo.it.html

### 4. Borgo Lanciano Resort & Spa
- **id:** `8a1ad137-3263-4df8-aa2f-758c2cf0ec64`
- **source:** onboarding
- **slug:** `borgo-lanciano-resort-spa-castelraimondo`
- **città:** Castelraimondo
- **indirizzo:** Località Lanciano, 5, 62022 Castelraimondo MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-lanciano-resort-spa-castelraimondo
- **sito:** https://www.borgolanciano.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=3463806987625018469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-lanciano-resort-spa-castelraimondo.it.html

### 5. B&B Casa Baronale
- **id:** `cdb9c2aa-9030-436b-8a44-67641ab51c68`
- **source:** onboarding
- **slug:** `b-b-casa-baronale-castelsaraceno`
- **città:** Castelsaraceno
- **indirizzo:** Piazza Piano della Corte, 5, 85031 Castelsaraceno PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-baronale-castelsaraceno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14403952662954749706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-baronale-castelsaraceno.it.html

### 6. Leukòs Bed and Breakfast
- **id:** `3063fbfd-576f-4c1d-86c4-c581297a3add`
- **source:** onboarding
- **slug:** `leukos-bed-and-breakfast-castelsaraceno`
- **città:** Castelsaraceno
- **indirizzo:** Via Ciro Fontana, 85031 Castelsaraceno PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leukos-bed-and-breakfast-castelsaraceno
- **sito:** https://leukosbnb.it/
- **Google Maps:** https://maps.google.com/?cid=1994749930543986513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leukos-bed-and-breakfast-castelsaraceno.it.html

### 7. B&B La Roccia
- **id:** `12ad7f94-c8cf-423d-992d-da87ae42ae08`
- **source:** onboarding
- **slug:** `b-b-la-roccia-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Strada Statale 134 di Castel Sardo, 36, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-roccia-castelsardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2329733732331911581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-roccia-castelsardo.it.html

### 8. B&B La terra del benessere e Centro olistico
- **id:** `6720ba0b-645b-446b-aac6-cc5e9001d892`
- **source:** onboarding
- **slug:** `b-b-la-terra-del-benessere-e-centro-olistico-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Via Alfieri, 7, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terra-del-benessere-e-centro-olistico-castelsardo
- **sito:** https://www.booking.com/hotel/it/la-terra-del-benessere.it.html
- **Google Maps:** https://maps.google.com/?cid=10310924403612157574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terra-del-benessere-e-centro-olistico-castelsardo.it.html

### 9. Castelsardo Resort
- **id:** `2a0b84e3-0bfd-497c-8057-8f9f5b214c5a`
- **source:** onboarding
- **slug:** `castelsardo-resort-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Località Baia Ostina, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castelsardo-resort-castelsardo
- **sito:** https://www.castelsardoresort.it/
- **Google Maps:** https://maps.google.com/?cid=15034582345545390470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castelsardo-resort-castelsardo.it.html

### 10. Hotel & SPA Riviera Castelsardo
- **id:** `dddf80f6-7595-4ea9-a167-cbf20d54f05d`
- **source:** onboarding
- **slug:** `hotel-spa-riviera-castelsardo-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Anglona Seafront, Lungomare Anglona, 1/B, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spa-riviera-castelsardo-castelsardo
- **sito:** https://www.hotelriviera.net/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=6510015732319662215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spa-riviera-castelsardo-castelsardo.it.html

### 11. Janus Hotel
- **id:** `791a0aed-d2f6-4055-ab0a-57c8c1d4e130`
- **source:** onboarding
- **slug:** `janus-hotel-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Via Roma, 85, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/janus-hotel-castelsardo
- **sito:** http://www.janushotel.it/
- **Google Maps:** https://maps.google.com/?cid=5049499969037514405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/janus-hotel-castelsardo.it.html

### 12. LH Pedraladda Resort
- **id:** `390ff037-51cd-4a61-855e-e50c2cfa6fd2`
- **source:** onboarding
- **slug:** `lh-pedraladda-resort-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Via Zirulia, 50, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lh-pedraladda-resort-castelsardo
- **sito:** http://www.laminhotels.com/
- **Google Maps:** https://maps.google.com/?cid=8091216160554602145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lh-pedraladda-resort-castelsardo.it.html

### 13. MONTE ISTULARGIU Azienda Agricola & Agriturismo
- **id:** `4e33f6f6-2572-45a9-8401-8e2cf20edcbb`
- **source:** onboarding
- **slug:** `monte-istulargiu-azienda-agricola-agriturismo-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Valledoria, Loc. Monte Istulargiu, 07039 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-istulargiu-azienda-agricola-agriturismo-castelsardo
- **sito:** https://www.agriturismomonteistulargiu.com/lagriturismo/
- **Google Maps:** https://maps.google.com/?cid=6471289917617572467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-istulargiu-azienda-agricola-agriturismo-castelsardo.it.html

### 14. The Square Castelsardo
- **id:** `e9fae3e7-8d8f-46e0-9e65-65e31d457f2a`
- **source:** onboarding
- **slug:** `the-square-castelsardo-castelsardo`
- **città:** Castelsardo
- **indirizzo:** Via R. Elena, 23, 07031 Castelsardo SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-square-castelsardo-castelsardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1775166572964960100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-square-castelsardo-castelsardo.it.html

### 15. Bed and Breakfast Arcobaleno
- **id:** `c7f2c646-c38b-49c5-afe1-0567aca28cd1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-arcobaleno-acquaviva-platani`
- **città:** Casteltermini
- **indirizzo:** c.da santa cecilia, 92025 Casteltermini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-arcobaleno-acquaviva-platani
- **sito:** https://bbarcobaleno.altervista.org/bb-arcobaleno/
- **Google Maps:** https://maps.google.com/?cid=15218223230712290255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-arcobaleno-acquaviva-platani.it.html

### 16. MikAle Luxury Rooms
- **id:** `d44c0f19-05a2-48a0-a91b-bf97c33ad936`
- **source:** onboarding
- **slug:** `mikale-luxury-rooms-casteltermini`
- **città:** Casteltermini
- **indirizzo:** Via de Gregorio, 5, 92025 Casteltermini AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mikale-luxury-rooms-casteltermini
- **sito:** http://www.mikaleluxuryrooms.it/
- **Google Maps:** https://maps.google.com/?cid=12206389144102863640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mikale-luxury-rooms-casteltermini.it.html

### 17. “Mo'Sci” bottega & Cucina
- **id:** `3d80ae55-898e-40f6-aca5-f4629e802d0f`
- **source:** onboarding
- **slug:** `mo-sci-bottega-cucina-castelvecchio-calvisio`
- **città:** Castelvecchio Calvisio
- **indirizzo:** Via Roma, 8, 67020 Castelvecchio Calvisio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mo-sci-bottega-cucina-castelvecchio-calvisio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11680279752838904859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mo-sci-bottega-cucina-castelvecchio-calvisio.it.html

### 18. B&B Il Girasole / CIN: IT066030C2GHMBEQDO
- **id:** `e0500a61-48ef-40c8-893a-f6b953fc7ae1`
- **source:** onboarding
- **slug:** `b-b-il-girasole-cin-it066030c2ghmbeqdo-castelvecchio-calvisio`
- **città:** Castelvecchio Calvisio
- **indirizzo:** Via San Cipriano, 3, 67020 Castelvecchio Calvisio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-cin-it066030c2ghmbeqdo-castelvecchio-calvisio
- **sito:** https://www.facebook.com/IlGirasolecastelvecchioCalvisio
- **Google Maps:** https://maps.google.com/?cid=8303299680974641369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-cin-it066030c2ghmbeqdo-castelvecchio-calvisio.it.html

### 19. Notti magiche
- **id:** `85fc9de4-0fdd-4a8c-82c2-eac12ea1e615`
- **source:** onboarding
- **slug:** `notti-magiche-castelvecchio-calvisio`
- **città:** Castelvecchio Calvisio
- **indirizzo:** Piazza Torre Maggiore, 7, 67020 Castelvecchio Calvisio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/notti-magiche-castelvecchio-calvisio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13278722533507498237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/notti-magiche-castelvecchio-calvisio.it.html

### 20. Bed And Breakfast Marie
- **id:** `b6e31a5f-c272-415c-8b0c-b33ed5f1a3fa`
- **source:** onboarding
- **slug:** `bed-and-breakfast-marie-castelverde`
- **città:** Castelverde
- **indirizzo:** Via dei Fiori, 28, 26022 Castelverde CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-marie-castelverde
- **sito:** https://bedandbreakfastmarie.com/
- **Google Maps:** https://maps.google.com/?cid=4342391654366170028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-marie-castelverde.it.html

### 21. Affittacamere Nonna Maria
- **id:** `03959028-01a8-4e9e-8ce8-06daa8ae73b7`
- **source:** onboarding
- **slug:** `affittacamere-nonna-maria-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Selinunte, 48, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-nonna-maria-castelvetrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13475776364314724691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-nonna-maria-castelvetrano.it.html

### 22. Agrisicilia
- **id:** `4bd9a542-b43e-465b-a25a-d2d318f4f109`
- **source:** onboarding
- **slug:** `agrisicilia-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Leandro, Marinella di Selinunte, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrisicilia-castelvetrano
- **sito:** http://agrisicilia.it/
- **Google Maps:** https://maps.google.com/?cid=9365692013174890648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrisicilia-castelvetrano.it.html

### 23. Althea Palace Hotel
- **id:** `6e10a75b-815b-4271-821e-7aad6e64e01c`
- **source:** onboarding
- **slug:** `althea-palace-hotel-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Caduti di Nassirya, snc, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/althea-palace-hotel-castelvetrano
- **sito:** http://www.altheapalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=18209057316053866203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/althea-palace-hotel-castelvetrano.it.html

### 24. B&B Il Tempio di Hera
- **id:** `b3a3236f-ecf5-4d73-b257-4684ab6e6003`
- **source:** onboarding
- **slug:** `b-b-il-tempio-di-hera-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** S.S. 115, C/Da Garraffo, 16, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tempio-di-hera-castelvetrano
- **sito:** http://www.iltempiodihera.com/
- **Google Maps:** https://maps.google.com/?cid=16314996133690476134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tempio-di-hera-castelvetrano.it.html

### 25. Baglio Eldama
- **id:** `a3c096ae-51b8-4405-8dee-2d00f9a575c7`
- **source:** onboarding
- **slug:** `baglio-eldama-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Ss115, contrada mortelluzzi, km 5.6, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-eldama-castelvetrano
- **sito:** http://www.baglioeldama.com/
- **Google Maps:** https://maps.google.com/?cid=15996064039606987347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-eldama-castelvetrano.it.html

### 26. Bed and Breakfast San Giovanni
- **id:** `6a19abc9-1cb5-47f4-a3d2-6e5a0048a45c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-san-giovanni-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via XXIV Maggio, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-san-giovanni-castelvetrano
- **sito:** http://www.bbsangiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=12164109065636749797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-san-giovanni-castelvetrano.it.html

### 27. Centro - Archimede Rooms
- **id:** `cbb863eb-f9c1-4daa-95ba-684f86d40f14`
- **source:** onboarding
- **slug:** `centro-archimede-rooms-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Ciullo D'Alcamo, 11, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-archimede-rooms-castelvetrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3402447356949678604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-archimede-rooms-castelvetrano.it.html

### 28. Fratelli Clemente
- **id:** `78e6a20b-16a0-4761-9f8e-ce20bb245d30`
- **source:** onboarding
- **slug:** `fratelli-clemente-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Milazzo, 55, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fratelli-clemente-castelvetrano
- **sito:** https://www.fratelliclemente.net/
- **Google Maps:** https://maps.google.com/?cid=15934952563254715840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fratelli-clemente-castelvetrano.it.html

### 29. Garibaldi beb
- **id:** `ae64285a-203b-4344-9466-2b053ad4805d`
- **source:** onboarding
- **slug:** `garibaldi-beb-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Giuseppe Garibaldi, 61, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garibaldi-beb-castelvetrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11508514047266427970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garibaldi-beb-castelvetrano.it.html

### 30. HOME DOLCE LUNA
- **id:** `5a21d4a9-5594-4fda-96bb-1d8fe70835b0`
- **source:** onboarding
- **slug:** `home-dolce-luna-castelvetrano`
- **città:** Castelvetrano
- **indirizzo:** Via Pietro Luna, 91022 Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-dolce-luna-castelvetrano
- **sito:** http://castelvetrano-selinunte.com.es/
- **Google Maps:** https://maps.google.com/?cid=15694464701350676621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-dolce-luna-castelvetrano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
