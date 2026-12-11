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

## Batch 446 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B CasanonniBorgoAngeli
- **id:** `ad151cb4-167c-43b6-b315-57f7a6d7bc52`
- **source:** onboarding
- **slug:** `b-b-casanonniborgoangeli-mantova`
- **città:** Mantova
- **indirizzo:** Via Ferdinando Negri, 5/7, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casanonniborgoangeli-mantova
- **sito:** https://whatsupmantova.it/bed-and-breakfast
- **Google Maps:** https://maps.google.com/?cid=10919324063373513837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casanonniborgoangeli-mantova.it.html

### 2. Ca' degli Uberti Palace Hotel
- **id:** `94b55fc3-5cb6-4a91-94b3-bf68a92a8cca`
- **source:** onboarding
- **slug:** `ca-degli-uberti-palace-hotel-mantova`
- **città:** Mantova
- **indirizzo:** Piazza Sordello, 13, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-degli-uberti-palace-hotel-mantova
- **sito:** https://mantegnahotels.com/ca-uberti-palace-hotel/
- **Google Maps:** https://maps.google.com/?cid=13163827054689075399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-degli-uberti-palace-hotel-mantova.it.html

### 3. Foresteria Casa del Teatro
- **id:** `37e28169-e51f-45c5-9290-0224ab8d3ba3`
- **source:** onboarding
- **slug:** `foresteria-casa-del-teatro-mantova`
- **città:** Mantova
- **indirizzo:** Piazza Teofilo Folengo, 3, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-casa-del-teatro-mantova
- **sito:** http://www.bebcasadelteatromantova.it/
- **Google Maps:** https://maps.google.com/?cid=8965767073913490473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-casa-del-teatro-mantova.it.html

### 4. Hotel dei Gonzaga
- **id:** `7013dc3b-1511-4007-b97f-8e99e26309ea`
- **source:** onboarding
- **slug:** `hotel-dei-gonzaga-mantova`
- **città:** Mantova
- **indirizzo:** Piazza Sordello, 52, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-gonzaga-mantova
- **sito:** https://mantegnahotels.com/hotel-dei-gonzaga/
- **Google Maps:** https://maps.google.com/?cid=17774970038971598963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-gonzaga-mantova.it.html

### 5. Hotel Italia
- **id:** `ffdb4e48-46af-4272-9e14-6a80a14d7472`
- **source:** onboarding
- **slug:** `hotel-italia-mantova`
- **città:** Mantova
- **indirizzo:** Piazza Felice Cavallotti, 8, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-mantova
- **sito:** http://www.hotelitaliamantova.com/
- **Google Maps:** https://maps.google.com/?cid=9850536774765563739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-mantova.it.html

### 6. Hotel La Favorita
- **id:** `5a65a262-0ed2-4bc7-825c-45893cdbb04b`
- **source:** onboarding
- **slug:** `hotel-la-favorita-mantova`
- **città:** Mantova
- **indirizzo:** Via S, Via Salvatore Cognetti de Martiis, 1, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-favorita-mantova
- **sito:** http://www.hotellafavorita.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=13964093173899972301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-favorita-mantova.it.html

### 7. Hotel Mantegna Stazione
- **id:** `baa9022e-797c-4706-9cc6-cecb396edf51`
- **source:** onboarding
- **slug:** `hotel-mantegna-stazione-mantova`
- **città:** Mantova
- **indirizzo:** Piazza Don Eugenio Leoni, 25/27, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mantegna-stazione-mantova
- **sito:** https://mantegnahotels.com/hotel-mantegna-stazione/
- **Google Maps:** https://maps.google.com/?cid=6987901657812617241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mantegna-stazione-mantova.it.html

### 8. Residenza Gonzaga
- **id:** `90f209a9-6710-431b-b487-3d0a83deff86`
- **source:** onboarding
- **slug:** `residenza-gonzaga-mantova`
- **città:** Mantova
- **indirizzo:** Via S. Longino, 42, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-gonzaga-mantova
- **sito:** http://www.instagram.com/mantovaresidenze
- **Google Maps:** https://maps.google.com/?cid=2128096233602452869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-gonzaga-mantova.it.html

### 9. Residenze Mazzini
- **id:** `d657dad1-218a-4de8-b8e6-0f3b158bdd3a`
- **source:** onboarding
- **slug:** `residenze-mazzini-mantova`
- **città:** Mantova
- **indirizzo:** Via Giuseppe Mazzini, 16, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-mazzini-mantova
- **sito:** https://stayly.it/hoteles/residenze-mazzini-mantova
- **Google Maps:** https://maps.google.com/?cid=11723260801918988073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-mazzini-mantova.it.html

### 10. San Lorenzo Luxury Boutique
- **id:** `94c86bb3-22ba-4b9a-be90-a780de6ab496`
- **source:** onboarding
- **slug:** `san-lorenzo-luxury-boutique-mantova`
- **città:** Mantova
- **indirizzo:** Via Dottrina Cristiana, 2, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-lorenzo-luxury-boutique-mantova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4320621746507117611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-lorenzo-luxury-boutique-mantova.it.html

