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

## Batch 414 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa ai Fiori
- **id:** `a18d9614-4cb5-43ce-a6c1-6601c8cef856`
- **source:** onboarding
- **slug:** `hotel-villa-ai-fiori-aquileia`
- **città:** Grado
- **indirizzo:** Via Giovanni Papini, 4, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ai-fiori-aquileia
- **sito:** http://hotelaifiori.it/
- **Google Maps:** https://maps.google.com/?cid=5726397751626522666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ai-fiori-aquileia.it.html

### 2. Hotel Villa Bernt
- **id:** `37eb0dc7-b1af-4e10-b4be-efb08487482a`
- **source:** onboarding
- **slug:** `hotel-villa-bernt-aquileia`
- **città:** Grado
- **indirizzo:** Via C. Colombo, 5, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-bernt-aquileia
- **sito:** https://www.hotelvillabernt.com/
- **Google Maps:** https://maps.google.com/?cid=399980266702692510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-bernt-aquileia.it.html

### 3. Hotel Villa Erica
- **id:** `027c6db1-0788-4862-b533-521b132edb38`
- **source:** onboarding
- **slug:** `hotel-villa-erica-aquileia`
- **città:** Grado
- **indirizzo:** Viale Dante Alighieri, 69, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-erica-aquileia
- **sito:** http://www.hotelvillaerica.com/
- **Google Maps:** https://maps.google.com/?cid=17759776269303051446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-erica-aquileia.it.html

### 4. Le Palme
- **id:** `d27cbb0d-d61c-48c4-a90a-244f03819c43`
- **source:** onboarding
- **slug:** `le-palme-aquileia`
- **città:** Grado
- **indirizzo:** Viale del Sole, 35, 34073 Grado GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-palme-aquileia
- **sito:** https://www.hotellepalmegrado.it/
- **Google Maps:** https://maps.google.com/?cid=8237213090915445366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-palme-aquileia.it.html

### 5. B&B La Coccinella - Ecologico e Biologico CIN: IT096028C1LO23OMD8
- **id:** `63db04b9-9611-4840-b3ee-e1956b0dcb55`
- **source:** onboarding
- **slug:** `b-b-la-coccinella-ecologico-e-biologico-cin-it09-andrate`
- **città:** Graglia
- **indirizzo:** Casale Grippagli, 17, 13895 Graglia BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-coccinella-ecologico-e-biologico-cin-it09-andrate
- **sito:** http://www.cucinanatura.it/
- **Google Maps:** https://maps.google.com/?cid=18278979499370086501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-coccinella-ecologico-e-biologico-cin-it09-andrate.it.html

### 6. B&B del Lago
- **id:** `c37c60ac-2a5b-4bac-8a07-78b1f676a390`
- **source:** onboarding
- **slug:** `b-b-del-lago-anghiari`
- **città:** Gragnano
- **indirizzo:** Via della Ginestra, n. 14, 52037 Gragnano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-lago-anghiari
- **sito:** https://www.facebook.com/BEBDELLAGO/
- **Google Maps:** https://maps.google.com/?cid=5864001627250265117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-lago-anghiari.it.html

### 7. Hotel Parco
- **id:** `74ec56c4-e8e3-4eef-89d1-a46e9adbc456`
- **source:** onboarding
- **slug:** `hotel-parco-gragnano`
- **città:** Gragnano
- **indirizzo:** Strada Statale per Agerola, 366, 80054 Gragnano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-gragnano
- **sito:** http://www.hotel-parco.it/
- **Google Maps:** https://maps.google.com/?cid=8421709684978615328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-gragnano.it.html

### 8. Villa le Zagare Relais e SPA
- **id:** `7ae0c6a6-bc86-4ccb-83e2-a014cf9018bb`
- **source:** onboarding
- **slug:** `villa-le-zagare-relais-e-spa-gragnano`
- **città:** Gragnano
- **indirizzo:** Via Visitazione, 68, 80054 Gragnano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-zagare-relais-e-spa-gragnano
- **sito:** https://www.villalezagare.it/
- **Google Maps:** https://maps.google.com/?cid=7552315961321492707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-zagare-relais-e-spa-gragnano.it.html

