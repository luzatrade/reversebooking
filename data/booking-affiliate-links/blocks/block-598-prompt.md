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

## Batch 598 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast Castello di Strambinello
- **id:** `2e157724-ed42-40d9-8a99-02671b2addce`
- **source:** onboarding
- **slug:** `bed-and-breakfast-castello-di-strambinello-strambinello`
- **città:** Strambinello
- **indirizzo:** Via Castello, 1, 10010 Strambinello TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-castello-di-strambinello-strambinello
- **sito:** http://www.castellodistrambinello.com/
- **Google Maps:** https://maps.google.com/?cid=9995841437787658004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-castello-di-strambinello-strambinello.it.html

### 2. Al Camucin
- **id:** `cdaef285-c7d3-4b55-a17a-faafe58a2b34`
- **source:** onboarding
- **slug:** `al-camucin-strembo`
- **città:** Strembo
- **indirizzo:** Via Fantoma, 22, 38080 Strembo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-camucin-strembo
- **sito:** https://www.instagram.com/al_camucin?igsh=MWJneHZseXRrczUycA==
- **Google Maps:** https://maps.google.com/?cid=10220962916731174749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-camucin-strembo.it.html

### 3. Aparthotel Strembo
- **id:** `a1e822bc-957d-4c9a-b517-a6c001f8bda5`
- **source:** onboarding
- **slug:** `aparthotel-strembo-strembo`
- **città:** Strembo
- **indirizzo:** Via Fantoma, 10, 38080 Strembo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-strembo-strembo
- **sito:** https://www.aparthotelstrembo.it/
- **Google Maps:** https://maps.google.com/?cid=9875558325359063820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-strembo-strembo.it.html

### 4. B&B Rendena Chalet
- **id:** `d1bbb7e3-9cb3-4685-bb04-2670b8e1ec58`
- **source:** onboarding
- **slug:** `b-b-rendena-chalet-strembo`
- **città:** Strembo
- **indirizzo:** Via Fantoma, 17, 38080 Strembo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rendena-chalet-strembo
- **sito:** http://www.bedandbreakfastpinzolo.it/
- **Google Maps:** https://maps.google.com/?cid=8823712383186972576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rendena-chalet-strembo.it.html

### 5. Affittacamere - B&B - Via Mazzini
- **id:** `70796e57-8f7e-4cbf-9bb8-6e1638994fb0`
- **source:** onboarding
- **slug:** `affittacamere-b-b-via-mazzini-stresa`
- **città:** Stresa
- **indirizzo:** Via Mazzini, 12, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-b-via-mazzini-stresa
- **sito:** http://www.via-mazzini.com/
- **Google Maps:** https://maps.google.com/?cid=810233131735830055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-b-via-mazzini-stresa.it.html

### 6. Boutique Hotel Stresa
- **id:** `7be0cf6f-dbbc-4340-b3e3-9533b0607980`
- **source:** onboarding
- **slug:** `boutique-hotel-stresa-stresa`
- **città:** Stresa
- **indirizzo:** Corso Umberto I, 21, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-stresa-stresa
- **sito:** https://www.boutiquehotelstresa.com/
- **Google Maps:** https://maps.google.com/?cid=15346728359864823125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-stresa-stresa.it.html

### 7. Fruit'n Joy
- **id:** `240c84ff-232d-48fc-8780-8200cdf18afb`
- **source:** onboarding
- **slug:** `fruit-n-joy-stresa`
- **città:** Stresa
- **indirizzo:** Via San Biagio, 2, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fruit-n-joy-stresa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5487774590047014480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fruit-n-joy-stresa.it.html

### 8. Grand Hotel Bristol
- **id:** `44f8e687-af77-403a-bf1f-85a42d8a091c`
- **source:** onboarding
- **slug:** `grand-hotel-bristol-stresa`
- **città:** Stresa
- **indirizzo:** Corso Umberto I, 73, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-bristol-stresa
- **sito:** https://zaccherahotels.com/grand-hotel-bristol/
- **Google Maps:** https://maps.google.com/?cid=1761087464327058147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-bristol-stresa.it.html

### 9. Hotel Astoria
- **id:** `60e26181-e982-4052-809d-97d1c275d2b9`
- **source:** onboarding
- **slug:** `hotel-astoria-stresa`
- **città:** Stresa
- **indirizzo:** Corso Umberto I, 31, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astoria-stresa
- **sito:** http://www.hotelastoriastresa.it/
- **Google Maps:** https://maps.google.com/?cid=10987551884380300368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astoria-stresa.it.html

