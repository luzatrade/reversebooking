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

## Batch 386 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. FAVIGNANA HOTEL Concept Holiday
- **id:** `a92d9984-4cc8-4ffa-a283-d099a8bbaa3b`
- **source:** onboarding
- **slug:** `favignana-hotel-concept-holiday-favignana`
- **città:** Favignana
- **indirizzo:** via circonvallazione, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/favignana-hotel-concept-holiday-favignana
- **sito:** http://www.favignanahotel.com/
- **Google Maps:** https://maps.google.com/?cid=13037019179243801355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/favignana-hotel-concept-holiday-favignana.it.html

### 2. Hotel Aegusa
- **id:** `7b397b62-deee-45ca-8228-4dff00530bb2`
- **source:** onboarding
- **slug:** `hotel-aegusa-favignana`
- **città:** Favignana
- **indirizzo:** Via Giuseppe Garibaldi, 11/17, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aegusa-favignana
- **sito:** http://www.aegusahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13085009117628809417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aegusa-favignana.it.html

### 3. Hotel Il Portico
- **id:** `5e8a3dca-424d-486f-bf5c-34dd87b11196`
- **source:** onboarding
- **slug:** `hotel-il-portico-favignana`
- **città:** Favignana
- **indirizzo:** Via Meucci, 3, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-portico-favignana
- **sito:** http://www.hotelilportico.it/
- **Google Maps:** https://maps.google.com/?cid=10347370028298946237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-portico-favignana.it.html

### 4. Hotel Tempo di Mare
- **id:** `1f405833-17ec-42c2-a810-1c4107876a3b`
- **source:** onboarding
- **slug:** `hotel-tempo-di-mare-favignana`
- **città:** Favignana
- **indirizzo:** Via Frascia, 6, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tempo-di-mare-favignana
- **sito:** http://www.hoteltempodimare.it/
- **Google Maps:** https://maps.google.com/?cid=8381356029179744014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tempo-di-mare-favignana.it.html

### 5. Il Corallo Rosso
- **id:** `e6829f6e-1c2a-4730-82d2-d4260cdfa064`
- **source:** onboarding
- **slug:** `il-corallo-rosso-favignana`
- **città:** Favignana
- **indirizzo:** Contrada Setteminne, Snc, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corallo-rosso-favignana
- **sito:** https://www.ilcorallorosso.it/
- **Google Maps:** https://maps.google.com/?cid=9842481615259612634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corallo-rosso-favignana.it.html

### 6. Il Mulino
- **id:** `d438aa39-1d53-431a-a4c9-2e60ab13b113`
- **source:** onboarding
- **slug:** `il-mulino-favignana`
- **città:** Favignana
- **indirizzo:** Via Alessandro Manzoni, 38, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-favignana
- **sito:** https://www.ilmulinofavignana.it/
- **Google Maps:** https://maps.google.com/?cid=16941349560027233012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-favignana.it.html

### 7. Insula Hotel
- **id:** `373b691c-742b-4194-afb8-3a356fb30c4a`
- **source:** onboarding
- **slug:** `insula-hotel-favignana`
- **città:** Favignana
- **indirizzo:** Via Daniele Manin, 2, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/insula-hotel-favignana
- **sito:** http://www.insulahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5864029116667412424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/insula-hotel-favignana.it.html

### 8. Isola del Miele Affitta camere
- **id:** `003b724d-b20b-4d96-9a5e-ba2b1d3d94a0`
- **source:** onboarding
- **slug:** `isola-del-miele-affitta-camere-favignana`
- **città:** Favignana
- **indirizzo:** Via Chiesella, 91010 Marettimo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isola-del-miele-affitta-camere-favignana
- **sito:** http://www.isoladelmiele.it/
- **Google Maps:** https://maps.google.com/?cid=15567232211939857633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isola-del-miele-affitta-camere-favignana.it.html

### 9. L'Oasi di Favignana
- **id:** `4cc66472-760b-4ae0-b055-cf2ff0e6b933`
- **source:** onboarding
- **slug:** `l-oasi-di-favignana-favignana`
- **città:** Favignana
- **indirizzo:** Via Vincenzo Fardella, 49, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-di-favignana-favignana
- **sito:** https://loasidifavignana.com/
- **Google Maps:** https://maps.google.com/?cid=3639241416068872009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-di-favignana-favignana.it.html

### 10. Mangia's Favignana Resort
- **id:** `a3bd2419-0e97-4af2-92d5-f521f6b2ccad`
- **source:** onboarding
- **slug:** `mangia-s-favignana-resort-favignana`
- **città:** Favignana
- **indirizzo:** Punta Fanfalo, Str. Costiera di Mezzogiorno, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mangia-s-favignana-resort-favignana
- **sito:** https://www.mangias.com/it/resort/mangias-favignana-resort-sicily?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=gbp
- **Google Maps:** https://maps.google.com/?cid=3973656110631085866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mangia-s-favignana-resort-favignana.it.html