### 9. Affittacamere Sestiere Santa Caterina
- **id:** `20b32bf9-48bb-4952-8b85-b64fde259ef6`
- **source:** onboarding
- **slug:** `affittacamere-sestiere-santa-caterina-grammichele`
- **città:** Grammichele
- **indirizzo:** Via Arturo Toscanini, 1, 95042 Grammichele CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-sestiere-santa-caterina-grammichele
- **sito:** http://www.sestieresantacaterina.it/
- **Google Maps:** https://maps.google.com/?cid=17402210590259552095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-sestiere-santa-caterina-grammichele.it.html

### 10. G&G Hotel
- **id:** `3f3f215b-44f0-4546-9247-87d687fea6e4`
- **source:** onboarding
- **slug:** `g-g-hotel-grammichele`
- **città:** Grammichele
- **indirizzo:** Viale Raffaele Failla, 90a, 95042 Grammichele CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/g-g-hotel-grammichele
- **sito:** https://gghotel.it/
- **Google Maps:** https://maps.google.com/?cid=17753698525807144802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/g-g-hotel-grammichele.it.html

### 11. Il Rustico
- **id:** `0af8f0e5-dd47-4afd-bd5d-cb5e5e81def9`
- **source:** onboarding
- **slug:** `il-rustico-grammichele`
- **città:** Grammichele
- **indirizzo:** Via Francesco Crispi 246, angolo piazza G.Attaguile 12, 95042 Grammichele CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rustico-grammichele
- **sito:** http://ilrusticogrammichele.com/
- **Google Maps:** https://maps.google.com/?cid=17559002481839670190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rustico-grammichele.it.html

### 12. La camera sul corso
- **id:** `0272f7c4-c9cc-4ce8-afcd-feaa81068f22`
- **source:** onboarding
- **slug:** `la-camera-sul-corso-grammichele`
- **città:** Grammichele
- **indirizzo:** Via Silvio Pellico, 435, 95042 Grammichele CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-camera-sul-corso-grammichele
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1929259802257674817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-camera-sul-corso-grammichele.it.html

### 13. Valle Verde Di Paolo E Maria Teresa Filia Snc
- **id:** `7b17b65c-45da-4336-b1cc-14445e53bdf3`
- **source:** onboarding
- **slug:** `valle-verde-di-paolo-e-maria-teresa-filia-snc-grammichele`
- **città:** Grammichele
- **indirizzo:** Via Falcone e Borsellino, 32, 95042 Grammichele CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valle-verde-di-paolo-e-maria-teresa-filia-snc-grammichele
- **sito:** https://www.valleverderistorante.it/
- **Google Maps:** https://maps.google.com/?cid=9156093650754076965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valle-verde-di-paolo-e-maria-teresa-filia-snc-grammichele.it.html

### 14. Bricc e Foss
- **id:** `eaf313e9-7eee-4b4c-ac3d-29bae21ff939`
- **source:** onboarding
- **slug:** `bricc-e-foss-alfiano-natta`
- **città:** Grana Monferrato
- **indirizzo:** Via Roma, 48, 14031 Grana Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bricc-e-foss-alfiano-natta
- **sito:** https://tripingguide.com/view-hotel?hotel=bricc-e-foss-italy
- **Google Maps:** https://maps.google.com/?cid=16213633717483110904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bricc-e-foss-alfiano-natta.it.html

### 15. Ciccilia B&B
- **id:** `aec24003-9679-4b4a-9405-94d14552aaa4`
- **source:** onboarding
- **slug:** `ciccilia-b-b-granarolo-dell-emilia`
- **città:** Granarolo dell'Emilia
- **indirizzo:** Via S. Marino, 13, 40057 Granarolo dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciccilia-b-b-granarolo-dell-emilia
- **sito:** http://www.ciccilia.it/
- **Google Maps:** https://maps.google.com/?cid=10535007334460237331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciccilia-b-b-granarolo-dell-emilia.it.html