### 11. Villa Cittadella
- **id:** `befc837b-ad9e-4184-940e-419dc89c33b3`
- **source:** onboarding
- **slug:** `villa-cittadella-mantova`
- **città:** Mantova
- **indirizzo:** Via Santa Maria Nuova, 4, 46100 Mantova MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cittadella-mantova
- **sito:** https://www.instagram.com/villacittadella?igsh=cHJ0dGszbG9ldnhw
- **Google Maps:** https://maps.google.com/?cid=4914576537344686342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cittadella-mantova.it.html

### 12. Al Rol
- **id:** `48accc2d-4fe5-4057-a6e2-8668e7123d4c`
- **source:** onboarding
- **slug:** `al-rol-manzano`
- **città:** Manzano
- **indirizzo:** Via casali Fain Tomat 29, Via Soleschiano, 33044 Manzano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-rol-manzano
- **sito:** http://www.alrolmanzano.com/
- **Google Maps:** https://maps.google.com/?cid=12918188618807346857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-rol-manzano.it.html

### 13. Le Camere dell'Albero Bianco | Affittacamere con uso cucina e piscina a Manzano
- **id:** `b5cff2fb-5d93-4a59-8f68-a0e7aee45e16`
- **source:** onboarding
- **slug:** `le-camere-dell-albero-bianco-affittacamere-con-u-manzano`
- **città:** Manzano
- **indirizzo:** Via della Chiesa, 6, 33044 Manzano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-dell-albero-bianco-affittacamere-con-u-manzano
- **sito:** https://www.lecameredellalberobianco.it/
- **Google Maps:** https://maps.google.com/?cid=14080782847116427993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-dell-albero-bianco-affittacamere-con-u-manzano.it.html

### 14. Casacocò
- **id:** `7d837ba3-f76d-49d4-a1be-6d461451f631`
- **source:** onboarding
- **slug:** `casacoco-manziana`
- **città:** Manziana
- **indirizzo:** Via Fonte del Gatto, 00066 Manziana RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casacoco-manziana
- **sito:** https://www.casacoco.it/
- **Google Maps:** https://maps.google.com/?cid=17362730320393222853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casacoco-manziana.it.html

### 15. OAK country relax
- **id:** `3492acd0-dfb0-4a50-ada9-01a2e6a6e1a7`
- **source:** onboarding
- **slug:** `oak-country-relax-manziana`
- **città:** Manziana
- **indirizzo:** via degli scopeti, 1, 00066 Manziana RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oak-country-relax-manziana
- **sito:** http://www.silvafeconda.it/
- **Google Maps:** https://maps.google.com/?cid=3073057655461410496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oak-country-relax-manziana.it.html

### 16. Villa Clodia Relais Weddings
- **id:** `2fde0ce3-52f8-4255-9c92-f9b321e1c456`
- **source:** onboarding
- **slug:** `villa-clodia-relais-weddings-manziana`
- **città:** Manziana
- **indirizzo:** Via del Mattiolo, 3, 00066 Manziana RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-clodia-relais-weddings-manziana
- **sito:** http://www.villaclodia.com/
- **Google Maps:** https://maps.google.com/?cid=12397956183524019278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-clodia-relais-weddings-manziana.it.html

### 17. Hotel Ristorante Dei Pini
- **id:** `4a080013-1aae-4c14-8466-b95649520309`
- **source:** onboarding
- **slug:** `hotel-ristorante-dei-pini-mapello`
- **città:** Mapello
- **indirizzo:** Via Alcide De Gasperi, 47, 24030 Mapello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-dei-pini-mapello
- **sito:** https://www.hotelristorantedeipini.com/
- **Google Maps:** https://maps.google.com/?cid=17123534475957354045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-dei-pini-mapello.it.html

### 18. Motel Soigne'
- **id:** `1a58c4e2-bbab-46d9-9741-7769e6f24f41`
- **source:** onboarding
- **slug:** `motel-soigne-mapello`
- **città:** Mapello
- **indirizzo:** Via Dante Alighieri, 20, 24030 Mapello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-soigne-mapello
- **sito:** https://www.motelsoigne.it/
- **Google Maps:** https://maps.google.com/?cid=6353517307598776874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-soigne-mapello.it.html

### 19. Niji Hotel & Restaurant
- **id:** `3bbc6312-e3a4-49c5-99a4-def7d6cc20b9`
- **source:** onboarding
- **slug:** `niji-hotel-restaurant-mapello`
- **città:** Mapello
- **indirizzo:** Via Dante Alighieri, 22, 24030 Mapello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/niji-hotel-restaurant-mapello
- **sito:** https://nijisushi.it/
- **Google Maps:** https://maps.google.com/?cid=1810782956403111216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/niji-hotel-restaurant-mapello.it.html

### 20. Agriturismo Cascina Argentera
- **id:** `bd389785-be50-4436-af54-d137113bcd9d`
- **source:** onboarding
- **slug:** `agriturismo-cascina-argentera-mappano`
- **città:** Mappano
- **indirizzo:** Via Argentera, 35, 10079 Mappano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-argentera-mappano
- **sito:** http://www.cascinargentera.it/
- **Google Maps:** https://maps.google.com/?cid=10194286004777587936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-argentera-mappano.it.html