### 11. Miramare Residence
- **id:** `ad4fe62b-0070-4c85-bd12-d1b14b052198`
- **source:** onboarding
- **slug:** `miramare-residence-favignana`
- **città:** Favignana
- **indirizzo:** Strada Provinciale Punta Sottile, 10, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramare-residence-favignana
- **sito:** http://www.miramareresidence.it/
- **Google Maps:** https://maps.google.com/?cid=537597111784342421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramare-residence-favignana.it.html

### 12. Bed&breakfast Mezzaluna
- **id:** `c81e1eb3-8759-40c6-a337-ff624a0c0c8b`
- **source:** onboarding
- **slug:** `bed-breakfast-mezzaluna-feletto`
- **città:** Feletto
- **indirizzo:** Via Gianni Micheletto, N.58, 10080 Feletto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mezzaluna-feletto
- **sito:** https://samanthastravelexperience.com/bed-amp-bredfast-mezzaluna-italy
- **Google Maps:** https://maps.google.com/?cid=15814276426239090291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mezzaluna-feletto.it.html

### 13. Lady Hamilton
- **id:** `cbcafce3-7cf6-4dfb-8076-f3935ddc5e53`
- **source:** onboarding
- **slug:** `lady-hamilton-feletto`
- **città:** Feletto
- **indirizzo:** Via Gianni Micheletto, 82 bis, 10080 Feletto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lady-hamilton-feletto
- **sito:** https://petrrecommends.eu/lady-hamilton-house-italy
- **Google Maps:** https://maps.google.com/?cid=6219773834838114724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lady-hamilton-feletto.it.html

### 14. Agriturimo La Dimora del Croccio
- **id:** `a267c4cc-7e2c-4fe9-af32-4f5c92f69f02`
- **source:** onboarding
- **slug:** `agriturimo-la-dimora-del-croccio-felitto`
- **città:** Felitto
- **indirizzo:** contrada Remolino, 84055 Felitto SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturimo-la-dimora-del-croccio-felitto
- **sito:** https://www.ladimoradelcroccio.it/
- **Google Maps:** https://maps.google.com/?cid=14684925629244649360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturimo-la-dimora-del-croccio-felitto.it.html

### 15. Agriturismo L'Occhiano
- **id:** `5a745fee-f859-4dde-96d2-b76d1cb68704`
- **source:** onboarding
- **slug:** `agriturismo-l-occhiano-felitto`
- **città:** Felitto
- **indirizzo:** Felitto, Difesa Lombi, 84055 Felitto SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-occhiano-felitto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2993055830605733501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-occhiano-felitto.it.html

### 16. Le Cammarose
- **id:** `8a30ab32-6ce1-4102-83e8-ff1bdc0f9b3f`
- **source:** onboarding
- **slug:** `le-cammarose-felitto`
- **città:** Felitto
- **indirizzo:** Contrada Cammarose, 84055 Felitto SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cammarose-felitto
- **sito:** http://lecammarose.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=14179979307268364213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cammarose-felitto.it.html

### 17. La Meizoun Blancho
- **id:** `6ed59179-38ed-46e7-84f6-e3c46f225c92`
- **source:** onboarding
- **slug:** `la-meizoun-blancho-fenestrelle`
- **città:** Fenestrelle
- **indirizzo:** Via Grange, 10, 10060 Fenestrelle TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meizoun-blancho-fenestrelle
- **sito:** https://lameizounblancho.top/
- **Google Maps:** https://maps.google.com/?cid=18432227917908977714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meizoun-blancho-fenestrelle.it.html

### 18. Pràcatinat Hotel & Restaurant
- **id:** `57b7130c-8c1c-47da-bd02-5f8e5e63b8b5`
- **source:** onboarding
- **slug:** `pracatinat-hotel-restaurant-fenestrelle`
- **città:** Fenestrelle
- **indirizzo:** Località Prà Catinat, 2, 10060 Fenestrelle TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pracatinat-hotel-restaurant-fenestrelle
- **sito:** https://www.pracatinathotel.it/
- **Google Maps:** https://maps.google.com/?cid=6635863268844614597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pracatinat-hotel-restaurant-fenestrelle.it.html

### 19. Agriturismo "Il Borgo"
- **id:** `c024be11-e489-4f60-8cc1-6fc42f2ec739`
- **source:** onboarding
- **slug:** `agriturismo-il-borgo-ferentillo`
- **città:** Ferentillo
- **indirizzo:** Vicolo Sant Anselmo, 1, 05034 Ferentillo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-borgo-ferentillo
- **sito:** https://ilborgoagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=10976853790219692149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-borgo-ferentillo.it.html

### 20. Guesthouse Runcini
- **id:** `bec2ae7d-d997-46ac-adca-fcf0de2df7e0`
- **source:** onboarding
- **slug:** `guesthouse-runcini-ferentillo`
- **città:** Ferentillo
- **indirizzo:** località Gabbio, Via Ugo la Malfa, 4, 05034 Ferentillo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-runcini-ferentillo
- **sito:** https://www.guesthouseruncini.com/
- **Google Maps:** https://maps.google.com/?cid=1841161496379385543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-runcini-ferentillo.it.html