### 16. Hotel ibis Como - Grandate
- **id:** `9d61776d-516b-4b58-a79d-86688c5ce16c`
- **source:** onboarding
- **slug:** `hotel-ibis-como-grandate-grandate`
- **città:** Grandate
- **indirizzo:** Via Tornese, 7, 22070 Grandate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ibis-como-grandate-grandate
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=5604&merchantid=seo-maps-IT-5604&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=10795339936993843176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ibis-como-grandate-grandate.it.html

### 17. Alcantara Gloria Rooms
- **id:** `8be25927-2fdd-4f50-bbb4-1126912131a9`
- **source:** onboarding
- **slug:** `alcantara-gloria-rooms-graniti`
- **città:** Graniti
- **indirizzo:** Via S. Basilio, 10, 98036 Graniti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alcantara-gloria-rooms-graniti
- **sito:** https://www.hotel-sicilia24.it/alcantara-gloria-rooms/
- **Google Maps:** https://maps.google.com/?cid=9430708575874094086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alcantara-gloria-rooms-graniti.it.html

### 18. Bed and Breakfast Alcantara Natura
- **id:** `7424bbc5-6b7a-44de-8d4f-18ebc6ca251b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-alcantara-natura-graniti`
- **città:** Graniti
- **indirizzo:** Contrada Cupparo, 10, 98036 Graniti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-alcantara-natura-graniti
- **sito:** https://www.alcantaranaturaresort.it/
- **Google Maps:** https://maps.google.com/?cid=382636329417958736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-alcantara-natura-graniti.it.html

### 19. Terralcantara la Casa delle Monache
- **id:** `0263e109-9ddb-4fbc-934e-83fecaf4c0eb`
- **source:** onboarding
- **slug:** `terralcantara-la-casa-delle-monache-castiglione-di-sicilia`
- **città:** Graniti
- **indirizzo:** Contrada Finaita, 98034 Graniti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terralcantara-la-casa-delle-monache-castiglione-di-sicilia
- **sito:** https://www.casadellemonache.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=5383592189564720858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terralcantara-la-casa-delle-monache-castiglione-di-sicilia.it.html

### 20. bed and breakfast cascina baraggione
- **id:** `47cebe73-93ee-4382-a8e4-f0763b0dae18`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cascina-baraggione-albano-vercellese`
- **città:** Granozzo con Monticello
- **indirizzo:** localita baraggione, 1, 28060 Granozzo con Monticello NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cascina-baraggione-albano-vercellese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17643358281031425735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cascina-baraggione-albano-vercellese.it.html

### 21. Hotel Novarello
- **id:** `f94f29a1-ac79-4c46-a147-39a950b6d42b`
- **source:** onboarding
- **slug:** `hotel-novarello-granozzo-con-monticello`
- **città:** Granozzo con Monticello
- **indirizzo:** Via Dante Graziosi, 3, 28060 Granozzo con Monticello NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-novarello-granozzo-con-monticello
- **sito:** https://www.novarellovillaggioazzurro.com/
- **Google Maps:** https://maps.google.com/?cid=13949006490006216648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-novarello-granozzo-con-monticello.it.html

### 22. Villa Sarchi
- **id:** `3a204419-e0f4-4030-aaad-4c182bdedcdb`
- **source:** onboarding
- **slug:** `villa-sarchi-grantola`
- **città:** Grantola
- **indirizzo:** Via S. Francesco, 1, 21030 Grantola VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sarchi-grantola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16561411493011884214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sarchi-grantola.it.html

### 23. B&B A Due Passi - hotel Bed and Breakfast e Affitta camere
- **id:** `3e2e17b2-e870-4246-8808-5c3b04d3c807`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-hotel-bed-and-breakfast-e-affitt-grassano`
- **città:** Grassano
- **indirizzo:** Vicolo II Forno, 15, 75014 Grassano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-hotel-bed-and-breakfast-e-affitt-grassano
- **sito:** https://www.paginegialle.it/a-due-passi-bed-and-breakfast-grassano-mt
- **Google Maps:** https://maps.google.com/?cid=15577874825292761886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-hotel-bed-and-breakfast-e-affitt-grassano.it.html

