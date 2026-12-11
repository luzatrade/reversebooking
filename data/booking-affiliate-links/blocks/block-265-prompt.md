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

## Batch 265 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Schwarzer Adler
- **id:** `5536c183-37e1-4f22-acab-47aaf5140589`
- **source:** onboarding
- **slug:** `hotel-schwarzer-adler-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Piazza Città, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-schwarzer-adler-campo-di-trens-freienfeld
- **sito:** http://www.schwarzer-adler.it/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness&utm_term=hotel
- **Google Maps:** https://maps.google.com/?cid=12109589529620535642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-schwarzer-adler-campo-di-trens-freienfeld.it.html

### 2. Hotel Sonnenheim
- **id:** `423b6fba-e3fa-4798-80ce-3fa504af19e7`
- **source:** onboarding
- **slug:** `hotel-sonnenheim-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Flaines, 203, 39049 Prati BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sonnenheim-campo-di-trens-freienfeld
- **sito:** http://www.hotel-sonnenheim.it/
- **Google Maps:** https://maps.google.com/?cid=2998693151915520499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sonnenheim-campo-di-trens-freienfeld.it.html

### 3. Hotel Tonnerhof
- **id:** `b7f0aceb-bf8d-40cc-a0ee-1d0b05fea8a2`
- **source:** onboarding
- **slug:** `hotel-tonnerhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Frazione Telves Sopra, 12, 39040 Telves di Sopra BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tonnerhof-campo-di-trens-freienfeld
- **sito:** https://www.tonnerhof.com/albergo-vipiteno-racines.php
- **Google Maps:** https://maps.google.com/?cid=16789834391182223367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tonnerhof-campo-di-trens-freienfeld.it.html

### 4. Hotel Wieser
- **id:** `80f5165a-e074-4525-9ef2-f0fedea5da6f`
- **source:** onboarding
- **slug:** `hotel-wieser-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Frazione Stilfes, 55, 39040 Campo di Trens BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-wieser-campo-di-trens-freienfeld
- **sito:** http://www.hotel-wieser.it/
- **Google Maps:** https://maps.google.com/?cid=5166532474806431278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-wieser-campo-di-trens-freienfeld.it.html

### 5. Leitenhof
- **id:** `0fe9737b-6302-487b-8d92-45141bc85c0b`
- **source:** onboarding
- **slug:** `leitenhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Afens 279/A, 39049 Val di Vizze BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leitenhof-campo-di-trens-freienfeld
- **sito:** http://www.leitenhof.it/
- **Google Maps:** https://maps.google.com/?cid=2944383656196842977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leitenhof-campo-di-trens-freienfeld.it.html

### 6. Naturhotel Rainer
- **id:** `3cd4b35b-0ef3-4710-9489-41885602c698`
- **source:** onboarding
- **slug:** `naturhotel-rainer-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Jaufental, Mittertal 48, 39040 Racines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naturhotel-rainer-campo-di-trens-freienfeld
- **sito:** http://www.hotel-rainer.it/
- **Google Maps:** https://maps.google.com/?cid=10420253020367709674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naturhotel-rainer-campo-di-trens-freienfeld.it.html

### 7. Pension Wiesenhof
- **id:** `27d2505e-a9b2-42cb-9f71-209dfcb6eb8e`
- **source:** onboarding
- **slug:** `pension-wiesenhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Località Fuldres, 23, 39040 Fuldres BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-wiesenhof-campo-di-trens-freienfeld
- **sito:** http://www.pension-wiesenhof.it/
- **Google Maps:** https://maps.google.com/?cid=1182101415916197857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-wiesenhof-campo-di-trens-freienfeld.it.html

### 8. Romantik Hotel & Restaurant Stafler
- **id:** `8df08ed5-36be-4afd-8c97-7909e9281e77`
- **source:** onboarding
- **slug:** `romantik-hotel-restaurant-stafler-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Mules, 10, 39040 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romantik-hotel-restaurant-stafler-campo-di-trens-freienfeld
- **sito:** http://www.stafler.com/?utm_source=google&utm_medium=gmb&utm_campaign=gmb_standort
- **Google Maps:** https://maps.google.com/?cid=12343529097946421477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romantik-hotel-restaurant-stafler-campo-di-trens-freienfeld.it.html

### 9. Sporthotel Zoll
- **id:** `0a29f166-491d-4226-ab8d-2f13bdd67d77`
- **source:** onboarding
- **slug:** `sporthotel-zoll-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Brennero, 48/a, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporthotel-zoll-campo-di-trens-freienfeld
- **sito:** https://www.sporthotel-zoll.com/
- **Google Maps:** https://maps.google.com/?cid=13762903462535677708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporthotel-zoll-campo-di-trens-freienfeld.it.html

### 10. Wirtshaus & Hotel Lener
- **id:** `ee0d509b-ed1c-4b71-8f8c-d1191354cdc9`
- **source:** onboarding
- **slug:** `wirtshaus-hotel-lener-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Blieger, 2, 39040 Campo di Trens BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wirtshaus-hotel-lener-campo-di-trens-freienfeld
- **sito:** http://www.lener.it/
- **Google Maps:** https://maps.google.com/?cid=9414445686042113332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wirtshaus-hotel-lener-campo-di-trens-freienfeld.it.html