### 10. Hotel Boston Stresa
- **id:** `aa66253d-4341-4eb8-ad3e-7c4e37dbacf5`
- **source:** onboarding
- **slug:** `hotel-boston-stresa-stresa`
- **città:** Stresa
- **indirizzo:** Via Duchessa di Genova, 13, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boston-stresa-stresa
- **sito:** http://www.hotelbostonstresa.com/
- **Google Maps:** https://maps.google.com/?cid=12270089180577128790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boston-stresa-stresa.it.html

### 11. Hotel Brisino
- **id:** `4e6e24c2-77ad-4a30-ba2a-2c4e43674ff2`
- **source:** onboarding
- **slug:** `hotel-brisino-stresa`
- **città:** Stresa
- **indirizzo:** Via per Magognino, 2, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brisino-stresa
- **sito:** http://www.hotelbrisino.com/
- **Google Maps:** https://maps.google.com/?cid=14076149266527717060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brisino-stresa.it.html

### 12. Hotel Della Torre
- **id:** `05267515-7d0c-4385-9b28-d31a1ec4c06f`
- **source:** onboarding
- **slug:** `hotel-della-torre-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 45, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-torre-stresa
- **sito:** https://www.gruppoabc.it/
- **Google Maps:** https://maps.google.com/?cid=10103525835788075888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-torre-stresa.it.html

### 13. Hotel Elena
- **id:** `0ebea85a-365c-43a2-b35a-118358213dd7`
- **source:** onboarding
- **slug:** `hotel-elena-stresa`
- **città:** Stresa
- **indirizzo:** Piazza Luigi Cadorna, 15, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elena-stresa
- **sito:** http://www.hotelelena.com/
- **Google Maps:** https://maps.google.com/?cid=4369739085426854442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elena-stresa.it.html

### 14. Hotel Flora
- **id:** `e04341f9-3d68-471b-9dc8-b2d63455aa55`
- **source:** onboarding
- **slug:** `hotel-flora-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 30, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-stresa
- **sito:** https://www.hotelflorastresa.com/
- **Google Maps:** https://maps.google.com/?cid=8951478924356994321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-stresa.it.html

### 15. Hotel La Fontana
- **id:** `44d7d3a1-8794-472c-a806-64a1e051388c`
- **source:** onboarding
- **slug:** `hotel-la-fontana-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 1, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fontana-stresa
- **sito:** http://www.lafontanahotel.com/
- **Google Maps:** https://maps.google.com/?cid=3976894535698113854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fontana-stresa.it.html

### 16. Hotel La Palma
- **id:** `4d176670-9c8d-42c7-a054-c8ace47523f7`
- **source:** onboarding
- **slug:** `hotel-la-palma-stresa`
- **città:** Stresa
- **indirizzo:** Corso Umberto I, 33, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-palma-stresa
- **sito:** http://www.hlapalma.it/
- **Google Maps:** https://maps.google.com/?cid=15248254157716915095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-palma-stresa.it.html

### 17. Hotel Luina
- **id:** `e3bedb96-fc14-4a79-8143-06f31b2e134c`
- **source:** onboarding
- **slug:** `hotel-luina-stresa`
- **città:** Stresa
- **indirizzo:** Via Giuseppe Garibaldi, 21, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luina-stresa
- **sito:** https://www.hotelluinastresa.it/
- **Google Maps:** https://maps.google.com/?cid=16205003941170226585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luina-stresa.it.html

### 18. Hotel Primavera
- **id:** `b6315941-fd1c-4eac-a78e-4bec2306420c`
- **source:** onboarding
- **slug:** `hotel-primavera-stresa`
- **città:** Stresa
- **indirizzo:** Via Cavour, 39, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-primavera-stresa
- **sito:** http://www.stresahotels.net/
- **Google Maps:** https://maps.google.com/?cid=5813901076543758963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-primavera-stresa.it.html

### 19. Hotel Royal Stresa
- **id:** `d9235712-bd28-431d-b5b5-084db057316d`
- **source:** onboarding
- **slug:** `hotel-royal-stresa-stresa`
- **città:** Stresa
- **indirizzo:** Viale Lido, 1, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-stresa-stresa
- **sito:** http://www.hotelroyalstresa.com/
- **Google Maps:** https://maps.google.com/?cid=17080857615722774328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-stresa-stresa.it.html

### 20. Hotiday Room Collection - Stresa
- **id:** `b7ef5806-2ae5-42e5-8a6e-22be7e68ceca`
- **source:** onboarding
- **slug:** `hotiday-room-collection-stresa-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 45, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotiday-room-collection-stresa-stresa
- **sito:** https://hotiday.com/hotels/hotiday-room-collection-stresa
- **Google Maps:** https://maps.google.com/?cid=8998344612316659846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotiday-room-collection-stresa-stresa.it.html