### 24. B&B Vigna del Duca
- **id:** `95d64f25-a4a3-4b9f-b044-1e21891a2391`
- **source:** onboarding
- **slug:** `b-b-vigna-del-duca-grassano`
- **città:** Grassano
- **indirizzo:** Vicolo II Forno, 6, 75014 Grassano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vigna-del-duca-grassano
- **sito:** https://www.vignadelduca.com/
- **Google Maps:** https://maps.google.com/?cid=11817018686401635658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vigna-del-duca-grassano.it.html

### 25. Dar Dhiafa
- **id:** `8dc61d08-41c0-4e32-86b5-981e7b08991f`
- **source:** onboarding
- **slug:** `dar-dhiafa-grassano`
- **città:** Grassano
- **indirizzo:** Vicolo II Capo le Grotte, 13, 75014 Grassano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dar-dhiafa-grassano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10630288546299989127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dar-dhiafa-grassano.it.html

### 26. B&B Orio Affittacamere Foresteria Lombarda
- **id:** `b8578a25-f85c-4b14-b2e8-5b1cb3ed59d4`
- **source:** onboarding
- **slug:** `b-b-orio-affittacamere-foresteria-lombarda-grassobbio`
- **città:** Grassobbio
- **indirizzo:** Via Ferdinando Magellano, 24050 Grassobbio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-orio-affittacamere-foresteria-lombarda-grassobbio
- **sito:** https://foresterialombarda.com/
- **Google Maps:** https://maps.google.com/?cid=18205639149778889279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-orio-affittacamere-foresteria-lombarda-grassobbio.it.html

### 27. Guesthouse La Rocca
- **id:** `930dbaff-2f7a-4bdf-9b04-ea8bcafddf82`
- **source:** onboarding
- **slug:** `guesthouse-la-rocca-grassobbio`
- **città:** Grassobbio
- **indirizzo:** Via Azzano S. Paolo, 47A, 24050 Grassobbio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-la-rocca-grassobbio
- **sito:** http://www.guesthouselarocca.com/
- **Google Maps:** https://maps.google.com/?cid=16381736869139513819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-la-rocca-grassobbio.it.html

### 28. Il Caravaggio Guest House
- **id:** `37c422f4-1285-4b72-80d5-079d2e2aee31`
- **source:** onboarding
- **slug:** `il-caravaggio-guest-house-grassobbio`
- **città:** Grassobbio
- **indirizzo:** Vicolo Giuseppe Garibaldi, 4, 24050 Grassobbio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-caravaggio-guest-house-grassobbio
- **sito:** https://ilcaravaggioguesthouse.top/
- **Google Maps:** https://maps.google.com/?cid=2520314974893672931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-caravaggio-guest-house-grassobbio.it.html

### 29. Isabel BGY House airport
- **id:** `1124ed70-db49-4c0c-8e18-36f95c669c24`
- **source:** onboarding
- **slug:** `isabel-bgy-house-airport-grassobbio`
- **città:** Grassobbio
- **indirizzo:** Via Lombardia, 11, 24050 Grassobbio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isabel-bgy-house-airport-grassobbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17431067591405812763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isabel-bgy-house-airport-grassobbio.it.html

### 30. Winter Garden Hotel
- **id:** `b5c3812c-7c17-490e-ad33-beef5686f407`
- **source:** onboarding
- **slug:** `winter-garden-hotel-grassobbio`
- **città:** Grassobbio
- **indirizzo:** Via Padergnone, 52, 24050 Grassobbio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/winter-garden-hotel-grassobbio
- **sito:** https://www.wintergarden-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=8907648058006301593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/winter-garden-hotel-grassobbio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