### 21. Hotel Ristorante Bassetto
- **id:** `04d17ecb-4123-47c7-b5ca-ccc165abb610`
- **source:** onboarding
- **slug:** `hotel-ristorante-bassetto-ferentino`
- **città:** Ferentino
- **indirizzo:** Via Casilina, 74.600, 03013 Ferentino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bassetto-ferentino
- **sito:** http://www.hotelbassetto.it/
- **Google Maps:** https://maps.google.com/?cid=18004918124044847478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bassetto-ferentino.it.html

### 22. Il Colle Rentrooms
- **id:** `602013d2-a753-4fad-b927-12d650fd5872`
- **source:** onboarding
- **slug:** `il-colle-rentrooms-carpineto-romano`
- **città:** Ferentino
- **indirizzo:** Via pietralata, 03013 Ferentino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colle-rentrooms-carpineto-romano
- **sito:** http://il-colle-rentrooms.org.es/
- **Google Maps:** https://maps.google.com/?cid=18408389204741717486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colle-rentrooms-carpineto-romano.it.html

### 23. La Ginestra
- **id:** `851dabdf-c9f4-4672-9130-bdb0e15f899a`
- **source:** onboarding
- **slug:** `la-ginestra-ferla`
- **città:** Ferla
- **indirizzo:** Via Vittorio Emanuele, 96010 Ferla SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ginestra-ferla
- **sito:** https://ginestra.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=8828158745475570307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ginestra-ferla.it.html

### 24. Villaggio Agrituristico Campanio
- **id:** `4a2e7c4b-0acb-4bda-af11-dc94f9837b7b`
- **source:** onboarding
- **slug:** `villaggio-agrituristico-campanio-ferla`
- **città:** Ferla
- **indirizzo:** Contrada Campanio sn, 96010 Ferla SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-agrituristico-campanio-ferla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=998471995444111482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-agrituristico-campanio-ferla.it.html

### 25. Hotel Palmensis
- **id:** `84ba3e06-cd0d-4faa-889c-233c640b9f58`
- **source:** onboarding
- **slug:** `hotel-palmensis-fermo`
- **città:** Fermo
- **indirizzo:** Via della Stazione, 56, 63900 Fermo FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palmensis-fermo
- **sito:** https://www.palmensis.it/
- **Google Maps:** https://maps.google.com/?cid=11612378402852952309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palmensis-fermo.it.html

### 26. Podere Miray Agriturismo & Bottega
- **id:** `141336d7-3f92-4b60-a827-ae03718eb10d`
- **source:** onboarding
- **slug:** `podere-miray-agriturismo-bottega-fermo`
- **città:** Fermo
- **indirizzo:** SP35, 63900 Fermo FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-miray-agriturismo-bottega-fermo
- **sito:** http://www.poderemiray.it/
- **Google Maps:** https://maps.google.com/?cid=10993408642387254816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-miray-agriturismo-bottega-fermo.it.html

### 27. B&B I fiori di Malpensa
- **id:** `8957aa0e-6047-4062-b793-c8d755a46536`
- **source:** onboarding
- **slug:** `b-b-i-fiori-di-malpensa-ferno`
- **città:** Ferno
- **indirizzo:** Via Alcide De Gasperi, 7, 21010 Ferno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-fiori-di-malpensa-ferno
- **sito:** http://www.ifioridimalpensa.it/
- **Google Maps:** https://maps.google.com/?cid=9428313607137290684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-fiori-di-malpensa-ferno.it.html

### 28. B&B Il Gelsomino
- **id:** `d73f46c3-f630-40ee-87d6-4fcaf2444b08`
- **source:** onboarding
- **slug:** `b-b-il-gelsomino-bellinzago-novarese`
- **città:** Ferno
- **indirizzo:** Via Giuseppe Verdi, 9, 21010 Ferno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gelsomino-bellinzago-novarese
- **sito:** https://bb-il-gelsomino.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=18222448309614883480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gelsomino-bellinzago-novarese.it.html

### 29. Adelphi Bed & Breakfast
- **id:** `680dd85b-74c0-4232-b0aa-f3e8234f6d5a`
- **source:** onboarding
- **slug:** `adelphi-bed-breakfast-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Modena, 70, 44122 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adelphi-bed-breakfast-bagnolo-di-po
- **sito:** http://www.bbadelphi.it/
- **Google Maps:** https://maps.google.com/?cid=6633722368818995205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adelphi-bed-breakfast-bagnolo-di-po.it.html

### 30. Affittacamere Vallelunga - Ferrara
- **id:** `80fa519e-681e-4cc9-9165-2d06c2ed7130`
- **source:** onboarding
- **slug:** `affittacamere-vallelunga-ferrara-bagnolo-di-po`
- **città:** Ferrara
- **indirizzo:** Via Vallelunga, 10/A, 44123 Ferrara FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-vallelunga-ferrara-bagnolo-di-po
- **sito:** https://affittacamerevallelunga.it/
- **Google Maps:** https://maps.google.com/?cid=6332998911251393490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-vallelunga-ferrara-bagnolo-di-po.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