### 21. Nel giardino di Dafne
- **id:** `766f417f-8dcf-4aa0-ba9b-2a7c2c4c64b5`
- **source:** onboarding
- **slug:** `nel-giardino-di-dafne-brebbia`
- **città:** Stresa
- **indirizzo:** Via Santa Caterina, 35, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-giardino-di-dafne-brebbia
- **sito:** http://www.agriturismonelgiardinodidafne.com/
- **Google Maps:** https://maps.google.com/?cid=4346072047405459844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-giardino-di-dafne-brebbia.it.html

### 22. Regina Palace Hotel
- **id:** `9a405106-04e0-4bd3-ac76-0ca2cafd38db`
- **source:** onboarding
- **slug:** `regina-palace-hotel-stresa`
- **città:** Stresa
- **indirizzo:** Corso Umberto I, 29, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regina-palace-hotel-stresa
- **sito:** http://www.reginapalace.it/
- **Google Maps:** https://maps.google.com/?cid=15331478121296648666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regina-palace-hotel-stresa.it.html

### 23. SEMPIONE BOUTIQUE HOTEL
- **id:** `8badaa68-6baf-4160-86c1-4246edebdc8b`
- **source:** onboarding
- **slug:** `sempione-boutique-hotel-stresa`
- **città:** Stresa
- **indirizzo:** Corso Italia, 46, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sempione-boutique-hotel-stresa
- **sito:** https://www.sempioneboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7587838127038208008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sempione-boutique-hotel-stresa.it.html

### 24. Villa e Palazzo Aminta Hotel, Beauty & SPA
- **id:** `2eb070b6-8b70-4b4c-9b5d-75967ba53301`
- **source:** onboarding
- **slug:** `villa-e-palazzo-aminta-hotel-beauty-spa-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 123, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-e-palazzo-aminta-hotel-beauty-spa-stresa
- **sito:** https://www.villa-aminta.it/
- **Google Maps:** https://maps.google.com/?cid=8466384485542475927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-e-palazzo-aminta-hotel-beauty-spa-stresa.it.html

### 25. Villa Valesca
- **id:** `b63ab6a7-074a-4057-8685-477bb6b8113e`
- **source:** onboarding
- **slug:** `villa-valesca-stresa`
- **città:** Stresa
- **indirizzo:** Via Sempione Nord, 7, 28838 Stresa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-valesca-stresa
- **sito:** http://www.villavalesca.com/
- **Google Maps:** https://maps.google.com/?cid=2436830670575938426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-valesca-stresa.it.html

### 26. AZIENDA AGRITURISTICA IL CAMPASSO
- **id:** `e4523898-860c-4d30-bf71-a7c11acdd278`
- **source:** onboarding
- **slug:** `azienda-agrituristica-il-campasso-strevi`
- **città:** Strevi
- **indirizzo:** Regione Carpeneta, 21, 15019 Strevi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-il-campasso-strevi
- **sito:** http://www.ilcampasso.jimbo.com/
- **Google Maps:** https://maps.google.com/?cid=2799520330137392424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-il-campasso-strevi.it.html

### 27. B&B A Modo Mio
- **id:** `75820b4e-71cc-481d-b394-1d832637c661`
- **source:** onboarding
- **slug:** `b-b-a-modo-mio-strevi`
- **città:** Strevi
- **indirizzo:** Via, Regione Bagnario, 1, 15019 Strevi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-modo-mio-strevi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16824236034244383003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-modo-mio-strevi.it.html

### 28. Bed e Breakfast Il Girasole
- **id:** `584bcbc6-b0be-4f3b-b028-873a83467e52`
- **source:** onboarding
- **slug:** `bed-e-breakfast-il-girasole-strevi`
- **città:** Strevi
- **indirizzo:** Via Privata Oreste Berruti, 7, 15019 Strevi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-il-girasole-strevi
- **sito:** http://www.bedandrelaxilgirasole.it/
- **Google Maps:** https://maps.google.com/?cid=10751044748744245362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-il-girasole-strevi.it.html

### 29. Bed & Breakfast San Giacomo
- **id:** `09cf5449-f3ca-4ca8-8cb1-3e53c0762866`
- **source:** onboarding
- **slug:** `bed-breakfast-san-giacomo-stroncone`
- **città:** Stroncone
- **indirizzo:** Vocabolo Santa Lucia, 9, 05039 Stroncone TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-san-giacomo-stroncone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12354404811724606796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-san-giacomo-stroncone.it.html

### 30. La Casa di Helena
- **id:** `a043a109-0ba2-4b0a-bc78-af2cccb840e3`
- **source:** onboarding
- **slug:** `la-casa-di-helena-stroncone`
- **città:** Stroncone
- **indirizzo:** Via Vici, 32, 05039 Stroncone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-helena-stroncone
- **sito:** https://www.mammeristorante.com/
- **Google Maps:** https://maps.google.com/?cid=5693702301375955979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-helena-stroncone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