### 21. Hotel Vecchio Pavone
- **id:** `82b7f3bb-1e65-42d4-a089-1e0a664fb7b9`
- **source:** onboarding
- **slug:** `hotel-vecchio-pavone-mappano`
- **città:** Mappano
- **indirizzo:** Via Giacomo Leopardi, 1, 10079 Mappano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vecchio-pavone-mappano
- **sito:** http://hotel-vecchio-pavone.org.es/
- **Google Maps:** https://maps.google.com/?cid=18123984034240057562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vecchio-pavone-mappano.it.html

### 22. B&B Antas
- **id:** `36c0bf39-b161-4761-9f1c-3e668a1b922d`
- **source:** onboarding
- **slug:** `b-b-antas-mara`
- **città:** Mara
- **indirizzo:** Via Roma, 98, 07010 Mara SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antas-mara
- **sito:** https://antas.donhotel.net/
- **Google Maps:** https://maps.google.com/?cid=13302963168801644720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antas-mara.it.html

### 23. La casa dei Girasoli
- **id:** `41bf8a6a-43d3-4bf1-b9cb-5e7edc039329`
- **source:** onboarding
- **slug:** `la-casa-dei-girasoli-burcei`
- **città:** Maracalagonis
- **indirizzo:** Via Nazionale, 159, 09069 Maracalagonis CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-girasoli-burcei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4276044059523572881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-girasoli-burcei.it.html

### 24. JO Hotel Wellness & Spa
- **id:** `b2e0d00c-ba4e-462a-b50a-ee12d9800ce2`
- **source:** onboarding
- **slug:** `jo-hotel-wellness-spa-marano-lagunare`
- **città:** Marano Lagunare
- **indirizzo:** Via Udine, 7/9, 33050 Marano Lagunare UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jo-hotel-wellness-spa-marano-lagunare
- **sito:** https://www.johotel.it/
- **Google Maps:** https://maps.google.com/?cid=9946732467003149368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jo-hotel-wellness-spa-marano-lagunare.it.html

### 25. B&B Villacristiano
- **id:** `4d856513-5870-4f40-be0a-352614eef20b`
- **source:** onboarding
- **slug:** `b-b-villacristiano-marano-marchesato`
- **città:** Marano Marchesato
- **indirizzo:** Via A. de Gasperi, 32b, 87040 Marano Marchesato CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villacristiano-marano-marchesato
- **sito:** https://bb-villacristiano.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=1348378392332913391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villacristiano-marano-marchesato.it.html

### 26. Villa Maria B&B
- **id:** `d1263b57-e035-475a-ab49-6c249613b033`
- **source:** onboarding
- **slug:** `villa-maria-b-b-marano-principato`
- **città:** Marano Principato
- **indirizzo:** Via Alessandro Volta, 4, 87040 Marano Principato CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-b-b-marano-principato
- **sito:** https://villamaria2.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=18038587244347741798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-b-b-marano-principato.it.html

### 27. Hotel Spa Villa del Mare
- **id:** `1c8eda46-ea2f-4453-9332-145a1041e5bf`
- **source:** onboarding
- **slug:** `hotel-spa-villa-del-mare-acquafredda`
- **città:** Maratea
- **indirizzo:** Via Acquafredda, SS 18 Tirrena Inferiore, 7, 85046 Maratea PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spa-villa-del-mare-acquafredda
- **sito:** https://www.libbanibeachclub.com/
- **Google Maps:** https://maps.google.com/?cid=13010052123056067449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spa-villa-del-mare-acquafredda.it.html

### 28. Agriturismo Corte Palazzo
- **id:** `353e499b-f63e-4e4f-99bd-8b26dcfe1551`
- **source:** onboarding
- **slug:** `agriturismo-corte-palazzo-marcaria`
- **città:** Marcaria
- **indirizzo:** Str. Mosio, 14, 46010 Marcaria MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-palazzo-marcaria
- **sito:** http://agriturismo-corte-palazzo.org.es/
- **Google Maps:** https://maps.google.com/?cid=6588994005663446909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-palazzo-marcaria.it.html

### 29. B&B Casazze Dream
- **id:** `cbbaca52-cecc-4c47-b55d-da2508db7282`
- **source:** onboarding
- **slug:** `b-b-casazze-dream-marcaria`
- **città:** Marcaria
- **indirizzo:** Str. Casazze, 29, 46010 Marcaria MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casazze-dream-marcaria
- **sito:** http://www.bbcasazzedream.it/
- **Google Maps:** https://maps.google.com/?cid=12207674602792353834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casazze-dream-marcaria.it.html

### 30. The Life Hotel
- **id:** `6fa830fa-dc3f-4e63-b4bb-f99b7436a8b3`
- **source:** onboarding
- **slug:** `the-life-hotel-marcellina`
- **città:** Marcellina
- **indirizzo:** Via S. Polo dei Cavalieri, 00010 Marcellina RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-life-hotel-marcellina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11501683738757326435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-life-hotel-marcellina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