### 11. Agriturismo Gli Orti di Bertin : Camping e B&B e Centro Eventi in Liguria
- **id:** `6abf2620-9da8-4e11-871b-aeb918b66292`
- **source:** onboarding
- **slug:** `agriturismo-gli-orti-di-bertin-camping-e-b-b-e-c-campo-ligure`
- **città:** Campo Ligure
- **indirizzo:** Via Valle Ponzema, 175, 16013 Campo Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gli-orti-di-bertin-camping-e-b-b-e-c-campo-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11491894722128864466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gli-orti-di-bertin-camping-e-b-b-e-c-campo-ligure.it.html

### 12. La Buscarella
- **id:** `04ce6839-c594-45fd-93fc-bc489b3f5f4a`
- **source:** onboarding
- **slug:** `la-buscarella-campo-ligure`
- **città:** Campo Ligure
- **indirizzo:** Via Pian del Rosso, 23, 16013 Campo Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-buscarella-campo-ligure
- **sito:** https://www.labuscarella.it/
- **Google Maps:** https://maps.google.com/?cid=12805445063843134721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-buscarella-campo-ligure.it.html

### 13. Nonno Toni
- **id:** `f9914e36-06c6-4002-9fb5-f7f6c15a9693`
- **source:** onboarding
- **slug:** `nonno-toni-campo-ligure`
- **città:** Campo Ligure
- **indirizzo:** Via della Giustizia, 8, 16013 Campo Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonno-toni-campo-ligure
- **sito:** http://www.nonnotoni.it/
- **Google Maps:** https://maps.google.com/?cid=8276951763674752569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonno-toni-campo-ligure.it.html

### 14. Rifugio Nido del Biancone
- **id:** `a1903137-591b-4b5d-8030-2cb335284032`
- **source:** onboarding
- **slug:** `rifugio-nido-del-biancone-campo-ligure`
- **città:** Campo Ligure
- **indirizzo:** SP165, 15060 Capanne di Marcarolo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-nido-del-biancone-campo-ligure
- **sito:** https://www.ghiovini.it/nido-del-biancone/
- **Google Maps:** https://maps.google.com/?cid=806248708282900898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-nido-del-biancone-campo-ligure.it.html

### 15. Turchino
- **id:** `a013018d-6a5f-400f-b480-8fc5b45c5f52`
- **source:** onboarding
- **slug:** `turchino-campo-ligure`
- **città:** Campo Ligure
- **indirizzo:** Via Isola Giugno, n°109, 16013 Campo Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turchino-campo-ligure
- **sito:** http://www.hotelturchino.com/
- **Google Maps:** https://maps.google.com/?cid=7482993970327055657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turchino-campo-ligure.it.html

### 16. Club Hotel Marina 2
- **id:** `41ae9232-94d7-416f-86af-ae3c4391f40d`
- **source:** onboarding
- **slug:** `club-hotel-marina-2-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Traversa di Via Segagnana, 245, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-hotel-marina-2-campo-nell-elba
- **sito:** https://www.hotelmarina2.it/
- **Google Maps:** https://maps.google.com/?cid=15785763088085674119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-hotel-marina-2-campo-nell-elba.it.html

### 17. Eco Hotel Montemerlo
- **id:** `32074587-0c58-4bd4-a917-49083466d767`
- **source:** onboarding
- **slug:** `eco-hotel-montemerlo-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via del Canaletto, 240, 57034 Fetovaia LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-hotel-montemerlo-campo-nell-elba
- **sito:** http://www.hotelfetovaia.it/
- **Google Maps:** https://maps.google.com/?cid=14115843556146879917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-hotel-montemerlo-campo-nell-elba.it.html

### 18. Elba Vibe Smart Hotel
- **id:** `9e244419-7ce1-4aed-ae40-396aa28e2682`
- **source:** onboarding
- **slug:** `elba-vibe-smart-hotel-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via per Portoferraio, 2978, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elba-vibe-smart-hotel-campo-nell-elba
- **sito:** https://www.elbavibe.it/
- **Google Maps:** https://maps.google.com/?cid=17036894024120181491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elba-vibe-smart-hotel-campo-nell-elba.it.html

### 19. Hotel Anna
- **id:** `04eed7ec-73fd-4dd4-a63d-12b6b560b721`
- **source:** onboarding
- **slug:** `hotel-anna-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** via del canaletto, località Fetovaia, 215/c, 57034 Fetovaia LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-anna-campo-nell-elba
- **sito:** http://www.hotelannaisoladelba.it/
- **Google Maps:** https://maps.google.com/?cid=74050474788442707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-anna-campo-nell-elba.it.html

### 20. Hotel b&b La Conchiglia
- **id:** `e80593f5-8798-43ef-99b2-5132b5416d7e`
- **source:** onboarding
- **slug:** `hotel-b-b-la-conchiglia-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Loc. Cavoli, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-la-conchiglia-campo-nell-elba
- **sito:** http://www.laconchigliacavoli.it/
- **Google Maps:** https://maps.google.com/?cid=6353779024736877328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-la-conchiglia-campo-nell-elba.it.html

### 21. Hotel da Fine
- **id:** `c3341e1b-e79e-4aaa-a938-835fbd566896`
- **source:** onboarding
- **slug:** `hotel-da-fine-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via Vallebuia, 4, 57034 Seccheto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-fine-campo-nell-elba
- **sito:** http://www.hoteldafine.it/
- **Google Maps:** https://maps.google.com/?cid=3987951530990509578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-fine-campo-nell-elba.it.html

### 22. Hotel Eden Park
- **id:** `e01d6551-815d-4978-a14f-c1a2e2ce113b`
- **source:** onboarding
- **slug:** `hotel-eden-park-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via Pian di Mezzo, 917, 57034 Marina di Campo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-park-campo-nell-elba
- **sito:** https://booking.passepartout.cloud/booking?oidPortale=23911&lingua=it
- **Google Maps:** https://maps.google.com/?cid=13506949334962323750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-park-campo-nell-elba.it.html

### 23. HOTEL GALLI - WELLNESS & SPA
- **id:** `448b4bba-bef0-41ae-aabf-6370bfc5b26f`
- **source:** onboarding
- **slug:** `hotel-galli-wellness-spa-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via Fetovaia, 115, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galli-wellness-spa-campo-nell-elba
- **sito:** http://www.hotelgalli.it/
- **Google Maps:** https://maps.google.com/?cid=18233872442155504424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galli-wellness-spa-campo-nell-elba.it.html

### 24. Hotel la Stella
- **id:** `9a4af892-bb9b-4b5f-a2ba-b83cdb73fec4`
- **source:** onboarding
- **slug:** `hotel-la-stella-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via della Costa, 6639, 57034 Seccheto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-stella-campo-nell-elba
- **sito:** http://www.hotellastella.it/
- **Google Maps:** https://maps.google.com/?cid=5181511022121255122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-stella-campo-nell-elba.it.html

### 25. Hotel Lilly
- **id:** `bcf5670e-4a44-44da-b15e-01e559b0ef98`
- **source:** onboarding
- **slug:** `hotel-lilly-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Viale degli Etruschi, 333, 57034 Marina di Campo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lilly-campo-nell-elba
- **sito:** http://www.lillyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=18445392205944116137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lilly-campo-nell-elba.it.html

### 26. Hotel Lo Scirocco
- **id:** `a0db12fa-6a3d-432f-99b6-1a83ba7cc673`
- **source:** onboarding
- **slug:** `hotel-lo-scirocco-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via Fetovaia, 84, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lo-scirocco-campo-nell-elba
- **sito:** http://www.hotellosciroccoisoladelba.it/
- **Google Maps:** https://maps.google.com/?cid=14872636886616963324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lo-scirocco-campo-nell-elba.it.html

### 27. Hotel Mirage - Marina di Campo
- **id:** `b450a270-7d31-4b69-b7a2-6294f49c3df9`
- **source:** onboarding
- **slug:** `hotel-mirage-marina-di-campo-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Viale degli Etruschi, 405, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirage-marina-di-campo-campo-nell-elba
- **sito:** https://www.hotelmirage.com/
- **Google Maps:** https://maps.google.com/?cid=17101370226804491950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirage-marina-di-campo-campo-nell-elba.it.html

### 28. Hotel Santa Caterina - Isola d'Elba
- **id:** `563e7074-8de5-43fe-99e1-e3d17b8872b6`
- **source:** onboarding
- **slug:** `hotel-santa-caterina-isola-d-elba-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Viale Elba, 85, 57034 Marina di Campo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-caterina-isola-d-elba-campo-nell-elba
- **sito:** https://www.hotelsantacaterinaelba.it/
- **Google Maps:** https://maps.google.com/?cid=12037491679575430353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-caterina-isola-d-elba-campo-nell-elba.it.html

### 29. Hotel Sardi
- **id:** `0ce31934-92c8-4290-9710-813f4fb38e80`
- **source:** onboarding
- **slug:** `hotel-sardi-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via del Maestrale, 1, 57030 Pomonte LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sardi-campo-nell-elba
- **sito:** http://www.hotelsardi.it/
- **Google Maps:** https://maps.google.com/?cid=9407674151256159643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sardi-campo-nell-elba.it.html

### 30. Hotel Villa Etrusca
- **id:** `65275e7a-1232-4d65-a3d1-afe8ee6e56d7`
- **source:** onboarding
- **slug:** `hotel-villa-etrusca-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Viale degli Etruschi, 283, 57034 Campo nell'Elba LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-etrusca-campo-nell-elba
- **sito:** http://www.hotelvillaetrusca.it/
- **Google Maps:** https://maps.google.com/?cid=10893381775889481217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-etrusca-campo-nell-elba.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
